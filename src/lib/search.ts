import { news } from "@/content/news";
import { projectPages } from "@/content/projects";
import { servicePages } from "@/content/services";
import { vacancyPages } from "@/content/vacancies";

export const searchTypes = {
  service: { one: "Услуга", many: "Услуги" },
  project: { one: "Проект", many: "Проекты" },
  vacancy: { one: "Вакансия", many: "Вакансии" },
  news: { one: "Новость", many: "Новости" },
};
export type SearchType = keyof typeof searchTypes;
export type SearchHit = { type: SearchType; href: string; title: string; text: string };

type Entry = { type: SearchType; href: string; title: string; texts: string[] };

const index: Entry[] = [
  ...servicePages.map((s) => ({
    type: "service" as const,
    href: `/services/${s.slug}`,
    title: s.title,
    texts: [...(s.search ?? []), s.lead, ...s.scope.flat(), s.about, ...s.steps.flat()],
  })),
  ...projectPages.map((p) => ({
    type: "project" as const,
    href: `/projects/${p.slug}`,
    title: p.title,
    texts: [p.lead, p.card, ...p.works.flatMap((w) => [w.title, w.text]), p.task, p.solution, p.result, p.category, p.place],
  })),
  ...vacancyPages.map((v) => ({
    type: "vacancy" as const,
    href: `/vacancies/${v.slug}`,
    title: v.title,
    texts: [v.card, v.lead, v.about, ...v.duties, ...v.requirements, v.place, v.type],
  })),
  ...news.map((n) => ({
    type: "news" as const,
    href: `/news/${n.slug}`,
    title: n.title,
    texts: [n.text, n.category, ...(n.body ?? []).flatMap((b) => ("text" in b ? [b.text] : b.type === "list" ? b.items : []))],
  })),
];

/** Грубая основа слова: отбрасываем окончание, чтобы «подстанция» находила «подстанции». */
const stem = (w: string) => (w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w);
const normalize = (s: string) => s.toLowerCase().replaceAll("ё", "е");

export const stems = (query: string) =>
  normalize(query).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1).map(stem);

export function search(query: string): SearchHit[] {
  const words = stems(query);
  if (!words.length) return [];
  return index
    .filter((e) => {
      const all = normalize([e.title, ...e.texts].join(" "));
      return words.every((w) => all.includes(w));
    })
    .map((e) => ({
      type: e.type,
      href: e.href,
      title: e.title,
      text: e.texts.find((t) => words.some((w) => normalize(t).includes(w))) ?? e.texts[0],
    }));
}

/** Делит текст на куски, помечая слова, которые совпали с запросом. */
export function highlight(text: string, words: string[]): { text: string; hit: boolean }[] {
  return text.split(/([\p{L}\p{N}]+)/u).filter(Boolean).map((part) => ({
    text: part,
    hit: words.some((w) => normalize(part).includes(w)),
  }));
}
