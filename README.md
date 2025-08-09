# HTML DOM Tree Viewer Extension

A Chrome extension to visualize any site's HTML DOM as a clean, hierarchical tree with square nodes and L‑shaped connectors.

## Features

- 🌳 **Hierarchical Tree View**: Vertical tree that preserves element order
- 📦 **Square Node Design**: Each element is a clean, color-coded box (tag name only)
- 🔗 **L‑shaped Connectors**: Vertical trunk + horizontal tick centered on each node
- 🧭 **HTML‑only filtering**: Ignores non‑HTML namespaces (e.g., SVG/MathML) and `<script>`
- 🧩 **Body Elements Only**: Renders elements inside `<body>`
- 🔽 **Expand/Collapse**: Per‑node toggles (▼/▲) to show or hide subtrees
- 🧭 **Header with Source**: Shows page title and a clickable URL
- ↔️ **Card‑only Scrolling**: Horizontal scroll within the white tree card when wide
- 🎨 **Blue Popup Theme + New Icon**: Modern popup and refreshed icon to match the tool
- ⚡ **One‑click Access**: Open the tree from any page

## Installation

1. **Download or Clone**: Get the extension files to your local machine
2. **Open Chrome Extensions**: Navigate to `chrome://extensions/`
3. **Enable Developer Mode**: Toggle the "Developer mode" switch in the top right
4. **Load Extension**: Click "Load unpacked" and select the extension folder
5. **Pin Extension**: Click the puzzle piece icon and pin "HTML DOM Tree Viewer"

## Usage

1. **Visit any website** you want to analyze
2. **Click the extension icon** in the toolbar
3. **Click "View DOM Tree"** in the popup
4. **New tab opens** with the DOM tree visualization (title + URL in the header)

## Tree Structure Features

### Visual Elements

- **Square Nodes**: Each HTML element appears as a colored square box
- **L-shaped Connectors**: Vertical lines down, then horizontal lines to connect nodes
- **Vertical Layout**: Child elements appear below parents in order
- **Color Coding**: Different element types have unique colors:
  - `div` elements: Blue gradient
  - `span` elements: Orange gradient
  - `p` elements: Purple gradient
  - Headings (`h1-h6`): Pink gradient
  - Images (`img`): Cyan gradient
  - Links (`a`): Indigo gradient
  - Lists (`ul`, `ol`, `li`): Brown gradient
  - Tables (`table`, `tr`, `td`, `th`): Blue-grey gradient
  - Forms (`form`, `input`, `button`, etc.): Red gradient
  - Other elements: Green gradient (default)

### Interaction

- **Expand/Collapse** child branches with per‑node toggles (▼/▲)
- **Non‑clickable nodes** by design (no attribute/details modal)
- **Responsive layout** with horizontal scroll inside the white tree card when needed

## File Structure

```
html-dom-viewer/
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup interface
├── popup.js              # Popup functionality
├── background.js         # Background script for DOM extraction
├── content.js            # Content script (minimal)
├── viewer.html           # DOM tree viewer page
├── viewer.css            # Styling for the tree visualization
├── viewer.js             # Tree rendering and interaction logic
├── icon.svg              # Extension icon (blue theme, DOM nodes + connectors)
└── README.md            # This file
```

## Technical Details

### DOM Extraction

- Uses Chrome's scripting API to extract DOM structure from the active tab
- Processes only elements within the `<body>` tag
- Filters to HTML namespace only; excludes `<script>` and non‑HTML (e.g., SVG/MathML)
- Builds a hierarchical data structure preserving parent-child relationships
- Maintains element order for accurate representation

### Tree Rendering

- CSS‑based tree structure with indentation via nested containers
- L‑shaped connectors using CSS pseudo‑elements; horizontal tick centered on node
- Horizontal overflow handled inside the white tree card only
- Smooth, readable visuals with color‑coded tags

### Browser Compatibility

- Designed for Chrome (Manifest V3)
- Can be adapted for other Chromium-based browsers
- Uses modern web APIs (chrome.scripting, chrome.tabs)

## Permissions Explained

- `activeTab`: Access current tab's content to extract DOM
- `tabs`: Create new tabs for the tree viewer
- `scripting`: Inject scripts to extract DOM structure

## Development

To modify or extend the extension:

1. Edit the relevant files
2. Reload the extension in `chrome://extensions/`
3. Test on different websites
4. Package for distribution if needed

## Troubleshooting

- **Extension not working**: Check that developer mode is enabled
- **No tree displayed**: Ensure the website has loaded completely
- **Missing elements**: Non‑HTML elements (e.g., SVG) and `<script>` are intentionally excluded
- **Permission errors**: Make sure the extension has required permissions
- **Icon didn’t update**: Remove and re‑load the extension in `chrome://extensions` (Chrome caches icons)

## Future Enhancements

- Add search functionality to find specific elements
- Optional element attributes/details on demand
- Export tree structure as image or text
- Add filtering options for specific element types
- Implement real-time DOM updates

## License

This project is open source and available under the MIT License.
