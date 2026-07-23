(function () {
  const phase = window.INTEGRITY_PHASE;
  if (!phase) return;

  const gate = document.getElementById("fullscreen-gate");
  const content = document.getElementById("page-content");
  const beginBtn = document.getElementById("fullscreen-begin-btn");
  const blocker = document.getElementById("fullscreen-blocker");
  const returnBtn = document.getElementById("fullscreen-return-btn");

  let started = false;
  // Only enforced if fullscreen actually engaged when they began — browsers
  // that don't support the Fullscreen API (e.g. iOS Safari) never fire real
  // exit events, so we must not block those users based on a false signal.
  let enforceFullscreen = false;

  function log(type) {
    fetch("/integrity-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phase, type }),
      keepalive: true,
    }).catch(() => {});
  }

  function enterFullscreen() {
    if (document.documentElement.requestFullscreen) {
      return document.documentElement.requestFullscreen().catch(() => {});
    }
    return Promise.resolve();
  }

  function begin() {
    started = true;
    enterFullscreen().then(() => {
      enforceFullscreen = !!document.fullscreenElement;
      if (gate) gate.style.display = "none";
      if (content) content.style.display = "";
    });
  }

  if (beginBtn) {
    beginBtn.addEventListener("click", begin);
  } else {
    // No gate on this page — just start monitoring, no blocking possible.
    started = true;
  }

  document.addEventListener("fullscreenchange", () => {
    if (!started) return;
    if (document.fullscreenElement) {
      log("fullscreen_enter");
      if (blocker) blocker.style.display = "none";
      if (content) content.style.visibility = "";
    } else {
      log("fullscreen_exit");
      if (enforceFullscreen && blocker) {
        blocker.style.display = "flex";
        if (content) content.style.visibility = "hidden";
      }
    }
  });

  if (returnBtn) {
    returnBtn.addEventListener("click", () => {
      enterFullscreen();
    });
  }

  window.addEventListener("blur", () => {
    if (started) log("blur");
  });
  window.addEventListener("focus", () => {
    if (started) log("focus");
  });
  document.addEventListener("visibilitychange", () => {
    if (!started) return;
    log(document.visibilityState === "hidden" ? "visibility_hidden" : "visibility_visible");
  });
})();
