# HTML DOM Viewer Extension

A Chrome browser extension that visualizes HTML DOM structure as a hierarchical tree with square nodes and connecting lines in a **full-page interface**. This extension helps developers understand the structure of web pages by displaying only the body elements in a clean, tree-like format.

## Features

- 📊 **Full-Page Tree Visualization**: Opens in a dedicated tab with a large, clear view
- 🎯 **Body Elements Only**: Focuses on body content, excluding head elements
- 🏷️ **Clean Element Names**: Shows only tag names (div, span, etc.) without attributes
- 🔄 **Real-time Analysis**: Updates DOM tree from any tab
- 🎨 **Visual Connections**: Straight lines connect parent and child elements
- � **Search Functionality**: Find specific elements with real-time highlighting
- 📈 **DOM Statistics**: Shows total elements, max depth, and unique tags
- 🌟 **Interactive Features**: Expand/collapse nodes, hover effects
- 📱 **Responsive Design**: Works on different screen sizes

## Installation

### Load as Unpacked Extension (Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the `html-dom-viewer` folder
5. The extension icon should appear in your Chrome toolbar

### Using the Extension

1. Navigate to any website
2. Click the HTML DOM Viewer extension icon in the toolbar
3. A new tab will open showing the hierarchical DOM tree structure
4. Use the controls to refresh, expand/collapse, or search through the tree

## Project Structure

```
html-dom-viewer/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for handling clicks
├── content.js            # Content script for DOM extraction
├── viewer.html           # Full-page tree viewer interface
├── viewer.js             # Viewer page functionality
├── panel/
│   ├── popup.html        # Legacy popup (kept for reference)
│   └── popup.js          # Legacy popup script
├── icons/
│   ├── icon16.png        # 16x16 icon
│   ├── icon48.png        # 48x48 icon
│   ├── icon128.png       # 128x128 icon
│   └── create-icons.ps1  # Icon generation script
├── icon-generator.html   # Alternative icon generator
├── test-page.html        # Demo page for testing
└── README.md            # This file
```

## How It Works

1. **Background Service Worker**: `background.js` handles extension icon clicks and opens the viewer tab
2. **Content Script**: `content.js` runs on every web page and extracts the DOM structure starting from the `<body>` element
3. **Data Storage**: DOM data is temporarily stored using Chrome's storage API
4. **Full-Page Viewer**: `viewer.html` and `viewer.js` provide a comprehensive interface with:
   - Large tree visualization with square boxes and connecting lines
   - Search functionality with real-time highlighting
   - Expand/collapse controls for better navigation
   - DOM statistics and source information
   - Responsive design for different screen sizes

## Interface Features

### Tree Visualization
- **Square Nodes**: Light blue gradient squares with blue borders
- **Element Names**: Display only tag names (e.g., "div", "span", "article")
- **Connection Lines**: Gray gradient lines showing parent-child relationships
- **Hierarchy**: Indented structure with vertical and horizontal connecting lines
- **Hover Effects**: Interactive animations when hovering over nodes

### Controls
- **Refresh Button**: Analyzes the currently active tab
- **Expand/Collapse All**: Quick navigation through large trees
- **Search Box**: Real-time element search with highlighting
- **Statistics Panel**: Shows total elements, max depth, and unique tag count

### Information Display
- **Source Info**: Shows the analyzed page URL, title, and timestamp
- **Error Handling**: Clear messages for restricted pages or connection issues
- **Loading States**: Visual feedback during DOM analysis

## Limitations

- Only works on regular web pages (not chrome:// or extension pages)
- Requires page refresh if content changes significantly
- Shows static snapshot of DOM at the time of analysis

## Development

To modify the extension:

1. Edit the source files
2. Go to `chrome://extensions/`
3. Click the refresh button on the HTML DOM Viewer extension
4. Test your changes

## Browser Compatibility

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

## License

This project is open source and available under the MIT License.
