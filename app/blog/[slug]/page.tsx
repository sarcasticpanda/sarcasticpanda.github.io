import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost, formatDate } from '@/lib/posts';
import { postBodies } from '@/components/posts';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const Body = postBodies[slug];
  if (!post || !Body) notFound();

  const idx = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(idx + 1) % posts.length];

  return (
    <>
      <Nav />
      <main className="pb-24 pt-14 sm:pt-16">
        <article className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <Reveal>
            <Link href="/blog/" className="text-sm text-mute transition-colors hover:text-orange">
              ← All posts
            </Link>
            <div className="mt-4 border-b border-hairline pb-6">
              <span className="text-xs uppercase tracking-[0.2em] text-orange">{post.tag}</span>
              <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-bone sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-4 text-xs uppercase tracking-wider text-mute">
                {formatDate(post.date)} · {post.readMinutes} min read
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="prose mt-10">
              <Body />
            </div>
          </Reveal>

          {/* Next post */}
          <Reveal delay={0.05}>
            <Link
              href={`/blog/${next.slug}/`}
              className="group mt-20 flex items-center justify-between gap-4 border-t border-hairline pt-8"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-mute">Next post</p>
                <p className="mt-1 font-display text-xl font-semibold text-bone group-hover:text-orange">
                  {next.title}
                </p>
              </div>
              <span className="text-mute transition-colors group-hover:text-orange">→</span>
            </Link>
          </Reveal>
        </article>
      </main>
      <Footer />
    </>
  );
}
