import { NextResponse } from "next/server";
import { siteConfig } from "@/data/content";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please write a message between 10 and 3000 characters.",
        },
        { status: 400 }
      );
    }

    const formspreeUrl =
      process.env.FORMSPREE_ENDPOINT || siteConfig.formspreeEndpoint;

    if (formspreeUrl) {
      const upstream = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "Could not relay message via Formspree." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "formspree",
        message: "Thanks! Your message has been sent.",
      });
    }

    return NextResponse.json(
      {
        ok: false,
        mode: "email-client",
        message:
          "Direct message delivery isn't configured. Open the pre-filled email draft to send this message.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
