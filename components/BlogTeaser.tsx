import Link from 'next/link';
import { posts, formatDate } from '@/lib/posts';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { ArrowButton } from './ArrowButton';

export function BlogTeaser() {
  return (
    <Section id="blog">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading eyebrow="From the desk" line1="DESIGN" line2="THOUGHTS" />
        <Reveal>
          <Link href="/blog/" className="hidden shrink-0 text-sm text-mute hover:text-orange sm:block">
            View all →
          </Link>
        </Reveal>
      </div>

      <ul className="mt-12 border-t border-hairline">
        {posts.map((post, i) => (
          <Reveal as="li" key={post.slug} delay={i * 0.04}>
            <Link
              href={`/blog/${post.slug}/`}
              className="group flex items-start gap-5 border-b border-hairline py-6 transition-colors hover:bg-white/[0.02]"
            >
              <div className="min-w-0 flex-1">
                <span className="text-[11px] uppercase tracking-wider text-orange">{post.tag}</span>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-bone sm:text-xl">
                  {post.title}
                </h3>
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
    </Section>
  );
}
