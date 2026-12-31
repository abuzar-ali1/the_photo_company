"use client";

import { useState } from "react";
import Link from "next/link";
import { useBooking } from "./flow";
import { photos, collections } from "./portfolio";
import { Frame } from "./shared";
import { categoryURL } from "./sessions";
import { ArrowUpRight, Box, Clapperboard, Focus, Heart, Plus, Shirt } from "lucide-react";

const services = [
  { title: "Campaigns & lookbooks", Icon: Shirt, image: photos.saffron, category: "fashion", shoot: "Fashion campaign",
    info: "A collection shoot can cover the campaign, individual looks and close-ups of fabric and fit. Share your moodboard, number of looks and launch date." },
  { title: "Portraits", Icon: Focus, image: photos.onyx, category: "portraits", shoot: "Portrait",
    info: "Individual portraits and team photographs in the studio or on location. I’ll guide you through the session, from choosing what to wear to finding a natural pose." },
  { title: "Product photography", Icon: Box, image: collections[2].shots[0], category: "products", shoot: "Product",
    info: "Clean catalogue images and styled still life for online shops, launches and social media. Tell me the number of products and the angles you need." },
  { title: "Film & social", Icon: Clapperboard, image: photos.scarlet, category: "films", shoot: "Brand film",
    info: "Collection films, product launches and short edits for social media. Tell me where the film will run so we can plan its framing and length." },
  { title: "Weddings & events", Icon: Heart, image: photos.dance, category: "events", shoot: "Wedding",
    info: "Photography and film for weddings, family celebrations and corporate events. Share your dates, locations and the people or moments you want me to look out for." },
];

export function Studio({ page = false }: { page?: boolean }) {
  const { enquiry, setEnquiry } = useBooking();
  const [active, setActive] = useState(0);
  const service = services[active];

  function select(type: string) {
    setEnquiry({
      shoot: type, firstBooking: enquiry.firstBooking, brief: "",
      coverage: type === "Brand film" ? "Film" : type === "Wedding" ? "Both" : "Photography",
    });
  }

  if (page) {
    return (
      <section className="service-page pad">
        <div className="service-info">
          <p className="kicker">Studio services</p>
          <h1 className="page-title">What we <em>shoot</em></h1>
          <div className="service-picker" role="group" aria-label="Select service">
            {services.map(({ title, Icon }, i) => (
              <button key={title} aria-pressed={active === i} onClick={() => setActive(i)}>
                <Icon /> {title} <ArrowUpRight />
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="service-feature">
          <div className="service-image" key={service.title}>
            <Frame shot={service.image} focus={service.image === photos.saffron ? "50% 23%" : undefined} sizes="(max-width:760px) 88vw, 44vw" priority />
          </div>
          <h2>{service.title}</h2>
          <p>{service.info}</p>
          <div>
            <Link className="gold-button" href={categoryURL(service.category)}>View plans <ArrowUpRight /></Link>
            <Link className="text-link" href="/contact" onClick={() => select(service.shoot)}>Get a quote <ArrowUpRight /></Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="studio" className="studio pad" aria-labelledby="studio-heading">
      <div className="studio-heading" data-reveal>
        <p className="kicker">Services</p>
        <h2 id="studio-heading">Plan your <em>shoot</em></h2>
        <p className="body-text">Choose a service to see what’s included and what to share when you get in touch.</p>
        <Link className="gold-button" href="/plans">Compare shoot plans <ArrowUpRight /></Link>
      </div>
      <div className="services" data-reveal>
        {services.map(({title, Icon, shoot, info}) => (
          <details name="service" key={title}>
            <summary><Icon />{title}<Plus /></summary>
            <div>
              <p className="body-text">{info}</p>
              <a className="text-link" href="#booking" onClick={() => select(shoot)}>Enquire about this service <ArrowUpRight /></a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
