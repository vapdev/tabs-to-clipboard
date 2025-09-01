// Inicializar textos internacionalizados
document.addEventListener('DOMContentLoaded', function() {
  // Definir textos dos elementos
  document.getElementById("title").textContent = chrome.i18n.getMessage("extName");
  document.getElementById("copy").textContent = chrome.i18n.getMessage("copyTabsButton");
  document.getElementById("reopen").textContent = chrome.i18n.getMessage("reopenLinksButton");
  document.getElementById("links").placeholder = chrome.i18n.getMessage("textareaPlaceholder");
});

document.getElementById("copy").addEventListener("click", async () => {
  let tabs = await chrome.tabs.query({ currentWindow: true });
  let urls = tabs.map(t => t.url).join("\n");
  await navigator.clipboard.writeText(urls);
  document.getElementById("status").textContent = chrome.i18n.getMessage("linksCopied");
});

document.getElementById("reopen").addEventListener("click", async () => {
  let text = document.getElementById("links").value.trim();
  if (!text) {
    document.getElementById("status").textContent = chrome.i18n.getMessage("pasteLinksFirst");
    return;
  }
  let urls = text.split(/\s+/);
  for (let url of urls) {
    if (url.startsWith("http")) {
      chrome.tabs.create({ url: url });
    }
  }
  document.getElementById("status").textContent = chrome.i18n.getMessage("linksReopened");
});
