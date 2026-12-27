import type { Metadata } from "next";
import { Suspense } from "react";
import { Page } from "@/components/page";
import { SearchScreen } from "@/components/search-results";

export const metadata: Metadata = { title: "Поиск", robots: { index: false } };

export default function SearchPage() {
  return (
    <Page>
      <Suspense fallback={<div className="h-dvh" />}>
        <SearchScreen />
      </Suspense>
    </Page>
  );
}
