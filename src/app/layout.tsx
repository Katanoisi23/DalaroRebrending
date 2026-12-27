import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Версия 1.5.1, как в Figma: в свежем Geist из Google Fonts кириллица уже, и переносы строк расходятся с макетом.
const geistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Dalaro Overseas — инженерная компания полного цикла",
    template: "%s — Dalaro",
  },
  description:
    "Электромонтажные, пусконаладочные и строительные работы, системы безопасности, видеонаблюдения и СКУД для промышленных объектов Казахстана. С 1998 года.",
};

export const viewport: Viewport = { themeColor: "#101417" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
