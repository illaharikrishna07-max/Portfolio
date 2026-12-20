Hari Krishna Portfolio - GitHub + Cloudflare Workers

Repository structure:
- wrangler.jsonc: Cloudflare Worker configuration
- public/index.html: website home page
- public/portfolio.css: website styles
- public/script.js: website interactions
- public/assets/profile.webp: profile image

IMPORTANT:
The Worker name in wrangler.jsonc is set to "portfolio" to match the existing
portfolio.illaharikrishna07.workers.dev address. If the Worker has a different
name in Cloudflare, change this value to match it exactly before connecting.

Cloudflare Workers Builds settings:
- Production branch: main
- Root directory: /
- Build command: leave blank
- Deploy command: npx wrangler deploy
- Preview command: keep default unless Cloudflare recommends otherwise
Deployment test - December 2026
Testing GitHub automatic deployment.
