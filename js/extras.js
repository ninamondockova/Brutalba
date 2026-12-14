/* =========================================================
   BRUTALBA. - extras.js  (ideas from the user survey)
     A. Shared "read aloud" helper (audio stations)
     B. Routes with stations + step-by-step navigation (frontpage map)
     C. Drawings: sketch + technical drawing of each place (SVG)
     D. Interactive 3D model of each place (Three.js)
     E. Mascot "Betónik"
     F. Explore button that follows the mouse, G. Blueprint mode, H. Soundscape
   Loaded after main.js, so it can use places, brutalMap, brutalMarkers.
   ========================================================= */

/* ---------- A. READ ALOUD ---------- */
const stationText = [
  "Station: the Sundial. You are standing in front of the largest sundial in Slovakia. Sculptor Štefan Prokop made it in 1988 as an art addition to the Prístavný bridge. The half-ring dial lies parallel to the equator, and the steel rod is parallel to the Earth's axis. On a sunny day its shadow tells the time from seven in the morning to five in the afternoon. Look for the ten round discs that show the sun rising and setting, and the relief of a standing figure in the middle.",
  "Station: the block on Medená. This residential building was designed by Štefan Svetko and Julián Hauskrecht and built between 1969 and 1974. Svetko also co-designed the upside-down pyramid of the Slovak Radio, a few minutes from here. It is a private home, so look at it from the pavement. Follow the long horizontal bands of the balconies and count the storeys.",
  "Station: the Vents. Behind the triangular Prior department store, today Tesco, stand three tall vents. Each carries a T-shaped pipe with two flared mouths that look in opposite directions, one to the car park and one to the wall. Architect Ivan Matušík, who designed Prior itself, added them between 1994 and 1999, when the air system of the store was rebuilt. They breathe for the building, and they look like sculptures. Notice the travertine rings at their base: the same stone as on Prior."
];
let speakingBtn = null;
function speak(text, btn) {
  if (!("speechSynthesis" in window)) return false;
  const wasMe = speakingBtn === btn && speechSynthesis.speaking;
  speechSynthesis.cancel();
  if (speakingBtn) { speakingBtn.classList.remove("on"); speakingBtn.textContent = speakingBtn.dataset.label || "▶ Listen."; }
  speakingBtn = null;
  if (wasMe) return true;                       // second click = stop
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB"; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.startsWith("en"));
  if (v) u.voice = v;
  u.onend = () => { if (btn) { btn.classList.remove("on"); btn.textContent = btn.dataset.label || "▶ Listen."; } speakingBtn = null; };
  if (btn) { btn.dataset.label = btn.dataset.label || btn.textContent; btn.classList.add("on"); btn.textContent = "■ Stop."; }
  speakingBtn = btn;
  speechSynthesis.speak(u);
  return true;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-listen]");
  if (b) speak(stationText[Number(b.dataset.listen)], b);
});

/* ---------- B. ROUTES + STATIONS + NAVIGATION ---------- */
// Survey: "a mini map where you walk from station to station and click an audio recording" (R2),
// "recommended routes", "navigation" (R4, R7, R8)
const routes = [
  { name: "Old Town in 20 minutes.", stops: [2, 1], note: "Two stops a few streets apart - perfect between lectures." },
  { name: "Concrete afternoon.", stops: [2, 1, 0], note: "All three: Old Town, over Starý most and along the Danube to Petržalka." }
];
const compass = (a, b) => {
  const y = Math.sin((b.lng - a.lng) * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180);
  const x = Math.cos(a.lat * Math.PI / 180) * Math.sin(b.lat * Math.PI / 180) -
            Math.sin(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.cos((b.lng - a.lng) * Math.PI / 180);
  const deg = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  return ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(deg / 45) % 8];
};
const walkKm = (a, b) => L.latLng(a.lat, a.lng).distanceTo([b.lat, b.lng]) / 1000 * 1.35; // streets are not straight

if (typeof brutalMap !== "undefined" && brutalMap && document.getElementById("routePanel")) {
  const map = brutalMap;
  const panel = document.getElementById("routePanel");
  let line = null, current = null, step = 0;

  // add a "listen" button to every popup on the map
  brutalMarkers.forEach((m, i) => m.setPopupContent(m.getPopup().getContent() + `<button class="map-btn pop-listen" data-listen="${i}">▶ Listen.</button>`));

  function draw() {
    const r = routes[current];
    const i = r.stops[step], p = places[i];
    const next = r.stops[step + 1];
    let total = 0;
    r.stops.slice(1).forEach((s, k) => { total += walkKm(places[r.stops[k]], places[s]); });
    const legs = r.stops.map((s, k) => `<li class="${k === step ? "on" : k < step ? "done" : ""}"><span>${String(k + 1).padStart(2, "0")}</span>${places[s].name}</li>`).join("");
    const nextTxt = next !== undefined
      ? `Next: <b>${places[next].name}</b>, ${walkKm(p, places[next]).toFixed(1)} km ${compass(p, places[next])}, ≈ ${Math.round(walkKm(p, places[next]) * 13)} min walk`
      : "This is the last stop. Well done - collect your stamps!";
    panel.innerHTML = `
      <p class="tiny grey">${r.note} ≈ ${total.toFixed(1)} km walking.</p>
      <ol class="legs">${legs}</ol>
      <p class="spaced">Stop ${step + 1} / ${r.stops.length}: <b>${p.name}</b></p>
      <p class="tiny">${nextTxt}</p>
      <div class="map-actions">
        <button class="map-btn" data-listen="${i}">▶ Listen.</button>
        <a class="map-btn" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lng}" target="_blank" rel="noopener">Navigate here ↗</a>
        ${step > 0 ? '<button class="map-btn" data-step="-1">← Back.</button>' : ""}
        ${next !== undefined ? '<button class="map-btn" data-step="1">Next stop →</button>' : ""}
      </div>`;
    panel.hidden = false;
    map.flyTo([p.lat, p.lng], 16, { duration: 1 });
    brutalMarkers[i].openPopup();
  }

  document.querySelectorAll("[data-route]").forEach(btn => {
    btn.addEventListener("click", () => {
      const r = Number(btn.dataset.route);
      document.querySelectorAll("[data-route]").forEach(b => b.classList.toggle("on", b === btn && current !== r));
      if (line) { map.removeLayer(line); line = null; }
      if (current === r) { current = null; panel.hidden = true; return; }   // second click hides the route
      current = r; step = 0;
      line = L.polyline(routes[r].stops.map(i => [places[i].lat, places[i].lng]),
        { color: "#D94B32", weight: 4, opacity: .9, lineCap: "square" }).addTo(map);
      draw();
    });
  });
  panel.addEventListener("click", e => {
    const b = e.target.closest("[data-step]");
    if (!b) return;
    step = Math.max(0, Math.min(routes[current].stops.length - 1, step + Number(b.dataset.step)));
    draw();
  });
}

/* ---------- C. DRAWINGS: sketch + technical drawing ---------- */
// My own drawings after photos and published dimensions - NOT the original architects' plans.
const drawings = {
  sundial: {
    shape: `
      <line x1="10" y1="230" x2="390" y2="230" class="gr"/>
      <rect x="170" y="222" width="60" height="8" class="fill"/>
      <path d="M50 80 A150 150 0 0 0 350 80 L322 80 A122 122 0 0 1 78 80 Z" class="fill"/>
      <line x1="140" y1="232" x2="268" y2="30" class="rod"/><line x1="146" y1="232" x2="274" y2="30" class="rod"/>
      ${[...Array(10)].map((_, k) => { const a = Math.PI * (0.08 + k * 0.093); return `<circle cx="${(200 + 136 * Math.cos(a)).toFixed(1)}" cy="${(80 + 136 * Math.sin(a)).toFixed(1)}" r="5" class="dot"/>`; }).join("")}
      <circle cx="200" cy="216" r="11" class="dot"/>`,
    dims: `
      <line x1="50" y1="250" x2="350" y2="250" class="dim"/><text x="200" y="246">13.45 m</text>
      <line x1="50" y1="70" x2="78" y2="70" class="dim"/><text x="64" y="64">0.79 m</text>
      <text x="300" y="40" class="note">stylus ∥ Earth's axis</text>
      <text x="300" y="54" class="note">(tilted 48° - Bratislava)</text>`
  },
  vents: {
    // FRONT view (as in the photo from the car park) + SIDE view of one vent:
    // each shaft carries a horizontal T-pipe with two flared mouths pointing in opposite directions
    shape: `
      <line x1="10" y1="230" x2="390" y2="230" class="gr"/>
      ${[[55, 82], [125, 79], [195, 77]].map(([x, cy]) => `
        <rect x="${x - 20}" y="222" width="40" height="8" class="trav"/>
        <rect x="${x - 15}" y="${cy + 18}" width="30" height="${222 - cy - 18}" class="fill"/>
        <circle cx="${x}" cy="${cy}" r="25" class="fill"/>
        <circle cx="${x}" cy="${cy}" r="18" class="fill"/>
        ${[-12, -8, -4, 0, 4, 8, 12].map(dy => { const hw = Math.sqrt(18 * 18 - dy * dy).toFixed(1); return `<line x1="${(x - hw).toFixed(1)}" y1="${cy + dy}" x2="${(x + +hw).toFixed(1)}" y2="${cy + dy}" class="fin"/>`; }).join("")}`).join("")}
      <rect x="320" y="222" width="40" height="8" class="trav"/>
      <rect x="325" y="96" width="30" height="126" class="fill"/>
      <rect x="331" y="86" width="18" height="12" class="fill"/>
      <rect x="306" y="68" width="68" height="20" class="fill"/>
      <path d="M306 68 L284 55 L284 101 L306 88 Z" class="fill"/>
      <path d="M374 68 L396 55 L396 101 L374 88 Z" class="fill"/>
      <line x1="284" y1="58" x2="284" y2="98" class="grille"/><line x1="396" y1="58" x2="396" y2="98" class="grille"/>`,
    dims: `
      <text x="125" y="250">FRONT</text><text x="340" y="250">SIDE</text>
      <line x1="245" y1="230" x2="245" y2="55" class="dim"/><text x="245" y="142" transform="rotate(-90 245 142)">≈ 7.5 m</text>
      <text x="340" y="30" class="note">two flared mouths,</text>
      <text x="340" y="42" class="note">opposite directions</text>
      <text x="125" y="40" class="note">grilles, travertine rings</text>`
  },
  medena: {
    shape: `
      <line x1="10" y1="230" x2="390" y2="230" class="gr"/>
      <rect x="40" y="40" width="320" height="190" class="fill"/>
      <rect x="48" y="196" width="304" height="34" class="dark"/>
      ${[...Array(7)].map((_, k) => `<rect x="34" y="${48 + k * 21}" width="332" height="7" class="band"/><line x1="44" y1="${62 + k * 21}" x2="356" y2="${62 + k * 21}" class="win"/>`).join("")}
      ${[...Array(9)].map((_, k) => `<line x1="${76 + k * 32}" y1="44" x2="${76 + k * 32}" y2="196" class="fin"/>`).join("")}`,
    dims: `
      <line x1="40" y1="250" x2="360" y2="250" class="dim"/><text x="200" y="246">long street facade (≈ 5 houses: Medená 21 - 29)</text>
      <line x1="378" y1="230" x2="378" y2="40" class="dim"/><text x="378" y="135" transform="rotate(-90 378 135)">8 floors</text>
      <text x="200" y="30" class="note">balcony bands, shops on the ground floor</text>`
  }
};
document.querySelectorAll("[data-draw]").forEach(box => {
  const d = drawings[box.dataset.model];
  if (!d) return;
  const tech = box.dataset.draw === "tech";
  box.innerHTML = `<svg viewBox="0 0 400 260" class="${tech ? "tech" : "sketch"}" role="img" aria-label="${tech ? "Technical drawing" : "Sketch"} of the place">
    <defs><filter id="rough-${box.dataset.model}"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs>
    ${tech ? '<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e4e4e4" stroke-width=".6"/></pattern><rect width="400" height="260" fill="url(#grid)"/>' : ""}
    <g ${tech ? "" : `filter="url(#rough-${box.dataset.model})"`}>${d.shape}</g>
    ${tech ? d.dims : ""}</svg>`;
});

/* ---------- D. INTERACTIVE 3D MODEL (Three.js) ---------- */
// Simplified reconstruction by the author. Drag to rotate.
const modelBox = document.querySelector("[data-model3d]");
if (modelBox && window.THREE) {
  const T = THREE;
  let started = false;
  const start = () => {
    if (started) return; started = true;
    const w = () => modelBox.clientWidth, h = () => modelBox.clientHeight;
    const scene = new T.Scene();
    scene.background = new T.Color("#f2f2f2");
    const camera = new T.PerspectiveCamera(40, w() / h(), 0.1, 500);
    const renderer = new T.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w(), h());
    renderer.shadowMap.enabled = true;
    modelBox.appendChild(renderer.domElement);

    scene.add(new T.HemisphereLight("#ffffff", "#8a8a8a", 0.75));
    const sun = new T.DirectionalLight("#ffffff", 0.9);
    sun.position.set(18, 30, 14); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 });
    scene.add(sun);
    const ground = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshStandardMaterial({ color: "#dcdcdc", roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    const concrete = new T.MeshStandardMaterial({ color: "#b9b6b0", roughness: 0.95 });
    const darkC = new T.MeshStandardMaterial({ color: "#6f6d69", roughness: 0.95 });
    const steel = new T.MeshStandardMaterial({ color: "#9a9a9a", roughness: 0.4, metalness: 0.7 });
    const black = new T.MeshStandardMaterial({ color: "#1d1d1d", roughness: 0.6 });
    const white = new T.MeshStandardMaterial({ color: "#e9e9e9", roughness: 0.7 });
    const trav = new T.MeshStandardMaterial({ color: "#d9d1bf", roughness: 0.9 });
    const glass = new T.MeshStandardMaterial({ color: "#2b2f33", roughness: 0.2, metalness: 0.3 });
    const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => {
      const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
    };
    const model = new T.Group(); scene.add(model);
    const type = modelBox.dataset.model3d;
    let target = new T.Vector3(0, 3, 0), camPos = new T.Vector3(16, 9, 20);

    if (type === "sundial") {
      // half ring parallel to the equator, stylus parallel to the Earth's axis (latitude 48.1°)
      const dial = new T.Group();
      const sh = new T.Shape();
      sh.absarc(0, 0, 6.72, 0, Math.PI, false);
      sh.absarc(0, 0, 5.6, Math.PI, 0, true);
      add(new T.ExtrudeGeometry(sh, { depth: 0.79, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, curveSegments: 64 }), concrete, 0, 0, 0, dial);
      for (let k = 0; k < 10; k++) {                         // 10 sun discs
        const a = Math.PI * (0.08 + k * 0.093);
        add(new T.SphereGeometry(0.32, 20, 12), concrete, Math.cos(a) * 6.16, Math.sin(a) * 6.16, 0.85, dial);
      }
      for (let k = 0; k <= 12; k++) {                        // hour marks
        const a = Math.PI * k / 12;
        const tick = add(new T.BoxGeometry(0.08, 0.5, 0.04), darkC, Math.cos(a) * 6.45, Math.sin(a) * 6.45, 0.82, dial);
        tick.rotation.z = a - Math.PI / 2;
      }
      const relief = add(new T.CylinderGeometry(0.75, 0.75, 0.25, 40), darkC, 0, 6.16, 0.9, dial);
      relief.rotation.x = Math.PI / 2;
      for (const dx of [-0.12, 0, 0.12]) {                    // stylus made of three rods
        const rod = add(new T.CylinderGeometry(0.05, 0.05, 15, 10), steel, dx, 0, 0.4, dial);
        rod.rotation.x = Math.PI / 2;
      }
      dial.rotation.x = -132 * Math.PI / 180;
      dial.position.y = 0.669 * 6.72 + 0.7;
      model.add(dial);
      add(new T.BoxGeometry(3, 0.7, 2), concrete, 0, 0.35, -5.0);              // plinth under the lowest point of the dial
      add(new T.CylinderGeometry(9, 9, 0.06, 64), new T.MeshStandardMaterial({ color: "#c9c4b8", roughness: 1 }), 0, 0.03, -3); // gravel
      target.set(0, 3.5, -2.5); camPos.set(5, 8, 17);
    }

    if (type === "vents") {
      // three vents in a row in front of Prior's travertine wall. Each: round shaft + narrow neck +
      // horizontal T-pipe with two flared mouths (with grilles) pointing in opposite directions.
      const metal = new T.MeshStandardMaterial({ color: "#c9c9c7", roughness: 0.45, metalness: 0.55, side: T.DoubleSide });
      const rust = new T.MeshStandardMaterial({ color: "#9b958c", roughness: 0.9 });
      const grilleMat = new T.MeshStandardMaterial({ color: "#3c3c3c", roughness: 0.8 });
      const bar = new T.MeshStandardMaterial({ color: "#d6d6d6", roughness: 0.5, metalness: 0.4 });
      [[-5, 7.0, black], [0, 7.2, rust], [5, 7.4, white]].forEach(([x, H, mat]) => {
        add(new T.CylinderGeometry(1.1, 1.1, 0.45, 40), trav, x, 0.225, 0);                 // low ring at the base
        add(new T.CylinderGeometry(0.85, 0.85, H - 1.0, 40), mat, x, 0.45 + (H - 1.0) / 2 - 0.45, 0); // shaft
        add(new T.CylinderGeometry(0.5, 0.62, 0.9, 32), metal, x, H - 0.55, 0);                // narrow neck
        const tube = add(new T.CylinderGeometry(0.55, 0.55, 2.2, 32), metal, x, H, 0);         // horizontal pipe
        tube.rotation.x = Math.PI / 2;
        [1, -1].forEach(d => {                                                                // two mouths
          const bell = add(new T.CylinderGeometry(1.25, 0.55, 1.0, 40, 1, true), metal, x, H, d * 1.6);
          bell.rotation.x = d * Math.PI / 2;
          const g = add(new T.CircleGeometry(1.18, 40), grilleMat, x, H, d * 2.05);
          g.rotation.y = d > 0 ? 0 : Math.PI;
          for (let k = -4; k <= 4; k++) {                                                      // horizontal grille slats
            const w = 2 * Math.sqrt(Math.max(0, 1.12 * 1.12 - (k * 0.24) ** 2));
            add(new T.BoxGeometry(w, 0.06, 0.05), bar, x, H + k * 0.24, d * 2.08);
          }
        });
      });
      add(new T.BoxGeometry(26, 13, 0.6), trav, 0, 6.5, -7);                                 // Prior's travertine wall
      add(new T.BoxGeometry(26, 0.05, 14), new T.MeshStandardMaterial({ color: "#a7a7a7", roughness: 1 }), 0, 0.03, 0); // car park
      target.set(0, 4.2, 0); camPos.set(9, 6, 17);
    }

    if (type === "medena") {
      const W = 46, D = 12, floors = 7, gf = 4, fh = 3;
      add(new T.BoxGeometry(W - 1, gf, D - 2), glass, 0, gf / 2, -0.5);         // shops, set back
      add(new T.BoxGeometry(W, floors * fh, D), darkC, 0, gf + floors * fh / 2, -1);
      for (let i = 0; i < floors; i++) {
        const y = gf + i * fh;
        add(new T.BoxGeometry(W + 0.4, 1.0, 1.8), concrete, 0, y + 0.5, D / 2 - 0.2);   // balcony band
        add(new T.BoxGeometry(W - 0.6, 1.5, 0.1), glass, 0, y + 1.9, D / 2 - 1.05);    // windows
      }
      for (let k = 0; k <= 8; k++) add(new T.BoxGeometry(0.35, floors * fh, 1.8), concrete, -W / 2 + k * (W / 8), gf + floors * fh / 2, D / 2 - 0.2);
      add(new T.BoxGeometry(W, 0.6, D + 0.4), concrete, 0, gf + floors * fh + 0.3, -1);
      add(new T.BoxGeometry(W + 20, 0.05, 9), new T.MeshStandardMaterial({ color: "#8d8d8d" }), 0, 0.03, D / 2 + 5); // street
      target.set(0, 11, 0); camPos.set(30, 14, 44);
    }

    camera.position.copy(camPos);
    const controls = new T.OrbitControls(camera, renderer.domElement);
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.enableZoom = false;              // the page scrolls with the wheel; zoom with the buttons
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.autoRotate = true; controls.autoRotateSpeed = 0.8;
    controls.update();

    const tools = modelBox.parentElement;
    tools.querySelectorAll("[data-3d]").forEach(b => b.addEventListener("click", () => {
      const a = b.dataset["3d"];
      if (a === "spin") { controls.autoRotate = !controls.autoRotate; b.classList.toggle("on", controls.autoRotate); }
      if (a === "wire") { const on = b.classList.toggle("on"); model.traverse(o => { if (o.material) o.material.wireframe = on; }); scene.traverse(o => { if (o.isMesh && o !== ground && o.material) o.material.wireframe = on; }); }
      if (a === "in" || a === "out") { const v = camera.position.clone().sub(controls.target).multiplyScalar(a === "in" ? 0.8 : 1.25); camera.position.copy(controls.target).add(v); }
      if (a === "reset") { camera.position.copy(camPos); controls.target.copy(target); }
    }));
    new ResizeObserver(() => { camera.aspect = w() / h(); camera.updateProjectionMatrix(); renderer.setSize(w(), h()); }).observe(modelBox);
    (function loop() { controls.update(); renderer.render(scene, camera); requestAnimationFrame(loop); })();
  };
  // build the 3D scene only when it comes into view
  if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => e.isIntersecting && start()), { rootMargin: "200px" }).observe(modelBox);
  else start();
} else if (modelBox) {
  modelBox.innerHTML = '<p class="spaced grey" style="padding:20px">The 3D model needs an internet connection.</p>';
}

/* ---------- E. MASCOT "BETÓNIK" ---------- */
// Survey: "a mascot, a well-designed map" (R7). A little block of raw concrete with tie-hole eyes.
(function () {
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  const tips = {
    index: ["Hi, I'm Betónik - a piece of raw concrete. Click me any time!", "Try the routes on the map - I'll read every stop to you.", "Collect all three stamps. They only work on the spot!", "Brutalism comes from béton brut - raw concrete. Like me."],
    sundial: ["I tell the time only when the sun is out. Very relaxing.", "Come on a sunny day between 7 and 17 - then the shadow works.", "Drag the 3D model to see where the rod points: to the North Star.", "Climbers use my back side. Please don't climb on the front!"],
    medena: ["People live here - be quiet and look from the pavement.", "Count the balcony bands. I got to seven.", "Same architect as the upside-down pyramid. Walk there next - 5 minutes!", "Spin the 3D model to see how the bands wrap the block."],
    vents: ["These three are breathing for Prior. Shhh.", "Look at the travertine ring - the same stone as on the whole Prior.", "Watch out for cars, this is a car park.", "Each of us has two mouths - one breathes to the car park, one to the wall."]
  }[page] || ["Hi, I'm Betónik!"];
  const el = document.createElement("div");
  el.className = "mascot";
  el.innerHTML = `
    <p class="mascot-bubble spaced" role="status" hidden></p>
    <button class="mascot-btn" aria-label="Betónik the mascot - show a tip">
      <svg viewBox="0 0 64 70" aria-hidden="true">
        <rect x="8" y="6" width="48" height="48" fill="#bdbab4" stroke="#111" stroke-width="2.5"/>
        <path d="M8 6 L18 0 L64 0 L56 6 Z M56 6 L64 0 L64 46 L56 54 Z" fill="#8c8a85" stroke="#111" stroke-width="2"/>
        <circle cx="16" cy="14" r="1.4" fill="#555"/><circle cx="48" cy="14" r="1.4" fill="#555"/><circle cx="16" cy="46" r="1.4" fill="#555"/><circle cx="48" cy="46" r="1.4" fill="#555"/>
        <circle class="eye" cx="24" cy="27" r="4" fill="#111"/><circle class="eye" cx="40" cy="27" r="4" fill="#111"/>
        <path d="M25 39 Q32 44 39 39" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="18" y="54" width="7" height="12" fill="#111"/><rect x="39" y="54" width="7" height="12" fill="#111"/>
      </svg>
    </button>`;
  document.body.appendChild(el);
  const bubble = el.querySelector(".mascot-bubble");
  let n = 0, timer = null;
  const show = () => {
    bubble.textContent = tips[n % tips.length]; n++;
    bubble.hidden = false;
    clearTimeout(timer); timer = setTimeout(() => { bubble.hidden = true; }, 7000);
  };
  el.querySelector(".mascot-btn").addEventListener("click", show);
  let seen = false;
  try { seen = sessionStorage.getItem("betonik-" + page) === "1"; sessionStorage.setItem("betonik-" + page, "1"); } catch (e) {}
  if (!seen) setTimeout(show, 2500);
})();


/* ---------- F. EXPLORE BUTTON - follows the mouse a little (magnetic) ---------- */
const explore = document.querySelector(".explore");
if (explore && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  explore.addEventListener("mousemove", e => {
    const r = explore.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.25;
    explore.style.transform = `translate(${x}px, ${y}px)`;
  });
  explore.addEventListener("mouseleave", () => { explore.style.transform = ""; });
}

/* ---------- G. BLUEPRINT MODE - the photo turns into a technical drawing ---------- */
document.querySelectorAll("[data-blueprint]").forEach(btn => {
  const fig = btn.closest("figure");
  btn.addEventListener("click", () => {
    const on = fig.classList.toggle("bp-on");
    btn.setAttribute("aria-pressed", on);
    btn.textContent = on ? "Photo mode" : "Blueprint mode";
  });
});

/* ---------- H. SOUNDSCAPE - quiet city sounds, made live in the browser (Web Audio) ---------- */
// No audio files: a low filtered noise = traffic hum, plus now and then a distant tram passing.
(function () {
  const btns = document.querySelectorAll("[data-sound]");
  if (!btns.length || !(window.AudioContext || window.webkitAudioContext)) { btns.forEach(b => b.hidden = true); return; }
  let ctx = null, master = null, timer = null, on = false;

  function noiseBuffer() {
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } // brown noise
    return buf;
  }
  function start() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const hum = ctx.createBufferSource(); hum.buffer = noiseBuffer(); hum.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420;
    hum.connect(lp).connect(master); hum.start();
    master.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 1.5);
    const passBy = () => {                       // a tram or car passing in the distance
      const src = ctx.createBufferSource(); src.buffer = noiseBuffer();
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 300 + Math.random() * 500; bp.Q.value = 0.8;
      const g = ctx.createGain(); const t = ctx.currentTime; g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.35, t + 2.5); g.gain.linearRampToValueAtTime(0, t + 6);
      bp.frequency.linearRampToValueAtTime(bp.frequency.value * 0.7, t + 6);
      src.connect(bp).connect(g).connect(master); src.start(t); src.stop(t + 6.2);
      timer = setTimeout(passBy, 7000 + Math.random() * 9000);
    };
    timer = setTimeout(passBy, 2500);
  }
  function stop() {
    clearTimeout(timer);
    if (master) { const m = master; m.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6); setTimeout(() => m.disconnect(), 700); }
  }
  btns.forEach(b => b.addEventListener("click", () => {
    on = !on;
    on ? start() : stop();
    btns.forEach(x => { x.textContent = on ? "Sound: on" : "Sound: off"; x.setAttribute("aria-pressed", on); x.classList.toggle("on", on); });
  }));
})();
