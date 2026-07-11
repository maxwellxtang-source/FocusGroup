const { prisma } = require("../db");

const GROUPS = ["A", "B", "C"];
const SUBJECTS = ["BE", "QM"];

function bucketAiFrequency(freq) {
  if (freq === "daily") return "high";
  if (freq === "weekly" || freq === "monthly") return "medium";
  return "low"; // never, rarely
}

function bucketFamiliarity(beFamiliarity, qmFamiliarity) {
  const avg = (beFamiliarity + qmFamiliarity) / 2;
  if (avg >= 4) return "high";
  if (avg >= 2.5) return "medium";
  return "low";
}

function strataKey(survey) {
  return `${bucketAiFrequency(survey.aiFrequency)}:${bucketFamiliarity(
    survey.beFamiliarity,
    survey.qmFamiliarity
  )}`;
}

// Stratified least-filled assignment: within participants who share this
// survey's strata (AI usage habit x subject familiarity), find the
// group x subject cell with the fewest people so far and assign there.
// Ties are broken randomly to avoid always favoring the first cell.
async function assignGroupAndSubject(survey) {
  const key = strataKey(survey);

  const existing = await prisma.participant.findMany({
    where: { group: { not: null }, subject: { not: null } },
    include: { survey: true },
  });

  const sameStrata = existing.filter((p) => p.survey && strataKey(p.survey) === key);

  const counts = {};
  for (const g of GROUPS) {
    for (const s of SUBJECTS) {
      counts[`${g}:${s}`] = 0;
    }
  }
  for (const p of sameStrata) {
    counts[`${p.group}:${p.subject}`] += 1;
  }

  let minCount = Infinity;
  for (const g of GROUPS) {
    for (const s of SUBJECTS) {
      minCount = Math.min(minCount, counts[`${g}:${s}`]);
    }
  }

  const candidates = [];
  for (const g of GROUPS) {
    for (const s of SUBJECTS) {
      if (counts[`${g}:${s}`] === minCount) candidates.push({ group: g, subject: s });
    }
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

module.exports = { assignGroupAndSubject, strataKey };
