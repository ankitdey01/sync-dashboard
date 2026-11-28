import {ClerkProvider} from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@fontsource/nebula-sans/400.css";
import "@fontsource/nebula-sans/500.css";
import "@fontsource/nebula-sans/600.css";
import "@fontsource/nebula-sans/700.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Preloader } from "@/components/site/Preloader";
import { SiteNav } from "@/components/site/SiteNav";
import { TapedFooter } from "@/components/ui/footer-taped-design";
import { AppErrorBoundary } from "@/components/error-boundary";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sync, Discord Music Bot",
  description:
    "Sync plays music right inside your Discord Server. Queues, filters, playlists and button controls.",
  metadataBase: new URL("https://thesyncmusic.vercel.app"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Sync, Music for your Discord, without the drama",
    description:
      "Multi-platform playback, queues, filters and playlists. Trusted in 1,400+ servers.",
    type: "website",
    url: "/",
    siteName: "Sync Music",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sync — Music for your Discord, without the drama",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sync, Music for your Discord, without the drama",
    description:
      "Multi-platform playback, queues, filters and playlists. Trusted in 1,400+ servers.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-zinc-950 dark:bg-[#0a0a0a] dark:text-white">
        <AppErrorBoundary>
        <ClerkProvider appearance={clerkAppearance}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            forcedTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
          <Preloader />
          <SiteNav />
          <main className="flex-1">{children}</main>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "SoftwareApplication",
                    "@id": "https://thesyncmusic.vercel.app/#app",
                    name: "Sync Music",
                    applicationCategory: "MusicApplication",
                    operatingSystem: "Discord",
                    url: "https://thesyncmusic.vercel.app/",
                    description:
                      "Sync Music is a Discord music bot for shared voice-channel playback, queues, filters, and playlists.",
                    sameAs: ["https://github.com/ankitdey01/sync-main-music-bot-djs"],
                  },
                  {
                    "@type": "Organization",
                    "@id": "https://thesyncmusic.vercel.app/#org",
                    name: "Sync Music",
                    url: "https://thesyncmusic.vercel.app/",
                    sameAs: [
                      "https://github.com/ankitdey01/sync-main-music-bot-djs",
                      "https://discord.gg/Bvt89hwNX9",
                    ],
                    contactPoint: [
                      {
                        "@type": "ContactPoint",
                        contactType: "customer support",
                        url: "https://thesyncmusic.vercel.app/contact",
                        availableLanguage: ["en"],
                      },
                    ],
                  },
                ],
              }),
            }}
          />
          <TapedFooter />
          {/* Bottom blur margin - soft fade so first-paint and scrolled content melt into the page edge */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 bg-gradient-to-t from-[#0a0a0a]/90 to-transparent backdrop-blur-sm [mask-image:linear-gradient(to_top,black,transparent)]"
          />
          </ThemeProvider>
        </ClerkProvider>
        </AppErrorBoundary>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}