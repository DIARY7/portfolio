"use server";

import nodemailer from "nodemailer";
import { profile } from "@/lib/data";
import { SUCCESS, readValues, subjectLine, validate, type ContactState } from "@/lib/contact";

/** Sends the contact form through SMTP (see .env.example). */
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = readValues(formData);

  // Honeypot: bots fill hidden fields.
  if (formData.get("company")) return SUCCESS;

  const invalid = validate(values);
  if (invalid) return invalid;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    // No sending service configured: the client opens the visitor's mail app instead.
    return { status: "fallback", message: "Ouverture de ta messagerie…", values };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST || "smtp.gmail.com",
      port: Number(SMTP_PORT || 465),
      secure: Number(SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Portfolio" <${SMTP_USER}>`,
      to: profile.email,
      replyTo: `"${values.name.replace(/"/g, "")}" <${values.email}>`,
      subject: subjectLine(values),
      text: `De : ${values.name} <${values.email}>\n\n${values.message}`,
    });
    return SUCCESS;
  } catch (err) {
    console.error("sendMessage failed", err);
    return { status: "fallback", message: "Le serveur mail ne répond pas — ouverture de ta messagerie…", values };
  }
}
