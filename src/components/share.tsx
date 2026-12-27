"use client";

import { useState } from "react";

const pill = "t-nav rounded-full border border-line-light px-14 py-8 transition-colors hover:border-navy";

export function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const open = (make: (url: string) => string) =>
    window.open(make(encodeURIComponent(location.href)), "_blank", "noopener");
  const text = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap gap-8">
      <button type="button" className={pill} onClick={() => open((u) => `https://t.me/share/url?url=${u}&text=${text}`)}>
        Telegram
      </button>
      <button type="button" className={pill} onClick={() => open((u) => `https://wa.me/?text=${text}%20${u}`)}>
        WhatsApp
      </button>
      <button
        type="button"
        className={pill}
        onClick={async () => {
          await navigator.clipboard.writeText(location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        <span aria-live="polite">{copied ? "Скопировано" : "Ссылка"}</span>
      </button>
    </div>
  );
}
