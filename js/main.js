/* =========================================================
   BRUTALBA. - main.js
   Shared JavaScript for all pages. Every feature first checks
   that its HTML exists, so the same file can be loaded on the
   frontpage and on all three place subpages.
     1. Responsive navigation (burger menu)
     2. Archive: build rows from data, search, filter, accordion
     3. Live sundial (only on sundial.html)
     4. Interactive map (frontpage + mini map on each place page)
     9. Audio guide, 10. Collect stamps, 11. Share  (ideas from the user survey)
   ========================================================= */

/* ---------- 1. RESPONSIVE NAVIGATION ---------- */
const burger = document.querySelector(".burger");
const nav = document.querySelector(".main-nav");

if (burger && nav) {
  // Toggle the mobile menu when the burger is clicked
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open"); // CSS shows/hides the menu with .open
    burger.setAttribute("aria-expanded", isOpen); // tell screen readers the new state
    burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu again after a link is chosen (useful for #archive on the same page)
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 1b. Show the small logo in the header after moving past the hero ---------- */
const topBar = document.querySelector(".top");
const track = document.getElementById("track");   // horizontal track (desktop)
function updateLogo() {
  if (!topBar) return;
  const moved = window.scrollY > 280 || (track && track.scrollLeft > 280);
  topBar.classList.toggle("scrolled", moved);
}
window.addEventListener("scroll", updateLogo, { passive: true });
if (track) track.addEventListener("scroll", updateLogo, { passive: true });
updateLogo();

/* ---------- 2. ARCHIVE (frontpage only) ---------- */
// A small database of public art around the three hidden places.
// Data + photos: umeniemesta.sk (Galéria mesta Bratislavy). One object = one work.
const U = "https://umeniemesta.sk/storage/media/";
const buildings = [
  { name: "Drinking Doves", years: "1981 - 1982", arch: "Ambróz Balážik", where: "Sad Janka Kráľa, Petržalka", type: "Fountain", tags: ["fountain"],
    material: "Hydronalium, concrete, white concrete, travertine",
    text: "A fountain in the south-east corner of the park, in the middle of a round paved resting place framed by a low wall with a wooden bench. Ten minutes' walk from the Sundial.",
    img: U + "1514/YFDUXGlJY03EF00qHUo9anU4ttYqv_lUpOBEK3K-nTc.jpeg", url: "https://umeniemesta.sk/diela/recG2OMbPn9XsoxRk" },
  { name: "Clock with Chimes", years: "1968 - 1969", arch: "Jaroslav Kočiš", where: "Dunajská 3, Old Town", type: "On a building", tags: ["building"],
    material: "Spiš travertine, copper sheet",
    text: "The clock with chimes on the facade of the triangular Prior department store (today Tesco), opened in 1968. The Vents stand just behind the same building.",
    img: U + "826/responsive-images/CMXAeGsbHseVwUDN-qdxUOQXctgc09COala-nMrRJ6U___media_library_original_1495_999.jpeg", url: "https://umeniemesta.sk/diela/recdytWR06dMAo4Wt" },
  { name: "Springs", years: "1974", arch: "Juraj Hovorka", where: "Bôrik, Old Town", type: "Fountain", tags: ["fountain"],
    material: "Syenite",
    text: "A fountain in the garden of Bôrik - in socialist times the hotel of the party elite, built by Štefan Svetko and Štefan Ďurkovič (Svetko also designed the block on Medená). The fountain no longer works.",
    img: U + "822/responsive-images/8Jyk6Y2GknUonfPFHBVozLoNwDgIaVlXAiAp-A0z-8M___media_library_original_1344_1791.jpeg", url: "https://umeniemesta.sk/diela/recpxFCRWtqM6OPoR" },
  { name: "Set of four reliefs", years: "1969 - 1971", arch: "Juraj Rusňák", where: "Main Railway Station", type: "Relief", tags: ["relief", "building"],
    material: "White concrete",
    text: "Four abstract reliefs cast in white concrete on a concrete wall at Bratislava Main Railway Station - the first concrete art many visitors see.",
    img: U + "1471/ejcW6X6eHRo2kMKh9IGo1lWv7Y3C1lcQvHOyr8uUMgE.jpeg", url: "https://umeniemesta.sk/diela/recLEtCKEyzKfZ0as" },
  { name: "Family", years: "1967", arch: "Rudolf Uher", where: "Bernolákova 1, Old Town", type: "Sculpture", tags: ["sculpture"],
    material: "Travertine, stone",
    text: "A carved travertine sculpture in front of the Jur Hronec student dormitory, on the paved area west of the entrance.",
    img: U + "641/responsive-images/sVHn_CYeAVtH2EjfoMlq5s9dTxiPNl04sEuVgKC-VjA___media_library_original_1495_999.jpeg", url: "https://umeniemesta.sk/diela/recNuwyZyuY1CAEmf" },
  { name: "Fountain", years: "1980", arch: "Juraj Gavula", where: "Majakovského 9, Old Town", type: "Fountain", tags: ["fountain"],
    material: "Travertine, andesite, metal",
    text: "Elementary stone shapes among trees in the park of the former House of the Socialist Youth Union.",
    img: U + "1439/R90JnGVJPjR8lO8uVUdRIaPEkC25Xn1cPae4AwinNHg.jpeg", url: "https://umeniemesta.sk/diela/recaXYPxMmX8Mv8xW" },
  { name: "Earth", years: "1965 - 1972", arch: "Juraj Hovorka, Jaroslav Kočiš", where: "Dúbravská cesta 9, SAV campus", type: "Sculpture", tags: ["sculpture", "building"],
    material: "Hydronalium, stainless steel, concrete",
    text: "A huge perforated metal sphere opposite the main entrance of the Slovak Academy of Sciences. Stand below it and look up through the object.",
    img: U + "603/responsive-images/g-E1iinw_L3POd4fL1WwXArfv2DkCfCL3icEByUN0t4___media_library_original_961_1281.jpeg", url: "https://umeniemesta.sk/diela/recLze7qv3kQikqRb" },
  { name: "Columbarium", years: "1967", arch: "Ferdinand Milučký", where: "Hodonínska 44, Crematorium", type: "Memorial", tags: ["building"],
    material: "Concrete",
    text: "A monumental concrete wave on the meadow below the urn grove of the Bratislava Crematorium - landscape, architecture and sculpture in one gesture.",
    img: U + "921/responsive-images/Z2Ete8O4Xxf6YTrHQaWNWLL9PYqrHyAw5SBaXfBE9ws___media_library_original_1338_892.jpeg", url: "https://umeniemesta.sk/diela/recIBaXYBXXvrSM7w" },
  { name: "Geometric reliefs", years: "-", arch: "-", where: "Bulíkova, Petržalka", type: "Relief", tags: ["relief", "building"],
    material: "-",
    text: "Geometric reliefs on Bulíkova street in Petržalka. Research in progress - photo and facts coming soon.", img: "", url: "" }
];

const rows = document.getElementById("rows");

if (rows) {
  const pad = n => String(n).padStart(2, "0"); // 3 -> "03"

  // Build one row per work. The <button> opens the accordion with photo + context.
  rows.innerHTML = buildings.map((b, i) => `
    <article class="row" data-tags="${b.tags.join(" ")}"
             data-search="${(b.name + " " + b.arch + " " + b.years + " " + b.where + " " + b.type).toLowerCase()}">
      <button aria-expanded="false" aria-controls="more${i}">
        <span class="rn mono">${pad(i + 1)}</span>
        <span class="rname">${b.name}.</span>
        <span class="ryear mono">${b.years}</span>
        <span class="rarch mono">${b.arch}</span>
        <span class="rwhere mono">${b.where}</span>
        <span class="rtype mono">${b.type}</span>
        ${b.img ? `<img class="rthumb" src="${b.img}" alt="" loading="lazy">` : '<span class="rthumb none"></span>'}
      </button>
      <div class="text" id="more${i}">
        <div class="rdetail">
          ${b.img ? `<img src="${b.img}" alt="${b.name}" loading="lazy">` : ""}
          <div>
            <p class="spaced">${b.text}</p>
            <dl class="spec mono"><div><dt>Material</dt><dd>${b.material}</dd></div><div><dt>Location</dt><dd>${b.where}</dd></div></dl>
            ${b.url ? `<a class="src-link mono" href="${b.url}" target="_blank" rel="noopener">Source: umeniemesta.sk ↗</a>` : ""}
          </div>
        </div>
      </div>
    </article>`).join("");

  // Accordion: open / close a row
  rows.addEventListener("click", e => {
    const btn = e.target.closest(".row > button");
    if (!btn) return;
    const row = btn.parentElement;
    const open = row.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  // Search + filter work together: a row is shown only if it passes both
  const q = document.getElementById("q");
  const count = document.getElementById("cnt");
  const noResults = document.getElementById("nores");
  let filter = "all";

  function applyFilters() {
    const term = q.value.trim().toLowerCase();
    let shown = 0;
    rows.querySelectorAll(".row").forEach(row => {
      const matchFilter = filter === "all" || row.dataset.tags.split(" ").includes(filter);
      const matchSearch = !term || row.dataset.search.includes(term);
      const ok = matchFilter && matchSearch;
      row.classList.toggle("hide", !ok);
      if (ok) shown++;
    });
    count.textContent = pad(shown);
    noResults.classList.toggle("show", shown === 0);
  }

  q.addEventListener("input", applyFilters);
  applyFilters();

  document.querySelectorAll("[data-f]").forEach(btn => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.f;
      document.querySelectorAll("[data-f]").forEach(b => b.classList.toggle("on", b === btn));
      applyFilters();
    });
  });

  // Random discovery: open one random work from the archive
  const randomBtn = document.querySelector("[data-random]");
  if (randomBtn) randomBtn.addEventListener("click", () => {
    q.value = ""; filter = "all";
    document.querySelectorAll("[data-f]").forEach(b => b.classList.toggle("on", b.dataset.f === "all"));
    applyFilters();
    const all = [...rows.querySelectorAll(".row")].filter(r => r.querySelector(".rthumb:not(.none)"));
    rows.querySelectorAll(".row.open").forEach(r => { r.classList.remove("open"); r.querySelector("button").setAttribute("aria-expanded", "false"); });
    const pick = all[Math.floor(Math.random() * all.length)];
    pick.classList.add("open", "flash");
    pick.querySelector("button").setAttribute("aria-expanded", "true");
    pick.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => pick.classList.remove("flash"), 1200);
  });
}

/* ---------- 3. LIVE SUNDIAL (sundial.html only) ---------- */
// Shows where the shadow of an equatorial sundial in Bratislava
// would point right now. The sun moves 15° per hour.
const dial = document.getElementById("dial");

if (dial) {
  const LONGITUDE = 17.11;           // Bratislava, degrees east
  const shadow = dial.querySelector(".shadow");
  const readTime = document.getElementById("solarTime");
  const readNote = document.getElementById("solarNote");

  // Draw hour marks 6-18 around the dial
  for (let h = 6; h <= 18; h++) {
    const tick = document.createElement("span");
    tick.className = "tick";
    tick.style.transform = `rotate(${-(h - 12) * 15}deg)`;
    tick.innerHTML = `<b style="transform:rotate(${(h - 12) * 15}deg)">${h}</b>`;
    dial.appendChild(tick);
  }

  // Equation of time: correction (in minutes) for the Earth's elliptical orbit
  function equationOfTime(date) {
    const start = Date.UTC(date.getUTCFullYear(), 0, 0);
    const day = Math.floor((date - start) / 86400000);
    const B = (2 * Math.PI / 365) * (day - 81);
    return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }

  function updateSundial() {
    const now = new Date();
    // Solar time = UTC + 4 minutes per degree of longitude + equation of time
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    let solar = utcMinutes + LONGITUDE * 4 + equationOfTime(now);
    solar = (solar + 1440) % 1440;    // keep it inside 0-24 h
    const hours = solar / 60;

    // Rotate the shadow: 0° at noon, 15° for every hour away from noon
    shadow.style.transform = `rotate(${-(hours - 12) * 15}deg)`;

    const hh = String(Math.floor(hours)).padStart(2, "0");
    const mm = String(Math.floor(solar % 60)).padStart(2, "0");
    readTime.textContent = `${hh}:${mm}`;

    // Between sunset and sunrise a real sundial shows nothing
    const night = hours < 6 || hours > 18;
    shadow.style.opacity = night ? 0.15 : 1;
    readNote.textContent = night
      ? "The sun is down - the real sundial is asleep. Come back in daylight."
      : "This is the time the concrete sundial in Petržalka shows right now - if the sky is clear.";
  }

  updateSundial();
  setInterval(updateSundial, 30000); // refresh every 30 seconds
}

/* ---------- 4. INTERACTIVE MAP (frontpage + every place page, uses Leaflet) ---------- */
// Survey: "map with routes, navigation, GPS, what's around me, a recommended route" (R2, R4, R5, R7, R8)
// The 3 hidden places with GPS coordinates (umeniemesta.sk + OpenStreetMap) and a photo for the popup.
const places = [
  { name: "The Sundial.", where: "Dolnozemská cesta, Petržalka", page: "sundial.html", lat: 48.1294870, lng: 17.1308640,
    img: "https://umeniemesta.sk/storage/media/1331/eZBzXLOk41Q4HqdoQVsYIATTMlkYjURo-rBfcRNlTzM.jpeg" },
  { name: "The Block on Medená.", where: "Medená 21 - 29, Old Town", page: "medena.html", lat: 48.1418473, lng: 17.1124993,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Meden%C3%A1_03.jpg/500px-Meden%C3%A1_03.jpg" },
  { name: "The Vents.", where: "Behind Prior, Kamenné námestie", page: "vents.html", lat: 48.1452410, lng: 17.1151858,
    img: "img/vents-card.jpg" }
];
// recommended afternoon route: Vents -> Medená -> over Starý most -> Sundial
const routeOrder = [2, 1, 0];
const routeLink = "https://www.google.com/maps/dir/?api=1&travelmode=walking"
  + "&origin=48.1452410,17.1151858&waypoints=48.1418473,17.1124993&destination=48.1294870,17.1308640";

const mapBox = document.getElementById("mapBox");
const mapMsg = document.querySelector(".map-msg");
const pad2 = n => String(n).padStart(2, "0");
const directions = p => `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lng}`;
const say = t => { if (mapMsg) mapMsg.textContent = t; };

// Placeholder map: if Leaflet or the internet is not available, show the drawn map with 3 pins.
if (mapBox && !window.L) {
  const spots = [[64, 78], [46, 38], [54, 26]];
  mapBox.classList.add("map-fake");
  places.forEach((p, i) => {
    const a = document.createElement("a");
    a.className = "pin fake-pin";
    a.href = p.page;
    a.style.left = spots[i][0] + "%";
    a.style.top = spots[i][1] + "%";
    a.title = p.name;
    a.innerHTML = `<span>${pad2(i + 1)}</span>`;
    mapBox.appendChild(a);
  });
  say("The live map needs an internet connection - showing a drawn map instead.");
}

let brutalMap = null;           // shared with part 10 (stamps)
let brutalMarkers = [];

if (mapBox && window.L) {
  const focus = mapBox.dataset.focus !== undefined ? Number(mapBox.dataset.focus) : null; // set on place pages

  // 1. Scroll-zoom starts off so the page still scrolls; a click on the map switches it on.
  const map = L.map(mapBox, { scrollWheelZoom: false, zoomControl: true });
  brutalMap = map;
  mapBox.title = "Click the map to zoom with the scroll wheel";
  map.on("click", () => { map.scrollWheelZoom.enable(); mapBox.classList.add("is-active"); });
  mapBox.addEventListener("mouseleave", () => { map.scrollWheelZoom.disable(); mapBox.classList.remove("is-active"); });

  // 2. map tiles without an API key: Esri "Light Gray Canvas" (greyed even more by CSS).
  //    If they fail to load, switch once to the standard OpenStreetMap tiles.
  const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  let tiles = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Tiles &copy; Esri - Esri, HERE, Garmin, ' + osm, maxZoom: 16
  }).addTo(map);
  // street names on top of the grey base
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 }).addTo(map);
  let errors = 0;
  tiles.on("tileerror", () => {
    if (++errors !== 4) return;
    map.removeLayer(tiles);
    tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: osm, maxZoom: 19 }).addTo(map);
  });
  map.setMaxZoom(16);

  // 3. numbered square markers, popup with photo, GPS and directions
  brutalMarkers = places.map((p, i) => {
    const here = i === focus;
    const icon = L.divIcon({
      className: "pin" + (focus !== null && !here ? " pin-dim" : "") + (here ? " pin-here" : ""),
      html: `<span>${pad2(i + 1)}</span><em>${p.name.replace("The ", "").replace(".", "")}</em>`,
      iconSize: here ? [44, 44] : [36, 36],
      iconAnchor: here ? [22, 22] : [18, 18]
    });
    const link = here ? "" : `<a href="${p.page}">Open place →</a>`;
    return L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true })
      .addTo(map)
      .bindPopup(`<img src="${p.img}" alt="" loading="lazy"><b>${p.name}</b><span>${p.where}</span><span class="gps">GPS ${p.lat.toFixed(5)}, ${p.lng.toFixed(5)}</span>${link}<a href="${directions(p)}" target="_blank" rel="noopener">Walk there ↗</a>`, { maxWidth: 220, minWidth: 200 });
  });

  // clicking a marker highlights the same place in the list next to the map
  brutalMarkers.forEach((m, i) => m.on("click", () => {
    document.querySelectorAll("#mapList button").forEach(b => b.classList.toggle("on", Number(b.dataset.place) === i));
  }));

  // 4. starting view
  const all = L.latLngBounds(places.map(p => [p.lat, p.lng]));
  const showAll = () => map.flyToBounds(all, { padding: [60, 60], duration: 1 });
  const showFocus = () => { map.flyTo([places[focus].lat, places[focus].lng], 16, { duration: 1 }); brutalMarkers[focus].openPopup(); };
  if (focus !== null) map.setView([places[focus].lat, places[focus].lng], 16);
  else map.fitBounds(all, { padding: [60, 60] });

  if ("ResizeObserver" in window) new ResizeObserver(() => map.invalidateSize()).observe(mapBox);
  window.addEventListener("load", () => map.invalidateSize());

  // 5. list of places flies the map to the marker
  const listButtons = document.querySelectorAll("#mapList button");
  listButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.place);
      map.flyTo([places[i].lat, places[i].lng], 16, { duration: 1.2 });
      brutalMarkers[i].openPopup();
      listButtons.forEach(b => b.classList.toggle("on", b === btn));
    });
  });

  // 6. recommended route (dashed line in walking order)
  let route = null;
  function toggleRoute(btn) {
    if (route) { map.removeLayer(route); route = null; btn.classList.remove("on"); say(""); return; }
    route = L.polyline(routeOrder.map(i => [places[i].lat, places[i].lng]),
      { color: "#000", weight: 3, dashArray: "2 8", lineCap: "square" }).addTo(map);
    btn.classList.add("on");
    say("Afternoon route: Vents → Medená → over Starý most → Sundial. About 3.5 km, 50 min walking + stops.");
    map.flyToBounds(route.getBounds(), { padding: [60, 60], duration: 1 });
  }

  // 7. buttons: all / this place / route / where am I?
  let me = null;
  document.querySelectorAll("[data-map]").forEach(btn => {
    btn.addEventListener("click", () => {
      const what = btn.dataset.map;
      if (what === "all") { map.closePopup(); showAll(); }
      if (what === "focus" && focus !== null) showFocus();
      if (what === "route") toggleRoute(btn);
      if (what === "locate") { say("Looking for you"); map.locate({ setView: false, enableHighAccuracy: true, timeout: 10000 }); }
    });
  });

  map.on("locationfound", e => {
    if (me) map.removeLayer(me);
    me = L.circleMarker(e.latlng, { radius: 8, color: "#fff", weight: 3, fillColor: "#000", fillOpacity: 1 })
      .addTo(map).bindTooltip("You are here", { direction: "top" });
    const km = places.map(p => e.latlng.distanceTo([p.lat, p.lng]) / 1000);
    document.querySelectorAll("#mapList .dist").forEach((el, i) => { el.textContent = `, ${km[i].toFixed(1)} km`; });
    const nearest = km.indexOf(Math.min(...km));
    const target = focus !== null ? focus : nearest;
    say(focus !== null
      ? `You are ${km[focus].toFixed(1)} km from ${places[focus].name}`
      : `Closest to you: ${places[nearest].name} (${km[nearest].toFixed(1)} km)`);
    map.flyToBounds(L.latLngBounds([e.latlng, [places[target].lat, places[target].lng]]), { padding: [60, 60], maxZoom: 16 });
  });
  map.on("locationerror", () => say("Location is not available - allow it in the browser (needs https or localhost)."));
}


/* ---------- 5. HORIZONTAL SCROLL (desktop) ---------- */
// The CSS turns <main id="track"> into a sideways row of screens on desktop.
// Here the vertical mouse wheel is translated into smooth horizontal movement.
const isHorizontal = () => track && getComputedStyle(track).overflowX === "auto";

if (track) {
  let target = 0;          // where we want to be
  let animating = false;

  function animate() {
    const diff = target - track.scrollLeft;
    if (Math.abs(diff) < 0.5) { animating = false; return; }
    track.scrollLeft += diff * 0.14;     // ease towards the target
    requestAnimationFrame(animate);
  }

  track.addEventListener("wheel", e => {
    if (!isHorizontal()) return;
    if (e.target.closest(".leaflet-container.is-active")) return;   // an activated map zooms itself
    // a panel with its own long content (archive, story) scrolls down first
    const panel = e.target.closest(".panel");
    if (panel && panel.scrollHeight > panel.clientHeight + 2) {
      const atTop = panel.scrollTop <= 0, atBottom = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) return;
    }
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const max = track.scrollWidth - track.clientWidth;
    if (!animating) target = track.scrollLeft;
    target = Math.max(0, Math.min(max, target + delta * 1.2));
    if (!animating) { animating = true; requestAnimationFrame(animate); }
  }, { passive: false });

  // keyboard: arrow keys and Page Up / Down jump one screen
  document.addEventListener("keydown", e => {
    if (!isHorizontal() || e.target.closest("input")) return;
    const step = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    track.scrollBy({ left: step * track.clientWidth, behavior: "smooth" });
  });

  // links to #map, #archive ... slide to that screen
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const el = document.querySelector(a.getAttribute("href"));
      if (!el || !isHorizontal()) return;
      e.preventDefault();
      const panel = el.closest(".panel") || el;
      track.scrollTo({ left: panel.offsetLeft, behavior: "smooth" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  });
  // arriving from another page with index.html#map
  window.addEventListener("load", () => {
    const el = location.hash && document.querySelector(location.hash);
    if (el && isHorizontal()) track.scrollLeft = (el.closest(".panel") || el).offsetLeft;
  });

  // progress line at the bottom of the screen
  const bar = document.createElement("div");
  bar.className = "hprogress";
  document.body.appendChild(bar);
  track.addEventListener("scroll", () => {
    const max = track.scrollWidth - track.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 0})`;
  }, { passive: true });
}

/* ---------- 6. PARALLAX ON THE PHOTOS ---------- */
// Each photo moves a little slower than the page, so the buildings get depth.
const parallaxItems = document.querySelectorAll(".parallax, .place .strip");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateParallax() {
  const horizontal = isHorizontal();
  parallaxItems.forEach(el => {
    const r = el.getBoundingClientRect();
    if (horizontal) {
      // -1 (photo on the left) ... 0 (centre) ... 1 (photo on the right)
      const pos = (r.left + r.width / 2 - innerWidth / 2) / innerWidth;
      el.style.setProperty("--sx", `${pos * -60}px`);
      el.style.setProperty("--sy", "0px");
    } else {
      const pos = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty("--sy", `${pos * -40}px`);
      el.style.setProperty("--sx", "0px");
    }
  });
}
if (parallaxItems.length && !reduceMotion) {
  let ticking = false;
  const onMove = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateParallax(); ticking = false; });
  };
  window.addEventListener("scroll", onMove, { passive: true });
  if (track) track.addEventListener("scroll", onMove, { passive: true });
  window.addEventListener("resize", onMove);
  updateParallax();
}

/* ---------- 7. CLICKABLE ARCHITECTURAL DETAILS ---------- */
// Every "+" on the photo opens a small card that explains that part of the building.
const spots = document.querySelectorAll(".spot");
const card = document.getElementById("spotCard");

if (spots.length && card) {
  const cardTitle = document.getElementById("spotTitle");
  const cardText = document.getElementById("spotText");

  spots.forEach(spot => {
    spot.setAttribute("aria-expanded", "false");
    spot.addEventListener("click", () => {
      const already = spot.classList.contains("on");
      spots.forEach(s => { s.classList.remove("on"); s.setAttribute("aria-expanded", "false"); });
      if (already) { card.hidden = true; return; }      // second click closes it again
      spot.classList.add("on");
      spot.setAttribute("aria-expanded", "true");
      cardTitle.textContent = spot.dataset.title;
      cardText.textContent = spot.dataset.text;
      card.hidden = false;
    });
  });

  card.querySelector(".spot-close").addEventListener("click", () => {
    card.hidden = true;
    spots.forEach(s => { s.classList.remove("on"); s.setAttribute("aria-expanded", "false"); });
  });
}

/* ---------- 8. CUSTOM CURSOR - a small ball ---------- */
// Only for a real mouse. The ball follows the pointer with a little delay
// and grows over anything you can click.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const ball = document.createElement("div");
  ball.className = "cursor";
  document.body.appendChild(ball);

  let mx = innerWidth / 2, my = innerHeight / 2;   // mouse position
  let bx = mx, by = my;                            // ball position

  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; ball.classList.remove("hide"); });
  document.addEventListener("mouseleave", () => ball.classList.add("hide"));

  // grow over links, buttons and the clickable details
  document.addEventListener("mouseover", e => {
    ball.classList.toggle("big", !!e.target.closest("a, button, .spot, input, .leaflet-marker-icon"));
  });

  (function follow() {
    bx += (mx - bx) * 0.25;
    by += (my - by) * 0.25;
    ball.style.left = bx + "px";
    ball.style.top = by + "px";
    requestAnimationFrame(follow);
  })();
}

/* ---------- 9. AUDIO GUIDE (place pages) ---------- */
// Survey: "an audio guide - stop at the place and hear a 5-minute story" (R2, R4, R8, R9)
// The browser reads the story aloud (Web Speech API), so no audio files are needed.
const audioBtn = document.querySelector("[data-audio]");
if (audioBtn) {
  const story = document.querySelector(".d-text");
  const status = document.querySelector(".audio-status");
  if (!("speechSynthesis" in window) || !story) {
    audioBtn.disabled = true;
    if (status) status.textContent = "Your browser can't read aloud.";
  } else {
    const text = [document.querySelector(".d-title h1"), ...story.querySelectorAll("p:not(.src)")]
      .map(el => el.textContent.trim()).join(" ");
    let playing = false;
    const minutes = Math.max(1, Math.round(text.split(/\s+/).length / 150));
    if (status) status.textContent = `≈ ${minutes} min, read by your browser`;
    const stop = () => { speechSynthesis.cancel(); playing = false; audioBtn.textContent = "▶ Listen."; audioBtn.classList.remove("on"); };
    audioBtn.addEventListener("click", () => {
      if (playing) { stop(); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.95;
      const voice = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("en"));
      if (voice) u.voice = voice;
      u.onend = stop;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      playing = true;
      audioBtn.textContent = "■ Stop.";
      audioBtn.classList.add("on");
    });
    window.addEventListener("pagehide", stop);
  }
}

/* ---------- 10. COLLECT THE PLACES - stamps (all pages) ---------- */
// Survey: "collecting points or a score", "a game where you find all the places" (R4, R5)
// You can only collect a stamp when your phone says you are within 250 m of the place.
const STAMP_KEY = "brutalba-stamps";
function getStamps() { try { return JSON.parse(localStorage.getItem(STAMP_KEY)) || []; } catch (e) { return []; } }
function saveStamps(list) { try { localStorage.setItem(STAMP_KEY, JSON.stringify(list)); } catch (e) {} }

function drawStamps() {
  const got = getStamps();
  document.querySelectorAll(".stamp-count").forEach(el => { el.textContent = `${got.length} / 3`; });
  document.querySelectorAll(".stamps [data-stamp]").forEach(el => el.classList.toggle("got", got.includes(Number(el.dataset.stamp))));
  document.querySelectorAll("[data-checkin]").forEach(btn => {
    const done = got.includes(Number(btn.dataset.checkin));
    btn.classList.toggle("on", done);
    btn.textContent = done ? "✓ Collected." : "Collect stamp.";
  });
  brutalMarkers.forEach((m, i) => { const el = m.getElement(); if (el) el.classList.toggle("pin-got", got.includes(i)); });
  const done = document.querySelector(".stamps-done");
  if (done) done.hidden = got.length < 3;
}
drawStamps();
if (brutalMap) brutalMap.whenReady(() => setTimeout(drawStamps, 0));

document.querySelectorAll("[data-checkin]").forEach(btn => {
  const i = Number(btn.dataset.checkin);
  const msg = document.querySelector(".stamp-msg");
  btn.addEventListener("click", () => {
    if (getStamps().includes(i)) return;
    if (!navigator.geolocation) { if (msg) msg.textContent = "Your device can't share its location."; return; }
    if (msg) msg.textContent = "Checking where you are";
    navigator.geolocation.getCurrentPosition(pos => {
      const p = places[i];
      const meters = L && L.latLng ? L.latLng(pos.coords.latitude, pos.coords.longitude).distanceTo([p.lat, p.lng]) : 9e9;
      if (meters <= 250) {
        saveStamps([...getStamps(), i]);
        if (msg) msg.textContent = `Stamp collected! You have ${getStamps().length} / 3.`;
        drawStamps();
      } else if (msg) {
        msg.textContent = `You are ${(meters / 1000).toFixed(1)} km away - come closer than 250 m to collect it.`;
      }
    }, () => { if (msg) msg.textContent = "Allow location in your browser to collect the stamp."; },
    { enableHighAccuracy: true, timeout: 10000 });
  });
});

/* ---------- 11. SHARE WITH FRIENDS ---------- */
// Survey: people find places through friends, Instagram and TikTok (R2, R3, R5, R7, R8)
document.querySelectorAll("[data-share]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const data = { title: document.title, text: "A hidden place of concrete Bratislava:", url: location.href };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(location.href);
      btn.textContent = "Link copied.";
    } catch (e) { /* share sheet closed */ }
  });
});
