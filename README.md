# World — The Memory Archive

A premium, local-first memory archive for Kuldeep Ambedkar. Add stories, photos, people, places, moods, tags, collections, favourites, and dates, then keep adding memories over time. World includes an editorial home page, slide-out Index navigation, a photo-backed greeting, adjustable profile-photo fit, four complete interface designs, 16 colour palettes, search, timeline, archive, and JSON backup/import.

## Run it privately in a browser

1. Install Python if the `py` command is not already available.
2. Open PowerShell and run:

```powershell
cd "C:\Users\PC\OneDrive\Documents\ChatGPT\New project\smriti-local"
py -m http.server 5173 --bind 127.0.0.1
```

3. Open `http://127.0.0.1:5173` in your browser.
4. Leave PowerShell open while using World. Press `Ctrl+C` to stop the local server.

The server listens only on this computer. Memories and photos stay in that browser profile's IndexedDB. Export a JSON backup regularly from **Settings → Your data**; local browser storage does not sync to another device. Keep backup files private.

## Install the Windows desktop app

Install Node.js 24 LTS, then run these commands in PowerShell:

```powershell
cd "C:\Users\PC\OneDrive\Documents\ChatGPT\New project\smriti-local"
npm install
npm start
```

To make an installer on your PC:

```powershell
npm run pack:win
```

The installer is created in `dist` as `World-Setup-1.2.0.exe`. The installer is unsigned, so Windows SmartScreen may show a publisher warning when opening it. Email/password sign-in is supported in the desktop app. Google and GitHub OAuth buttons are available when World runs in a regular browser because OAuth providers may block sign-in inside embedded app windows.

## Optional accounts

Accounts are optional. Local mode works before Firebase setup and keeps the archive on this device. Firebase Authentication adds email/password, Google, and GitHub sign-in; the signed-in account name appears in the greeting, and each account gets a separate archive **on this device**. Sign-in does not upload or synchronize memories.

1. Create a Firebase project and add a Web app in Firebase Console.
2. Copy its web app `apiKey`, `authDomain`, `projectId`, and `appId` into `firebase-config.js`.
3. In **Authentication → Sign-in method**, enable Email/Password and whichever providers you want.
4. For Google, choose a support email. For GitHub, create an OAuth app, enter its client ID and client secret in Firebase's GitHub provider setup, then copy Firebase's displayed redirect URL into the GitHub OAuth app's callback URL. Firebase documents this callback step in its [GitHub auth setup](https://firebase.google.com/docs/auth/web/github-auth).
5. In Firebase **Authentication → Settings → Authorized domains**, add `localhost` and `127.0.0.1` for local use.
6. Open World again and choose the account icon.

The Firebase web config is public client configuration. Never put a Firebase Admin service-account key or private key in this app or GitHub. If cloud journal sync is added later, set up and review database security rules before storing memories online.

## Publish the repository and build a GitHub release

Create an empty repository on GitHub, then replace `YOUR_GITHUB_USERNAME` below with your GitHub username and use a repository name such as `world-memory-archive`:

```powershell
cd "C:\Users\PC\OneDrive\Documents\ChatGPT\New project\smriti-local"
git init
git add .
git commit -m "Create World memory archive"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/world-memory-archive.git
git push -u origin main
git tag v1.2.0
git push origin v1.2.0
```

Pushing tag `v1.2.0` starts the GitHub Actions workflow in `.github/workflows/release.yml`. It builds the Windows x64 NSIS installer and attaches `World-Setup-1.2.0.exe` to a GitHub Release. The workflow checks that the tag matches the version in `package.json` before publishing.

## Languages and appearance

The language menu has 32 choices: English, Roman Hindi, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Punjabi, Urdu, Malayalam, Kannada, Odia, Assamese, Sanskrit, Nepali, Sinhala, Spanish, French, German, Portuguese, Arabic, Japanese, Chinese, Korean, Russian, Italian, Indonesian, Turkish, Vietnamese, Thai, and Persian. Common navigation and greetings are translated for many choices; any text that has no translation yet falls back to English. Arabic, Urdu, and Persian switch the main app layout to right-to-left.

The four interface designs are Folio, Gallery, Studio, and Journal. They change the page composition, typography, image treatment, card shapes, and spacing. A separate set of 16 palettes changes the colour mood. Profile photos can fill the greeting frame or show the complete image.

## Data and privacy

- World is a static app. It has no custom server or cloud memory database.
- IndexedDB stores archive data in the browser profile or desktop app profile currently in use.
- Firebase, if configured, handles account identity only in this build. It does not store journal content.
- Export and import a JSON backup to move memories between devices or profiles.
- The desktop app starts a small server bound to `127.0.0.1` so browser storage works in Electron. It is not exposed to the network.
