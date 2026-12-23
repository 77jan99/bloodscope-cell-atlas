import { createServerFn } from "@tanstack/react-start";

type Prediction = { x: number; y: number; width: number; height: number; class: string; confidence: number };

export const inferBloodSmear = createServerFn({ method: "POST" })
  .inputValidator((data: { image: string }) => {
    if (typeof data.image !== "string" || data.image.length > 18_000_000) throw new Error("Image is too large for inference.");
    return data;
  })
  .handler(async ({ data }): Promise<{ predictions: Prediction[]; error?: string }> => {
    const key = process.env.ROBOFLOW_API_KEY;
    if (!key) return { predictions: [], error: "Live inference is not configured. Add ROBOFLOW_API_KEY to the server deployment environment." };
    const response = await fetch(`https://detect.roboflow.com/blood-cell-detection-1ekwu/3?api_key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: data.image,
    });
    if (!response.ok) return { predictions: [], error: `Roboflow inference returned HTTP ${response.status}.` };
    const payload = await response.json() as { predictions?: Prediction[] };
    return { predictions: payload.predictions ?? [] };
  });
