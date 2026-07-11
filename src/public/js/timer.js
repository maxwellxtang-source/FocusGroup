(function () {
  const bar = document.getElementById("timer-bar");
  const endsAt = new Date(window.STUDY_ENDS_AT).getTime();
  let ended = false;
  let timeoutId = null;

  function format(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  async function endStudy() {
    if (ended) return;
    ended = true;
    if (timeoutId) clearTimeout(timeoutId);
    try {
      await fetch("/study/end", { method: "POST" });
    } catch (e) {
      // server enforces the deadline independently either way
    }
    window.location.href = "/posttest";
  }

  function tick() {
    if (ended) return;
    const remaining = endsAt - Date.now();
    if (remaining <= 0) {
      bar.textContent = "Time's up — moving to post-test…";
      bar.classList.add("expired");
      endStudy();
      return;
    }
    bar.textContent = `${format(remaining)} remaining`;
    bar.classList.toggle("warning", remaining < 5 * 60 * 1000);
    timeoutId = setTimeout(tick, 500);
  }

  tick();

  const finishBtn = document.getElementById("finish-early");
  if (finishBtn) {
    finishBtn.addEventListener("click", (e) => {
      e.preventDefault();
      endStudy();
    });
  }
})();
