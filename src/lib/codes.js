const { prisma } = require("../db");

function slugify(name) {
  return name.trim().split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, "") || "Participant";
}

async function uniqueCode(base, excludeId) {
  let code = base;
  let n = 2;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.participant.findUnique({ where: { code } });
    if (!existing || existing.id === excludeId) return code;
    code = `${base}-${n}`;
    n += 1;
  }
}

module.exports = { slugify, uniqueCode };
