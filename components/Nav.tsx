'use client';

import { useEffect, useRef, useState } from 'react';
import { HomeIcon, FolderIcon, BadgeIcon, MailIcon, SparkIcon } from './icons';

const links = [
  { href: '/', label: 'Home', Icon: HomeIcon },
  { href: '/#projects', label: 'Projects', Icon: FolderIcon },
  { href: '/#certifications', label: 'Certs', Icon: BadgeIcon },
  { href: '/blog', label: 'Blog', Icon: SparkIcon },
  { href: '/#contact', label: 'Contact', Icon: MailIcon },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY.current;

      setScrolled(currentY > 24);
      setVisible(!(scrollingDown && currentY > 88));

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 transition-all duration-300 ease-out ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
      }`}
    >
      <nav
        className={`pointer-events-auto flex items-center gap-1 rounded-full border border-hairline p-1.5 backdrop-blur-md transition-colors duration-300 ${
          scrolled ? 'bg-ink-800/85 shadow-lg shadow-black/40' : 'bg-ink-800/60'
        }`}
        aria-label="Primary"
      >
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            title={label}
            aria-label={label}
            target={label === 'Blog' ? '_blank' : undefined}
            rel={label === 'Blog' ? 'noopener noreferrer' : undefined}
            className="group relative flex h-9 items-center gap-2 rounded-full px-3 text-mute transition-colors hover:bg-ink-600 hover:text-bone"
          >
            <Icon className="h-4 w-4" />
            <span className="hidden text-xs font-medium sm:inline">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
