let domData = null;

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "renderDOMTree") {
    domData = message.domData;
    displaySourceInfo(message.sourceUrl, message.sourceTitle);
    renderDOMTree(domData);
  }
});

function displaySourceInfo(url, title) {
  const titleEl = document.getElementById("sourceTitle");
  const linkEl = document.getElementById("sourceLink");
  if (titleEl) titleEl.textContent = title || url || "Untitled";
  if (linkEl) {
    linkEl.textContent = url || "";
    linkEl.href = url || "#";
  }
}

function renderDOMTree(data) {
  const treeContainer = document.getElementById("domTree");

  if (!data) {
    treeContainer.innerHTML =
      '<div class="loading">No DOM data available</div>';
    return;
  }

  treeContainer.innerHTML = "";
  const inner = document.createElement("div");
  inner.className = "dom-tree-inner";
  const treeElement = createTreeNode(data);
  inner.appendChild(treeElement);
  treeContainer.appendChild(inner);
}

function createTreeNode(nodeData) {
  const treeNode = document.createElement("div");
  treeNode.className = "tree-node";

  // Create the node element
  const nodeElement = document.createElement("div");
  nodeElement.className = `node ${nodeData.tagName}`;
  nodeElement.textContent = nodeData.tagName;

  treeNode.appendChild(nodeElement);

  // Add expand/collapse toggle if node has children
  let toggleBtn = null;
  const hasChildren = !!(nodeData.children && nodeData.children.length > 0);
  if (hasChildren) {
    toggleBtn = document.createElement("button");
    toggleBtn.className = "toggle";
    // Expanded by default: show down arrow
    toggleBtn.textContent = "▼";
    toggleBtn.setAttribute("aria-label", "Collapse children");
    toggleBtn.setAttribute("aria-expanded", "true");
    // prevent node click when toggling
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const collapsed = treeNode.classList.toggle("collapsed");
      if (collapsed) {
        toggleBtn.textContent = "▲"; // collapsed state
        toggleBtn.setAttribute("aria-label", "Expand children");
        toggleBtn.setAttribute("aria-expanded", "false");
      } else {
        toggleBtn.textContent = "▼"; // expanded state
        toggleBtn.setAttribute("aria-label", "Collapse children");
        toggleBtn.setAttribute("aria-expanded", "true");
      }
    });
    treeNode.appendChild(toggleBtn);
  }

  // Create children container if there are children
  if (hasChildren) {
    const childrenContainer = document.createElement("div");
    childrenContainer.className = "children";

    // Sort children to maintain order (first child at top)
    nodeData.children.forEach((child, index) => {
      const childNode = createTreeNode(child);
      childrenContainer.appendChild(childNode);
    });

    treeNode.appendChild(childrenContainer);
  }

  return treeNode;
}

// Initialize the viewer when the page loads
document.addEventListener("DOMContentLoaded", () => {
  const treeContainer = document.getElementById("domTree");
  treeContainer.innerHTML = '<div class="loading">Loading DOM tree...</div>';

  // Add some helpful instructions if no data is loaded
  setTimeout(() => {
    if (!domData) {
      treeContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <h3>Welcome to DOM Tree Viewer!</h3>
                    <p style="margin: 20px 0;">To view a website's DOM structure:</p>
                    <ol style="text-align: left; max-width: 400px; margin: 0 auto;">
                        <li>Navigate to any website</li>
                        <li>Click the DOM Tree Viewer extension icon</li>
                        <li>Click "View DOM Tree" button</li>
                    </ol>
                    <p style="margin-top: 20px; font-style: italic;">
                        The tree will show all body elements in a hierarchical structure
                    </p>
                </div>
            `;
    }
  }, 1000);
});


