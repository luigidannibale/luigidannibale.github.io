// ---- funzioni pure (testate con node --test) ----
const SECTIONS = ["home", "contatti", "curriculum", "competenze", "istruzione", "percorso"];
// indirizzi del sito vecchio, ancora in giro
const OLD_HASH = { skills: "competenze", education: "istruzione", projects: "istruzione", contacts: "contatti", welcome: "home" };

function ageOn(birthISO, today) {
  const [y, m, d] = birthISO.split("-").map(Number);
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
  return age;
}

function pickLang(saved, browserLang) {
  if (saved === "it" || saved === "en") return saved;
  return !browserLang || /^it\b/i.test(browserLang) ? "it" : "en";
}

function sectionFromHash(hash) {
  const id = (hash || "").replace(/^#/, "");
  if (SECTIONS.includes(id)) return id;
  return OLD_HASH[id] || "home";
}

// posizione della "camera" per ogni sezione: colonna/riga sulla tela 2x3
const CAM = { home: [0, 0], competenze: [1, 0], istruzione: [0, 1], percorso: [1, 1], curriculum: [0, 2], contatti: [1, 2] };

const cvPath = (lang) => "docs/cv-" + lang + ".pdf";

const starsHtml = (n) =>
  '<span class="st" role="img" aria-label="' + n + '/5">' + "★".repeat(n) + "<i>" + "★".repeat(5 - n) + "</i></span>";

const PERIODS = ["sup", "uni", "lav"];
// stelle come numero; le lingue (B2, madrelingua) non hanno stelle e contano 0 nell'ordinamento
const stars = (x) => typeof x[1] === "number" ? x[1] : 0;
// vista per categoria: solo dal 3 in su (lingue sempre), prima quello che uso oggi (al lavoro, o di sempre se senza periodi), poi per stelle
const now = (x) => !x[2] || !!x[2].lav;
const byUse = (list) => list.filter((x) => typeof x[1] !== "number" || x[1] >= 3).sort((a, b) => now(b) - now(a) || stars(b) - stars(a));
// vista percorso: le voci di tutte le categorie usate in quel periodo
const inPeriod = (skills, p) => Object.values(skills).flat().filter((x) => x[2] && x[2][p]).sort((a, b) => stars(b) - stars(a));

if (typeof module !== "undefined") module.exports = { CAM, SECTIONS, PERIODS, ageOn, pickLang, sectionFromHash, cvPath, starsHtml, byUse, inPeriod };

// ---- pagina (solo nel browser) ----
const GDOC = {
  it: "https://docs.google.com/document/d/1EaPq0nKpSG8BRaoHYY94DApZMsTBhDUpLWu2N3aHFWk/edit?usp=sharing",
  en: "https://docs.google.com/document/d/1ULbPWxKS9g8giJHleabBXwyikuT-qT6cy4vcerDG-BE/edit?tab=t.j6yvk32tsq9a"
};
const $ = (s) => document.querySelector(s);
let lang = "it", tab = "langs", byPath = false, anim = false;

function readSaved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
function save(l) { try { localStorage.setItem("lang", l); } catch (e) { /* storage bloccato: pazienza */ } }

function show() {
  const id = sectionFromHash(location.hash);
  document.querySelectorAll("main section").forEach((s) => s.classList.toggle("on", s.id === id));
  document.querySelectorAll(".bar a").forEach((a) => {
    const on = a.getAttribute("href") === "#" + id;
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  const [cx, cy] = CAM[id], canvas = $("#canvas");
  // alla prima posizione la camera salta: si muove solo dopo un click
  document.body.classList.toggle("no-move", !anim || !canvas.style.transform);
  canvas.style.transform = `translate(${-cx * 100}vw,${-cy * 100}vh)`;
}

// ---- schizzi di colore (stile Art Attack), dalla v8 ----
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function splat(color,seed){const r=rng(seed),R=(a,b)=>a+(b-a)*r();let o=`<circle cx="100" cy="100" r="${R(36,46)}"/>`;
  for(let i=0;i<4;i++){const a=R(0,6.28),d=R(10,25);o+=`<circle cx="${100+Math.cos(a)*d}" cy="${100+Math.sin(a)*d}" r="${R(26,38)}"/>`}
  const n=Math.floor(R(6,10));
  for(let i=0;i<n;i++){const a=i/n*6.283+R(-.25,.25),L=R(52,76),w=R(9,17),e=R(11,19),x=100+Math.cos(a)*L,y=100+Math.sin(a)*L;
    o+=`<line x1="100" y1="100" x2="${x}" y2="${y}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${e}"/>`}
  for(let i=0;i<5;i++){const a=R(0,6.28),d=R(84,98);o+=`<circle cx="${100+Math.cos(a)*d}" cy="${100+Math.sin(a)*d}" r="${R(3,8)}"/>`}
  const k=Math.floor(R(1,4));
  for(let i=0;i<k;i++){const x=R(70,130),h=R(40,95),w=R(8,13);o+=`<rect x="${x-w/2}" y="110" width="${w}" height="${h}" rx="${w/2}"/><circle cx="${x}" cy="${110+h}" r="${w*0.85}"/>`}
  o+=`<ellipse class="gl" cx="${R(85,105)}" cy="${R(80,95)}" rx="${R(16,24)}" ry="${R(8,12)}" fill="#fff" opacity=".35" transform="rotate(${R(-35,-10)} 100 90)"/>`;
  return `<svg viewBox="0 0 200 260" width="100%" height="100%" fill="${color}">${o}</svg>`}
const COL={red:"#e3001b",blue:"#2fa4dc",yellow:"#f7e51b",green:"#1e7a0e",orange:"#f28c00",pink:"#c8007a",navy:"#003478"};
const Z={"0,0":[["red",-4,2,46],["blue",74,58,42],["yellow",40,76,20]],"1,0":[["yellow",-2,40,44],["green",78,-6,38],["pink",70,70,26]],"0,1":[["blue",70,-4,44],["orange",-4,60,40],["red",44,82,18]],"1,1":[["green",-4,-2,40],["pink",74,52,46],["yellow",50,80,20]],"0,2":[["orange",72,-2,42],["navy",-6,52,44],["blue",46,82,18]],"1,2":[["pink",-4,0,42],["red",76,50,40],["green",44,80,22]]};

function drawSplats() {
  let sd = 7;
  for (const k in Z) {
    const [cx, cy] = k.split(",").map(Number);
    for (const [c, x, y, sz] of Z[k]) {
      const d = document.createElement("div");
      d.className = "splat";
      d.style.cssText = `left:${cx * 100 + x}vw;top:${cy * 100 + y}vh;width:${sz}vmin;height:${sz * 1.3}vmin`;
      d.innerHTML = splat(COL[c], sd += 11);
      $("#canvas").appendChild(d);
    }
  }
  document.body.classList.add("gloss");
}

// "and be stylish": spegne le animazioni; riaccese fanno un giro delle sezioni (~5 s) e tornano dove eri
let touring = false;
function setAnim(on) {
  anim = on;
  const b = $("#stylish");
  b.setAttribute("aria-pressed", on);
  b.classList.toggle("on", on);
}
async function toggleStylish() {
  if (touring) return;
  setAnim(!anim);
  if (!anim) return show();
  touring = true;
  const back = sectionFromHash(location.hash), root = document.documentElement;
  root.style.setProperty("--dur", ".65s");
  const seq = ["home", "competenze", "istruzione", "percorso", "curriculum", "contatti", back];
  for (let i = 0; i < seq.length; i++) {
    location.replace("#" + seq[i]); // replace: il giro non riempie la cronologia
    await new Promise((r) => setTimeout(r, i < seq.length - 1 ? 700 : 650));
  }
  root.style.removeProperty("--dur");
  touring = false;
}

const tabKeys = () => byPath ? PERIODS : Object.keys(T[lang].skills);

const lvHtml = (s) => typeof s === "number" ? starsHtml(s) : s ? `<span class="lv">${s}</span>` : "";
const skLi = (n, s, tip, badges = "") => tip
  ? `<li tabindex="0"><span>${n} <em class="i" aria-hidden="true">i</em>${badges}</span>${lvHtml(s)}<div class="tip" role="tooltip">${tip}</div></li>`
  : `<li><span>${n}</span>${lvHtml(s)}</li>`;

function renderSkills() {
  const t = T[lang], ui = t.ui, labels = byPath ? ui.periods : ui.tabs;
  $("#skView").setAttribute("aria-pressed", byPath);
  $("#skLegend").textContent = byPath ? ui.skLegendPath : ui.skLegend;
  $("#tabs").innerHTML = tabKeys().map((k) =>
    `<button type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-controls="skPanel" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}">${labels[k]}</button>`).join("");
  $("#skPanel").setAttribute("aria-labelledby", "tab-" + tab);
  $("#skList").innerHTML = byPath
    ? inPeriod(t.skills, tab).map(([n, s, per]) => skLi(n, s, per[tab])).join("")
    : byUse(t.skills[tab]).map(([n, s, per = {}, quip]) => {
      const ps = PERIODS.filter((p) => per[p]);
      const tip = ps.map((p) => `<b>${ui.periods[p]}</b> · ${per[p]}`).concat(quip ? [`<i>${quip}</i>`] : []).join("<br>");
      return skLi(n, s, tip, ps.map((p) => ` <small class="pd">${ui.periods[p]}</small>`).join(""));
    }).join("");
}

function strip(name, imgs) {
  if (!imgs.length) return "";
  return '<div class="strip">' + imgs.map((src, i) => {
    const u = encodeURI(src);
    return `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${name} ${i + 1}" loading="lazy"></a>`;
  }).join("") + "</div>";
}

function projHtml(p) {
  const m = MEDIA[p.id];
  const title = m.link ? `<a href="${m.link}" target="_blank" rel="noopener"><b>${p.name}</b></a>` : `<b>${p.name}</b>`;
  const extra = (m.links || []).map((u) => ` · <a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>`).join("");
  return `<div class="proj">${title}${extra}<p>${p.text}</p>${strip(p.name, m.imgs)}</div>`;
}

function render(l) {
  lang = l;
  const t = T[l], ui = t.ui;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = ui[e.dataset.t]; });
  $("#age").textContent = ageOn("2002-12-16", new Date());
  $("#aboutText").innerHTML = ui.aboutText.map((p) => `<p>${p}</p>`).join("");
  renderSkills();
  $("#school").innerHTML = t.school.map((s) =>
    `<div class="row"><b>${s.title}</b> · ${s.place}<br><small>${s.when}</small><p class="deg">${s.degree}</p>` +
    (s.certs ? `<p class="cert"><b>${ui.certTitle}</b><br>${s.certs.join(" · ")}</p>` : "") + "</div>").join("");
  $("#study").innerHTML = t.projects.study.map(projHtml).join("");
  $("#style").innerHTML = t.projects.style.map(projHtml).join("");
  $("#journey").innerHTML = t.journey.map((j) =>
    `<li><span class="when">${j.when}</span><b>${j.title}</b><div class="fact">${j.fact}</div><div class="learn"><strong>${ui.learn} · </strong>${j.learn}</div></li>`).join("");
  renderCv();
}

function renderCv() {
  const l = lang, path = cvPath(l), dl = $("#cvDl"), box = $("#cvBox");
  const missing = () => {
    if (l !== lang) return; // nel frattempo è cambiata lingua
    dl.hidden = true;
    box.innerHTML = `<div class="cvph"><span>${T[l].ui.cvMissing}</span><a class="btn" href="${GDOC[l]}" target="_blank" rel="noopener">${T[l].ui.cvGdoc}</a></div>`;
  };
  missing();
  fetch(path, { method: "HEAD" }).then((r) => {
    if (!r.ok) return missing();
    if (l !== lang) return;
    dl.href = path; dl.hidden = false;
    box.innerHTML = `<iframe src="${path}" title="${T[l].ui.n_cv}"></iframe>`;
  }).catch(missing);
}

function init() {
  render(pickLang(readSaved(), navigator.language));
  $("#lang").onclick = () => { const l = lang === "it" ? "en" : "it"; save(l); render(l); };
  $("#skView").onclick = () => { byPath = !byPath; tab = tabKeys()[0]; renderSkills(); };
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (b) { tab = b.dataset.tab; renderSkills(); $("#tab-" + tab).focus(); }
  });
  $("#tabs").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const keys = tabKeys(), i = keys.indexOf(tab);
    tab = keys[(i + (e.key === "ArrowRight" ? 1 : keys.length - 1)) % keys.length];
    renderSkills(); $("#tab-" + tab).focus();
  });
  drawSplats();
  setAnim(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  $("#stylish").onclick = toggleStylish;
  addEventListener("hashchange", show);
  show();
}

if (typeof document !== "undefined") init();
