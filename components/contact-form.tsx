"use client";

import { useState, type FormEvent } from "react";

type Field = { type: string; label: string; required: boolean; placeholder?: string; firstPlaceholder?: string; lastPlaceholder?: string };
type State = "idle" | "sending" | "sent" | "error";

// The WordPress form's confirmation message (WPForms "Contact Us").
const THANKS = "Thank you - we have received your message and will be in touch shortly.";

/**
 * The enquiry form, laid out like the WordPress site's WPForms form (fields from the client's form spec).
 * It posts to /contact.php on the cPanel host. Without script that is a plain POST and a redirect back to
 * #sent or #form-error; with script it sends in place and reports here.
 */
export function ContactForm({ fields, submitText, email }: { fields: Field[]; submitText: string; email: string }) {
  const [state, setState] = useState<State>("idle");
  const [name, mail, subject, comments] = ["name", "email", "text", "textarea"].map((t) => fields.find((f) => f.type === t)!);

  async function submit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    e.preventDefault();
    // aria-disabled, not disabled: a disabled button drops keyboard focus to the page mid-send.
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !data?.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const required = (
    <span className="ga-req" aria-hidden="true">
      {" "}
      *
    </span>
  );

  return (
    <form className="ga-form" action="/contact.php" method="post" onSubmit={submit}>
      <p id="sent" className="form__note" tabIndex={-1}>
        {THANKS}
      </p>
      <p id="form-error" className="form__note" tabIndex={-1}>
        The message could not be sent. Please email <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <fieldset className="ga-field">
        <legend className="ga-label">
          {name.label}
          {required}
        </legend>
        <div className="ga-name-row">
          <label>
            <input name="first_name" autoComplete="given-name" required maxLength={80} placeholder={name.firstPlaceholder} />
            <span className="ga-sublabel">First</span>
          </label>
          <label>
            <input name="last_name" autoComplete="family-name" required maxLength={80} placeholder={name.lastPlaceholder} />
            <span className="ga-sublabel">Last</span>
          </label>
        </div>
      </fieldset>
      <label className="ga-field">
        <span className="ga-label">
          {mail.label}
          {required}
        </span>
        <input type="email" name="email" autoComplete="email" required maxLength={200} placeholder={mail.placeholder} />
      </label>
      <label className="ga-field">
        <span className="ga-label">
          {subject.label}
          {required}
        </span>
        <input name="subject" required maxLength={160} placeholder={subject.placeholder} />
      </label>
      <label className="ga-field">
        <span className="ga-label">{comments.label}</span>
        <textarea name="comments" rows={5} maxLength={5000} placeholder={comments.placeholder} />
      </label>
      <div className="form__trap" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="ga-submit" type="submit" aria-disabled={state === "sending"} aria-busy={state === "sending"}>
        {state === "sending" ? "Sending…" : submitText}
      </button>
      <p className="ga-form-status" role="status">
        {state === "sent" && THANKS}
        {state === "error" && (
          <>
            The message could not be sent from this page. Please email <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
