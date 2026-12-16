# BlackBird-2030

SaaS venture. Rebuilt from scratch locally on 2026-12-10 after the previous
Hetzner server was decommissioned. Pricing tiers ($47 / $97 / $197) come from
the original project index in `~/Projects/portfolio-site/index.html`; no
earlier code or product spec was found on this machine.

Status: **functional SPA with client-side auth stub.** Landing page, pricing,
signup (localStorage-based), member dashboard, profile, community content,
and billing pages. No real backend, auth provider, or payments yet.

## Run

```sh
npm install
npm run dev      # local dev server (port 5173)
npm run build    # production build to dist/
npm run preview  # preview the build
```

Stack: React 18 + Vite 6 (same versions as the local hexsec-blueprint).

## Pages

- `/` — Home with hero and tier preview
- `/pricing` — Three tiers (Starter $47, Growth $97, Scale $197) with feature lists
- `/signup` — Email + tier selection; stores in localStorage
- `/member` — Dashboard showing current tier features
- `/profile` — Email and tier display
- `/content` — Community resources (guides, articles, webinars)
- `/billing` — Current plan and billing amount (payment placeholder)
- `/logout` — Clears localStorage and redirects home

## Tunnel

Temporary public tunnel via localtunnel:
https://flat-kiwis-pay.loca.lt

## Open decisions (owner input needed before building further)

1. What is the product? Who is it for, what does it do in one sentence?
2. What exactly is included in each tier ($47 / $97 / $197)?
3. Auth: sign-up/login via what provider?
4. Payments: which provider (e.g. Stripe) and who holds the account?
5. Hosting: where will this run? (Previous server is gone; nothing is
   deployed anywhere right now.)
6. Domain name?

Nothing is committed to git yet beyond the initial empty repo. First commit
happens only after review.