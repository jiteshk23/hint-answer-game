# Hint & Answer PWA

## Deploy once (requires internet for initial installation)
This folder contains a static Progressive Web App. Host the contents over HTTPS.

### Easiest: GitHub Pages
1. On GitHub, create a new public repository, e.g. `hint-answer-game`.
2. Upload **all five files** in this folder to the repository root:
   - `index.html`
   - `manifest.webmanifest`
   - `service-worker.js`
   - `icon-192.png`
   - `icon-512.png`
3. Open repository Settings → Pages.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Open the HTTPS URL it gives you, e.g. `https://YOUR-USERNAME.github.io/hint-answer-game/`.

### Install on iPhone
1. Open that HTTPS URL in **Safari** (not an in-app browser).
2. Wait a few seconds while the app shell is cached. Keep the page open until it has loaded.
3. Tap Safari's Share button (square with upward arrow).
4. Scroll down and tap **Add to Home Screen**.
5. Optionally enable **Open as Web App**, then tap Add.
6. Launch **Hint Game** from the new Home Screen icon once while online. After the first successful load, test Airplane Mode.

## Playing
- Open Hint Game from the Home Screen.
- Add players and upload a JSON quiz file using the file picker.
- Game play and score/progress saving are local to this browser installation.
- The uploaded JSON is not uploaded to the hosting website.

## Notes
- HTTPS is required for service workers and installability.
- The first visit/install needs internet. The app shell is cached for offline use.
- Local game session state is stored in the browser's local storage. It is not synchronized across devices.
- Do not delete Safari website data if you want to preserve a saved session.
