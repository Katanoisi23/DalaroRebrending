/** Лист-заглушка документа. Все размеры — доли ширины листа (в макете 440×622). */
export function DocumentSheet({
  title,
  name,
  source,
  className = "",
}: {
  title: string;
  name: string;
  source: string;
  className?: string;
}) {
  const u = (n: number) => `${(n / 4.4).toFixed(3)}cqw`;
  return (
    <span
      className={`@container block aspect-[440/622] text-navy shadow-[0_calc(var(--spacing)*8)_calc(var(--spacing)*24)_#1c28331a] ${className}`}
    >
      <span
        className="relative block h-full overflow-hidden text-left"
        style={{ borderRadius: u(18), background: "linear-gradient(to bottom, #fff, #d1e5fa)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/svg/guilloche.svg" alt="" draggable={false} className="absolute inset-0 h-full w-full" />
        <span
          className="absolute whitespace-nowrap font-medium leading-[1.08] tracking-[-0.03em]"
          style={{ left: u(36), top: u(38), fontSize: u(64) }}
        >
          {title}
        </span>
        <span
          className="absolute font-medium leading-[1.24]"
          style={{ left: u(36), top: u(118), width: u(345), fontSize: u(24) }}
        >
          {name}
        </span>
        <span className="absolute text-muted" style={{ left: u(36), right: u(36), bottom: u(36), fontSize: u(16) }}>
          {source}
        </span>
      </span>
    </span>
  );
}
