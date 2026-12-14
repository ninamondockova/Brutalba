/* =========================================================
   BRUTALBA. CANVAS - js/canvas.js
   One large, pannable + zoomable archive.
     1. Content: every photo, number, text and drawing with its place on the canvas
     2. Build the canvas + clusters
     3. Camera: pan, zoom, fly to
     4. Input: drag, wheel, pinch, keyboard
     5. Minimap, cluster buttons, reset, random discovery
     6. Detail panel (click a building photograph)
   ========================================================= */

/* ---------- 1. CONTENT ---------- */
const U = "https://umeniemesta.sk/storage/media/";

// the three hidden places - used by the detail panel
const PLACES = {
  sundial: {
    num: "01", title: "The Sundial.", page: "sundial.html", audio: "audio/01-sundial.mp3",
    img: U + "1331/eZBzXLOk41Q4HqdoQVsYIATTMlkYjURo-rBfcRNlTzM.jpeg", credit: "Photo: Matej Hakár, 2024, umeniemesta.sk",
    facts: [["Year", "1988"], ["Author", "Štefan Prokop"], ["With", "L. Beisetzer, J. Šimek, J. Jakubík"], ["Type", "Equatorial sundial, sculpture"], ["Size", "11 × 13.45 m"], ["Where", "Dolnozemská cesta, Petržalka"], ["Access", "Public, 24/7, free"]],
    text: "The largest sundial in Slovakia, made as the art addition to Prístavný most. The half-ring dial lies parallel to the equator, the three-rod stylus parallel to the Earth's axis. On a sunny day its shadow tells the time from 7:00 to 17:00. Thousands of drivers pass it every day - almost nobody stops to read the time."
  },
  medena: {
    num: "02", title: "The Block on Medená.", page: "medena.html", audio: "audio/02-medena.mp3",
    img: "img/medena-street.jpg", credit: "",
    facts: [["Years", "1969 - 1974"], ["Architects", "Štefan Svetko, Julián Hauskrecht"], ["Type", "Residential building"], ["Where", "Medená 21 - 29, Old Town"], ["Access", "Private, view from the street"]],
    text: "A stepped residential building with hanging gardens, squeezed into a narrow Old Town street. Terraces full of plants step back floor by floor like a giant staircase, deep concrete fins cut the facade into vertical stripes, yellow panels sit between the windows, and the whole block stands on tall yellow pillars. Same architect as the upside-down pyramid of the Slovak Radio."
  },
  vents: {
    num: "03", title: "The Vents.", page: "vents.html", audio: "audio/03-vents.mp3",
    img: "img/vents-wide.jpg", credit: "",
    facts: [["Years", "1994 - 1999"], ["Architect", "Ivan Matušík"], ["Type", "Technical object, air vents"], ["Height", "≈ 7.5 m"], ["Where", "Behind Prior, Kamenné námestie"], ["Access", "Public car park, 24/7"]],
    text: "Three tall vents behind the triangular Prior department store. Each carries a T-shaped pipe with two flared mouths that look in opposite directions. Matušík, the architect of Prior itself, added them when the air system of the store was rebuilt. They breathe for the building - and they look like sculptures."
  }
};

// the archive - smaller works of public art (data + photos: umeniemesta.sk)
const ARCHIVE = [
  ["Drinking Doves", "1981 - 1982", "Ambróz Balážik", "Sad Janka Kráľa, Petržalka", U + "1514/YFDUXGlJY03EF00qHUo9anU4ttYqv_lUpOBEK3K-nTc.jpeg", "recG2OMbPn9XsoxRk", "A fountain in the south-east corner of the park, on a round paved resting place framed by a low wall. Ten minutes' walk from the Sundial."],
  ["Clock with Chimes", "1968 - 1969", "Jaroslav Kočiš", "Dunajská 3, Old Town", U + "826/responsive-images/CMXAeGsbHseVwUDN-qdxUOQXctgc09COala-nMrRJ6U___media_library_original_1495_999.jpeg", "recdytWR06dMAo4Wt", "The clock with chimes on the facade of the triangular Prior department store. The Vents stand just behind the same building."],
  ["Springs", "1974", "Juraj Hovorka", "Bôrik, Old Town", U + "822/responsive-images/8Jyk6Y2GknUonfPFHBVozLoNwDgIaVlXAiAp-A0z-8M___media_library_original_1344_1791.jpeg", "recpxFCRWtqM6OPoR", "A syenite fountain in the garden of Bôrik, built by Štefan Svetko and Štefan Ďurkovič - Svetko also designed the block on Medená."],
  ["Set of four reliefs", "1969 - 1971", "Juraj Rusňák", "Main Railway Station", U + "1471/ejcW6X6eHRo2kMKh9IGo1lWv7Y3C1lcQvHOyr8uUMgE.jpeg", "recLEtCKEyzKfZ0as", "Four abstract reliefs cast in white concrete on a wall at the main railway station."],
  ["Family", "1967", "Rudolf Uher", "Bernolákova 1, Old Town", U + "641/responsive-images/sVHn_CYeAVtH2EjfoMlq5s9dTxiPNl04sEuVgKC-VjA___media_library_original_1495_999.jpeg", "recNuwyZyuY1CAEmf", "A carved travertine sculpture in front of the Jur Hronec student dormitory."],
  ["Fountain", "1980", "Juraj Gavula", "Majakovského 9, Old Town", U + "1439/R90JnGVJPjR8lO8uVUdRIaPEkC25Xn1cPae4AwinNHg.jpeg", "recaXYPxMmX8Mv8xW", "Elementary stone shapes among trees in the park of the former House of the Socialist Youth Union."],
  ["Earth", "1965 - 1972", "J. Hovorka, J. Kočiš", "Dúbravská cesta 9, SAV", U + "603/responsive-images/g-E1iinw_L3POd4fL1WwXArfv2DkCfCL3icEByUN0t4___media_library_original_961_1281.jpeg", "recLze7qv3kQikqRb", "A huge perforated metal sphere opposite the Slovak Academy of Sciences. Stand below it and look up through it."],
  ["Columbarium", "1967", "Ferdinand Milučký", "Hodonínska 44, Crematorium", U + "921/responsive-images/Z2Ete8O4Xxf6YTrHQaWNWLL9PYqrHyAw5SBaXfBE9ws___media_library_original_1338_892.jpeg", "recIBaXYBXXvrSM7w", "A monumental concrete wave on the meadow below the urn grove: landscape, architecture and sculpture in one gesture."]
];

// every element on the canvas: x / y / w (+ h for the bounding box) in canvas pixels
const ITEMS = [
  /* --- START: the name, the hero photo, coordinates --- */
  { c: "intro", x: 230, y: -640, w: 560, h: 666, html: `<div class="photo crop it-hero"><img src="img/hidden-in-concrete.jpg" alt="Looking up at a massive concrete overhang resting on a column"></div>`, z: 2 },
  { c: "intro", x: -900, y: -660, w: 1200, h: 330, html: `<div class="giant" style="font-size:360px">Bru</div>`, z: 3 },
  { c: "intro", x: -520, y: -310, w: 1200, h: 330, html: `<div class="giant" style="font-size:360px">Tal</div>`, z: 1 },
  { c: "intro", x: -780, y: 40, w: 1000, h: 330, html: `<div class="giant" style="font-size:360px">Ba.</div>`, z: 3 },
  { c: "intro", x: 260, y: 120, w: 520, h: 160, html: `<dl class="facts"><dt>Lat / Lon</dt><dd>48°08' N / 17°06' E</dd><dt>City</dt><dd>Bratislava, SK</dd><dt>Places</dt><dd>03 hidden</dd><dt>Material</dt><dd>Béton brut</dd></dl>` },
  { c: "intro", x: -880, y: 470, w: 640, h: 120, html: `<p class="frag">Hidden in concrete.<br>Three places, one city.<br>A different perspective.</p>` },
  { c: "intro", x: 860, y: -640, w: 300, h: 140, html: `<p class="note"><i>A</i>Raw concrete, tie holes from the formwork. Béton brut gave brutalism its name.</p>` },
  { c: "intro", x: 860, y: -230, w: 300, h: 120, html: `<p class="note"><i>B</i>Cantilever: tons of concrete that seem to float.</p>` },

  /* --- 01 THE SUNDIAL --- */
  { c: "sundial", x: -3150, y: 520, w: 900, h: 420, html: `<div class="num outline" style="font-size:520px">01</div>` },
  { c: "sundial", x: -2650, y: 900, w: 900, h: 600, html: `<div class="photo crop open" data-place="sundial" style="height:600px"><img src="${U}1331/eZBzXLOk41Q4HqdoQVsYIATTMlkYjURo-rBfcRNlTzM.jpeg" alt="The curved concrete dial and steel stylus of the Petržalka sundial" loading="lazy"><span class="cap">Fig. 01a. Photo: Matej Hakár, 2024, umeniemesta.sk</span></div>`, z: 2 },
  { c: "sundial", x: -1620, y: 600, w: 300, h: 450, html: `<div class="photo crop" style="height:450px"><img src="${U}1329/DgdEVt-MXhxwKz3Jss25cL035RZYCFEI9Y4nWnX056I.jpeg" alt="The sundial between trees" loading="lazy"><span class="cap">Fig. 01b</span></div>` },
  { c: "sundial", x: -2650, y: 1560, w: 900, h: 110, html: `<h2 class="title" style="font-size:96px">The Sundial.</h2>` },
  { c: "sundial", x: -2650, y: 1700, w: 620, h: 230, html: `<dl class="facts"><dt>Year</dt><dd>1988</dd><dt>Author</dt><dd>Štefan Prokop</dd><dt>Type</dt><dd>Equatorial sundial</dd><dt>Size</dt><dd>11 × 13.45 × 0.79 m</dd><dt>Works</dt><dd>7:00 - 17:00, if sunny</dd></dl>` },
  { c: "sundial", x: -1620, y: 1150, w: 420, h: 273, html: `<div class="drawing" data-draw="tech" data-model="sundial"></div><p class="label" style="margin-top:8px">Dwg. 01. Elevation</p>` },
  { c: "sundial", x: -3150, y: 1250, w: 420, h: 220, html: `<p class="quote" style="font-size:38px">A clock that only works when the sun is out.</p>` },
  { c: "sundial", x: -1980, y: 1700, w: 360, h: 110, html: `<p class="note"><i>01</i>The stylus points to the North Star, parallel to the Earth's axis.</p>` },

  /* --- 02 THE BLOCK ON MEDENÁ --- */
  { c: "medena", x: 2650, y: -820, w: 900, h: 420, html: `<div class="num stone" style="font-size:520px">02</div>` },
  { c: "medena", x: 1500, y: -600, w: 560, h: 840, html: `<div class="photo open" data-place="medena"><img src="img/medena-street.jpg" alt="The stepped residential building on Medená street with terraces, fins and yellow pillars" loading="lazy"><span class="cap">Fig. 02a. Medená street today</span></div>`, z: 2 },
  { c: "medena", x: 2160, y: -380, w: 900, h: 110, html: `<h2 class="title" style="font-size:82px">The Block<br>on Medená.</h2>` },
  { c: "medena", x: 2160, y: -150, w: 300, h: 327, html: `<div class="photo"><img src="img/medena-terraces.jpg" alt="Terraces with plants stepping back floor by floor" loading="lazy"><span class="cap">Fig. 02b. Hanging gardens</span></div>` },
  { c: "medena", x: 2540, y: -150, w: 420, h: 273, html: `<div class="drawing" data-draw="tech" data-model="medena"></div><p class="label" style="margin-top:8px">Dwg. 02. Front elevation</p>` },
  { c: "medena", x: 2160, y: 290, w: 680, h: 400, html: `<div class="photo"><img src="img/medena-archive.jpg" alt="Archive photo of the building soon after completion" loading="lazy"><span class="cap">Fig. 02c. Archive photo, after 1974</span></div>` },
  { c: "medena", x: 2900, y: 300, w: 380, h: 200, html: `<p class="quote" style="font-size:38px">Not a landmark. A home.</p>` },
  { c: "medena", x: 2900, y: 500, w: 400, h: 200, html: `<dl class="facts"><dt>Years</dt><dd>1969 - 1974</dd><dt>By</dt><dd>Š. Svetko, J. Hauskrecht</dd><dt>Type</dt><dd>Housing</dd><dt>Access</dt><dd>From the street</dd></dl>` },

  /* --- 03 THE VENTS --- */
  { c: "vents", x: -820, y: 960, w: 900, h: 420, html: `<div class="num red" style="font-size:520px">03</div>`, z: 3 },
  { c: "vents", x: -300, y: 1160, w: 1100, h: 458, html: `<div class="photo open" data-place="vents"><img src="img/vents-wide.jpg" alt="The three vents behind the former Prior" loading="lazy"><span class="cap">Fig. 03a. Photo: Nina Mondočková</span></div>`, z: 2 },
  { c: "vents", x: 900, y: 1160, w: 420, h: 273, html: `<div class="drawing" data-draw="tech" data-model="vents"></div><p class="label" style="margin-top:8px">Dwg. 03. Front + side</p>` },
  { c: "vents", x: 900, y: 1560, w: 440, h: 248, html: `<div class="photo"><img src="img/vents-night.jpg" alt="The vents at night" loading="lazy"><span class="cap">Fig. 03c. At night</span></div>` },
  { c: "vents", x: -760, y: 1720, w: 380, h: 285, html: `<div class="photo"><img src="img/vents-card.jpg" alt="The vents in front of the travertine wall" loading="lazy"><span class="cap">Fig. 03b</span></div>` },
  { c: "vents", x: -260, y: 1700, w: 900, h: 110, html: `<h2 class="title" style="font-size:96px">The Vents.</h2>` },
  { c: "vents", x: -260, y: 1840, w: 600, h: 180, html: `<dl class="facts"><dt>Years</dt><dd>1994 - 1999</dd><dt>Architect</dt><dd>Ivan Matušík</dd><dt>Height</dt><dd>≈ 7.5 m</dd><dt>Mouths</dt><dd>2 per vent, opposite</dd></dl>` },
  { c: "vents", x: 400, y: 1860, w: 420, h: 160, html: `<p class="quote" style="font-size:34px">Pure function that looks like sculpture.</p>` },

  /* --- DETAILS: concrete textures + architectural details --- */
  { c: "details", x: -3100, y: -2050, w: 1200, h: 200, html: `<p class="cluster-tag"><b>D</b> Details</p><div class="giant" style="font-size:150px;margin-top:20px">Béton brut</div>` },
  { c: "details", x: -3100, y: -1700, w: 340, h: 340, html: `<div class="photo crop" style="height:340px"><img src="img/hidden-in-concrete.jpg" alt="Tie holes in raw concrete" loading="lazy" style="object-position:40% 4%;transform:scale(2.4);transform-origin:40% 4%"><span class="cap">D1. Tie holes</span></div>` },
  { c: "details", x: -2700, y: -1700, w: 340, h: 340, html: `<div class="photo crop" style="height:340px"><img src="img/hidden-in-concrete.jpg" alt="Board-marked concrete of a column" loading="lazy" style="object-position:62% 80%;transform:scale(2);transform-origin:62% 80%"><span class="cap">D2. Board marks</span></div>` },
  { c: "details", x: -2300, y: -1700, w: 340, h: 340, html: `<div class="photo crop" style="height:340px"><img src="img/grunge-inv.jpg" alt="Concrete surface texture" loading="lazy"><span class="cap">D3. Surface</span></div>` },
  { c: "details", x: -3100, y: -1260, w: 520, h: 520, html: `<div class="photo crop" style="height:520px"><img src="img/interier.jpg" alt="Ventilation pipes inside a brutalist building" loading="lazy"><span class="cap">D4. Pipes, the building breathes</span></div>` },
  { c: "details", x: -2500, y: -1260, w: 300, h: 300, html: `<div class="photo crop" style="height:300px"><img src="img/medena-terraces.jpg" alt="Deep concrete fins" loading="lazy" style="object-position:80% 60%;transform:scale(1.8);transform-origin:80% 60%"><span class="cap">D5. Fins, Medená</span></div>` },
  { c: "details", x: -2120, y: -1260, w: 300, h: 300, html: `<div class="photo crop" style="height:300px"><img src="img/vents-card.jpg" alt="Grille of a vent mouth" loading="lazy" style="object-position:42% 40%;transform:scale(2.6);transform-origin:42% 40%"><span class="cap">D6. Grille, Vents</span></div>` },
  { c: "details", x: -2500, y: -880, w: 680, h: 160, html: `<p class="frag">No cladding, no decoration. The structure is shown honestly - mass, light and shadow are the only ornament.</p>` },

  /* --- CITY: map, coordinates, neighbours --- */
  { c: "city", x: 1300, y: -2300, w: 1200, h: 200, html: `<p class="cluster-tag"><b>C</b> City</p><div class="giant" style="font-size:150px;margin-top:20px">48.14 N</div>` },
  { c: "city", x: 1300, y: -1960, w: 900, h: 675, html: `<div class="citymap" style="position:relative"><img src="img/map-placeholder.svg" alt="Schematic map of central Bratislava with the Danube" style="border:1px solid #141414"><button class="pin" data-place="sundial" style="left:64%;top:78%">01</button><button class="pin" data-place="medena" style="left:46%;top:38%">02</button><button class="pin" data-place="vents" style="left:54%;top:26%">03</button></div><p class="label" style="margin-top:8px">Map. Three places, one walk: about 3 km</p>` },
  { c: "city", x: 2300, y: -1960, w: 320, h: 320, html: `<div class="photo"><img src="img/rozhlas.jpg" alt="The Slovak Radio building, an inverted pyramid" loading="lazy"><span class="cap">Slovak Radio, 1967 - 1983</span></div>` },
  { c: "city", x: 2300, y: -1580, w: 320, h: 320, html: `<div class="photo"><img src="img/sng.jpg" alt="The Slovak National Gallery extension" loading="lazy"><span class="cap">Slovak National Gallery</span></div>` },
  { c: "city", x: 2700, y: -1960, w: 360, h: 300, html: `<p class="note"><i>↔</i>Same architect: Štefan Svetko co-designed the Slovak Radio pyramid and the block on Medená, five minutes apart.</p>` },
  { c: "city", x: 2700, y: -1580, w: 360, h: 300, html: `<p class="note"><i>→</i>Walk: Vents to Medená 0.5 km, then over Starý most to the Sundial.</p>` },

  /* --- ARCHIVE: the index of smaller works --- */
  { c: "archive", x: -4700, y: -900, w: 1100, h: 230, html: `<p class="cluster-tag"><b>A</b> Archive, public art 1965 - 1982</p><div class="giant" style="font-size:150px;margin-top:20px">Archive 08</div>` },
  { c: "archive", x: -4700, y: -600, w: 1100, h: 940, html: `<div class="aindex">${ARCHIVE.map((a, i) => `<button class="arow" data-arch="${i}"><span class="n">A${String(i + 1).padStart(2, "0")}</span><img src="${a[4]}" alt="" loading="lazy"><span><b>${a[0]}.</b><span class="m">${a[1]}, ${a[2]}, ${a[3]}</span></span></button>`).join("")}</div>` }
];

const CLUSTER_NAMES = { intro: "Start", sundial: "01 Sundial", medena: "02 Medená", vents: "03 Vents", city: "City", details: "Details", archive: "Archive" };

/* ---------- 2. BUILD THE CANVAS ---------- */
const viewport = document.getElementById("viewport");
const world = document.getElementById("world");
const clusters = {};                                     // bounding box of every cluster

ITEMS.forEach(it => {
  const el = document.createElement("div");
  el.className = "it";
  el.dataset.c = it.c;
  el.style.left = it.x + "px";
  el.style.top = it.y + "px";
  el.style.width = it.w + "px";
  if (it.z) el.style.zIndex = it.z;
  el.innerHTML = it.html;
  world.appendChild(el);
  const b = clusters[it.c] || (clusters[it.c] = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity, els: [] });
  b.x1 = Math.min(b.x1, it.x); b.y1 = Math.min(b.y1, it.y);
  b.x2 = Math.max(b.x2, it.x + it.w); b.y2 = Math.max(b.y2, it.y + (it.h || 200));
  b.els.push(el);
});
// the hero photo gets the diagonal cut of the classic homepage
const heroPhoto = world.querySelector(".it-hero");
if (heroPhoto) { heroPhoto.style.height = "666px"; heroPhoto.style.clipPath = "polygon(0 0, 100% 0, 100% 100%, 24% 100%, 24% 46%)"; }

// leader lines for the annotations on the start cluster (canvas coordinates)
[[850, -590, 420, -560], [850, -190, 520, -330]].forEach(([x1, y1, x2, y2]) => {
  const l = document.createElement("div");
  l.className = "leader";
  l.style.left = x1 + "px"; l.style.top = y1 + "px";
  l.style.width = Math.hypot(x2 - x1, y2 - y1) + "px";
  l.style.transform = `rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`;
  l.style.zIndex = 4;
  world.appendChild(l);
});

const ALL = Object.values(clusters).reduce((a, b) => ({ x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) }), { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity });

/* ---------- 3. CAMERA ---------- */
const cam = { x: 0, y: 0, k: 1 };                        // screen = world * k + (x, y)
const MIN_K = 0.06, MAX_K = 2.5;
const scaleOut = document.getElementById("scale");
let anim = null;

function apply() {
  world.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.k})`;
  const g = 80 * cam.k;                                   // the drafting grid moves along
  viewport.style.setProperty("--g", g + "px");
  viewport.style.setProperty("--gx", cam.x + "px");
  viewport.style.setProperty("--gy", cam.y + "px");
  scaleOut.textContent = Math.round(cam.k * 100) + "%";
  drawFrame();
}
function zoomAt(sx, sy, factor) {
  const k = Math.min(MAX_K, Math.max(MIN_K, cam.k * factor));
  const f = k / cam.k;
  cam.x = sx - (sx - cam.x) * f;
  cam.y = sy - (sy - cam.y) * f;
  cam.k = k;
  apply();
}
// view that fits a box (canvas coordinates) into the screen
function fitBox(b, pad = 0.12) {
  const W = innerWidth, H = innerHeight - 70;
  const bw = b.x2 - b.x1, bh = b.y2 - b.y1;
  const k = Math.min(MAX_K, Math.max(MIN_K, Math.min(W * (1 - pad * 2) / bw, H * (1 - pad * 2) / bh)));
  return { k, x: W / 2 - (b.x1 + bw / 2) * k, y: 70 + H / 2 - (b.y1 + bh / 2) * k };
}
// smooth camera move (a little zoom-out in the middle, like flying over a map)
function flyTo(target, ms = 1100) {
  cancelAnimationFrame(anim);
  const from = { ...cam }, t0 = performance.now();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { Object.assign(cam, target); apply(); return; }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  (function step(now) {
    const t = Math.min(1, (now - t0) / ms), e = ease(t);
    const dip = 1 - 0.35 * Math.sin(Math.PI * t);         // zoom out a bit on the way
    const k = (from.k + (target.k - from.k) * e) * dip;
    // keep the moving centre on a straight path in canvas coordinates
    const cx0 = (innerWidth / 2 - from.x) / from.k, cy0 = (innerHeight / 2 - from.y) / from.k;
    const cx1 = (innerWidth / 2 - target.x) / target.k, cy1 = (innerHeight / 2 - target.y) / target.k;
    const cx = cx0 + (cx1 - cx0) * e, cy = cy0 + (cy1 - cy0) * e;
    cam.k = k; cam.x = innerWidth / 2 - cx * k; cam.y = innerHeight / 2 - cy * k;
    if (t === 1) Object.assign(cam, target);
    apply();
    if (t < 1) anim = requestAnimationFrame(step);
  })(t0);
}
const goCluster = name => {
  flyTo(fitBox(clusters[name]));
  document.querySelectorAll("[data-go]").forEach(b => b.classList.toggle("on", b.dataset.go === name));
};

/* ---------- 4. INPUT ---------- */
const hint = document.getElementById("hint");
const hideHint = () => hint.classList.add("gone");
if (matchMedia("(pointer: coarse)").matches) hint.textContent = "Drag to explore. Pinch to zoom. Tap a photograph.";
const pointers = new Map();
let drag = null, moved = 0, pinch = null, downTarget = null;

viewport.addEventListener("pointerdown", e => {
  if (e.button !== 0 && e.pointerType === "mouse") return;
  cancelAnimationFrame(anim);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) { drag = { x: e.clientX, y: e.clientY }; moved = 0; downTarget = e.target; }
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    drag = null;
  }
});
viewport.addEventListener("pointermove", e => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    cam.x += mx - pinch.mx; cam.y += my - pinch.my;
    zoomAt(mx, my, d / pinch.d);
    pinch = { d, mx, my }; moved = 99; hideHint();
  } else if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 4 && !viewport.classList.contains("dragging")) {
      viewport.classList.add("dragging"); hideHint();
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}   // keep dragging outside the window
    }
    cam.x += dx; cam.y += dy; drag = { x: e.clientX, y: e.clientY };
    apply();
  }
});
const endPointer = e => {
  if (e.type === "pointerup" && pointers.size === 1 && moved <= 4 && downTarget) activate(downTarget);
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (pointers.size === 0) { drag = null; viewport.classList.remove("dragging"); }
};
viewport.addEventListener("pointerup", endPointer);
viewport.addEventListener("pointercancel", endPointer);

// a click (not a drag) on a building photograph, a map pin or an archive row opens it
function activate(target) {
  const p = target.closest("[data-place]");
  if (p) { openPlace(p.dataset.place); return; }
  const a = target.closest("[data-arch]");
  if (a) openArchive(Number(a.dataset.arch));
}
// keyboard (Enter / Space on a pin or an archive row)
viewport.addEventListener("click", e => { if (e.detail === 0) activate(e.target); });

// wheel / trackpad: zoom around the cursor (pinch on a trackpad comes in as ctrl + wheel)
viewport.addEventListener("wheel", e => {
  e.preventDefault();
  cancelAnimationFrame(anim);
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  zoomAt(e.clientX, e.clientY, Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0015)));
  hideHint();
}, { passive: false });

// keyboard: arrows move, + / - zoom, 0 resets
document.addEventListener("keydown", e => {
  if (e.target.closest("input, textarea")) return;
  const step = 120;
  const keys = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
  if (keys[e.key]) { cam.x += keys[e.key][0]; cam.y += keys[e.key][1]; apply(); e.preventDefault(); }
  if (e.key === "+" || e.key === "=") zoomAt(innerWidth / 2, innerHeight / 2, 1.25);
  if (e.key === "-") zoomAt(innerWidth / 2, innerHeight / 2, 0.8);
  if (e.key === "0") goCluster("intro");
  if (e.key === "Escape") closePanel();
});

/* ---------- 5. MINIMAP, BUTTONS, RANDOM ---------- */
const mini = document.getElementById("minimap");
const frame = document.getElementById("mmFrame");
const mm = { pad: 300 };
function mmScale() {
  const w = ALL.x2 - ALL.x1 + mm.pad * 2, h = ALL.y2 - ALL.y1 + mm.pad * 2;
  return Math.min(mini.clientWidth / w, mini.clientHeight / h);
}
const toMini = (x, y) => { const s = mmScale(); return [(x - ALL.x1 + mm.pad) * s, (y - ALL.y1 + mm.pad) * s]; };
function buildMini() {
  mini.querySelectorAll(".mm-c").forEach(n => n.remove());
  const s = mmScale();
  Object.entries(clusters).forEach(([name, b]) => {
    const d = document.createElement("div");
    d.className = "mm-c" + (["sundial", "medena", "vents"].includes(name) ? " place" : "");
    const [x, y] = toMini(b.x1, b.y1);
    Object.assign(d.style, { left: x + "px", top: y + "px", width: (b.x2 - b.x1) * s + "px", height: (b.y2 - b.y1) * s + "px" });
    d.innerHTML = `<span>${CLUSTER_NAMES[name]}</span>`;
    mini.insertBefore(d, frame);
  });
}
function drawFrame() {
  if (!mini.clientWidth) return;
  const [x1, y1] = toMini(-cam.x / cam.k, -cam.y / cam.k);
  const [x2, y2] = toMini((innerWidth - cam.x) / cam.k, (innerHeight - cam.y) / cam.k);
  Object.assign(frame.style, { left: x1 + "px", top: y1 + "px", width: Math.max(4, x2 - x1) + "px", height: Math.max(4, y2 - y1) + "px" });
}
// click / drag in the minimap: centre the view there
let mmDown = false;
const mmMove = e => {
  const r = mini.getBoundingClientRect(), s = mmScale();
  const wx = (e.clientX - r.left) / s + ALL.x1 - mm.pad, wy = (e.clientY - r.top) / s + ALL.y1 - mm.pad;
  cam.x = innerWidth / 2 - wx * cam.k; cam.y = innerHeight / 2 - wy * cam.k;
  apply(); hideHint();
};
mini.addEventListener("pointerdown", e => { mmDown = true; mini.setPointerCapture(e.pointerId); cancelAnimationFrame(anim); mmMove(e); });
mini.addEventListener("pointermove", e => { if (mmDown) mmMove(e); });
mini.addEventListener("pointerup", () => { mmDown = false; });

document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => goCluster(b.dataset.go)));
document.querySelector('[data-zoom="in"]').addEventListener("click", () => zoomAt(innerWidth / 2, innerHeight / 2, 1.3));
document.querySelector('[data-zoom="out"]').addEventListener("click", () => zoomAt(innerWidth / 2, innerHeight / 2, 1 / 1.3));
document.querySelector("[data-reset]").addEventListener("click", () => { closePanel(); goCluster("intro"); });

// random discovery: fly to a random element in another area and let it flash
let lastRandom = null;
document.querySelector("[data-random]").addEventListener("click", () => {
  const cx = (innerWidth / 2 - cam.x) / cam.k, cy = (innerHeight / 2 - cam.y) / cam.k;
  const here = Object.entries(clusters).find(([, b]) => cx > b.x1 && cx < b.x2 && cy > b.y1 && cy < b.y2);
  const pool = ITEMS.map((it, i) => ({ it, el: world.children[i] }))
    .filter(o => o.it.html.includes("<img") && o.it.c !== (here && here[0]) && o.el !== lastRandom);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  lastRandom = pick.el;
  const b = { x1: pick.it.x - 260, y1: pick.it.y - 220, x2: pick.it.x + pick.it.w + 260, y2: pick.it.y + (pick.it.h || 300) + 220 };
  flyTo(fitBox(b, 0.05), 1300);
  document.querySelectorAll("[data-go]").forEach(x => x.classList.toggle("on", x.dataset.go === pick.it.c));
  setTimeout(() => { pick.el.classList.remove("flash"); void pick.el.offsetWidth; pick.el.classList.add("flash"); }, 1250);
  hideHint();
});

/* ---------- 6. DETAIL PANEL ---------- */
const panel = document.getElementById("panel");
const body = document.getElementById("panelBody");
let audio = null;
function closePanel() {
  panel.classList.remove("on");
  panel.setAttribute("aria-hidden", "true");
  if (audio) { audio.pause(); audio = null; }
}
function showPanel(html) {
  if (audio) { audio.pause(); audio = null; }
  body.innerHTML = html;
  panel.classList.add("on");
  panel.setAttribute("aria-hidden", "false");
  panel.scrollTop = 0;
  panel.querySelector(".panel-close").focus({ preventScroll: true });
}
function openPlace(key) {
  const p = PLACES[key];
  showPanel(`
    <p class="label">Hidden place ${p.num} / 03</p>
    <p class="p-num">${p.num}</p>
    <h2 id="pTitle">${p.title}</h2>
    <img src="${p.img}" alt="">
    ${p.credit ? `<p class="label">${p.credit}</p>` : ""}
    <dl class="facts">${p.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    <p>${p.text}</p>
    <div class="panel-actions">
      <button data-play>▶ Listen</button>
      <a href="${p.page}">Open full page →</a>
      <button data-fly="${key}">Show on canvas</button>
    </div>`);
  body.querySelector("[data-play]").addEventListener("click", ev => {
    const b = ev.currentTarget;
    if (audio && !audio.paused) { audio.pause(); b.textContent = "▶ Listen"; b.classList.remove("on"); return; }
    audio = new Audio(p.audio);
    audio.play().then(() => { b.textContent = "■ Stop"; b.classList.add("on"); }).catch(() => { b.textContent = "Audio not available"; });
    audio.addEventListener("ended", () => { b.textContent = "▶ Listen"; b.classList.remove("on"); });
  });
  body.querySelector("[data-fly]").addEventListener("click", () => goCluster(key));
}
function openArchive(i) {
  const [name, years, author, where, img, id, text] = ARCHIVE[i];
  showPanel(`
    <p class="label">Archive A${String(i + 1).padStart(2, "0")}</p>
    <h2 id="pTitle">${name}.</h2>
    <img src="${img}" alt="">
    <dl class="facts"><dt>Year</dt><dd>${years}</dd><dt>Author</dt><dd>${author}</dd><dt>Where</dt><dd>${where}</dd></dl>
    <p>${text}</p>
    <div class="panel-actions"><a href="https://umeniemesta.sk/diela/${id}" target="_blank" rel="noopener">Source: umeniemesta.sk ↗</a></div>`);
}
panel.querySelector(".panel-close").addEventListener("click", closePanel);

/* ---------- START ---------- */
function start() {
  buildMini();
  Object.assign(cam, fitBox(clusters.intro, 0.08));
  apply();
  document.querySelector('[data-go="intro"]').classList.add("on");
}
addEventListener("resize", () => { buildMini(); drawFrame(); });
start();
