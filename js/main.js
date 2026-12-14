/* =========================================================
   BRUTALBA. - main.js
   Shared JavaScript for all pages. Every feature first checks
   that its HTML exists, so the same file can be loaded on the
   frontpage and on all three place subpages.
     1. Responsive navigation (burger menu)
     2. Archive: build rows from data, search, filter, accordion
     3. Live sundial (only on sundial.html)
     4. Interactive map (frontpage + mini map on each place page)
     9. Audio guide, 10. Share  (ideas from the user survey)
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
// Data for the wider archive. One object = one building.
const buildings = [
  // Facts from umeniemesta.sk (Bratislava City Art) and supissoch.sk (Súpis sôch).
  // year, author, material, size, address, state, text = shown when a row is opened.
  { name: "Drinking Doves", years: "1981 - 1982", arch: "Ambróz Balážik, Alfonz Torma", tags: ["standing", "art"],
    material: "Hydronalium, concrete, white concrete, travertine",
    size: "Basin 14.9 m wide, sculpture 3 m high",
    address: "Sad Janka Kráľa, south-east corner, Krasovského ulica, Petržalka",
    state: "Preserved, but the fountain no longer runs. Sprayed with graffiti.",
    text: "Three stylised doves drink from a chalice in the middle of a round basin. The water once shot up to 5 m and ran down a white concrete relief on the bottom of the pool. Made during the 1977 - 1983 renovation of the oldest public park in Central Europe.",
    url: "https://umeniemesta.sk/en/artworks/recG2OMbPn9XsoxRk" },
  { name: "Columbarium", years: "1967", arch: "Ferdinand Milučký", tags: ["standing", "art"],
    material: "Concrete, cast and masonry",
    size: "Not documented",
    address: "Hodonínska 44, meadow below the Urn Grove at the Crematorium",
    state: "Intact, needs an expert assessment. National cultural monument.",
    text: "A long concrete wave where landscape, architecture and sculpture meet. It was planned for the urns of state officials and for memorial ceremonies, but it was never used that way. Milučký shaped it after the terrain and the forest instead of the other way round.",
    url: "https://umeniemesta.sk/diela/recIBaXYBXXvrSM7w" },
  { name: "Clock with Chimes", years: "1968 - 1969", arch: "Jaroslav Kočiš, Ivan Matušík", tags: ["standing", "art"],
    material: "Spiš travertine, copper sheet",
    size: "12 bells in 3 rows of 4",
    address: "Former Prior department store (today Tesco), Dunajská 3, Old Town",
    state: "Preserved, good condition. The copper hands were painted later.",
    text: "Twelve bells hang above a clock face made of a circle inside a square, set in polished and rough travertine. The chimes were finished in January 1969 and bring sound into the strict modernist facade of Prior. Right next to our third hidden place, the Vents.",
    url: "https://umeniemesta.sk/en/artworks/recdytWR06dMAo4Wt" },
  { name: "Set of four reliefs", years: "1969 - 1971", arch: "Juraj Rusňák, Ladislav Prümmer", tags: ["standing", "art"],
    material: "White concrete (artificial stone), cast",
    size: "1 × 200 × 390 cm, 3 × 200 × 200 cm",
    address: "Main Railway Station, Námestie Franza Liszta, Old Town",
    state: "Restored and cleaned, good condition.",
    text: "Four abstract reliefs placed in an irregular rhythm along a concrete wall. Their patterns look like labyrinths or insect tunnels, half strict geometry, half chance. They also lead the way towards the post office building.",
    url: "https://umeniemesta.sk/en/artworks/recLEtCKEyzKfZ0as" },
  { name: "Earth", years: "1965 - 1972", arch: "Juraj Hovorka, Jaroslav Kočiš", tags: ["standing", "art"],
    material: "Hydronalium, stainless steel, concrete",
    size: "Over 5 m high, the sphere weighs about 1.3 t",
    address: "Slovak Academy of Sciences, Dúbravská cesta 9, opposite the main entrance",
    state: "Preserved.",
    text: "A perforated metal sphere with relief details on a slim steel and concrete column. It came out of a competition for the 20th anniversary of the liberation of Czechoslovakia. At first it was meant to stand in a pond.",
    url: "https://umeniemesta.sk/en/artworks/recLze7qv3kQikqRb" },
  { name: "Family", years: "1967", arch: "Rudolf Uher", tags: ["standing", "art"],
    material: "Travertine, carved",
    size: "191 × 286 × 158 cm, on a 60 cm pedestal",
    address: "Jur Hronec dormitory, Bernolákova 1, Old Town",
    state: "Preserved, the stone is weathered and dirty.",
    text: "Three cube-like, almost abstract shapes on a travertine pedestal, next to the bust of Jur Hronec. Since the car park grew, the sculpture stands on a small island between parked cars and is hard to see. (The source also gives 1976 as the year.)",
    url: "https://umeniemesta.sk/en/artworks/recNuwyZyuY1CAEmf" },
  { name: "Fountain", years: "1980", arch: "Juraj Gavula, Peter Csellágh", tags: ["standing", "art"],
    material: "Travertine, andesite, metal",
    size: "Not documented",
    address: "Park of the former House of the Socialist Youth Union, Majakovského 9",
    state: "Working. Renovated in 2021, runs every summer.",
    text: "A travertine sphere, a symbol of the Earth and the cosmos, sits on an andesite platform above a rectangular pool. The emblem of the Socialist Youth Union was taken off the sphere in the 1990s, only its frame is left.",
    url: "https://umeniemesta.sk/en/artworks/recaXYPxMmX8Mv8xW" },
  { name: "Springs", years: "1974", arch: "Juraj Hovorka", tags: ["standing", "art"],
    material: "Black syenite, cut and polished",
    size: "2 stelae of 3 stone segments",
    address: "Garden of the Bôrik hotel, Bôrik 15",
    state: "Good condition, the water system probably does not work.",
    text: "Two polished stone stelae with a gap between them, like a riverbed or the mouth of a cave. Reliefs of intertwined streams run over the surface. Bôrik was the hotel of party officials during socialism, today it is used by the government.",
    url: "https://umeniemesta.sk/en/artworks/recpxFCRWtqM6OPoR" },
  { name: "Geometric reliefs", years: "Late 1970s", arch: "Author unknown", tags: ["standing", "art"],
    material: "Concrete",
    size: "4 × 255 × 120 cm",
    address: "Bulíkova 27, Petržalka",
    state: "Preserved.",
    text: "Four concrete panels with geometric patterns on the housing estate. Typical decoration of Petržalka in the late 1970s, when plain panel buildings got their own small details. Not signed.",
    url: "http://www.supissoch.sk/geometricke-reliefy/" }
];

const rows = document.getElementById("rows");

if (rows) {
  const pad = n => String(n).padStart(2, "0"); // 3 -> "03"

  // Build one row per building. The <button> opens the accordion text.
  rows.innerHTML = buildings.map((b, i) => `
    <article class="row ${b.tags.includes("demolished") ? "gone" : ""}"
             data-tags="${b.tags.join(" ")}"
             data-search="${[b.name, b.arch, b.years, b.material, b.address].join(" ").toLowerCase()}">
      <button aria-expanded="false" aria-controls="more${i}">
        <span class="rn tiny grey">(${pad(i + 1)})</span>
        <span class="rname">${b.name}.</span>
        <span class="ryear tiny grey">${b.years}</span>
        <span class="rarch spaced grey">${b.arch}</span>
      </button>
      <div class="text" id="more${i}">
        <dl class="facts">
          <dt>Year</dt><dd>${b.years}</dd>
          <dt>Author</dt><dd>${b.arch}</dd>
          <dt>Material</dt><dd>${b.material}</dd>
          <dt>Size</dt><dd>${b.size}</dd>
          <dt>Where</dt><dd>${b.address}</dd>
          <dt>State</dt><dd>${b.state}</dd>
        </dl>
        <p class="spaced">${b.text}${b.url ? ` <a class="tiny src-link" href="${b.url}" target="_blank" rel="noopener">Source ↗</a>` : ""}</p>
      </div>
    </article>`).join("");

  // Accordion: open / close the text of a row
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
    count.textContent = pad(shown);                  // update the number in the heading
    noResults.classList.toggle("show", shown === 0);  // message when nothing matches
  }

  q.addEventListener("input", applyFilters);
  applyFilters(); // set the correct count on page load

  document.querySelectorAll("[data-f]").forEach(btn => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.f;
      document.querySelectorAll("[data-f]").forEach(b => b.classList.toggle("on", b === btn));
      applyFilters();
    });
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
    img: "img/medena-street.jpg" },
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

let brutalMap = null;           // shared with other parts
let brutalMarkers = [];

if (mapBox && window.L) {
  const focus = mapBox.dataset.focus !== undefined ? Number(mapBox.dataset.focus) : null; // set on place pages

  // 1. Scroll-zoom starts off so the page still scrolls; a click on the map switches it on.
  const map = L.map(mapBox, { scrollWheelZoom: false, zoomControl: true });
  brutalMap = map;
  mapBox.title = "Click the map to zoom with the scroll wheel";
  map.on("click", () => { map.scrollWheelZoom.enable(); mapBox.classList.add("is-active"); });
  mapBox.addEventListener("mouseleave", () => { map.scrollWheelZoom.disable(); mapBox.classList.remove("is-active"); });

  // 2. map tiles without an API key: Esri "Dark Gray Canvas" (dark mode).
  //    If they fail to load, switch once to the standard OpenStreetMap tiles.
  const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  let tiles = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Tiles &copy; Esri - Esri, HERE, Garmin, ' + osm, maxZoom: 16
  }).addTo(map);
  // street names on top of the dark base
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 }).addTo(map);
  let errors = 0;
  tiles.on("tileerror", () => {
    if (++errors !== 4) return;
    map.removeLayer(tiles);
    tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: osm, maxZoom: 19, className: "osm-dark" }).addTo(map);
  });
  map.setMaxZoom(16);

  // 3. numbered square markers, popup with photo, GPS and directions
  brutalMarkers = places.map((p, i) => {
    const here = i === focus;
    const icon = L.divIcon({
      className: "pin" + (focus !== null && !here ? " pin-dim" : "") + (here ? " pin-here" : ""),
      html: `<span>${pad2(i + 1)}</span>`,
      iconSize: here ? [44, 44] : [34, 34],
      iconAnchor: here ? [22, 22] : [17, 17]
    });
    const link = here ? "" : `<a href="${p.page}">Open place →</a>`;
    return L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true })
      .addTo(map)
      .bindPopup(`<img src="${p.img}" alt="" loading="lazy"><b>${p.name}</b><span>${p.where}</span>${link}`, { maxWidth: 220, minWidth: 200 });
  });

  // 4. starting view
  const all = L.latLngBounds(places.map(p => [p.lat, p.lng]));
  // on desktop the text card covers the left part of the map: keep the places to the right of it
  const mapPad = () => {
    const card = mapBox.parentElement.querySelector(".map-txt");
    const over = card && getComputedStyle(card).position === "absolute";
    return over ? { paddingTopLeft: [card.offsetLeft + card.offsetWidth + 50, 60], paddingBottomRight: [60, 60] } : { padding: [60, 60] };
  };
  const flyPoint = (ll, z = 16, d = 1) => map.flyToBounds(L.latLngBounds([ll, ll]), { ...mapPad(), maxZoom: z, duration: d });
  window.brutalFly = flyPoint;
  const showAll = () => map.flyToBounds(all, { ...mapPad(), duration: 1 });
  const showFocus = () => { flyPoint([places[focus].lat, places[focus].lng]); brutalMarkers[focus].openPopup(); };
  const fitStart = () => { if (focus !== null) map.fitBounds(L.latLngBounds([[places[focus].lat, places[focus].lng], [places[focus].lat, places[focus].lng]]), { ...mapPad(), maxZoom: 16 }); else map.fitBounds(all, mapPad()); };
  fitStart();

  if ("ResizeObserver" in window) new ResizeObserver(() => map.invalidateSize()).observe(mapBox);
  window.addEventListener("load", () => { map.invalidateSize(); fitStart(); });

  // 5. list of places flies the map to the marker
  const listButtons = document.querySelectorAll("#mapList button");
  listButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.place);
      flyPoint([places[i].lat, places[i].lng], 16, 1.2);
      brutalMarkers[i].openPopup();
      listButtons.forEach(b => b.classList.toggle("on", b === btn));
    });
  });

  // 6. recommended route (dashed line in walking order)
  let route = null;
  function toggleRoute(btn) {
    if (route) { map.removeLayer(route); route = null; btn.classList.remove("on"); say(""); return; }
    route = L.polyline(routeOrder.map(i => [places[i].lat, places[i].lng]),
      { color: "#fff", weight: 3, dashArray: "2 8", lineCap: "square" }).addTo(map);
    btn.classList.add("on");
    say("Afternoon route: Vents → Medená → over Starý most → Sundial. About 3.5 km, 50 min walking + stops.");
    map.flyToBounds(route.getBounds(), { ...mapPad(), duration: 1 });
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
    me = L.circleMarker(e.latlng, { radius: 8, color: "#000", weight: 3, fillColor: "#fff", fillOpacity: 1 })
      .addTo(map).bindTooltip("You are here", { direction: "top" });
    const km = places.map(p => e.latlng.distanceTo([p.lat, p.lng]) / 1000);
    document.querySelectorAll("#mapList .dist").forEach((el, i) => { el.textContent = `, ${km[i].toFixed(1)} km`; });
    const nearest = km.indexOf(Math.min(...km));
    const target = focus !== null ? focus : nearest;
    say(focus !== null
      ? `You are ${km[focus].toFixed(1)} km from ${places[focus].name}`
      : `Closest to you: ${places[nearest].name} (${km[nearest].toFixed(1)} km)`);
    map.flyToBounds(L.latLngBounds([e.latlng, [places[target].lat, places[target].lng]]), { ...mapPad(), maxZoom: 16 });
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

  // ---- no vertical scrolling on desktop ----
  // A screen whose content is taller than the window gets the class "flow":
  // CSS lays its long part out in columns, and here the screen is widened to fit them.
  function fitPanels() {
    document.querySelectorAll(".panel").forEach(p => { p.classList.remove("flow"); p.style.flexBasis = ""; });
    if (!isHorizontal()) return;
    document.querySelectorAll(".panel").forEach(p => {
      if (p.scrollHeight <= p.clientHeight + 2) return;
      p.classList.add("flow");
      const extra = p.scrollWidth - p.clientWidth;
      if (extra > 2) p.style.flexBasis = (p.clientWidth + extra + 60) + "px";
    });
  }
  let fitTimer;
  const refit = () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitPanels, 120); };
  window.addEventListener("load", fitPanels);
  window.addEventListener("resize", refit);
  if (document.fonts) document.fonts.ready.then(refit);
  document.querySelectorAll(".panel img").forEach(img => { img.loading = "eager"; img.addEventListener("load", refit); });
  document.addEventListener("click", e => { if (e.target.closest(".row > button, [data-f]")) setTimeout(fitPanels, 420); });
  document.addEventListener("input", e => { if (e.target.id === "q") refit(); });
  fitPanels();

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
      // #places has no box of its own on desktop (display: contents) - use its first panel
      const panel = el.closest(".panel") || el.querySelector(".panel") || el;
      track.scrollTo({ left: panel.offsetLeft, behavior: "smooth" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  });
  // arriving from another page with index.html#map
  window.addEventListener("load", () => {
    const el = location.hash && document.querySelector(location.hash);
    if (el && isHorizontal()) track.scrollLeft = (el.closest(".panel") || el.querySelector(".panel") || el).offsetLeft;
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
// Survey: "an audio guide - stop at the place and hear a short story" (R2, R4, R8, R9)
// Recorded voice: ElevenLabs (voice "Solomon - Calm Narrator"), saved as mp3 files in audio/.
const AUDIO_FILES = ["audio/01-sundial.mp3", "audio/02-medena.mp3", "audio/03-vents.mp3"];
let guideAudio = null, guideBtn = null;                   // only one recording plays at a time
function resetGuideBtn() {
  if (!guideBtn) return;
  guideBtn.classList.remove("on");
  guideBtn.textContent = guideBtn.dataset.label || "▶ Listen.";
  guideBtn = null;
}
function playGuide(i, btn) {
  const same = guideBtn === btn && guideAudio && !guideAudio.paused;
  if (guideAudio) { guideAudio.pause(); guideAudio.currentTime = 0; }
  resetGuideBtn();
  if (same) return;                                        // second click = stop
  guideAudio = new Audio(AUDIO_FILES[i]);
  btn.dataset.label = btn.dataset.label || btn.textContent;
  btn.textContent = "■ Stop.";
  btn.classList.add("on");
  guideBtn = btn;
  guideAudio.addEventListener("ended", resetGuideBtn);
  guideAudio.play().catch(() => speakFallback(i, btn));   // no mp3 yet? the browser reads the text instead
}
// fallback: the browser's own voice reads the station text (js/extras.js part A)
function speakFallback(i, btn) {
  if (!("speechSynthesis" in window) || typeof stationText === "undefined") { resetGuideBtn(); return; }
  const u = new SpeechSynthesisUtterance(stationText[i]);
  u.lang = "en-GB"; u.rate = 0.95;
  u.onend = resetGuideBtn;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  guideAudio = { pause: () => speechSynthesis.cancel(), get paused() { return !speechSynthesis.speaking; }, set currentTime(v) {} };
}

const audioBtn = document.querySelector("[data-audio]");
if (audioBtn) {
  const here = Number(audioBtn.dataset.audio || 0);
  const status = document.querySelector(".audio-status");
  const probe = new Audio(AUDIO_FILES[here]);
  probe.preload = "metadata";
  probe.addEventListener("loadedmetadata", () => {
    const m = Math.floor(probe.duration / 60), sec = String(Math.round(probe.duration % 60)).padStart(2, "0");
    if (status) status.textContent = `${m}:${sec} min, narrated audio guide`;
  });
  audioBtn.addEventListener("click", () => playGuide(here, audioBtn));
  window.addEventListener("pagehide", () => { if (guideAudio) guideAudio.pause(); });
}

/* ---------- 10. SHARE WITH FRIENDS ---------- */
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
