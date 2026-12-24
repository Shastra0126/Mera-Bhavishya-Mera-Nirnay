# मेरा भविष्य, मेरा निर्णय — Deployment Guide
# Mera Bhavishya, Mera Nirnay — GitHub → Render → Domain

This is a static site (HTML, CSS and JavaScript only). It needs no build step, server, database or login.

## 1. Before publishing (required checks)

- Confirm with the Directorate / NIC that the portal may be published, and under which domain.
- Verify current rules before launch: examination dates, eligibility, fees, scholarships and every official link (`js/data.js`, `js/tree-career-extras.js`, `js/tree-studio-*.js`).
- Use the approved emblem only. The emblem file is `assets/logos/haryana-emblem.png`.
- Do not add student names, photographs or row-level feedback. Public feedback shows only the aggregate total (129 responses).

## 2. Upload to GitHub

1. Create a new repository on GitHub, for example `mera-bhavishya-mera-nirnay`. Keep it **Public** (Render's free static hosting reads public repos) or connect a private repo in Render.
2. Unzip the delivery file and open the folder. Upload **all of its contents** to the repository root. Do not upload a folder inside a folder: `index.html` must be at the top level of the repository.
3. Commit with the message `Launch: Mera Bhavishya Mera Nirnay portal`.

Command-line option:

```bash
cd mera-bhavishya-mera-nirnay
git init -b main
git add .
git commit -m "Launch: Mera Bhavishya Mera Nirnay portal"
git remote add origin https://github.com/<your-user>/mera-bhavishya-mera-nirnay.git
git push -u origin main
```

## 3. Deploy on Render (free static site)

1. Sign in at render.com with GitHub and click **New → Blueprint** (or **New → Static Site**).
2. Choose the repository. If you use the Blueprint option, Render reads `render.yaml` and the settings are filled in.
3. For manual setup, use:
   - **Type:** Static Site
   - **Build command:** leave empty
   - **Publish directory:** `.` (the repository root)
4. Click **Deploy**. When it finishes, Render gives a URL such as `https://mera-bhavishya-mera-nirnay.onrender.com`. Open it and check the home page, Career Tree, Assessment and Card pages.

The portal uses hash routes (for example `#/detailed-tree/12`), so no rewrite rule is needed.

## 4. Connect your own domain

1. In Render: open the service → **Settings → Custom Domains → Add Custom Domain**. Enter, for example, `careers.example.gov.in` (use the domain the Department approves).
2. Render shows the DNS record to create. Typically:
   - a subdomain (`careers`): **CNAME** → the `onrender.com` address Render shows;
   - an apex/root domain: **A** record → the IP address Render shows.
3. Add the record at your DNS provider (NIC or the domain registrar). Wait for DNS propagation (up to 24–48 hours). Render then issues a free HTTPS certificate automatically.
4. Set **HTTPS → Redirect HTTP to HTTPS** on.

## 5. Updating later

Edit files locally or on GitHub, commit and push to `main`. Render redeploys automatically.

To refresh the offline single-file copies after an edit (requires Python 3):

```bash
python3 build_standalone.py   # writes index-standalone.html
python3 build_preview.py      # writes tree-and-card-front-preview.html
```

## 6. Files in this folder

| File | Purpose |
|---|---|
| `index.html` | Live site entry point |
| `css/`, `js/`, `assets/` | Styles, scripts, fonts, emblem and local illustrations |
| `index-standalone.html` | Single-file offline copy (no internet needed) |
| `tree-and-card-front-preview.html` | Focused offline preview: front page, career tree and A4 card |
| `render.yaml` | Render Blueprint (static site settings and security headers) |
| `_headers` | Security and caching headers for hosts that read this file (e.g. Netlify, Cloudflare Pages) |
| `robots.txt` | Search-engine crawl rule |
| `feedback-summary.csv` | Aggregate feedback only (129 responses) |
| `build_*.py` | Rebuild scripts for the offline copies |

## 7. Launch checklist

- [ ] Department / NIC approval received
- [ ] Official links, exam dates and fees verified against current notices
- [ ] Desktop and phone check in Hindi and English (home, tree, assessment, card, teacher page)
- [ ] Certificate and career card print test (A4, 100%)
- [ ] Custom domain and HTTPS working
- [ ] Contact / correction email added to the About page
