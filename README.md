<p align="center">
  <img width="128" height="128" alt="logo-05-02" src="https://github.com/user-attachments/assets/9338d7bd-d8ac-4424-9749-f466d2933dd2" />
</p>

# mpy file

**English** | [Italiano](LEGGIMI.md)

Installable web app to manage the files of a MicroPython board over a USB cable, from an Android phone (no computer needed) or from a computer with Chrome or Chromium. It has a simple text editor for the files on the board and on the phone or computer, and it writes a new firmware to RP2040 boards. Tested on the **Melopero Sensei**.

App: https://flavioscutti.github.io/mpy-file/mpy-file.html

Source: https://github.com/flavioscutti/mpy-file

<!--
IMAGE 1 (top image, the most important one): the app's main screen open on the phone, connected to the board,
with the Files tab and the preview of a screenshot.
Save it as docs/anteprima.png and remove the comment marks around the line below.

![mpy file](docs/anteprima.png)
-->

## What it does

- **Files tab** ("File"): all the files and folders on the board. Enter a folder with "Apri" and go back with "Indietro". Files are downloaded with "Scarica"; files and folders are deleted with "Elimina" (deleting a folder also deletes its contents). "Upload" sends a file from the phone into the open folder and replaces a file with the same name.
- **Renaming**: tap the name of a file. A box opens with the name, with "Chiudi" (Close) and "Salva" (Save) under it; "Salva" is active only if the name has changed, and a name already used in the folder is refused. The file stays in the same folder; folders cannot be renamed. A file open in the editor follows the new name. Renaming a `.dat` does not rename its `.mpy`: rename it too.
- **Images**: the screenshots (`.bmp`, 24 bit) the board saves with A+B are in the file list like any other file. "Apri" shows a preview at the top of the page and the button turns white and reads "Chiudi": press it to close the preview. "Scarica" downloads the image without opening it.
- **Editor tab**: opens text files, from the board or from the phone or computer, in a simple editor, to change the code. See "Editor tab" below.
- **Bottom panel**: shows the name of the last file downloaded, uploaded or deleted, with a progress bar. It stays until you close it or start another operation.
- **Firmware tab** ("Firmware"): writes a new firmware (a `.uf2` file) to an RP2040 board straight from the phone. See "Writing a firmware" below.

<!--
IMAGE 2: the Files tab with an image preview open: the "Chiudi" button in white and the progress bar.
Save it as docs/immagini.png and remove the comment marks around the line below.

![Image preview](docs/immagini.png)
-->

<!--
IMAGE 2b: the Editor tab with a few files open (the tabs row), the bar (Commenta, Decommenta, line number) and the Chiudi and Salva buttons.
Save it as docs/editor.png and remove the comment marks around the line below.

![Editor](docs/editor.png)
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

<!--
IMAGE 4b: the Firmware tab while writing: the progress bar and the log with the blocks written.
Save it as docs/firmware.png and remove the comment marks around the line below.

![Firmware tab](docs/firmware.png)
-->

## Requirements

- **Android**: a phone or tablet with Chrome. The USB connection uses WebUSB, which exists only in Chrome-based browsers.
- **Computer**: Chrome or Chromium. The connection uses the board's serial port (Web Serial). Tested with Chromium on a Raspberry Pi; Chrome on Windows and macOS should work the same, but it has not been tried.
- Not supported: Firefox, Safari and, on iPhone and iPad, any browser (iOS has neither WebUSB nor Web Serial).
- A USB cable connecting the board to the phone or the computer.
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

1. Connect the board to the phone or the computer with the cable.
2. Press **Connetti** (Connect) and pick the board in Chrome's list. On a computer the list shows the serial ports and is always shown: pick the board's port (on Linux it is `ttyACM0`).
3. Choose the tab: **File** (Files), **Firmware** or **Editor**.
4. **Aggiorna** (Refresh) reloads the list from the board. **Riavvia** (Restart) restarts it to the menu and disconnects the app (press Connetti again to reconnect).
5. While connected the button reads **Disconnetti** (Disconnect): press it to close the connection.

To delete, press **Elimina** (Delete) and then the same button again when it reads **Confermi?** (Confirm?). If you do not press it within 4 seconds the deletion is cancelled.

On a computer, a serial port can be open in one program at a time. Thonny and picocom can be used too, but one at a time with the app: press **Disconnetti** in the app before using them, and close them before pressing Connetti.

## Editor tab

The **Editor** tab is a simple text editor for the files on the board and for the files on the phone or the computer (the "device"). It opens text files (UTF-8), such as `.py`, `.cfg`, `.csv` or `.txt`. Other files, such as images or sound, are refused.

- **A file of the board:** in the File tab press **Apri** (Open) on the file. It opens in the Editor tab. (`.bmp` images open as a preview instead.)
- **A file of the device:** in the Editor tab press **Apri**. The browser asks for the file. This works without the board connected.
- Several files can be open together, one tab each. The tab says where the file is: **Board** (**Scheda** in Italian) for the board, or **Android**, **Linux**, **Windows**, **macOS** or **iOS** for the device. The text stays in memory while the app is open: changing tab loses nothing, and a file that is already open is not read again.
- **Commenta** (Comment) puts a `#` at the start of the selected lines (or of the line where the cursor is). **Decommenta** takes it away.
- **Tab** indents and **Maiusc+Tab** (Shift+Tab) takes the indent away, for one line or for all the selected lines. **Invio** (Enter) starts the new line with the same indent. The indent used is the one the file already has.
- In the bar there is a box for the line number and a box for the text to search; the arrow button works for both (on the box used last) and so does Enter. A line number selects that line. The search finds the next place where the text is, ignoring capitals, and starts again from the top when there are no more.
- **mpy** compiles `.dat` files: see "Compiling to .mpy" below.
- **Salva** (Save) is active only when the file has changed. Press it and then the same button again when it reads **Confermi?**. A file of the board is written to the board, its size is checked, and the app goes back to the File tab. A file of the device is written over the original file where the browser allows it (Chrome on a computer, Chrome 132 or later on Android); otherwise a copy is downloaded, with a new number in the name if the file already exists. The result is written above the text: "salvato" (saved) or "scaricato" (downloaded). After saving, the file stays open in the Editor tab, so that if the code does not work you do not have to open it again.
- **Chiudi** (Close) closes the tab of the file. With changes not saved it asks **Confermi?** first, and the changes are lost. A file of the board goes back to the File tab.

If you disconnect the board, the open files stay open, but saving a file of the board needs the board connected. Deleting a file from the board closes its tab. The editor has no colours or other options, on purpose: it is for small changes to the code.

### Compiling to .mpy

A `.mpy` is a MicroPython program already compiled: the board loads it much faster than the source. The app compiles it itself, with the MicroPython compiler (mpy-cross 1.29.0) running in the browser, with no computer and, for a file on the device, with no board.

It applies to `.dat` files, which here are Python source loaded by a `.py` program with the same name (for example `midi.py`, `midi.dat`, `midi.mpy`). The `.py` program must look for the `.mpy` first and use the `.dat` only if there is no `.mpy`: the app does not add this.

- The **mpy** button next to **Salva** is active only for `.dat` files. It turns on by itself if the `.mpy` is already there.
- **On**: **Salva** writes the `.dat` and then the `.mpy`, overwriting the old one.
- **Off**: **Salva** writes the `.dat` and deletes the `.mpy`, if there is one.
- Turning the button on or off is enough to activate **Salva**, even with no change to the text.
- If the code has an error, the line number and the message are shown, and the old `.mpy` is deleted so that it does not start instead of the new `.dat`.
- For a file on the device, the first time the app asks for the folder that contains it, and remembers it. Where the browser cannot open a folder, the `.mpy` is downloaded.

## Writing a firmware

Android does not show the disk that an RP2040 board offers in boot mode, so the usual way (copying the `.uf2` file onto it) is not possible from the phone. The app talks to the chip's boot loader directly over USB instead.

1. Keep the `.uf2` file of the firmware you want to write, **and the one you have now**: it is how you go back.
2. Connect the board and press **Connetti**. Then, in the Firmware tab, press **Riavvia in modalita boot** (Restart in boot mode). The board restarts in boot mode and the app disconnects. The same button now reads **Disconnetti**: see below.
3. Press **Scegli il firmware (.uf2)** and pick the file. The app checks that it is a valid file for RP2040.
4. Press **Scrivi il firmware** (Write the firmware) and then the same button again when it reads **Confermi?** (Confirm?). Chrome asks to pick the board: choose **RP2 Boot**.
5. The app erases the flash, writes it, reads everything back and compares it with the file. The bar and the log show what is happening, block by block. If everything matches, the board restarts by itself.

**Disconnetti** (Disconnect) is the way out of boot mode without unplugging the cable: it restarts the board as usual, and then you press **Connetti** to go back to the files. If the board is not already known to the app, Chrome asks to pick it (**RP2 Boot**).

**Verifica** (Check) is optional: it connects to the board in boot mode and shows a few bytes read from it, only to see that it answers. It writes nothing.

If something goes wrong, unplug the board and put it in boot mode again from scratch before trying again (the boot loader is in the chip's ROM: a failed write cannot lock the board, and you can always write the old firmware back). Only RP2040 boards can be written for now.

## On a Linux computer: USB permission

On a computer, Chrome or Chromium opens the board's serial port (Web Serial) to manage the files. To **write a firmware**, the app talks to the board in boot mode over USB, and on Linux the browser needs permission to open that device. Without it, Chromium shows `SecurityError: Failed to execute 'open' on 'USBDevice': Access denied`.

You can also write a firmware on a computer without the app: in boot mode the board shows up as a disk (RPI-RP2) and you copy the `.uf2` file onto it, with no rule needed. The app is there because, with that method, you cannot tell what is happening: the window closes and the board restarts. With the app, the bar and the log show every step. If you write the firmware from the app on Linux, the rule below is needed.

The permission is given once, with a udev rule. In a terminal:

```
echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="2e8a", MODE="0666"' | sudo tee /etc/udev/rules.d/99-rp2040.rules
sudo udevadm control --reload-rules
sudo udevadm trigger
```

This creates the file `/etc/udev/rules.d/99-rp2040.rules` with that single line: it lets every user open the USB devices of vendor `2e8a` (Raspberry Pi RP2040 chips). Then unplug the board and plug it in again.

The rule does not touch the board's serial port (`/dev/ttyACM0`), so Thonny and picocom keep working, one at a time with the app: press **Disconnetti** in the app before using them.

## Compatible boards

**Tested:** Melopero Sensei, file management and firmware writing.

**Should work (not tested):** boards with MicroPython and native USB serial, for example Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W, other RP2040 and RP2350 boards with MicroPython (XIAO RP2040, Waveshare RP2040-Zero), ESP32-S2 and S3 using the native USB port.

**Requirements:**

- MicroPython, not CircuitPython.
- Native USB serial. Boards with a USB-serial bridge chip (CH340, CP2102, FTDI) are not recognised.
- Standard MicroPython commands (`os`, `binascii`) and enough RAM for 2 KB chunks.
- Chrome on Android (WebUSB), or Chrome or Chromium on a computer (Web Serial).

If you try it on another board, let me know and I will add it to the tested ones.

## Good to know

- When you connect, the app stops the program running on the board (as Thonny does), because it has to talk to the interpreter. To get back to the menu use **Riavvia**, or the RS button.
- File and folder names may only contain letters, digits, spaces and the characters `. _ - /`. Names with other characters are refused.
- Uploads and downloads go in small chunks and check the size at the end: a large file takes a while.
- Image previews work with 24-bit `.bmp` files, the format of the board's screenshots.
- The interface is in English or Italian: choose with the gear button at the top right. The same panel shows the author, the GitHub address and the license.

## Files in this repository

| File | Purpose |
|---|---|
| `mpy-file.html` | the app |
| `mpy-cross.js` | the MicroPython 1.29.0 compiler for the browser (MIT License, Damien P. George and others), loaded the first time it is needed |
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
