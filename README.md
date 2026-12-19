# VerveSpec — Website

> **Beyond the spec sheet.**  
> AI-powered Tech UGC Studio covering **AI**, **Tech**, **Software**, and **Hardware**.

Built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React** — using a custom obsidian & prism color palette sampled directly from the official VerveSpec **VS** logo.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Color Palette (from the VS Logo)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Obsidian Canvas | `#101318` | Primary background (seamless logo match) |
| Void Slate | `#0A0C10` | Recessed footer & contrast depth |
| Surface | `#151922` | Cards & elevated containers |
| VS Coral | `#FC6B5A` | Hardware accent & warm gradient stop |
| VS Gold | `#EBD290` | Software accent & mid gradient stop |
| VS Mint | `#5BCFC4` | AI accent & live status indicators |
| VS Sky | `#49A7DD` | Secondary prism blend |
| VS Violet | `#8F40E7` | Tech Landscape accent & cool gradient stop |

## Adding Real Instagram Reels / YouTube Shorts Later

Open [`src/data/reels.js`](./src/data/reels.js) and update or append items inside the `REELS` array. Each entry supports:

- `status`: `'live'` or `'upcoming'`
- `thumbnailUrl`: optional cover image (place inside `public/reels/`)
- `videoUrl`: optional short looping `.mp4` / `.webm` preview clip
- `embedUrl`: optional official Instagram/YouTube embed URL
- `externalUrl`: link to the live Instagram Reel or YouTube Short

## Brand Contact

- **Instagram:** [@vervespec](https://instagram.com/vervespec)
- **Email:** vervespec@gmail.com
- **YouTube:** Coming Soon
