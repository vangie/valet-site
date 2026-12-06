# Valet website

The shared website for Valet open-source device firmware:

- `https://valet.codelife.me/` — device selection
- `/metalio-e-ink4-plus/` — Metalio product page, simulator and firmware flasher
- `/folotoy-ai-passport/` — Passport web studio with USB and Bluetooth configuration and USB firmware flashing

## Build

Requires Python 3, Node.js, `jq`, and an authenticated GitHub CLI. Both studios serve firmware from this site.

```sh
git clone https://github.com/vangie/valet-e-ink4-plus.git sources/metalio
git clone --branch v0.8.2 --recurse-submodules https://github.com/vangie/ai-passport-agent.git sources/passport
bash build.sh sources/metalio sources/passport v0.8.2 _site
python3 -m http.server 8902 --directory _site
```

GitHub Actions assembles the current Metalio site, builds the pinned Passport studio, and deploys GitHub Pages on pushes, manual runs and every 30 minutes. To update Passport, change the checkout SHA and release tag together in the Pages workflow. The build checks the tag and source SHA against the release receipt and runs Passport's public artifact audit before copying its output. Each project continues releasing its own firmware.

The Valet header, language preference and stylesheet live in `tools/passport/`. The build applies them to a temporary copy of the Passport studio. Review `studio.patch` when updating the pinned Passport version.

## Domain

GitHub Pages for this repository uses `valet.codelife.me`. In the existing Cloudflare `codelife.me` zone, use a DNS-only CNAME named `valet` pointing to `vangie.github.io`. Enable HTTPS enforcement in Pages after GitHub issues the certificate.
