function getTestResponse(participant, type) {
  return participant.testResponses.find((t) => t.type === type) || null;
}

// The single source of truth for "what page should this participant be on
// right now". Every guarded GET route redirects here if it doesn't match —
// this is what makes it impossible to navigate back to the reading during
// the post-test/synthesis, or to re-open an already-submitted test.
function nextStepPath(participant) {
  if (!participant || !participant.consentAt) return "/";
  if (!participant.survey) return "/survey";
  if (!participant.group || !participant.subject) return "/survey";

  const pre = getTestResponse(participant, "PRE");
  if (!pre || !pre.submittedAt) return "/pretest";

  if (
    participant.group === "C" &&
    !(participant.guideView && participant.guideView.scrolledToEndAt)
  ) {
    return "/guide";
  }

  const session = participant.studySession;
  if (!session || !session.endedAt) return "/study";

  const post = getTestResponse(participant, "POST");
  if (!post || !post.submittedAt) return "/posttest";

  const synth = getTestResponse(participant, "SYNTHESIS");
  if (!synth || !synth.submittedAt) return "/synthesis";

  return "/done";
}

module.exports = { getTestResponse, nextStepPath };
