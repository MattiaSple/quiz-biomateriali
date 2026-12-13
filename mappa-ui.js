"use strict";
/* ---------- Mappa concettuale (dati in mappa.js) ---------- */

const MAPPA = (function parse(testo) {
  const lezioni = [], byId = {}, all = [];
  let lz = null, cap = null;
  const stack = [];
  for (const riga of testo.split("\n")) {
    if (!riga.trim()) continue;
    if (riga.startsWith("# ")) {
      const [id, nome, titolo] = riga.slice(2).split(" | ").map((s) => s.trim());
      lz = { id, nome, titolo, capitoli: [] };
      lezioni.push(lz);
      continue;
    }
    if (riga.startsWith("## ")) {
      cap = { titolo: riga.slice(3).trim(), nodi: [] };
      lz.capitoli.push(cap);
      stack.length = 0;
      continue;
    }
    const m = riga.match(/^( *)- (.*)$/);
    if (!m) { console.warn("Riga non valida:", riga); continue; }
    const depth = Math.floor(m[1].length / 2);
    let resto = m[2], rel = "";
    const r = resto.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (r) { rel = r[1]; resto = r[2]; }
    const parti = resto.split(" | ");
    const n = { uid: all.length, t: parti[0].trim(), d: "", rel, ids: [], figli: [],
      li: lezioni.length - 1, ci: lz.capitoli.length - 1, conn: new Set(), depth };
    for (const p of parti.slice(1).map((s) => s.trim())) {
      if (p.startsWith("#")) byId[p.slice(1)] = n;
      else if (p.startsWith(">")) n.ids.push(...p.slice(1).trim().split(/\s+/));
      else n.d = p;
    }
    stack.length = depth;
    (depth && stack[depth - 1] ? stack[depth - 1].figli : cap.nodi).push(n);
    stack[depth] = n;
    all.push(n);
  }
  for (const n of all) {
    for (const id of n.ids) {
      const t = byId[id];
      if (!t) { console.warn("Collegamento a id inesistente:", id); continue; }
      if (t !== n) { n.conn.add(t); t.conn.add(n); }
    }
  }
  return { lezioni, byId, all };
})(MAPPA_TESTO);

let mTab = 0;                 // 0 = panoramica, 1..4 = lezioni
const aperti = new Set();     // capitoli aperti, "li-ci"
let ritorno = null;           // nodo da cui si è saltato con un collegamento

const nudo = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const norm = (s) => nudo(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function apriMappa() {
  show("map");
  history.pushState({ mappa: true }, "");
  renderMappa();
}

function renderTabs() {
  const nomi = ["Panoramica", ...MAPPA.lezioni.map((l) => l.nome)];
  $("map-tabs").innerHTML = nomi.map((t, i) =>
    `<button class="m-tab${i === mTab ? " active" : ""}" data-tab="${i}">${t}</button>`).join("");
  const att = $("map-tabs").children[mTab];
  if (att) att.scrollIntoView({ inline: "nearest", block: "nearest" });
}

function renderMappa() {
  renderTabs();
  const q = norm($("map-search").value.trim());
  const body = $("map-body");
  if (q.length >= 2) body.innerHTML = htmlRicerca(q);
  else if (mTab === 0) body.innerHTML = htmlPanoramica();
  else body.innerHTML = htmlLezione(mTab - 1);
  aggiornaRitorno();
}

function chip(t, from) {
  return `<button class="lnk" data-go="${t.uid}"${from != null ? ` data-from="${from}"` : ""}>` +
    `<b>L${t.li + 1}</b><span>${t.t}</span></button>`;
}

function htmlNodo(n) {
  const links = [...n.conn].map((t) => chip(t, n.uid)).join("");
  return `<li class="tn d${Math.min(n.depth, 2)}"><div class="node" id="n${n.uid}">` +
    (n.rel ? `<div class="n-rel">${n.rel}</div>` : "") +
    `<div class="n-title">${n.t}</div>` +
    (n.d ? `<div class="n-desc">${n.d}</div>` : "") +
    (links ? `<div class="n-links">${links}</div>` : "") +
    `</div>` +
    (n.figli.length ? `<ul class="tree sub">${n.figli.map(htmlNodo).join("")}</ul>` : "") +
    `</li>`;
}

function contaNodi(nodi) { return nodi.reduce((s, n) => s + 1 + contaNodi(n.figli), 0); }

function htmlLezione(li) {
  const lz = MAPPA.lezioni[li];
  const tot = lz.capitoli.reduce((s, c) => s + contaNodi(c.nodi), 0);
  let h = `<div class="m-lesson"><div class="m-l-name">${lz.nome}</div><h2>${lz.titolo}</h2>` +
    `<div class="m-l-info">${lz.capitoli.length} capitoli · ${tot} concetti</div>` +
    `<div class="m-l-btns"><button class="btn btn-secondary btn-small2" data-all="1">Apri tutti</button>` +
    `<button class="btn btn-secondary btn-small2" data-all="0">Chiudi tutti</button></div></div>`;
  lz.capitoli.forEach((c, ci) => {
    const key = `${li}-${ci}`, open = aperti.has(key);
    h += `<div class="cap${open ? " open" : ""}">` +
      `<button class="cap-head" data-cap="${key}" aria-expanded="${open}">` +
      `<span class="cap-n">${ci + 1}</span><span class="cap-t">${c.titolo}</span><span class="chev">›</span></button>` +
      (open ? `<ul class="tree top">${c.nodi.map(htmlNodo).join("")}</ul>` : "") + `</div>`;
  });
  return h;
}

function htmlPanoramica() {
  const filo = ["Legame chimico", "Struttura cristallina", "Difetti e diffusione", "Microstruttura",
    "Proprietà", "Scelta del biomateriale"];
  let h = `<div class="card ov-hero"><h3>Il filo del corso</h3><div class="chain">` +
    filo.map((t) => `<span class="c-step">${t}</span>`).join(`<span class="c-arr">→</span>`) +
    `</div><p class="hint">Le caratteristiche (legame, struttura, microstruttura) sono la causa; le proprietà sono l'effetto; ` +
    `la biocompatibilità decide se il materiale si può usare nel corpo.</p></div>`;
  h += `<div class="ov-lessons">` + MAPPA.lezioni.map((lz, i) =>
    `<button class="ov-l" data-tab="${i + 1}"><span class="ov-n">${i + 1}</span><span>` +
    `<span class="ov-t">${lz.titolo}</span><span class="ov-c">${lz.capitoli.map((c) => c.titolo).join(" · ")}</span>` +
    `</span></button>`).join("") + `</div>`;
  h += `<h3 class="sec-title">Fili conduttori tra le lezioni</h3>` +
    `<p class="hint sec-hint">Tocca un concetto per aprirlo nella sua lezione.</p>`;
  for (const f of FILI) {
    const passi = f.passi.map((id) => MAPPA.byId[id]).filter(Boolean);
    h += `<div class="card filo"><h4>${f.t}</h4><p class="hint">${f.d}</p><div class="steps">` +
      passi.map((n) => chip(n)).join(`<span class="s-arr">↓</span>`) + `</div></div>`;
  }
  return h;
}

function htmlRicerca(q) {
  const ris = MAPPA.all.filter((n) => norm(n.t + " " + n.d + " " + n.rel).includes(q));
  if (!ris.length) return `<div class="empty-msg">Nessun concetto trovato.</div>`;
  return `<p class="hint sec-hint">${ris.length} risultat${ris.length === 1 ? "o" : "i"}</p>` +
    ris.slice(0, 80).map((n) => {
      const lz = MAPPA.lezioni[n.li];
      return `<button class="res" data-go="${n.uid}"><span class="res-path">${lz.nome} › ${lz.capitoli[n.ci].titolo}</span>` +
        `<span class="res-t">${n.t}</span>${n.d ? `<span class="res-d">${n.d}</span>` : ""}</button>`;
    }).join("");
}

function vaiNodo(uid, from) {
  const n = MAPPA.all[uid];
  if (!n) return;
  ritorno = from != null ? MAPPA.all[from] : null;
  $("map-search").value = "";
  mTab = n.li + 1;
  aperti.add(`${n.li}-${n.ci}`);
  renderMappa();
  const el = document.getElementById("n" + uid);
  if (!el) return;
  el.scrollIntoView({ block: "center", behavior: "smooth" });
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

function aggiornaRitorno() {
  const b = $("map-return");
  const vis = ritorno && mTab > 0 && !$("map-search").value.trim();
  b.classList.toggle("hidden", !vis);
  if (vis) b.innerHTML = `↩ Torna a <b>${esc(nudo(ritorno.t))}</b>`;
}

/* ---------- eventi ---------- */
$("btn-map").onclick = apriMappa;
$("map-back").onclick = () => history.back();
$("map-search").oninput = () => { ritorno = null; renderMappa(); };
$("map-return").onclick = () => { const r = ritorno; ritorno = null; if (r) vaiNodo(r.uid); };
$("map-tabs").onclick = (e) => {
  const b = e.target.closest("[data-tab]");
  if (!b) return;
  mTab = +b.dataset.tab;
  ritorno = null;
  $("map-search").value = "";
  renderMappa();
  window.scrollTo(0, 0);
};
$("map-body").onclick = (e) => {
  const go = e.target.closest("[data-go]");
  if (go) { vaiNodo(+go.dataset.go, go.dataset.from != null ? +go.dataset.from : null); return; }
  const tab = e.target.closest("[data-tab]");
  if (tab) { mTab = +tab.dataset.tab; ritorno = null; renderMappa(); window.scrollTo(0, 0); return; }
  const cap = e.target.closest("[data-cap]");
  if (cap) {
    const k = cap.dataset.cap;
    if (aperti.has(k)) aperti.delete(k); else aperti.add(k);
    renderMappa();
    return;
  }
  const all = e.target.closest("[data-all]");
  if (all) {
    const li = mTab - 1;
    MAPPA.lezioni[li].capitoli.forEach((_, ci) => {
      if (all.dataset.all === "1") aperti.add(`${li}-${ci}`); else aperti.delete(`${li}-${ci}`);
    });
    renderMappa();
  }
};

$("map-info").textContent =
  `${MAPPA.all.length} concetti in ${MAPPA.lezioni.reduce((s, l) => s + l.capitoli.length, 0)} capitoli, ` +
  `con i collegamenti tra le lezioni.`;
