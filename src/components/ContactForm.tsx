"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { budgetOptions, serviceOptions, validateContact, LIMITS, type ContactErrors } from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

const serviceFromQuery: Record<string, string> = {
  "digital-marketing": "Digital Marketing",
  "website-development": "Website Development",
  "graphic-design": "Graphic Design",
  multiple: "Multiple Services",
};

const initial = { name: "", email: "", company: "", service: "", budget: "", message: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && serviceFromQuery[s]) setValues((v) => ({ ...v, service: serviceFromQuery[s] }));
  }, []);

  const update = (field: keyof typeof initial, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next));
  };
  const blur = (field: string) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validateContact(values);
    setErrors(v);
    setTouched({ name: true, email: true, service: true, message: true, company: true, budget: true });
    if (Object.keys(v).length > 0) {
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(initial);
        setTouched({});
      } else if (data.error === "not_configured") {
        setStatus("not_configured");
      } else if (data.error === "validation" && data.fields) {
        setErrors(data.fields);
        setStatus("idle");
      } else if (data.error === "rate_limited") {
        setStatus("error");
        setServerMessage("You’ve sent several messages in a short time. Please wait a few minutes and try again, or email us directly.");
      } else {
        setStatus("error");
        setServerMessage("Something went wrong while sending your message. Please try again, or email us directly.");
      }
    } catch {
      setStatus("error");
      setServerMessage("We couldn’t reach the server. Please check your connection and try again, or email us directly.");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project enquiry${values.service ? `: ${values.service}` : ""}`,
  )}&body=${encodeURIComponent(
    [
      values.name && `Name: ${values.name}`,
      values.company && `Company: ${values.company}`,
      values.service && `Service: ${values.service}`,
      values.budget && `Budget: ${values.budget}`,
      values.message && `\n${values.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  )}`;

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-center py-14 text-center outline-none">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
          <CircleCheck className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold">Thank you — your message has been sent.</h3>
        <p className="mt-3 max-w-md text-mist-400">
          We’ve received your enquiry and will get back to you by email as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            startedAt.current = Date.now();
          }}
          className="mt-8 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (f: keyof ContactErrors) =>
    touched[f] && errors[f] ? (
      <p id={`${f}-error`} className="mt-2 flex items-center gap-1.5 text-[13px] text-rose-300">
        <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {errors[f]}
      </p>
    ) : null;
  const invalid = (f: keyof ContactErrors) => Boolean(touched[f] && errors[f]);
  const aria = (f: keyof ContactErrors) => ({
    "aria-invalid": invalid(f),
    "aria-describedby": invalid(f) ? `${f}-error` : undefined,
  });
  const errCls = (f: keyof ContactErrors) => (invalid(f) ? "!border-rose-400/60" : "");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-note">
      {(status === "not_configured" || status === "error") && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-amber-300/25 bg-amber-300/[0.06] p-5 text-sm leading-relaxed text-amber-100 outline-none"
        >
          {status === "not_configured" ? (
            <>
              <p className="font-semibold text-amber-50">Online form delivery isn’t switched on yet.</p>
              <p className="mt-1 text-amber-100/80">
                Your message has <strong>not</strong> been sent. Please email us directly — we’ve prepared the message
                for you.
              </p>
            </>
          ) : (
            <p>{serverMessage}</p>
          )}
          <a
            href={mailtoHref}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Email {site.email}
          </a>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
            Full Name <span className="text-azure-300" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            className={`field ${errCls("name")}`}
            placeholder="Your full name"
            {...aria("name")}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Email Address <span className="text-azure-300" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={LIMITS.email}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            className={`field ${errCls("email")}`}
            placeholder="you@company.com"
            {...aria("email")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-white">
            Company Name <span className="font-normal text-mist-500">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            onBlur={() => blur("company")}
            className={`field ${errCls("company")}`}
            placeholder="Your company or brand"
            {...aria("company")}
          />
          {fieldError("company")}
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block text-sm font-medium text-white">
            Service Interested In <span className="text-azure-300" aria-hidden="true">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            onBlur={() => blur("service")}
            className={`field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%238A90A8%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 ${errCls("service")} ${values.service ? "" : "text-mist-500"}`}
            {...aria("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s} className="text-white">
                {s}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mb-2 block text-sm font-medium text-white">
          Project Budget <span className="font-normal text-mist-500">(optional, USD)</span>
        </label>
        <select
          id="budget"
          name="budget"
          value={values.budget}
          onChange={(e) => update("budget", e.target.value)}
          className={`field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%238A90A8%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 ${values.budget ? "" : "text-mist-500"}`}
        >
          <option value="">Select a budget range</option>
          {budgetOptions.map((b) => (
            <option key={b} value={b} className="text-white">
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
          Message / Project Description <span className="text-azure-300" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={LIMITS.message}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          className={`field resize-y ${errCls("message")}`}
          placeholder="Tell us about your business, your goals, what you need and any timelines."
          {...aria("message")}
        />
        <div className="flex items-start justify-between gap-4">
          <div>{fieldError("message")}</div>
          <p className="mt-2 shrink-0 text-xs text-mist-500">
            {values.message.length}/{LIMITS.message}
          </p>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs leading-relaxed text-mist-500">
          Fields marked <span className="text-azure-300">*</span> are required. We use your details only to respond to
          your enquiry — see our{" "}
          <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
            Privacy Policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure-500 to-iris-500 px-8 text-[15px] font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {status === "submitting" ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "submitting" ? "Sending your message" : ""}
      </p>
    </form>
  );
}
