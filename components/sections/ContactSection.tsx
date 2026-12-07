"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Download, Mail, Send } from "lucide-react";
import { contactContent, siteConfig } from "@/data/content";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ContactResponse {
  ok?: boolean;
  mode?: "email-client" | "formspree";
  message?: string;
  error?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "email-client"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const emailDraftHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Portfolio message from ${name.trim() || "visitor"}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      let data: ContactResponse;
      try {
        data = (await res.json()) as ContactResponse;
      } catch {
        setStatus("email-client");
        setFeedback(
          "The contact service returned an unreadable response. Open the pre-filled email draft instead."
        );
        return;
      }

      if (data.mode === "email-client") {
        setStatus("email-client");
        setFeedback(
          data.message ||
            "Direct message delivery isn't configured. Open the email draft to send this message."
        );
        return;
      }

      if (!res.ok || data.ok === false) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please double-check your inputs."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Signal received! I'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("email-client");
      setFeedback(
        "Couldn't reach the contact service. Open the pre-filled email draft to send your message."
      );
    }
  };

  const socials = [
    {
      label: "GitHub",
      handle: "@prashaanttt-spec",
      href: siteConfig.links.github,
      icon: <GithubIcon className="h-5 w-5 text-[var(--lime-text)]" />,
    },
    {
      label: "LinkedIn",
      handle: "Prashant Singh Mandal",
      href: siteConfig.links.linkedin,
      icon: <LinkedinIcon className="h-5 w-5 text-[var(--ultra)]" />,
    },
    {
      label: "Instagram",
      handle: "@prashaanttt._",
      href: siteConfig.links.instagram,
      icon: <InstagramIcon className="h-5 w-5 text-[var(--coral)]" />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={contactContent.eyebrow}
          headingPrefix={contactContent.headingPrefix}
          headingAccent={contactContent.headingAccent}
          subtitle={contactContent.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels — Email & Socials ONLY (no phone number) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <GlassCard tilt={false} glowColor="ultra" className="p-6">
              <p className="font-mono-label text-[11px] text-[var(--lime-text)]">
                Direct Frequency
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {siteConfig.location}
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--surface-2)]/65 p-3.5 transition hover:border-[var(--border-hover)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface)]">
                      <Mail className="h-5 w-5 text-[var(--lime-text)]" />
                    </span>
                    <div>
                      <span className="block font-display text-sm font-bold text-[var(--fg-page)]">
                        Email
                      </span>
                      <span className="block text-xs text-[var(--muted)]">
                        {siteConfig.email}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--muted)] transition group-hover:text-[var(--lime-text)]">
                    ↗
                  </span>
                </a>

                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--surface-2)]/65 p-3.5 transition hover:border-[var(--border-hover)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface)]">
                        {item.icon}
                      </span>
                      <div>
                        <span className="block font-display text-sm font-bold text-[var(--fg-page)]">
                          {item.label}
                        </span>
                        <span className="block text-xs text-[var(--muted)]">
                          {item.handle}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono-label text-xs text-[var(--muted)] transition group-hover:text-[var(--lime-text)]">
                      ↗
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-6 border-t border-[var(--border-glass)] pt-5">
                <MagneticButton
                  href={siteConfig.resumeUrl}
                  download="Prashant-Singh-Mandal-Resume.pdf"
                  className="font-mono-label flex w-full items-center justify-center gap-2 rounded-full bg-[var(--lime)] px-5 py-3 text-xs font-bold text-[#0B0A10] shadow-[0_0_24px_rgba(198,255,61,0.28)] transition hover:brightness-105"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>

          {/* Send a Signal Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <GlassCard tilt={false} glowColor="lime" className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono-label text-[11px] text-[var(--muted)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface-2)]/70 px-4 py-3 text-sm text-[var(--fg-page)] placeholder:text-[var(--muted)]/75 focus:border-[var(--lime)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono-label text-[11px] text-[var(--muted)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface-2)]/70 px-4 py-3 text-sm text-[var(--fg-page)] placeholder:text-[var(--muted)]/75 focus:border-[var(--lime)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono-label text-[11px] text-[var(--muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an internship, tech collaboration, or video editing project..."
                    className="w-full resize-y rounded-xl border border-[var(--border-glass)] bg-[var(--surface-2)]/70 px-4 py-3 text-sm text-[var(--fg-page)] placeholder:text-[var(--muted)]/75 focus:border-[var(--lime)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <MagneticButton
                    type="submit"
                    disabled={status === "submitting"}
                    className="font-mono-label inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-6 py-3.5 text-xs font-bold text-[#0B0A10] shadow-[0_0_26px_rgba(198,255,61,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === "submitting" ? "Transmitting..." : "Send Signal"}
                  </MagneticButton>

                  <span className="font-mono-label text-[10px] text-[var(--muted)]">
                    POST /api/contact
                  </span>
                </div>

                {status === "success" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--lime)]/45 bg-[var(--lime)]/14 p-3.5 text-xs text-[var(--fg-page)] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lime-text)]" />
                    <span>{feedback}</span>
                  </div>
                ) : null}

                {status === "email-client" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--ultra)]/45 bg-[var(--ultra)]/10 p-3.5 text-xs text-[var(--fg-page)] sm:text-sm"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ultra)]" />
                    <div className="space-y-2">
                      <p>{feedback}</p>
                      <a
                        href={emailDraftHref}
                        className="font-semibold text-[var(--ultra)] underline underline-offset-2"
                      >
                        Open pre-filled email
                      </a>
                    </div>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    className="rounded-xl border border-[var(--coral)]/50 bg-[var(--coral)]/14 p-3.5 text-xs text-[var(--fg-page)] sm:text-sm"
                  >
                    {feedback}
                  </div>
                ) : null}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
