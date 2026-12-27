import Link from "next/link";
import { documentSections, type Doc, type DocumentSection } from "@/content/documents";
import { DocumentLibrary } from "./document-library";
import { DocumentSheet } from "./document-sheet";
import { Breadcrumbs, Page, Section, SectionHead } from "./page";

const sections = Object.entries(documentSections) as [DocumentSection, (typeof documentSections)[DocumentSection]][];

// Веер листов: x, y, угол, порядок
const fan = [
  [58, 75, -8, 1],
  [319, 75, 7, 2],
  [176, 20, 0, 3],
];

export function DocumentsPage({ section }: { section: DocumentSection }) {
  const s = documentSections[section];
  const docs: Doc[] = s.docs;
  const preview = [docs[1], docs[2], docs[0]];

  return (
    <Page active="Документы">
      <section className="overflow-x-clip bg-doc px-20 pt-116 lg:px-92 lg:pt-156">
        <div className="flex flex-col gap-24 lg:h-330 lg:flex-row lg:justify-between">
          <div className="lg:pt-24">
            <Breadcrumbs items={[[s.title]]} />
            <h1 className="t-h1 mt-20 lg:mt-28">{s.title}</h1>
            <p className="t-lead mt-20 text-muted lg:mt-28 lg:w-620">{s.lead}</p>
          </div>
          <div aria-hidden className="relative h-190 [clip-path:inset(-100vw_-100vw_0)] max-lg:-mx-20 sm:h-330 lg:h-386 lg:w-640 lg:shrink-0">
            <div className="absolute left-1/2 top-0 h-386 w-640 origin-top -translate-x-1/2 scale-[0.56] sm:scale-100">
              {fan.map(([x, y, angle, z], i) => (
                <div
                  key={i}
                  className="absolute w-290"
                  style={{
                    left: `calc(var(--spacing) * ${x})`,
                    top: `calc(var(--spacing) * ${y})`,
                    rotate: `${angle}deg`,
                    zIndex: z,
                  }}
                >
                  <DocumentSheet title={preview[i].sheet} name={preview[i].sheetName} source={preview[i].source} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <nav aria-label="Разделы документов" className="relative z-10 grid grid-cols-3 lg:mt-56">
          {sections.map(([key, x]) => {
            const current = key === section;
            return (
              <Link
                key={key}
                href={`/${key}`}
                aria-current={current ? "page" : undefined}
                className={`flex items-center justify-between gap-8 px-10 py-18 lg:px-32 lg:py-28 ${
                  current
                    ? "rounded-t-[calc(var(--spacing)*20)] bg-cloud"
                    : "border-t border-doc-line bg-doc text-muted hover:text-navy"
                }`}
              >
                <span className="t-h4 max-lg:fs-14 sm:max-lg:fs-18">{x.title}</span>
                <span className="t-small text-muted max-sm:hidden">{x.docs.length}</span>
              </Link>
            );
          })}
        </nav>
      </section>
      <Section>
        <SectionHead title={s.heading} />
        <DocumentLibrary docs={docs} kind={s.kind} />
      </Section>
    </Page>
  );
}
