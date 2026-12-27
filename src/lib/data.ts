export const aboutMenu = [
  { label: "О компании", href: "/about" },
  { label: "Принципы компании", href: "/principles" },
  { label: "Люди компании", href: "/people" },
  { label: "Новости", href: "/news" },
  { label: "Партнёры", href: "/partners" },
  { label: "Вопросы и ответы", href: "/faq" },
];

export const documentsMenu = [
  { label: "Лицензии", href: "/licenses" },
  { label: "Сертификаты", href: "/certificates" },
  { label: "Награды", href: "/awards" },
];

export type NavItem =
  | { label: string; href: string }
  | { label: string; items: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  { label: "О компании", items: aboutMenu },
  { label: "Услуги", href: "/services" },
  { label: "Проекты", href: "/projects" },
  { label: "Документы", items: documentsMenu },
  { label: "Вакансии", href: "/vacancies" },
  { label: "Контакты", href: "/contacts" },
];

export const footerNav = [
  { label: "О компании", href: "/about" },
  { label: "Услуги", href: "/services" },
  { label: "Проекты", href: "/projects" },
  { label: "Новости", href: "/news" },
  { label: "Принципы", href: "/principles" },
  { label: "Контакты", href: "/contacts" },
];

export const services = [
  {
    slug: "electrical",
    title: "Электроснабжение и электрооборудование",
    image: "/img/svc-electro.webp",
    points: [
      "Монтаж и обслуживание станций",
      "Кабельные линии и электрощиты",
      "ИБП, освещение и заземление",
      "Модернизация электрооборудования",
    ],
  },
  {
    slug: "commissioning",
    title: "Пусконаладочные работы",
    image: "/img/svc-pnr.webp",
    points: [
      "Проверка работоспособности систем",
      "Настройка рабочих режимов",
      "Испытания и диагностика оборудования",
      "Ввод систем в эксплуатацию",
    ],
  },
  {
    slug: "construction",
    title: "Строительно-монтажные работы",
    image: "/img/svc-construction.webp",
    points: [
      "Монтаж инженерных конструкций",
      "Работы на промышленных объектах",
      "Подготовка площадки и оборудования",
      "Контроль качества выполнения",
    ],
  },
  {
    slug: "access-control",
    title: "Системы контроля доступа (СКУД)",
    image: "/img/svc-skud.webp",
    points: [
      "Проектирование систем доступа",
      "Монтаж турникетов и считывателей",
      "Настройка прав и сценариев доступа",
      "Интеграция с охранными системами",
    ],
  },
  {
    slug: "cctv",
    title: "Видеонаблюдение",
    image: "/img/svc-cctv.webp",
    points: [
      "IP-камеры",
      "Контроль территории",
      "Видеоаналитика",
      "Интеграция с системами охраны",
    ],
  },
  {
    slug: "fire-safety",
    title: "Пожарная и газовая безопасность",
    image: "/img/svc-fire.webp",
    points: [
      "Обнаружение пожара и газа",
      "Пожаротушение",
      "Оповещение",
      "Техническая безопасность",
    ],
  },
  {
    slug: "design",
    title: "Проектно-изыскательные работы",
    image: "/img/svc-design.webp",
    points: [
      "Проектирование",
      "Техническая документация",
      "Экспертиза",
      "Документация для модернизации",
    ],
  },
];

export const projectCategories = [
  "Все",
  "Нефтегаз",
  "Энергетика",
  "Инфраструктура",
  "Безопасность",
] as const;

export const featuredProject = {
  slug: "tengizchevroil",
  title: "Тенгизшевройл",
  category: "Нефтегаз",
  location: "Тенгиз, Атырауская обл.",
  image: "/img/prj-tengiz.webp",
  works: [
    "Техническое обслуживание электрооборудования",
    "Подстанции 110/10 кВ и 10/0,66 кВ",
    "Системы управления электроснабжением PMS",
    "Противопожарные системы",
    "Системы IP-видеонаблюдения, связи и контроля доступа",
  ],
};

export const projects = [
  {
    slug: "agip-kco",
    title: "Аджип ККО",
    category: "Энергетика",
    location: "Атырау",
    image: "/img/prj-agip.webp",
    text: "Проектирование, монтаж и пусконаладка. Подстанция 110/35/10 кВ, воздушная линия 35 кВ.",
  },
  {
    slug: "schlumberger",
    title: "Шлюмберже",
    category: "Нефтегаз",
    location: "Морские платформы",
    image: "/img/prj-slb.webp",
    text: "Поставка, монтаж и наладка. Система обогрева тестового оборудования.",
  },
  {
    slug: "ktk",
    title: "АО «КТК»",
    category: "Инфраструктура",
    location: "Казахстан",
    image: "/img/prj-ktk.webp",
    text: "Поставка и монтаж оборудования, модернизация систем контроля среды, кабельные сети и пожарные детекторы, UPS/инверторные системы.",
  },
  {
    slug: "expo-2017",
    title: "АО «НК ЭКСПО-2017»",
    category: "Инфраструктура",
    location: "Астана",
    image: "/img/prj-expo.webp",
    text: "Вынос и прокладка кабельной линии. Более 41 км кабеля 3×630 мм².",
  },
  {
    slug: "worleyparsons",
    title: "Уорли Парсонс Казахстан",
    category: "Безопасность",
    location: "Казахстан",
    image: "/img/prj-worley.webp",
    text: "Проектирование, поставка, монтаж и обслуживание системы контроля доступа для офисного комплекса.",
  },
];

export const vacancies = [
  { slug: "electrical-engineer", title: "Инженер-электрик", place: "Тенгиз / Атырау", type: "Постоянная" },
  { slug: "commissioning-engineer", title: "Инженер ПНР", place: "Тенгиз", type: "Проектная" },
  { slug: "access-control-specialist", title: "Специалист СКУД", place: "Атырау", type: "Постоянная" },
  { slug: "security-installer", title: "Монтажник систем безопасности", place: "Казахстан", type: "Вахта" },
];
