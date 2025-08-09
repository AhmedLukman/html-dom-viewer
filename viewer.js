// DOM Tree Viewer Page Script
document.addEventListener('DOMContentLoaded', function() {
  const refreshBtn = document.getElementById('refreshBtn');
  const expandAllBtn = document.getElementById('expandAllBtn');
  const collapseAllBtn = document.getElementById('collapseAllBtn');
  const searchInput = document.getElementById('searchInput');
  const treeContainer = document.getElementById('treeContainer');
  const sourceInfo = document.getElementById('sourceInfo');
  const sourceUrl = document.getElementById('sourceUrl');
  const sourceTitle = document.getElementById('sourceTitle');
  const timestamp = document.getElementById('timestamp');
  const statsContainer = document.getElementById('statsContainer');
  const totalElementsSpan = document.getElementById('totalElements');
  const maxDepthSpan = document.getElementById('maxDepth');
  const uniqueTagsSpan = document.getElementById('uniqueTags');
  
  let currentDOMData = null;
  let expandedNodes = new Set();
  
  // Event listeners
  refreshBtn.addEventListener('click', refreshFromCurrentTab);
  expandAllBtn.addEventListener('click', expandAll);
  collapseAllBtn.addEventListener('click', collapseAll);
  searchInput.addEventListener('input', handleSearch);
  
  // Check for error parameters
  const urlParams = new URLSearchParams(window.location.search);
  const error = urlParams.get('error');
  
  if (error) {
    showError(error);
  } else {
    // Load stored DOM data
    loadStoredDOMData();
  }
  
  function showError(errorType) {
    let errorMessage = '';
    let errorTitle = '';
    
    switch (errorType) {
      case 'restricted':
        errorTitle = 'Access Restricted';
        errorMessage = 'Cannot access chrome:// or extension pages. Please navigate to a regular website and try again.';
        break;
      case 'extraction':
        errorTitle = 'Extraction Failed';
        errorMessage = 'Failed to extract DOM structure from the page. The page might not be fully loaded or accessible.';
        break;
      case 'connection':
        errorTitle = 'Connection Error';
        errorMessage = 'Could not connect to the page. Please refresh the page and try again.';
        break;
      default:
        errorTitle = 'Unknown Error';
        errorMessage = 'An unexpected error occurred while analyzing the DOM structure.';
    }
    
    treeContainer.innerHTML = `
      <div class="error">
        <h3>${errorTitle}</h3>
        <p>${errorMessage}</p>
        <button onclick="refreshFromCurrentTab()" class="btn" style="margin-top: 15px;">Try Again</button>
      </div>
    `;
  }
  
  async function loadStoredDOMData() {
    try {
      const result = await chrome.storage.local.get(['domData', 'sourceUrl', 'sourceTitle', 'timestamp']);
      
      if (result.domData) {
        currentDOMData = result.domData;
        updateSourceInfo(result.sourceUrl, result.sourceTitle, result.timestamp);
        displayDOMTree(result.domData);
      } else {
        treeContainer.innerHTML = '<div class="loading">No DOM data found. Click "Refresh from Current Tab" to analyze a page.</div>';
      }
    } catch (error) {
      console.error('Error loading stored data:', error);
      showError('connection');
    }
  }
  
  function updateSourceInfo(url, title, time) {
    if (url && title) {
      sourceUrl.textContent = new URL(url).hostname;
      sourceTitle.textContent = title;
      timestamp.textContent = new Date(time).toLocaleString();
      sourceInfo.style.display = 'flex';
    }
  }
  
  async function refreshFromCurrentTab() {
    treeContainer.innerHTML = '<div class="loading">Analyzing current page...</div>';
    
    try {
      const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!currentTab) {
        showError('connection');
        return;
      }
      
      if (currentTab.url.startsWith('chrome://') || 
          currentTab.url.startsWith('chrome-extension://') ||
          currentTab.url.startsWith('moz-extension://')) {
        showError('restricted');
        return;
      }
      
      const response = await chrome.tabs.sendMessage(currentTab.id, { action: 'getDOMStructure' });
      
      if (response && response.success) {
        currentDOMData = response.data;
        
        // Store the new data
        await chrome.storage.local.set({
          domData: response.data,
          sourceUrl: currentTab.url,
          sourceTitle: currentTab.title,
          timestamp: Date.now()
        });
        
        updateSourceInfo(currentTab.url, currentTab.title, Date.now());
        displayDOMTree(response.data);
      } else {
        showError('extraction');
      }
    } catch (error) {
      console.error('Error refreshing DOM:', error);
      showError('connection');
    }
  }
  
  function displayDOMTree(domData) {
    if (!domData) {
      showError('extraction');
      return;
    }
    
    treeContainer.innerHTML = '';
    
    // Calculate statistics
    const stats = calculateStats(domData);
    updateStats(stats);
    
    // Create tree
    const rootElement = createNodeElement(domData, true, 0);
    treeContainer.appendChild(rootElement);
  }
  
  function calculateStats(domData) {
    let totalElements = 0;
    let maxDepth = 0;
    const uniqueTags = new Set();
    
    function traverse(node, depth = 0) {
      totalElements++;
      uniqueTags.add(node.tagName);
      maxDepth = Math.max(maxDepth, depth);
      
      if (node.children) {
        node.children.forEach(child => traverse(child, depth + 1));
      }
    }
    
    traverse(domData);
    
    return {
      totalElements,
      maxDepth: maxDepth + 1,
      uniqueTags: uniqueTags.size
    };
  }
  
  function updateStats(stats) {
    totalElementsSpan.textContent = stats.totalElements;
    maxDepthSpan.textContent = stats.maxDepth;
    uniqueTagsSpan.textContent = stats.uniqueTags;
    statsContainer.style.display = 'flex';
  }
  
  function createNodeElement(nodeData, isRoot = false, depth = 0) {
    const nodeDiv = document.createElement('div');
    nodeDiv.className = 'tree-node';
    nodeDiv.setAttribute('data-tag', nodeData.tagName);
    nodeDiv.setAttribute('data-depth', depth);
    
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
        const childElement = createNodeElement(child, false, depth + 1);
        childrenDiv.appendChild(childElement);
      });
      
      nodeDiv.appendChild(childrenDiv);
      
      // Add click handler for collapsing/expanding
      nodeBox.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleNode(nodeDiv, nodeData.tagName + '-' + depth + '-' + Math.random());
      });
      
      nodeBox.style.cursor = 'pointer';
      nodeBox.title = 'Click to collapse/expand';
    }
    
    return nodeDiv;
  }
  
  function toggleNode(nodeDiv, nodeId) {
    const childrenDiv = nodeDiv.querySelector('.node-children');
    if (!childrenDiv) return;
    
    if (expandedNodes.has(nodeId)) {
      childrenDiv.style.display = 'none';
      expandedNodes.delete(nodeId);
    } else {
      childrenDiv.style.display = 'block';
      expandedNodes.add(nodeId);
    }
  }
  
  function expandAll() {
    const allChildren = treeContainer.querySelectorAll('.node-children');
    allChildren.forEach(child => {
      child.style.display = 'block';
    });
    
    const allNodes = treeContainer.querySelectorAll('.tree-node');
    allNodes.forEach((node, index) => {
      expandedNodes.add(node.getAttribute('data-tag') + '-' + index);
    });
  }
  
  function collapseAll() {
    const allChildren = treeContainer.querySelectorAll('.node-children');
    allChildren.forEach(child => {
      child.style.display = 'none';
    });
    expandedNodes.clear();
  }
  
  function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const allNodes = treeContainer.querySelectorAll('.node-box');
    
    // Clear previous highlights
    allNodes.forEach(node => {
      node.classList.remove('highlight');
    });
    
    if (!searchTerm) return;
    
    // Highlight matching nodes
    allNodes.forEach(node => {
      if (node.textContent.toLowerCase().includes(searchTerm)) {
        node.classList.add('highlight');
        
        // Expand parent nodes to show the match
        let parent = node.closest('.tree-node').parentElement;
        while (parent && parent.classList.contains('node-children')) {
          parent.style.display = 'block';
          parent = parent.parentElement.parentElement;
        }
      }
    });
  }
  
  // Make functions globally available
  window.refreshFromCurrentTab = refreshFromCurrentTab;
});
