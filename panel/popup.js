// Popup script for DOM tree visualization
document.addEventListener('DOMContentLoaded', function() {
  const refreshBtn = document.getElementById('refreshBtn');
  const treeContainer = document.getElementById('treeContainer');
  
  refreshBtn.addEventListener('click', function() {
    refreshDOMTree();
  });
  
  function refreshDOMTree() {
    // Show loading state
    treeContainer.innerHTML = '<div class="loading">Analyzing DOM structure...</div>';
    
    // Get current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      if (tabs.length === 0) {
        showError('No active tab found');
        return;
      }
      
      const currentTab = tabs[0];
      
      // Check if we can access the tab (not chrome:// or extension pages)
      if (currentTab.url.startsWith('chrome://') || 
          currentTab.url.startsWith('chrome-extension://') ||
          currentTab.url.startsWith('moz-extension://')) {
        showError('Cannot access this page. Please navigate to a regular website.');
        return;
      }
      
      // Send message to content script
      chrome.tabs.sendMessage(currentTab.id, { action: 'getDOMStructure' }, function(response) {
        if (chrome.runtime.lastError) {
          showError('Could not connect to page. Please refresh the page and try again.');
          return;
        }
        
        if (response && response.success) {
          displayDOMTree(response.data);
        } else {
          showError(response ? response.error : 'Failed to extract DOM structure');
        }
      });
    });
  }
  
  function showError(message) {
    treeContainer.innerHTML = `<div class="error">${message}</div>`;
  }
  
  function displayDOMTree(domData) {
    if (!domData) {
      showError('No DOM structure found');
      return;
    }
    
    treeContainer.innerHTML = '';
    
    function createNodeElement(nodeData, isRoot = false) {
      const nodeDiv = document.createElement('div');
      nodeDiv.className = 'tree-node';
      
      // Create the node box
      const nodeBox = document.createElement('div');
      nodeBox.className = 'node-box';
      nodeBox.textContent = nodeData.tagName;
      nodeDiv.appendChild(nodeBox);
      
      // Create children container if there are children
      if (nodeData.children && nodeData.children.length > 0) {
        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'node-children';
        
        nodeData.children.forEach(child => {
          const childElement = createNodeElement(child);
          childrenDiv.appendChild(childElement);
        });
        
        nodeDiv.appendChild(childrenDiv);
      }
      
      return nodeDiv;
    }
    
    const rootElement = createNodeElement(domData, true);
    treeContainer.appendChild(rootElement);
  }
  
  // Auto-refresh on popup open
  refreshDOMTree();
});
