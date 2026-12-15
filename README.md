# Brutalba.

**Hidden in concrete. Three places, one city.**

A responsive website about three hidden places of brutalist Bratislava:

1. **The Sundial** – Štefan Prokop's monumental sundial by Prístavný most, Petržalka (1988)
2. **The Block on Medená** – residential building by Štefan Svetko and Julián Hauskrecht (1969–1974)
3. **The Vents** – Ivan Matušík's vents behind the former Prior department store, Kamenné námestie (1994–1999)

Exam project *Hidden Places* – Multimedia Production 1, Multimedia Design, Business Academy Aarhus, 2026.
Designed & coded by Nina Mondočková.

## Features
- Responsive layout, EN / SK language switch, dark mode
- Full-width hero video
- Dark interactive map (Leaflet) with the 3 places and 9 archive works, "plan your walk" with Google Maps directions
- Audio guide (ElevenLabs voice), sharing, small photo gallery on every place page
- "Go there" + "Can I go there?" info, history timeline, sketch → drawing → interactive 3D model (Three.js)
- Live sundial, archive with search and opening rows
- Blueprint mode and city soundscape (Web Audio) on the place pages

## Files
- `index.html`, `sundial.html`, `medena.html`, `vents.html`
- `css/style.css` (all pages), `css/redesign.css` (place pages), `css/fonts.css`
- `js/main.js` (menu, archive, map, walk), `js/place.js` (place pages), `js/i18n.js` (language + dark mode)

## Run it
Open `index.html` in a browser, or serve the folder (e.g. `python3 -m http.server 8000`).
Location (Where am I?) needs https or localhost.

## Credits
Photos of the Vents: by the author. Sundial and the archive works: umeniemesta.sk (Galéria mesta Bratislavy).
Map tiles © Esri, map data © OpenStreetMap contributors. Libraries: Leaflet, Three.js. Fonts (self-hosted, OFL): Archivo, Inter, IBM Plex Mono, Unbounded.
