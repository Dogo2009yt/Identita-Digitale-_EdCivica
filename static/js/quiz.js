//--- VARIABILI UTENTE ---
let attuale = 0;
let punteggio = 0;
let sbagli = 0;
const punteggi = [100, 75, 50, 25, 0];
const penalitaIndizio = 30;
let richiesto = false;

//--- ELEMENTI PAGINA ---
const titolo = document.getElementById("titolo");
const argomento = document.getElementById("argomento");
const testo = document.getElementById("testo");
const domanda = document.getElementById("domanda");
const input = document.getElementById("risposta");
const errore = document.getElementById("errore");
const indizio = document.getElementById("indizio");
const campoPunteggio = document.getElementById("punteggio");
const vediConsigli = document.getElementById("vediConsigli");

//--- PRIMA ASSEGNAZIONE ---
caricaCapitolo()

//--- INVIO RISPOSTA ---
document.getElementById("modulo").onsubmit = (evento) => {
  evento.preventDefault();
  if (input.value.trim().toLowerCase() === scene[attuale].soluzione) {
    mostraPopupBrillante(sbagli);
    attuale++;
    aggiornaPunteggio();
    caricaCapitolo();
  } else {
    errore.textContent = "Sbagliato, riprova.";
    let audio = new Audio("../static/audio/oof.mp3");
    audio.play().catch(err => console.log("Audio non riprodotto:", err));
    if (sbagli < 4) sbagli++;
  }
};

//--- INTRODUZIONE ---
document.getElementById("inizia").onclick = () => {
  document.getElementById("intro").hidden = true;
  document.getElementById("quiz").hidden = false;
};

//--- RICHIESTA INDIZIO ---
indizio.onclick = () => {
  document.getElementById("descrizioneIndizio").textContent = "INDIZIO: " + scene[attuale].indizio;
  document.getElementById("descrizioneIndizio").hidden = false;
  indizio.textContent = "Indizio già richiesto";
  indizio.disabled = true;
  richiesto = true;
}

//--- AGGIUNTA PUNTI E AGGIORNAMENTO NEL DOM ---
function aggiornaPunteggio() {
  punteggio += punteggi[sbagli];
  sbagli = 0;
  if (richiesto) {
    punteggio -= penalitaIndizio;
    richiesto = false;
  }
  if (punteggio < 0) punteggio = 0;
  campoPunteggio.textContent = punteggio + " Punti";
}

//--- AGGIORNAMENTO DOM PER IL CAPITOLO NUOVO ---
function caricaCapitolo() {
  if (attuale == 6) {
    document.getElementById("quiz").hidden = true;
    document.getElementById("epilogo").hidden = false;
    creaChecklist();
  }
  aggiornaBarra(attuale, 6);
  titolo.textContent = scene[attuale].titolo;
  argomento.textContent = scene[attuale].argomento;
  testo.textContent = scene[attuale].testo;
  domanda.textContent = scene[attuale].domanda;
  errore.textContent = "";
  input.value = "";
  document.getElementById("descrizioneIndizio").hidden = true;
  indizio.textContent = "💡 Indizio (-30 punti)";
  indizio.disabled = false;
}

function aggiornaBarra(completate, totale = scene.length) {
  document.querySelector('#riempimento').style.width = `${completate / totale * 100}%`;
  document.querySelector('.barra').setAttribute('aria-valuenow', completate);
  document.querySelector('#completate').textContent = completate;
}

vediConsigli.onclick = () => {
  creaChecklist();
  document.getElementById("epilogo").hidden = true;
  document.getElementById("consigli").hidden = false;
}

function creaChecklist() {
  document.getElementById("checklist").innerHTML = epilogo.consigli.map(c => `
    <label>
      <strong>${c.titolo}</strong> ${c.testo}
    </label>
  `).join("");
}

//--- POPUP BRILLANTE/GREAT/OK/BAD/BLUNDER ---
function mostraPopupBrillante(sbagli) {
  const tipi = ['brilliant', 'great', 'ok', 'bad', 'blunder'];
  const tipo = tipi[Math.min(sbagli, 4)];

  if (tipo == "brilliant") {
    let audio = new Audio("../static/audio/brilliant_audio.mp3");
    audio.play().catch(err => console.log("Audio non riprodotto:", err));
  } else if (tipo == "ok") {
    let audio = new Audio("../static/audio/mancaQualcosa.mp3");
    audio.play().catch(err => console.log("Audio non riprodotto:", err));
  } else if (tipo == "blunder") {
    let audio = new Audio("../static/audio/emotional_damage.mp3");
    audio.play().catch(err => console.log("Audio non riprodotto:", err));
  } 

  const overlay = document.createElement('div');
  overlay.className = 'brilliant-overlay';

  const popup = document.createElement('div');
  popup.className = 'brilliant-popup';

  const img = document.createElement('img');
  img.src = `../static/img/${tipo}.png`;
  img.alt = tipo;

  const testoPopup = document.createElement('div');
  testoPopup.className = 'brilliant-testo';
  testoPopup.textContent = tipo.toUpperCase() + "\n(" + punteggi[sbagli] + " punti)";

  popup.appendChild(img);
  popup.appendChild(testoPopup);
  overlay.appendChild(popup);
  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.classList.add('brilliant-fade-out');
    setTimeout(() => overlay.remove(), 300);
  }, 1500);
}