# VELOCITY — 3D Car Showcase

A responsive, Apple-inspired white landing page featuring a procedural 3D car built with Three.js, smooth GSAP entrance transitions, selectable paint finishes, and model/spec tabs.

## Requirements
- Node.js 18.18+ (Node 20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Features
- Procedural 3D coupe model (no external 3D model download required)
- Three.js lighting, materials, floor and soft shadow
- Pointer-responsive 3D rotation and gentle idle movement
- GSAP entrance animations and model transitions
- Four live paint color choices
- Model selector and specification panels
- Responsive mobile navigation and layout

## Project structure
```text
src/
  App.jsx       Main page, model tabs and UI state
  CarScene.jsx  Three.js scene and procedural car geometry
  main.jsx      React entry point
  styles.css    Responsive Apple-inspired styling
```

## Customization
- Edit `models` in `src/App.jsx` to change model names and displayed specifications.
- Edit `colors` in `src/App.jsx` to add or change paint finishes.
- Edit `makeCar()` in `src/CarScene.jsx` to adjust the procedural car geometry and materials.

The model names, specifications, and prices are illustrative demo content, not real vehicle specifications or offers.