# Deploy 22 Studio on a VPS

22 Studio is a **static web app**: HTML, CSS and JavaScript, with no build step and no dependencies. There is no backend, no database and no API key. All the audio work runs in the visitor's browser. Any server that can serve files can host it.

```
app/                      ← the website (this is what gets served, edit it directly)
  index.html, studio.css, favicon.svg
  js/core.js              ← interface helpers, languages, drag and drop
  js/dsp.js               ← tempo and key detection, stem split, time-stretch (also runs as a worker)
  js/sounds.js            ← drum sounds and sampled-style instruments, synthesised in code
  js/engine.js            ← audio engine, synths, 16 effects, offline render
  js/content.js           ← instruments, grooves, chords, loops, 24 songs
  js/project.js           ← project, undo, storage, import, export, recording
  js/shell.js browser.js rack.js pianoroll.js playlist.js mixer.js plugins.js guide.js main.js   ← the interface
Dockerfile, docker-compose.yml, deploy/nginx.conf, deploy/Caddyfile
mockup/                   ← the first design mockup, kept for history (not used by the app)
```

**Use HTTPS.** Playback, import and export work over plain http, but browsers only allow the microphone and MIDI keyboards on a secure address (https or localhost).

---

## Option A: Docker (recommended)

On the VPS (Ubuntu or Debian, 1 vCPU and 512 MB of RAM are enough):

```bash
curl -fsSL https://get.docker.com | sudo sh
```

```bash
git clone --branch claude/great-ride-uvel32 https://github.com/22services/22music.git && cd 22music
```

```bash
sudo docker compose up -d --build
```

The app is now on `http://SERVER_IP:8080`. Check it:

```bash
curl -s http://127.0.0.1:8080/healthz
```

The repository is private, so `git clone` asks for credentials: use a GitHub personal access token (read-only, this repository only) as the password, or a deploy key. If you'd rather not put credentials on the server, copy the files from your computer instead (see "Without git" below).

### HTTPS with your domain (Caddy, automatic certificates)

1. Point the domain's DNS `A` record at the VPS IP.
2. Install Caddy: https://caddyserver.com/docs/install#debian-ubuntu-raspbian
3. Put your domain in `deploy/Caddyfile` (replace `studio.example.com`), then:

```bash
sudo cp deploy/Caddyfile /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

4. Open the firewall for the web only, and keep port 8080 private:

```bash
sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable
```

Note: Docker publishes ports past `ufw`. To keep 8080 reachable only through Caddy, change the port line in `docker-compose.yml` to `"127.0.0.1:8080:80"`.

### Update after a change

```bash
cd 22music && git pull && sudo docker compose up -d --build
```

## Option B: no Docker (nginx directly)

```bash
sudo apt install -y nginx
```

```bash
sudo mkdir -p /var/www/22studio && sudo cp -r app/* /var/www/22studio/
```

Copy `deploy/nginx.conf` to `/etc/nginx/sites-available/22studio` and change `root` to `/var/www/22studio` and `server_name` to your domain. Then enable the site and add HTTPS:

```bash
sudo ln -s /etc/nginx/sites-available/22studio /etc/nginx/sites-enabled/ && sudo rm -f /etc/nginx/sites-enabled/default && sudo nginx -t && sudo systemctl reload nginx
```

```bash
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d your-domain.com
```

## Without git

From your computer, in the repository folder:

```bash
scp -r app deploy Dockerfile docker-compose.yml .dockerignore user@SERVER_IP:~/22music/
```

## Changing the app

Edit the files in `app/`, reload the page, commit. To try it on your computer:

```bash
cd app && python3 -m http.server 8000
```

Then open `http://localhost:8000`. English and French sit side by side in the code: `T('English', 'Français')`.

## Good to know

- **Browsers:** current Chrome, Edge, Firefox and Safari on a computer. It opens on a phone, one window at a time, but it is made for a mouse and a big screen. Automatic tests ran in Chromium only.
- **Language:** French is chosen automatically when the browser is in French. Change it on the start screen or in the logo menu → Language.
- **Privacy and storage:** audio files and projects stay in the visitor's browser (IndexedDB). Nothing is sent to your server. Clearing the browser's site data erases them: use "Save project file" (Ctrl+S) for backups, it includes the audio.
- **Fonts:** the only outside request is Google Fonts (Inter, JetBrains Mono). To remove it, delete the `fonts.googleapis.com` line in `app/index.html`; the app then uses the system font.
- **No accounts:** everybody who has the address can use the app, each with their own projects on their own computer. To restrict it, add a password in Caddy (`basic_auth`).

---

## Prompt for the other Claude chat

Paste this into the chat that has access to your VPS, then answer its questions. Never paste passwords or tokens into a chat: if it needs one, use the server's own prompt for it.

```text
I want to put a static web app called "22 Studio" online on my VPS.

What it is: plain static files (HTML + CSS + JS, no build step), no backend, no database, no environment variables.
It lives in the GitHub repository 22services/22music, branch claude/great-ride-uvel32
(private repository). The website is the app/ folder. The repository already contains:
- Dockerfile (nginx:1.27-alpine serving app/, health check on /healthz)
- docker-compose.yml (publishes container port 80 on host port 8080)
- deploy/nginx.conf (gzip, cache rules, security headers incl. a Content-Security-Policy
  that allows Google Fonts only, and the microphone for this site)
- deploy/Caddyfile (HTTPS reverse proxy to 127.0.0.1:8080)
- DEPLOY.md with the exact steps (Option A Docker + Caddy, Option B plain nginx + certbot).

Please:
1. Ask me for: the VPS OS and version, how you can reach it (SSH user/host), the domain name
   I want to use, and whether Docker is already installed. Do not ask me to paste secrets
   in the chat.
2. Follow DEPLOY.md Option A (Docker + Caddy). Bind the container to 127.0.0.1:8080 so only
   Caddy is public, and open only ports 22, 80 and 443 in the firewall.
3. Check that https://MY-DOMAIN/ loads, that https://MY-DOMAIN/healthz returns "ok",
   and that the certificate is valid.
4. Tell me how to update the site later (git pull + docker compose up -d --build) and how
   to roll back (git checkout the previous commit, then rebuild).
Explain each command before running it, and stop to ask me before anything that deletes
data or changes SSH settings.
```
