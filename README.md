# TrustedHomecareSolutions
Website

## Cloudflare Workers deployment

The repository is configured to deploy as a Cloudflare Worker with static
assets from `public/`. The contact form request is handled by
`functions/api/web3forms.js`. The Worker supplies the access key to the
browser, which submits directly to Web3Forms because server-side submissions
require a Web3Forms Pro plan.

In the Cloudflare project settings, add `WEB3FORMS_ACCESS_KEY` as a secret.
Deploy with:

```sh
npx wrangler deploy
```
