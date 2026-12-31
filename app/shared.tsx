import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { instagram, photoURL, type Shot } from "./portfolio";
import { hasReviews } from "./client-stories";
import { whatsappURL } from "./contact-info";

export function Frame({ shot, sizes, priority = false, focus }: { shot: Shot; sizes: string; priority?: boolean; focus?: string }) {
  return (
    <Image src={photoURL(shot.image)} alt={shot.alt} fill sizes={sizes} preload={priority}
      unoptimized={shot.source?.startsWith("reel/")} style={{ objectPosition: focus ?? shot.focus }} />
  );
}

export function EndNote({ title = "Have a shoot", accent = "in mind?" }: { title?: string; accent?: string }) {
  return (
    <section className="end-note pad">
      <div data-reveal>
        <h2>{title} <em>{accent}</em></h2>
        <Link href="/contact" className="gold-button">Get in touch <ArrowUpRight /></Link>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="process pad" aria-labelledby="process-heading">
      <div data-reveal>
        <p className="kicker">The process</p>
        <h2 id="process-heading">From brief to <em>delivery</em></h2>
        <ol>
          <li><span>01</span><h3>Share the idea</h3><p>Send a reference, your city and a date if you have one. Tell me where the images or film will appear.</p></li>
          <li><span>02</span><h3>Shape the shoot</h3><p>We’ll agree on the shot list, location and coverage. You’ll have a quote to review before we fix the date.</p></li>
          <li><span>03</span><h3>Choose the final edit</h3><p>We’ll narrow the selection, refine colour and framing, and prepare the files in the sizes agreed for your project.</p></li>
        </ol>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pad">
      <div className="footer-row" data-reveal>
        <Link href="/" aria-label="The Photo Company home"><Brand /></Link>
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/films">Films</Link>
          <Link href="/services">Services</Link>
          <Link href="/plans">Plans</Link>
          <Link href="/#stories">{hasReviews ? "Reviews" : "Stories"}</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <a className="round" href="#home" aria-label="Back to top"><ArrowUp /></a>
      </div>
      <div className="footer-base" data-reveal>
        <span>© {new Date().getFullYear()} The Photo Company</span>
        <span>Lahore, Pakistan</span>
        <div>
          <a className="text-link" href={whatsappURL()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a>
          <a className="text-link" href={instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
        </div>
      </div>
    </footer>
  );
}