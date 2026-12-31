import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, articleURL, readingTime, type Article } from "./articles";
import { Frame } from "./shared";

export function PostCard({ post }: { post: Article }) {
  return (
    <Link className="post-card" data-reveal href={articleURL(post)}>
      <div className="post-image"><Frame shot={post.cover} sizes="(max-width: 760px) 87vw, 38vw" /></div>
      <div className="post-meta">{post.category}<span>{readingTime(post)}</span></div>
      <h3>{post.title} <ArrowUpRight /></h3>
    </Link>
  );
}

export function JournalPreview() {
  return (
    <section className="journal-preview pad" aria-labelledby="notes-title">
      <div data-reveal>
        <div className="section-bar">
          <h2 id="notes-title">Studio <em>notes</em></h2>
          <Link className="text-link" href="/blog">All articles <ArrowUpRight /></Link>
        </div>
        <div className="post-grid">{articles.slice(0, 3).map(post => <PostCard key={post.slug} post={post} />)}</div>
      </div>
    </section>
  );
}