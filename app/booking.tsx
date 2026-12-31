"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, ArrowLeft, Camera, Clapperboard, Layers, MapPin, UserRound, Tag } from "lucide-react";
import { DateField, ShootField, studioToday } from "./booking-fields";
import { categoryURL } from "./sessions";
import { useBooking } from "./flow";
import { buildPlan, coverageLabel, formats, subjects } from "./plans";
import { InstagramIcon, WhatsAppIcon, phoneLabel, whatsappURL } from "./contact-info";
import { Frame } from "./shared";
import { instagram, photos, studioPost } from "./portfolio";

const media = { Photography: Camera, Film: Clapperboard, Both: Layers };
type Errors = Partial<Record<"name" | "city" | "shoot" | "date", string>>;

export function Booking({ page = false }: { page?: boolean }) {
  const { enquiry, setEnquiry, planShoot, details, setDetails } = useBooking();
  const { shoot, coverage, brief, plan, session, firstBooking } = enquiry;
  const selectedImage = session?.image ?? (plan && (plan.reference ?? subjects[plan.subject].image));
  const [errors, setErrors] = useState<Errors>({});
  const shootButton = useRef<HTMLButtonElement>(null);
  const dateButton = useRef<HTMLButtonElement>(null);
  function clearError(key: keyof Errors) {
    if (errors[key]) setErrors(prev => ({...prev, [key]: undefined}));
  }

  const Heading = page ? "h1" : "h2";
  function field(key: "name" | "city" | "notes") {
    return {
      name: key, value: details[key],
      "aria-invalid": key !== "notes" && !!errors[key],
      "aria-describedby": key !== "notes" && errors[key] ? key + "-error" : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.currentTarget.value;
        if (key !== "notes") clearError(key);
        setDetails(prev => ({ ...prev, [key]: value }));
      },
    };
  }
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { name, city, date, notes } = details;
    const invalid: Errors = {};
    if (!name.trim()) invalid.name = "Enter your name.";
    if (!city.trim()) invalid.city = "Enter the city for your shoot.";
    if (!shoot) invalid.shoot = "Choose the type of shoot.";
    if (date && date < studioToday()) invalid.date = "Choose today or a later date.";
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      const target = invalid.name ? event.currentTarget.querySelector<HTMLInputElement>('[name="name"]')
        : invalid.city ? event.currentTarget.querySelector<HTMLInputElement>('[name="city"]')
        : invalid.shoot ? shootButton.current : dateButton.current;
      target?.focus({preventScroll: true});
      target?.scrollIntoView({block: "center"});
      return;
    }
    const writtenDate = date ? new Date(date + "T12:00:00").toLocaleDateString("en-GB", { dateStyle: "long" }) : "Date flexible";
    const reference = plan?.reference;
    const message = [
      "Hi Abdul, I’m " + name.trim() + ".",
      firstBooking
        ? "Could you confirm your availability and include the 10% first-booking discount in my quote?"
        : "Could you share your availability and a quote?",
      "",
      shoot + " · " + city.trim() + " · " + writtenDate,
      coverageLabel(coverage) + (plan ? " · " + plan.look + " style" : ""),
      ...(session ? ["Plan: " + session.name, ...session.notes.map(note => "• " + note)] : []),
      ...(reference ? ["Reference: " + reference.name + (reference.source ? " " + studioPost(reference.source) : "")] : []),
      ...(plan ? ["", "Shots I have in mind", ...buildPlan(plan).ideas.map(idea => "• " + idea)] : []),
      ...(notes.trim() ? ["", notes.trim()] : []),
    ].join("\n").replace(/\n{3,}/g, "\n\n");
    setEnquiry({ ...enquiry, brief: message });
    setCopied(false);
    setManual(false);
    requestAnimationFrame(() => {
      const heading = document.getElementById("review");
      heading?.focus({ preventScroll: true });
      heading?.closest(".review")?.scrollIntoView({ block: "start" });
    });
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      (document.getElementById("draft") as HTMLTextAreaElement)?.select();
      setManual(true);
    }
  }

  return (
    <section className={"booking pad" + (page ? " contact-page" : "")} id="booking" aria-labelledby="booking-heading">
      <div className="contact-copy" data-reveal>
        <p className="kicker">{page ? "Contact · Lahore, Pakistan" : "Get in touch"}</p>
        <Heading id="booking-heading" tabIndex={-1}>
          {page ? <>Let’s <em>talk</em></> : <>Book a <em>shoot</em></>}
        </Heading>
        <p className="body-text">Tell me about your shoot. Send your brief on WhatsApp or Instagram and I’ll put together a custom quote.</p>
        <div className="contact-links">
          <a className="text-link" href={whatsappURL()} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {phoneLabel} <ArrowUpRight />
          </a>
          <a className="text-link" href={instagram} target="_blank" rel="noreferrer"><InstagramIcon /> @thephotocompany.pk <ArrowUpRight /></a>
        </div>
        {page && (
          <Link className="compare-link" href="/plans">
            <span aria-hidden="true">
              {[photos.saffron, photos.onyx, photos.scarlet].map(shot => (
                <span key={shot.image}><Frame shot={shot} sizes="52px" /></span>
              ))}
            </span>
            Compare shoot plans <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
      <div className="enquiry" data-reveal>
        <form noValidate onSubmit={prepare} hidden={Boolean(brief)}>
          <label className="first-booking">
            <Tag aria-hidden="true" />
            <input type="checkbox" role="switch" checked={firstBooking}
              onChange={e => setEnquiry({ ...enquiry, firstBooking: e.currentTarget.checked })} />
            <span>Request <strong>10% off</strong> my first booking</span>
            <span className="offer-switch" aria-hidden="true" />
          </label>
          {selectedImage && (
            <div className="attached-plan">
              <span className="plan-preview" aria-hidden="true">
                <Frame shot={selectedImage} sizes="96px" />
              </span>
              <div>
                <h3>{session?.name ?? "Your shoot plan"}</h3>
                {session && (
                  <>
                    <p>{session.shoot} · {coverageLabel(coverage)}</p>
                    <p>{session.notes.join(" · ")}</p>
                  </>
                )}
                {plan && (
                  <>
                    <p>{buildPlan(plan).summary}</p>
                    {plan.reference && <p>Reference · {plan.reference.name}</p>}
                  </>
                )}
              </div>
              <div className="plan-actions">
                {session && <Link href={categoryURL(session.category)}>Change plan</Link>}
                {plan && <button type="button" aria-haspopup="dialog" onClick={() => planShoot({ plan, claim: firstBooking })}>Edit plan</button>}
                <button type="button" onClick={() => setEnquiry({ ...enquiry, session: undefined, plan: undefined })}>Remove plan</button>
              </div>
            </div>
          )}
          <div className="fields">
            <label>
              <span id="name-label">Your name</span>
              <span className="line-input">
                <UserRound aria-hidden="true" />
                <input required aria-labelledby="name-label" {...field("name")} autoComplete="name" placeholder="Full name" maxLength={90} />
              </span>
              {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
            </label>
            <label>
              <span id="city-label">City</span>
              <span className="line-input">
                <MapPin aria-hidden="true" />
                <input required aria-labelledby="city-label" {...field("city")} autoComplete="address-level2" placeholder="Lahore" maxLength={90} />
              </span>
              {errors.city && <span className="field-error" id="city-error">{errors.city}</span>}
            </label>
            {!plan && !session && (
              <ShootField value={shoot} triggerRef={shootButton} error={shoot ? undefined : errors.shoot}
                onChange={choice => {
                  clearError("shoot");
                  setEnquiry({ ...enquiry, shoot: choice });
                }} />
            )}
            <DateField value={details.date} triggerRef={dateButton} error={errors.date}
              onChange={date => {
                clearError("date");
                setDetails(prev => ({...prev, date}));
              }} />
          </div>
          {!plan && !session && (
            <fieldset>
              <legend>Coverage</legend>
              <div className="radio-options" style={{ "--position": formats.indexOf(coverage) } as React.CSSProperties}>
                {formats.map(item => {
                  const Icon = media[item];
                  return (
                    <label key={item}>
                      <input type="radio" name="coverage" value={item} checked={coverage === item}
                        onChange={() => setEnquiry({ ...enquiry, coverage: item })} />
                      <span><Icon aria-hidden="true" />{item}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          <label className="more-details">More details <small>(optional)</small>
            <textarea {...field("notes")} placeholder="Location, creative direction or shots you need…" maxLength={700} rows={2} />
          </label>
          <div className="enquiry-submit">
            <button type="submit" className="ink-button">Preview enquiry <ArrowUpRight /></button>
            <p className="form-note">You’ll review your message before sending.</p>
          </div>
        </form>
        {brief && (
          <div className="review">
            <button className="edit" onClick={() => {
              setEnquiry({ ...enquiry, brief: "" });
              requestAnimationFrame(() => document.querySelector<HTMLInputElement>("[name=name]")?.focus());
            }}><ArrowLeft size={18} /> Edit details</button>
            <h3 id="review" tabIndex={-1}>Your enquiry</h3>
            <textarea aria-label="Your enquiry" id="draft" value={brief} readOnly rows={plan || session ? 12 : 8} />
            <p>Open this draft in WhatsApp, or copy it and send it to @thephotocompany.pk on Instagram.</p>
            <div className="send-row">
              <a className="ink-button" href={whatsappURL(brief)} target="_blank" rel="noreferrer"><WhatsAppIcon /> Open WhatsApp</a>
              <button className="outline-button" onClick={copyMessage}>{copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy message"}</button>
            </div>
            <div role="status">{manual && <p className="form-note">The message is selected. Use your device’s Copy command.</p>}</div>
            <a className="text-link" href="https://ig.me/m/thephotocompany.pk" target="_blank" rel="noreferrer">Open Instagram <ArrowUpRight /></a>
          </div>
        )}
      </div>
    </section>
  );
}

