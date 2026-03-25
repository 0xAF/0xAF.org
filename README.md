# 0xAF.org

Personal portfolio site for Stanislav Lechev [0xAF] / LZ2SLL.

Cyberpunk-themed one-page site with an interactive terminal emulator, matrix rain effect, and dark/light theme toggle.

## Sections

- **Hero** — Matrix rain canvas, ASCII art, typewriter animation
- **About** — Bio, languages, gravatar
- **Skills** — Systems, Web, Data & Infra, Tools
- **Ham Radio** — LZ2SLL callsign, WebSDR, OpenWebRX+ contributions
- **Meshtastic** — MeshGram-Plus, mesh network projects
- **Projects** — Active projects + archived "attic" projects
- **Contact** — Social links
- **Terminal** — Interactive shell with virtual filesystem, tab completion, command history

## Tech Stack

- [Astro](https://astro.build) v4 (static output)
- Vanilla CSS with custom properties (dark/light theming)
- Vanilla JavaScript (no frameworks)
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) font

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # Output: dist/
npm run preview   # Preview production build
```

## Deployment

Static site deployed to [Cloudflare Pages](https://pages.cloudflare.com/).

- Build command: `npm run build`
- Output directory: `dist`

## License

All rights reserved. Source code is provided for reference only.
