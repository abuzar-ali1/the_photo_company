import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cinema } from "../cinema";
import { EndNote } from "../shared";

export const metadata = {
  title: "Films & reels",
  description: "Explore short fashion films and wedding reels by The Photo Company. Plan a brand film, social edit or event highlight.",
};

export default function FilmsPage() {
  return (
    <div className="inside">
      <Cinema page />
      <section className="film-plans pad">
        <div data-reveal>
          <p className="kicker">Plan a film</p>
          <h2>What’s the <em>occasion?</em></h2>
        </div>
        <div data-reveal>
          <Link href="/plans/films">Brand films &amp; social reels <ArrowUpRight /></Link>
          <Link href="/plans/events">Weddings &amp; celebrations <ArrowUpRight /></Link>
        </div>
      </section>
      <EndNote />
    </div>
  );
}