import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Sync Music",
  description:
    "Learn what Sync Music is, who it helps, and how the Discord music bot is designed for shared listening.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-32 pb-20 sm:pt-40">
      <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
        About Sync Music
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Shared music for Discord communities.
      </h1>
      <div className="mt-8 space-y-6 leading-7 text-zinc-600 dark:text-zinc-300">
        <p>
          Sync Music is a Discord music bot built for the small moments that make
          an online community feel like a real room: a game night, a study session,
          a listening party, or a server&apos;s regular hangout. Members can add Sync to
          a server, join a voice channel, and use straightforward slash commands to
          play songs, build a queue, and keep everyone in the same session.
        </p>
        <p>
          The product focuses on dependable shared controls instead of a command
          maze. Sync supports multi-platform playback through its music pipeline,
          queue management, looping, seeking, volume changes, Now Playing embeds,
          button controls, audio filters, and personal playlists. The bot is designed
          to make those features discoverable for both first-time members and busy
          moderators managing a larger server.
        </p>
        <p>
          Sync is free for its core playback experience. As the community grows, the
          team plans optional plans for added capacity and priority features while
          keeping the basics available to every server. For product help, feedback,
          privacy questions, or an issue with a session, visit the{" "}
          <Link href="/contact" className="underline underline-offset-4">
            Sync Music contact page
          </Link>{" "}
          or the support server.
        </p>
      </div>
    </article>
  );
}
