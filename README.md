# TrustedHomecareSolutions
Website

## Cloudflare Workers deployment

The repository is configured to deploy as a Cloudflare Worker with static
assets from `public/`. The contact form request is handled by
`public/index.html`. The browser submits directly to Web3Forms using the
public access key embedded in the page.

Deploy with:

```sh
npx wrangler deploy
```
