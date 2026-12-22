# Pool Center USA — website mockup

A fictional pool-supply storefront prototype (Next.js 16, React 19, Tailwind 4), exported as a fully static site and hosted on GitHub Pages.

**Mockup only.** The business, stores, prices, reviews and phone numbers are made up. There is no backend: the cart is stored in `localStorage`, and the contact, service, newsletter and checkout forms only simulate a submission. Photos are from [Pexels](https://www.pexels.com) (free to use under the Pexels license) and are bundled in `public/images`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck
```

## Build / deploy

`npm run build` writes a static site to `out/`. Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` and publishes to GitHub Pages.
