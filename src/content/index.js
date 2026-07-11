const be = require("./be");
const qm = require("./qm");
const guide = require("./guide");

const subjects = { BE: be, QM: qm };

function getSubject(key) {
  const subject = subjects[key];
  if (!subject) throw new Error(`Unknown subject key: ${key}`);
  return subject;
}

module.exports = { subjects, getSubject, guide };
