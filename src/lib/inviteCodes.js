const crypto = require("crypto");
const { prisma } = require("../db");

// Base32-ish alphabet with ambiguous characters (0/O, 1/I/L) removed so codes
// are easy to read aloud or retype if someone has to.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function randomCode(length = 8) {
  let code = "";
  const bytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    code += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return code;
}

async function createInviteCode() {
  // Collisions are astronomically unlikely at this alphabet/length, but loop
  // just in case rather than trusting probability.
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = randomCode();
    const existing = await prisma.inviteCode.findUnique({ where: { code } });
    if (!existing) {
      return prisma.inviteCode.create({ data: { code } });
    }
  }
  throw new Error("Could not generate a unique invite code");
}

module.exports = { createInviteCode, randomCode };
