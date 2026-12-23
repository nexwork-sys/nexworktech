import { connection } from "next/server";
import { getSiteData } from "./site";

// Page render hote waqt DB se data. DB na mile to null (browser /api/site se dobara try karega)
export async function loadInitial() {
  await connection(); // try ke bahar: Next ko page dynamic manne do
  try {
    return JSON.parse(JSON.stringify(await getSiteData()));
  } catch (e) {
    console.error("Site data load failed:", e.message);
    return null;
  }
}
