# mpy file

[English](README.md) | **Italiano**

Pagina web installabile su Android per gestire i file di una scheda MicroPython via cavo USB, senza computer, e per scrivere un nuovo firmware nelle schede RP2040. Provata su **Melopero Sensei**.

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
- **Immagini**: gli screenshot (`.bmp`, 24 bit) che la scheda salva con A+B stanno nell'elenco come tutti gli altri file. Apri mostra l'anteprima in alto nella pagina e il tasto diventa bianco e si chiama Chiudi: premilo per chiudere l'anteprima. Scarica scarica l'immagine senza aprirla.
- **Pannello in basso**: mostra il nome dell'ultimo file scaricato, caricato o eliminato, con la barra di avanzamento. Resta fino a quando lo chiudi o fai un'altra operazione.
- **Tab Firmware**: scrive un nuovo firmware (un file `.uf2`) in una scheda RP2040 direttamente dal telefono. Vedi "Scrivere un firmware" qui sotto.

<!--
IMMAGINE 2: la tab File con l'anteprima di un'immagine aperta: il tasto Chiudi in bianco e la barra di avanzamento.
Salvala come docs/immagini.png e togli i segni di commento dalla riga qui sotto.

![Anteprima immagine](docs/immagini.png)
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

- Un telefono o tablet **Android con Chrome**. Il collegamento USB si fa con WebUSB, che c'e solo nei browser basati su Chrome: Firefox e Safari non lo hanno.
- Un cavo USB che colleghi la scheda al telefono.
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

1. Collega la scheda al telefono con il cavo.
2. Premi **Connetti** e scegli la scheda nell'elenco di Chrome.
3. Scegli la tab: **File** o **Firmware**.
4. **Aggiorna** rilegge l'elenco dalla scheda. **Riavvia la scheda** la fa ripartire dal menu e scollega l'app (per riconnetterti premi di nuovo Connetti).

Per eliminare, premi **Elimina** e poi di nuovo lo stesso tasto quando diventa **Confermi?**. Se non lo premi entro 4 secondi l'eliminazione si annulla.

## Scrivere un firmware

Android non mostra il disco che una scheda RP2040 offre in modalita boot, quindi il modo solito (copiarci sopra il file `.uf2`) dal telefono non si puo fare. L'app parla invece direttamente con il boot loader del chip, via USB.

1. Tieni il file `.uf2` del firmware da scrivere, **e quello che hai adesso**: serve per tornare indietro.
2. Collega la scheda e premi **Connetti**. Poi, nella tab Firmware, premi **Riavvia in modalita boot**. La scheda riparte in modalita boot e l'app si scollega.
3. Premi **Scegli il firmware (.uf2)** e scegli il file. L'app controlla che sia un file valido per RP2040.
4. Premi **Scrivi il firmware** e poi di nuovo lo stesso tasto quando diventa **Confermi?**. Chrome chiede di scegliere la scheda: scegli **RP2 Boot**.
5. L'app cancella la Flash, scrive, rilegge tutto e lo confronta con il file. La barra e il log mostrano cosa sta succedendo, blocco per blocco. Se tutto coincide la scheda riparte da sola.

**Verifica** e facoltativo: si collega alla scheda in modalita boot e mostra alcuni byte letti, solo per vedere che risponde. Non scrive nulla.

Se qualcosa va storto, scollega la scheda e rimettila in modalita boot da capo prima di riprovare (il boot loader sta nella ROM del chip: una scrittura andata male non blocca la scheda, e puoi sempre riscrivere il vecchio firmware). Per ora si scrivono solo schede RP2040.

## Schede compatibili

**Provata:** Melopero Sensei, gestione dei file e scrittura del firmware.

**Dovrebbe funzionare (non provata):** schede con MicroPython e USB seriale nativa, per esempio Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W, altre schede RP2040 e RP2350 con MicroPython (XIAO RP2040, Waveshare RP2040-Zero), ESP32-S2 e S3 con la porta USB nativa.

**Requisiti:**

- MicroPython, non CircuitPython.
- USB seriale nativa. Le schede con chip ponte (CH340, CP2102, FTDI) non vengono riconosciute.
- Comandi standard di MicroPython (`os`, `binascii`) e RAM sufficiente per pezzi da 2 KB.
- Chrome su Android, o un browser con WebUSB.

Se la provi su un'altra scheda, fammelo sapere e la aggiungo a quelle provate.

## Da sapere

- Quando ti connetti, l'app ferma il programma che sta girando sulla scheda (come fa Thonny), perche deve parlare con l'interprete. Per tornare al menu usa **Riavvia la scheda**, oppure il tasto RS.
- I nomi di file e cartelle possono avere solo lettere, cifre, spazio e i segni `. _ - /`. Nomi con altri caratteri vengono rifiutati.
- Upload e download viaggiano a pezzi piccoli e verificano la dimensione alla fine: un file grande richiede un po' di tempo.
- L'anteprima delle immagini funziona con i `.bmp` a 24 bit, il formato degli screenshot della scheda.
- L'interfaccia e in italiano o in inglese: si sceglie con il tasto ingranaggio in alto a destra.

## File del repository

| File | A cosa serve |
|---|---|
| `mpy-file.html` | l'app, tutta in un file |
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
