# FlagID – Un viaggio nell'identità digitale

Progetto di **Educazione Civica e TPSIT** · Classe 4ª BI (Informatica) · a.s. 2026/2027

> *Identità digitale: un sito per comunicarla* – sito web realizzato in gruppo per spiegare vantaggi e rischi dell'identità digitale e usato come supporto per l'esposizione orale in classe.

- 🌐 **Sito pubblicato:** https://dogo2009yt.github.io/Identita-Digitale-_EdCivica/
- 📁 **Repository:** https://github.com/Dogo2009yt/Identita-Digitale-_EdCivica

## 👥 Componenti del gruppo

| Nome e cognome | GitHub |
| --- | --- |
| Gilberto Altieri | / |
| Diego Bertoletti | Dogo2009yt |
| Patrick De Pasquale | Masterpat48 |
| Giosuè Tucci | Er_tux23 |

## 🎯 Argomento, target e messaggio chiave

**Argomento.** L'identità digitale, affrontata in sei capitoli, uno per ciascuno degli argomenti proposti nella traccia: SPID e CIE · identità digitale e social network · privacy e dati personali · furto di identità e phishing · reputazione e impronta digitale · sicurezza degli account e autenticazione a due fattori.

**Target.** Persone anziane che si avvicinano per la prima volta a servizi online, SPID/CIE e social network, rappresentate dal protagonista della storia, Pantaleo De Santis, 76 anni, e dai familiari che li aiutano.

**Messaggio chiave.** *«Non bisogna avere paura della tecnologia, ma nemmeno usarla senza pensarci.»*
Lo slogan del sito è: *conoscere la propria identità digitale per proteggerla.*

**Azione finale.** Al termine del percorso il visitatore trova una lista di 8 consigli pratici da mettere in atto (password diverse, autenticazione a due fattori, controllo dei link, impostazioni della privacy, aggiornamenti…).

### Fatti e proposte

Il sito distingue ciò che esiste da ciò che è solo un'ipotesi: l'idea di rendere SPID o CIE obbligatori per iscriversi ai social network (capitolo 2) è presentata come **ipotesi in discussione, non come regola in vigore**, con i suoi pro (meno profili falsi, più responsabilità) e contro (perdita di anonimato, privacy).

## ⚙️ Funzionalità del sito

- **Pagina iniziale** con introduzione e pulsante per avviare il percorso.
- **Storia interattiva a 6 capitoli** (`pages/quiz.html`): per ogni capitolo un racconto con esempio concreto, vantaggi e rischi, e una domanda finale.
- **Quiz con punteggio:** la risposta si scrive; ogni capitolo assegna 100, 75, 50, 25 o 0 punti in base al numero di errori. Un **indizio** costa 30 punti.
- **Barra di progresso** e punteggio sempre visibili durante il percorso.
- **Epilogo con lista** di 8 consigli di sicurezza, generata da JavaScript a partire dai dati in `scene.js`.
- Pagine **About** e **Chi siamo**.
- Layout **responsive** (telefono, tablet, computer).
- Il sito **non raccoglie alcun dato personale**: le risposte restano nel browser e non vengono salvate né inviate.

## 🧱 Tecnologie e struttura

HTML, CSS e JavaScript (senza framework), in file separati. Per la barra di navigazione è usato Bootstrap 6 (alpha) da CDN.

```
├── index.html              # pagina iniziale
├── pages/
│   ├── quiz.html           # storia interattiva e quiz
│   ├── about.html
│   └── chisiamo.html
├── static/
│   ├── css/                # style.css (comune), quiz.css, sottopagine.css
│   ├── js/
│   │   ├── home.js         # animazione di benvenuto
│   │   ├── scene.js        # contenuti: capitoli, domande, soluzioni, consigli
│   │   └── quiz.js         # logica del quiz, punteggio, indizi, checklist
│   └── img/
└── Traccia.md              # traccia assegnata
```

I contenuti (testi, domande, soluzioni, consigli) sono separati dal codice in `scene.js`: per modificare o aggiungere un capitolo non serve toccare la logica.

**Per provarlo in locale:** scaricare il repository e aprire `index.html` nel browser (serve connessione per Bootstrap).

## 🛠️ Suddivisione del lavoro

| Componente | Contributo |
| --- | --- |
| Gilberto Altieri | Progettazione grafica dell'intero lavoro |
| Diego Bertoletti | Logica e grafica quiz, aiuto a Patrick |
| Patrick De Pasquale | Logica e grafica pagina index, about e chi siamo, aiuto a Diego |
| Giosuè Tucci | Contenuto dell'intero sito e aiuto a Gilberto |

## 📚 Fonti consultate


- SPID – https://www.spid.gov.it
- Carta d'Identità Elettronica (CIE) – https://www.cartaidentita.interno.gov.it
- AgID, Agenzia per l'Italia Digitale – https://www.agid.gov.it
- CERT-AGID (campagne di phishing) – https://cert-agid.gov.it
- Dispense fornite dai professori

## 🤖 Uso dell'intelligenza artificiale

**Strumenti usati:** Claude (Anthropic), ChatGPT, Kimi e DeepSeek

**Per cosa:**
- Revisione del repository rispetto alla traccia, con elenco degli errori da correggere;
- Suggerimenti per la checklist dinamica dei consigli;
- Correzione del layout responsive di;
- Stesura della bozza di questo README;
- Aiuto nella scrittura dei contenuti

**Prompt principali:**
- *«Guarda dentro questa repo, leggi il file traccia.md e poi tutti gli altri file, dimmi cosa sistemare in modo che sia giusto per la traccia data dalla prof»*
- *«Come posso fare una checklist dinamica per i consigli?»*
- *«Sistemi il responsive in quiz.css»*

**Cosa abbiamo controllato:** Tutto quello scritto da strumenti generativi è stato controllato e testato a mano 

## 📄 Licenza

Il codice è distribuito con licenza GNU GPL v3 (vedi `LICENSE`).
