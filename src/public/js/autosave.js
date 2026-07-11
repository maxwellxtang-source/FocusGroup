(function () {
  const script = document.currentScript;
  const url = script.dataset.autosaveUrl;
  const form = document.getElementById("test-form");
  const status = document.getElementById("autosave-status");
  if (!form || !url) return;

  let timeout = null;

  async function save() {
    const data = new URLSearchParams(new FormData(form));
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
      if (res.ok && status) {
        status.textContent = "Saved " + new Date().toLocaleTimeString();
      }
    } catch (e) {
      // network hiccup — the next scheduled autosave will retry
    }
  }

  function scheduleSave() {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(save, 1500);
  }

  form.addEventListener("input", scheduleSave);
  form.addEventListener("change", scheduleSave);
  setInterval(save, 10000);
})();
