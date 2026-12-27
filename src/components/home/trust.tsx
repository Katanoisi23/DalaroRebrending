import Image from "next/image";
import { Eyebrow, Glow, Haze, Stars } from "../ui";

const facts = [
  {
    title: "27 лет",
    text: "Компания основана в 1998 году. Устойчивость, накопленный опыт и проверенные методы работы — главные маркеры надёжности на промышленном рынке.",
  },
  {
    title: "ТШО",
    text: "Техническое обслуживание электрооборудования, подстанции 110/10 кВ, системы PMS, ГТЭС, противопожарные системы, IP-видеонаблюдение и контроль доступа.",
  },
  {
    title: "900+ чел",
    text: "В штате более 900 высококвалифицированных инженеров и техников, готовых к мобилизации под требования объекта.",
  },
  {
    title: "7 направлений",
    text: "Закрываем несколько связанных инженерных направлений в рамках одного проекта: электроснабжение, безопасность, монтаж, пусконаладка, проектирование.",
  },
];

export function Trust() {
  return (
    <section className="sky-to-dark-trust relative overflow-x-clip px-20 pb-60 pt-300 text-cloud lg:h-3845 lg:px-92 lg:py-0">
      <Haze className="inset-x-0 top-120 h-800 -scale-x-100 opacity-20 lg:top-471 lg:h-1081" />
      <Stars top={1591} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/svg/grid-trust.svg"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute left-0 top-0 hidden h-3845 w-1920 max-w-none lg:block"
      />
      <Glow className="-left-1684 -top-76 h-330 w-5201 blur-[calc(var(--spacing)*60)] lg:h-697 lg:blur-[calc(var(--spacing)*180)]" />

      <div className="relative lg:pt-644">
        <div className="flex flex-col gap-24 lg:flex-row lg:justify-between">
          <div className="lg:pt-12">
            <Eyebrow>Опыт и сделки</Eyebrow>
          </div>
          <div className="lg:w-552">
            <p className="t-figure">25+ лет</p>
            <p className="t-h4 mt-10 lg:w-400">
              Опыта реализации инженерных, электромонтажных и пусконаладочных работ
            </p>
          </div>
        </div>
        <div className="no-scrollbar mt-32 overflow-x-auto max-lg:-mx-20 lg:mt-57">
          <div className="relative aspect-[1736/969] w-720 overflow-hidden mix-blend-lighten lg:w-full">
            <Image
              src="/img/scheme.webp"
              alt="Схема инженерных систем объекта: основание, кабельные линии, электроснабжение, шкафы управления, СКУД, видеонаблюдение, пожарная сигнализация, инфраструктурный контур"
              fill
              sizes="(min-width: 1024px) 91vw, 190vw"
              // кадрирование из Figma: 96.9% исходника со сдвигом
              className="origin-top-left -translate-x-[2.25%] -translate-y-[1.6%] scale-[1.032] object-cover"
            />
          </div>
        </div>

        <div className="mt-60 lg:mt-194">
          <Eyebrow>Почему нам доверяют</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">
            Опыт, ресурсы и ответственность
            <br className="hidden lg:block" /> на объектах высокой сложности
          </h2>
        </div>

        <div className="relative mt-32 lg:mt-50">
          <ol>
            {facts.map((f, i) => (
              <li
                key={f.title}
                className="relative flex flex-col gap-16 border-b border-dashed border-slate/20 py-32 pl-40 lg:h-353 lg:flex-row lg:justify-between lg:pb-0 lg:pl-149 lg:pt-44"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-50 z-10 size-15 rounded-full bg-blue lg:top-82 lg:size-23"
                />
                <h3 className="t-figure flex items-start gap-12">
                  {f.title}
                  <span className="t-lead tracking-normal text-blue">0{i + 1}.</span>
                </h3>
                <p className="t-h4 lg:w-420 lg:pt-10">{f.text}</p>
              </li>
            ))}
          </ol>
          <div
            aria-hidden
            className="absolute bottom-0 left-6 top-50 w-3 r-2 bg-slate/20 lg:left-10 lg:top-48"
          >
            <div className="sticky top-[35vh] h-120 r-2 bg-blue lg:h-305" />
          </div>
        </div>
      </div>
    </section>
  );
}
