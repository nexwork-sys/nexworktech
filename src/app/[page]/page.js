import { Suspense } from "react";
import { notFound } from "next/navigation";
import Site from "@/components/site/Site";
import { loadInitial } from "@/lib/initial";

async function SavedSite() {
  return <Site initial={await loadInitial()} />;
}

// Har section ka apna URL: /services, /projects, ...
const PAGES = ["services", "livebot", "projects", "pricing", "about", "contact"];
export const generateStaticParams = () => PAGES.map((page) => ({ page }));

export default async function Page({ params }) {
  const { page } = await params;
  if (!PAGES.includes(page)) notFound();
  return (
    <Suspense>
      <SavedSite />
    </Suspense>
  );
}
