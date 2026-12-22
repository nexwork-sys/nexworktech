import { Setting } from "@/lib/models";
import { guard, json, readBody } from "@/lib/api";

<<<<<<< HEAD
const FIELDS = ["name", "role", "photo", "bio", "experience", "location", "email", "phone", "linkedin", "instagram", "facebook", "whatsapp", "youtube", "heroTitle", "heroText", "hero1", "hero2", "hero3", "hero4", "hero5"];
=======
const FIELDS = ["name", "role", "photo", "bio", "experience", "location", "email", "phone", "linkedin", "instagram", "facebook", "whatsapp", "youtube"];
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

export async function PUT(req) {
  const { error } = await guard("admin");
  if (error) return error;
  const b = await readBody(req);
  const value = {};
  for (const f of FIELDS) if (typeof b[f] === "string") value[f] = b[f];
  const doc = await Setting.findOneAndUpdate({ key: "owner" }, { $set: { value } }, { upsert: true, new: true });
  return json({ owner: doc.value });
}
