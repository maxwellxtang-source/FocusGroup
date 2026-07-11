function scoreMc(selected, correct) {
  return selected != null && selected === correct;
}

function computeTestScore(testResponse) {
  if (!testResponse) return null;
  const mcScore = testResponse.mcAnswers.filter((a) => a.isCorrect).length;
  const mcTotal = testResponse.mcAnswers.length;
  const shortScore = testResponse.shortAnswers.reduce((sum, a) => sum + (a.manualScore || 0), 0);
  const shortTotal = testResponse.shortAnswers.reduce((sum, a) => sum + a.maxScore, 0);
  const shortGraded = testResponse.shortAnswers.every((a) => a.manualScore != null);
  return {
    mcScore,
    mcTotal,
    shortScore,
    shortTotal,
    shortGraded,
    total: mcScore + shortScore,
    maxTotal: mcTotal + shortTotal,
    submitted: !!testResponse.submittedAt,
  };
}

module.exports = { scoreMc, computeTestScore };
