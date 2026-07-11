const { prisma } = require("../db");
const { countWords } = require("./wordcount");

async function saveAnswers(testResponseId, contentSection, body) {
  const { mc: mcQuestions, short: shortQuestions, answerKey } = contentSection;

  for (const q of mcQuestions) {
    const selected = body[`mc_${q.number}`] || null;
    await prisma.mcAnswer.upsert({
      where: { testResponseId_questionNumber: { testResponseId, questionNumber: q.number } },
      update: { selected, answeredAt: selected ? new Date() : null },
      create: {
        testResponseId,
        questionNumber: q.number,
        selected,
        correct: answerKey[q.number],
        answeredAt: selected ? new Date() : null,
      },
    });
  }

  for (const q of shortQuestions) {
    const text = body[`short_${q.number}`] || "";
    const wordCount = countWords(text);
    await prisma.shortAnswer.upsert({
      where: { testResponseId_questionNumber: { testResponseId, questionNumber: q.number } },
      update: { text, wordCount, answeredAt: text ? new Date() : null },
      create: {
        testResponseId,
        questionNumber: q.number,
        text,
        wordCount,
        wordLimit: q.wordLimit,
        maxScore: q.maxScore,
        answeredAt: text ? new Date() : null,
      },
    });
  }
}

function checkWordLimits(contentSection, body) {
  const violations = [];
  for (const q of contentSection.short) {
    const text = body[`short_${q.number}`] || "";
    const wc = countWords(text);
    if (wc > q.wordLimit) violations.push({ number: q.number, wordCount: wc, limit: q.wordLimit });
  }
  return violations;
}

async function finalizeTest(testResponseId) {
  const testResponse = await prisma.testResponse.findUnique({
    where: { id: testResponseId },
    include: { mcAnswers: true },
  });
  for (const mc of testResponse.mcAnswers) {
    const isCorrect = mc.selected != null && mc.selected === mc.correct;
    await prisma.mcAnswer.update({ where: { id: mc.id }, data: { isCorrect } });
  }
  await prisma.testResponse.update({
    where: { id: testResponseId },
    data: { submittedAt: new Date() },
  });
}

module.exports = { saveAnswers, checkWordLimits, finalizeTest };
