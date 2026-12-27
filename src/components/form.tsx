"use client";

import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Dialog } from "./dialog";
import { Arrow, buttonClass } from "./ui";

type Errors = Record<string, string>;
const FormContext = createContext<{ errors: Errors; pending: boolean }>({ errors: {}, pending: false });

const digits = (v: string) => v.replace(/\D/g, "");

/** 8 701… и 701… приводим к +7 (701) 000-00-00, остальное не трогаем. */
function formatPhone(value: string) {
  const d = digits(value);
  const n = d.length === 11 && /^[78]/.test(d) ? d.slice(1) : d.length === 10 ? d : "";
  return n ? `+7 (${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6, 8)}-${n.slice(8)}` : value;
}

function check(el: Element): string {
  if (el instanceof HTMLInputElement && el.type === "checkbox")
    return el.required && !el.checked ? (el.dataset.error ?? "") : "";
  if (el instanceof HTMLInputElement && el.type === "file") {
    const limit = Number(el.dataset.maxMb);
    const file = el.files?.[0];
    if (!file) return "";
    // accept легко обойти через «Все файлы», поэтому проверяем расширение сами
    const allowed = el.accept.split(",");
    if (!allowed.some((ext) => file.name.toLowerCase().endsWith(ext)))
      return `Такой файл не подойдёт. Можно ${allowed.map((ext) => ext.slice(1).toUpperCase()).join(", ")}`;
    return limit && file.size > limit * 1024 * 1024 ? `Файл больше ${limit} МБ` : "";
  }
  if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
    return "";
  const value = el.value.trim();
  if (el.required && !value) return el.dataset.error ?? "Заполните поле";
  if (value && el.type === "tel" && digits(value).length < 10) return "Проверьте номер: не хватает цифр";
  if (value && el.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) return "Проверьте адрес почты";
  return "";
}

export function RequestForm({
  kind,
  success,
  id,
  className = "",
  children,
}: {
  kind: "request" | "vacancy" | "question";
  success: { title: string; text: string };
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "pending" | "done" | "failed">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const next: Errors = {};
    let first: HTMLElement | undefined;
    for (const field of Array.from(el.elements)) {
      const error = check(field);
      if (!error) continue;
      next[(field as HTMLInputElement).name] = error;
      first ??= field as HTMLElement;
    }
    setErrors(next);
    if (first) return first.focus();

    setState("pending");
    try {
      const res = await fetch("/api/requests", { method: "POST", body: new FormData(el) });
      if (!res.ok) throw new Error(String(res.status));
      el.reset();
      setState("done");
    } catch {
      setState("failed");
    }
  }

  return (
    <FormContext value={{ errors, pending: state === "pending" }}>
      <form
        ref={form}
        id={id}
        noValidate
        onSubmit={submit}
        onChange={(e) => {
          const { name } = e.target as unknown as HTMLInputElement;
          if (errors[name]) setErrors({ ...errors, [name]: "" });
        }}
        className={className}
      >
        <input type="hidden" name="kind" value={kind} />
        {/* Ловушка для ботов: люди это поле не видят */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        {children}
        {state === "failed" && (
          <p role="alert" className="t-small text-error">
            Не удалось отправить. Позвоните{" "}
            <a href="tel:+77122309431" className="underline">
              +7 (7122) 30-94-31
            </a>{" "}
            или напишите на{" "}
            <a href="mailto:info@dalaro.kz" className="underline">
              info@dalaro.kz
            </a>
            .
          </p>
        )}
      </form>
      {state === "done" && (
        <Dialog label={success.title} onClose={() => setState("idle")} className="w-335 sm:w-640">
          <div className="flex flex-col items-center gap-20 p-28 text-center lg:gap-24 lg:p-56">
            <svg viewBox="0 0 72 72" fill="none" stroke="#00a900" aria-hidden className="size-72">
              <circle cx="36" cy="36" r="35" strokeWidth="2" />
              <path d="m24 37 8 8 16-17" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h2 className="t-h3">{success.title}</h2>
            <p className="t-body text-muted">{success.text}</p>
            <button type="button" onClick={() => setState("idle")} className={buttonClass("navy")}>
              Хорошо
              <Arrow />
            </button>
          </div>
        </Dialog>
      )}
    </FormContext>
  );
}

const control =
  "t-body block w-full border-[1.5px] bg-white/90 px-22 outline-none transition-colors placeholder:text-muted focus:border-blue";

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  /** Текст ошибки, если обязательное поле пустое */
  error?: string;
  className?: string;
};

function useField(name: string) {
  const { errors } = useContext(FormContext);
  const id = useId();
  const error = errors[name];
  return {
    error,
    id,
    aria: { id, name, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined },
    border: error ? "border-error" : "border-transparent",
  };
}

function Wrap({
  id,
  label,
  required,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-8 lg:gap-10 ${className}`}>
      <label htmlFor={id} className="t-small">
        {label}
        {required && " *"}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="t-small text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  type = "text",
  placeholder,
  autoComplete,
  error: message,
  ...p
}: FieldProps & { type?: "text" | "tel" | "email"; placeholder?: string; autoComplete?: string }) {
  const f = useField(p.name);
  return (
    <Wrap {...p} id={f.id} error={f.error}>
      <input
        {...f.aria}
        type={type}
        required={p.required}
        data-error={message}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onBlur={type === "tel" ? (e) => (e.target.value = formatPhone(e.target.value)) : undefined}
        className={`${control} h-54 rounded-full lg:h-60 ${f.border}`}
      />
    </Wrap>
  );
}

export function Select({
  options,
  placeholder,
  error: message,
  ...p
}: FieldProps & { options: string[]; placeholder: string }) {
  const f = useField(p.name);
  return (
    <Wrap {...p} id={f.id} error={f.error}>
      <span className="relative block">
        <select
          {...f.aria}
          required={p.required}
          data-error={message}
          defaultValue=""
          className={`${control} h-54 appearance-none rounded-full pr-50 invalid:text-muted has-[option[value='']:checked]:text-muted lg:h-60 ${f.border}`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-22 top-1/2 size-16 -translate-y-1/2 bg-navy"
          style={{ mask: "url(/svg/chevron.svg) center / 100% 100% no-repeat" }}
        />
      </span>
    </Wrap>
  );
}

export function Textarea({
  placeholder,
  error: message,
  ...p
}: FieldProps & { placeholder?: string }) {
  const f = useField(p.name);
  return (
    <Wrap {...p} id={f.id} error={f.error}>
      <textarea
        {...f.aria}
        required={p.required}
        data-error={message}
        placeholder={placeholder}
        className={`${control} h-140 resize-y py-16 r-24 lg:h-160 lg:py-18 ${f.border}`}
      />
    </Wrap>
  );
}

export function FileField({
  name,
  title,
  note,
  accept,
  maxMb,
  icon,
  className,
  titleClass,
}: {
  name: string;
  title: string;
  note: string;
  accept: string;
  maxMb: number;
  icon: ReactNode;
  className: string;
  titleClass: string;
}) {
  const f = useField(name);
  const [file, setFile] = useState("");
  return (
    <div>
      <label
        className={`flex cursor-pointer border-[1.5px] bg-cloud transition-colors hover:border-blue has-focus-visible:border-blue ${f.border} ${className}`}
      >
        {icon}
        <span className="min-w-0">
          <span className={`block break-words ${titleClass}`}>{file || title}</span>
          <span className="t-small mt-4 block text-muted">{note}</span>
        </span>
        <input
          {...f.aria}
          type="file"
          accept={accept}
          data-max-mb={maxMb}
          onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")}
          className="sr-only"
        />
      </label>
      {f.error && (
        <p id={`${f.id}-error`} className="t-small mt-8 text-error">
          {f.error}
        </p>
      )}
    </div>
  );
}

export function Consent({ children }: { children: ReactNode }) {
  const f = useField("consent");
  return (
    <div>
      <label className="t-small flex cursor-pointer items-start gap-12 text-muted lg:items-center lg:gap-14">
        <input
          {...f.aria}
          type="checkbox"
          required
          data-error="Без согласия мы не можем принять заявку"
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={`flex size-22 shrink-0 items-center justify-center border-[1.5px] bg-white r-6 peer-checked:border-navy peer-checked:bg-navy peer-focus-visible:outline-2 peer-focus-visible:outline-green ${f.error ? "border-error" : "border-line-light"}`}
        >
          <svg viewBox="0 0 14 14" fill="none" className="size-14">
            <path d="m2.5 7.5 3 3 6-7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>{children}</span>
      </label>
      {f.error && (
        <p id={`${f.id}-error`} className="t-small mt-8 text-error">
          {f.error}
        </p>
      )}
    </div>
  );
}

export function Submit({ children }: { children: ReactNode }) {
  const { pending } = useContext(FormContext);
  return (
    <button type="submit" disabled={pending} className={`${buttonClass("navy")} disabled:opacity-60`}>
      {pending ? "Отправляем…" : children}
      <Arrow className="transition-transform group-hover:translate-x-4" />
    </button>
  );
}
