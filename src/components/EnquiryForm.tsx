"use client";

import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  wide?: boolean;
};

/**
 * Phase-1 enquiry form (no backend yet). It composes a clear message and hands it
 * to WhatsApp or email. Phase 2 swaps this for a saved-to-database submission.
 */
export function EnquiryForm({
  title,
  intro,
  fields,
  greeting,
  subject,
  to = site.email.sales,
  initial = {},
  whatsapp = true,
}: {
  title: string;
  intro?: string;
  fields: FieldDef[];
  greeting: string;
  subject: string;
  to?: string;
  initial?: Record<string, string>;
  whatsapp?: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.type === "select" ? f.options?.[0] ?? "" : "")])),
  );
  const [touched, setTouched] = useState(false);

  const set = (name: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  const error = (f: FieldDef) => {
    if (!f.required) return "";
    const v = values[f.name]?.trim() ?? "";
    if (f.type === "tel") return v.replace(/\D/g, "").length < 10 ? "Enter a 10-digit number" : "";
    if (f.type === "email") return /^\S+@\S+\.\S+$/.test(v) ? "" : "Enter a valid email";
    return v.length < 2 ? "Required" : "";
  };
  const valid = fields.every((f) => !error(f));

  const body = [greeting, "", ...fields.map((f) => (values[f.name]?.trim() ? `${f.label.replace(" *", "")}: ${values[f.name].trim()}` : null))]
    .filter((l): l is string => l !== null)
    .join("\n");

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;
  const mailHref = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const guard = (e: React.MouseEvent) => {
    if (!valid) {
      e.preventDefault();
      setTouched(true);
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(7,13,51,0.35)] sm:p-10">
      <h2 className="font-display text-navy t-h3">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const err = touched ? error(f) : "";
          return (
            <label key={f.name} className={`block ${f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}`}>
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
                {f.label}
                {f.required && " *"}
              </span>
              {f.type === "select" ? (
                <select className={input} value={values[f.name]} onChange={set(f.name)}>
                  {f.options?.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea className={`${input} min-h-28 resize-y`} value={values[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
              ) : (
                <input
                  className={input}
                  type={f.type === "email" ? "email" : "text"}
                  inputMode={f.type === "tel" ? "tel" : undefined}
                  value={values[f.name]}
                  onChange={set(f.name)}
                  placeholder={f.placeholder}
                  aria-invalid={!!err}
                />
              )}
              {err && <span className="mt-1.5 block text-xs font-medium text-red-600">{err}</span>}
            </label>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {whatsapp && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={guard}
            className="inline-flex flex-1 items-center justify-center gap-2.5 bg-gold px-6 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
          >
            <MessageCircle size={18} /> Send on WhatsApp
          </a>
        )}
        <a
          href={mailHref}
          onClick={guard}
          className="inline-flex flex-1 items-center justify-center gap-2.5 border-2 border-navy px-6 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <Mail size={18} /> Send by email
        </a>
      </div>
    </form>
  );
}

const input =
  "w-full border border-line bg-fog px-4 py-3.5 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-brand focus:bg-white";
