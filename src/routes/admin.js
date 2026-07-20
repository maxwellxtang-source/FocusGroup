const express = require("express");
const { prisma } = require("../db");
const { requireAdmin } = require("../middleware/adminAuth");
const { noCache } = require("../middleware/noCache");
const { computeTestScore } = require("../lib/scoring");
const { getTestResponse } = require("../lib/flow");
const { getSubject } = require("../content");
const { createInviteCode } = require("../lib/inviteCodes");

const router = express.Router();
const ah = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.use(noCache);

router.get("/login", (req, res) => {
  res.render("admin/login", { title: "Researcher Login" });
});

router.post("/login", (req, res) => {
  const { password } = req.body;
  if (password && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect("/admin");
  }
  res.render("admin/login", { title: "Researcher Login", error: "Incorrect password." });
});

router.post("/logout", (req, res) => {
  req.session.isAdmin = false;
  res.redirect("/admin/login");
});

router.use(requireAdmin);

router.get(
  "/",
  ah(async (req, res) => {
    const participants = await prisma.participant.findMany({
      where: { consentAt: { not: null } },
      orderBy: { createdAt: "desc" },
      include: {
        testResponses: { include: { mcAnswers: true, shortAnswers: true } },
        survey: true,
      },
    });

    const rows = participants.map((p) => {
      const pre = getTestResponse(p, "PRE");
      const post = getTestResponse(p, "POST");
      const synth = getTestResponse(p, "SYNTHESIS");
      return {
        participant: p,
        preSubmitted: !!(pre && pre.submittedAt),
        postSubmitted: !!(post && post.submittedAt),
        synthSubmitted: !!(synth && synth.submittedAt),
      };
    });

    res.render("admin/dashboard", { title: "Researcher Dashboard", rows });
  })
);

router.get(
  "/invites",
  ah(async (req, res) => {
    const invites = await prisma.inviteCode.findMany({
      orderBy: { createdAt: "desc" },
      include: { participant: true },
    });
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    res.render("admin/invites", { title: "Invite Links", invites, baseUrl });
  })
);

router.post(
  "/invites",
  ah(async (req, res) => {
    await createInviteCode();
    res.redirect("/admin/invites");
  })
);

router.get(
  "/participants/:id",
  ah(async (req, res) => {
    const participant = await prisma.participant.findUnique({
      where: { id: req.params.id },
      include: {
        survey: true,
        testResponses: { include: { mcAnswers: true, shortAnswers: true } },
        guideView: true,
        studySession: true,
        chatMessages: { orderBy: { createdAt: "asc" } },
        searchQueries: { orderBy: { createdAt: "asc" } },
        integrityEvents: { orderBy: { createdAt: "asc" } },
      },
    });
    if (!participant) return res.status(404).render("404", { title: "Not found" });

    const pre = getTestResponse(participant, "PRE");
    const post = getTestResponse(participant, "POST");
    const synth = getTestResponse(participant, "SYNTHESIS");

    const preScore = computeTestScore(pre);
    const postScore = computeTestScore(post);
    const synthScore = computeTestScore(synth);
    const gain = preScore && postScore ? postScore.total - preScore.total : null;
    const subjectContent = participant.subject ? getSubject(participant.subject) : null;

    const grouped = await prisma.participant.findMany({
      where: { group: { not: null } },
      select: { group: true },
    });
    const groupCounts = { A: 0, B: 0, C: 0 };
    grouped.forEach((p) => {
      groupCounts[p.group] += 1;
    });

    const integritySummary = {};
    for (const phase of ["pretest", "posttest", "synthesis", "study"]) {
      integritySummary[phase] = {
        awayCount: participant.integrityEvents.filter(
          (e) => e.phase === phase && (e.type === "blur" || e.type === "visibility_hidden")
        ).length,
        fullscreenExitCount: participant.integrityEvents.filter(
          (e) => e.phase === phase && e.type === "fullscreen_exit"
        ).length,
      };
    }

    res.render("admin/participant", {
      title: `Participant — ${participant.code}`,
      participant,
      pre,
      post,
      synth,
      preScore,
      postScore,
      synthScore,
      gain,
      subjectContent,
      groupCounts,
      integritySummary,
    });
  })
);

router.post(
  "/participants/:id/assignment",
  ah(async (req, res) => {
    const { group, subject } = req.body;
    if (!["A", "B", "C"].includes(group) || !["BE", "QM"].includes(subject)) {
      return res.status(400).send("Invalid group or subject");
    }
    await prisma.participant.update({
      where: { id: req.params.id },
      data: { group, subject },
    });
    res.redirect(`/admin/participants/${req.params.id}`);
  })
);

router.post(
  "/short-answers/:id/score",
  ah(async (req, res) => {
    const { score } = req.body;
    const n = parseInt(score, 10);
    const shortAnswer = await prisma.shortAnswer.update({
      where: { id: req.params.id },
      data: { manualScore: Number.isNaN(n) ? null : n },
      include: { testResponse: true },
    });
    res.redirect(`/admin/participants/${shortAnswer.testResponse.participantId}`);
  })
);

router.post(
  "/chat/:id/tag",
  ah(async (req, res) => {
    const { tag } = req.body;
    const validTags = ["mechanism-seeking", "answer-seeking"];
    const message = await prisma.chatMessage.update({
      where: { id: req.params.id },
      data: { tag: validTags.includes(tag) ? tag : null },
    });
    res.json({ ok: true, tag: message.tag });
  })
);

function csvEscape(value) {
  const s = String(value == null ? "" : value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

router.get(
  "/export.csv",
  ah(async (req, res) => {
    const participants = await prisma.participant.findMany({
      where: { consentAt: { not: null } },
      orderBy: { createdAt: "asc" },
      include: {
        survey: true,
        testResponses: { include: { mcAnswers: true, shortAnswers: true } },
        guideView: true,
        chatMessages: true,
        searchQueries: true,
      },
    });

    const header = [
      "code",
      "name",
      "email",
      "subject",
      "group",
      "aiFrequency",
      "beFamiliarity",
      "qmFamiliarity",
      "pre_mc",
      "pre_short",
      "pre_total",
      "post_mc",
      "post_short",
      "post_total",
      "gain",
      "synth_mc",
      "synth_short",
      "synth_total",
      "guide_opened",
      "guide_scrolled",
      "chat_message_count",
      "mechanism_seeking_count",
      "answer_seeking_count",
      "search_query_count",
    ];

    const lines = [header.join(",")];

    for (const p of participants) {
      const pre = computeTestScore(getTestResponse(p, "PRE"));
      const post = computeTestScore(getTestResponse(p, "POST"));
      const synth = computeTestScore(getTestResponse(p, "SYNTHESIS"));
      const gain = pre && post ? post.total - pre.total : "";
      const userMessages = p.chatMessages.filter((m) => m.role === "user");
      const mechCount = userMessages.filter((m) => m.tag === "mechanism-seeking").length;
      const answerCount = userMessages.filter((m) => m.tag === "answer-seeking").length;

      const row = [
        p.code,
        p.name,
        p.email || "",
        p.subject || "",
        p.group || "",
        p.survey ? p.survey.aiFrequency : "",
        p.survey ? p.survey.beFamiliarity : "",
        p.survey ? p.survey.qmFamiliarity : "",
        pre ? pre.mcScore : "",
        pre ? pre.shortScore : "",
        pre ? pre.total : "",
        post ? post.mcScore : "",
        post ? post.shortScore : "",
        post ? post.total : "",
        gain,
        synth ? synth.mcScore : "",
        synth ? synth.shortScore : "",
        synth ? synth.total : "",
        p.guideView && p.guideView.openedAt ? "yes" : "no",
        p.guideView && p.guideView.scrolledToEndAt ? "yes" : "no",
        userMessages.length,
        mechCount,
        answerCount,
        p.searchQueries.length,
      ].map(csvEscape);

      lines.push(row.join(","));
    }

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=experiment_export.csv");
    res.send(lines.join("\n"));
  })
);

router.get(
  "/stats",
  ah(async (req, res) => {
    const participants = await prisma.participant.findMany({
      where: { group: { not: null } },
      include: { testResponses: { include: { mcAnswers: true, shortAnswers: true } } },
    });

    const groups = ["A", "B", "C"];
    const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);

    const stats = groups.map((g) => {
      const inGroup = participants.filter((p) => p.group === g);
      const gains = [];
      const synthTotals = [];
      for (const p of inGroup) {
        const pre = computeTestScore(getTestResponse(p, "PRE"));
        const post = computeTestScore(getTestResponse(p, "POST"));
        const synth = computeTestScore(getTestResponse(p, "SYNTHESIS"));
        if (pre && pre.submitted && post && post.submitted) gains.push(post.total - pre.total);
        if (synth && synth.submitted) synthTotals.push(synth.total);
      }
      return {
        group: g,
        n: inGroup.length,
        avgGain: avg(gains),
        avgSynthesis: avg(synthTotals),
      };
    });

    res.render("admin/stats", { title: "Group Statistics", stats });
  })
);

module.exports = router;
