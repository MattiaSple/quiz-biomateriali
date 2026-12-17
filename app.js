"use strict";

const N_DOMANDE = 30;
const DURATA_MS = 30 * 60 * 1000;
const SOGLIA = 18;
const LETTERE = ["A", "B", "C", "D"];
const K_ESAME = "mbs_esame_v1";
const K_STORICO = "mbs_storico_v1";
const K_LEZIONI = "mbs_lezioni_v2";      // vecchio formato: lezioni incluse (solo 1-5)
const K_ESCLUSE = "mbs_lezioni_escluse"; // lezioni tolte: quelle nuove partono attive

const $ = (id) => document.getElementById(id);
const D = DATI.domande;
const L = DATI.lezioni;

let esame = null;      // simulazione in corso
let ultimo = null;     // ultimo risultato mostrato
let tick = null;
let filtro = "wrong";

/* ---------- utilità ---------- */
function load(k, def) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; }
}
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* spazio pieno */ } }
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function mmss(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function show(id) {
  for (const s of document.querySelectorAll(".screen")) s.classList.toggle("hidden", s.id !== id);
  window.scrollTo(0, 0);
}
function chiedi(testo, conferma = "Conferma") {
  return new Promise((res) => {
    $("dialog-text").textContent = testo;
    $("dialog-yes").textContent = conferma;
    $("dialog").classList.remove("hidden");
    const fine = (v) => {
      $("dialog").classList.add("hidden");
      $("dialog-yes").onclick = $("dialog-no").onclick = null;
      res(v);
    };
    $("dialog-yes").onclick = () => fine(true);
    $("dialog-no").onclick = () => fine(false);
  });
}

/* ---------- home ---------- */
function lezioniScelte() {
  let escluse = load(K_ESCLUSE, null);
  if (!Array.isArray(escluse)) {
    const vecchie = load(K_LEZIONI, null);
    escluse = Array.isArray(vecchie) && vecchie.length ? [0, 1, 2, 3, 4].filter((i) => !vecchie.includes(i)) : [];
  }
  const s = L.map((_, i) => i).filter((i) => !escluse.includes(i));
  return s.length ? s : L.map((_, i) => i);
}

function renderHome() {
  const scelte = new Set(lezioniScelte());
  const box = $("lesson-list");
  box.innerHTML = "";
  L.forEach((lz, i) => {
    const b = document.createElement("button");
    b.className = "lesson" + (scelte.has(i) ? " on" : "");
    b.innerHTML = `<span class="check">✓</span><span><span class="l-name">${lz.nome}</span>` +
      `<span class="l-title">${lz.titolo}</span></span>`;
    b.onclick = () => {
      if (scelte.has(i)) { if (scelte.size > 1) scelte.delete(i); } else scelte.add(i);
      save(K_ESCLUSE, L.map((_, j) => j).filter((j) => !scelte.has(j)));
      renderHome();
    };
    box.appendChild(b);
  });
  const pool = D.filter((d) => scelte.has(d.l)).length;
  $("pool-info").textContent = `${pool} domande disponibili nelle lezioni scelte.`;

  const inCorso = load(K_ESAME, null);
  const valido = inCorso && Date.now() - inCorso.start < DURATA_MS;
  $("btn-resume").classList.toggle("hidden", !valido);
  if (inCorso && !valido) finisci(inCorso, true);

  const st = load(K_STORICO, []);
  $("history-card").classList.toggle("hidden", !st.length);
  $("history").innerHTML = st.slice(0, 8).map((r) => {
    const d = new Date(r.t);
    const data = d.toLocaleDateString("it-IT", { day: "2-digit", month: "short" }) + " · " +
      d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
    return `<li><span class="h-date">${data}</span>` +
      `<span class="pill ${r.p >= SOGLIA ? "ok" : "ko"}">${r.p}/${r.n}</span></li>`;
  }).join("");
}

/* ---------- esame ---------- */
function nuovoEsame() {
  const scelte = new Set(lezioniScelte());
  const pool = shuffle(D.map((_, i) => i).filter((i) => scelte.has(D[i].l)));
  const ids = pool.slice(0, N_DOMANDE);
  esame = {
    ids,
    perm: ids.map(() => shuffle([0, 1, 2, 3])),  // 0 = risposta corretta
    risp: ids.map(() => -1),                       // posizione scelta (0-3) o -1
    start: Date.now(),
    cur: 0,
  };
  save(K_ESAME, esame);
  apriEsame();
}

function apriEsame() {
  show("exam");
  $("q-tot").textContent = esame.ids.length;
  history.pushState({ esame: true }, "");
  renderStrip();
  renderDomanda();
  clearInterval(tick);
  tick = setInterval(aggiornaTimer, 250);
  aggiornaTimer();
}

function aggiornaTimer() {
  if (!esame) return;
  const resto = DURATA_MS - (Date.now() - esame.start);
  $("timer").textContent = mmss(resto);
  $("timer").classList.toggle("low", resto < 5 * 60 * 1000);
  if (resto <= 0) chiudiEsame(true);
}

function opzioni(qi, perm) {
  const d = D[qi];
  const testi = [d.ok, ...d.x];
  return perm.map((k) => testi[k]);
}

function renderDomanda() {
  const i = esame.cur;
  const d = D[esame.ids[i]];
  $("q-num").textContent = i + 1;
  $("q-meta").textContent = `${L[d.l].nome} · ${DATI.livelli[d.v]}`;
  $("q-text").innerHTML = d.q;
  const box = $("options");
  box.innerHTML = "";
  opzioni(esame.ids[i], esame.perm[i]).forEach((t, k) => {
    const b = document.createElement("button");
    b.className = "opt" + (esame.risp[i] === k ? " selected" : "");
    b.innerHTML = `<span class="letter">${LETTERE[k]}</span><span>${t}</span>`;
    b.onclick = () => {
      esame.risp[i] = esame.risp[i] === k ? -1 : k;   // ri-tocco = deseleziona
      save(K_ESAME, esame);
      renderDomanda();
      renderStrip();
    };
    box.appendChild(b);
  });
  $("btn-prev").disabled = i === 0;
  $("btn-next").textContent = i === esame.ids.length - 1 ? "Consegna" : "Avanti ›";
  const dot = $("strip").children[i];
  if (dot) dot.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
}

function renderStrip() {
  const s = $("strip");
  if (s.children.length !== esame.ids.length) {
    s.innerHTML = "";
    esame.ids.forEach((_, i) => {
      const b = document.createElement("button");
      b.className = "dot";
      b.textContent = i + 1;
      b.onclick = () => vai(i);
      s.appendChild(b);
    });
  }
  [...s.children].forEach((b, i) => {
    b.classList.toggle("answered", esame.risp[i] >= 0);
    b.classList.toggle("current", i === esame.cur);
  });
}

function vai(i) {
  esame.cur = Math.max(0, Math.min(esame.ids.length - 1, i));
  save(K_ESAME, esame);
  renderDomanda();
  renderStrip();
  window.scrollTo(0, 0);
}

async function consegna() {
  const vuote = esame.risp.filter((r) => r < 0).length;
  const msg = vuote
    ? `Hai ancora ${vuote} domand${vuote === 1 ? "a" : "e"} senza risposta (valgono 0). Consegnare?`
    : "Consegnare la simulazione?";
  if (await chiedi(msg, "Consegna")) chiudiEsame(false);
}

function chiudiEsame(tempoScaduto) {
  if (!esame) return;
  clearInterval(tick);
  const e = esame;
  esame = null;
  finisci(e, false, tempoScaduto);
}

function finisci(e, silenzioso, tempoScaduto = false) {
  localStorage.removeItem(K_ESAME);
  const giuste = e.ids.map((_, i) => e.risp[i] >= 0 && e.perm[i][e.risp[i]] === 0);
  const punti = giuste.filter(Boolean).length;
  const durata = Math.min(DURATA_MS, Date.now() - e.start);
  const st = load(K_STORICO, []);
  st.unshift({ t: Date.now(), p: punti, n: e.ids.length });
  save(K_STORICO, st.slice(0, 30));
  if (silenzioso) return;
  ultimo = { e, giuste, punti, durata, tempoScaduto };
  filtro = "wrong";
  renderRisultato();
  show("result");
}

/* ---------- risultato ---------- */
function renderRisultato() {
  const { e, giuste, punti, durata, tempoScaduto } = ultimo;
  const ok = punti >= SOGLIA;
  $("verdict").className = "verdict " + (ok ? "ok" : "ko");
  $("score").textContent = punti;
  $("score").nextElementSibling.textContent = "/" + e.ids.length;
  $("verdict-text").textContent = ok ? "Superata!" : "Non superata";
  const vuote = e.risp.filter((r) => r < 0).length;
  $("verdict-sub").textContent =
    (tempoScaduto ? "Tempo scaduto · " : `Tempo ${mmss(durata)} · `) +
    `${e.ids.length - punti - vuote} sbagliate, ${vuote} vuote`;

  const per = L.map(() => [0, 0]);
  e.ids.forEach((qi, i) => { per[D[qi].l][1]++; if (giuste[i]) per[D[qi].l][0]++; });
  $("by-lesson").innerHTML = per.map(([g, t], li) => t ? `
    <div class="bl-row"><div class="bl-top"><span>${L[li].nome}</span><span>${g}/${t}</span></div>
    <div class="bar"><i style="width:${(100 * g / t).toFixed(0)}%"></i></div></div>` : "").join("");

  $("f-wrong").classList.toggle("active", filtro === "wrong");
  $("f-all").classList.toggle("active", filtro === "all");
  const items = e.ids.map((qi, i) => {
    if (filtro === "wrong" && giuste[i]) return "";
    const d = D[qi];
    const ops = opzioni(qi, e.perm[i]);
    const giusta = e.perm[i].indexOf(0);
    const r = e.risp[i];
    const cls = giuste[i] ? "" : r < 0 ? "empty" : "wrong";
    const stato = giuste[i] ? "Giusta" : r < 0 ? "Senza risposta" : "Sbagliata";
    let a = "";
    if (r >= 0 && !giuste[i]) a += `<div class="rv-a ko"><b>Tua: ${LETTERE[r]})</b>${ops[r]}</div>`;
    a += `<div class="rv-a ok"><b>${giuste[i] ? "Tua, giusta: " : "Giusta: "}${LETTERE[giusta]})</b>${ops[giusta]}</div>`;
    const cap = L[d.l].capitoli[d.c];
    return `<div class="rv ${cls}"><div class="rv-head"><span>${i + 1}. ${stato}</span>` +
      `<span>${L[d.l].nome} · ${DATI.livelli[d.v]}</span></div>` +
      `<p class="rv-q">${d.q}</p>${a}<div class="rv-e">${d.e}<br><i>Capitolo: ${cap}</i></div></div>`;
  }).join("");
  $("review").innerHTML = items || `<div class="empty-msg">Nessun errore: tutte giuste!</div>`;
}

/* ---------- eventi ---------- */
$("btn-start").onclick = async () => {
  if (load(K_ESAME, null) && !(await chiedi("C'è una simulazione in corso. Iniziarne una nuova?", "Nuova"))) return;
  nuovoEsame();
};
$("btn-resume").onclick = () => { esame = load(K_ESAME, null); if (esame) apriEsame(); };
$("btn-prev").onclick = () => vai(esame.cur - 1);
$("btn-next").onclick = () => (esame.cur === esame.ids.length - 1 ? consegna() : vai(esame.cur + 1));
$("btn-submit").onclick = consegna;
$("btn-quit").onclick = async () => {
  if (await chiedi("Abbandonare la simulazione? Potrai riprenderla dalla Home finché c'è tempo.", "Esci")) {
    clearInterval(tick);
    esame = null;
    show("home");
    renderHome();
  }
};
$("btn-again").onclick = nuovoEsame;
$("btn-home").onclick = () => { show("home"); renderHome(); };
$("f-wrong").onclick = () => { filtro = "wrong"; renderRisultato(); };
$("f-all").onclick = () => { filtro = "all"; renderRisultato(); };

// tasto Indietro di Android: durante l'esame chiede conferma, dalla mappa torna alla Home
window.addEventListener("popstate", () => {
  if (esame) { history.pushState({ esame: true }, ""); $("btn-quit").click(); }
  else if (!$("map").classList.contains("hidden")) { show("home"); renderHome(); }
});

/* ---------- avvio ---------- */
(function hintInstall() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  $("install-hint").textContent = standalone ? "è già installata ✓"
    : ios ? "in Safari tocca Condividi e poi «Aggiungi alla schermata Home»."
    : "nel menu del browser (⋮) scegli «Installa app» o «Aggiungi a schermata Home».";
})();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

renderHome();
show("home");
