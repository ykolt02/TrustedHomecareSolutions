const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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
