import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MapPin, Play } from "lucide-react";
import { PhotographerName } from "./wordmark";

export function Hero() {
  return (
    <section className="hero pad" aria-label="About Abdul Muneem">
      <div className="portrait">
        {/* Temporary portrait. Use a wide replacement with the eyes around 71% across, 32% down. */}
        <Image fill src="/photos/photographer.webp" sizes="100vw" preload unoptimized
          alt="Illustrative portrait of a photographer holding a camera in a sunlit studio" />
      </div>
      <div className="intro">
        <p className="kicker">Photographer &amp; filmmaker</p>
        <PhotographerName />
        <p className="bio">I lead a photography and film studio in Lahore. My work spans fashion, portraits and weddings, with an eye for the moments between takes.</p>
        <div className="hero-actions">
          <Link className="gold-button" href="/portfolio">View portfolio <ArrowDownRight /></Link>
          <Link className="watch" href="/films"><span><Play size={14} fill="currentColor" strokeWidth={1} /></span> Watch films</Link>
        </div>
      </div>
      <p className="location"><MapPin size={16} strokeWidth={1.6} /> Lahore, Pakistan</p>
    </section>
  );
}