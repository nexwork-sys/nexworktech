import { Setting } from "@/lib/models";
import { guard, json, fail, readBody } from "@/lib/api";
import { cleanContent, DEFAULT_CONTENT } from "@/lib/content";

export async function PUT(req) {
  const { error } = await guard("admin");
  if (error) return error;
  const body = await readBody(req);
  if (!body.content || JSON.stringify(body.content).length > 200_000) return fail("Content is missing or too large");
  const value = cleanContent(body.content);
  await Setting.findOneAndUpdate({ key: "content" }, { $set: { value } }, { upsert: true });
  return json({ content: value });
}

export async function DELETE() {
  const { error } = await guard("admin");
  if (error) return error;
  await Setting.deleteOne({ key: "content" });
  return json({ content: DEFAULT_CONTENT });
}
