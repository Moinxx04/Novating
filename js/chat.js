
// js/chat.js - simple local chat operations (no server)
export function appendMessage(container, who, text){
  const el = document.createElement("div");
  el.style.marginBottom = "8px";
  el.textContent = (who ? who + ": " : "") + text;
  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
}
