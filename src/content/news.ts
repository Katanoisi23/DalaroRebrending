export type NewsBlock =
  | { type: "lead" | "text" | "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; author: string }
  | { type: "gallery"; images: { src: string; alt: string }[] };

export type NewsItem = {
  slug: string;
  date: string; // ISO
  category: string;
  title: string;
  text: string;
  image: string;
  caption?: string;
  readTime?: string;
  facts?: [label: string, value: string][];
  body?: NewsBlock[];
};

/** Первые три — блок «Что нового». Полный текст в макете есть только у новости о столовой. */
export const news: NewsItem[] = [
  {
    slug: "stolovaya-tengiz",
    date: "2023-09-01",
    category: "Объекты",
    title: "Ввод столовой на участке №1 (Тенгиз)",
    text: "Объект сдан в эксплуатацию на месторождении Тенгиз. Рассказываем, как шли работы и кто в них участвовал.",
    image: "/img/prj-tengiz.webp",
    caption: "Месторождение Тенгиз · участок №1",
    readTime: "3 минуты чтения",
    facts: [
      ["Объект", "Тенгиз, участок №1"],
      ["Заказчик", "ТОО «Тенгизшевройл»"],
    ],
    body: [
      { type: "lead", text: "На участке №1 месторождения Тенгиз сдана в эксплуатацию новая столовая для работников вахты. Объект построен и оснащён силами команды Dalaro." },
      { type: "text", text: "Работы шли на действующей территории, поэтому график строили так, чтобы не мешать производству. Команда выполнила строительно-монтажные работы, электроснабжение и освещение, смонтировала пожарную сигнализацию и систему оповещения." },
      { type: "heading", text: "Что сделали" },
      { type: "list", items: ["Подготовка площадки и монтаж конструкций", "Электроснабжение, освещение и заземление", "Пожарная сигнализация и оповещение", "Пусконаладка и сдача заказчику"] },
      // TODO: в макете автор цитаты — заглушка «имя заменить»
      { type: "quote", text: "«Каждый объект на Тенгизе — это работа по самым строгим требованиям к безопасности. Мы сдали его в срок и без единого происшествия».", author: "Руководитель проекта" },
      { type: "gallery", images: [{ src: "/img/svc-construction.webp", alt: "Монтаж конструкций" }, { src: "/img/svc-electro.webp", alt: "Электрощитовая" }] },
      { type: "text", text: "Объект передан заказчику с полным пакетом исполнительной документации. Столовая уже принимает работников смены." },
    ],
  },
  { slug: "predprinimatel-goda-2019", date: "2020-01-07", category: "Награды", title: "Предприниматель года (2019)", text: "Палата предпринимателей отметила компанию по итогам 2019 года.", image: "/img/career.webp" },
  { slug: "borba-s-covid-19", date: "2020-10-13", category: "Социальное", title: "Борьба с COVID-19", text: "Как компания организовала работу на объектах и помогла сотрудникам во время пандемии.", image: "/img/hse.webp" },
  { slug: "novogodnie-podarki", date: "2021-04-01", category: "Команда", title: "Новогодние подарки", text: "Поздравили детей сотрудников с Новым годом и вручили подарки от компании.", image: "/img/career.webp" },
  { slug: "pomoshch-maloimushchim", date: "2020-10-13", category: "Социальное", title: "Помощь малоимущим и инвалидам", text: "Компания передала продуктовые наборы семьям Атырау, которым сейчас нужна поддержка.", image: "/img/partnership.webp" },
  { slug: "menedzher-gosorgany", date: "2019-11-21", category: "Команда", title: "Новая должность — менеджер по связи с госорганами", text: "В структуре компании появилась должность для работы с государственными органами и учреждениями.", image: "/img/hse.webp" },
  { slug: "luchshie-sotrudniki-2019", date: "2019-09-26", category: "Команда", title: "Лучшие сотрудники 2019 года", text: "Наградили инженеров и рабочих, которые отличились на объектах в этом году.", image: "/img/svc-pnr.webp" },
  { slug: "strukturnye-izmeneniya", date: "2019-02-01", category: "Компания", title: "Структурные изменения в компании", text: "Рассказываем, как изменилась структура подразделений и кто теперь за что отвечает.", image: "/img/svc-electro.webp" },
  { slug: "poezdka-vice-ministra", date: "2018-10-26", category: "События", title: "Рабочая поездка вице-министра А. Кабекенова в Атырау", text: "Представители компании приняли участие во встрече с вице-министром.", image: "/img/prj-slb.webp" },
  { slug: "ceh-kompleksnyj", date: "2017-10-05", category: "Объекты", title: "Даларо — цех комплексный", text: "Показываем производственную базу компании: мастерские, склад и сборочный участок.", image: "/img/svc-construction.webp" },
  { slug: "kontrakt-abb", date: "2015-07-10", category: "Партнёры", title: "Подписан контракт с ABB", text: "Компания подписала контракт с ABB на поставку электрооборудования.", image: "/img/prj-agip.webp" },
  { slug: "nagrada-tco", date: "2015-06-16", category: "Награды", title: "Награда от ТОО «Тенгизшевройл»", text: "ТШО отметил работу команды Dalaro на объектах месторождения Тенгиз.", image: "/img/prj-tengiz.webp" },
];

export const newsRubrics = ["Объекты", "Награды", "Команда", "Социальное"];

export const shortDate = (iso: string) => iso.split("-").reverse().join(".");
const months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};
