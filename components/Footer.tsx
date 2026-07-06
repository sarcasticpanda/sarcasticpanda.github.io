import Link from 'next/link';
import { profile, socials } from '@/lib/content';

const columns = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Tech Stack', href: '#skills' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'Certifications', href: '#certifications' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Connect',
    links: socials.map((s) => ({ label: s.label, href: s.href })),
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline">
      <div className="shell py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-semibold text-bone">{profile.name}</p>
            <p className="mt-2 max-w-xs text-sm text-mute">{profile.roleLine}. {profile.playfulTagline}</p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-mute">{col.heading}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => {
                  const external = link.href.startsWith('http') || link.href.startsWith('mailto');
                  const cls = 'text-sm text-mute-light transition-colors hover:text-orange';
                  return (
                    <li key={link.label}>
                      {external ? (
                        <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer noopener" className={cls}>
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={cls}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-xs text-mute sm:flex-row">
          <p>© {year} {profile.name}. Built with Next.js, deployed on GitHub Pages.</p>
          <p>{profile.hometown} → {profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
