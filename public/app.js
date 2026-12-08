const $ = s => document.querySelector(s);
const RAGE = ["Sin rage", "100% rage", "150% rage"];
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
  $("#rows").innerHTML = RAGE.map((l, i) => {
    let v = "—";
    if (r) { const [lo, hi] = r[i + 1].split("-").map(Number); v = `${lo + off} – ${hi}%`; }
    const delta = r && off ? `<small class="blue">${off > 0 ? "+" : ""}${off}</small>` : "";
    return `<div class="row"><span>${l}</span><strong>${v} ${delta}</strong></div>`;
  }).join("");
  const cs = `assets/cards/${slug(opp)}.webp`;
  $("#cardOpp").textContent = opp; setImg($("#card"), cs); $("#cardLink").href = cs;
  $("#stageNote").innerHTML = STAGE_NOTES[stage] ? `(${STAGE_NOTES[stage].replace(/([+-]\d+)/g, '<b class="blue">$1</b>')})` : "";
  $("#escape").innerHTML = r ? `<span>Opción de escape</span><b>${r[4]}</b>` : "";
  renderLedge();
  document.querySelectorAll("#roster button").forEach(b => b.classList.toggle("on", b.dataset.n === opp));
  document.querySelectorAll("#stages button").forEach(b => b.classList.toggle("on", b.dataset.n === stage));
}

const CROSS_TXT = { B: ["Ambos lados", "y"], F: ["Solo frente", "s"], K: ["Solo atrás", "s"], N: ["Ninguno", "n"] };
const LEDGE_TXT = { Y: ["Sí", "y"], "Y*": ["Sí*", "y"], S: ["Sí, requiere espaciado", "s"], T: ["Sí, espaciado muy justo", "t"], C: ["Los hits de enlace pegan, el final no conecta", "t"], N: ["No", "n"] };
function renderLedge() {
  $("#ledgeOpp").textContent = opp;
  const c = CROSS_TXT[CROSSUP[opp]];
  $("#crossup").innerHTML = c ? `<span>Dash Attack hace crossup:</span><b class="tag t-${c[1]}">${c[0]}</b>` : '<span>Crossup del Dash Attack: sin datos aún.</span>';
  const l = LEDGE[opp];
  $("#ledge").innerHTML = l ? LEDGE_MOVES.map((m, i) => { const t = LEDGE_TXT[l[i]];
    return `<div class="lm c-${t[1]}"><span>${m}</span><b class="tag t-${t[1]}">${t[0]}</b></div>`; }).join("") : '<p class="empty">Sin datos aún.</p>';
  $("#ledgeKey").innerHTML = l ? '<span><i class="tag t-y">Sí</i>conecta</span><span><i class="tag t-s">Espaciado</i>requiere espaciado</span><span><i class="tag t-t">Justo</i>muy justo / el hit final no conecta</span><span><i class="tag t-n">No</i>no conecta</span><span>* técnicamente posible, según la animación del ledge hang</span>' : "";
}

function drawRoster(f = "") {
  $("#roster").innerHTML = DATA[BASE_STAGE].filter(r => r[0].toLowerCase().includes(f.toLowerCase()))
    .map(r => `<button data-n="${r[0]}" title="${r[0]}">${ICONS[r[0]]
      ? `<img src="assets/chars/${ICONS[r[0]]}.png" alt="" loading="lazy">`
      : `<i>${initials(r[0])}</i>`}<span>${r[0]}</span></button>`).join("");
  render();
}
$("#roster").onclick = e => { const b = e.target.closest("button"); if (b) { opp = b.dataset.n; render(); } };

$("#stages").innerHTML = STAGES.map(n =>
  `<button data-n="${n}" ${n in STAGE_OFFSETS ? "" : "disabled title='Sin datos aún'"}>${n}</button>`).join("");
$("#stages").onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) { stage = b.dataset.n; render(); } };
$("#stageImg").onerror = e => { e.target.hidden = true; };
$("#search").oninput = e => drawRoster(e.target.value);

function setSkin(i) {
  const s = SKINS[i], r = document.documentElement.style;
  r.setProperty("--accent", s.accent); r.setProperty("--alt", s.alt);
  $("#logo").src = `assets/stocks/greninja_${i}.png`;
  document.querySelector('link[rel=icon]').href = `assets/stocks/greninja_${i}.png`;
  document.querySelectorAll("#skins img").forEach((im, j) => im.classList.toggle("on", j === i));
  try { localStorage.setItem("skin", i); } catch (e) {}
}
$("#skins").innerHTML = SKINS.map((s, i) => `<img src="assets/stocks/greninja_${i}.png" alt="${s.name}" title="${s.name}" data-i="${i}">`).join("");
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
const empty = '<p class="empty">Sin datos aún.</p>';
$("#bnbList").innerHTML = BNB.length ? BNB.map(c => `<article class="card">
  <h3>${esc(c.name)}</h3><div class="route">${esc(c.route)}</div>
  ${c.min != null && c.max != null ? `<div class="range">${esc(c.min)} – ${esc(c.max)}%</div>` : ""}
  ${c.note ? `<p>${esc(c.note)}</p>` : ""}</article>`).join("") : empty;
$("#neutralList").innerHTML = NEUTRAL.length ? NEUTRAL.map(c => `<article class="card">
  <h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join("") : empty;

let sk = 0, th = "dark";
try { sk = +localStorage.getItem("skin") || 0; th = localStorage.getItem("theme") || th; } catch (e) {}
document.documentElement.dataset.theme = th;
$("#theme").textContent = th === "light" ? "🌙" : "☀";
setSkin(sk); drawRoster();
