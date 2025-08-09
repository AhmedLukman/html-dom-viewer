# HTML DOM Tree Viewer Extension

## Version 1.0.0

### Features

- Hierarchical DOM tree visualization
- Square node design with L-shaped connectors
- Color-coded HTML elements
- Body elements only (excludes head)
- Clean vertical layout showing element order
- Interactive node details
- Responsive design

### Installation

1. Open Chrome and go to chrome://extensions/
2. Enable "Developer mode"
3. Click "Load unpacked" and select this folder
4. Pin the extension to your toolbar

### Usage

1. Visit any website
2. Click the extension icon
3. Click "View DOM Tree"
4. View the hierarchical structure in a new tab

### File Structure

- manifest.json: Extension configuration
- popup.html/js: Extension popup interface
- background.js: DOM extraction logic
- viewer.html/css/js: Tree visualization
- content.js: Content script bridge

### Browser Support

- Chrome (Manifest V3)
- Other Chromium-based browsers

### Permissions

- activeTab: Access current page content
- tabs: Create new tabs for viewer
- scripting: Extract DOM structure

For detailed documentation, see README.md
