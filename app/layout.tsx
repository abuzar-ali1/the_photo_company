import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Navigation, RevealSections } from "./navigation";
import { BookingFlow } from "./flow";
import { Footer } from "./shared";
import "./globals.css";
import "./funnel.css";
import "./site.css";
import "./booking.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Abdul Muneem | The Photo Company, Lahore", template: "%s | The Photo Company" },
  description: "Explore Abdul Muneem’s photography and films in Lahore. Browse fashion, portrait, still life and wedding collections, or enquire about a shoot.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="home" className={geist.className}>
        <BookingFlow>
          <a className="skip" href="#main">Skip to content</a>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
          <RevealSections />
        </BookingFlow>
      </body>
    </html>
  );
}