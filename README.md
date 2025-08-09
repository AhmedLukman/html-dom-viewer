# HTML DOM Tree Viewer Extension

A Chrome browser extension that visualizes the HTML DOM structure of any website in a hierarchical tree format with square nodes and L-shaped connectors.

## Features

- 🌳 **Hierarchical Tree View**: Displays DOM elements in a vertical tree structure
- 📦 **Square Node Design**: Each HTML element is represented as a styled square box
- 🔗 **L-shaped Connectors**: Clean vertical-then-horizontal lines connecting parent and child elements
- 🎯 **Body Elements Only**: Focuses only on body content, ignoring head elements
- 🏷️ **Element Names Only**: Shows only tag names (div, span, p, etc.) without attributes
- 🎨 **Color-coded Elements**: Different element types have distinct colors for easy identification
- 📱 **Responsive Design**: Works on different screen sizes
- ⚡ **One-click Access**: Simple popup interface to generate DOM tree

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
4. **New tab opens** with the DOM tree visualization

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

### Interactive Features

- **Click any node** to see element details (tag name, depth level, children count)
- **Hover effects** for better visual feedback
- **Responsive design** that adapts to screen size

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
└── README.md            # This file
```

## Technical Details

### DOM Extraction

- Uses Chrome's scripting API to extract DOM structure from the active tab
- Processes only elements within the `<body>` tag
- Builds a hierarchical data structure preserving parent-child relationships
- Maintains element order for accurate representation

### Tree Rendering

- CSS-based tree structure with proper indentation
- L-shaped connectors using CSS pseudo-elements (::before, ::after)
- Responsive design that works on mobile and desktop
- Smooth animations and hover effects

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
- **Missing elements**: Some dynamic content may not be captured immediately
- **Permission errors**: Make sure the extension has required permissions

## Future Enhancements

- Add search functionality to find specific elements
- Include element attributes as optional details
- Export tree structure as image or text
- Add filtering options for specific element types
- Implement real-time DOM updates

## License

This project is open source and available under the MIT License.
