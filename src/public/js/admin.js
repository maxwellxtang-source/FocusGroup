(function () {
  document.querySelectorAll(".tag-select").forEach((select) => {
    select.addEventListener("change", async () => {
      const id = select.dataset.messageId;
      try {
        await fetch(`/admin/chat/${id}/tag`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tag: select.value }),
        });
      } catch (e) {
        // best-effort; researcher can retry by re-selecting
      }
    });
  });
})();
