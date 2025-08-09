async function execInTab(fn, args = []) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) throw new Error('No active tab');
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: 'MAIN',
    func: fn,
    args,
  });
  return result;
}

// Function executed in the page context; fully self-contained.
function pageGenerateSvg(options) {
  function buildTreeFromBody() {
    function toNode(el) {
      return {
        tag: el.tagName.toLowerCase(),
        children: el.tagName.toLowerCase() === 'svg' ? [] : Array.from(el.children).map(toNode),
      };
    }
    if (!document.body) return null;
    return toNode(document.body);
  }

  function layoutTree(root, { box = 60, h = 40, v = 20 }) {
    // Vertical list layout: siblings stacked top-to-bottom; indent increases with depth.
    const indent = h; // reuse h parameter as horizontal indent
    const nodeSize = { w: box, h: box };
    const positions = new Map();
    let currentY = 0;
    let maxDepth = 0;

    function walk(node, depth) {
      maxDepth = Math.max(maxDepth, depth);
      const x = depth * indent;
      const y = currentY;
      positions.set(node, { x, y });
      currentY += nodeSize.h + v;
      if (node.children && node.children.length) {
        for (const child of node.children) {
          walk(child, depth + 1);
        }
      }
    }

    walk(root, 0);
    const width = nodeSize.w + indent * maxDepth;
    const height = Math.max(nodeSize.h, currentY - v + 0);
    return { positions, size: { width, height }, nodeSize, indent };
  }

  function getElementColor(tagName) {
    // Color palette for different HTML elements
    const colors = {
      // Structural elements - Blue tones
      'html': '#1e40af',
      'body': '#3b82f6',
      'main': '#60a5fa',
      'article': '#93c5fd',
      'section': '#bfdbfe',
      'aside': '#dbeafe',
      
      // Headers - Purple tones
      'h1': '#7c3aed',
      'h2': '#8b5cf6',
      'h3': '#a78bfa',
      'h4': '#c4b5fd',
      'h5': '#ddd6fe',
      'h6': '#ede9fe',
      'header': '#6d28d9',
      'hgroup': '#8b5cf6',
      
      // Navigation - Green tones
      'nav': '#059669',
      'menu': '#10b981',
      'menuitem': '#34d399',
      
      // Content containers - Orange/Yellow tones
      'div': '#2563eb', // Changed to blue
      'span': '#f97316',
      'p': '#fb923c',
      'blockquote': '#fdba74',
      'pre': '#fed7aa',
      'code': '#ffedd5',
      
      // Lists - Teal tones
      'ul': '#0d9488',
      'ol': '#14b8a6',
      'li': '#2dd4bf',
      'dl': '#5eead4',
      'dt': '#99f6e4',
      'dd': '#ccfbf1',
      
      // Tables - Indigo tones
      'table': '#4338ca',
      'thead': '#5b21b6',
      'tbody': '#7c3aed',
      'tfoot': '#8b5cf6',
      'tr': '#a78bfa',
      'td': '#c4b5fd',
      'th': '#ddd6fe',
      'caption': '#ede9fe',
      'colgroup': '#f3f4f6',
      'col': '#f9fafb',
      
      // Forms - Pink/Rose tones
      'form': '#be185d',
      'fieldset': '#e11d48',
      'legend': '#f43f5e',
      'label': '#fb7185',
      'input': '#fda4af',
      'textarea': '#fecdd3',
      'select': '#fed7e2',
      'option': '#fef2f2',
      'button': '#dc2626',
      'datalist': '#fca5a5',
      
      // Media - Emerald tones
      'img': '#047857',
      'picture': '#059669',
      'source': '#10b981',
      'video': '#34d399',
      'audio': '#6ee7b7',
      'track': '#a7f3d0',
      'canvas': '#d1fae5',
      'svg': '#a855f7', // Changed to purple
      'figure': '#065f46',
      'figcaption': '#064e3b',
      
      // Interactive - Cyan tones
      'a': '#0891b2',
      'link': '#0e7490',
      'area': '#155e75',
      'map': '#164e63',
      'details': '#0c4a6e',
      'summary': '#075985',
      
      // Text formatting - Slate tones
      'strong': '#374151',
      'b': '#4b5563',
      'em': '#6b7280',
      'i': '#9ca3af',
      'small': '#d1d5db',
      'sub': '#e5e7eb',
      'sup': '#f3f4f6',
      'mark': '#fbbf24',
      'del': '#ef4444',
      'ins': '#22c55e',
      'cite': '#8b5a2b',
      'q': '#92400e',
      'abbr': '#a16207',
      'dfn': '#ca8a04',
      'time': '#eab308',
      'var': '#facc15',
      'samp': '#fde047',
      'kbd': '#fef08a',
      
      // Semantic - Custom colors
      'address': '#7c2d12',
      'hr': '#78716c',
      'br': '#a8a29e',
      'wbr': '#d6d3d1',
      
      // Script/Style - Red tones
      'script': '#dc2626',
      'noscript': '#ef4444',
      'style': '#f87171',
      
      // Meta elements - Gray tones
      'head': '#111827',
      'title': '#1f2937',
      'meta': '#374151',
      'base': '#4b5563',
      
      // Ruby annotation - Violet tones
      'ruby': '#7c3aed',
      'rt': '#8b5cf6',
      'rp': '#a78bfa',
      
      // Web components - Amber tones
      'template': '#d97706',
      'slot': '#f59e0b',
      
      // Deprecated/rare - Neutral
      'center': '#6b7280',
      'font': '#9ca3af',
      'frame': '#d1d5db',
      'frameset': '#e5e7eb'
    };
    
    return colors[tagName] || '#64748b'; // Default gray for unknown elements
  }

  function getThemeColors(theme) {
    const themes = {
      light: {
        bg: '#fafafa',
        nodeStroke: '#e2e8f0',
        lineStroke: '#64748b',
        textFill: '#ffffff'
      },
      dark: {
        bg: '#1a1a1a',
        nodeStroke: '#374151',
        lineStroke: '#6b7280',
        textFill: '#ffffff'
      },
      blueprint: {
        bg: '#0f4c75',
        nodeStroke: '#3282b8',
        lineStroke: '#60a5fa',
        textFill: '#ffffff'
      }
    };
    return themes[theme] || themes.light;
  }

  function generateLegend(usedElements, options) {
    if (!options.showLegend) return '';
    
    const { theme = 'light' } = options;
    const colors = getThemeColors(theme);
    
    // Group elements by category for better organization
    const categories = {
      'Structure': ['html', 'body', 'main', 'article', 'section', 'aside'],
      'Headers': ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup'],
      'Navigation': ['nav', 'menu', 'menuitem'],
      'Content': ['div', 'span', 'p', 'blockquote', 'pre', 'code'],
      'Lists': ['ul', 'ol', 'li', 'dl', 'dt', 'dd'],
      'Tables': ['table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'caption'],
      'Forms': ['form', 'fieldset', 'legend', 'label', 'input', 'textarea', 'select', 'button'],
      'Media': ['img', 'picture', 'video', 'audio', 'canvas', 'svg', 'figure'],
      'Interactive': ['a', 'link', 'details', 'summary']
    };
    
    let legendSvg = '';
    let legendY = 20;
    const legendX = 20;
    const itemHeight = 20;
    const boxSize = 12;
    
    // Title
    legendSvg += `<text x="${legendX}" y="${legendY}" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="600" fill="${colors.textFill}">Element Legend</text>`;
    legendY += 25;
    
    // Create legend items for used elements only
    for (const [category, elements] of Object.entries(categories)) {
      const usedInCategory = elements.filter(el => usedElements.has(el));
      if (usedInCategory.length === 0) continue;
      
      // Category header
      legendSvg += `<text x="${legendX}" y="${legendY}" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="600" fill="${colors.textFill}" opacity="0.8">${category}:</text>`;
      legendY += 18;
      
      // Elements in category
      for (const element of usedInCategory) {
        const color = getElementColor(element);
        legendSvg += `<rect x="${legendX + 10}" y="${legendY - boxSize}" width="${boxSize}" height="${boxSize}" fill="${color}" stroke="${colors.nodeStroke}" stroke-width="0.5" />`;
        legendSvg += `<text x="${legendX + 10 + boxSize + 6}" y="${legendY - 2}" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="${colors.textFill}">&lt;${element}&gt;</text>`;
        legendY += itemHeight;
      }
      legendY += 5; // Extra space between categories
    }
    
    return legendSvg;
  }

  function renderSVG(root, layout, options) {
    const { positions, size, nodeSize } = layout;
    const { theme = 'light', fontSize = 12, showLabels = true, showLegend = false } = options;
    const colors = getThemeColors(theme);
    const pad = 10;

    function esc(text) {
      const span = document.createElement('span');
      span.textContent = text;
      return span.innerHTML;
    }

    let edges = '';
    let nodes = '';
    const usedElements = new Set();

    function walk(node) {
      const pos = positions.get(node);
      const x = pad + pos.x;
      const y = pad + pos.y;

      // Track used elements for legend
      usedElements.add(node.tag);

      // Get unique color for this element type
      const nodeColor = getElementColor(node.tag);
      
      nodes += `<rect x="${x}" y="${y}" width="${nodeSize.w}" height="${nodeSize.h}" fill="${nodeColor}" stroke="${colors.nodeStroke}" stroke-width="1" />`;
      
      if (showLabels) {
        nodes += `<text x="${x + nodeSize.w / 2}" y="${y + nodeSize.h / 2}" dominant-baseline="middle" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="${fontSize}" fill="${colors.textFill}" font-weight="500">${esc(node.tag)}</text>`;
      }

      if (node.children && node.children.length) {
        const parentRightX = x + nodeSize.w;
        const parentCy = y + nodeSize.h / 2;
        for (const child of node.children) {
          const cpos = positions.get(child);
          const cx = pad + cpos.x; // child's left
          const cy = pad + cpos.y + nodeSize.h / 2; // child's center
          
          // L-shaped connector: horizontal from parent, then vertical, then horizontal to child
          const midX = parentRightX + 10; // small gap from parent
          edges += `<line x1="${parentRightX}" y1="${parentCy}" x2="${midX}" y2="${parentCy}" stroke="${colors.lineStroke}" stroke-width="1" />`;
          edges += `<line x1="${midX}" y1="${parentCy}" x2="${midX}" y2="${cy}" stroke="${colors.lineStroke}" stroke-width="1" />`;
          edges += `<line x1="${midX}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="${colors.lineStroke}" stroke-width="1" />`;
          walk(child);
        }
      }
    }

    walk(root);

    // Generate legend if requested
    const legend = generateLegend(usedElements, options);
    const legendWidth = showLegend ? 200 : 0;
    const totalWidth = Math.ceil(size.width + 20 + legendWidth);
    const W = totalWidth;
    const H = Math.ceil(size.height + 20);

    // Position legend on the right side
    let legendSvg = '';
    if (legend) {
      const legendX = size.width + 40;
      legendSvg = `<g transform="translate(${legendX}, 0)">${legend}</g>`;
    }

    const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n  <rect x="0" y="0" width="${W}" height="${H}" fill="${colors.bg}"/>\n  <g>\n    ${edges}\n    ${nodes}\n  </g>\n  ${legendSvg}\n</svg>`;
    return svg;
  }

  function fileNameFromLocation() {
    const { hostname, pathname } = window.location;
    const cleanPath = pathname.replace(/\/+$/, '').replace(/\//g, '_') || 'root';
    return `${hostname || 'page'}${cleanPath ? '_' + cleanPath : ''}_body_dom.svg`;
  }

  const tree = buildTreeFromBody();
  if (!tree) return null;
  const layout = layoutTree(tree, options || {});
  const svg = renderSVG(tree, layout, options || {});
  const name = fileNameFromLocation();
  return { svg, name };
}

function getOptions() {
  return {
    box: Number(document.getElementById('boxSize').value || 60),
    h: Number(document.getElementById('hSpacing').value || 40),
    v: Number(document.getElementById('vSpacing').value || 20),
    fontSize: Number(document.getElementById('fontSize').value || 12),
    theme: document.getElementById('theme').value || 'light',
    showLabels: document.getElementById('showLabels').value === 'true',
    showLegend: document.getElementById('showLegend').value === 'true'
  };
}

function showStatus(message, type = 'success') {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = `status ${type}`;
  setTimeout(() => {
    status.style.display = 'none';
  }, 3000);
}

async function preview() {
  try {
    const options = getOptions();
    const result = await execInTab(pageGenerateSvg, [options]);
    if (!result) {
      showStatus('No BODY found on this page.', 'error');
      return;
    }

    const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(result.svg);
    chrome.tabs.create({ url: dataUrl });
    showStatus('Preview opened in new tab!');
  } catch (error) {
    showStatus('Error generating preview.', 'error');
    console.error(error);
  }
}

async function downloadSvg() {
  try {
    const options = getOptions();
    const result = await execInTab(pageGenerateSvg, [options]);
    if (!result) {
      showStatus('No BODY found on this page.', 'error');
      return;
    }

    const blob = new Blob([result.svg], { type: 'image/svg+xml' });
    const blobUrl = URL.createObjectURL(blob);
    await chrome.downloads.download({ url: blobUrl, filename: result.name, saveAs: true });
    showStatus('SVG download started!');
  } catch (error) {
    showStatus('Error downloading SVG.', 'error');
    console.error(error);
  }
}

function applyPreset(preset) {
  const presets = {
    compact: { boxSize: 40, hSpacing: 25, vSpacing: 10, fontSize: 10 },
    default: { boxSize: 60, hSpacing: 40, vSpacing: 20, fontSize: 12 },
    spacious: { boxSize: 80, hSpacing: 60, vSpacing: 30, fontSize: 14 }
  };
  
  const config = presets[preset];
  if (config) {
    document.getElementById('boxSize').value = config.boxSize;
    document.getElementById('hSpacing').value = config.hSpacing;
    document.getElementById('vSpacing').value = config.vSpacing;
    document.getElementById('fontSize').value = config.fontSize;
    showStatus(`Applied ${preset} preset!`);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  // Main action buttons
  document.getElementById('preview').addEventListener('click', preview);
  document.getElementById('download').addEventListener('click', downloadSvg);
  
  // Preset buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      applyPreset(preset);
    });
  });
  
  // Auto-save settings
  const settings = ['boxSize', 'hSpacing', 'vSpacing', 'fontSize', 'theme', 'showLabels', 'showLegend'];
  settings.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      // Load saved value
      const saved = localStorage.getItem(`dom-visualizer-${id}`);
      if (saved !== null) {
        element.value = saved;
      }
      
      // Save on change
      element.addEventListener('change', () => {
        localStorage.setItem(`dom-visualizer-${id}`, element.value);
      });
    }
  });
});
