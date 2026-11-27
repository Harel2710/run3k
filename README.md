# 3K — offline iPhone app

Static web app (no build step). Runs offline once installed on the iPhone home screen.

Files: index.html (the app), sw.js (offline cache), manifest.webmanifest + icon-*.png (home-screen app), seed.json (training data up to 28 Nov 2026, loaded once on first open).

## Host on GitHub Pages
1. Create a public repo (e.g. `run3k`) and push these files to the root of `main`.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. App URL: `https://<user>.github.io/<repo>/`

## Install on iPhone
Open the URL in Safari → Share → Add to Home Screen → open it once while online.

## Updating the app later
Replace index.html, bump `CACHE` in sw.js (e.g. run3k-v4), push. The phone picks it up on the next open with internet. Data stays on the phone.

## Getting Claude's critique on a run
After you save a run, tap **Ask Claude** in the toast (also on the day card and in History). It copies the run, the planned session for that day, the target pace and your last few runs, ready to paste into your workout chat with Claude. Optional: put that chat's link in History → Settings, and the button opens the chat too.

To change the plan itself, bring Claude's suggestions to Claude Code in this folder: the plan lives in `index.html` (`buildPlan`).
