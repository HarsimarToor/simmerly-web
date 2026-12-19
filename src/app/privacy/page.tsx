import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `Privacy | ${site.name}`,
  description: `How ${site.name} handles the details you send us.`,
};

export default function Privacy() {
  return (
    <main className="min-h-svh bg-paper py-24 text-ink-950">
      <div className="edge max-w-[48rem]">
        <Link href="/" className="text-[0.9375rem] font-medium text-sun-700 underline underline-offset-4">Back to home</Link>
        <h1 className="mt-8 text-[clamp(2rem,5vw,3.25rem)] font-semibold tracking-[-0.03em]">Privacy</h1>
        <div className="mt-8 grid gap-5 text-lg leading-relaxed text-ink-800">
          <p>
            When you contact us through Messenger, email or the form on this site, we receive your name, business name and
            message. We use them only to reply to you and to prepare a quote. We don&apos;t sell or share them.
          </p>
          <p>
            The contact form on this site doesn&apos;t store anything. It writes your message and opens Messenger, where you
            choose whether to send it.
          </p>
          <p>
            We handle personal information in line with the Philippine Data Privacy Act of 2012. To see or delete what we
            have about you, message us or email <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
