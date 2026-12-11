let attuale = 0;
const titolo = document.getElementById("titolo");
const argomento = document.getElementById("argomento");
const testo = document.getElementById("testo");
const domanda = document.getElementById("domanda");
const input = document.getElementById("risposta");
const errore = document.getElementById("errore");

titolo.textContent = scene[attuale].titolo;
argomento.textContent = scene[attuale].argomento;
testo.textContent = scene[attuale].testo;
domanda.textContent = scene[attuale].domanda;

document.getElementById("modulo").onsubmit = (evento) => {
  evento.preventDefault();
  if (input.value.trim().toLowerCase() === scene[attuale].soluzione) {
    attuale++;
    titolo.textContent = scene[attuale].titolo;
    argomento.textContent = scene[attuale].argomento;
    testo.textContent = scene[attuale].testo;
    domanda.textContent = scene[attuale].domanda;
    errore.textContent = "";
    input.value = "";
  } else {
    errore.textContent = "Sbagliato, riprova.";
  }
};

document.getElementById("inizia").onclick = () => {
  document.getElementById("intro").hidden = true;
  document.getElementById("quiz").hidden = false;
};