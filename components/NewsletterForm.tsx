"use client";

import Image from "next/image";
import { useState } from "react";
import { checkWorkEmailInput } from "@/lib/work-email";

// Split out of Footer so the footer itself stays a server component — only this
// input pair needs to ship JS to the browser.

// Same transparent + hairline-underline treatment as AuditForm's fields.
const fieldClassName =
  "w-full bg-transparent text-[14px] font-normal text-white placeholder:text-white/40 focus:outline-none";

const initialValues = { name: "", email: "" };

type FieldName = keyof typeof initialValues;
type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({
  redirectTo,
}: {
  /** Where to send the visitor once the signup is saved. The footer sends them
      to designforb2b.com, the library its copy promises. */
  redirectTo?: string;
} = {}) {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<Status>("idle");
  const isComplete = Object.values(values).every((value) => value.trim() !== "");

  const handleChange =
    (field: FieldName) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      if (field === "email") checkWorkEmailInput(e.target);
      if (status === "error") setStatus("idle");
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || status === "submitting") return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Submit failed");
      setStatus("success");
      setValues(initialValues);
      // Same tab, not window.open: a popup opened after an await gets blocked.
      if (redirectTo) window.location.assign(redirectTo);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      {/* focus-within, not focus: the hairline lives on this wrapper (the input
          itself is borderless here, unlike AuditForm where the border is on the
          field), so the accent underline has to react to the child's focus. */}
      <div className="w-full border-b-[0.5px] border-hairline pb-2 focus-within:border-accent">
        <input
          type="text"
          placeholder="Your name"
          aria-label="Your name"
          value={values.name}
          onChange={handleChange("name")}
          disabled={status === "submitting"}
          className={fieldClassName}
        />
      </div>
      <div className="flex w-full items-center justify-between border-b-[0.5px] border-hairline pb-2 focus-within:border-accent">
        <input
          type="email"
          placeholder="Your work email"
          aria-label="Your work email"
          value={values.email}
          onChange={handleChange("email")}
          disabled={status === "submitting"}
          className={fieldClassName}
        />
        <button
          type="submit"
          disabled={!isComplete || status === "submitting"}
          aria-label={redirectTo ? "Get the B2B website library" : "Subscribe to newsletter"}
          className={`shrink-0 transition-opacity ${
            isComplete && status !== "submitting"
              ? "cursor-pointer hover:opacity-70"
              : "cursor-not-allowed opacity-40"
          }`}
        >
          {/* Real alt even though it's aria-hidden: Bing's site scan reports
              alt="" as missing, and aria-hidden keeps screen readers off it. */}
          <Image
            src="/media/Container.svg"
            alt="Arrow"
            width={14}
            height={14}
            aria-hidden="true"
          />
        </button>
      </div>
      {status === "success" && (
        <p className="text-[14px] font-normal text-white/60">
          {redirectTo ? "Thanks, taking you to the library…" : "Thanks, you're subscribed."}
        </p>
      )}
      {status === "error" && (
        <p className="text-[14px] font-normal text-red-400">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
