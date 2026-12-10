import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import StarsCanvas from "@/components/main/StarsBackground";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://ibii.dev"),
  // Framed as the template's live demo, not a second "Ibrahim Memon"
  // portfolio, so it doesn't compete with ibii.dev's home page for the name.
  title: "Developer Portfolio: Next.js portfolio template by Ibrahim Memon",
  description:
    "Live demo of Developer Portfolio, an open-source portfolio template for developers. Built with Next.js, TypeScript and Tailwind CSS, with a Three.js starfield background, by Ibrahim Memon.",
  keywords: [
    "developer portfolio template",
    "portfolio template",
    "Next.js portfolio template",
    "Tailwind CSS portfolio",
    "Three.js portfolio",
    "open source portfolio",
    "Ibrahim Memon",
  ],
  authors: [{ name: "Ibrahim Memon", url: "https://ibii.dev" }],
  openGraph: {
    type: "website",
    url: "/developer-portfolio",
    siteName: "ibii.dev",
    title: "Developer Portfolio: Next.js portfolio template",
    description:
      "Live demo of an open-source portfolio template for developers, built with Next.js, TypeScript and Tailwind CSS.",
    // Metadata URLs don't get basePath, so the prefix is written out.
    images: "/developer-portfolio/OpenGraph.jpg",
  },
  alternates: {
    canonical: "/developer-portfolio",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "http://schema.org",
              "@type": "Person",
              name: "Ibrahim Memon",
              jobTitle: "Software Engineer",
              url: "https://ibii.dev",
              sameAs: [
                "https://www.linkedin.com/in/ibrahimmemonn/",
                "https://github.com/ibrahimmemonn",
              ],
            }),
          }}
        />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-${process.env.NEXT_PRIVATE_GTID}`}
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-${process.env.NEXT_PRIVATE_GTID}');
            `,
          }}
        />
      </head>
      <body
        className={`${inter.className} bg-[#111] overflow-y-scroll overflow-x-hidden`}
      >
        <SpeedInsights />
        <Analytics />
        <StarsCanvas />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
