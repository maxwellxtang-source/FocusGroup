const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

// No system prompt on purpose — Groups B and C must get the identical tool.
// The model is never told which group the participant is in.
async function getChatReply(history) {
  const messages = history.map((m) => ({ role: m.role, content: m.content }));
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages,
  });
  const textBlock = response.content.find((b) => b.type === "text");
  return textBlock ? textBlock.text : "";
}

module.exports = { getChatReply };
