"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { hasReviews, isSample, stories } from "./client-stories";
import { number, photoURL, studioPost } from "./portfolio";
import { useBooking } from "./flow";

export function Stories() {
  const { planShoot } = useBooking();
  const [position, setPosition] = useState(0);
  const index = position % stories.length;
  const origin = useRef<{ x: number; y: number } | null>(null);
  const { shot } = stories[index];

  function move(delta: number) {
    setPosition(i => (i + delta + stories.length) % stories.length);
  }

  return (
    <section id="stories" className="stories pad" aria-labelledby="stories-title" aria-roledescription="carousel"
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={e => {
        const touch = e.touches[0];
        origin.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={e => {
        if (!origin.current) return;
        const dx = e.changedTouches[0].clientX - origin.current.x;
        const dy = e.changedTouches[0].clientY - origin.current.y;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) move(dx < 0 ? 1 : -1);
        origin.current = null;
      }}>
      <div className="story-picture" data-reveal>
        <Image key={shot.image} src={photoURL(shot.image)} alt={shot.alt} fill sizes="(max-width: 760px) 87vw, 34vw"
          unoptimized={shot.source?.startsWith("reel/")} draggable={false} style={{objectPosition: shot.focus}} />
      </div>
      <div className="story-content" data-reveal>
        <div className="story-heading">
          <h2 id="stories-title" className="kicker">{hasReviews ? "Client testimonials" : "Behind the frame"}</h2>
          {isSample && <span className="sample-label">Sample quote</span>}
        </div>
        <div className="story-slides" aria-live="polite" aria-atomic="true">
          {stories.map(({text, byline, shot}, i) => (
            <figure key={i} aria-hidden={i !== index}>
              {hasReviews ? <blockquote>“{text}”</blockquote> : <p>{text}</p>}
              <figcaption>{byline}{!hasReviews && shot.source && (
                <a className="text-link" href={studioPost(shot.source)} target="_blank" rel="noreferrer">
                  View on Instagram <ArrowUpRight />
                </a>
              )}</figcaption>
            </figure>
          ))}
        </div>
        <div className="story-footer">
          {stories.length > 1 && (
            <div className="story-controls">
              <button className="round" aria-label="Previous story" onClick={() => move(-1)}><ArrowLeft /></button>
              <span>{number(index + 1)} / {number(stories.length)}</span>
              <button className="round" aria-label="Next story" onClick={() => move(1)}><ArrowRight /></button>
            </div>
          )}
          <button className="text-link" aria-haspopup="dialog" onClick={() => planShoot({ claim: true })}>
            Get 10% off your first booking <ArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
}