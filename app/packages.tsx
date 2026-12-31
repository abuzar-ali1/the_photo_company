import Link from "next/link";
import { Plus } from "lucide-react";
import { categories, categoryURL, type Category } from "./sessions";
import { PlanButton, PlanCards } from "./plan-cards";

const faq = [
  ["How much will my shoot cost?", "Each quote depends on the location, shoot length, number of looks or products, and the photos or edits you need. Select a plan and send your details so the studio can price your brief."],
  ["Can I change what’s in a plan?", "Yes. Select the closest plan and use the details box to add or remove anything. Mention additional locations, people, outfits or film formats you have in mind."],
  ["How do I request the first-booking offer?", "Select the 10% first-booking offer here or on the enquiry form. The request will appear in your draft for the studio to confirm in your quote."],
  ["When is my date confirmed?", "Sending an enquiry starts the conversation. The studio will check availability and confirm the date and terms with you directly."],
  ["When will I get my files?", "Share your deadline when you enquire. The studio will agree on a delivery date with you based on the number of images and the editing involved."],
];

export function Questions() {
  return (
    <section className="questions pad" aria-labelledby="faq-heading">
      <div data-reveal>
        <p className="kicker">Before you book</p>
        <h2 id="faq-heading">Common <em>questions</em></h2>
      </div>
      <div className="services" data-reveal>
        {faq.map(([title, text]) => (
          <details name="faq" key={title}>
            <summary>{title}<Plus /></summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Packages({ category }: { category: Category }) {
  return (
    <div className="inside">
      <section className="packages pad">
        <div className="page-intro">
          <div>
            <p className="kicker">Photography &amp; film</p>
            <h1 className="page-title">Shoot <em>plans</em></h1>
          </div>
          <PlanButton />
        </div>
        <nav className="category-tabs" aria-label="Shoot categories">
          {categories.map(({name, slug}) => (
            <Link key={slug} href={categoryURL(slug)} scroll={false} aria-label={name} aria-current={category.slug === slug ? "page" : undefined}>
              {slug === "events" ? <>Events<span> &amp; weddings</span></> : name}
            </Link>
          ))}
        </nav>
        <PlanCards category={category} />
      </section>
      <Questions />
    </div>
  );
}