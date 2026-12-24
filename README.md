# mpy file

**English** | [Italiano](LEGGIMI.md)

Installable web app for Android to manage the files of a MicroPython board over a USB cable, no computer needed. Tested on the **Melopero Sensei**.

App: https://flavioscutti.github.io/mpy-file/mpy-file.html

<!--
IMAGE 1 (top image, the most important one): the app's main screen open on the phone, connected to the board,
with the Images tab and the preview of a screenshot.
Save it as docs/anteprima.png and remove the comment marks around the line below.

![mpy file](docs/anteprima.png)
-->

## What it does

- **Images tab** ("Immagini"): the screenshots (`.bmp`) the board saves with A+B. You can view them (View), save them to the phone (Salva), delete them, or save them all at once (Salva tutte).
- **Files tab** ("File"): all the files and folders on the board. Enter a folder with "Apri" and go back with "Indietro". Files are downloaded with "Scarica"; files and folders are deleted with "Elimina" (deleting a folder also deletes its contents). "Upload" sends a file from the phone into the open folder and replaces a file with the same name.
- **Bottom panel** (Files tab only): shows the name of the last file downloaded, uploaded or deleted, with a progress bar. It stays until you close it or start another operation.

<!--
IMAGE 2: the Images tab with a preview open (View) and the progress bar.
Save it as docs/immagini.png and remove the comment marks around the line below.

![Images tab](docs/immagini.png)
-->

<!--
IMAGE 3: the Files tab, inside a folder (for example luxmetro_dati), with the list of files and folders.
Save it as docs/file.png and remove the comment marks around the line below.

![Files tab](docs/file.png)
-->

<!--
IMAGE 4: the bottom panel during a download or an upload, with the file name and the bar.
Save it as docs/pannello.png and remove the comment marks around the line below.

![Bottom panel](docs/pannello.png)
-->

## Requirements

- An **Android phone or tablet with Chrome**. The USB connection uses WebUSB, which exists only in Chrome-based browsers: Firefox and Safari do not have it.
- A USB cable connecting the board to the phone.
- A board running MicroPython firmware with the USB serial port. On the Melopero Sensei this is Melopero's firmware or the recompiled one: screenshots with A+B and the larger file area come with the recompiled firmware.

## Installing

1. Open the app address in Chrome on the phone.
2. Chrome menu (three dots), then **Install app** (or **Add to Home screen**).
3. The mpy file icon appears among your apps. It opens full screen, without the browser bar.

Installation only works from an `https` address, such as GitHub Pages.

<!--
IMAGE 5: the app icon on the phone's Home screen, or the "Install app" entry in Chrome's menu.
Save it as docs/installa.png and remove the comment marks around the line below.

![Installing](docs/installa.png)
-->

## Using it

1. Connect the board to the phone with the cable.
2. Press **Connetti** (Connect) and pick the board in Chrome's list.
3. Choose the tab: **Immagini** (Images) or **File** (Files).
4. **Aggiorna** (Refresh) reloads the list from the board. **Riavvia la scheda** (Restart the board) restarts it to the menu and disconnects the app (press Connetti again to reconnect).

To delete, press **Elimina** (Delete) and then the same button again when it reads **Confermi?** (Confirm?). If you do not press it within 4 seconds the deletion is cancelled.

## Compatible boards

**Tested:** Melopero Sensei.

**Should work (not tested):** boards with MicroPython and native USB serial, for example Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W, other RP2040 and RP2350 boards with MicroPython (XIAO RP2040, Waveshare RP2040-Zero), ESP32-S2 and S3 using the native USB port.

**Requirements:**

- MicroPython, not CircuitPython.
- Native USB serial. Boards with a USB-serial bridge chip (CH340, CP2102, FTDI) are not recognised.
- Standard MicroPython commands (`os`, `binascii`) and enough RAM for 2 KB chunks.
- Chrome on Android, or a browser with WebUSB.

If you try it on another board, let me know and I will add it to the tested ones.

## Good to know

- When you connect, the app stops the program running on the board (as Thonny does), because it has to talk to the interpreter. To get back to the menu use **Riavvia la scheda**, or the RS button.
- File and folder names may only contain letters, digits, spaces and the characters `. _ - /`. Names with other characters are refused.
- Uploads and downloads go in small chunks and check the size at the end: a large file takes a while.
- The Images tab only looks at the `.bmp` files in the board's root folder.
- The interface is in English or Italian: choose with the gear button at the top right.

## Files in this repository

| File | Purpose |
|---|---|
| `mpy-file.html` | the app, all in one file |
| `manifest.webmanifest` | name, colours and icons for installation |
| `sw.js` | service worker: keeps a copy so the app opens without a network (the network always wins, so updates arrive on their own) |
| `icon-192.png`, `icon-512.png` | app icons |
| `icon-maskable-192.png`, `icon-maskable-512.png` | icons for Android, which crops them to a circle or other shapes |

## Updating the app

Upload the changed files to GitHub and wait for Pages to publish them (a few minutes). Anyone with the app installed gets the update the first time it opens with a network connection, without reinstalling. Reinstall only if the icons or the address change.

## Firmware and board apps

The recompiled firmware, the apps for the board (menu, games, File, Level, Angle, Luxmeter, USB Mouse and others) and the build script are in the other repository: <!-- HERE the link to the firmware repository, once it has a name -->

## Author and license

Created by Flavio Scutti, 2026. Released under the [MIT License](LICENSE): you can use, copy, modify and redistribute it, keeping the copyright notice.
