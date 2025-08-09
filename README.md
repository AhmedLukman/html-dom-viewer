# HTML DOM to SVG Tree (Extension)

A minimal Chrome/Edge extension to export the current page's BODY DOM as a vertical tree SVG with square nodes connected by straight lines. Nodes are labeled with the element tag name only (e.g., div, span). Attributes are not included.

## Features
- Traverses `document.body` only
- Square nodes; straight-line edges
- Vertical layout (parent above children, centered)
- Adjustable box size and spacing from the popup
- Preview in a new tab or download the SVG

## Install
1. Open Chrome or Edge.
2. Go to `chrome://extensions/` or `edge://extensions/`.
3. Enable "Developer mode".
4. Click "Load unpacked" and select this folder.

## Usage
- Navigate to any page you want to inspect.
- Click the extension icon.
- Optionally adjust box size and spacing.
- Click "Preview" to open the generated SVG in a new tab; or "Download SVG" to save it.

## Notes
- Only element nodes under `<body>` are included.
- Text nodes, comments, and attributes are ignored.
- Very large pages can produce large SVGs.

## Privacy
- Runs locally on the active tab; no network calls.
