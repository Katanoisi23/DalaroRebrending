import type { Metadata } from "next";
import { NewsExplorer } from "@/components/news-explorer";
import { Page } from "@/components/page";

export const metadata: Metadata = {
  title: "Новости",
  description: "Объекты, награды и жизнь команды Dalaro. Архив с 2015 года.",
};

export default function NewsPage() {
  return (
    <Page active="О компании">
      <NewsExplorer />
    </Page>
  );
}
