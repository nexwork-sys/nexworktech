import { Suspense } from "react";
import Site from "@/components/site/Site";
import { loadInitial } from "@/lib/initial";

async function SavedSite() {
  return <Site initial={await loadInitial()} />;
}

export default function Page() {
  return (
    <Suspense>
      <SavedSite />
    </Suspense>
  );
}
