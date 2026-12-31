import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, articleURL, readingTime } from "../articles";
import { PostCard } from "../journal";
import { EndNote, Frame } from "../shared";

export const metadata = {
  title: "Studio notes · Photography blog",
  description: "Field notes and practical guides for portraits, fashion campaigns, product photography, film and weddings from Abdul Muneem’s studio.",
};

export default function Blog() {
  const [lead, ...others] = articles;
  return (
    <div className="inside">
      <section className="blog-intro pad">
        <p className="kicker">The blog</p>
        <h1 className="page-title">Studio <em>notes</em></h1>
        <Link className="lead-story" href={articleURL(lead)}>
          <div className="post-image"><Frame shot={lead.cover} priority sizes="(max-width: 760px) 88vw, 46vw" /></div>
          <div>
            <p className="post-meta">{lead.category}<span>{readingTime(lead)}</span></p>
            <h2>{lead.title}</h2>
            <p className="body-text">{lead.intro}</p>
            <span className="text-link">Read article <ArrowUpRight /></span>
          </div>
        </Link>
      </section>
      <section className="all-stories pad" aria-label="More articles">
        <div className="post-grid">{others.map(post => <PostCard key={post.slug} post={post} />)}</div>
      </section>
      <EndNote />
    </div>
  );
}