import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EndNote, Process } from "../shared";
import { Stories } from "../stories";
import { PhotographerName } from "../wordmark";

export const metadata = {
  title: "About Abdul Muneem",
  description: "Meet Abdul Muneem, the Lahore photographer and filmmaker behind The Photo Company, and see how the studio plans a shoot.",
};

export default function About() {
  return (
    <div className="inside">
      <section className="founder pad">
        <div className="founder-picture">
          <Image fill sizes="(max-width:760px) 88vw, 42vw" preload unoptimized src="/photos/photographer.webp"
            alt="Illustrative portrait of a photographer holding a camera in a sunlit studio" />
        </div>
        <div className="founder-copy">
          <p className="kicker">Behind the camera</p>
          <PhotographerName />
          <p>I’m a photographer and filmmaker based in Lahore. I lead The Photo Company, where we make portraits, fashion campaigns, product photographs and films.</p>
          <p>I’m drawn to the small shifts that change a picture. A hand relaxing, fabric catching the light, a glance across a room. I’ll guide you through the setup and leave enough space for those moments to happen.</p>
          <Link className="text-link" href="/portfolio">Explore my work <ArrowUpRight /></Link>
        </div>
      </section>
      <Process />
      <Stories />
      <EndNote />
    </div>
  );
}