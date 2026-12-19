# Launcher demo

[Try Launcher](https://launcher.mvaneijgen.nl/) to explore a web take on Launch Center Pro. Tap the phone to preview an action, open a stack, search or display a sample QR card.

This repository contains the public demo and project notes. All actions are fictional. The demo displays destinations as text and stores its state in memory. It has no connection to the personal launcher's configuration or API.

## Local preview

Run `python3 -m http.server 8834 --bind 127.0.0.1 --directory public` and open [localhost](http://127.0.0.1:8834/). There is no build step.

## Checks and deployment

Use Node.js 22 or newer to run `node --check public/demo.js` and `node check.mjs`. Run `node check.mjs --live` after deployment to check the published responses with a messaging crawler user agent.

Cloudflare Workers Static Assets serves only the public directory. Use `wrangler deploy` from the repository root with access to the domain.
