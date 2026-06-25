# Pocket Reset — mobile (Capacitor)

The cross-platform build of **Pocket Reset**, a free 60-second wellbeing app, by
**Alpha IT Solutions**. Six simple calming activities — breathing, colour focus,
gratitude, a silence timer, bubble pop and tap the dot. No ads, no accounts, fully offline.

This repo is the **React + Vite + Capacitor** version, used to ship the **iOS** app via
Codemagic (the native Android version lives separately in Kotlin/Jetpack Compose).

## Stack
- React 19 + Vite
- Capacitor 8 (iOS)
- Plain CSS (calm navy theme), no UI framework

## Develop
```bash
npm install
npm run dev      # local preview in the browser
npm run build    # production build → dist/
```

## iOS build (Codemagic)
`codemagic.yaml` at the repo root builds and signs the iOS app on a cloud Mac and uploads
the `.ipa` to App Store Connect. It reuses the `template`/`temporra-asc` App Store Connect
API key integration. Codemagic generates the `ios/` project on the Mac, so no Mac is needed
locally. Bundle id: `com.pocketreset`.

See the steps in the project handover notes.

## Project structure
```
src/
  App.jsx              navigation + shake + back handling
  data.js              the six activities
  theme.js             colour palette
  lib/                 haptics + shake hooks
  screens/             Home, Picker, About + the six activities
public/alpha_logo.png  Alpha IT Solutions logo
capacitor.config.json  Capacitor config (appId com.pocketreset)
codemagic.yaml         iOS CI/CD pipeline
```
