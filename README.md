# Valet website

The shared website for Valet open-source device firmware:

- `https://valet.codelife.me/` — device selection
- `/metalio-e-ink4-plus/` — Metalio product page, simulator and firmware flasher
- `/folotoy-ai-passport/` — Passport product page and links to its web studio, firmware and source

## Build

Requires Python 3 and an authenticated GitHub CLI. The build downloads public Metalio release assets and serves them from the same origin as the flasher.

```sh
git clone https://github.com/vangie/valet-e-ink4-plus.git sources/metalio
bash build.sh sources/metalio _site
python3 -m http.server 8902 --directory _site
```

GitHub Actions assembles the current Metalio site, mirrors firmware and deploys GitHub Pages on pushes, manual runs and every 30 minutes. Device firmware remains in its own repository.

## Domain

GitHub Pages for this repository uses `valet.codelife.me`. In the existing Cloudflare `codelife.me` zone, use a DNS-only CNAME named `valet` pointing to `vangie.github.io`. Enable HTTPS enforcement in Pages after GitHub issues the certificate.
