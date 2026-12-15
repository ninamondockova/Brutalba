/* Brutalba. - js/main.js
   Shared JavaScript for all pages: navigation, scroll effects, cursor, archive and map.
   Author: Nina Mondočková, Multimedia Design, BAAA 2026 */

/* 1. ARCHIVE DATA - public artworks around the three hidden places
   (sources: umeniemesta.sk, Bratislava City Gallery). Used for the archive rows and the map dots. */
const buildings = [
  { name: "Drinking Doves", lat: 48.1335422, lng: 17.1116180, img: "https://umeniemesta.sk/storage/media/1514/YFDUXGlJY03EF00qHUo9anU4ttYqv_lUpOBEK3K-nTc.jpeg",
    years: "1981 - 1982", arch: "Ambróz Balážik, Alfonz Torma",
    material: "Hydronalium, concrete, white concrete, travertine",
    size: "Basin 14.9 m wide, sculpture 3 m high",
    address: "Sad Janka Kráľa, south-east corner, Krasovského ulica, Petržalka",
    state: "Preserved, but the fountain no longer runs. Sprayed with graffiti.",
    text: "Three stylised doves drink from a chalice in the middle of a round basin. The water once shot up to 5 m and ran down a white concrete relief on the bottom of the pool. Made during the 1977 - 1983 renovation of the oldest public park in Central Europe.",
    url: "https://umeniemesta.sk/en/artworks/recG2OMbPn9XsoxRk" },
  { name: "Columbarium", lat: 48.2117610, lng: 17.0431900, img: "https://umeniemesta.sk/storage/media/1531/aiCHb5UbNmHI-1V2vjfjMPcLZW0Z4L6duKik8OBxbOo.jpeg",
    years: "1967", arch: "Ferdinand Milučký",
    material: "Concrete, cast and masonry",
    size: "Not documented",
    address: "Hodonínska 44, meadow below the Urn Grove at the Crematorium",
    state: "Intact, needs an expert assessment. National cultural monument.",
    text: "A long concrete wave where landscape, architecture and sculpture meet. It was planned for the urns of state officials and for memorial ceremonies, but it was never used that way. Milučký shaped it after the terrain and the forest instead of the other way round.",
    url: "https://umeniemesta.sk/diela/recIBaXYBXXvrSM7w" },
  { name: "Clock with Chimes", lat: 48.1448580, lng: 17.1143200, img: "https://umeniemesta.sk/storage/media/1280/QXCnTOP3RKmwn32y9w05sIbvq51cmHatP0_ttLEr-_g.jpeg",
    years: "1968 - 1969", arch: "Jaroslav Kočiš, Ivan Matušík",
    material: "Spiš travertine, copper sheet",
    size: "12 bells in 3 rows of 4",
    address: "Former Prior department store (today Tesco), Dunajská 3, Old Town",
    state: "Preserved, good condition. The copper hands were painted later.",
    text: "Twelve bells hang above a clock face made of a circle inside a square, set in polished and rough travertine. The chimes were finished in January 1969 and bring sound into the strict modernist facade of Prior. Right next to our third hidden place, the Vents.",
    url: "https://umeniemesta.sk/en/artworks/recdytWR06dMAo4Wt" },
  { name: "Set of four reliefs", lat: 48.1586810, lng: 17.1056650, img: "https://umeniemesta.sk/storage/media/1471/ejcW6X6eHRo2kMKh9IGo1lWv7Y3C1lcQvHOyr8uUMgE.jpeg",
    years: "1969 - 1971", arch: "Juraj Rusňák, Ladislav Prümmer",
    material: "White concrete (artificial stone), cast",
    size: "1 × 200 × 390 cm, 3 × 200 × 200 cm",
    address: "Main Railway Station, Námestie Franza Liszta, Old Town",
    state: "Restored and cleaned, good condition.",
    text: "Four abstract reliefs placed in an irregular rhythm along a concrete wall. Their patterns look like labyrinths or insect tunnels, half strict geometry, half chance. They also lead the way towards the post office building.",
    url: "https://umeniemesta.sk/en/artworks/recLEtCKEyzKfZ0as" },
  { name: "Earth", lat: 48.1695770, lng: 17.0707940, img: "https://umeniemesta.sk/storage/media/1588/JqfCUz9aU3JAeIk0MYxBJzo3VuxNePmJ5Tv3il5sY2Q.jpeg",
    years: "1965 - 1972", arch: "Juraj Hovorka, Jaroslav Kočiš",
    material: "Hydronalium, stainless steel, concrete",
    size: "Over 5 m high, the sphere weighs about 1.3 t",
    address: "Slovak Academy of Sciences, Dúbravská cesta 9, opposite the main entrance",
    state: "Preserved.",
    text: "A perforated metal sphere with relief details on a slim steel and concrete column. It came out of a competition for the 20th anniversary of the liberation of Czechoslovakia. At first it was meant to stand in a pond.",
    url: "https://umeniemesta.sk/en/artworks/recLze7qv3kQikqRb" },
  { name: "Family", lat: 48.1559400, lng: 17.1209140, img: "https://umeniemesta.sk/storage/media/1046/6Rlt8ABYblWaF6rT4VYdwVZHEBqOB6tQtPKg7dLiTx4.jpeg",
    years: "1967", arch: "Rudolf Uher",
    material: "Travertine, carved",
    size: "191 × 286 × 158 cm, on a 60 cm pedestal",
    address: "Jur Hronec dormitory, Bernolákova 1, Old Town",
    state: "Preserved, the stone is weathered and dirty.",
    text: "Three cube-like, almost abstract shapes on a travertine pedestal, next to the bust of Jur Hronec. Since the car park grew, the sculpture stands on a small island between parked cars and is hard to see. (The source also gives 1976 as the year.)",
    url: "https://umeniemesta.sk/en/artworks/recNuwyZyuY1CAEmf" },
  { name: "Fountain", lat: 48.1547240, lng: 17.0914070, img: "https://umeniemesta.sk/storage/media/1439/R90JnGVJPjR8lO8uVUdRIaPEkC25Xn1cPae4AwinNHg.jpeg",
    years: "1980", arch: "Juraj Gavula, Peter Csellágh",
    material: "Travertine, andesite, metal",
    size: "Not documented",
    address: "Park of the former House of the Socialist Youth Union, Majakovského 9",
    state: "Working. Renovated in 2021, runs every summer.",
    text: "A travertine sphere, a symbol of the Earth and the cosmos, sits on an andesite platform above a rectangular pool. The emblem of the Socialist Youth Union was taken off the sphere in the 1990s, only its frame is left.",
    url: "https://umeniemesta.sk/en/artworks/recaXYPxMmX8Mv8xW" },
  { name: "Springs", lat: 48.1488290, lng: 17.0831920, img: "https://umeniemesta.sk/storage/media/1246/gbnaHYepZl3f4gI3LCP8we4Sz-K7C3ltAhSCTbG3qqU.jpeg",
    years: "1974", arch: "Juraj Hovorka",
    material: "Black syenite, cut and polished",
    size: "2 stelae of 3 stone segments",
    address: "Garden of the Bôrik hotel, Bôrik 15",
    state: "Good condition, the water system probably does not work.",
    text: "Two polished stone stelae with a gap between them, like a riverbed or the mouth of a cave. Reliefs of intertwined streams run over the surface. Bôrik was the hotel of party officials during socialism, today it is used by the government.",
    url: "https://umeniemesta.sk/en/artworks/recpxFCRWtqM6OPoR" },
  { name: "Geometric reliefs", lat: 48.1247830, lng: 17.1303830, img: "",
    years: "Late 1970s", arch: "Author unknown",
    material: "Concrete",
    size: "4 × 255 × 120 cm",
    address: "Bulíkova 27, Petržalka",
    state: "Preserved.",
    text: "Four concrete panels with geometric patterns on the housing estate. Typical decoration of Petržalka in the late 1970s, when plain panel buildings got their own small details. Not signed.",
    url: "http://www.supissoch.sk/geometricke-reliefy/" }
];


/* 2. SMALL HELPERS - number padding, HTML escaping, device checks */
const pad2 = n => String(n).padStart(2, "0");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;


/* 3. RESPONSIVE NAVIGATION (the JavaScript feature shown in the video)
   On mobile the menu is hidden. Clicking the burger toggles the class "open"
   on the nav (CSS then shows it) and updates aria-expanded for screen readers. */
const burger = document.querySelector(".burger");
const nav = document.querySelector(".main-nav");
if (burger && nav) {
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));
}


/* 4. HEADER LOGO - fades in after the user scrolls past the big title */
const topBar = document.querySelector(".top");
const updateLogo = () => topBar && topBar.classList.toggle("scrolled", scrollY > 280);
addEventListener("scroll", updateLogo, { passive: true });
updateLogo();


/* 5. SMOOTH SCROLL for links inside the page (#places, #map, #archive) */
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const el = id.length > 1 && document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id);
}));


/* 6. SCROLL PROGRESS BAR at the bottom of the screen */
const bar = document.createElement("div");
bar.className = "hprogress";
document.body.appendChild(bar);
const updateBar = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", updateBar, { passive: true });
addEventListener("resize", updateBar);
updateBar();


/* 7. PARALLAX - photos move a bit slower than the page while scrolling */
const parallaxItems = document.querySelectorAll(".parallax, .place .strip");
if (parallaxItems.length && !reduceMotion) {
  const update = () => parallaxItems.forEach(el => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sy", `${(r.top + r.height / 2 - innerHeight / 2) / innerHeight * -40}px`);
    el.style.setProperty("--sx", "0px");
  });
  let ticking = false;
  const onMove = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  };
  addEventListener("scroll", onMove, { passive: true });
  addEventListener("resize", onMove);
  update();
}


/* 8. BALL CURSOR - follows the mouse and grows over links (mouse devices only) */
if (finePointer) {
  const ball = document.createElement("div");
  ball.className = "cursor";
  document.body.appendChild(ball);
  let mx = innerWidth / 2, my = innerHeight / 2, bx = mx, by = my;
  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; ball.classList.remove("hide"); });
  document.addEventListener("mouseleave", () => ball.classList.add("hide"));
  document.addEventListener("mouseover", e => ball.classList.toggle("big", !!e.target.closest("a, button, input, .leaflet-marker-icon")));
  (function follow() {
    bx += (mx - bx) * 0.25;
    by += (my - by) * 0.25;
    ball.style.left = bx + "px";
    ball.style.top = by + "px";
    requestAnimationFrame(follow);
  })();
}


/* 9. ARCHIVE - builds the rows from the data above, search field, filters and accordion */
const rows = document.getElementById("rows");
if (rows) {
  rows.innerHTML = buildings.map((b, i) => `
    <article class="row" data-search="${[b.name, b.arch, b.years, b.material, b.address].join(" ").toLowerCase()}">
      <button aria-expanded="false" aria-controls="more${i}">
        <span class="rn tiny grey">(${pad2(i + 1)})</span>
        <span class="rname">${b.name}.</span>
        <span class="ryear tiny grey">${b.years}</span>
        <span class="rarch spaced grey">${b.arch}</span>
        <span class="rtoggle" aria-hidden="true">+</span>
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
        <p class="spaced">${b.text} <a class="tiny src-link" href="${b.url}" target="_blank" rel="noopener">Source ↗</a></p>
      </div>
    </article>`).join("");

  rows.addEventListener("click", e => {
    const btn = e.target.closest(".row > button");
    if (btn) btn.setAttribute("aria-expanded", btn.parentElement.classList.toggle("open"));
  });

  const q = document.getElementById("q");
  const search = () => {
    const term = q.value.trim().toLowerCase();
    let shown = 0;
    rows.querySelectorAll(".row").forEach(row => {
      const ok = !term || row.dataset.search.includes(term);
      row.classList.toggle("hide", !ok);
      if (ok) shown++;
    });
    document.getElementById("cnt").textContent = pad2(shown);
    document.getElementById("nores").classList.toggle("show", shown === 0);
  };
  q.addEventListener("input", search);
  search();
  document.querySelectorAll("[data-f]").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-f]").forEach(b => b.classList.toggle("on", b === btn));
    search();
  }));
}


/* 10. MAP - Leaflet map with the three hidden places, archive dots,
    "Where am I?" (geolocation) and the trip planner */
const places = [
  { name: "The Sundial.", where: "Dolnozemská cesta, Petržalka", page: "sundial.html", lat: 48.1294870, lng: 17.1308640,
    img: "https://umeniemesta.sk/storage/media/1331/eZBzXLOk41Q4HqdoQVsYIATTMlkYjURo-rBfcRNlTzM.jpeg" },
  { name: "The Block on Medená.", where: "Medená 21 - 29, Old Town", page: "medena.html", lat: 48.1418473, lng: 17.1124993,
    img: "img/medena-street.jpg" },
  { name: "The Vents.", where: "Behind Prior, Kamenné námestie", page: "vents.html", lat: 48.1452410, lng: 17.1151858,
    img: "img/vents-card.jpg" }
];

const mapBox = document.getElementById("mapBox");
if (mapBox && window.L) {
  const focus = mapBox.dataset.focus !== undefined ? Number(mapBox.dataset.focus) : null;
  const mapMsg = document.querySelector(".map-msg");
  const say = t => { if (mapMsg) mapMsg.textContent = t; };

  const map = L.map(mapBox, { scrollWheelZoom: false });
  map.zoomControl.setPosition("bottomright");
  mapBox.title = "Click the map to zoom with the scroll wheel";
  map.on("click", () => { map.scrollWheelZoom.enable(); mapBox.classList.add("is-active"); });
  mapBox.addEventListener("mouseleave", () => { map.scrollWheelZoom.disable(); mapBox.classList.remove("is-active"); });

  const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const esri = name => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_${name}/MapServer/tile/{z}/{y}/{x}`;
  let tiles = L.tileLayer(esri("Base"), { attribution: "Tiles &copy; Esri - Esri, HERE, Garmin, " + osm, maxZoom: 16 }).addTo(map);
  L.tileLayer(esri("Reference"), { maxZoom: 16 }).addTo(map);
  let errors = 0;
  tiles.on("tileerror", () => {
    if (++errors !== 4) return;
    map.removeLayer(tiles);
    tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: osm, maxZoom: 19, className: "osm-dark" }).addTo(map);
  });
  map.setMaxZoom(16);

  const addButton = key => `<button class="pop-add" type="button" data-add="${key}">+ Add to my walk</button>`;
  const markers = places.map((p, i) => {
    const here = i === focus;
    const icon = L.divIcon({
      className: "pin" + (focus !== null && !here ? " pin-dim" : "") + (here ? " pin-here" : ""),
      html: `<span>${pad2(i + 1)}</span>`,
      iconSize: here ? [44, 44] : [34, 34],
      iconAnchor: here ? [22, 22] : [17, 17]
    });
    return L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true })
      .addTo(map)
      .bindPopup(`<img src="${p.img}" alt="" loading="lazy"><b>${p.name}</b><span>${p.where}</span>${here ? "" : `<a href="${p.page}">Open place →</a>`}` + addButton("p" + i), { maxWidth: 220, minWidth: 200 })
      .bindTooltip(p.name, { direction: "top", offset: [0, -18], className: "map-tip" });
  });

  const archiveLayer = L.layerGroup().addTo(map);
  const archiveMarkers = {};
  buildings.forEach((b, i) => {
    const m = L.circleMarker([b.lat, b.lng], { radius: 6, weight: 2, color: "#9a9a9a", fillColor: "#2a2a2a", fillOpacity: 1, className: "arch-dot" })
      .bindTooltip(b.name, { direction: "top", offset: [0, -6], className: "map-tip" })
      .bindPopup(`${b.img ? `<img src="${b.img}" alt="" loading="lazy">` : ""}<span class="pop-kind">Archive</span><b>${esc(b.name)}.</b><span>${esc(b.years)} - ${esc(b.arch)}</span><span class="gps">${esc(b.address)}</span>
      ${addButton("a" + i)}`, { maxWidth: 230, minWidth: 210 })
      .on("mouseover", () => m.setRadius(8))
      .on("mouseout", () => m.setRadius(trip.includes("a" + i) ? 8 : 6))
      .addTo(archiveLayer);
    archiveMarkers["a" + i] = m;
  });

  const card = mapBox.parentElement.querySelector(".map-txt");
  const tripCard = document.createElement("aside");
  tripCard.className = "trip-card";
  tripCard.setAttribute("aria-label", "Plan your walk");
  tripCard.innerHTML = `
    <div class="trip" id="trip" aria-live="polite">
      <div class="trip-head"><h3>Your walk.</h3><span class="trip-sum tiny"></span></div>
      <p class="trip-hint">Press <b>+</b> next to a place, or on any point on the map.</p>
      <ol class="trip-list"></ol>
      <div class="trip-actions">
        <button type="button" class="map-btn" data-trip="three">Add the 3 places</button>
        <button type="button" class="map-btn" data-trip="order">Shortest order</button>
        <button type="button" class="map-btn" data-trip="clear">Clear</button>
        <a class="map-btn cta" data-trip="go" href="#" target="_blank" rel="noopener">Google Maps ↗</a>
      </div>
    </div>`;
  const side = document.createElement("div");
  side.className = "map-side";
  card.parentElement.insertBefore(side, card);
  side.append(card, tripCard);

  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip on";
  chip.dataset.layer = "archive";
  chip.setAttribute("aria-pressed", "true");
  chip.innerHTML = '<i class="dot-arch"></i>Archive works';
  card.querySelector(".map-actions").appendChild(chip);
  chip.addEventListener("click", () => {
    const on = chip.classList.toggle("on");
    chip.setAttribute("aria-pressed", on);
    on ? archiveLayer.addTo(map) : map.removeLayer(archiveLayer);
  });

  const listButtons = document.querySelectorAll("#mapList button");
  document.querySelectorAll("#mapList li").forEach((li, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "list-add";
    b.dataset.add = "p" + i;
    b.setAttribute("aria-label", "Add " + places[i].name + " to my walk");
    b.textContent = "+";
    li.appendChild(b);
  });

  const mapPad = () => getComputedStyle(side).position === "absolute"
    ? { paddingTopLeft: [side.offsetLeft + side.offsetWidth + 50, 60], paddingBottomRight: [60, 60] }
    : { padding: [60, 60] };
  const point = p => L.latLngBounds([[p.lat, p.lng], [p.lat, p.lng]]);
  const fly = (p, duration = 1) => map.flyToBounds(point(p), { ...mapPad(), maxZoom: 16, duration });
  const fitStart = () => focus !== null
    ? map.fitBounds(point(places[focus]), { ...mapPad(), maxZoom: 16 })
    : map.fitBounds(L.latLngBounds(places.map(p => [p.lat, p.lng])), mapPad());
  fitStart();
  new ResizeObserver(() => map.invalidateSize()).observe(mapBox);
  addEventListener("load", () => { map.invalidateSize(); fitStart(); });

  listButtons.forEach(btn => btn.addEventListener("click", () => {
    const i = Number(btn.dataset.place);
    fly(places[i], 1.2);
    markers[i].openPopup();
    listButtons.forEach(b => b.classList.toggle("on", b === btn));
  }));

  let me = null;
  document.querySelectorAll('[data-map="locate"]').forEach(btn => btn.addEventListener("click", () => {
    say("Looking for you");
    map.locate({ setView: false, enableHighAccuracy: true, timeout: 10000 });
  }));
  map.on("locationfound", e => {
    if (me) map.removeLayer(me);
    me = L.circleMarker(e.latlng, { radius: 8, color: "#000", weight: 3, fillColor: "#fff", fillOpacity: 1 })
      .addTo(map).bindTooltip("You are here", { direction: "top" });
    const km = places.map(p => e.latlng.distanceTo([p.lat, p.lng]) / 1000);
    const nearest = km.indexOf(Math.min(...km));
    const target = focus !== null ? focus : nearest;
    say(focus !== null
      ? `You are ${km[focus].toFixed(1)} km from ${places[focus].name}`
      : `Closest to you: ${places[nearest].name} (${km[nearest].toFixed(1)} km)`);
    map.flyToBounds(L.latLngBounds([e.latlng, [places[target].lat, places[target].lng]]), { ...mapPad(), maxZoom: 16 });
  });
  map.on("locationerror", () => say("Location is not available - allow it in the browser (needs https or localhost)."));

  const items = {};
  places.forEach((p, i) => { items["p" + i] = { key: "p" + i, name: p.name.replace(/\.$/, ""), lat: p.lat, lng: p.lng, kind: "main", marker: markers[i] }; });
  buildings.forEach((b, i) => { items["a" + i] = { key: "a" + i, name: b.name, lat: b.lat, lng: b.lng, kind: "archive", marker: archiveMarkers["a" + i] }; });

  const KEY = "brutalba-walk";
  let trip = [];
  try { trip = (JSON.parse(localStorage.getItem(KEY)) || []).filter(k => items[k]); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(trip)); } catch (e) {} };
  const tripLayer = L.layerGroup().addTo(map);
  const list = tripCard.querySelector(".trip-list");
  const sum = tripCard.querySelector(".trip-sum");
  const go = tripCard.querySelector('[data-trip="go"]');
  const km = (a, b) => L.latLng(a.lat, a.lng).distanceTo([b.lat, b.lng]) / 1000;

  function draw() {
    const s = trip.map(k => items[k]);
    tripLayer.clearLayers();
    list.innerHTML = s.map((it, i) => `<li class="${it.kind}">
        <span class="trip-no">${i + 1}</span>
        <button type="button" class="trip-name" data-fly="${it.key}">${esc(it.name)}</button>
        <button type="button" class="trip-x" data-remove="${i}" aria-label="Remove ${esc(it.name)}">×</button></li>`).join("");
    tripCard.querySelector(".trip-hint").hidden = s.length > 0;
    tripCard.classList.toggle("empty", !s.length);

    let d = 0;
    for (let i = 1; i < s.length; i++) d += km(s[i - 1], s[i]);
    d *= 1.3;
    const min = Math.round(d / 4.8 * 60);
    sum.textContent = s.length > 1 ? `${d.toFixed(1)} km - ${min < 60 ? min + " min" : Math.floor(min / 60) + " h " + (min % 60) + " min"}` : "";

    if (s.length > 1) L.polyline(s.map(p => [p.lat, p.lng]), { color: "#fff", weight: 3, opacity: .9, dashArray: "1 9", lineCap: "round" }).addTo(tripLayer);
    s.forEach((it, i) => L.marker([it.lat, it.lng], {
      icon: L.divIcon({ className: "trip-badge", html: `<span>${i + 1}</span>`, iconSize: [20, 20], iconAnchor: it.kind === "main" ? [-8, 30] : [-4, 22] }),
      interactive: false, keyboard: false
    }).addTo(tripLayer));

    Object.entries(archiveMarkers).forEach(([k, m]) => {
      const on = trip.includes(k);
      m.setStyle(on ? { color: "#fff", fillColor: "#8a8a8a" } : { color: "#9a9a9a", fillColor: "#2a2a2a" });
      m.setRadius(on ? 8 : 6);
    });
    document.querySelectorAll("[data-add]").forEach(b => {
      const on = trip.includes(b.dataset.add);
      b.classList.toggle("added", on);
      b.textContent = b.classList.contains("pop-add") ? (on ? "✓ In your walk" : "+ Add to my walk") : (on ? "✓" : "+");
    });

    go.classList.toggle("off", !s.length);
    if (!s.length) { go.removeAttribute("href"); return; }
    const ll = p => `${p.lat},${p.lng}`;
    let url = "https://www.google.com/maps/dir/?api=1&travelmode=walking";
    if (s.length === 1) url += "&destination=" + ll(s[0]);
    else {
      url += "&origin=" + ll(s[0]) + "&destination=" + ll(s[s.length - 1]);
      if (s.length > 2) url += "&waypoints=" + encodeURIComponent(s.slice(1, -1).map(ll).join("|"));
    }
    go.href = url;
  }
  const update = () => { save(); draw(); };

  function shortestOrder() {
    if (trip.length < 3) return;
    const left = trip.map(k => items[k]);
    let cur = left.shift();
    const out = [cur];
    while (left.length) {
      left.sort((a, b) => km(cur, a) - km(cur, b));
      out.push(cur = left.shift());
    }
    trip = out.map(it => it.key);
  }
  const fitTrip = () => trip.length && map.flyToBounds(L.latLngBounds(trip.map(k => [items[k].lat, items[k].lng])), { ...mapPad(), maxZoom: 16, duration: 1 });

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      e.preventDefault();
      const k = add.dataset.add;
      trip = trip.includes(k) ? trip.filter(x => x !== k) : trip.concat(k);
      return update();
    }
    const t = e.target.closest("[data-trip]");
    if (t) {
      const what = t.dataset.trip;
      if (what === "go") { if (!trip.length) e.preventDefault(); return; }
      e.preventDefault();
      if (what === "three") { trip = ["p2", "p1", "p0"]; update(); fitTrip(); }
      if (what === "clear") { trip = []; update(); }
      if (what === "order") { shortestOrder(); update(); fitTrip(); }
      return;
    }
    const f = e.target.closest("[data-fly]");
    if (f) {
      const it = items[f.dataset.fly];
      fly(it);
      setTimeout(() => it.marker.openPopup(), 900);
      return;
    }
    const rem = e.target.closest("[data-remove]");
    if (rem) { trip.splice(Number(rem.dataset.remove), 1); update(); }
  });

  draw();
}
