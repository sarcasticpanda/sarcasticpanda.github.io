import { contact, profile } from '@/lib/content';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { ContactPanel } from './ContactPanel';
import { MailIcon, PhoneIcon } from './icons';

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading line1={contact.heading1} line2={contact.heading2} />
          <Reveal delay={0.05}>
            {/* Availability badge */}
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-ink-800 px-3.5 py-1.5 text-xs text-mute-light">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime/70 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              {contact.availability}
            </span>

            <p className="mt-6 max-w-md text-base leading-relaxed text-mute">{contact.blurb}</p>
            <div className="mt-8 space-y-3">
              <a href={`mailto:${contact.email}`} className="group flex items-center gap-3 text-bone hover:text-orange">
                <MailIcon className="h-5 w-5 text-orange" />
                <span className="text-sm">{contact.email}</span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="group flex items-center gap-3 text-bone hover:text-orange">
                <PhoneIcon className="h-5 w-5 text-orange" />
                <span className="text-sm">{profile.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactPanel />
        </Reveal>
      </div>
    </Section>
  );
}
