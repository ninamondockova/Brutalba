/* =========================================================
   BRUTALBA - PHOTO GALLERY (place pages)
   arrows, thumbnails, keyboard ← →, swipe on phones,
   full screen view in a <dialog>
   ========================================================= */
document.querySelectorAll("[data-gallery]").forEach(gal => {
  const thumbs = [...gal.querySelectorAll(".gal-thumbs button")];
  const img = gal.querySelector(".gal-main img");
  const count = gal.querySelector(".gal-count b");
  const pad2 = n => String(n).padStart(2, "0");
  let cur = 0;

  function show(i) {
    cur = (i + thumbs.length) % thumbs.length;
    const t = thumbs[cur].dataset;
    img.classList.add("swap");
    const next = new Image();
    next.onload = next.onerror = () => {
      img.src = t.src; img.alt = t.alt;
      img.classList.remove("swap");
    };
    next.src = t.src;
    count.textContent = pad2(cur + 1);
    thumbs.forEach((b, j) => { b.classList.toggle("on", j === cur); b.setAttribute("aria-current", j === cur ? "true" : "false"); });
    if (box.open) fillBox();
  }

  gal.querySelector(".gal-prev").addEventListener("click", () => show(cur - 1));
  gal.querySelector(".gal-next").addEventListener("click", () => show(cur + 1));
  thumbs.forEach((b, i) => b.addEventListener("click", () => show(i)));
  img.addEventListener("click", () => openBox());

  // keyboard: arrows work while the gallery is on screen
  let visible = false;
  if ("IntersectionObserver" in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { threshold: .4 }).observe(gal);
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (!visible && !box.open) return;
    if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
  });

  // swipe
  let x0 = null;
  const stage = gal.querySelector(".gal-stage");
  const onStart = e => { x0 = e.touches[0].clientX; };
  const onEnd = e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  };
  stage.addEventListener("touchstart", onStart, { passive: true });
  stage.addEventListener("touchend", onEnd);

  // full screen
  const box = document.createElement("dialog");
  box.className = "gal-box";
  box.setAttribute("aria-label", "Photo gallery, full screen");
  box.innerHTML = `<img alt=""><p class="gal-box-cap tiny"></p>
    <button type="button" class="gal-arrow gal-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button type="button" class="gal-arrow gal-next" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <button type="button" class="gal-close" aria-label="Close">×</button>`;
  document.body.appendChild(box);
  const bImg = box.querySelector("img"), bCap = box.querySelector(".gal-box-cap");
  function fillBox() {
    const t = thumbs[cur].dataset;
    bImg.src = t.src; bImg.alt = t.alt;
    bCap.textContent = `${pad2(cur + 1)} / ${pad2(thumbs.length)}`;
  }
  function openBox() { fillBox(); if (box.showModal) box.showModal(); else box.setAttribute("open", ""); }
  gal.querySelector(".gal-full").addEventListener("click", openBox);
  box.querySelector(".gal-prev").addEventListener("click", () => show(cur - 1));
  box.querySelector(".gal-next").addEventListener("click", () => show(cur + 1));
  box.querySelector(".gal-close").addEventListener("click", () => box.close());
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("touchstart", onStart, { passive: true });
  box.addEventListener("touchend", onEnd);

  show(0);
});
