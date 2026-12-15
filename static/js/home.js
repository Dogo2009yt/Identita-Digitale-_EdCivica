const phrases = ["Benvenuto", "Benvenuti", "Benvenuta", "Welcome", "*********"];

const testoBenvenuto = document.getElementById("testoBenvenuto");
let phraseIndex = 0,
  charIndex = 0,
  deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  testoBenvenuto.textContent = phrase.slice(0, charIndex);

  if (!deleting) {
    if (charIndex < phrase.length) {
      charIndex++;
      setTimeout(type, 70);
    } else {
      deleting = true;
      setTimeout(type, 2000); // pausa alla fine della frase
    }
  } else {
    if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 40);
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 400);
    }
  }
}
type();
