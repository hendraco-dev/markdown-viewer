# Markdown Viewer

Zero-install Markdown viewer with Mermaid diagram rendering (including C4 architecture diagrams) and clean PDF export. A single `index.html`: open it in a browser and drop your file.

Built for a recurring need: reviewing architecture docs written in Markdown with embedded Mermaid/C4 diagrams, and exporting them as presentable PDFs, without setting up a toolchain.

## Features

- Renders `.md`, `.markdown`, and `.txt` files in real time
- Full Mermaid support: flowcharts, sequence, class, state, Gantt, ER, user journey, and C4 model (Context, Container, Component)
- PDF export through the browser's native print system: styles, syntax highlighting, and rendered diagrams preserved
- Three view modes: rendered preview, source with syntax highlighting, and split view
- Dark and light themes with persistence
- Drag and drop file loading
- Responsive layout

## Getting started

1. Open `index.html` in any modern browser. No build step, no server.
2. Drop a Markdown file or pick one with the file selector.
3. Use the view buttons to switch modes, and the PDF button to export (disable "Headers and footers" in the print dialog for a clean result).

Try the bundled examples:

- `ejemplo-mermaid.md`: basic diagram types
- `example-c4-architecture.md`: C4 architecture diagrams
- `ejemplo-exportar-pdf.md`: full document for PDF export testing

## Built with

- [Marked.js](https://marked.js.org/) for Markdown parsing
- [Mermaid.js](https://mermaid.js.org/) for diagrams
- [Prism.js](https://prismjs.com/) for syntax highlighting
- Vanilla HTML/CSS/JavaScript, libraries loaded from CDN

## Compatibility

Chrome 80+, Firefox 75+, Safari 13+, Edge 80+.

## License

MIT
