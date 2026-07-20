(function () {
  const phase = window.INTEGRITY_PHASE;
  if (!phase) return;

  const gate = document.getElementById("fullscreen-gate");
  const content = document.getElementById("page-content");
  const beginBtn = document.getElementById("fullscreen-begin-btn");
  const warning = document.getElementById("fullscreen-warning");
  const returnBtn = document.getElementById("fullscreen-return-btn");

  let started = false;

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
      if (gate) gate.style.display = "none";
      if (content) content.style.display = "";
    });
  }

  if (beginBtn) {
    beginBtn.addEventListener("click", begin);
  } else {
    // No gate on this page (e.g. fullscreen unsupported markup) — just start monitoring.
    started = true;
  }

  document.addEventListener("fullscreenchange", () => {
    if (!started) return;
    if (document.fullscreenElement) {
      log("fullscreen_enter");
      if (warning) warning.style.display = "none";
    } else {
      log("fullscreen_exit");
      if (warning) warning.style.display = "flex";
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
