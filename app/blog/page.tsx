import type { Metadata } from 'next';
import Link from 'next/link';
import { posts, formatDate } from '@/lib/posts';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { ArrowButton } from '@/components/ArrowButton';

export const metadata: Metadata = {
  title: 'Blog — From the Desk',
  description:
    'Writing on machine learning, computer vision, and GenAI — from someone who ships them. How gradient-boosted trees work, graph-based time-series anomaly detection, XGBoost vs LightGBM, building Rakshak, and zero-hallucination RAG.',
};

export default function BlogIndex() {
  return (
    <>
      <Nav />
      <main className="shell pb-24 pt-28 sm:pt-32">
        <Reveal>
          <Link href="/" className="text-sm text-mute transition-colors hover:text-orange">
            ← Back home
          </Link>
          <h1 className="mt-8 section-heading text-display-lg">
            <span className="line-1">FROM THE</span>
            <span className="line-2">DESK</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
            Notes on the things I actually build — machine learning, computer vision, and GenAI
            agents. Fewer buzzwords, more of what worked and what didn&apos;t.
          </p>
        </Reveal>

        <ul className="mt-14 border-t border-hairline">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.04}>
              <Link
                href={`/blog/${post.slug}/`}
                className="group flex items-start gap-5 border-b border-hairline py-7 transition-colors hover:bg-white/[0.02]"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] uppercase tracking-wider text-orange">{post.tag}</span>
                  <h2 className="mt-1.5 font-display text-xl font-semibold text-bone sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">{post.excerpt}</p>
                  <p className="mt-3 text-xs uppercase tracking-wider text-mute-dark">
                    {formatDate(post.date)} · {post.readMinutes} min read
                  </p>
                </div>
                <ArrowButton tone="dark" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
