// Content script - minimal, mainly for receiving messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "renderDOMTree") {
    // This will be handled by viewer.js when it's loaded
    return true;
  }
});
