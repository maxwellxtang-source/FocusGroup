const express = require("express");
const { prisma } = require("../db");
const { loadParticipant, requireParticipant } = require("../middleware/participantAuth");
const { noCache } = require("../middleware/noCache");
const { nextStepPath, getTestResponse } = require("../lib/flow");
const { assignGroupAndSubject } = require("../lib/assignment");
const { slugify, uniqueCode } = require("../lib/codes");
const { saveAnswers, checkWordLimits, finalizeTest } = require("../lib/testFlow");
const { getSubject, guide } = require("../content");
const { getChatReply } = require("../lib/anthropic");

const router = express.Router();
const ah = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const participantInclude = {
  survey: true,
  testResponses: { include: { mcAnswers: true, shortAnswers: true } },
  guideView: true,
  studySession: true,
};

router.use(noCache);
router.use(loadParticipant);

// ---- Invite links / consent / signup ----

router.get(
  "/start/:code",
  ah(async (req, res) => {
    const invite = await prisma.inviteCode.findUnique({ where: { code: req.params.code } });
    if (!invite || invite.usedAt) {
      return res.status(410).render("invite-invalid", { title: "Invite link not valid" });
    }
    req.session.pendingInviteCode = invite.code;
    res.redirect("/");
  })
);

router.get(
  "/",
  ah(async (req, res) => {
    if (req.participant) {
      const path = nextStepPath(req.participant);
      if (path !== "/") return res.redirect(path);
    }

    if (!req.session.pendingInviteCode) {
      return res.status(403).render("invite-invalid", { title: "Invite link required" });
    }

    const invite = await prisma.inviteCode.findUnique({
      where: { code: req.session.pendingInviteCode },
    });
    if (!invite || invite.usedAt) {
      req.session.pendingInviteCode = null;
      return res.status(410).render("invite-invalid", { title: "Invite link not valid" });
    }

    res.render("consent", { title: "Welcome" });
  })
);

router.post(
  "/consent",
  ah(async (req, res) => {
    const codeValue = req.session.pendingInviteCode;
    const invite = codeValue
      ? await prisma.inviteCode.findUnique({ where: { code: codeValue } })
      : null;
    if (!invite || invite.usedAt) {
      return res.status(410).render("invite-invalid", { title: "Invite link not valid" });
    }

    const { name, email } = req.body;
    if (!name || !name.trim()) {
      return res.render("consent", { title: "Welcome", error: "Please enter your name." });
    }
    const tempCode = await uniqueCode(`${slugify(name)}-pending`);
    const participant = await prisma.participant.create({
      data: {
        code: tempCode,
        name: name.trim(),
        email: email && email.trim() ? email.trim() : null,
        consentAt: new Date(),
      },
    });
    await prisma.inviteCode.update({
      where: { id: invite.id },
      data: { usedAt: new Date(), participantId: participant.id },
    });
    req.session.pendingInviteCode = null;
    req.session.participantId = participant.id;
    res.redirect("/survey");
  })
);

// ---- Pre-screening survey ----

router.get(
  "/survey",
  requireParticipant,
  ah(async (req, res) => {
    const path = nextStepPath(req.participant);
    if (path !== "/survey") return res.redirect(path);
    res.render("survey", { title: "Before we begin" });
  })
);

router.post(
  "/survey",
  requireParticipant,
  ah(async (req, res) => {
    const path = nextStepPath(req.participant);
    if (path !== "/survey") return res.redirect(path);

    const { aiFrequency, aiExamplePrompt, beFamiliarity, qmFamiliarity } = req.body;
    const be = parseInt(beFamiliarity, 10);
    const qm = parseInt(qmFamiliarity, 10);
    const validFrequencies = ["never", "rarely", "monthly", "weekly", "daily"];
    if (!validFrequencies.includes(aiFrequency) || Number.isNaN(be) || Number.isNaN(qm)) {
      return res.render("survey", {
        title: "Before we begin",
        error: "Please answer every question before continuing.",
      });
    }

    const survey = await prisma.preScreenSurvey.create({
      data: {
        participantId: req.participant.id,
        aiFrequency,
        aiExamplePrompt: aiExamplePrompt && aiExamplePrompt.trim() ? aiExamplePrompt.trim() : null,
        beFamiliarity: be,
        qmFamiliarity: qm,
      },
    });

    const assignment = await assignGroupAndSubject(survey);
    const finalCode = await uniqueCode(
      `${slugify(req.participant.name)}-${assignment.group}`,
      req.participant.id
    );

    await prisma.participant.update({
      where: { id: req.participant.id },
      data: { group: assignment.group, subject: assignment.subject, code: finalCode },
    });

    res.redirect("/pretest");
  })
);

// ---- Shared test-taking handlers (pretest / posttest / synthesis) ----

function testHandlers({ testType, guardPath, title, sectionOf, submitUrl, autosaveUrl }) {
  const get = ah(async (req, res) => {
    const path = nextStepPath(req.participant);
    if (path !== guardPath) return res.redirect(path);

    let testResponse = getTestResponse(req.participant, testType);
    if (!testResponse) {
      testResponse = await prisma.testResponse.create({
        data: { participantId: req.participant.id, type: testType, startedAt: new Date() },
        include: { mcAnswers: true, shortAnswers: true },
      });
    }
    const subject = getSubject(req.participant.subject);
    res.render("test", {
      title,
      phase: guardPath.slice(1),
      testType,
      subject,
      section: sectionOf(subject),
      testResponse,
      submitUrl,
      autosaveUrl,
    });
  });

  const autosave = ah(async (req, res) => {
    const testResponse = getTestResponse(req.participant, testType);
    if (!testResponse || testResponse.submittedAt) return res.status(400).json({ ok: false });
    const subject = getSubject(req.participant.subject);
    await saveAnswers(testResponse.id, sectionOf(subject), req.body);
    res.json({ ok: true });
  });

  const submit = ah(async (req, res) => {
    const testResponse = getTestResponse(req.participant, testType);
    if (!testResponse || testResponse.submittedAt) {
      return res.redirect(nextStepPath(req.participant));
    }
    const subject = getSubject(req.participant.subject);
    const section = sectionOf(subject);

    const violations = checkWordLimits(section, req.body);
    await saveAnswers(testResponse.id, section, req.body);

    if (violations.length) {
      const updated = await prisma.testResponse.findUnique({
        where: { id: testResponse.id },
        include: { mcAnswers: true, shortAnswers: true },
      });
      return res.status(400).render("test", {
        title,
        phase: guardPath.slice(1),
        testType,
        subject,
        section,
        testResponse: updated,
        submitUrl,
        autosaveUrl,
        error: `Please shorten your answer(s) to stay within the word limit: ${violations
          .map((v) => `Q${v.number} (${v.wordCount}/${v.limit} words)`)
          .join(", ")}`,
      });
    }

    await finalizeTest(testResponse.id);
    const updatedParticipant = await prisma.participant.findUnique({
      where: { id: req.participant.id },
      include: participantInclude,
    });
    res.redirect(nextStepPath(updatedParticipant));
  });

  return { get, autosave, submit };
}

const pretest = testHandlers({
  testType: "PRE",
  guardPath: "/pretest",
  title: "Pre-Test",
  sectionOf: (s) => s.application,
  submitUrl: "/pretest/submit",
  autosaveUrl: "/pretest/autosave",
});
router.get("/pretest", requireParticipant, pretest.get);
router.post("/pretest/autosave", requireParticipant, pretest.autosave);
router.post("/pretest/submit", requireParticipant, pretest.submit);

const posttest = testHandlers({
  testType: "POST",
  guardPath: "/posttest",
  title: "Post-Test",
  sectionOf: (s) => s.application,
  submitUrl: "/posttest/submit",
  autosaveUrl: "/posttest/autosave",
});
router.get("/posttest", requireParticipant, posttest.get);
router.post("/posttest/autosave", requireParticipant, posttest.autosave);
router.post("/posttest/submit", requireParticipant, posttest.submit);

const synthesis = testHandlers({
  testType: "SYNTHESIS",
  guardPath: "/synthesis",
  title: "Synthesis Test",
  sectionOf: (s) => s.synthesis,
  submitUrl: "/synthesis/submit",
  autosaveUrl: "/synthesis/autosave",
});
router.get("/synthesis", requireParticipant, synthesis.get);
router.post("/synthesis/autosave", requireParticipant, synthesis.autosave);
router.post("/synthesis/submit", requireParticipant, synthesis.submit);

// ---- Group C guide ----

router.get(
  "/guide",
  requireParticipant,
  ah(async (req, res) => {
    const p = req.participant;
    const pre = getTestResponse(p, "PRE");
    const eligible =
      p.group === "C" && pre && pre.submittedAt && !(p.studySession && p.studySession.endedAt);
    if (!eligible) return res.redirect(nextStepPath(p));

    if (!p.guideView) {
      await prisma.guideView.create({ data: { participantId: p.id, openedAt: new Date() } });
    } else if (!p.guideView.openedAt) {
      await prisma.guideView.update({
        where: { participantId: p.id },
        data: { openedAt: new Date() },
      });
    }

    const subject = getSubject(p.subject);
    const alreadyCompleted = !!(p.guideView && p.guideView.scrolledToEndAt);
    const duringStudy = !!(p.studySession && !p.studySession.endedAt);
    res.render("guide", {
      title: "How to Actually Use AI",
      guide,
      subject,
      alreadyCompleted,
      duringStudy,
    });
  })
);

router.post(
  "/guide/viewed",
  requireParticipant,
  ah(async (req, res) => {
    const p = req.participant;
    if (p.group !== "C") return res.status(400).json({ ok: false });
    await prisma.guideView.upsert({
      where: { participantId: p.id },
      update: { scrolledToEndAt: new Date() },
      create: { participantId: p.id, openedAt: new Date(), scrolledToEndAt: new Date() },
    });
    res.json({ ok: true });
  })
);

router.post(
  "/guide/continue",
  requireParticipant,
  ah(async (req, res) => {
    const p = req.participant;
    const fresh = await prisma.guideView.findUnique({ where: { participantId: p.id } });
    if (!fresh || !fresh.scrolledToEndAt) return res.redirect("/guide");
    res.redirect("/study");
  })
);

// ---- Study phase + chat ----

router.get(
  "/study",
  requireParticipant,
  ah(async (req, res) => {
    const path = nextStepPath(req.participant);
    if (path !== "/study") return res.redirect(path);

    let session = req.participant.studySession;
    if (!session) {
      const startedAt = new Date();
      const endsAt = new Date(startedAt.getTime() + 45 * 60 * 1000);
      session = await prisma.studySession.create({
        data: { participantId: req.participant.id, startedAt, endsAt },
      });
    }

    const subject = getSubject(req.participant.subject);
    const chatMessages =
      req.participant.group !== "A"
        ? await prisma.chatMessage.findMany({
            where: { participantId: req.participant.id },
            orderBy: { createdAt: "asc" },
          })
        : [];

    res.render("study", {
      title: "Study",
      subject,
      group: req.participant.group,
      endsAt: session.endsAt.toISOString(),
      chatMessages,
    });
  })
);

router.post(
  "/study/end",
  requireParticipant,
  ah(async (req, res) => {
    const session = req.participant.studySession;
    if (session && !session.endedAt) {
      await prisma.studySession.update({
        where: { participantId: req.participant.id },
        data: { endedAt: new Date() },
      });
    }
    res.json({ ok: true });
  })
);

router.post(
  "/study/chat",
  requireParticipant,
  ah(async (req, res) => {
    const p = req.participant;
    if (p.group === "A") return res.status(403).json({ error: "Chat is not available for this group." });

    const session = p.studySession;
    const now = new Date();
    if (!session || session.endedAt || now > session.endsAt) {
      return res.status(403).json({ error: "The study period has ended." });
    }

    const message = (req.body.message || "").trim();
    if (!message) return res.status(400).json({ error: "Message is empty." });

    await prisma.chatMessage.create({
      data: { participantId: p.id, role: "user", content: message },
    });

    const history = await prisma.chatMessage.findMany({
      where: { participantId: p.id },
      orderBy: { createdAt: "asc" },
    });

    let reply;
    try {
      reply = await getChatReply(history);
    } catch (err) {
      console.error("Anthropic API error:", err);
      return res
        .status(502)
        .json({ error: "The AI assistant is temporarily unavailable. Please try again." });
    }

    await prisma.chatMessage.create({
      data: { participantId: p.id, role: "assistant", content: reply },
    });

    res.json({ reply });
  })
);

router.post(
  "/study/search",
  requireParticipant,
  ah(async (req, res) => {
    const p = req.participant;
    if (p.group !== "A") {
      return res.status(403).json({ error: "Search logging is only for this group." });
    }

    const session = p.studySession;
    const now = new Date();
    if (!session || session.endedAt || now > session.endsAt) {
      return res.status(403).json({ error: "The study period has ended." });
    }

    const query = (req.body.query || "").trim();
    if (!query) return res.status(400).json({ error: "Query is empty." });

    await prisma.searchQuery.create({ data: { participantId: p.id, query } });
    res.json({ ok: true });
  })
);

// ---- Integrity signals (tab switches, fullscreen exits) ----

const VALID_PHASES = ["pretest", "posttest", "synthesis", "study"];
const VALID_EVENT_TYPES = [
  "blur",
  "focus",
  "visibility_hidden",
  "visibility_visible",
  "fullscreen_exit",
  "fullscreen_enter",
];

router.post(
  "/integrity-event",
  requireParticipant,
  ah(async (req, res) => {
    const { phase, type } = req.body;
    if (!VALID_PHASES.includes(phase) || !VALID_EVENT_TYPES.includes(type)) {
      return res.status(400).json({ ok: false });
    }
    await prisma.integrityEvent.create({
      data: { participantId: req.participant.id, phase, type },
    });
    res.json({ ok: true });
  })
);

// ---- Done ----

router.get(
  "/done",
  requireParticipant,
  ah(async (req, res) => {
    const path = nextStepPath(req.participant);
    if (path !== "/done") return res.redirect(path);
    res.render("done", { title: "Thank you" });
  })
);

module.exports = router;
