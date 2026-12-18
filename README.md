# Kyaw Zay Ya Hein — Portfolio

Personal engineering & design portfolio built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion**.

## Design System — Mineral Parchment × Cosmic Midnight Architecture

- **Brand Identity**: Approved Variation B Origami KZ Monogram (`Compact` desktop / `Micro` mobile)
- **Typography**: `Fraunces` (Display & Editorial Serif) · `Nunito` (Body) · `JetBrains Mono` (Telemetry, Coordinates & Specs)
- **Dual-Theme Palette**:
  - **Mineral Parchment** *(default)*: Tactile `#E9E5EE` mineral stone + `#0B0920` Cosmic Midnight ink + `#5A32B8` Royal Violet accents + full-bleed `#0B0920` Cosmic Midnight interactive theater bands
  - **Cosmic Midnight**: Full `#060412` deep-space canvas with Luminous Lavender `#DCC5FF` & Electric Violet `#7447C8` accents
- **Interactive Craft**:
  - Live **MatchGuard Order State Engine** (`PLACED → ACCEPTED → SHIPPED → COMPLETED`, SEC-01..13)
  - Live **Baganetic A* Shortest-Path Lab** (calibrated admissible heuristic over Bagan pagoda road graph)
  - Live **DayofGlow Hybrid AI Mode Telemetry**
  - **`⌘K` / `Ctrl+K` Command Palette** for instant navigation, theme toggle, résumé download, and email copy

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.
In your repository **Settings → Pages**, set **Source** to **GitHub Actions**, and every push to `main` will automatically build and publish `dist/` to `https://kyawzayyahein.github.io/portfolio/`.
