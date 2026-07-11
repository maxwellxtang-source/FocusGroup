(function () {
  const textareas = document.querySelectorAll("textarea.word-limited");
  const submitBtn = document.getElementById("submit-btn");

  function countWords(text) {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function update() {
    let anyOver = false;
    textareas.forEach((ta) => {
      const limit = parseInt(ta.dataset.limit, 10);
      const count = countWords(ta.value);
      const counter = document.querySelector(`[data-counter-for="${ta.name}"]`);
      if (counter) {
        counter.textContent = `${count} / ${limit} words`;
        counter.classList.toggle("over-limit", count > limit);
      }
      if (count > limit) anyOver = true;
    });
    if (submitBtn) submitBtn.disabled = anyOver;
  }

  textareas.forEach((ta) => ta.addEventListener("input", update));
  update();
})();
