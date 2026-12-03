/* Prajwal & Tanvi · Wedding Invitation · interactions */
(function () {
  "use strict";
  const W = window.WEDDING || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.innerWidth < 640;

  /* ───────── Language toggle ───────── */
  function setLang(lang) {
    document.body.classList.remove("lang-both", "lang-en", "lang-mr");
    document.body.classList.add("lang-" + lang);
    document.documentElement.lang = lang === "en" ? "en" : "mr";
    $$(".lang-toggle button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    try { localStorage.setItem("pt-lang", lang); } catch (e) {}
  }
  $$(".lang-toggle button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  setLang("both"); // both languages are always shown

  /* ───────── Mandala (gold, generated) ───────── */
  function mandalaSVG() {
    let s = '<svg viewBox="-50 -50 100 100" aria-hidden="true"><g fill="none" stroke="url(#goldGrad)">';
    s += '<circle r="47" stroke-width=".8"/><circle r="41" stroke-width=".5" stroke-dasharray="1.5 2.5"/><circle r="20" stroke-width=".8"/>';
    for (let i = 0; i < 16; i++) s += `<path transform="rotate(${i * 22.5})" d="M0-21C5-27 5-35 0-40C-5-35-5-27 0-21Z" stroke-width=".9"/>`;
    for (let i = 0; i < 16; i++) s += `<path transform="rotate(${i * 22.5 + 11.25})" d="M0-22C3-26 3-30 0-33C-3-30-3-26 0-22Z" stroke-width=".6"/>`;
    s += '</g><g fill="url(#goldGrad)">';
    for (let i = 0; i < 32; i++) s += `<circle transform="rotate(${i * 11.25})" cy="-44" r="1.1"/>`;
    s += "</g></svg>";
    return s;
  }
  $$(".mandala").forEach(m => (m.innerHTML = mandalaSVG()));

  /* ───────── Marigold toran (garland) ───────── */
  function buildToran(host = $("#toran"), bells = false) {
    if (!host) return;
    const w = host.clientWidth || window.innerWidth;
    const h = 130, top = 4;
    const swags = Math.max(3, Math.round(w / 240));
    const seg = w / swags;
    const sag = Math.min(54, seg * 0.28);
    const NS = "http://www.w3.org/2000/svg";
    const orange = ["#f29a12", "#f7b733", "#e8820c", "#f9c74f"];
    let out = `<svg xmlns="${NS}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMin meet">`;
    out += `<path d="M0 ${top}H${w}" stroke="#8a6a22" stroke-width="2" opacity=".5"/>`;
    const flower = (x, y, r, k) => {
      const c = orange[k % orange.length];
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>` +
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 0.62}" fill="none" stroke="#c0640a" stroke-width="1" stroke-dasharray="2 1.6" opacity=".7"/>` +
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 0.22}" fill="#a3500a"/>`;
    };
    const leaf = (x, y, rot) =>
      `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 0C6 6 6 18 0 26C-6 18-6 6 0 0Z" fill="#4f7d3a"/>` +
      `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 2V24" stroke="#2f5222" stroke-width=".8"/>`;
    // swags
    for (let i = 0; i < swags; i++) {
      const x0 = i * seg, x1 = (i + 1) * seg, cx = (x0 + x1) / 2, cy = top + sag * 2;
      const len = seg * 1.15, n = Math.floor(len / 12);
      for (let j = 0; j <= n; j++) {
        const t = j / n;
        const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * cy + t * t * top;
        out += flower(x, y + 4, 6.5, j + i);
      }
    }
    // hanging drops + mango leaves at each joint
    for (let i = 0; i <= swags; i++) {
      const x = i * seg;
      out += leaf(x - 6, top, 28) + leaf(x + 6, top, -28);
      out += `<g class="drop" style="animation-delay:${(i % 3) * -1.2}s">`;
      out += `<path d="M${x} ${top}V${top + 78}" stroke="#8a6a22" stroke-width="1"/>`;
      for (let k = 0; k < 5; k++) out += flower(x, top + 14 + k * 13, 6, k + i);
      if (bells) {
        out += `<path d="M${x - 9} ${top + 100}C${x - 9} ${top + 86} ${x - 6} ${top + 80} ${x} ${top + 80}C${x + 6} ${top + 80} ${x + 9} ${top + 86} ${x + 9} ${top + 100}Z" fill="url(#goldGrad)"/>`;
        out += `<rect x="${x - 11}" y="${top + 99}" width="22" height="3" rx="1.5" fill="#8a6a22"/><circle cx="${x}" cy="${top + 105}" r="3" fill="#c9a14a"/>`;
      } else {
        out += `<path d="M${x - 5} ${top + 82}L${x} ${top + 100}L${x + 5} ${top + 82}Z" fill="#b3243b"/>`;
      }
      out += `<circle cx="${x}" cy="${top + 80}" r="4" fill="#c9a14a"/>`;
      out += "</g>";
    }
    out += "</svg>";
    host.innerHTML = out;
  }
  const sp = $("#sparkles");
  if (sp && !reduceMotion) for (let i = 0; i < (isSmall ? 18 : 36); i++) {
    const d = document.createElement("i");
    d.style.cssText = `left:${Math.random() * 100}%;top:${10 + Math.random() * 80}%;animation-delay:${(Math.random() * 3.5).toFixed(2)}s;animation-duration:${(2.5 + Math.random() * 3).toFixed(2)}s`;
    sp.appendChild(d);
  }
  buildToran();
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => buildToran(), 200); });

  /* ───────── Falling petals ───────── */
  const canvas = $("#petals");
  const ctx = canvas.getContext("2d");
  const colors = ["#e88a96", "#d45d6c", "#f4b6bd", "#f29a12", "#f7c04a", "#b3243b", "#f9d4d8"];
  let petals = [], cw = 0, ch = 0, dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2), running = true;
  function resize() {
    cw = window.innerWidth; ch = window.innerHeight;
    canvas.width = cw * dpr; canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); window.addEventListener("resize", resize);
  function makePetal(burst, x, y) {
    const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 6;
    return {
      x: burst ? x : Math.random() * cw,
      y: burst ? y : -20 - Math.random() * ch,
      vx: burst ? Math.cos(a) * sp : (Math.random() - 0.5) * 0.4,
      vy: burst ? Math.sin(a) * sp - 4 : 0.6 + Math.random() * 0.9,
      r: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.06,
      sway: Math.random() * Math.PI * 2,
      c: colors[(Math.random() * colors.length) | 0],
      burst: !!burst,
      flip: Math.random() * Math.PI * 2
    };
  }
  const ambientCount = reduceMotion ? 0 : isSmall ? 10 : 22;
  function startAmbient() { for (let i = 0; i < ambientCount; i++) petals.push(makePetal(false)); }
  startAmbient();
  function burst(x, y, n) {
    if (reduceMotion) n = Math.min(n, 12);
    for (let i = 0; i < n; i++) petals.push(makePetal(true, x, y));
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.7 + 0.3);
    ctx.beginPath();
    ctx.moveTo(0, -p.r);
    ctx.quadraticCurveTo(p.r * 0.95, -p.r * 0.15, 0, p.r);
    ctx.quadraticCurveTo(-p.r * 0.95, -p.r * 0.15, 0, -p.r);
    ctx.fillStyle = p.c; ctx.globalAlpha = 0.9; ctx.fill();
    ctx.globalAlpha = 0.35; ctx.strokeStyle = "#fff"; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(0, -p.r * 0.7); ctx.lineTo(0, p.r * 0.7); ctx.stroke();
    ctx.restore();
  }
  function loop() {
    ctx.clearRect(0, 0, cw, ch);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      if (p.burst) { p.vy += 0.12; p.vx *= 0.985; p.vy *= 0.985; if (p.vy > 2.2) p.vy = 2.2; }
      p.sway += 0.02; p.flip += 0.04;
      p.x += p.vx + Math.sin(p.sway) * 0.6;
      p.y += p.vy; p.rot += p.vr;
      if (p.y > ch + 30) {
        if (p.burst) { petals.splice(i, 1); continue; }
        p.y = -20; p.x = Math.random() * cw;
      }
      drawPetal(p);
    }
    if (petals.length) requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, cw, ch); }
  }
  requestAnimationFrame(loop);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !running && petals.length) { running = true; requestAnimationFrame(loop); }
  });

  // Tap names to shower blessings (akshata)
  const names = $("#names");
  if (names) names.addEventListener("click", e => burst(e.clientX, e.clientY, 46));

  /* ───────── Intro doors ───────── */
  const intro = $("#intro");
  let opened = false;
  function openInvite(e) {
    if (opened) return; opened = true;
    const g = $("#ganpati").getBoundingClientRect();
    const cx = g.left + g.width / 2, cy = g.top + g.height / 2;
    intro.style.setProperty("--cx", cx + "px"); intro.style.setProperty("--cy", cy + "px");
    if (!(window.CSS && CSS.registerProperty)) intro.classList.add("no-iris"); // older browsers: simple fade
    intro.classList.add("open");
    const r = $("#openBtn").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, isSmall ? 60 : 90);
    setTimeout(() => burst(cx, cy, isSmall ? 40 : 70), 500);
    music.play();
    setTimeout(() => {
      document.body.classList.remove("is-locked");
      $("#topbar").classList.add("show");
      $("#musicBtn").classList.add("show");
      observeReveals();
    }, 900);
    setTimeout(() => intro.classList.add("gone"), 2400);
  }
  intro.addEventListener("click", openInvite);
  intro.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openInvite(); });

  /* ───────── Topbar ───────── */
  const topbar = $("#topbar");
  window.addEventListener("scroll", () => topbar.classList.toggle("solid", window.scrollY > 40), { passive: true });

  /* ───────── Reveal on scroll ───────── */
  function observeReveals() {
    const els = $$(".reveal, .eng-badge, .pic, .polaroid");
    const show = el => {
      el.classList.add("in", "in-view");
      setTimeout(() => el.classList.add("settled"), 2600); // later hovers react without the entrance delay
    };
    if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => io.observe(el));
  }

  /* ───────── Photo effects: shine sweep + mouse tilt ───────── */
  $$(".photo").forEach(p => p.insertAdjacentHTML("beforeend", '<i class="shine" aria-hidden="true"></i>'));
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    $$(".person .arch").forEach(el => {
      el.setAttribute("data-tilt", "");
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  /* ───────── Countdown + days since engagement ───────── */
  const target = new Date(W.weddingTime || "2026-12-27T18:48:00+05:30").getTime();
  const cdEls = {};
  $$("#cd b").forEach(b => (cdEls[b.dataset.k] = b));
  const pad = n => String(n).padStart(2, "0");
  function setVal(el, v) { if (el.textContent !== v) { el.textContent = v; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); } }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    if (diff === 0) { $("#cd").hidden = true; $("#cdDone").hidden = false; }
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setVal(cdEls.d, pad(d)); setVal(cdEls.h, pad(h)); setVal(cdEls.m, pad(m)); setVal(cdEls.s, pad(s));
  }
  tick(); setInterval(tick, 1000);

  const engaged = new Date(W.engagementDate || "2025-12-06T00:00:00+05:30").getTime();
  const sinceEl = $("#sinceDays");
  const sinceDays = Math.max(0, Math.floor((Date.now() - engaged) / 864e5));
  // count-up animation when visible
  if (sinceEl) {
    sinceEl.textContent = sinceDays;
    const run = () => {
      const t0 = performance.now(), dur = 1800;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        sinceEl.textContent = Math.round(sinceDays * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.5 });
      io.observe(sinceEl);
    } else sinceEl.textContent = sinceDays;
  }

  /* ───────── Calendar links ───────── */
  const utc = iso => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const venueLoc = `${W.venueName || ""}, ${W.venueAddress || ""}`;
  const EVENTS = {
    wedding: { title: "Prajwal & Tanvi · Wedding Ceremony (शुभविवाह)", start: W.weddingTime, end: W.receptionTime },
    reception: { title: "Prajwal & Tanvi · Reception & Dinner (स्नेहभोजन)", start: W.receptionTime, end: W.receptionEnd }
  };
  function ics(ev) {
    const esc = s => s.replace(/([,;\\])/g, "\\$1");
    return [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Prajwal Tanvi Wedding//EN", "BEGIN:VEVENT",
      "UID:" + utc(ev.start) + "-pt-wedding@invite", "DTSTAMP:" + utc(new Date().toISOString()),
      "DTSTART:" + utc(ev.start), "DTEND:" + utc(ev.end),
      "SUMMARY:" + esc(ev.title), "LOCATION:" + esc(venueLoc),
      "DESCRIPTION:" + esc("With love, the Chand & Borkar families. सप्रेम निमंत्रण"),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
  }
  $$(".cal-links").forEach(box => {
    const ev = EVENTS[box.dataset.event]; if (!ev) return;
    const g = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(ev.title) +
      "&dates=" + utc(ev.start) + "/" + utc(ev.end) +
      "&location=" + encodeURIComponent(venueLoc) +
      "&details=" + encodeURIComponent("With love, the Chand & Borkar families. सप्रेम निमंत्रण");
    const icsUrl = URL.createObjectURL(new Blob([ics(ev)], { type: "text/calendar" }));
    box.innerHTML =
      `<a class="btn small" href="${g}" target="_blank" rel="noopener"><span class="en">Google Calendar</span><span class="mr">कॅलेंडरमध्ये जोडा</span></a>` +
      `<a class="btn small" href="${icsUrl}" download="${box.dataset.event}.ics"><span class="en">Apple / Outlook</span><span class="mr">iPhone / Outlook</span></a>`;
  });

  /* ───────── Map ───────── */
  const q = encodeURIComponent(W.mapQuery || "Jijau Garden Mangal Karyalay Kunjirwadi Pune");
  $("#mapBtn").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("#mapFrame").src = "https://www.google.com/maps?q=" + q + "&output=embed";

  /* ───────── Parents, notes, contacts from config ───────── */
  const bi = o => (o.en ? `<span class="en">${o.en}</span>` : "") + (o.mr ? ` <span class="mr">${o.mr}</span>` : "");
  if (W.parents && W.parents.length) $("#parents").innerHTML = W.parents.map(p => `<p>${bi(p)}</p>`).join("");
  if (W.groomNote) $("#groomNote").innerHTML = bi(W.groomNote);
  if (W.brideNote) $("#brideNote").innerHTML = bi(W.brideNote);
  if (W.contacts && W.contacts.length) {
    $("#contacts").innerHTML = W.contacts.map(c =>
      `<a class="btn" href="tel:${c.phone.replace(/[^+\d]/g, "")}">☎ ${bi(c)} · ${c.phone}</a>`).join("");
  }

  /* ───────── RSVP via WhatsApp ───────── */
  let guests = 1;
  const gOut = $("#guestCount");
  $$(".stepper button").forEach(b => b.addEventListener("click", () => {
    guests = Math.min(20, Math.max(1, guests + Number(b.dataset.step)));
    gOut.textContent = guests;
  }));
  const form = $("#rsvpForm");
  const F = form.elements;
  form.addEventListener("change", () => {
    $(".guests-field").style.display = F.attend.value === "no" ? "none" : "";
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = F.namedItem("name").value.trim();
    const note = $("#formNote");
    if (!name) { note.textContent = "Please enter your name · कृपया आपले नाव लिहा"; F.namedItem("name").focus(); return; }
    const yes = F.attend.value === "yes";
    let text = `🌸 RSVP · Prajwal & Tanvi · शुभविवाह (27 Dec 2026)\n\n` +
      `Name / नाव: ${name}\n` +
      `Attending / उपस्थिती: ${yes ? "Yes, joyfully! · नक्की येणार" : "Sorry, can't make it · येऊ शकणार नाही"}\n`;
    if (yes) text += `Guests / पाहुणे: ${guests}\n`;
    const msg = F.msg.value.trim();
    if (msg) text += `\nBlessings / शुभेच्छा: ${msg}\n`;
    const num = (W.rsvpWhatsApp || "").replace(/\D/g, "");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    note.textContent = "Thank you! · धन्यवाद! 🙏";
    const r = e.submitter ? e.submitter.getBoundingClientRect() : form.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 50);
  });

  /* ───────── Photo lightbox (engagement + pre-wedding), arrows, keys, swipe ───────── */
  const lb = $("#lightbox"), lbImg = $("img", lb), lbCount = $(".lb-count", lb);
  let lbList = [], lbIdx = 0;
  function lbShow(i) {
    lbIdx = (i + lbList.length) % lbList.length;
    lbImg.classList.toggle("swap", false); void lbImg.offsetWidth; lbImg.classList.add("swap");
    lbImg.src = lbList[lbIdx];
    lbCount.textContent = lbList.length > 1 ? `${lbIdx + 1} / ${lbList.length}` : "";
    $(".lb-prev", lb).hidden = $(".lb-next", lb).hidden = lbList.length < 2;
  }
  function lbClose() { lb.hidden = true; lbImg.src = ""; }
  $$(".g, .polaroid, .slide").forEach(f => f.addEventListener("click", () => {
    const group = f.parentElement;
    const imgs = $$("img", group).filter(i => i.complete && i.naturalWidth);
    const mine = $("img", f);
    if (!mine || !imgs.includes(mine)) return; // placeholder: nothing to open
    lbList = imgs.map(i => i.src); lb.hidden = false; lbShow(imgs.indexOf(mine));
  }));
  $(".lb-close", lb).addEventListener("click", lbClose);
  $(".lb-prev", lb).addEventListener("click", e => { e.stopPropagation(); lbShow(lbIdx - 1); });
  $(".lb-next", lb).addEventListener("click", e => { e.stopPropagation(); lbShow(lbIdx + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
    if (e.key === "ArrowRight") lbShow(lbIdx + 1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
  });

  /* ───────── Hero arch slider (crossfade + slow zoom) ───────── */
  (function heroSlider() {
    const box = $(".hero-slides"), dots = $("#heroDots");
    if (!box || !dots) return;
    let imgs = [], i = 0, timer = null;
    function refresh() {
      imgs = $$("img", box);
      dots.innerHTML = imgs.length > 1 ? imgs.map((_, k) => `<button aria-label="Photo ${k + 1}"></button>`).join("") : "";
      $$("button", dots).forEach((b, k) => b.addEventListener("click", () => { go(k); restart(); }));
      go(Math.min(i, imgs.length - 1));
    }
    function go(k) {
      if (!imgs.length) return;
      i = (k + imgs.length) % imgs.length;
      imgs.forEach((im, n) => im.classList.toggle("on", n === i));
      $$("button", dots).forEach((b, n) => b.classList.toggle("on", n === i));
    }
    function restart() { clearInterval(timer); if (!reduceMotion && imgs.length > 1) timer = setInterval(() => go(i + 1), 5200); }
    $$("img", box).forEach(im => im.addEventListener("error", () => setTimeout(refresh, 0)));
    refresh(); restart();
  })();

  /* ───────── Engagement carousel (swipe, arrows, dots, autoplay) ───────── */
  (function carousel() {
    const root = $("#carousel"); if (!root) return;
    const track = $(".track", root), dotsBox = $(".car-dots", root);
    const slides = $$(".slide", track);
    let active = -1, auto = null, userTouched = false;
    dotsBox.innerHTML = slides.map((_, k) => `<button aria-label="Photo ${k + 1}"></button>`).join("");
    const dots = $$("button", dotsBox);
    function center(k) {
      const sl = slides[k]; if (!sl) return;
      track.scrollTo({ left: sl.offsetLeft + sl.offsetWidth / 2 - track.clientWidth / 2, behavior: "smooth" });
    }
    function setActive(k) {
      if (k === active) return; active = k;
      slides.forEach((s, n) => s.classList.toggle("active", n === k));
      dots.forEach((d, n) => d.classList.toggle("on", n === k));
    }
    function detect() {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bd = Infinity;
      slides.forEach((s, n) => { const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = n; } });
      setActive(best);
    }
    let raf = 0;
    track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(detect); }, { passive: true });
    const go = k => center((k + slides.length) % slides.length);
    $(".prev", root).addEventListener("click", () => { userTouched = true; go(active - 1); });
    $(".next", root).addEventListener("click", () => { userTouched = true; go(active + 1); });
    dots.forEach((d, n) => d.addEventListener("click", () => { userTouched = true; go(n); }));
    slides.forEach((s, n) => s.addEventListener("click", e => {
      if (n !== active) { e.stopImmediatePropagation(); userTouched = true; go(n); }
    }, true));
    ["pointerdown", "touchstart", "wheel"].forEach(ev => track.addEventListener(ev, () => (userTouched = true), { passive: true }));
    // autoplay only while visible and until the guest interacts
    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver(es => {
        clearInterval(auto);
        if (es[0].isIntersecting) auto = setInterval(() => { if (!userTouched && lb.hidden) go(active + 1); }, 3800);
      }, { threshold: 0.4 }).observe(root);
    }
    window.addEventListener("resize", () => center(active));
    requestAnimationFrame(() => { track.style.scrollBehavior = "auto"; center(0); track.style.scrollBehavior = ""; detect(); });
  })();

  /* ───────── Music: your mp3, or a soft built-in shehnai tune ───────── */
  const btn = $("#musicBtn");
  const music = (function () {
    let audio = null, useSynth = false, ac = null, master = null, timer = null, playing = false;

    // --- synth (Raag Yaman flavoured phrase over a tanpura drone) ---
    const SA = 293.66; // D4
    const R = { "N.": 15 / 16, "D.": 5 / 6, S: 1, R: 9 / 8, G: 5 / 4, M: 45 / 32, P: 3 / 2, D: 5 / 3, N: 15 / 8, "S'": 2 };
    const PHRASE = [
      ["N.", 1], ["R", 1], ["G", 2], ["R", 1], ["S", 3], [null, 1],
      ["N.", 1], ["D.", 1], ["N.", 1], ["R", 1], ["S", 3], [null, 1],
      ["G", 1], ["M", 1], ["P", 3], ["M", 1], ["G", 1], ["R", 1], ["S", 3], [null, 2],
      ["P", 1], ["M", 1], ["D", 2], ["P", 2], ["M", 1], ["G", 1], ["R", 2], ["S", 4], [null, 3]
    ];
    const BEAT = 0.46;
    let lead, leadGain, nextNote = 0, idx = 0, nextPluck = 0, pluckIdx = 0;

    function initSynth() {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
      const verb = ac.createDelay(); verb.delayTime.value = 0.23;
      const fb = ac.createGain(); fb.gain.value = 0.28;
      verb.connect(fb); fb.connect(verb); verb.connect(master);

      lead = ac.createOscillator(); lead.type = "sawtooth"; lead.frequency.value = SA;
      const vib = ac.createOscillator(); vib.frequency.value = 5.2;
      const vibG = ac.createGain(); vibG.gain.value = 3.2; vib.connect(vibG); vibG.connect(lead.frequency);
      const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1300; bp.Q.value = 0.9;
      const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
      leadGain = ac.createGain(); leadGain.gain.value = 0;
      lead.connect(bp); bp.connect(lp); lp.connect(leadGain); leadGain.connect(master); leadGain.connect(verb);
      lead.start(); vib.start();
      nextNote = nextPluck = ac.currentTime + 0.2;
    }
    function pluck(f, t) {
      const o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = f;
      const lp = ac.createBiquadFilter(); lp.type = "lowpass";
      lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(300, t + 2.4);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3);
      o.connect(lp); lp.connect(g); g.connect(master); o.start(t); o.stop(t + 3.1);
    }
    function schedule() {
      const ahead = ac.currentTime + 0.6;
      const TAN = [SA * 0.75, SA, SA, SA / 2]; // Pa Sa Sa Sa(low)
      while (nextPluck < ahead) { pluck(TAN[pluckIdx % 4], nextPluck); pluckIdx++; nextPluck += 0.9; }
      while (nextNote < ahead) {
        const [n, beats] = PHRASE[idx % PHRASE.length];
        const dur = beats * BEAT, t = nextNote;
        if (n) {
          lead.frequency.setTargetAtTime(SA * R[n], t, 0.025); // little meend/glide
          leadGain.gain.setTargetAtTime(0.075, t, 0.03);
          leadGain.gain.setTargetAtTime(0.045, t + Math.min(0.25, dur * 0.5), 0.15);
          if (!PHRASE[(idx + 1) % PHRASE.length][0]) leadGain.gain.setTargetAtTime(0, t + dur - 0.12, 0.06);
        } else leadGain.gain.setTargetAtTime(0, t, 0.05);
        nextNote += dur; idx++;
      }
    }
    function synthPlay() {
      if (!ac) initSynth();
      ac.resume();
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0.55, ac.currentTime, 0.6);
      if (nextNote < ac.currentTime) nextNote = nextPluck = ac.currentTime + 0.1;
      timer = setInterval(schedule, 120); schedule();
    }
    function synthPause() {
      if (!ac) return;
      master.gain.setTargetAtTime(0, ac.currentTime, 0.2);
      clearInterval(timer);
      setTimeout(() => { if (!playing) ac.suspend(); }, 700);
    }

    function nowPlaying() {
      const np = $("#nowPlaying"); if (!np || !W.musicTitle) return;
      np.textContent = "♪ " + W.musicTitle; np.classList.add("show");
      setTimeout(() => np.classList.toggle("show", false), 4500);
    }
    function setUI(p) { playing = p; btn.classList.toggle("playing", p); btn.setAttribute("aria-pressed", p); }
    function play() {
      if (useSynth) { synthPlay(); setUI(true); return; }
      let first = false;
      if (!audio) {
        first = true;
        audio = new Audio(W.musicFile || "music/aaj-sajeya.mp3"); audio.loop = true; audio.volume = 0.7;
        if (W.musicStartAt) audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = W.musicStartAt; } catch (e) {} }, { once: true });
      }
      const pr = audio.play();
      setUI(true);
      if (pr && pr.then) pr.then(() => { if (first) nowPlaying(); }).catch(() => { useSynth = true; synthPlay(); });
    }
    function pause() {
      if (useSynth) synthPause(); else if (audio) audio.pause();
      setUI(false);
    }
    return { play, pause, toggle: () => (playing ? pause() : play()) };
  })();
  btn.addEventListener("click", () => music.toggle());
})();
