const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ORIGIN = "https://trustedhcsolutions.com";
const WEB3FORMS_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0 Safari/537.36";

export function onRequestGet(context) {
  const accessKey = context.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("WEB3FORMS_ACCESS_KEY is not configured");
    return Response.json(
      { success: false, message: "Form service is unavailable" },
      { status: 500 }
    );
  }

  return Response.json(
    { access_key: accessKey },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function onRequestPost(context) {
  const accessKey = context.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("WEB3FORMS_ACCESS_KEY is not configured");
    return Response.json(
      { success: false, message: "Form service is unavailable" },
      { status: 500 }
    );
  }

  let payload;
  try {
    payload = await context.request.json();
  } catch (error) {
    return Response.json(
      { success: false, message: "Invalid request body" },
      { status: 400 }
    );
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json(
      { success: false, message: "Invalid request body" },
      { status: 400 }
    );
  }

  const formData = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => {
    if (key !== "access_key" && value !== undefined && value !== null) {
      formData.set(key, String(value));
    }
  });
  formData.set("access_key", accessKey);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        Origin: WEB3FORMS_ORIGIN,
        Referer: `${WEB3FORMS_ORIGIN}/`,
        "User-Agent": WEB3FORMS_USER_AGENT
      },
      body: formData
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      console.error("Web3Forms rejected submission", response.status, result.message);
      return Response.json(
        { success: false, message: "Submission could not be delivered" },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Web3Forms request failed", error);
    return Response.json(
      { success: false, message: "Submission could not be delivered" },
      { status: 502 }
    );
  }
}
