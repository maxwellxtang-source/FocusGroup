(function () {
  const messagesEl = document.getElementById("chat-messages");
  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");
  const errorEl = document.getElementById("chat-error");
  if (!input || !sendBtn) return;

  function appendMessage(role, content) {
    const div = document.createElement("div");
    div.className = `chat-message ${role}`;
    div.textContent = content;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function send() {
    const message = input.value.trim();
    if (!message) return;
    input.value = "";
    input.disabled = true;
    sendBtn.disabled = true;
    errorEl.textContent = "";
    appendMessage("user", message);

    try {
      const res = await fetch("/study/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (!res.ok) {
        errorEl.textContent = data.error || "Something went wrong.";
      } else {
        appendMessage("assistant", data.reply);
      }
    } catch (e) {
      errorEl.textContent = "Network error — please try again.";
    } finally {
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });

  messagesEl.scrollTop = messagesEl.scrollHeight;
})();
