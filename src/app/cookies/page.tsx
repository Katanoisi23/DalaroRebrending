import type { Metadata } from "next";
import { CookieSettings } from "@/components/cookie-settings";
import { LegalPage } from "@/components/legal";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Политика cookie",
  description: "Какие cookie использует сайт dalaro.kz и как ими управлять.",
};

const kinds = [
  ["Необходимые", "Обеспечивают работу сайта и формы заявки. Отключить нельзя.", "Сессия"],
  ["Аналитические", "Помогают понять, какие страницы полезны, без идентификации посетителя.", "До 12 мес."],
  ["Функциональные", "Запоминают язык и другие настройки.", "До 12 мес."],
];

export default function CookiesPage() {
  return (
    <LegalPage
      current="/cookies"
      title="Политика cookie"
      text="Какие cookie использует сайт dalaro.kz и как ими управлять."
      sections={[
        {
          id: "what",
          title: "Что такое cookie",
          content: (
            <p>
              Cookie — небольшие файлы, которые сайт сохраняет в вашем браузере, чтобы запоминать настройки и
              понимать, как используются страницы.
            </p>
          ),
        },
        {
          id: "kinds",
          title: "Какие cookie мы используем",
          content: (
            <ul>
              {kinds.map(([title, text, term]) => (
                <li
                  key={title}
                  className="flex flex-col gap-6 border-t border-line-light py-18 lg:flex-row lg:gap-32 lg:py-20"
                >
                  <h3 className="t-h4 text-navy lg:w-260">{title}</h3>
                  <p className="t-body lg:w-520">{text}</p>
                  <p className="t-small lg:w-180">{term}</p>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "manage",
          title: "Как управлять cookie",
          content: (
            <p>
              Вы можете изменить выбор в баннере cookie или удалить cookie в настройках браузера. Некоторые
              функции сайта могут работать некорректно без необходимых cookie.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Изменения политики",
          content: <p>Мы можем обновлять политику. Актуальная редакция всегда доступна на этой странице.</p>,
        },
      ]}
      actions={
        <div className="flex flex-wrap gap-12">
          <CookieSettings />
          <ButtonLink href="/privacy" tone="light">
            Политика конфиденциальности
          </ButtonLink>
        </div>
      }
    />
  );
}
