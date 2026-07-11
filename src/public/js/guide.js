(function () {
  const marker = document.getElementById("guide-end-marker");
  const continueBtn = document.getElementById("continue-btn");
  const hint = document.getElementById("continue-hint");
  if (!marker || !continueBtn) return;

  let notified = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          continueBtn.disabled = false;
          if (hint) hint.style.display = "none";
          if (!notified) {
            notified = true;
            fetch("/guide/viewed", { method: "POST" }).catch(() => {});
          }
        }
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(marker);
})();
