# TrustedHomecareSolutions

Static website and Cloudflare Pages Function for Trusted Home Care Solutions.

## Local development

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Copy `.dev.vars.example` to `.dev.vars` and set `WEB3FORMS_ACCESS_KEY`.
3. Start the Pages development server:

   ```powershell
   npm run dev
   ```

The site will be served from `public/`, and `/api/web3forms` will run through
the Pages Function in `functions/api/web3forms.js`.

## Cloudflare Pages deployment

Create or select the Cloudflare Pages project, then set the production secret:

```powershell
npx wrangler pages secret put WEB3FORMS_ACCESS_KEY --project-name <project-name>
```

Deploy the static assets and Pages Function:

```powershell
npm run deploy -- --project-name <project-name>
```

The project name must match the existing Cloudflare Pages project. The
`public/` directory contains static assets; `functions/` remains at the
repository root so Pages can deploy the API Function.
