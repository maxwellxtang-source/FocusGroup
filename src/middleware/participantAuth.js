const { prisma } = require("../db");

async function loadParticipant(req, res, next) {
  const id = req.session.participantId;
  if (!id) {
    req.participant = null;
    return next();
  }
  try {
    const participant = await prisma.participant.findUnique({
      where: { id },
      include: {
        survey: true,
        testResponses: { include: { mcAnswers: true, shortAnswers: true } },
        guideView: true,
        studySession: true,
      },
    });
    req.participant = participant;
    next();
  } catch (err) {
    next(err);
  }
}

function requireParticipant(req, res, next) {
  if (!req.participant) return res.redirect("/");
  next();
}

module.exports = { loadParticipant, requireParticipant };
