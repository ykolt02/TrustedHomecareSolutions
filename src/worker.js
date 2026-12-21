import { onRequestGet, onRequestPost } from "../functions/api/web3forms.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/web3forms") {
      if (request.method === "GET") {
        return onRequestGet({ env });
      }

      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      return onRequestPost({ request, env });
    }

    return env.ASSETS.fetch(request);
  }
};
