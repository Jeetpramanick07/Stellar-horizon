# Stellar Horizon Explorer - Stitch Preserved React Build

This project preserves the uploaded Google Stitch export exactly as static Stitch HTML screens and wraps them in a minimal Vite + React shell for routing and deployment.

## Run locally

```powershell
npm config set registry https://registry.npmjs.org/
npm install
npm run dev
```

## Build

```powershell
npm run build
```

## Routes

- `/` - NASA Eyes Portal / Interstellar Command
- `/star-maps` - Star Maps
- `/telemetry` - Telemetry Mission Control
- `/three` - Three.js solar system animation

The original Stitch files are kept in `public/stitch/`.
