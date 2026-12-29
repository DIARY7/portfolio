// Shared by the client form and the server action.

export type ContactValues = { name: string; email: string; subject: string; message: string };

export type ContactState = {
  status: "idle" | "success" | "error" | "fallback";
  message: string;
  values?: ContactValues;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SUCCESS: ContactState = {
  status: "success",
  message: "Message transmis ! Je te réponds très vite.",
};

export function readValues(formData: FormData): ContactValues {
  const get = (k: string, max: number) => String(formData.get(k) ?? "").trim().slice(0, max);
  return {
    name: get("name", 120),
    email: get("email", 200),
    subject: get("subject", 200),
    message: get("message", 5000),
  };
}

/** Returns an error state, or null when the values are valid. */
export function validate(values: ContactValues): ContactState | null {
  if (!values.name || !values.message || !EMAIL_RE.test(values.email)) {
    return { status: "error", message: "Merci de renseigner ton nom, un email valide et un message.", values };
  }
  return null;
}

export const subjectLine = (v: ContactValues) => `[Portfolio] ${v.subject || "Nouveau message"} — ${v.name}`;
