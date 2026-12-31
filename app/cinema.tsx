"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { films, number, photoURL, studioPost } from "./portfolio";

const genres = ["Fashion", "Weddings"] as const;

export function Cinema({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  const [genre, setGenre] = useState<(typeof genres)[number]>("Fashion");
  const [index, setIndex] = useState(0);
  const active = films[genre][index];

  return (
    <section id="films" className={"cinema pad" + (page ? " film-page" : "")} aria-labelledby="films-heading">
      <div className="film-info" data-reveal>
        <p className="kicker">Short films</p>
        <Title id="films-heading" className={page ? "page-title" : undefined}>In <em>motion</em></Title>
        <div className="filters" role="group" aria-label="Film categories">
          {genres.map(name => (
            <button key={name} onClick={() => {setIndex(0); setGenre(name);}} aria-pressed={genre === name}>
              {name}
            </button>
          ))}
        </div>
        <div className="reels">
          {films[genre].map(({name, image, source, focus}, i) => (
            <a href={studioPost(source)} key={source} target="_blank" rel="noreferrer"
              onMouseEnter={() => setIndex(i)} onFocus={() => setIndex(i)}
              className={i === index ? "reel active" : "reel"} aria-label={"Watch " + name + " on Instagram"}>
              <span className="reel-number">{number(i+1)}</span>
              <span className="reel-mini"><Image src={photoURL(image)} fill alt="" unoptimized style={{objectPosition:focus}} /></span>
              <h3>{name}</h3><ArrowUpRight />
            </a>
          ))}
        </div>
        <p className="film-note">Films open on Instagram</p>
      </div>
      <a className="film-screen" data-reveal href={studioPost(active.source)} target="_blank" rel="noreferrer"
        aria-label={"Play " + active.name + " on Instagram"}>
        <Image key={active.image} preload={page} fill src={photoURL(active.image)} unoptimized alt="" style={{objectPosition:active.focus}} />
        <span className="play"><Play size={21} strokeWidth={1} fill="currentColor" /></span>
        <span className="playing-title">{active.name}</span>
      </a>
    </section>
  );
}
