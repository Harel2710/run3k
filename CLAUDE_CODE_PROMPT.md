Paste this into Claude Code, from the folder where you unzipped run3k-offline.zip:

---
This folder is a static web app (my running tracker). Publish it on GitHub Pages under my personal GitHub account:
1. Check which GitHub account git and gh are using (I have more than one on this machine). Use my personal account; ask me if unsure.
2. Create a new public repo called `run3k` under that account, commit all files in this folder to `main`, and push.
3. Turn on GitHub Pages for `main` / root (gh api repos/<user>/run3k/pages -X POST -f "source[branch]=main" -f "source[path]=/").
4. Wait until the site is live, open it to confirm it loads, and give me the URL.
---
