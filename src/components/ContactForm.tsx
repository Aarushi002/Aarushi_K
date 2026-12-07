"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

const EMPTY: Fields = { name: "", email: "", projectType: "", budget: "", message: "" };

const LIMITS: Record<keyof Fields, number> = {
  name: 100,
  email: 200,
  projectType: 100,
  budget: 20,
  message: 4000,
};

const BUDGETS = [
  { value: "under-2k", label: "Under $2k" },
  { value: "2k-5k", label: "$2k – $5k" },
  { value: "5k-15k", label: "$5k – $15k" },
  { value: "15k-plus", label: "$15k or more" },
  { value: "not-sure", label: "Not sure yet" },
];

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.projectType.trim()) e.projectType = "Please say what kind of project it is.";
  if (!BUDGETS.some((b) => b.value === f.budget)) e.budget = "Please pick a budget range.";
  if (f.message.trim().length < 12)
    e.message = "Please write a bit more about the project (at least 12 characters).";
  return e;
}

export function ContactForm() {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const trap = useRef<HTMLInputElement>(null);
  const lastSent = useRef(0);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields((f) => ({ ...f, [k]: e.target.value.slice(0, LIMITS[k]) }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = check(fields);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      document.getElementById(`cf-${firstBad}`)?.focus();
      return;
    }

    if (trap.current?.value) {
      setStatus("sent");
      return;
    }

    if (Date.now() - lastSent.current < 30_000 || !ACCESS_KEY) {
      setStatus("failed");
      return;
    }

    setStatus("sending");
    const clean = Object.fromEntries(
      Object.entries(fields).map(([k, v]) => [k, v.trim()]),
    ) as Fields;
    const budget = BUDGETS.find((b) => b.value === clean.budget)?.label ?? "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry from ${clean.name}`,
          from_name: "Portfolio contact form",
          name: clean.name,
          email: clean.email,
          replyto: clean.email,
          project_type: clean.projectType,
          budget,
          message: clean.message,
          botcheck: "",
        }),
      });
      const data: { success?: boolean } = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(String(res.status));
      lastSent.current = Date.now();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border border-line bg-tint p-6 sm:p-8">
        <h3 className="font-display text-2xl font-extrabold">Thanks, it&apos;s sent.</h3>
        <p className="mt-2 text-soft">I&apos;ll reply to {fields.email.trim()} soon.</p>
        <button
          type="button"
          onClick={() => {
            setFields(EMPTY);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-5 text-accent underline underline-offset-4"
        >
          Write another message
        </button>
      </div>
    );
  }

  const input = (k: keyof Fields) =>
    cn(
      "mt-1.5 block w-full rounded-md border bg-bg px-3 py-2.5 text-base text-ink outline-none transition-colors placeholder:text-soft/70 focus:border-accent",
      errors[k] ? "border-accent" : "border-line",
    );

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`cf-${k}-err`} className="mt-1.5 text-sm text-accent">
        {errors[k]}
      </p>
    ) : null;

  const a11y = (k: keyof Fields) => ({
    id: `cf-${k}`,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
    maxLength: LIMITS[k],
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="font-bold">Name</label>
          <input {...a11y("name")} autoComplete="name" value={fields.name} onChange={set("name")} className={input("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="font-bold">Email</label>
          <input {...a11y("email")} type="email" inputMode="email" autoComplete="email" value={fields.email} onChange={set("email")} className={input("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="cf-projectType" className="font-bold">What do you need?</label>
          <input {...a11y("projectType")} value={fields.projectType} onChange={set("projectType")} placeholder="A Shopify store, a web app, an ad…" className={input("projectType")} />
          {err("projectType")}
        </div>
        <div>
          <label htmlFor="cf-budget" className="font-bold">Budget</label>
          <select {...a11y("budget")} value={fields.budget} onChange={set("budget")} className={input("budget")}>
            <option value="">Choose a range</option>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
          {err("budget")}
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="font-bold">Message</label>
        <textarea {...a11y("message")} rows={5} value={fields.message} onChange={set("message")} placeholder="What you're making, when you need it, links to anything you like." className={cn(input("message"), "resize-y")} />
        {err("message")}
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Leave this empty</label>
        <input ref={trap} id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" ? (
        <p role="alert" className="rounded-md border border-accent p-3 text-sm">
          Your message didn&apos;t go through. Please try again in a minute, or message me on{" "}
          <a href="https://www.linkedin.com/in/aarushi-krishna/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            LinkedIn
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-md bg-accent px-6 py-3 font-bold text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
