import type { Metadata } from "next";
import Image from "next/image";
import { PolicyFiles } from "@/components/cards";
import { LinkRow, Page, PageTitle, PlainTags, Section } from "@/components/page";
import { policies } from "@/content/policies";

export const metadata: Metadata = {
  title: "Принципы компании",
  description: "Политики, по которым работает каждый сотрудник и субподрядчик Dalaro на объекте и в офисе.",
};

export default function PrinciplesPage() {
  return (
    <Page tone="dark" active="О компании">
      <div className="relative h-260 sm:h-420 lg:h-540">
        <Image src="/img/hse.webp" alt="" fill preload sizes="100vw" className="object-cover" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#08121fcc,#08121f1a_45%,#08121f1a)]"
        />
      </div>
      <Section className="pb-24 pt-32 lg:pb-40 lg:pt-64">
        <PageTitle
          crumbs={[["О компании", "/about"], ["Принципы"]]}
          title="Принципы"
          text="Политики, по которым работает каждый сотрудник и субподрядчик Dalaro на объекте и в офисе."
        />
      </Section>
      <Section className="pb-72 pt-48 lg:pb-144 lg:pt-104">
        <div className="flex flex-col gap-32 lg:flex-row lg:items-start lg:justify-between">
          <div className="lg:sticky lg:top-120 lg:w-620">
            <h2 className="t-h2">Восемь правил, которые не обсуждаются</h2>
            <p className="t-body mt-20 text-muted lg:mt-32 lg:w-460">
              Каждая политика утверждена приказом руководства и доступна в полном тексте.
            </p>
          </div>
          <div className="lg:w-1000">
            {policies.map((p) => (
              <LinkRow key={p.slug} href={`/principles/${p.slug}`} title={p.title} text={p.card} />
            ))}
          </div>
        </div>
      </Section>
      <Section dark>
        <div className="flex flex-col items-center gap-32 text-center lg:gap-56">
          <p className="t-h2 lg:w-1240">
            Любой сотрудник может остановить работу, если видит угрозу. За это не наказывают.
          </p>
          <PlainTags
            items={["ISO 9001", "ISO 14001", "Требования ТШО", "Требования КТК"]}
            className="justify-center"
          />
        </div>
      </Section>
      <PolicyFiles />
    </Page>
  );
}
