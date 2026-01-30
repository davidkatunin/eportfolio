import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Recipient, Sender } from "mailersend";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const apiKey = process.env.EMAIL_API_KEY;
    const fromEmail = process.env.MAIL_FROM;
    const toEmail = process.env.MAIL_TO;

    if (!apiKey || !fromEmail || !toEmail) {
      return NextResponse.json({ error: "Server not configured" }, { status: 500 });
    }

    const mailerSend = new MailerSend({ apiKey });

    const sentFrom = new Sender(fromEmail, "Portfolio Contact");
    const recipients = [new Recipient(toEmail, "David")];

    const subject = `New message from ${name}`;
    const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    const emailParams = new EmailParams()
      .setFrom(sentFrom)
      .setTo(recipients)
      .setSubject(subject)
      .setText(text);

    await mailerSend.email.send(emailParams);

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
