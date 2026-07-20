// Every participant/admin page is dynamic and state-dependent, so none of it
// should ever be served from the browser's back-forward cache — that's what
// let people hit Back and see a finished test again without a server
// round-trip, bypassing the redirect guards entirely.
function noCache(req, res, next) {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  next();
}

module.exports = { noCache };
