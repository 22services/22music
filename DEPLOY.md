# Deploy 22 Studio on a VPS

22 Studio is a **static web app**: HTML, JavaScript and one small library (Preact). There is no backend, no database and no API key. Everything, sound included, runs in the visitor's browser. Any server that can serve files can host it.

```
app/                      ← the website (this is what gets served)
  index.html              ← generated from mockup/Main.dc.html (do not edit by hand)
  runtime.js              ← tiny runtime that renders the template with Preact
  vendor/preact.min.umd.js, vendor/PREACT-LICENSE.txt   (Preact 10.29.8, MIT)
  favicon.svg
mockup/Main.dc.html       ← single source of truth: layout, logic, English and French text
tools/build_app.py        ← rebuilds app/index.html from the mockup (Python 3, no dependencies)
Dockerfile, docker-compose.yml, deploy/nginx.conf, deploy/Caddyfile
```

Tested before delivery: Docker image built and running "healthy"; a real Chromium went through the welcome screen, the tour, FR and EN, playback, the mix sliders and a full WAV render and download (1:51, 44.1 kHz stereo) with no console errors under the security headers below.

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

Edit `mockup/Main.dc.html` (or the interactive mockup), then rebuild the website file:

```bash
python3 tools/build_app.py
```

Commit both files. All English and French text lives in the mockup: every English string goes through `L()`, and French translations are in the `FR` dictionary in the same file.

## Good to know

- **Browsers:** current Chrome, Edge, Firefox and Safari. The layout is a 1440 × 900 desktop studio scaled to the window, so it is not built for phones yet.
- **Language:** French is chosen automatically when the browser is in French. The EN / FR switch in the top bar remembers the choice. The welcome screen shows once per browser, and the **?** button shows it again.
- **Privacy:** nothing is sent to a server. Settings are kept in the browser's `localStorage` (language, "welcome seen"). The only outside request is Google Fonts (Inter, JetBrains Mono). To remove it, self-host the two fonts and delete the `fonts.googleapis.com` link in `mockup/Main.dc.html`, then rebuild.
- **Limits of this version:** it is the mockup turned into a site. There are no user accounts, it cannot import your own audio, stems are not separated by AI, and the demo vocal is synthesized. See `docs/SPEC.md` for the full product.

---

## Prompt for the other Claude chat

Paste this into the chat that has access to your VPS, then answer its questions. Never paste passwords or tokens into a chat: if it needs one, use the server's own prompt for it.

```text
I want to put a static web app called "22 Studio" online on my VPS.

What it is: plain static files (HTML + JS), no backend, no database, no environment variables.
It lives in the GitHub repository 22services/22music, branch claude/great-ride-uvel32
(private repository). The website is the app/ folder. The repository already contains:
- Dockerfile (nginx:1.27-alpine serving app/, health check on /healthz)
- docker-compose.yml (publishes container port 80 on host port 8080)
- deploy/nginx.conf (gzip, cache rules, security headers incl. a Content-Security-Policy
  that allows Google Fonts only)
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
