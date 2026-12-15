/* =========================================================
   BRUTALBA - MAP PLUS
   1. archive works on the map as small grey points
   2. show / hide layers, names on hover
   3. plan your own walk: add places, change the order,
      distance + walking time, open the walk in Google Maps
   Uses brutalMap, brutalMarkers, places and buildings from main.js.
   ========================================================= */
(() => {
  const map = window.brutalMap || (typeof brutalMap !== "undefined" ? brutalMap : null);
  const mapBox = document.getElementById("mapBox");
  if (!map || !mapBox || !window.L) return;
  const card = mapBox.parentElement.querySelector(".map-txt");
  const pad2 = n => String(n).padStart(2, "0");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- all points: "p0".."p2" = hidden places, "a0".."a8" = archive ---------- */
  const archive = (typeof buildings !== "undefined" ? buildings : []).filter(b => b.lat);
  const items = {};
  places.forEach((p, i) => { items["p" + i] = { key: "p" + i, name: p.name.replace(/\.$/, ""), lat: p.lat, lng: p.lng, kind: "main", no: pad2(i + 1) }; });
  archive.forEach((b, i) => { items["a" + i] = { key: "a" + i, name: b.name, lat: b.lat, lng: b.lng, kind: "archive" }; });

  /* ---------- 1. archive layer: small, quiet points ---------- */
  const archiveLayer = L.layerGroup().addTo(map);
  const archiveMarkers = {};
  archive.forEach((b, i) => {
    const m = L.circleMarker([b.lat, b.lng], {
      radius: 6, weight: 2, color: "#9a9a9a", fillColor: "#2a2a2a", fillOpacity: 1, className: "arch-dot"
    });
    m.bindTooltip(b.name, { direction: "top", offset: [0, -6], className: "map-tip" });
    const photo = b.img ? `<img src="${b.img}" alt="" loading="lazy">` : "";
    m.bindPopup(`${photo}<span class="pop-kind">Archive</span><b>${esc(b.name)}.</b><span>${esc(b.years)} - ${esc(b.arch)}</span><span class="gps">${esc(b.address || "")}</span>
      <button class="pop-add" type="button" data-add="a${i}">+ Add to my walk</button>`, { maxWidth: 230, minWidth: 210 });
    m.on("mouseover", () => m.setRadius(8));
    m.on("mouseout", () => m.setRadius(isIn("a" + i) ? 8 : 6));
    m.addTo(archiveLayer);
    archiveMarkers["a" + i] = m;
  });

  // names on hover for the 3 hidden places, and an "add" button in their popups
  brutalMarkers.forEach((m, i) => {
    m.bindTooltip(places[i].name, { direction: "top", offset: [0, -18], className: "map-tip" });
    const pop = m.getPopup();
    if (pop) pop.setContent(pop.getContent() + `<button class="pop-add" type="button" data-add="p${i}">+ Add to my walk</button>`);
  });
  const mainLayer = L.layerGroup(brutalMarkers);

  /* ---------- 2. layer switches + the walk panel in the map card ---------- */
  const tools = document.createElement("div");
  tools.className = "map-plus";
  tools.innerHTML = `
    <div class="map-layers" role="group" aria-label="Show on the map">
      <button type="button" class="chip on" data-layer="main" aria-pressed="true"><i class="dot-main"></i>Hidden places</button>
      <button type="button" class="chip on" data-layer="archive" aria-pressed="true"><i class="dot-arch"></i>Archive (${archive.length})</button>
    </div>
    <div class="trip" id="trip" aria-live="polite">
      <div class="trip-head"><h3>Plan your walk.</h3><span class="trip-sum tiny"></span></div>
      <p class="trip-hint tiny grey">Click a point on the map and press <b>+ Add to my walk</b>. Hidden places and archive works can be mixed.</p>
      <ol class="trip-list"></ol>
      <div class="trip-actions">
        <button type="button" class="map-btn" data-trip="three">The 3 hidden places</button>
        <button type="button" class="map-btn" data-trip="order">Shortest order</button>
        <button type="button" class="map-btn" data-trip="me" aria-pressed="false">Start from me</button>
        <button type="button" class="map-btn" data-trip="clear">Clear</button>
        <a class="map-btn cta" data-trip="go" href="#" target="_blank" rel="noopener">Open walk in Google Maps ↗</a>
      </div>
    </div>`;
  // layer switches go into the text card, the walk gets its own card (right side of the map on desktop)
  const tripCard = document.createElement("aside");
  tripCard.className = "trip-card";
  tripCard.setAttribute("aria-label", "Plan your walk");
  tripCard.appendChild(tools.querySelector(".trip"));
  if (card) card.appendChild(tools);
  mapBox.parentElement.appendChild(tripCard);

  tools.querySelectorAll("[data-layer]").forEach(btn => btn.addEventListener("click", () => {
    const layer = btn.dataset.layer === "main" ? mainLayer : archiveLayer;
    const on = btn.classList.toggle("on");
    btn.setAttribute("aria-pressed", on);
    if (btn.dataset.layer === "main") brutalMarkers.forEach(m => on ? m.addTo(map) : map.removeLayer(m));
    else on ? archiveLayer.addTo(map) : map.removeLayer(archiveLayer);
  }));

  // the list of the 3 places on the frontpage gets a small "+" too
  document.querySelectorAll("#mapList li").forEach((li, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "list-add"; b.dataset.add = "p" + i;
    b.setAttribute("aria-label", "Add " + places[i].name + " to my walk");
    b.textContent = "+";
    li.appendChild(b);
  });

  /* ---------- 3. the walk ---------- */
  const KEY = "brutalba-walk";
  let trip = [];
  try { trip = (JSON.parse(localStorage.getItem(KEY)) || []).filter(k => items[k]); } catch (e) { trip = []; }
  let fromMe = false, me = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(trip)); } catch (e) {} };
  function isIn(k) { return trip.includes(k); }

  const tripLayer = L.layerGroup().addTo(map);
  map.zoomControl.setPosition("bottomright");
  const list = tripCard.querySelector(".trip-list");
  const sum = tripCard.querySelector(".trip-sum");
  const go = tripCard.querySelector('[data-trip="go"]');
  const hint = tripCard.querySelector(".trip-hint");

  const stops = () => (fromMe && me ? [{ name: "You", lat: me.lat, lng: me.lng, me: true }] : []).concat(trip.map(k => items[k]));
  const km = (a, b) => L.latLng(a.lat, a.lng).distanceTo([b.lat, b.lng]) / 1000;

  function draw() {
    tripLayer.clearLayers();
    const s = stops();
    // list
    list.innerHTML = trip.map((k, i) => {
      const it = items[k];
      return `<li class="${it.kind}">
        <span class="trip-no">${i + 1}</span>
        <button type="button" class="trip-name" data-fly="${k}">${esc(it.name)}<small>${it.kind === "main" ? "Hidden place " + it.no : "Archive"}</small></button>
        <span class="trip-move">
          <button type="button" data-up="${i}" aria-label="Move up" ${i === 0 ? "disabled" : ""}>↑</button>
          <button type="button" data-down="${i}" aria-label="Move down" ${i === trip.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" data-remove="${i}" aria-label="Remove">×</button>
        </span></li>`;
    }).join("");
    hint.hidden = trip.length > 0;
    // distance and time (straight lines x 1.3 for real streets, walking 4.8 km/h)
    let d = 0;
    for (let i = 1; i < s.length; i++) d += km(s[i - 1], s[i]);
    d *= 1.3;
    const min = Math.round(d / 4.8 * 60);
    sum.textContent = trip.length ? `${trip.length} stop${trip.length > 1 ? "s" : ""}` + (s.length > 1 ? ` - ${d.toFixed(1)} km - about ${min < 60 ? min + " min" : Math.floor(min / 60) + " h " + (min % 60) + " min"} walking` : "") : "";
    // line + numbers on the map
    if (s.length > 1) L.polyline(s.map(p => [p.lat, p.lng]), { color: "#fff", weight: 3, opacity: .9, dashArray: "1 9", lineCap: "round" }).addTo(tripLayer);
    trip.forEach((k, i) => {
      const it = items[k];
      L.marker([it.lat, it.lng], {
        icon: L.divIcon({ className: "trip-badge", html: `<span>${i + 1}</span>`, iconSize: [20, 20], iconAnchor: it.kind === "main" ? [-8, 30] : [-4, 22] }),
        interactive: false, keyboard: false
      }).addTo(tripLayer);
    });
    // archive points in the walk are brighter
    Object.entries(archiveMarkers).forEach(([k, m]) => m.setStyle(isIn(k) ? { color: "#fff", fillColor: "#8a8a8a", radius: 8 } : { color: "#9a9a9a", fillColor: "#2a2a2a" }) && m.setRadius(isIn(k) ? 8 : 6));
    document.querySelectorAll("[data-add]").forEach(b => {
      const on = isIn(b.dataset.add);
      b.classList.toggle("added", on);
      if (b.classList.contains("pop-add")) b.textContent = on ? "✓ In my walk - remove" : "+ Add to my walk";
      else b.textContent = on ? "✓" : "+";
    });
    // Google Maps link
    if (!s.length) { go.classList.add("off"); go.removeAttribute("href"); return; }
    go.classList.remove("off");
    const ll = p => `${p.lat},${p.lng}`;
    let url = "https://www.google.com/maps/dir/?api=1&travelmode=walking";
    if (s.length === 1) url += "&destination=" + ll(s[0]);
    else {
      url += "&origin=" + ll(s[0]) + "&destination=" + ll(s[s.length - 1]);
      const mid = s.slice(1, -1).map(ll);
      if (mid.length) url += "&waypoints=" + encodeURIComponent(mid.join("|"));
    }
    go.href = url;
  }

  function toggle(k) {
    trip = isIn(k) ? trip.filter(x => x !== k) : trip.concat(k);
    save(); draw();
  }

  // nearest neighbour: from the first stop (or from you) always walk to the closest next one
  function shortest() {
    if (trip.length < 3 && !(fromMe && me)) return;
    const left = trip.map(k => items[k]);
    const out = [];
    let cur = fromMe && me ? me : left.shift();
    if (!(fromMe && me)) out.push(cur);
    while (left.length) {
      left.sort((a, b) => km(cur, a) - km(cur, b));
      cur = left.shift();
      out.push(cur);
    }
    trip = out.map(it => it.key);
    save(); draw();
  }

  function fitTrip() {
    const s = stops();
    if (!s.length) return;
    const b = L.latLngBounds(s.map(p => [p.lat, p.lng]));
    map.flyToBounds(b, { ...(window.brutalMapPad ? window.brutalMapPad() : { padding: [50, 50] }), maxZoom: 16, duration: 1 });
  }

  // clicks: popups, list, walk panel
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); toggle(add.dataset.add); return; }
    const t = e.target.closest("[data-trip]");
    if (t && tripCard.contains(t)) {
      const what = t.dataset.trip;
      if (what === "go") { if (!stops().length) e.preventDefault(); return; }
      e.preventDefault();
      if (what === "three") { trip = ["p2", "p1", "p0"]; save(); draw(); fitTrip(); }
      if (what === "clear") { trip = []; save(); draw(); }
      if (what === "order") { shortest(); fitTrip(); }
      if (what === "me") {
        if (fromMe) { fromMe = false; t.classList.remove("on"); t.setAttribute("aria-pressed", "false"); draw(); return; }
        t.textContent = "Finding you…";
        map.locate({ setView: false, enableHighAccuracy: true, timeout: 10000 });
        map.once("locationfound", ev => {
          me = { lat: ev.latlng.lat, lng: ev.latlng.lng }; fromMe = true;
          t.textContent = "Start from me"; t.classList.add("on"); t.setAttribute("aria-pressed", "true");
          draw(); fitTrip();
        });
        map.once("locationerror", () => { t.textContent = "Start from me"; });
      }
      return;
    }
    const fly = e.target.closest("[data-fly]");
    if (fly) {
      const it = items[fly.dataset.fly];
      if (window.brutalFly) window.brutalFly([it.lat, it.lng]);
      const m = it.kind === "main" ? brutalMarkers[Number(it.key.slice(1))] : archiveMarkers[it.key];
      setTimeout(() => m.openPopup(), 900);
      return;
    }
    const up = e.target.closest("[data-up]"), down = e.target.closest("[data-down]"), rem = e.target.closest("[data-remove]");
    if (up || down || rem) {
      const i = Number((up || down || rem).dataset.up ?? (up || down || rem).dataset.down ?? (up || down || rem).dataset.remove);
      if (rem) trip.splice(i, 1);
      else { const j = up ? i - 1 : i + 1; [trip[i], trip[j]] = [trip[j], trip[i]]; }
      save(); draw();
    }
  });

  draw();
})();
