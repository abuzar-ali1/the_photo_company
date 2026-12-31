"use client";

import { useBooking } from "./flow";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Grid2X2, X } from "lucide-react";
import { collections, number, photoURL, studioPost, type Shot } from "./portfolio";

// Interleave the collections so the overview shows the full range of work.
const allShots: Shot[] = Array.from({length: Math.max(...collections.map(c => c.shots.length))}, (_, i) =>
  collections.flatMap<Shot>(({shots}) => shots.slice(i, i + 1))
).flat();
const groups: { name: string; shots: Shot[] }[] = [{ name: "All", shots: allShots }, ...collections];

function Photo({ shot, full = false }: { shot: Shot; full?: boolean }) {
  return (
    <Image fill src={photoURL(shot.image)} alt={shot.alt} draggable={false}
      unoptimized={shot.source?.startsWith("reel/")}
      sizes={full ? "90vw" : "(max-width: 760px) 46vw, 30vw"}
      style={!full ? {objectPosition:shot.focus} : undefined} />
  );
}

export function Work({ page = false }: { page?: boolean }) {
  const [filter, setFilter] = useState(0);
  const { planShoot } = useBooking();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{x: number; y: number} | null>(null);
  const [group, setGroup] = useState(0);
  // A null index shows the contact sheet for the selected collection.
  const [index, setIndex] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const shots: Shot[] = groups[group].shots;
  const current = index === null ? undefined : shots[index];

  function select(collection: number, frame: number | null) {
    setGroup(collection);
    setIndex(frame);
    dialog.current?.scrollTo(0, 0);
    if (!dialog.current?.open) {
      setOpened(true);
      dialog.current?.showModal();
    }
  }

  function move(step: number) {
    setIndex(i => i === null ? null : (i + step + shots.length) % shots.length);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  }

  function endSwipe(e: PointerEvent) {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.3)) move(dx < 0 ? 1 : -1);
  }

  return (
    <section id="work" className={page ? "portfolio-page pad" : "work pad"} aria-labelledby="work-title">
      {page ? (
        <>
          <div className="page-intro">
            <div>
              <p className="kicker">Photography</p>
              <h1 id="work-title" className="page-title">The <em>portfolio</em></h1>
            </div>
            <div className="category-tabs" role="group" aria-label="Filter photographs">
              {groups.map(({name}, i) => (
                <button key={name} aria-pressed={filter === i} onClick={() => setFilter(i)}>{name}</button>
              ))}
            </div>
          </div>
          <div className="portfolio-grid" key={filter}>
            {groups[filter].shots.map((shot,i) => (
              <button key={shot.image} aria-label={"View " + shot.name} aria-haspopup="dialog"
                onClick={() => select(filter,i)}>
                <Photo shot={shot} />
                {!shot.source && <small>AI concept</small>}
                <span>{shot.name} <ArrowUpRight /></span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div data-reveal>
          <div className="section-bar">
            <h2 id="work-title">Selected <em>work</em></h2>
            <button className="gallery-link" aria-haspopup="dialog" onClick={() => select(0,null)}>
              <Grid2X2 /> All photos
            </button>
          </div>
          <div className="collections">
            {collections.map(({name,shots}, i) => (
              <button className="collection" data-reveal key={name} aria-label={"View " + name + " collection"}
                aria-haspopup="dialog" onClick={() => select(i+1,0)}>
                <Photo shot={shots[0]} />
                <span className="collection-name">{name}<ArrowUpRight /></span>
              </button>
            ))}
          </div>
        </div>
      )}
      <dialog className="lightbox" aria-label="Portfolio viewer" ref={dialog} onKeyDown={onKeyDown}
        onClose={() => setOpened(false)}>
        <div className="viewer-top">
          <div className="filters" role="group" aria-label="Choose a collection">
            {groups.map(({name}, i) => (
              <button key={name} aria-pressed={group===i} onClick={()=>select(i,null)}>{name}</button>
            ))}
          </div>
          <button className="round" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        {opened && (current && index !== null ? (
          <div className="viewer">
            <div className="viewer-frame" onPointerDown={e => {
                if (e.isPrimary) start.current = {x: e.clientX, y: e.clientY};
              }} onPointerCancel={() => { start.current = null; }} onPointerUp={endSwipe}>
              <Photo key={current.image} shot={current} full />
            </div>
            <div className="viewer-bottom">
              <div className="caption" aria-live="polite">
                <h3>{current.name}</h3>
                {current.source
                  ? <a className="text-link" href={studioPost(current.source)} target="_blank" rel="noreferrer">View on Instagram <ArrowUpRight /></a>
                  : <p>AI-generated concept</p>}
              </div>
              <button className="text-link similar" aria-haspopup="dialog" onClick={() => {
                dialog.current?.close();
                planShoot({ reference: current });
              }}>Plan a similar shoot <ArrowUpRight /></button>
              <div className="viewer-controls">
                <button aria-label="Show collection grid" className="round" onClick={() => select(group,null)}><Grid2X2 /></button>
                <button className="round" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
                <span>{number(index+1)} / {number(shots.length)}</span>
                <button className="round" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
              </div>
            </div>
          </div>
        ) : (
          <div className="contact-sheet">
            {shots.map((shot,i) => (
              <button key={shot.image} onClick={() => select(group,i)} aria-label={"View " + shot.name}>
                <span><Photo shot={shot} /></span>
                {shot.name}{!shot.source && <small> · AI concept</small>}
              </button>
            ))}
          </div>
        ))}
      </dialog>
    </section>
  );
}
