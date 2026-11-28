# Main Mailler Website

The official static website for Main Mailler, an independent email hosting platform built around Mailu and Roundcube.

## Technology

This project uses plain HTML5, CSS3, and vanilla JavaScript. It has no framework, build step, backend, database, or container requirement.

## Project files

- `index.html` — homepage
- `features.html`, `pricing.html`, `support.html`, `faq.html`
- `about.html`, `contact.html`
- `privacy.html`, `terms.html`, `acceptable-use.html`
- `status.html`
- `assets/site.css` — shared responsive styles
- `assets/site.js` — shared navigation, FAQ interactions, static-form notices
- `assets/logo.svg`, `assets/mail-platform.svg` — local brand assets
- `.github/workflows/pages.yml` — GitHub Pages deployment
- `CNAME` — custom domain (`mainmailler.com`)

## Edit and preview

Edit pages in VS Code. Shared styling and interactions live in `assets/site.css` and `assets/site.js`. Open `index.html` in a browser, or serve this directory with any static HTTP server. For example, if Python is installed:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. No Docker installation or local Docker host is required.

The support/contact forms are front-end examples only. They do not send or store submissions and display a notice instead of claiming success. Connect an approved form service/API or publish a verified contact method before accepting enquiries.

## GitHub Pages deployment

The workflow at `.github/workflows/pages.yml` deploys the static files when changes are pushed to `main`. It also supports manual execution from the GitHub Actions tab.

1. In the repository, open **Settings → Pages**.
2. Select **GitHub Actions** as the build and deployment source.
3. Ensure Actions are enabled. The workflow requests `contents: read`, `pages: write`, and `id-token: write`.
4. Check the Actions run and repository Pages settings to confirm deployment succeeded.

Pushing the website does not make it live until Pages is enabled and a deployment succeeds.

## Custom domain and DNS

The root `CNAME` file contains `mainmailler.com`. Set `mainmailler.com` as the custom domain in **Settings → Pages**, then enable HTTPS after GitHub confirms the DNS configuration.

At the DNS provider, GitHub Pages documents the following apex A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

GitHub Pages also documents optional IPv6 AAAA records. For an optional `www.mainmailler.com` hostname, configure a CNAME to `musamintechcompany.github.io` and add that hostname in Pages settings if desired. Confirm GitHub's current official Pages DNS instructions before changing DNS. This repository does not make DNS changes.

## Before launch

- Confirm plan names, pricing, storage, and included features.
- Add a verified support/contact address or connect a working form service.
- Review the privacy policy, terms, and acceptable-use policy; complete all marked review items with the responsible business and legal reviewer.
- Connect real monitoring before reporting operational status.
- Publish only capabilities and security statements that have been verified.
