import Image from "next/image";
import { ButtonLink, Eyebrow, Glow, Haze, Stars } from "../ui";
import { DocumentStack } from "./documents";

function Licenses() {
  return (
    <section className="relative px-20 pb-120 pt-60 text-cloud lg:h-1384 lg:px-92 lg:pb-0 lg:pt-130">
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="lg:w-980">
          <Eyebrow>Разрешительная документация</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">
            Лицензии, сертификаты и разрешительная документация
          </h2>
        </div>
        <div className="lg:w-562">
          <p className="t-lead text-sky">
            Компания имеет документы, подтверждающие право выполнять профильные работы и
            соответствие требованиям качества, безопасности и промышленной эксплуатации.
          </p>
          <ButtonLink href="/licenses" className="mt-24 lg:mt-32">
            Посмотреть документы
          </ButtonLink>
        </div>
      </div>
      <DocumentStack />
    </section>
  );
}

function Partners() {
  return (
    <section className="relative px-20 pb-60 pt-60 lg:h-652 lg:px-92 lg:pb-0 lg:pt-130">
      <div className="flex flex-col gap-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="lg:w-760">
          <Eyebrow>Поставщики оборудования</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Партнёры и поставщики оборудования</h2>
        </div>
        <p className="t-lead text-muted lg:w-520">
          В проектах используется оборудование и решения производителей, применяемых в промышленной,
          энергетической и охранной инфраструктуре.
        </p>
      </div>
      <div
        className="no-scrollbar mt-40 overflow-x-auto max-lg:-mx-20 max-lg:px-20 lg:mt-72"
        tabIndex={0}
        role="region"
        aria-label="Логотипы партнёров"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/partners.svg"
          alt="Армо-Системы, ESMI, ABB, Eaton, Phoenix Contact, Axis Communications, CAME, Торговый дом ТИНКО"
          loading="lazy"
          className="h-36 w-1116 max-w-none lg:h-56 lg:w-1736"
        />
      </div>
      <div aria-hidden className="relative mt-32 h-34 lg:mt-72">
        <div
          className="h-19"
          style={{
            background:
              "repeating-linear-gradient(to right, var(--color-slate) 0 calc(var(--spacing)*2), transparent 0 calc(var(--spacing)*160)) 0 0 / 100% 100% no-repeat, repeating-linear-gradient(to right, var(--color-slate) 0 calc(var(--spacing)*2), transparent 0 calc(var(--spacing)*32)) 0 0 / 100% calc(var(--spacing)*9) no-repeat",
          }}
        />
        <div className="absolute left-1/2 top-0 h-23 w-3 -translate-x-1/2 bg-navy" />
        <div className="absolute left-1/2 top-25 h-9 w-11 -translate-x-1/2 bg-navy [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
      </div>
    </section>
  );
}

export function LicensesAndPartners() {
  return (
    <div className="sky-to-light relative overflow-x-clip [--a:22.6%] [--b:80%] lg:[--b:95.5%]">
      <Stars top={-4722} />
      <Haze className="-left-90 top-625 h-1181 w-2100 opacity-16" />
      <Glow className="-left-740 top-1415 hidden h-1000 w-3400 opacity-40 blur-[calc(var(--spacing)*85)] lg:block" />
      <Licenses />
      <Partners />
    </div>
  );
}

const hse = [
  {
    title: "Контроль качества",
    text: "Документы, регламенты, проверка выполнения работ на каждом этапе. Соблюдение технических требований и проектных параметров.",
  },
  {
    title: "Промышленная безопасность",
    text: "Работа на объектах с повышенными требованиями: соблюдение норм промышленной безопасности, охрана труда, экологические стандарты.",
  },
  {
    title: "Надёжная эксплуатация",
    text: "Оборудование и системы должны работать стабильно после ввода в эксплуатацию. Обслуживание и сервисная поддержка в период работы объекта.",
  },
];

export function Hse() {
  return (
    <section className="relative z-10 px-20 pb-120 pt-60 lg:h-1418 lg:px-92 lg:pb-0 lg:pt-90">
      <div className="relative flex flex-col gap-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="lg:w-800">
          <Eyebrow>HSE</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Безопасность и качество на каждом этапе работ</h2>
        </div>
        <p className="t-lead text-muted lg:w-562">
          Мы учитываем требования промышленной безопасности, охраны труда, качества работ и
          надёжности систем при проектировании, монтаже, наладке и дальнейшем обслуживании объектов.
        </p>
      </div>
      <div className="relative mt-32 flex flex-col gap-12 overflow-hidden r-28 p-12 pt-220 lg:mt-64 lg:h-780 lg:flex-row lg:items-end lg:gap-16 lg:r-36 lg:p-20">
        <Image
          src="/img/hse.webp"
          alt="Специалист Dalaro проверяет электрошкафы"
          fill
          sizes="(min-width: 1024px) 91vw, 180vw"
          className="object-cover"
        />
        {hse.map((c) => (
          <div
            key={c.title}
            className="glass-panel relative overflow-hidden r-24 p-24 text-cloud lg:h-190 lg:flex-1 lg:p-28"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/svg/grid-card.svg" alt="" className="absolute inset-0 h-full w-full" />
            <h3 className="t-h3 relative">{c.title}</h3>
            <p className="t-body relative mt-12 text-sky lg:mt-14">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const resources = [
  "Инженерно-технические ресурсы",
  "Рабочие и технические специалисты",
  "Мобилизация под требования объекта",
];

export function Partnership() {
  return (
    <section className="sky-to-dark relative flex flex-col gap-32 overflow-x-clip bg-ink px-20 pb-60 pt-190 text-cloud max-lg:bg-[length:100%_calc(var(--spacing)*230)] max-lg:bg-no-repeat lg:h-980 lg:flex-row lg:items-center lg:gap-25 lg:px-92 lg:py-0">
      <Stars top={-8176} />
      <Glow className="-left-740 -top-699 hidden h-1000 w-3400 opacity-30 blur-[calc(var(--spacing)*85)] lg:block" />
      <div className="relative lg:w-760">
        <Eyebrow>Субподряд и партнёрство</Eyebrow>
        <h2 className="t-h2 mt-20 lg:mt-28 lg:w-720">
          Готовы к сотрудничеству с генеральными подрядчиками
        </h2>
        <p className="t-body mt-20 text-sky lg:mt-28 lg:w-640">
          Компания располагает инженерно-техническими и рабочими ресурсами для участия в крупных
          проектах, выполнения комплексных задач и мобилизации команды под требования объекта.
          Заинтересованы в сотрудничестве с генеральными подрядчиками и готовы выполнять любые
          объёмы работ.
        </p>
        <ButtonLink href="/contacts" className="mt-28 lg:mt-44">
          Обсудить проект
        </ButtonLink>
      </div>
      <div className="relative flex items-end justify-end overflow-hidden r-28 p-12 pt-200 lg:h-740 lg:flex-1 lg:r-36 lg:p-20">
        <Image
          src="/img/partnership.webp"
          alt="Промышленный объект и строительная площадка"
          fill
          sizes="(min-width: 1024px) 50vw, 180vw"
          className="object-cover"
        />
        <ul className="glass-panel relative w-full overflow-hidden r-24 px-24 py-10 lg:w-586 lg:px-32">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/svg/grid-panel.svg" alt="" className="absolute inset-0 h-full w-full" />
          {resources.map((r) => (
            <li key={r} className="t-h4 relative border-b border-line-dark py-18 last:border-0">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
