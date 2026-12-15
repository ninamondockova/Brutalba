# Brutalba. - Hidden places in concrete

Exam project, Multimedia Production 1, 1st semester, Autumn 2026
Multimedia Design, Business Academy Aarhus - Nina Mondočková

A responsive experience site about three overlooked places of brutalist and
socialist-era art in Bratislava:

1. **The Sundial** - a monumental concrete sundial by Štefan Prokop (1988), Petržalka
2. **The Block on Medená** - a stepped residential building by Š. Svetko and J. Hauskrecht (1969 - 1974), Old Town
3. **The Vents** - three vent towers by Ivan Matušík (1994 - 1999) behind the former Prior department store

## Pages

| File | Content |
|---|---|
| `index.html` | Frontpage: video hero, the three places, map, archive |
| `sundial.html` | Subpage 1 |
| `medena.html` | Subpage 2 |
| `vents.html` | Subpage 3 |

## Built with

- HTML5 (semantic markup), CSS (mobile first, `@media (min-width: 821px)` for desktop), plain JavaScript
- [Leaflet](https://leafletjs.com) for the map, map data © OpenStreetMap contributors
- [Three.js](https://threejs.org) for the small 3D models on the subpages
- Fonts: Unbounded, Archivo, Space Mono (Google Fonts)

## JavaScript features

- Responsive burger navigation (`js/main.js`, part 3)
- Archive with search, filters and accordion (`js/main.js`, part 9)
- Interactive map with "Where am I?" and a trip planner (`js/main.js`, part 10)
- Live sundial showing real solar time (`js/place.js`, part 1)
- Audio guide, photo gallery, drawings, 3D model (`js/place.js`)
- EN / SK language switch (`js/i18n.js`)

## Run it

Open `index.html` in a browser, or visit the live version on GitHub Pages:
`https://USERNAME.github.io/brutalba-hidden-places/`

## Sources

Facts and some photos: Umenie mesta Bratislavy (umeniemesta.sk), Slovenská komora architektov,
Register architektúry, Web umenia / SNG. Full bibliography in the hand-in PDF.
