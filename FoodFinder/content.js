// Runs inside the webpage: reads its text, highlights food, and shows the cuisine on right-click.

// The popup adds this file on every click, so only set it up the first time
if (!window.foodFinderReady) {
  window.foodFinderReady = true;

  const MAX_TEXT = 20000; // only send the first part of very long pages
  let bubble = null;

  function clearHighlights() {
    document.querySelectorAll("mark.food-finder").forEach((mark) => {
      const parent = mark.parentNode;
      mark.replaceWith(mark.textContent);
      parent.normalize();
    });
  }

  function highlight(foods) {
    clearHighlights();
    if (!foods.length) return 0;

    const byName = new Map(foods.map((food) => [simplify(food.foodName), food]));
    // Longest names first, so "masala dosa" wins over "dosa"
    const names = [...byName.keys()].sort((a, b) => b.length - a.length);
    const pattern = names
      .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+"))
      .join("|");
    // Match whole words only, so "pie" is not found inside "piece"
    const regex = new RegExp(`(?<![\\p{L}\\p{N}])(?:${pattern})(?![\\p{L}\\p{N}])`, "giu");

    // Collect the text first, because highlighting changes the page
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (!parent.closest("script, style, noscript, textarea, select, svg, [contenteditable]")) {
        textNodes.push(walker.currentNode);
      }
    }

    let count = 0;
    for (const node of textNodes) {
      const text = node.data;
      const pieces = [];
      let end = 0;
      for (const match of text.matchAll(regex)) {
        const food = byName.get(simplify(match[0]));
        if (!food) continue;
        const mark = document.createElement("mark");
        mark.className = "food-finder";
        mark.textContent = match[0];
        mark.dataset.info = `${food.foodName}\nCuisine: ${food.cuisine}\nFood type: ${food.foodType}`;
        mark.style.cssText = "background:#1a73e8;color:white;border-radius:3px;padding:0 2px";
        pieces.push(text.slice(end, match.index), mark);
        end = match.index + match[0].length;
        count++;
      }
      if (pieces.length) node.replaceWith(...pieces, text.slice(end));
    }
    return count;
  }

  function simplify(name) {
    return name.trim().replace(/\s+/g, " ").toLowerCase();
  }

  function hideBubble() {
    bubble?.remove();
    bubble = null;
  }

  // Right-click on a blue word: show the cuisine instead of Chrome's normal menu
  document.addEventListener("contextmenu", (event) => {
    hideBubble();
    const mark = event.target.closest?.("mark.food-finder");
    if (!mark) return;
    event.preventDefault();

    bubble = document.createElement("div");
    bubble.className = "food-finder-bubble";
    bubble.textContent = mark.dataset.info;
    bubble.style.cssText =
      "position:fixed;z-index:2147483647;white-space:pre-line;padding:10px 14px;" +
      "background:#202124;color:white;border-radius:8px;font:14px/1.5 system-ui,sans-serif;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.35)";
    document.body.append(bubble);
    // Keep the bubble inside the window
    bubble.style.left = `${Math.max(8, Math.min(event.clientX, innerWidth - bubble.offsetWidth - 8))}px`;
    bubble.style.top = `${Math.max(8, Math.min(event.clientY + 10, innerHeight - bubble.offsetHeight - 8))}px`;
  }, true);
  document.addEventListener("click", hideBubble, true);
  document.addEventListener("scroll", hideBubble, true);

  // Messages from the popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "GET_TEXT") sendResponse(document.body.innerText.slice(0, MAX_TEXT));
    if (message.type === "HIGHLIGHT") sendResponse(highlight(message.foods));
  });
}
