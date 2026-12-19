"use client";

import { useRef, useState } from "react";
import { FORM_ENDPOINT, SITE_EMAIL } from "@/lib/site";

type Props = { subject: string; className?: string; children: React.ReactNode };

export default function LeadForm({ subject, className, children }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy message");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [...data]
      .filter(([, v]) => v)
      .map(([k, v]) => k + ": " + v)
      .join("\n");

    if (FORM_ENDPOINT) {
      setText("");
      setNote("Sending…");
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(String(r.status));
        setNote("Thank you. Your message has been sent.");
        form.current?.reset();
      } catch {
        setNote("That didn't go through. Please email us at " + SITE_EMAIL + ".");
      }
      return;
    }

    setNote("Your email app should open with this message. If it doesn't, copy it and send it to " + SITE_EMAIL + ".");
    setText(body);
    setCopyLabel("Copy message");
    window.location.href =
      "mailto:" + SITE_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the text above to copy");
    }
  }

  return (
    <>
      <form ref={form} className={className} onSubmit={onSubmit}>
        {children}
      </form>
      <div className="sent" hidden={note === null} role="status">
        <p>{note}</p>
        <pre>{text}</pre>
        <div>
          <button type="button" className="btn" hidden={!text} onClick={copy}>
            {copyLabel}
          </button>
        </div>
      </div>
    </>
  );
}
