// Content script to extract DOM structure
(function() {
  
  function extractBodyDOM() {
    const body = document.body;
    if (!body) return null;
    
    function buildNodeTree(element) {
      // Only include actual HTML elements, skip text nodes and comments
      if (element.nodeType !== Node.ELEMENT_NODE) {
        return null;
      }
      
      const tagName = element.tagName.toLowerCase();
      
      const node = {
        tagName: tagName,
        children: []
      };
      
      // Process child elements
      for (let child of element.children) {
        const childNode = buildNodeTree(child);
        if (childNode) {
          node.children.push(childNode);
        }
      }
      
      return node;
    }
    
    return buildNodeTree(body);
  }
  
  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getDOMStructure') {
      try {
        const domStructure = extractBodyDOM();
        sendResponse({ success: true, data: domStructure });
      } catch (error) {
        sendResponse({ success: false, error: error.message });
      }
    }
    return true; // Keep message channel open for async response
  });
  
})();
