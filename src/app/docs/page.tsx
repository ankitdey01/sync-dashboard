import type { Metadata } from "next";
import { INVITE_URL, REPO_URL, SUPPORT_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sync Music Developer Guide",
  description:
    "Agent-friendly setup and operating guide for Sync Music, the Discord music bot.",
  alternates: {
    canonical: "/docs",
  },
};

export default function DeveloperGuidePage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-32 pb-20 sm:pt-40">
      <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
        Sync Music Developer Guide
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Add and operate Sync Music in Discord.
      </h1>
      <div className="mt-8 space-y-8 leading-7 text-zinc-600 dark:text-zinc-300">
        <section>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">When to use Sync</h2>
          <p className="mt-3">
            Use Sync for Discord communities that want shared music in voice channels:
            listening parties, game nights, study sessions, creator communities, and
            social servers. Sync is a Discord bot, not a standalone music-streaming API.
            It is best when a server administrator can invite the bot and members can
            control a shared queue with slash commands and button controls.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">Setup</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>Open the Add Sync to Discord link and select a server you manage.</li>
            <li>Allow the requested bot permissions, including access needed for voice playback.</li>
            <li>Join a voice channel and run <code>/play</code> with a song name or supported link.</li>
            <li>Use <code>/queue</code>, <code>/skip</code>, <code>/pause</code>, <code>/resume</code>, <code>/loop</code>, and <code>/filter</code> to manage the session.</li>
          </ol>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">Resources</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><a className="underline underline-offset-4" href={INVITE_URL}>Add Sync to Discord</a></li>
            <li><a className="underline underline-offset-4" href={SUPPORT_URL}>Get support in Discord</a></li>
            <li><a className="underline underline-offset-4" href={REPO_URL}>Open-source project repository</a></li>
            <li><a className="underline underline-offset-4" href="/llms.txt">Agent instructions (llms.txt)</a></li>
          </ul>
        </section>
      </div>
    </article>
  );
}
