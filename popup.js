document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("viewDomTree");

  button.addEventListener("click", async function () {
    // Get the current active tab
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    // Send message to background script to create new tab with DOM tree
    chrome.runtime.sendMessage({
      action: "viewDomTree",
      tabId: tab.id,
      url: tab.url,
      title: tab.title,
    });

    // Close the popup
    window.close();
  });
});
