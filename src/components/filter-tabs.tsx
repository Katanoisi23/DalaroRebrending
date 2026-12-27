"use client";

export function FilterTabs<T extends string>({
  label,
  items,
  value,
  onChange,
  small = false,
}: {
  label: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  small?: boolean;
}) {
  return (
    <div className="no-scrollbar min-w-0 overflow-x-auto max-lg:-mx-20 max-lg:px-20">
      <div role="group" aria-label={label} className={`flex w-max ${small ? "gap-4" : "gap-8"}`}>
        {items.map((i) => (
          <button
            key={i.value}
            type="button"
            aria-pressed={i.value === value}
            onClick={() => onChange(i.value)}
            className={`rounded-full whitespace-nowrap transition-colors ${
              small ? "t-nav px-14 py-10 lg:py-7" : "t-button px-20 py-14 lg:px-26"
            } ${i.value === value ? "bg-navy text-cloud" : "hover:bg-soft"}`}
          >
            {i.label}
          </button>
        ))}
      </div>
    </div>
  );
}
