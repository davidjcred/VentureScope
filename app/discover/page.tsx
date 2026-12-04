import type { Metadata } from "next";
import { Suspense } from "react";
import DiscoverClient from "@/components/DiscoverClient";
import { SampleBadge } from "@/components/Cards";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Discover Companies — VentureScope (Demo)",
  description:
    "Search and filter the VentureScope demo directory of fictional sample companies by industry, stage, location and funding raised.",
};

export default function DiscoverPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Discover companies</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        Search the demo directory and filter by industry, funding stage, location and total funding
        raised. Everything runs in your browser — nothing is sent anywhere.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted">Loading the demo directory…</p>}>
          <DiscoverClient />
        </Suspense>
      </div>
    </div>
  );
}
