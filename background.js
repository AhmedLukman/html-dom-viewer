chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  if (message.action === "viewDomTree") {
    try {
      // Extract DOM structure from the current tab
      const results = await chrome.scripting.executeScript({
        target: { tabId: message.tabId },
        func: extractDOMStructure,
      });

      const domData = results[0].result;

      // Create new tab with the DOM viewer
      const newTab = await chrome.tabs.create({
        url: chrome.runtime.getURL("viewer.html"),
      });

      // Wait for the tab to load and send the DOM data
      chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
        if (tabId === newTab.id && info.status === "complete") {
          chrome.tabs.onUpdated.removeListener(listener);
          chrome.tabs.sendMessage(newTab.id, {
            action: "renderDOMTree",
            domData: domData,
            sourceUrl: message.url,
            sourceTitle: message.title,
          });
        }
      });
    } catch (error) {
      console.error("Error extracting DOM:", error);
    }
  }
});

// Function to extract DOM structure (injected into the page)
function extractDOMStructure() {
  const HTML_NS = "http://www.w3.org/1999/xhtml";
  const EXCLUDED_TAGS = new Set(["script"]);

  function buildDOMTree(element, depth = 0) {
    const node = {
      tagName: element.tagName.toLowerCase(),
      depth: depth,
      children: [],
    };

    // Only process children if this is the body element or a child of body
    if (element.tagName.toLowerCase() === "body" || element.closest("body")) {
      for (let child of element.children) {
        if (
          child.nodeType === Node.ELEMENT_NODE &&
          child.namespaceURI === HTML_NS &&
          !EXCLUDED_TAGS.has(child.tagName.toLowerCase())
        ) {
          node.children.push(buildDOMTree(child, depth + 1));
        }
      }
    }

    return node;
  }

  // Start from body element
  const bodyElement = document.body;
  if (bodyElement) {
    return buildDOMTree(bodyElement);
  }

  return null;
}
