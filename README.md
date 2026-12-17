# The Automation Lab — website

Simple static website. No build step, no server, no secrets.

## Folder

```
index.html      page
css/style.css   styles
js/main.js      live chat demo + contact form
images/         photos (WebP)
favicon.svg     tab icon
vercel.json     security headers for Vercel
robots.txt
```

## Before going live, change these

1. **index.html** — search `[EMAIL]` and `[PHONE]`, put your real email and number.
2. **js/main.js** — at the top, set `whatsappNumber: '91XXXXXXXXXX'` (digits only).
   The contact form then opens the visitor's own WhatsApp with their message filled in.
   Nothing is sent to any server.
3. "Try live demo" buttons point to the contact section until real demos exist.

## Run locally

Open `index.html` in a browser, or in VS Code use the Live Server extension.

## Deploy on Vercel

1. Push this folder to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo.
3. Framework Preset: **Other**. Build command: empty. Output directory: empty (root).
4. Deploy.

## Security notes

- `vercel.json` adds HTTPS-only (HSTS), a strict Content-Security-Policy,
  no iframes of your site (clickjacking), no MIME sniffing, and camera/mic/location blocked.
- JavaScript uses `textContent` only (no `innerHTML`), so nothing typed can run as code.
- No API keys in this repo. When you add a chatbot backend later, keep its keys in
  Vercel → Settings → Environment Variables, never in code. `.env` is already in `.gitignore`.
- If you later load a script from another site (e.g. a chatbot widget), add that domain
  to `script-src` / `connect-src` in `vercel.json`, or the browser will block it.
