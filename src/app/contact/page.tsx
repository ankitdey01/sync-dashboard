import type { Metadata } from "next";
import { SUPPORT_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Sync Music",
  description:
    "Contact Sync Music for Discord bot support, privacy questions, product feedback, and server setup help.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-32 pb-20 sm:pt-40">
      <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
        Contact Sync Music
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Help for your server, without the runaround.
      </h1>
      <div className="mt-8 space-y-6 leading-7 text-zinc-600 dark:text-zinc-300">
        <p>
          The quickest way to contact Sync Music is through the official Discord
          support server. Use it for setup help, playback problems, queue or
          playlist questions, feature feedback, and reports about a server session.
          Include the affected server&apos;s name, the command you used, and what happened
          so the team can understand the issue without asking you to repeat the basics.
        </p>
        <p>
          Server owners can also use the support server when they need help inviting
          Sync, checking permissions, or diagnosing voice-channel playback. Never post
          Discord account credentials, tokens, or other sensitive information in a
          public channel. The team will not ask for a password or token to troubleshoot
          ordinary bot behavior.
        </p>
        <p>
          For privacy requests, including requests to access or delete personal data,
          please state that the request concerns privacy and identify the Discord account
          or server involved. Review the <a href="/privacy" className="underline underline-offset-4">Privacy Policy</a>{" "}
          for the data Sync uses to operate the bot. The support team will confirm the
          appropriate next step and may request limited identifying details to protect
          an account from an unauthorized deletion request.
        </p>
        <p>
          <a
            href={SUPPORT_URL}
            className="font-medium underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Join the Sync Music support server
          </a>
        </p>
      </div>
    </article>
  );
}
