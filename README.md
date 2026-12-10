# Radio Toolbox

An offline field-reference dashboard for the Xiegu G90, Baofeng DM32 running DM32-nxdn-p25, BTECH UV-PRO, Icom IC-2730, and Radioddity DB25.

## Open offline

Keep this folder intact and open `index.html` in a desktop browser. The dashboard uses local HTML, CSS, and JavaScript and needs no installation or server. On a device whose file viewer does not run local JavaScript, serve the folder from a local HTTP server and open it in a browser.

Each radio has an illustrated front-panel control map, field programming steps, operating tips, and a manual tab. The control maps are schematic and depict the major controls. Firmware and regional variants can change programming steps.

## Add manuals

Manufacturer PDFs are not included. To make a permanent offline copy, put a PDF in the `manuals` folder with the corresponding name:

| Radio | Filename |
| --- | --- |
| Xiegu G90 | `g90.pdf` |
| Baofeng DM32 | `dm32.pdf` |
| BTECH UV-PRO | `uvpro.pdf` |
| Icom IC-2730 | `ic2730.pdf` |
| Radioddity DB25 | `db25.pdf` |

Use **Open saved PDF** on the relevant radio page. **Choose local PDF** previews a PDF for the current session. Use the link above the preview if your browser opens PDFs in a separate viewer. Each page also includes a short quick reference and an online source link.

The DB25 page assumes the analog Radioddity DB25. The DM32 notes use the [upstream custom firmware documentation](https://github.com/donttellmeimcute/DM32-nxdn-p25). Check your installed build before relying on its menu paths.

## Install on Android or iPhone

Publish the web files to an HTTPS static host, keeping the icons and relative paths intact. Open the hosted `index.html` URL on the phone. A desktop `file://` copy still works as above. For local PWA development, browsers also allow a server on `localhost`.

1. **Android:** In Chrome, use **Install app** or **Add to Home screen** from the browser menu.
2. **iPhone:** In Safari, use **Share → Add to Home Screen**. Enable **Open as Web App** if Safari displays that option.
3. Open the new Home Screen icon while online. In **Field checklist**, wait for **Radio guides ready offline**. Add PDFs from each radio’s **Manual** tab inside the installed app. The checklist shows which radios have saved PDFs.
4. Turn on airplane mode and verify that the dashboard and saved PDFs open. If the inline PDF view is limited on your phone, use **Open PDF** or **Save a copy** to keep a backup in Files.

The first online launch caches the guides, icons, diagrams, and interface. Imported PDFs are stored locally in the app's browser storage and are never uploaded. Keep the source PDFs in Files. Clearing browser or app data can remove the offline cache and imported PDFs. Import manuals separately on each device or browser profile. The online manufacturer links still require internet access.

When updating the files on the host, increment the cache version in `sw.js`. Close open copies of the toolkit to let the updated worker activate.
