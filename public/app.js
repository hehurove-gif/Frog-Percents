const $ = s => document.querySelector(s);
let lang = "";
try { lang = localStorage.getItem("lang") || ""; } catch (e) {}
if (!I18N[lang]) lang = (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
const t = k => I18N[lang][k] ?? I18N.es[k] ?? k;
const L = v => v && typeof v === "object" ? (v[lang] ?? v.es ?? "") : v;
const slug = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let stage = BASE_STAGE, opp = DATA[BASE_STAGE][0][0];
const rowOf = n => DATA[BASE_STAGE].find(r => r[0] === n);
const initials = n => n.split(/[\s.&]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("");

let lastOpp;
function setImg(el, src) {
  if (el.getAttribute("src") === src) return;
  el.classList.add("loading"); el.src = src;
}
["#stageImg", "#card"].forEach(sel => { const el = $(sel); ["load", "error"].forEach(ev => el.addEventListener(ev, () => el.classList.remove("loading"))); });

function render() {
  document.querySelector("main").dataset.fx = opp !== lastOpp ? "1" : "0"; lastOpp = opp;
  const r = rowOf(opp), off = STAGE_OFFSETS[stage] || 0;
  $("#opp").textContent = opp; $("#stageName").textContent = stage;
  const img = $("#stageImg"); img.hidden = false; setImg(img, `assets/stages/${slug(stage)}.jpg`);
  $("#rows").innerHTML = t("rage").map((l, i) => {
    let v = "—";
    if (r) { const [lo, hi] = r[i + 1].split("-").map(Number); v = `${lo + off} – ${hi}%`; }
    const delta = r && off ? `<small class="blue">${off > 0 ? "+" : ""}${off}</small>` : "";
    return `<div class="row"><span>${l}</span><strong>${v} ${delta}</strong></div>`;
  }).join("");
  const cs = `assets/cards/${slug(opp)}.webp`;
  $("#cardOpp").textContent = opp; setImg($("#card"), cs); $("#cardLink").href = cs;
  $("#card").alt = t("cardAlt"); $("#cardLink").title = t("cardOpen");
  const note = t("notes")[stage] ?? STAGE_NOTES[stage];
  $("#stageNote").innerHTML = note ? `(${note.replace(/([+-]\d+)/g, '<b class="blue">$1</b>')})` : "";
  $("#escape").innerHTML = r ? `<span>${t("escape")}</span><b>${r[4]}</b>` : "";
  renderLedge();
  document.querySelectorAll("#roster button").forEach(b => b.classList.toggle("on", b.dataset.n === opp));
  document.querySelectorAll("#stages button").forEach(b => b.classList.toggle("on", b.dataset.n === stage));
}

const CROSS_CLS = { B: "y", F: "s", K: "s", N: "n" };
const LEDGE_CLS = { Y: "y", "Y*": "y", S: "s", T: "t", C: "t", N: "n" };
function renderLedge() {
  $("#ledgeOpp").textContent = opp;
  const cc = CROSSUP[opp];
  $("#crossup").innerHTML = CROSS_CLS[cc] ? `<span>${t("crossLabel")}</span><b class="tag t-${CROSS_CLS[cc]}">${t("cross")[cc]}</b>` : `<span>${t("crossNoData")}</span>`;
  const l = LEDGE[opp];
  $("#ledge").innerHTML = l ? LEDGE_MOVES.map((m, i) => { const c = LEDGE_CLS[l[i]];
    return `<div class="lm c-${c}"><span>${t("moves")[m] ?? m}</span><b class="tag t-${c}">${t("ledge")[l[i]]}</b></div>`; }).join("") : `<p class="empty">${t("noData")}.</p>`;
  $("#ledgeKey").innerHTML = l ? t("ledgeKey") : "";
}

function drawRoster(f = "") {
  $("#roster").innerHTML = DATA[BASE_STAGE].filter(r => r[0].toLowerCase().includes(f.toLowerCase()))
    .map(r => `<button data-n="${r[0]}" title="${r[0]}">${ICONS[r[0]]
      ? `<img src="assets/chars/${ICONS[r[0]]}.png" alt="" loading="lazy">`
      : `<i>${initials(r[0])}</i>`}<span>${r[0]}</span></button>`).join("");
  render();
}
$("#roster").onclick = e => { const b = e.target.closest("button"); if (b) { opp = b.dataset.n; render(); } };

function drawStages() {
  $("#stages").innerHTML = STAGES.map(n =>
    `<button data-n="${n}" ${n in STAGE_OFFSETS ? "" : `disabled title="${t("noData")}"`}>${n}</button>`).join("");
  document.querySelectorAll("#stages button").forEach(b => b.classList.toggle("on", b.dataset.n === stage));
}
$("#stages").onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) { stage = b.dataset.n; render(); } };
$("#stageImg").onerror = e => { e.target.hidden = true; };
$("#search").oninput = e => drawRoster(e.target.value);

let curSkin = 0;
function setSkin(i) {
  curSkin = i;
  const s = SKINS[i], r = document.documentElement.style;
  r.setProperty("--accent", s.accent); r.setProperty("--alt", s.alt);
  $("#logo").src = `assets/stocks/greninja_${i}.png`;
  document.querySelector('link[rel=icon]').href = `assets/stocks/greninja_${i}.png`;
  document.querySelectorAll("#skins img").forEach((im, j) => im.classList.toggle("on", j === i));
  try { localStorage.setItem("skin", i); } catch (e) {}
}
function drawSkins() {
  $("#skins").innerHTML = SKINS.map((s, i) => { const n = t("skinNames")[s.name] ?? s.name;
    return `<img src="assets/stocks/greninja_${i}.png" alt="${n}" title="${n}" data-i="${i}">`; }).join("");
}
$("#skins").onclick = e => { if (e.target.dataset.i) setSkin(+e.target.dataset.i); };

$("#theme").onclick = () => {
  const d = document.documentElement, light = d.dataset.theme === "light";
  d.dataset.theme = light ? "dark" : "light"; $("#theme").textContent = light ? "☀" : "🌙";
  try { localStorage.setItem("theme", d.dataset.theme); } catch (e) {}
};
const VIEWS = { kill: "main", bnb: "#bnb", neutral: "#neutral", info: "#info" };
function show(v) {
  Object.entries(VIEWS).forEach(([k, sel]) => document.querySelector(sel).hidden = k !== v);
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
}
$("#tabs").onclick = e => { if (e.target.dataset.v) show(e.target.dataset.v); };
$("#help").onclick = () => show("info");
$("#back").onclick = () => show("kill");

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function drawLists() {
  const empty = `<p class="empty">${t("noData")}.</p>`;
  $("#bnbList").innerHTML = BNB.length ? BNB.map(c => `<article class="card">
    <h3>${esc(L(c.name))}</h3><div class="route">${esc(L(c.route))}</div>
    ${c.min != null && c.max != null ? `<div class="range">${esc(c.min)} – ${esc(c.max)}%</div>` : ""}
    ${c.note ? `<p>${esc(L(c.note))}</p>` : ""}</article>`).join("") : empty;
  $("#neutralList").innerHTML = NEUTRAL.length ? NEUTRAL.map(c => `<article class="card">
    <h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p></article>`).join("") : empty;
}

function applyLang() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelector('meta[name="description"]').content = t("metaDesc");
  document.querySelectorAll("[data-i18n]").forEach(el => el.innerHTML = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  document.querySelectorAll("[data-i18n-title]").forEach(el => el.title = t(el.dataset.i18nTitle));
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
}
function refresh() {
  applyLang(); drawStages(); drawSkins(); setSkin(curSkin); drawLists(); drawRoster(document.querySelector("#search").value);
}
$("#lang").onclick = e => {
  const l = e.target.dataset.l;
  if (!l || l === lang) return;
  lang = l; try { localStorage.setItem("lang", l); } catch (e) {}
  refresh();
};

let sk = 0, th = "dark";
try { sk = +localStorage.getItem("skin") || 0; th = localStorage.getItem("theme") || th; } catch (e) {}
document.documentElement.dataset.theme = th;
$("#theme").textContent = th === "light" ? "🌙" : "☀";
curSkin = sk; refresh();
