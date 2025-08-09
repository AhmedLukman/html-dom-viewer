# HTML DOM Tree Viewer Extension

## Version 1.0.0

### Features

- Hierarchical DOM tree visualization with vertical layout
- Square node design with L-shaped connectors (horizontal tick centered on node)
- Color-coded HTML tags; tag name only (no attributes)
- Body elements only (excludes head)
- HTML-only filtering (excludes non-HTML like SVG/MathML and <script>)
- Expand/collapse controls (▼/▲) per node; nodes are non-clickable
- Responsive design with horizontal scroll inside the white tree card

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

### Notes

- If the icon doesn't update after changes, remove and re-load the extension in `chrome://extensions` (Chrome caches icons).

For detailed documentation, see README.md
