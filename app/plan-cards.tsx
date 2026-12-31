"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus, Tag } from "lucide-react";
import { useBooking } from "./flow";
import { coverageLabel } from "./plans";
import { type Category } from "./sessions";
import { Frame } from "./shared";

export function PlanCards({ category }: { category: Category }) {
  const { enquiry, setEnquiry } = useBooking();
  const { firstBooking } = enquiry;
  return (
    <>
      <div className="plan-strip">
        <p>Choose a starting point. We’ll confirm the details and price with you.</p>
        <button className="discount-toggle" aria-pressed={firstBooking}
          onClick={() => setEnquiry({ ...enquiry, firstBooking: !firstBooking, brief: "" })}>
          <Tag size={16} /> {firstBooking ? "10% first-booking offer selected" : "10% off your first booking"}
          {firstBooking ? <Check size={17} /> : <Plus size={17} />}
        </button>
      </div>
      <div className="session-grid" key={category.slug}>
        {category.sessions.map(session => (
          <article className="session-card" data-reveal key={session.name}>
            <div className="session-image">
              <Frame shot={session.image} sizes="(max-width:760px) 90vw, 29vw" />
              <span>{coverageLabel(session.coverage)}</span>
            </div>
            <div className="session-copy">
              <h2>{session.name}</h2>
              <ul>{session.notes.map(note => <li key={note}><Check size={17} />{note}</li>)}</ul>
              <div>
                <span>Custom quote</span>
                <Link className="text-link" href="/contact" aria-label={"Choose " + session.name}
                  onClick={() => setEnquiry({
                    firstBooking, shoot: session.shoot, coverage: session.coverage, brief: "",
                    session: { ...session, category: category.slug },
                  })}>
                  Choose plan <ArrowUpRight />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function PlanButton() {
  const { planShoot } = useBooking();
  return (
    <button className="gold-button" aria-haspopup="dialog" onClick={() => planShoot({})}>
      Build a shot list <ArrowUpRight />
    </button>
  );
}
