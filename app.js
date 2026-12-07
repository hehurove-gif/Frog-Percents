const $ = s => document.querySelector(s);
let opp = ROSTER[0], stage = STAGES[3];

// Valores de ejemplo deterministas (solo si DEMO)
function demoRange(o, s, k) {
  const h = [...(o + s + k)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);
  const min = 90 + (h % 40), blue = STAGES.indexOf(s) % 3 === 1 ? 2 : 0;
  return [min + blue, min + blue + 10 + (h % 8), min - 3, blue];
}
function getRange(o, s, k) {
  const r = PERCENTS[s]?.[o]?.[k];
  if (r) return [...r, null, 0];
  return DEMO ? demoRange(o, s, k) : null;
}

function render() {
  $("#opp").textContent = opp;
  $("#stageName").textContent = stage;
  $("#demo").hidden = !DEMO;
  $("#rows").innerHTML = SETUPS.map(st => {
    const r = getRange(opp, stage, st.id);
    const val = r ? `${r[0]} – ${r[1]}%` : "—";
    const opt = r && r[2] ? `<small>[${r[2]}]</small>` : "";
    const delta = r && r[3] ? `<small class="blue">+${r[3]}</small>` : "";
    return `<div class="row"><span>${st.label}</span><strong>${val} ${opt} ${delta}</strong></div>`;
  }).join("");
  document.querySelectorAll("#roster button").forEach(b => b.classList.toggle("on", b.dataset.n === opp));
  document.querySelectorAll("#stages button").forEach(b => b.classList.toggle("on", b.dataset.n === stage));
}

function drawRoster(filter = "") {
  $("#roster").innerHTML = ROSTER.filter(n => n.toLowerCase().includes(filter.toLowerCase()))
    .map(n => `<button data-n="${n}">${n}</button>`).join("");
  $("#roster").onclick = e => { if (e.target.dataset.n) { opp = e.target.dataset.n; render(); } };
  render();
}

$("#stages").innerHTML = STAGES.map(n => `<button data-n="${n}">${n}</button>`).join("");
$("#stages").onclick = e => { if (e.target.dataset.n) { stage = e.target.dataset.n; render(); } };
$("#search").oninput = e => drawRoster(e.target.value);

// Skins = stock icons de Greninja
function setSkin(i) {
  const s = SKINS[i], r = document.documentElement.style;
  r.setProperty("--accent", s.accent); r.setProperty("--alt", s.alt);
  $("#logo").src = `assets/stocks/greninja_${i}.png`;
  document.querySelector('link[rel=icon]').href = `assets/stocks/greninja_${i}.png`;
  document.querySelectorAll("#skins img").forEach((im, j) => im.classList.toggle("on", j === i));
  try { localStorage.setItem("skin", i); } catch (e) {}
}
$("#skins").innerHTML = SKINS.map((s, i) =>
  `<img src="assets/stocks/greninja_${i}.png" alt="${s.name}" title="${s.name}" data-i="${i}">`).join("");
$("#skins").onclick = e => { if (e.target.dataset.i) setSkin(+e.target.dataset.i); };

$("#theme").onclick = () => {
  const d = document.documentElement, light = d.dataset.theme === "light";
  d.dataset.theme = light ? "dark" : "light";
  $("#theme").textContent = light ? "☀" : "🌙";
  try { localStorage.setItem("theme", d.dataset.theme); } catch (e) {}
};
$("#help").onclick = () => { $("#info").hidden = false; document.querySelector("main").hidden = true; };
$("#back").onclick = () => { $("#info").hidden = true; document.querySelector("main").hidden = false; };

let sk = 0, th = "dark";
try { sk = +localStorage.getItem("skin") || 0; th = localStorage.getItem("theme") || th; } catch (e) {}
document.documentElement.dataset.theme = th;
$("#theme").textContent = th === "light" ? "🌙" : "☀";
setSkin(sk); drawRoster();
