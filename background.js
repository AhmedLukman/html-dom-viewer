// Background service worker for HTML DOM Viewer extension
chrome.action.onClicked.addListener(async (tab) => {
  // Check if we can access the tab
  if (tab.url.startsWith('chrome://') || 
      tab.url.startsWith('chrome-extension://') ||
      tab.url.startsWith('moz-extension://')) {
    // Show notification for restricted pages
    chrome.tabs.create({
      url: chrome.runtime.getURL('viewer.html?error=restricted')
    });
    return;
  }
  
  try {
    // Get DOM structure from the current tab
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getDOMStructure' });
    
    if (response && response.success) {
      // Store the DOM data temporarily
      await chrome.storage.local.set({ 
        domData: response.data,
        sourceUrl: tab.url,
        sourceTitle: tab.title,
        timestamp: Date.now()
      });
      
      // Open the viewer page
      chrome.tabs.create({
        url: chrome.runtime.getURL('viewer.html')
      });
    } else {
      // Open viewer with error
      chrome.tabs.create({
        url: chrome.runtime.getURL('viewer.html?error=extraction')
      });
    }
  } catch (error) {
    console.error('Error getting DOM structure:', error);
    // Open viewer with error
    chrome.tabs.create({
      url: chrome.runtime.getURL('viewer.html?error=connection')
    });
  }
});
