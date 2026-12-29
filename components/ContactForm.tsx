"use client";

import { useActionState, useEffect } from "react";
import { sendMessage } from "@/app/actions";
import { profile } from "@/lib/data";
import { SUCCESS, readValues, subjectLine, validate, type ContactState } from "@/lib/contact";

const initial: ContactState = { status: "idle", message: "" };

// Public by design: a Web3Forms access key only allows sending to its owner's inbox.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

/** Web3Forms when a key is configured (sent from the browser, as their free plan requires), else SMTP on the server. */
async function submit(prev: ContactState, formData: FormData): Promise<ContactState> {
  if (!WEB3FORMS_KEY) return sendMessage(prev, formData);

  if (formData.get("company")) return SUCCESS;
  const values = readValues(formData);
  const invalid = validate(values);
  if (invalid) return invalid;

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: subjectLine(values),
        from_name: `${values.name} via Portfolio`,
        name: values.name,
        email: values.email, // Web3Forms sets it as Reply-To
        message: values.message,
      }),
    });
    const data = (await res.json()) as { success?: boolean; message?: string };
    if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
    return SUCCESS;
  } catch (err) {
    console.error("Web3Forms failed", err);
    return { status: "fallback", message: "Envoi impossible pour le moment — ouverture de ta messagerie…", values };
  }
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(submit, initial);

  useEffect(() => {
    if (state.status === "fallback" && state.values) {
      const v = state.values;
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(
        v.subject || `Message de ${v.name}`,
      )}&body=${encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`)}`;
      window.location.href = href;
    }
  }, [state]);

  const v = state.values;

  return (
    <form action={action} className="form" data-mood="focus">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="form__row">
        <label className="field">
          <span>Nom</span>
          <input name="name" required defaultValue={v?.name} placeholder="Ton nom" autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            defaultValue={v?.email}
            placeholder="toi@exemple.com"
            autoComplete="email"
          />
        </label>
      </div>
      <label className="field">
        <span>Sujet</span>
        <input name="subject" defaultValue={v?.subject} placeholder="Proposition de mission, collaboration…" />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required rows={5} defaultValue={v?.message} placeholder="Bonjour Diary, …" />
      </label>
      <div className="form__footer">
        <button type="submit" className="btn btn--primary" disabled={pending} data-mood="happy">
          {pending ? "Transmission…" : "Envoyer le message"}
          <span aria-hidden="true">→</span>
        </button>
        <p className={`form__status form__status--${state.status}`} role="status" aria-live="polite">
          {state.message}
        </p>
      </div>
    </form>
  );
}
