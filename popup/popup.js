const scoreElement = document.getElementById("score");
const messageElement = document.getElementById("score-message");
const countElement = document.getElementById("count");
const resultList = document.getElementById("result-list");

function render(results = []) {
  const score = Math.max(0, 100 - results.length * 12);
  scoreElement.textContent = score;
  countElement.textContent = results.length;
  messageElement.textContent = results.length
    ? "Potentially manipulative elements need a closer look."
    : "No suspicious patterns detected yet.";

  resultList.replaceChildren();
  if (!results.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No matching urgency patterns found on this page.";
    resultList.appendChild(empty);
    return;
  }

  results.forEach(result => {
    const card = document.createElement("article");
    card.className = "result-item";
    const title = document.createElement("strong");
    title.textContent = result.reason;
    const snippet = document.createElement("p");
    snippet.textContent = result.text;
    card.append(title, snippet);
    resultList.appendChild(card);
  });
}

chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
  const tab = tabs[0];
  if (!tab?.id || !/^https?:/.test(tab.url || "")) {
    render([]);
    messageElement.textContent = "Open a regular website to scan it.";
    return;
  }

  chrome.storage.local.get(["dpdResults", "dpdPageUrl"], data => {
    if (data.dpdPageUrl === tab.url) {
      render(data.dpdResults || []);
    } else {
      render([]);
      messageElement.textContent = "Page is loading or has not been scanned yet. Refresh the page.";
    }
  });
});