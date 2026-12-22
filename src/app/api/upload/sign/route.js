import { v2 as cloudinary } from "cloudinary";
import { guard, json, fail } from "@/lib/api";

// Sirf admin ko video upload ka signature deta hai
export async function POST() {
  const { error } = await guard("admin");
  if (error) return error;
  const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloudName || !apiKey || !secret) return fail("Cloudinary keys are not set in .env.local", 503);
  const params = { folder: "nexworktech/videos", timestamp: Math.round(Date.now() / 1000) };
  return json({ ...params, cloudName, apiKey, signature: cloudinary.utils.api_sign_request(params, secret) });
}
