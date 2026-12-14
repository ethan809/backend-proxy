# GitHub Pages API dashboard

This is a static, read-only dashboard for a dedicated authorised JSON API. It is not a general-purpose web proxy or a tool to bypass network policies. The optional Worker returns a demonstration status response only; it does not forward arbitrary requests.

## Publish the demo
1. In Settings > Pages, choose Deploy from a branch, main, / (root), and Save.
2. Open the Pages URL shown in Settings. The built-in demo needs no external server.

## Optional API
Create a Cloudflare Worker in your own account and deploy the contents of worker.mjs. Set the environment variable FRONTEND_ORIGIN to your exact Pages origin (for example https://ethan809.github.io, with no path or trailing slash). Put your deployed Worker HTTPS URL ending in /status in config.js and commit the change. The Worker exposes only a fixed public demo response. CORS is not authentication; do not put private data in this example. If you have an existing authorised JSON status API with appropriate CORS, you can configure its dedicated endpoint instead.

## Local preview
Run `python3 -m http.server 8000` in the extracted folder and open http://localhost:8000. The service worker is registered on HTTPS deployments only.
