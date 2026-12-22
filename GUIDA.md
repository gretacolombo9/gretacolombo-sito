# Guida al sito gretacolombo.it

## Uso di tutti i giorni (Greta)

Apri l'app Claude, scheda **Code**, scegli la cartella `gretacolombo-sito` e
scrivi quello che vuoi, con parole tue. Per esempio:

- "Aggiorna il progetto all'ultima versione" (scrivilo all'inizio)
- "Cambia il prezzo della prima visita a 90 euro"
- "Sostituisci la foto principale con quella che ti allego"
- "Fammi vedere l'anteprima"
- "Pubblica" (il sito si aggiorna dopo circa un minuto)
- "Annulla l'ultima modifica pubblicata"

Il piano gratuito di Netlify permette circa **20 pubblicazioni al mese**. Fai
più modifiche insieme e poi pubblica una volta sola.

## Preparazione, una volta sola (Greta e Tommy insieme)

### 1. Account (li crea Greta)
1. GitHub: https://github.com/signup
2. Netlify: https://app.netlify.com/signup, scegliendo **Sign up with GitHub**.
3. Web3Forms: https://web3forms.com, inserendo la sua email. La chiave arriva
   per posta: è quella che fa arrivare a lei le richieste dal modulo.
4. Claude con abbonamento Pro.

### 2. Il progetto su GitHub
1. Greta crea un repository **privato** chiamato `gretacolombo-sito`, vuoto
   (senza README).
2. In *Settings → Collaborators* invita `TommasoLambresa`. Tommy accetta.
3. Tommy chiede a Claude di caricare la cartella nel nuovo repository.

### 3. Netlify (account di Greta)
1. *Add new project → Import an existing project → GitHub* e scegli il
   repository.
2. In *Environment variables* aggiungi `VITE_FORM_KEY` con la chiave di
   Web3Forms, poi avvia il deploy.
3. Controlla che l'indirizzo provvisorio `…netlify.app` funzioni.

### 4. Spostare il dominio
1. Tommy, nel suo Netlify: *Domain management*, rimuove `gretacolombo.it`.
2. Greta, nel suo: *Domain management → Add a domain*, inserisce
   `gretacolombo.it`.
3. Su Aruba non si cambia niente. Il certificato HTTPS si rigenera in qualche
   minuto.

Il dominio resta intestato nell'account Aruba di chi l'ha comprato: il rinnovo
si paga lì.

### 5. Il computer di Greta
1. Installa l'app Claude desktop, Git (https://git-scm.com) e Node.js 20 o
   successivo (https://nodejs.org).
2. Nella scheda Code scrivi: "Scarica il mio repository gretacolombo-sito e
   fammi vedere il sito". Si apre il browser per l'accesso a GitHub.
3. Chiedi a Claude: "Configura Git con il mio nome e l'email del mio account
   GitHub".

### 6. Prova finale
1. Greta fa una piccola modifica e la pubblica.
2. Tommy ne fa un'altra e la pubblica.
3. Se Netlify blocca quella di Tommy con il messaggio *Unrecognized Git
   contributor* (può succedere con il piano gratuito), Tommy chiede a Claude di
   spostare la pubblicazione su GitHub Actions.

## Per Tommy
Clona il nuovo repository e lavora lì. La vecchia cartella `wow` resta un
archivio privato: le modifiche fatte lì non arrivano più al sito.
