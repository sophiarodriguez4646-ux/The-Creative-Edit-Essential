import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PORTFOLIO_WORKS, PortfolioWork } from '../data/brandData';
import { EditorialImage, EditorialPillButton, FourPointStar } from './EditorialPrimitives';

const CATEGORIES = [
  'All Work',
  'Fashion & Lifestyle',
  'Brand Identity',
  'Product & Studio',
  'Digital Content',
] as const;

interface PortfolioSectionProps {
  onCommissionWork: (projectTitle: string) => void;
}

export function PortfolioSection({ onCommissionWork }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All Work');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'All Work') return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeWork: PortfolioWork | null =
    selectedIndex !== null ? PORTFOLIO_WORKS[selectedIndex] ?? null : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % PORTFOLIO_WORKS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length
        );
      }
    };
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const openModalById = (id: string) => {
    const idx = PORTFOLIO_WORKS.findIndex((w) => w.id === id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section id="portfolio" className="bg-[#FCE9E8] py-18 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header & Filter Row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#493B35]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#7B695E] uppercase">
              <FourPointStar size={10} />
              <span>Archive &amp; Case Studies</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.06] font-medium tracking-tight text-[#302722]">
              <span className="font-script mr-2 text-[clamp(3rem,5vw,4.4rem)] font-normal text-[#493B35]">
                Selected
              </span>
              creative work.
            </h2>
            <p className="mt-2.5 text-base text-[#493B35]">
              A visual collection of stories, ideas and identities.
            </p>
          </div>

          {/* Clean Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="flex w-full sm:w-auto flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-[#493B35]/20 bg-[#FFFDFC] p-1.5 sm:p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 sm:px-4 py-2 text-[10.5px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isActive
                      ? 'bg-[#493B35] text-[#FFFDFC]'
                      : 'text-[#493B35] hover:bg-[#FCE9E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
          {filteredWorks.map((work, idx) => {
            const isHeroFeature = work.hasPrimaryPhoto;
            const desktopSpanClass =
              filteredWorks.length === 1
                ? 'lg:col-span-12'
                : idx === 0 || idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5';

            if (isHeroFeature) {
              return (
                <motion.article
                  key={work.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#493B35]/20 bg-[#FFFDFC] ${desktopSpanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => openModalById(work.id)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493B35]"
                  >
                    <div className="relative overflow-hidden">
                      <EditorialImage
                        src={work.imageSrc}
                        alt={work.imageAlt}
                        aspectClassName="aspect-[16/11]"
                        imgClassName={`${work.imageFocalClass ?? 'object-center'} group-hover:scale-[1.04]`}
                        fallbackLabel={work.title}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#302722]/70 via-[#302722]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 text-[#FFFDFC] sm:inset-x-8 sm:bottom-8">
                        <div>
                          <p className="text-[10.5px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.18em] text-[#FCE9E8] uppercase">
                            {work.client} · {work.category} · {work.year}
                          </p>
                          <h3 className="mt-1 sm:mt-1.5 font-display text-xl font-medium tracking-tight text-[#FFFDFC] sm:text-3xl">
                            {work.title}
                          </h3>
                        </div>
                        <span className="hidden items-center gap-2 rounded-full border border-[#FFFDFC]/65 px-4 py-2 text-[11px] tracking-[0.14em] uppercase sm:inline-flex whitespace-nowrap shrink-0">
                          View Case
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-8 sm:py-6">
                      <p className="max-w-lg text-sm leading-relaxed text-[#493B35]">
                        {work.summary}
                      </p>
                      <span className="text-xs font-medium tracking-[0.1em] text-[#7B695E] tabular-nums">
                        {work.outcome}
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={work.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-[#493B35]/20 bg-[#FFFDFC] p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(48,39,34,0.22)] ${desktopSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#493B35]/12 pb-3.5">
                    <span className="text-[11px] font-medium tracking-[0.18em] text-[#7B695E] uppercase">
                      {work.aspectLabel}
                    </span>
                    <span className="text-xs text-[#7B695E] tabular-nums">{work.year}</span>
                  </div>

                  {/* Unique Hyperrealistic Card Photography */}
                  <button
                    type="button"
                    onClick={() => openModalById(work.id)}
                    className="mt-4 block w-full overflow-hidden rounded-[18px] border border-[#493B35]/15 bg-[#D5C8BD]/35 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493B35]"
                  >
                    <EditorialImage
                      src={work.imageSrc}
                      alt={work.imageAlt}
                      aspectClassName={idx === 3 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                      imgClassName={`${work.imageFocalClass ?? 'object-center'} group-hover:scale-[1.04]`}
                      fallbackLabel={work.title}
                    />
                  </button>

                  {/* Tactile Editorial Direction Palette Swatches */}
                  <div className="mt-4 flex items-center gap-2" aria-label="Case study colour palette">
                    {work.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="h-6 flex-1 rounded-md border border-[#493B35]/15"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-[11px] tracking-[0.16em] text-[#7B695E] uppercase">
                    {work.client} · {work.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#302722]">
                    {work.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.7] text-[#493B35]">{work.summary}</p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#493B35]/12 pt-5">
                  <p className="text-xs font-medium text-[#302722]">{work.outcome}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="min-w-0 text-xs text-[#7B695E]">
                      {work.deliverables.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModalById(work.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#302722] uppercase underline underline-offset-4 transition-colors hover:text-[#7B695E] whitespace-nowrap shrink-0"
                    >
                      <span>Inspect</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <EditorialPillButton variant="outline" onClick={() => setSelectedIndex(0)}>
            Explore The Portfolio
          </EditorialPillButton>
        </div>
      </div>

      {/* Fullscreen Editorial Lookbook Lightbox Modal */}
      {activeWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302722]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] sm:rounded-[28px] border border-[#493B35]/25 bg-[#FFFDFC] p-5 text-[#302722] shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#493B35]/15 pb-4">
              <span className="min-w-0 text-[10.5px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.18em] text-[#7B695E] uppercase">
                {activeWork.client} · {activeWork.category} · {activeWork.year}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close portfolio lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#493B35]/20 text-[#302722] hover:bg-[#FCE9E8]"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[20px] border border-[#493B35]/15">
              <EditorialImage
                src={activeWork.imageSrc}
                alt={activeWork.imageAlt}
                aspectClassName="aspect-[16/10]"
                imgClassName={activeWork.imageFocalClass ?? 'object-center'}
                fallbackLabel={activeWork.title}
              />
            </div>

            <h3
              id="portfolio-lightbox-title"
              className="mt-6 font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#302722]"
            >
              {activeWork.title}
            </h3>

            <p className="mt-3 text-[15px] leading-[1.75] text-[#493B35]">{activeWork.summary}</p>

            <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl bg-[#FCE9E8]/70 p-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#7B695E] uppercase">
                  Deliverables
                </p>
                <p className="mt-1.5 text-sm text-[#302722]">
                  {activeWork.deliverables.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#7B695E] uppercase">
                  Measured Outcome
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#302722]">{activeWork.outcome}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#493B35]/15 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#493B35]/25 px-4 text-xs tracking-[0.12em] uppercase hover:bg-[#FCE9E8]"
                >
                  <ArrowLeft size={14} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % PORTFOLIO_WORKS.length
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#493B35]/25 px-4 text-xs tracking-[0.12em] uppercase hover:bg-[#FCE9E8]"
                >
                  <span>Next</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              <EditorialPillButton
                variant="solid"
                onClick={() => {
                  const title = activeWork.title;
                  setSelectedIndex(null);
                  onCommissionWork(`Portfolio Enquiry: ${title}`);
                }}
              >
                Request Similar Direction
              </EditorialPillButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
