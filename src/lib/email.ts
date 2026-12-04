import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

interface SendEmailInput {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

/**
 * Sends an email via configured SMTP, or records it in EmailLog when SMTP is not yet configured.
 */
export async function sendEmail({ to, subject, text, html }: SendEmailInput) {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const from =
    process.env.SMTP_FROM?.trim() || "GRANDMERIC EXIM <trade@grandmericexim.com>";

  if (!host || !user || !pass) {
    await prisma.emailLog.create({
      data: {
        to,
        subject,
        body: text,
        status: "LOGGED_NO_SMTP",
      },
    });
    return { sent: false, status: "LOGGED_NO_SMTP" as const };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject,
      text,
      html: html ?? text.replace(/\n/g, "<br/>"),
    });

    await prisma.emailLog.create({
      data: {
        to,
        subject,
        body: text,
        status: "SENT",
      },
    });
    return { sent: true, status: "SENT" as const };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown SMTP error";
    await prisma.emailLog.create({
      data: {
        to,
        subject,
        body: text,
        status: "FAILED",
        error: message,
      },
    });
    return { sent: false, status: "FAILED" as const, error: message };
  }
}

export function getAdminNotificationEmail(): string {
  return process.env.ADMIN_NOTIFICATION_EMAIL?.trim() || "admin@grandmericexim.com";
}
