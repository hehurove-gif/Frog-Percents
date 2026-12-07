const $ = s => document.querySelector(s);
const RAGE = ["Sin rage", "100% rage", "150% rage"];
let stage = "Final Destination", opp = DATA[stage][0][0];
const rowOf = (s, n) => (DATA[s] || []).find(r => r[0] === n);
const initials = n => n.split(/[\s.&]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("");

function render() {
  const r = rowOf(stage, opp);
  $("#opp").textContent = opp; $("#stageName").textContent = stage;
  $("#rows").innerHTML = RAGE.map((l, i) => {
    const v = r ? r[i + 1].replace("-", " – ") + "%" : "—";
    return `<div class="row"><span>${l}</span><strong>${v}</strong></div>`;
  }).join("");
  $("#escape").innerHTML = r ? `<span>Opción de escape</span><b>${r[4]}</b>` : "";
  document.querySelectorAll("#roster button").forEach(b => b.classList.toggle("on", b.dataset.n === opp));
  document.querySelectorAll("#stages button").forEach(b => b.classList.toggle("on", b.dataset.n === stage));
}

function drawRoster(f = "") {
  $("#roster").innerHTML = DATA[stage].filter(r => r[0].toLowerCase().includes(f.toLowerCase()))
    .map(r => `<button data-n="${r[0]}" title="${r[0]}">${ICONS[r[0]]
      ? `<img src="assets/chars/${ICONS[r[0]]}.png" alt="" loading="lazy">`
      : `<i>${initials(r[0])}</i>`}<span>${r[0]}</span></button>`).join("");
  render();
}
$("#roster").onclick = e => { const b = e.target.closest("button"); if (b) { opp = b.dataset.n; render(); } };

$("#stages").innerHTML = STAGES.map(n =>
  `<button data-n="${n}" ${DATA[n] ? "" : "disabled title='Sin datos aún'"}>${n}</button>`).join("");
$("#stages").onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) { stage = b.dataset.n; drawRoster($("#search").value); } };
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
$("#help").onclick = () => { $("#info").hidden = false; document.querySelector("main").hidden = true; };
$("#back").onclick = () => { $("#info").hidden = true; document.querySelector("main").hidden = false; };

let sk = 0, th = "dark";
try { sk = +localStorage.getItem("skin") || 0; th = localStorage.getItem("theme") || th; } catch (e) {}
document.documentElement.dataset.theme = th;
$("#theme").textContent = th === "light" ? "🌙" : "☀";
setSkin(sk); drawRoster();
