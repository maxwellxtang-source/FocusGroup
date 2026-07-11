(function () {
  const input = document.getElementById("search-input");
  const btn = document.getElementById("search-btn");
  const history = document.getElementById("search-history");
  const errorEl = document.getElementById("search-error");
  if (!input || !btn) return;

  function appendHistoryItem(query) {
    const div = document.createElement("div");
    div.className = "chat-message user";
    div.textContent = query;
    history.appendChild(div);
    history.scrollTop = history.scrollHeight;
  }

  // window.open is called synchronously inside the click/keydown handler so
  // popup blockers don't swallow it — the logging fetch runs alongside it,
  // not before it.
  function doSearch() {
    const query = input.value.trim();
    if (!query) return;
    errorEl.textContent = "";

    const url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    window.open(url, "_blank", "noopener");

    appendHistoryItem(query);
    input.value = "";

    fetch("/study/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
      .then((res) => {
        if (!res.ok) errorEl.textContent = "That search wasn't logged — try again.";
      })
      .catch(() => {
        errorEl.textContent = "That search wasn't logged — try again.";
      });
  }

  btn.addEventListener("click", doSearch);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      doSearch();
    }
  });
})();
