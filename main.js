/* Portfolio engine — renders everything from content.js. You normally don't need to edit this file. */
(() => {
const D = window.PORTFOLIO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover)").matches;
const SVGNS = "http://www.w3.org/2000/svg";
const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const onView = (el, fn, opts = { threshold: .25 }) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opts); io.observe(el); };
const fmt = n => n.toLocaleString("en-US");
const P = D.profile, C = D.contact;

/* ---------- loader ---------- */
(() => { const nm = `${P.firstName} ${P.lastName}`; let k = 0;
  $("#loaderMark").innerHTML = nm.split(" ").map(w => `<span class="ld-word">${[...w].map(ch => `<span class="ld-ch" style="animation-delay:${(k++) * .05}s">${esc(ch)}</span>`).join("")}</span>`).join("");
  $("#ldRole").textContent = `${P.role} · ${P.team}`;
  $("#ldTL").textContent = P.initials + " / " + new Date().getFullYear();
  $("#ldYear").textContent = new Date().getFullYear();
  $("#ldBL").textContent = (P.location || "").toUpperCase(); })();
const ldSteps = ["Initializing", "Spinning up agents", "Connecting Dataverse", "Loading Dynamics 365", "Wiring Power Automate", "Composing portfolio", "Ready"];
let pct = 0; const lc = $("#loaderCount"), lf = $("#ldFill"), ls = $("#ldStatus");
const tick = setInterval(() => { pct = Math.min(100, pct + Math.ceil(Math.random() * 4)); lc.textContent = pct; lf.style.width = pct + "%";
  ls.textContent = ldSteps[Math.min(ldSteps.length - 1, Math.floor(pct / 100 * (ldSteps.length - 1)))] + (pct < 100 ? "…" : "");
  if (pct >= 100) { clearInterval(tick); setTimeout(() => { $("#loader").classList.add("done"); document.body.classList.add("loaded"); }, 550); } }, reduce ? 1 : 60);

/* ---------- nav ---------- */
$("#navLogo").innerHTML = P.logo ? `<img src="${esc(P.logo)}" alt="${esc(P.initials)} logo" />` : esc(P.initials);
const nav = $("#nav"), prog = $("#progress");
addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", scrollY > 40);
  prog.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + "%";
}, { passive: true });
$("#burger").onclick = () => $("#navLinks").classList.toggle("open");
$$("#navLinks a").forEach(a => a.onclick = () => $("#navLinks").classList.remove("open"));
const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#navLinks a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => secIO.observe(s));

/* ---------- cursor + magnetic ---------- */
if (fine && !reduce) {
  const c = $("#cursor"), r = $("#cursorRing"); let mx = 0, my = 0, rx = 0, ry = 0;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; c.style.transform = `translate(${mx - 3}px,${my - 3}px)`; });
  (function loop() { rx += (mx - rx) * .15; ry += (my - ry) * .15; r.style.transform = `translate(${rx - r.offsetWidth / 2}px,${ry - r.offsetHeight / 2}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e => r.classList.toggle("hover", !!e.target.closest("a,button,.pcard,.cert,.flow-node,.chip")));
  document.addEventListener("mousemove", e => { const m = e.target.closest(".magnetic"); $$(".magnetic").forEach(b => { if (b !== m) b.style.transform = ""; }); if (m) { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)`; } });
} else { $("#cursor").remove(); $("#cursorRing").remove(); }

/* ---------- HERO ---------- */
const letters = (t, d0) => [...t].map((ch, i) => `<span style="animation-delay:${d0 + i * .07}s">${esc(ch)}</span>`).join("");
$("#nameSolid").innerHTML = letters(P.firstName, .35);
$("#nameOutline").innerHTML = letters(P.lastName, .7);
$("#heroPhoto").src = P.photo;
$("#heroRole").textContent = P.role;
if (P.employerBadge === false) $("#msPill").remove(); else $("#msTeam").textContent = (P.team || "").replace(/^Microsoft\s*/, "");
$("#heroTagline").textContent = P.tagline;
$("#resumeBtn").href = P.resume;
// rotating typed words
(() => { const el = $("#rotator"); let w = 0, i = 0, del = false;
  const step = () => { const word = P.rotatingWords[w]; i += del ? -1 : 1; el.textContent = word.slice(0, i);
    let t = del ? 35 : 70; if (!del && i === word.length) { del = true; t = 1800; } else if (del && i === 0) { del = false; w = (w + 1) % P.rotatingWords.length; t = 300; }
    setTimeout(step, t); };
  if (reduce) el.textContent = P.rotatingWords[0]; else step(); })();
// ticker
const tk = D.stats.map(s => `<span>${esc((s.prefix || "") + fmt(s.value) + (s.suffix || ""))} ${esc(s.label.toUpperCase())}<i></i></span>`).join("");
$("#ticker").innerHTML = tk + tk + tk + tk;
// tech dock (macOS-style magnifying logo bar)
const dock = $("#techDock");
(D.heroLogos || []).forEach((t, i) => { const el = document.createElement("div"); el.className = "dock-item"; el.style.setProperty("--i", i);
  el.innerHTML = `<span class="dock-tip">${esc(t.name)}</span><span class="dock-ic">${t.image ? `<img src="${esc(t.image)}" alt="${esc(t.name)}"/>` : ""}</span>`; dock.append(el); });
const dItems = $$(".dock-item", dock);
const dockReset = () => dItems.forEach(el => { el.style.setProperty("--m", 1); el.classList.remove("hot"); });
if (fine && !reduce) {
  dock.addEventListener("mousemove", e => { let best = null, bd = 1e9;
    dItems.forEach(el => { const r = el.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); const m = 1 + .55 * Math.max(0, 1 - d / 150); el.style.setProperty("--m", m.toFixed(3)); if (d < bd) { bd = d; best = el; } });
    dItems.forEach(el => el.classList.toggle("hot", el === best)); });
  dock.addEventListener("mouseleave", dockReset);
} else dItems.forEach(el => el.addEventListener("click", () => { const on = el.classList.contains("hot"); dockReset(); if (!on) el.classList.add("hot"); }));
dockReset();
// idle spotlight: when untouched, gently highlight each logo in turn
let dockIdle = 0; dock.addEventListener("mouseenter", () => dockIdle = 1); dock.addEventListener("mouseleave", () => dockIdle = 0);
if (!reduce) { let k = 0; setInterval(() => { if (dockIdle || !dItems.length) return; dItems.forEach((el, j) => el.classList.toggle("pulse", j === k % dItems.length)); k++; }, 1400); }
// parallax
const names = $("#heroNames"), photo = $("#heroPhoto"), glow = $("#heroGlow");
let px = 0, py = 0;
if (fine && !reduce) addEventListener("mousemove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; applyHero(); });
addEventListener("scroll", applyHero, { passive: true });
function applyHero() { const s = Math.min(scrollY, innerHeight);
  dock.parentNode.style.opacity = Math.max(0, 1 - s / innerHeight * 1.6);
  names.style.transform = `translate(${-px * 30}px,${-py * 16 + s * .35}px) scale(${1 + s / innerHeight * .15})`;
  names.style.opacity = 1 - s / innerHeight * 1.1;
  photo.style.transform = `translateX(calc(-50% + ${px * 18}px)) translateY(${py * 8 + s * .12}px)`;
  glow.style.marginLeft = px * 40 + "px"; }
// hero particle network
(() => { const cv = $("#heroCanvas"), ctx = cv.getContext("2d"); let W, H, pts = [], running = true;
  const size = () => { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio;
    pts = Array.from({ length: Math.min(70, Math.floor(W * H / 26000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 })); };
  size(); addEventListener("resize", size);
  new IntersectionObserver(([e]) => running = e.isIntersecting).observe(cv);
  const L = 140 * devicePixelRatio;
  (function draw() { requestAnimationFrame(draw); if (!running || reduce) return; ctx.clearRect(0, 0, W, H);
    for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < L) { ctx.strokeStyle = `rgba(31,107,255,${(1 - d / L) * .35})`; ctx.lineWidth = devicePixelRatio; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    ctx.fillStyle = "rgba(76,201,255,.8)"; for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * devicePixelRatio, 0, 7); ctx.fill(); } })(); })();

/* ---------- ABOUT: word-lighting text ---------- */
const at = $("#aboutText"); at.innerHTML = [].concat(P.about).map(para => `<span class="about-p">${String(para).split(" ").map(w => `<span class="w">${esc(w)}</span>`).join(" ")}</span>`).join("");
const words = $$(".w", at);
addEventListener("scroll", () => { const r = at.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
  const n = Math.floor(p * words.length); words.forEach((w, i) => w.classList.toggle("lit", i < n)); }, { passive: true });

/* ---------- IMPACT KPIs ---------- */
const countUp = (el, to, pre, suf, dur = 1800) => { const t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = pre + fmt(Math.round(to * e)) + suf; if (k < 1) requestAnimationFrame(f); })(t0); };
const vis = {
  spark(box, s) { const sv = svgEl("svg", { viewBox: "0 0 200 60", preserveAspectRatio: "none" });
    const N = s.value + 2; const pts = Array.from({ length: N }, (_, i) => [i / (N - 1) * 200, 55 - Math.pow(i / (N - 1), 1.4) * 48 + (i % 2 && i < N - 1 ? 4 : 0)]);
    const d = "M" + pts.map(p => p.join(",")).join(" L");
    const area = svgEl("path", { d: d + " L200,60 L0,60 Z", fill: "url(#sg)", opacity: 0 });
    const defs = svgEl("defs"); const lg = svgEl("linearGradient", { id: "sg", x1: 0, y1: 0, x2: 0, y2: 1 });
    lg.append(svgEl("stop", { offset: "0", "stop-color": "#1f6bff", "stop-opacity": ".5" }), svgEl("stop", { offset: "1", "stop-color": "#1f6bff", "stop-opacity": "0" })); defs.append(lg);
    const line = svgEl("path", { d, fill: "none", stroke: "#4cc9ff", "stroke-width": 2.5, "stroke-linecap": "round" });
    const dot = svgEl("circle", { cx: 200, cy: pts.at(-1)[1], r: 4, fill: "#fff", opacity: 0 });
    sv.append(defs, area, line, dot); box.append(sv);
    const len = 400; line.style.strokeDasharray = len; line.style.strokeDashoffset = len; line.style.transition = "stroke-dashoffset 1.8s ease";
    return () => { line.style.strokeDashoffset = 0; area.style.transition = "opacity 1s 1s"; area.setAttribute("opacity", 1); dot.style.transition = "opacity .4s 1.7s"; dot.setAttribute("opacity", 1); }; },
  ring(box, s) { box.style.height = "90px"; const sv = svgEl("svg", { viewBox: "0 0 200 90" });
    const R = 36, c = 2 * Math.PI * R;
    sv.append(svgEl("circle", { cx: 45, cy: 45, r: R, fill: "none", stroke: "#161d2c", "stroke-width": 9 }));
    const arc = svgEl("circle", { cx: 45, cy: 45, r: R, fill: "none", stroke: "#4cc9ff", "stroke-width": 9, "stroke-linecap": "round", transform: "rotate(-90 45 45)", "stroke-dasharray": c, "stroke-dashoffset": c });
    arc.style.transition = "stroke-dashoffset 1.8s cubic-bezier(.2,.8,.2,1)";
    const bef = svgEl("rect", { x: 100, y: 22, width: 95, height: 12, rx: 6, fill: "#2a3245" }); const aft = svgEl("rect", { x: 100, y: 56, width: 0, height: 12, rx: 6, fill: "#1f6bff" });
    aft.style.transition = "width 1.6s .4s ease";
    const t1 = svgEl("text", { x: 100, y: 16, fill: "#8b93a3", "font-size": 10 }); t1.textContent = "Before";
    const t2 = svgEl("text", { x: 100, y: 50, fill: "#8b93a3", "font-size": 10 }); t2.textContent = "After";
    sv.append(arc, bef, aft, t1, t2); box.append(sv);
    return () => { arc.setAttribute("stroke-dashoffset", c * (1 - s.value / 100)); aft.setAttribute("width", 95 * (1 - s.value / 100)); }; },
  bar(box) { const sv = svgEl("svg", { viewBox: "0 0 200 60", preserveAspectRatio: "none" }); const bars = [];
    for (let i = 0; i < 12; i++) { const h = 6 + (i + 1) / 12 * 50; const b = svgEl("rect", { x: i * 16.6 + 2, y: 60, width: 11, height: 0, rx: 2, fill: i === 11 ? "#4cc9ff" : "#1f6bff", opacity: .35 + i / 18 });
      b.style.transition = `all .8s ${i * .08}s cubic-bezier(.2,.8,.2,1)`; b.dataset.h = h; bars.push(b); sv.append(b); }
    box.append(sv); return () => bars.forEach(b => { b.setAttribute("y", 60 - b.dataset.h); b.setAttribute("height", b.dataset.h); }); },
  dots(box) { const n = D.certifications.length; const wrap = document.createElement("div"); wrap.style.cssText = "display:flex;flex-wrap:wrap;gap:7px";
    const ds = Array.from({ length: n }, (_, i) => { const d = document.createElement("span"); d.style.cssText = `width:18px;height:20px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:${D.certifications[i].type === "Applied Skill" ? "#8b5cf6" : "#1f6bff"};transform:scale(0);transition:transform .5s ${i * .1}s cubic-bezier(.3,1.6,.5,1)`; wrap.append(d); return d; });
    box.append(wrap); return () => ds.forEach(d => d.style.transform = "scale(1)"); },
};
const ig = $("#impactGrid");
D.stats.forEach(s => { const k = document.createElement("div"); k.className = "kpi reveal";
  k.innerHTML = `<div class="kpi-num">0</div><div class="kpi-label">${esc(s.label)}</div><div class="kpi-note">${esc(s.note || "")}</div><div class="kpi-vis"></div>`;
  ig.append(k); const go = (vis[s.visual] || vis.spark)($(".kpi-vis", k), s);
  k.addEventListener("mousemove", e => { const r = k.getBoundingClientRect(); k.style.setProperty("--mx", e.clientX - r.left + "px"); k.style.setProperty("--my", e.clientY - r.top + "px"); });
  onView(k, () => { countUp($(".kpi-num", k), s.value, s.prefix || "", s.suffix || ""); go(); }); });

/* ---------- FLOW diagram ---------- */
(() => { const sv = $("#flowSvg"), det = $("#flowDetail"); let active = 0, timer;
  function build() { sv.innerHTML = ""; const vertical = sv.clientWidth < 700; const n = D.flow.length;
    const W = vertical ? 360 : 1200, H = vertical ? n * 120 + 20 : 320; sv.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const nw = vertical ? 240 : 160, nh = 74;
    const pos = D.flow.map((_, i) => vertical ? [W / 2, 60 + i * 120] : [100 + i * (1000 / (n - 1)), i % 2 ? 210 : 110]);
    const gP = svgEl("g"), gN = svgEl("g"); sv.append(gP, gN);
    for (let i = 0; i < n - 1; i++) { const [x1, y1] = pos[i], [x2, y2] = pos[i + 1];
      const d = vertical ? `M${x1},${y1 + nh / 2} C${x1},${y1 + 70} ${x2},${y2 - 70} ${x2},${y2 - nh / 2}` : `M${x1 + nw / 2},${y1} C${x1 + 120},${y1} ${x2 - 120},${y2} ${x2 - nw / 2},${y2}`;
      const id = "fp" + i; gP.append(svgEl("path", { d, class: "flow-path", id }), svgEl("path", { d, class: "flow-path-glow" }));
      if (!reduce) for (let k = 0; k < 2; k++) { const c = svgEl("circle", { r: 4, fill: "#4cc9ff" }); c.style.filter = "drop-shadow(0 0 6px #4cc9ff)";
        const am = svgEl("animateMotion", { dur: "2.4s", repeatCount: "indefinite", begin: `${k * 1.2 + i * .2}s` }); am.append(svgEl("mpath", { href: "#" + id })); c.append(am); gP.append(c); } }
    const colors = ["#1f6bff", "#8b5cf6", "#4cc9ff", "#14b8a6", "#f59e0b", "#22c55e"];
    D.flow.forEach((f, i) => { const [x, y] = pos[i]; const g = svgEl("g", { class: "flow-node", transform: `translate(${x - nw / 2},${y - nh / 2})` });
      g.append(svgEl("rect", { width: nw, height: nh, rx: 14, class: "nbg" }), svgEl("rect", { x: 14, y: 14, width: 26, height: 26, rx: 7, style: `fill:${colors[i % 6]};stroke:none` }));
      const k = svgEl("text", { x: 50, y: 28, class: "k" }); k.textContent = String(i + 1).padStart(2, "0") + (i === 0 ? " · TRIGGER" : i === n - 1 ? " · OUTPUT" : " · ACTION");
      const t = svgEl("text", { x: 14, y: 62, "font-size": 18, "font-weight": 600 }); t.textContent = f.title; g.append(k, t);
      g.addEventListener("mouseenter", () => setActive(i)); g.addEventListener("click", () => setActive(i)); gN.append(g); });
    setActive(active); }
  function setActive(i) { active = i; $$(".flow-node", sv).forEach((g, j) => g.classList.toggle("active", j === i)); const f = D.flow[i]; det.innerHTML = `<b>${esc(f.title)} —</b> ${esc(f.text)}`;
    clearInterval(timer); timer = setInterval(() => setActive((active + 1) % D.flow.length), 3200); }
  build(); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); }); })();

/* ---------- PROJECTS ---------- */
const cats = Object.fromEntries(D.projectCategories.map(c => [c.id, c.label]));
const catColor = { agents: "#4cc9ff", apps: "#8b5cf6", crm: "#f59e0b" };
const fl = $("#filters");
[{ id: "all", label: "All" }, ...D.projectCategories].forEach((c, i) => { const b = document.createElement("button"); b.className = "chip" + (i ? "" : " active");
  const cnt = c.id === "all" ? D.projects.length : D.projects.filter(p => p.category === c.id).length;
  b.innerHTML = `${esc(c.label)}<sup>${cnt}</sup>`; b.onclick = () => { $$(".chip", fl).forEach(x => x.classList.remove("active")); b.classList.add("active");
    $$(".pcard").forEach(p => p.classList.toggle("hide", c.id !== "all" && p.dataset.cat !== c.id)); }; fl.append(b); });
const pg = $("#projectsGrid");
D.projects.forEach((p, i) => { const el = document.createElement("article"); el.className = "pcard reveal"; el.dataset.cat = p.category; el.style.transitionDelay = (i % 3) * .08 + "s";
  el.innerHTML = `<span class="cat" style="color:${catColor[p.category] || "#4cc9ff"}">${esc(cats[p.category] || p.category)} · ${esc(p.org)}</span><span class="open">↗</span>
    <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${p.metric ? `<div class="metric">${esc(p.metric)}<small>${esc(p.metricLabel)}</small></div>` : ""}
    <div class="tags">${p.stack.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  el.onclick = () => openProject(i);
  if (fine && !reduce) { el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`; el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px"); });
    el.addEventListener("mouseleave", () => el.style.transform = ""); }
  pg.append(el); });
function openProject(i) { const p = D.projects[i];
  $("#modalCard").innerHTML = `<button class="modal-close" aria-label="Close">✕</button><span class="cat" style="font-family:var(--f-mono);font-size:12px;color:${catColor[p.category]}">${esc(cats[p.category])} · ${esc(p.org)}</span>
    <h3>${esc(p.title)}</h3>${p.metric ? `<div class="kpi-num" style="color:var(--accent2)">${esc(p.metric)} <small style="font:15px var(--f-body);color:var(--muted)">${esc(p.metricLabel)}</small></div>` : ""}
    <h4>The problem</h4><p>${esc(p.problem)}</p><h4>The solution</h4><p>${esc(p.solution)}</p><h4>Impact</h4><ul>${p.impact.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <h4>Tech stack</h4><div class="tags">${p.stack.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  $("#modal").classList.add("open"); $(".modal-close").onclick = closeModal; }
const closeModal = () => $("#modal").classList.remove("open");
$("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };
// stack usage bars
(() => { if (!$("#stackBars")) return; const cnt = {}; D.projects.forEach(p => p.stack.forEach(t => cnt[t] = (cnt[t] || 0) + 1));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 9), mx = top[0][1], box = $("#stackBars");
  top.forEach(([t, n]) => { const r = document.createElement("div"); r.className = "sbar"; r.innerHTML = `<span>${esc(t)}</span><div class="track"><div class="fill" data-w="${n / mx * 100}"></div></div><span class="n">${n}</span>`; box.append(r); });
  onView(box, () => $$(".fill", box).forEach((f, i) => setTimeout(() => f.style.width = f.dataset.w + "%", i * 90))); })();

/* ---------- SKILLS constellation ---------- */
(() => { const cv = $("#skillsCanvas"), ctx = cv.getContext("2d"), tip = $("#skillTip"), leg = $("#skillLegend");
  const pal = ["#1f6bff", "#4cc9ff", "#8b5cf6", "#14b8a6", "#f59e0b", "#ec4899", "#22c55e"];
  let W, H, nodes = [], hubs = [], focus = -1, hover = null, mouse = { x: -999, y: -999 }, running = false, t = 0;
  D.skills.forEach((g, gi) => { const b = document.createElement("button"); b.className = "chip"; b.innerHTML = `<i style="background:${pal[gi % 7]}"></i>${esc(g.group)}`;
    b.onclick = () => { focus = focus === gi ? -1 : gi; $$(".chip", leg).forEach((x, j) => x.classList.toggle("active", j === focus)); }; leg.append(b); });
  function layout() { const dpr = devicePixelRatio; W = cv.width = cv.offsetWidth * dpr; H = cv.height = cv.offsetHeight * dpr;
    const cx = W / 2, cy = H / 2, RX = W * (W > H ? .38 : .3), RY = H * .32; hubs = D.skills.map((g, gi) => { const a = gi / D.skills.length * Math.PI * 2 - Math.PI / 2;
      return { x: cx + Math.cos(a) * RX, y: cy + Math.sin(a) * RY, gi, label: g.group }; });
    nodes = []; D.skills.forEach((g, gi) => g.items.forEach((s, si) => { const a = si / g.items.length * Math.PI * 2, rr = (W > 900 * dpr ? 64 + (si % 2) * 30 : 46 + (si % 2) * 18) * dpr;
      nodes.push({ gi, label: s, a, rr, spd: (.002 + Math.random() * .002) * (gi % 2 ? 1 : -1), x: hubs[gi].x, y: hubs[gi].y }); })); }
  layout(); addEventListener("resize", layout);
  cv.addEventListener("mousemove", e => { const r = cv.getBoundingClientRect(); mouse.x = (e.clientX - r.left) * devicePixelRatio; mouse.y = (e.clientY - r.top) * devicePixelRatio; });
  cv.addEventListener("mouseleave", () => { mouse.x = -999; hover = null; tip.style.opacity = 0; });
  new IntersectionObserver(([e]) => running = e.isIntersecting).observe(cv);
  (function draw() { requestAnimationFrame(draw); if (!running) return; t++; const dpr = devicePixelRatio; ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    // centre
    hubs.forEach(h => { ctx.strokeStyle = `rgba(76,201,255,${focus < 0 || focus === h.gi ? .25 : .05})`; ctx.lineWidth = dpr; ctx.setLineDash([4 * dpr, 6 * dpr]); ctx.lineDashOffset = -t * .5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(h.x, h.y); ctx.stroke(); });
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(cx, cy, (26 + Math.sin(t / 30) * 3) * dpr, 0, 7); ctx.fillStyle = "#1f6bff"; ctx.shadowColor = "#1f6bff"; ctx.shadowBlur = 30 * dpr; ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff"; ctx.font = `700 ${15 * dpr}px Space Grotesk`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(P.initials, cx, cy);
    hover = null;
    nodes.forEach(n => { if (!reduce) n.a += n.spd; const h = hubs[n.gi]; let tx = h.x + Math.cos(n.a) * n.rr, ty = h.y + Math.sin(n.a) * n.rr;
      const dx = tx - mouse.x, dy = ty - mouse.y, d = Math.hypot(dx, dy); if (d < 70 * dpr && d > 0) { tx += dx / d * 18 * dpr; ty += dy / d * 18 * dpr; }
      n.x += (tx - n.x) * .1; n.y += (ty - n.y) * .1; if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < 14 * dpr) hover = n; });
    nodes.forEach(n => { const h = hubs[n.gi], on = focus < 0 || focus === n.gi, col = pal[n.gi % 7];
      ctx.strokeStyle = col; ctx.globalAlpha = on ? .35 : .06; ctx.lineWidth = dpr; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(n.x, n.y); ctx.stroke();
      ctx.globalAlpha = on ? 1 : .15; ctx.beginPath(); ctx.arc(n.x, n.y, (hover === n ? 7 : 4.5) * dpr, 0, 7); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12 * dpr; ctx.fill(); ctx.shadowBlur = 0;
      if (on && (focus === n.gi || W > 900 * dpr)) { ctx.fillStyle = "#c9d1e0"; ctx.font = `${11 * dpr}px Inter`; ctx.fillText(n.label, n.x, n.y + 15 * dpr); }
      ctx.globalAlpha = 1; });
    hubs.forEach(h => { const on = focus < 0 || focus === h.gi, col = pal[h.gi % 7]; ctx.globalAlpha = on ? 1 : .25;
      ctx.beginPath(); ctx.arc(h.x, h.y, 9 * dpr, 0, 7); ctx.fillStyle = "#050608"; ctx.fill(); ctx.lineWidth = 2 * dpr; ctx.strokeStyle = col; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = `600 ${13 * dpr}px Space Grotesk`; ctx.fillText(h.label, h.x, h.y - 20 * dpr); ctx.globalAlpha = 1; });
    if (hover) { tip.textContent = hover.label + " · " + D.skills[hover.gi].group; tip.style.left = hover.x / dpr + "px"; tip.style.top = hover.y / dpr + "px"; tip.style.opacity = 1; } else tip.style.opacity = 0;
  })(); })();

/* ---------- EXPERIENCE ---------- */
const initials = n => n.split(/[\s,]+/).filter(w => /^[A-Z]/.test(w)).slice(0, 3).map(w => w[0]).join("");
const logoTile = (src, name, cls = "") => `<span class="logo-tile ${cls}" title="${esc(name)}"><span class="logo-fb">${esc(initials(name))}</span>${src ? `<img src="${esc(src)}" alt="${esc(name)} logo" loading="lazy" onload="this.parentNode.classList.add('has-img')" onerror="this.remove()"/>` : ""}</span>`;
const ym = s => s === "present" ? new Date().getFullYear() + new Date().getMonth() / 12 : +s.slice(0, 4) + (+s.slice(5, 7) - 1) / 12;
const mon = s => s === "present" ? "Present" : new Date(s + "-01").toLocaleString("en-US", { month: "short", year: "numeric" });
(() => { const g = $("#gantt"), xs = D.experience.map(e => ym(e.start)), x0 = Math.floor(Math.min(...xs)), x1 = Math.ceil(ym("present") + .01);
  [...D.experience].reverse().forEach(e => { const a = (ym(e.start) - x0) / (x1 - x0) * 100, b = (ym(e.end) - x0) / (x1 - x0) * 100;
    const r = document.createElement("div"); r.className = "g-row"; r.innerHTML = `<div class="g-label">${logoTile(e.logo, e.company, "sm")}<div><b>${esc(e.role)}</b><span>${esc(e.company)}</span></div></div><div class="g-track"><div class="g-bar ${e.end === "present" ? "now" : ""}" style="left:${a}%;width:${Math.max(1.5, b - a)}%"></div></div>`; g.append(r); });
  const ax = document.createElement("div"); ax.className = "g-axis"; let yrs = ""; for (let y = x0; y <= x1; y++) yrs += `<span>${y}</span>`; ax.innerHTML = `<span></span><div>${yrs}</div>`; g.append(ax);
  onView(g, () => $$(".g-bar", g).forEach((b, i) => setTimeout(() => b.style.transform = "scaleX(1)", i * 180))); })();
const tl = $("#timeline");
D.experience.forEach(e => { const it = document.createElement("div"); it.className = "tl-item reveal";
  it.innerHTML = `<span class="tl-dot"></span><div class="tl-head">${logoTile(e.logo, e.company)}<div><span class="tl-date">${mon(e.start)} — ${mon(e.end)} · ${esc(e.location)}</span><h3>${esc(e.role)}</h3><div class="tl-co">${esc(e.company)} · ${esc(e.team)}</div></div></div><ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`; tl.append(it); });
addEventListener("scroll", () => { const r = tl.getBoundingClientRect(); $("#tlFill").style.height = Math.min(100, Math.max(0, (innerHeight * .6 - r.top) / r.height * 100)) + "%"; }, { passive: true });
const E = D.education; $("#edu").className = "edu reveal";
$("#edu").innerHTML = `<div class="edu-main">${logoTile(E.logo, E.school, "lg")}<div><span class="tl-date">${esc(E.years)} · Education</span><br/><b>${esc(E.degree)}</b><div class="kpi-note">${esc(E.school)} · ${esc(E.extra)}</div></div></div><div class="grade">${esc(E.grade)}</div>`;

/* ---------- CERTIFICATIONS ---------- */
const codes = D.certifications.map(c => `<span>${esc(c.code)}</span>`).join("");
$("#certTrack").innerHTML = codes + codes + codes;
const cg = $("#certGrid");
const BADGE = {
  fundamentals: { rim: "#0d2b62", rim2: "#1a4a96", top: "#ffffff", topText: "#1b1b4b", sub: "#5b6170", band: "#0f62b8", stars: 1, label: "" },
  associate:    { rim: "#2f8fe6", rim2: "#5fb0f5", top: "#4a4a4a", topText: "#ffffff", sub: "#d0d0d0", band: "#0f62b8", stars: 2, label: "ASSOCIATE" },
  expert:       { rim: "#b8860b", rim2: "#e9c04a", top: "#3b3b3b", topText: "#ffffff", sub: "#d0d0d0", band: "#7a2fb8", stars: 3, label: "EXPERT" },
  applied:      { rim: "#5b2bb5", rim2: "#9b6cf0", top: "#ffffff", topText: "#1b1b4b", sub: "#5b6170", band: "#5b2bb5", stars: 0, label: "APPLIED SKILLS" },
};
let badgeN = 0;
const star = (cx, cy, r) => { let d = ""; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .45 : r; d += (k ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="#fff"/>`; };
const fitText = (t, x, y, size, max, fill, weight = 600) => { const w = t.length * size * .6; return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="middle" font-family="Segoe UI, Selawik, Inter, Helvetica, Arial, sans-serif" ${w > max ? `textLength="${max}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(t)}</text>`; };
function badgeSVG(c) {
  const k = BADGE[c.level] || (c.type === "Applied Skill" ? BADGE.applied : BADGE.fundamentals), id = "bd" + (badgeN++);
  const lines = (c.badge || c.name.toUpperCase()).split("|");
  const shield = "M100,6 L186,40 L186,132 Q186,176 100,214 Q14,176 14,132 L14,40 Z";
  const inner = "M100,18 L175,48 L175,130 Q175,168 100,201 Q25,168 25,130 L25,48 Z";
  let stars = ""; for (let s = 0; s < k.stars; s++) stars += star(100 + (s - (k.stars - 1) / 2) * 26, k.label ? 174 : 166, 10);
  const ribbon = `<path d="M8,96 Q100,84 192,96 L188,140 Q100,128 12,140 Z" fill="#fff" stroke="#5a5a5a" stroke-width="3"/>`;
  const txt = lines.length > 1
    ? fitText(lines[0], 100, 110, 15, 150, "#222") + fitText(lines[1], 100, 128, lines[1].length > 16 ? 11.5 : 15, 150, "#222")
    : fitText(lines[0], 100, 120, 16, 150, "#222");
  const icon = c.level === "applied" ? `<path d="M104,150 L90,172 L100,172 L96,190 L112,166 L102,166 Z" fill="#fff"/>` : "";
  return `<svg viewBox="0 0 200 220" class="badge-svg" aria-hidden="true"><defs>
    <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.rim2}"/><stop offset="1" stop-color="${k.rim}"/></linearGradient>
    <clipPath id="${id}c"><path d="${inner}"/></clipPath></defs>
    <path d="${shield}" fill="url(#${id}r)"/>
    <g clip-path="url(#${id}c)"><rect x="0" y="0" width="200" height="110" fill="${k.top}"/><rect x="0" y="110" width="200" height="110" fill="${k.band}"/>
      <rect class="badge-shine" x="-120" y="0" width="60" height="220" fill="#fff" opacity=".35" transform="skewX(-20)"/></g>
    ${fitText("Microsoft", 100, 58, 17, 120, k.topText, 700)}${fitText(c.level === "applied" ? "APPLIED SKILLS" : "CERTIFIED", 100, 76, 10.5, 110, k.sub, 500)}
    ${ribbon}${txt}${k.label && c.level !== "applied" ? fitText(k.label, 100, 158, 12, 90, "#fff", 700) : ""}${stars}${icon}</svg>`;
}
D.certifications.forEach((c, i) => { const el = document.createElement("div"); el.className = "cert reveal"; el.style.transitionDelay = (i % 5) * .06 + "s";
  const art = c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name)} badge" loading="lazy"/>` : badgeSVG(c);
  el.innerHTML = `<div class="cert-inner"><div class="cert-face cert-front"><div class="badge" style="animation-delay:${(i * .37) % 3}s">${art}</div><div class="cert-meta"><div class="code">${esc(c.code)}</div><div class="type">${esc(c.type)}</div></div></div>
    <div class="cert-face cert-back"><span>${esc(c.issuer)} ${esc(c.type)}${c.year ? " · " + esc(c.year) : ""}</span><b>${esc(c.name)}</b><span>${esc(c.code)}</span></div></div>`;
  el.onclick = () => el.classList.toggle("flip"); cg.append(el); });

/* ---------- BLOG ---------- */
const bg = $("#blogGrid");
D.posts.forEach(p => { const a = document.createElement("a"); a.className = "post reveal"; a.href = p.url; a.target = "_blank"; a.rel = "noopener";
  a.innerHTML = `<div class="post-in"><span class="date">${esc(p.date)} · LinkedIn</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div><span class="read">Read on LinkedIn <em>→</em></span></div>`; bg.append(a); });

/* ---------- BEYOND ---------- */
const bvis = {
  flight(b) { const sv = svgEl("svg", { viewBox: "0 0 400 200" });
    for (let x = 10; x < 400; x += 14) for (let y = 10; y < 200; y += 14) if (Math.sin(x * .03) * Math.cos(y * .05) > .15) sv.append(svgEl("circle", { cx: x, cy: y, r: 1.4, fill: "#1d2a46" }));
    const d = "M70,150 Q200,10 330,90"; sv.append(svgEl("path", { d, id: "fl", fill: "none", stroke: "#23407a", "stroke-width": 2 }), svgEl("path", { d, class: "flow-path-glow" }));
    [[70, 150, b.from], [330, 90, b.to]].forEach(([x, y, l]) => { sv.append(svgEl("circle", { cx: x, cy: y, r: 6, fill: "#4cc9ff" })); const r = svgEl("circle", { cx: x, cy: y, r: 6, fill: "none", stroke: "#4cc9ff" });
      r.append(svgEl("animate", { attributeName: "r", from: 6, to: 22, dur: "1.8s", repeatCount: "indefinite" }), svgEl("animate", { attributeName: "opacity", from: 1, to: 0, dur: "1.8s", repeatCount: "indefinite" })); sv.append(r);
      const t = svgEl("text", { x, y: y + 26, fill: "#fff", "font-size": 13, "text-anchor": "middle", "font-family": "Space Grotesk" }); t.textContent = l || ""; sv.append(t); });
    const pl = svgEl("text", { "font-size": 22, "text-anchor": "middle", "dominant-baseline": "central" }); pl.textContent = "✈";
    pl.setAttribute("fill", "#fff"); const am = svgEl("animateMotion", { dur: "4s", repeatCount: "indefinite", rotate: "auto" }); am.append(svgEl("mpath", { href: "#fl" })); pl.append(am); sv.append(pl);
    return sv.outerHTML; },
  pulse() { return `<span class="pulse-ring"></span><span class="pulse-ring"></span><span class="pulse-ring"></span><span class="ball">🏸</span>`; },
  float(b) { const ic = b.icons || ["✨"]; return ic.map((e, i) => `<span class="floaty" style="left:${15 + i * (70 / Math.max(1, ic.length - 1))}%;top:${30 + (i % 2) * 30}%;animation-delay:${i * .7}s">${e}</span>`).join(""); },
};
bvis.globe = b => `<canvas class="globe-cv"></canvas><div class="globe-chip"><span class="gc-dot"></span><span class="gc-txt">${esc((b.home||{}).name||"")}</span></div>`;
bvis.orbit = b => { const ic = b.icons || ["🏸"]; return `<div class="orbit">${ic.map((e, i) => `<span class="orb" style="--a:${i * 360 / ic.length}deg"><i>${e}</i></span>`).join("")}</div><div class="jack-card"><b>J</b><span>♠</span><b class="jr">J</b></div>`; };
bvis.hobbies = b => `<div class="hob-cloud">${(b.items || []).map((h, i) => `<span class="hob" style="--d:${i * .45}s"><i>${h.icon}</i>${esc(h.label)}</span>`).join("")}</div>`;
function initGlobe(cv, b) {
  const ctx = cv.getContext("2d"), chip = cv.parentNode.querySelector(".gc-txt"), dpr = devicePixelRatio || 1;
  const home = b.home || { name: "", lat: 0, lon: 0 }, places = b.places || [], rad = Math.PI / 180;
  const pts = []; const N = 700; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * 2.39996; pts.push([Math.asin(y), Math.atan2(Math.sin(th) * r, Math.cos(th) * r)]); }
  const vec = (la, lo) => [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
  let W, H, R, cx, cy; const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; R = Math.min(W, H) * .44; cx = W / 2; cy = H / 2 + 4; }; size(); addEventListener("resize", size);
  let lon0 = home.lon * rad, lat0 = 15 * rad, idx = 0, t0 = performance.now();
  const proj = v => { const [x, y, z] = v; const c = Math.cos(-lon0), s = Math.sin(-lon0); let x1 = x * c - z * s, z1 = x * s + z * c; // rotate lon
    const ct = Math.cos(lat0), st = Math.sin(lat0); const y2 = y * ct - x1 * st, x2 = x1 * ct + y * st; return [cx + z1 * R, cy - y2 * R, x2]; };
  const slerp = (a, b2, t) => { const d = Math.acos(Math.max(-1, Math.min(1, a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2]))) || 1e-6, s1 = Math.sin((1 - t) * d) / Math.sin(d), s2 = Math.sin(t * d) / Math.sin(d); return [a[0] * s1 + b2[0] * s2, a[1] * s1 + b2[1] * s2, a[2] * s1 + b2[2] * s2]; };
  const hv = vec(home.lat * rad, home.lon * rad), PER = 3200;
  (function f(now) { if (!cv.isConnected) return; if (cv.clientWidth !== W || cv.clientHeight !== H) size(); const p = places[idx % Math.max(1, places.length)];
    let k = (now - t0) / PER; if (k >= 1) { idx++; t0 = now; k = 0; } const q = places[idx % Math.max(1, places.length)];
    if (q) { const tl = (home.lon + q.lon) / 2 * rad, tla = Math.max(-10, Math.min(35, (home.lat + q.lat) / 2)) * rad; lon0 += (tl - lon0) * .03; lat0 += (tla - lat0) * .03; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R * 1.1); g.addColorStop(0, "rgba(40,90,200,.25)"); g.addColorStop(1, "rgba(8,12,24,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.08, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(76,201,255,.25)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    for (const [la, lo] of pts) { const [x, y, z] = proj(vec(la, lo)); if (z < 0) continue; ctx.fillStyle = `rgba(90,140,230,${.15 + z * .5})`; ctx.fillRect(x, y, 1.6, 1.6); }
    places.forEach(pl => { const [x, y, z] = proj(vec(pl.lat * rad, pl.lon * rad)); if (z > 0) { ctx.fillStyle = "rgba(76,201,255,.55)"; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill(); } });
    if (q) { const qv = vec(q.lat * rad, q.lon * rad), e = Math.min(1, k / .6); ctx.lineWidth = 2; ctx.strokeStyle = "#4cc9ff"; ctx.shadowColor = "#4cc9ff"; ctx.shadowBlur = 8; ctx.beginPath(); let last;
      const [ax, ay] = proj(hv), [bx, by] = proj(qv), bulge = Math.hypot(bx - ax, by - ay) * .32 + 6;
      for (let i = 0; i <= 40 * e; i++) { const t = i / 40, v = slerp(hv, qv, t), [x, y0] = proj(v), y = y0 - bulge * Math.sin(Math.PI * t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); last = [x, y]; }
      ctx.stroke(); ctx.shadowBlur = 0;
      if (last && e < 1) { ctx.font = "16px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.fillText("✈", last[0], last[1]); }
      const [hx, hy] = proj(hv), [qx, qy, qz] = proj(qv); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(hx, hy, 3.5, 0, 7); ctx.fill();
      if (e >= 1 && qz > 0) { const pr = 4 + 10 * ((k - .6) / .4); ctx.strokeStyle = `rgba(76,201,255,${1 - (k - .6) / .4})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(qx, qy, pr, 0, 7); ctx.stroke(); ctx.fillStyle = "#4cc9ff"; ctx.beginPath(); ctx.arc(qx, qy, 4, 0, 7); ctx.fill(); }
      const label = `${home.name} → ${q.name}`; if (chip.textContent !== label) chip.textContent = label; }
    requestAnimationFrame(f); })(performance.now());
}
const bgd = $("#beyondGrid");
D.beyond.forEach(b => { const c = document.createElement("div"); c.className = "bcard reveal bc-" + (b.visual || "float");
  c.innerHTML = `<div class="bvis">${(bvis[b.visual] || bvis.float)(b)}</div><div class="bbody"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>${b.quote ? `<p class="bquote">${esc(b.quote)}</p>` : ""}${b.tags ? `<div class="btags">${b.tags.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}</div>`; bgd.append(c);
  if (b.visual === "globe") initGlobe(c.querySelector(".globe-cv"), b); });

/* ---------- CONTACT ---------- */
const big = ["Let's talk", "Let's build", "Let's ship"].map(x => `<span>${x}</span>`).join("");
$("#bigTrack").innerHTML = big + big + big;
const links = [["Email", C.email, "mailto:" + C.email], ["Phone", C.phone, "tel:" + C.phone.replace(/[^+\d]/g, "")], ["LinkedIn", "linkedin.com/in/anshulsoni2001", C.linkedin], ["GitHub", "github.com/AnshulAmrev", C.github], ["Instagram", "@anshul_amrev_soni", C.instagram]].filter(l => l[2] && !l[2].endsWith(":"));
$("#contactLinks").innerHTML = links.map(([k, v, h]) => `<li><a href="${esc(h)}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(k)} <span>${esc(v)} ↗</span></a></li>`).join("");
const form = $("#contactForm"), note = $("#formNote");
note.textContent = C.formMode === "formspree" && C.formspreeId ? "Your message goes straight to my inbox." : "This opens your email app with the message ready to send.";
form.onsubmit = async e => { e.preventDefault(); const f = new FormData(form);
  if (C.formMode === "formspree" && C.formspreeId) { note.textContent = "Sending…";
    try { const r = await fetch("https://formspree.io/f/" + C.formspreeId, { method: "POST", body: f, headers: { Accept: "application/json" } }); note.textContent = r.ok ? "Thanks! I'll get back to you soon." : "Something went wrong — please email me directly."; if (r.ok) form.reset(); }
    catch { note.textContent = "Something went wrong — please email me directly."; } }
  else location.href = `mailto:${C.email}?subject=${encodeURIComponent("Portfolio enquiry from " + f.get("name"))}&body=${encodeURIComponent(f.get("message") + "\n\n— " + f.get("name") + " (" + f.get("email") + ")")}`; };
$("#footText").textContent = `© ${new Date().getFullYear()} ${P.firstName[0]}${P.firstName.slice(1).toLowerCase()} ${P.lastName[0]}${P.lastName.slice(1).toLowerCase()} · ${P.team}`;

/* ---------- reveal on scroll ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { threshold: .12 });
$$(".section-head, .flow-wrap, .stack-viz, .gantt, .skills-canvas-wrap").forEach(x => x.classList.add("reveal"));
$$(".reveal").forEach(x => rio.observe(x));

/* ---------- command palette (Ctrl/⌘ + K) ---------- */
const pal = $("#palette"), pin = $("#paletteInput"), pls = $("#paletteList"); let sel = 0, items = [];
const all = [
  ...["about:About & Impact", "flow:How I Build", "projects:Projects", "skills:Skills", "experience:Experience", "certs:Certifications", "blog:Writing", "beyond:Beyond Work", "contact:Contact"].map(s => { const [id, l] = s.split(":"); return { l, k: "Section", go: () => $("#" + id).scrollIntoView({ behavior: "smooth" }) }; }),
  ...D.projects.map((p, i) => ({ l: p.title, k: "Project", go: () => openProject(i) })),
  { l: "Download resume", k: "Action", go: () => { const a = document.createElement("a"); a.href = P.resume; a.download = ""; a.click(); } },
  { l: "Copy email address", k: "Action", go: () => navigator.clipboard?.writeText(C.email) },
  { l: "Open LinkedIn", k: "Link", go: () => open(C.linkedin, "_blank") },
  { l: "Open GitHub", k: "Link", go: () => open(C.github, "_blank") },
];
const render = () => { const q = pin.value.toLowerCase(); items = all.filter(i => i.l.toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, items.length - 1));
  pls.innerHTML = items.map((i, j) => `<li class="${j === sel ? "sel" : ""}" data-j="${j}">${esc(i.l)}<span>${i.k}</span></li>`).join(""); };
const openP = () => { pal.classList.add("open"); pin.value = ""; sel = 0; render(); setTimeout(() => pin.focus(), 30); };
const closeP = () => pal.classList.remove("open");
$("#openPalette").onclick = openP;
pin.oninput = () => { sel = 0; render(); };
pls.onclick = e => { const li = e.target.closest("li"); if (li) { closeP(); items[+li.dataset.j].go(); } };
pal.onclick = e => { if (e.target === pal) closeP(); };
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? closeP() : openP(); }
  else if (e.key === "Escape") { closeP(); closeModal(); }
  else if (pal.classList.contains("open")) { if (e.key === "ArrowDown") { sel = (sel + 1) % items.length; render(); e.preventDefault(); } if (e.key === "ArrowUp") { sel = (sel - 1 + items.length) % items.length; render(); e.preventDefault(); } if (e.key === "Enter" && items[sel]) { closeP(); items[sel].go(); } } });
if (/Mac/.test(navigator.platform)) $("#openPalette kbd").textContent = "⌘ K";
})();
