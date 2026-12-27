<p align="center">
  <img width="128" height="128" alt="logo-05-02" src="https://github.com/user-attachments/assets/9338d7bd-d8ac-4424-9749-f466d2933dd2" />
</p>

# mpy file

[English](README.md) | **Italiano**

Pagina web installabile per gestire i file di una scheda MicroPython via cavo USB, da un telefono Android (senza computer) o da un computer con Chrome o Chromium. Ha un semplice editor di testo per i file della scheda e del telefono o computer, e scrive un nuovo firmware nelle schede RP2040. Provata su **Melopero Sensei**.

App: https://flavioscutti.github.io/mpy-file/mpy-file.html

Sorgente: https://github.com/flavioscutti/mpy-file

<!--
IMMAGINE 1 (in cima, la piu importante): la schermata principale dell'app aperta sul telefono, collegata alla scheda,
con la tab File e l'anteprima di uno screenshot.
Salvala come docs/anteprima.png e togli i segni di commento dalla riga qui sotto.

![mpy file](docs/anteprima.png)
-->

## A cosa serve

- **Tab File**: tutti i file e le cartelle della scheda. Si entra in una cartella con Apri e si torna indietro con Indietro. I file si scaricano (Scarica), file e cartelle si eliminano (Elimina: con la cartella va via anche il contenuto). Upload carica un file dal telefono nella cartella aperta, e sostituisce un file con lo stesso nome.
- **Rinomina**: tocca il nome di un file. Si apre una casella con il nome e sotto i tasti Chiudi e Salva; Salva e attivo solo se il nome e cambiato, e un nome gia usato nella cartella viene rifiutato. Il file resta nella stessa cartella; le cartelle non si rinominano. Un file aperto nell'editor segue il nome nuovo. Rinominando un `.dat` il suo `.mpy` non viene rinominato: va rinominato anche quello.
- **Immagini**: gli screenshot (`.bmp`, 24 bit) che la scheda salva con A+B stanno nell'elenco come tutti gli altri file. Apri mostra l'anteprima in alto nella pagina e il tasto diventa bianco e si chiama Chiudi: premilo per chiudere l'anteprima. Scarica scarica l'immagine senza aprirla.
- **Tab Editor**: apre i file di testo, della scheda o del telefono o computer, in un semplice editor, per cambiare il codice. Vedi "Tab Editor" qui sotto.
- **Pannello in basso**: mostra il nome dell'ultimo file scaricato, caricato o eliminato, con la barra di avanzamento. Resta fino a quando lo chiudi o fai un'altra operazione.
- **Tab Firmware**: scrive un nuovo firmware (un file `.uf2`) in una scheda RP2040 direttamente dal telefono. Vedi "Scrivere un firmware" qui sotto.

<!--
IMMAGINE 2: la tab File con l'anteprima di un'immagine aperta: il tasto Chiudi in bianco e la barra di avanzamento.
Salvala come docs/immagini.png e togli i segni di commento dalla riga qui sotto.

![Anteprima immagine](docs/immagini.png)
-->

<!--
IMMAGINE 2b: la tab Editor con alcuni file aperti (la riga dei tab), la barra (Commenta, Decommenta, numero di riga) e i tasti Chiudi e Salva.
Salvala come docs/editor.png e togli i segni di commento dalla riga qui sotto.

![Editor](docs/editor.png)
-->

<!--
IMMAGINE 3: la tab File, dentro una cartella (per esempio luxmetro_dati), con l'elenco di file e cartelle.
Salvala come docs/file.png e togli i segni di commento dalla riga qui sotto.

![Tab File](docs/file.png)
-->

<!--
IMMAGINE 4: il pannello in basso durante un download o un upload, con nome del file e barra.
Salvala come docs/pannello.png e togli i segni di commento dalla riga qui sotto.

![Pannello in basso](docs/pannello.png)
-->

<!--
IMMAGINE 4b: la tab Firmware durante la scrittura: la barra di avanzamento e il log con i blocchi scritti.
Salvala come docs/firmware.png e togli i segni di commento dalla riga qui sotto.

![Tab Firmware](docs/firmware.png)
-->

## Cosa serve

- **Android**: un telefono o tablet con Chrome. Il collegamento USB si fa con WebUSB, che c'e solo nei browser basati su Chrome.
- **Computer**: Chrome o Chromium. Il collegamento usa la porta seriale della scheda (Web Serial). Provato con Chromium su Raspberry Pi; Chrome su Windows e macOS dovrebbe funzionare uguale, ma non e stato provato.
- Non supportati: Firefox, Safari e, su iPhone e iPad, qualsiasi browser (iOS non ha ne WebUSB ne Web Serial).
- Un cavo USB che colleghi la scheda al telefono o al computer.
- Una scheda con il firmware MicroPython che ha la porta seriale USB. Sulla Melopero Sensei e quello di Melopero o quello ricompilato: gli screenshot con A+B e lo spazio per i file piu grande sono del firmware ricompilato.

## Come si installa

1. Apri l'indirizzo dell'app in Chrome sul telefono.
2. Menu di Chrome (i tre puntini), poi **Installa app** (o **Aggiungi a schermata Home**).
3. L'icona mpy file compare tra le app. Si apre a tutto schermo, senza barra del browser.

L'installazione funziona solo da un indirizzo `https`, come quello di GitHub Pages.

<!--
IMMAGINE 5: l'icona dell'app sulla schermata Home del telefono, oppure la voce "Installa app" nel menu di Chrome.
Salvala come docs/installa.png e togli i segni di commento dalla riga qui sotto.

![Installazione](docs/installa.png)
-->

## Come si usa

1. Collega la scheda al telefono o al computer con il cavo.
2. Premi **Connetti** e scegli la scheda nell'elenco di Chrome. Su un computer l'elenco mostra le porte seriali e compare sempre: scegli la porta della scheda (su Linux e `ttyACM0`).
3. Scegli la tab: **File**, **Firmware** o **Editor**.
4. **Aggiorna** rilegge l'elenco dalla scheda. **Riavvia** la fa ripartire dal menu e scollega l'app (per riconnetterti premi di nuovo Connetti).
5. Quando sei connesso il tasto si chiama **Disconnetti**: premilo per chiudere il collegamento.

Per eliminare, premi **Elimina** e poi di nuovo lo stesso tasto quando diventa **Confermi?**. Se non lo premi entro 4 secondi l'eliminazione si annulla.

Su un computer la porta seriale puo essere aperta da un solo programma alla volta. Si possono usare anche Thonny e picocom, ma uno alla volta insieme all'app: prima di usarli premi **Disconnetti** nell'app, e chiudili prima di premere Connetti.

## Tab Editor

La tab **Editor** e un semplice editor di testo per i file della scheda e per i file del telefono o del computer (il "dispositivo"). Apre file di testo (UTF-8), come `.py`, `.cfg`, `.csv` o `.txt`. Gli altri file, come immagini o suoni, vengono rifiutati.

- **Un file della scheda:** nella tab File premi **Apri** sul file. Si apre nella tab Editor. (Le immagini `.bmp` si aprono invece come anteprima.)
- **Un file del dispositivo:** nella tab Editor premi **Apri**. Il browser chiede il file. Funziona anche senza la scheda collegata.
- Si possono tenere aperti piu file insieme, uno per ogni tab. La tab dice dove sta il file: **Scheda** per la scheda, oppure **Android**, **Linux**, **Windows**, **macOS** o **iOS** per il dispositivo. Il testo resta in memoria finche l'app e aperta: cambiando tab non si perde nulla, e un file gia aperto non viene riletto.
- **Commenta** mette un `#` all'inizio delle righe selezionate (o della riga dove sta il cursore). **Decommenta** lo toglie.
- **Tab** fa il rientro e **Maiusc+Tab** lo toglie, per una riga o per tutte le righe selezionate. **Invio** va a capo con lo stesso rientro. Il rientro usato e quello che il file ha gia.
- Nella barra ci sono la casella del numero di riga e la casella del testo da cercare; il tasto con la freccia vale per entrambe (per l'ultima usata), come pure Invio. Il numero seleziona la riga. La ricerca trova il punto successivo in cui c'e il testo, senza distinguere le maiuscole, e quando non ce ne sono altri riparte dall'inizio.
- **mpy** compila i file `.dat`: vedi "Compilare in .mpy" qui sotto.
- **Salva** e attivo solo se il file e cambiato. Premilo e poi di nuovo lo stesso tasto quando diventa **Confermi?**. Un file della scheda viene scritto sulla scheda, se ne controlla la dimensione e l'app torna alla tab File. Un file del dispositivo viene scritto sopra il file originale dove il browser lo permette (Chrome su un computer, Chrome 132 o successivo su Android); altrimenti si scarica una copia, con un numero nel nome se il file esiste gia. L'esito e scritto sopra il testo: "salvato" o "scaricato". Dopo il salvataggio il file resta aperto nella tab Editor, cosi se il codice non funziona non devi riaprirlo.
- **Chiudi** chiude la tab del file. Se ci sono modifiche non salvate chiede prima **Confermi?**, e le modifiche vanno perse. Un file della scheda torna alla tab File.

Se scolleghi la scheda i file aperti restano aperti, ma per salvare un file della scheda serve la scheda collegata. Eliminando un file dalla scheda se ne chiude la tab. L'editor non ha colori o altre opzioni, di proposito: serve per piccole modifiche al codice.

### Compilare in .mpy

Un `.mpy` e un programma MicroPython gia compilato: la scheda lo carica molto piu in fretta del sorgente. L'app lo compila da sola, con il compilatore di MicroPython (mpy-cross 1.29.0) che gira nel browser, senza computer e, per un file del dispositivo, senza scheda.

Vale per i file `.dat`, che qui sono sorgente Python caricato da un programma `.py` con lo stesso nome (per esempio `midi.py`, `midi.dat`, `midi.mpy`). Il programma `.py` deve cercare prima il `.mpy` e usare il `.dat` solo se il `.mpy` non c'e: questo non lo aggiunge l'app.

- Il tasto **mpy** accanto a **Salva** e attivo solo per i file `.dat`. Si accende da solo se il `.mpy` c'e gia.
- **Acceso**: **Salva** scrive il `.dat` e poi il `.mpy`, sopra quello vecchio.
- **Spento**: **Salva** scrive il `.dat` e cancella il `.mpy`, se c'e.
- Basta accendere o spegnere il tasto per attivare **Salva**, anche senza modifiche al testo.
- Se il codice ha un errore compaiono il numero della riga e il messaggio, e il `.mpy` vecchio viene cancellato, per non farlo partire al posto del `.dat` nuovo.
- Per un file del dispositivo la prima volta l'app chiede la cartella che lo contiene, e la ricorda. Dove il browser non permette di aprire una cartella, il `.mpy` viene scaricato.

## Scrivere un firmware

Android non mostra il disco che una scheda RP2040 offre in modalita boot, quindi il modo solito (copiarci sopra il file `.uf2`) dal telefono non si puo fare. L'app parla invece direttamente con il boot loader del chip, via USB.

1. Tieni il file `.uf2` del firmware da scrivere, **e quello che hai adesso**: serve per tornare indietro.
2. Collega la scheda e premi **Connetti**. Poi, nella tab Firmware, premi **Riavvia in modalita boot**. La scheda riparte in modalita boot e l'app si scollega. Lo stesso tasto ora si chiama **Disconnetti**: vedi sotto.
3. Premi **Scegli il firmware (.uf2)** e scegli il file. L'app controlla che sia un file valido per RP2040.
4. Premi **Scrivi il firmware** e poi di nuovo lo stesso tasto quando diventa **Confermi?**. Chrome chiede di scegliere la scheda: scegli **RP2 Boot**.
5. L'app cancella la Flash, scrive, rilegge tutto e lo confronta con il file. La barra e il log mostrano cosa sta succedendo, blocco per blocco. Se tutto coincide la scheda riparte da sola.

**Disconnetti** e il modo di uscire dalla modalita boot senza scollegare il cavo: la scheda riparte come al solito, e poi premi **Connetti** per tornare ai file. Se l'app non conosce gia la scheda, Chrome chiede di sceglierla (**RP2 Boot**).

**Verifica** e facoltativo: si collega alla scheda in modalita boot e mostra alcuni byte letti, solo per vedere che risponde. Non scrive nulla.

Se qualcosa va storto, scollega la scheda e rimettila in modalita boot da capo prima di riprovare (il boot loader sta nella ROM del chip: una scrittura andata male non blocca la scheda, e puoi sempre riscrivere il vecchio firmware). Per ora si scrivono solo schede RP2040.

## Su un computer Linux: permesso USB

Su un computer, Chrome o Chromium apre la porta seriale della scheda (Web Serial) per gestire i file. Per **scrivere un firmware** l'app parla con la scheda in modalita boot via USB, e su Linux il browser ha bisogno del permesso di aprire quel dispositivo. Senza, Chromium mostra `SecurityError: Failed to execute 'open' on 'USBDevice': Access denied`.

Su un computer si puo scrivere un firmware anche senza l'app: in modalita boot la scheda compare come disco (RPI-RP2) e ci si copia sopra il file `.uf2`, senza nessuna regola. L'app c'e perche con quel metodo non si capisce cosa sta succedendo: la finestra si chiude e la scheda riparte. Con l'app la barra e il log mostrano ogni passo. Se scrivi il firmware dall'app su Linux, la regola qui sotto serve.

Il permesso si da una volta sola, con una regola udev. In un terminale:

```
echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="2e8a", MODE="0666"' | sudo tee /etc/udev/rules.d/99-rp2040.rules
sudo udevadm control --reload-rules
sudo udevadm trigger
```

Questo crea il file `/etc/udev/rules.d/99-rp2040.rules` con quell'unica riga: permette a tutti gli utenti di aprire i dispositivi USB del produttore `2e8a` (i chip Raspberry Pi RP2040). Poi scollega la scheda e ricollegala.

La regola non tocca la porta seriale della scheda (`/dev/ttyACM0`), quindi Thonny e picocom continuano a funzionare, uno alla volta insieme all'app: prima di usarli premi **Disconnetti** nell'app.

## Schede compatibili

**Provata:** Melopero Sensei, gestione dei file e scrittura del firmware.

**Dovrebbe funzionare (non provata):** schede con MicroPython e USB seriale nativa, per esempio Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W, altre schede RP2040 e RP2350 con MicroPython (XIAO RP2040, Waveshare RP2040-Zero), ESP32-S2 e S3 con la porta USB nativa.

**Requisiti:**

- MicroPython, non CircuitPython.
- USB seriale nativa. Le schede con chip ponte (CH340, CP2102, FTDI) non vengono riconosciute.
- Comandi standard di MicroPython (`os`, `binascii`) e RAM sufficiente per pezzi da 2 KB.
- Chrome su Android (WebUSB), o Chrome o Chromium su un computer (Web Serial).

Se la provi su un'altra scheda, fammelo sapere e la aggiungo a quelle provate.

## Da sapere

- Quando ti connetti, l'app ferma il programma che sta girando sulla scheda (come fa Thonny), perche deve parlare con l'interprete. Per tornare al menu usa **Riavvia**, oppure il tasto RS.
- I nomi di file e cartelle possono avere solo lettere, cifre, spazio e i segni `. _ - /`. Nomi con altri caratteri vengono rifiutati.
- Upload e download viaggiano a pezzi piccoli e verificano la dimensione alla fine: un file grande richiede un po' di tempo.
- L'anteprima delle immagini funziona con i `.bmp` a 24 bit, il formato degli screenshot della scheda.
- L'interfaccia e in italiano o in inglese: si sceglie con il tasto ingranaggio in alto a destra. Lo stesso pannello mostra l'autore, l'indirizzo GitHub e la licenza.

## File del repository

| File | A cosa serve |
|---|---|
| `mpy-file.html` | l'app |
| `mpy-cross.js` | il compilatore di MicroPython 1.29.0 per il browser (licenza MIT, Damien P. George e altri), caricato la prima volta che serve |
| `manifest.webmanifest` | nome, colori e icone per l'installazione |
| `sw.js` | service worker: tiene una copia per aprire l'app anche senza rete (la rete ha sempre la precedenza, quindi gli aggiornamenti arrivano da soli) |
| `icon-192.png`, `icon-512.png` | icone dell'app |
| `icon-maskable-192.png`, `icon-maskable-512.png` | icone per Android che le ritaglia in cerchio o altre forme |

## Aggiornare l'app

Si caricano su GitHub i file cambiati e si aspetta che Pages li pubblichi (qualche minuto). Chi ha l'app installata la trova aggiornata alla prima apertura con la rete, senza reinstallare. Si reinstalla solo se cambiano le icone o l'indirizzo.

## Firmware e app per la scheda

Il firmware ricompilato, le app per la scheda (menu, giochi, File, Livello, Angolo, Luxmetro, Mouse USB e altre) e lo script di compilazione stanno nell'altro repository: <!-- QUI il collegamento al repository del firmware, quando ha un nome -->

## Autore e licenza

Realizzato da Flavio Scutti, 2026. Rilasciato con licenza [MIT](LICENSE): puoi usarlo, copiarlo, modificarlo e ridistribuirlo, mantenendo l'avviso di copyright.
