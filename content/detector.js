(() => {
  if (window.__darkPatternDetectorLoaded) return;
  window.__darkPatternDetectorLoaded = true;

  const urgencyPatterns = [
    /\bonly\s+\d+\s+(left|items?| ಇtems?)\b/i,
    /\blimited\s+(time|stock|quantity|offer)\b/i,
    /\b(hurry|act now|ends soon|last chance)\b/i,
    /\b(expires?|countdown)\b/i,
    /\bonly\s+\d+\s+minutes?\s+left\b/i
  ];

  const selectors = "h1,h2,h3,p,span,strong,b,div,button,[role='button'],[aria-label]";
  const MAX_ELEMENTS = 2500;
  const MAX_TEXT_LENGTH = 300;

  function visible(element) {
    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.display !== "none" &&
      style.visibility !== "hidden" &&
      Number(style.opacity) !== 0 &&
      rect.width > 0 && rect.height > 0;
  }

  function isUrgencyText(text) {
    return urgencyPatterns.some(pattern => pattern.test(text));
  }

  function scanPage() {
    const matches = [];
    const elements = document.querySelectorAll(selectors);

    for (const element of Array.from(elements).slice(0, MAX_ELEMENTS)) {
      if (!visible(element) || element.dataset.dpdScanned === "true") continue;

      const text = (element.innerText || element.getAttribute("aria-label") || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, MAX_TEXT_LENGTH);

      if (!text || text.length < 5 || !isUrgencyText(text)) continue;

      // Avoid highlighting a large parent when a smaller child contains the same text.
      const childHasSameMatch = Array.from(element.children).some(child =>
        (child.innerText || "").replace(/\s+/g, " ").trim() === text
      );
      if (childHasSameMatch) continue;

      element.dataset.dpdScanned = "true";
      element.classList.add("dpd-suspicious");
      element.setAttribute("data-dpd-reason", "Possible fake urgency");
      matches.push({
        text,
        reason: "Possible fake urgency",
        tag: element.tagName.toLowerCase()
      });
    }

    chrome.storage.local.set({
      dpdResults: matches,
      dpdLastScanned: Date.now(),
      dpdPageUrl: location.href
    });
  }

  scanPage();

  // Catch content added dynamically, while limiting repeated scans.
  let scanQueued = false;
  const observer = new MutationObserver(() => {
    if (scanQueued) return;
    scanQueued = true;
    setTimeout(() => {
      scanQueued = false;
      scanPage();
    }, 500);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();