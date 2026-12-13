import { STUDIO_CONTACT } from '../data/brandData';
import { FourPointStar } from './EditorialPrimitives';

const FOOTER_LINKS = [
  { label: 'About Me', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#493B35]/15 bg-[#FCE9E8] pt-16 pb-12 text-[#302722]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#493B35]/15 pb-12 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <p className="font-display text-sm font-semibold tracking-[0.22em] text-[#302722] uppercase">
              Alina Moreau
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-[#493B35]">
              Creating with intention. Building with personality.
            </p>
            <p className="mt-5 font-script text-4xl leading-none text-[#493B35] sm:text-5xl">
              Alina Moreau
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#7B695E] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-link-editorial text-sm text-[#302722] hover:text-[#7B695E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Email */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#7B695E] uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              {STUDIO_CONTACT.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-link-editorial text-sm text-[#302722] hover:text-[#7B695E]"
                  >
                    {social.label} · {social.handle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="nav-link-editorial text-sm font-medium text-[#302722] hover:text-[#7B695E]"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#7B695E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Alina Moreau Studio. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <FourPointStar size={10} className="text-[#493B35]/60" />
            <span>Paris &amp; London · Creative Direction &amp; Personal Branding</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
