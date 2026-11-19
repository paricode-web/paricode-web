import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { email } from "@/data/socials";
import { dict, isLang } from "@/data/dictionary";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict[lang].nav.contact } : {};
}

export default async function Contact({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = dict[lang].contact;
  return (
    <Section eyebrow={c.eyebrow} title={c.title}>
     <ContactForm
  email={email}
  labels={{
    name: c.name, emailLabel: c.emailLabel, message: c.message, send: c.send,
    sending: c.sending, success: c.success, error: c.error, subject: c.subject,
  }}
/>
    </Section>
  );
}
