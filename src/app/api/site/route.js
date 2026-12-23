import { connection } from "next/server";
import { json } from "@/lib/api";
import { getSiteData } from "@/lib/site";

export async function GET() {
  await connection(); // hamesha request time par chalao (build ke waqt DB nahi)
  return json(await getSiteData());
}
