import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FourPointStar } from './EditorialPrimitives';

const NAV_ITEMS = [
  { label: 'About Me', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Brand Collaborations', href: '#collaborations' },
  { label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  onWorkTogether: () => void;
}

export function Header({ onWorkTogether }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#493B35]/14 bg-[#FCE9E8]/92 backdrop-blur-md shadow-[0_8px_30px_-20px_rgba(48,39,34,0.22)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:gap-5 xl:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-sm font-semibold tracking-[0.18em] xl:tracking-[0.22em] text-[#302722] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493B35]"
          >
            Alina Moreau
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link-editorial text-[10.5px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.14em] text-[#493B35] uppercase transition-colors hover:text-[#302722] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493B35]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onWorkTogether}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#493B35] px-4 xl:px-5 py-2 text-[10.5px] xl:text-[11px] font-medium tracking-[0.11em] xl:tracking-[0.14em] text-[#302722] uppercase transition-colors duration-200 hover:bg-[#493B35] hover:text-[#FFFDFC] whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493B35]"
            >
              Let&apos;s Work Together
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#493B35]/25 text-[#302722] transition-colors hover:bg-[#F3D2D2] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493B35]"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#FCE9E8] px-6 py-6 text-[#302722] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#493B35]/15 pb-4">
            <span className="font-display text-sm font-semibold tracking-[0.22em] uppercase">
              Alina Moreau
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#493B35]/30 text-[#302722] hover:bg-[#F3D2D2]"
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-8" aria-label="Mobile links">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleMobileNav(item.href)}
                className="group flex items-baseline justify-between border-b border-[#493B35]/10 pb-3 text-left"
              >
                <span className="font-display text-2xl font-medium tracking-tight text-[#302722] group-hover:text-[#7B695E]">
                  {item.label}
                </span>
                <span className="text-xs tracking-[0.16em] text-[#7B695E] tabular-nums">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#493B35]/15 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onWorkTogether();
              }}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#493B35] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FFFDFC] uppercase min-h-[44px]"
            >
              <span>Let&apos;s Work Together</span>
              <FourPointStar size={11} />
            </button>
            <p className="text-center text-xs text-[#493B35]/80">
              Paris &amp; London · studio@alinamoreau.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
