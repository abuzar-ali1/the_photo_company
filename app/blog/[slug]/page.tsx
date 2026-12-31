import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles, articleURL, readingTime } from "../../articles";
import { Frame } from "../../shared";

type BlogPage = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({slug}) => ({slug}));
}

async function getPost({ params }: BlogPage) {
  const {slug} = await params;
  return articles.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: BlogPage) {
  const post = await getPost(props);
  return {title: post.title, description: post.intro};
}

export default async function ArticlePage(props: BlogPage) {
  const post = await getPost(props);
  const next = articles[(articles.indexOf(post) + 1) % articles.length];
  return (
    <div className="inside">
      <article>
        <header className="article-head pad">
          <div>
            <Link href="/blog" className="text-link"><ArrowLeft /> All articles</Link>
            <p className="post-meta">{post.category}<span>{readingTime(post)}</span></p>
            <h1>{post.title}</h1>
            <p className="body-text">{post.intro}</p>
          </div>
          <div className="post-image"><Frame shot={post.cover} priority sizes="(max-width: 760px) 90vw, 38vw" /></div>
        </header>
        <div className="article-body pad">
          <div>
            {post.sections.map(([title, paragraph], i) => (
              <Fragment key={title}>
                <section data-reveal>
                  <h2>{title}</h2>
                  <p>{paragraph}</p>
                </section>
                {i === 1 && (
                  <div className="article-image" data-reveal>
                    <Frame shot={post.detail} sizes="(max-width:760px) 88vw, 760px" />
                  </div>
                )}
              </Fragment>
            ))}
            <aside data-reveal>
              <p className="kicker">For your brief</p>
              <p>{post.takeaway}</p>
              <Link href={post.plans} className="ink-button">Explore shoot plans <ArrowUpRight /></Link>
            </aside>
          </div>
        </div>
      </article>
      <Link className="next-article pad" href={articleURL(next)}>
        <span className="kicker">Read next</span>
        <span>{next.title} <ArrowUpRight /></span>
      </Link>
    </div>
  );
}