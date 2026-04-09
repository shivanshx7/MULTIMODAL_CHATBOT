const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;

/**
 * Sends a chat completion request to the Hugging Face router.
 * Model: Qwen/Qwen3-1.7B:featherless-ai
 */
export async function query(data) {
  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    }
  );
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.error?.message || errorData.error || errorData.message || "Failed to fetch AI response";
    throw new Error(message);
  }

  const result = await response.json();
  return result;
}

/**
 * Sends a text-to-image request to the nscale router endpoint.
 */
export async function generateImage(prompt) {
  const response = await fetch(
    "https://router.huggingface.co/nscale/v1/images/generations",
    {
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        response_format: "b64_json",
        prompt: prompt,
        model: "stabilityai/stable-diffusion-xl-base-1.0",
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || "Failed to generate image.");
  }

  // Handle based on Content-Type
  const contentType = response.headers.get("content-type");
  
  if (contentType && contentType.includes("application/json")) {
    const result = await response.json();
    if (result.data && result.data[0] && result.data[0].b64_json) {
      return `data:image/png;base64,${result.data[0].b64_json}`;
    }
    if (result.data && result.data[0] && result.data[0].url) {
      return result.data[0].url;
    }
    throw new Error("Image data missing in API response");
  } else {
    // Treat as raw binary if not JSON
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }
}