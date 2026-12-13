import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { COLLABORATION_CATEGORIES, PHOTO_ASSETS } from '../data/brandData';
import { EditorialImage, EditorialPillButton, FourPointStar } from './EditorialPrimitives';

interface CollaborationsSectionProps {
  onDiscussCollaboration: (categoryTitle: string) => void;
}

export function CollaborationsSection({ onDiscussCollaboration }: CollaborationsSectionProps) {
  const [activeId, setActiveId] = useState<string>(COLLABORATION_CATEGORIES[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeCategory =
    COLLABORATION_CATEGORIES.find((c) => c.id === activeId) ?? COLLABORATION_CATEGORIES[0];

  return (
    <section id="collaborations" className="bg-[#FFFDFC] py-18 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Partnership Narrative & Interactive Categories */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#7B695E] uppercase">
              <FourPointStar size={10} />
              <span>Brand Collaborations</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] font-medium tracking-tight text-[#302722]">
              Let&apos;s create something{' '}
              <span className="font-script text-[clamp(3rem,5vw,4.4rem)] font-normal text-[#493B35]">
                iconic.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[#493B35] sm:text-base">
              From meaningful partnerships to imaginative campaigns, I&apos;m always interested in
              collaborating with brands that share my creative vision.
            </p>

            {/* Three Collaboration Categories Selector */}
            <div className="mt-8 space-y-3">
              {COLLABORATION_CATEGORIES.map((category, index) => {
                const isSelected = category.id === activeId;
                return (
                  <div
                    key={category.id}
                    className={`rounded-[22px] border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#493B35]/35 bg-[#FCE9E8]'
                        : 'border-[#493B35]/15 bg-[#FFFDFC] hover:bg-[#FCE9E8]/45'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(category.id)}
                      aria-expanded={isSelected}
                      className="flex w-full flex-col items-start gap-1 px-4 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 min-h-[44px]"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs tracking-[0.18em] text-[#7B695E] tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="font-display text-base sm:text-lg font-medium text-[#302722]">
                          {category.title}
                        </span>
                      </div>
                      <span className="text-[11px] tracking-[0.1em] sm:tracking-[0.12em] text-[#7B695E] uppercase sm:whitespace-nowrap">
                        {category.tagline}
                      </span>
                    </button>

                    {isSelected && (
                      <div className="border-t border-[#493B35]/12 px-4 pt-4 pb-5 sm:px-6">
                        <p className="text-sm leading-[1.7] text-[#493B35]">
                          {category.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {category.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-sm text-[#302722]"
                            >
                              <Check size={14} className="shrink-0 text-[#7B695E]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 text-xs text-[#7B695E]">
                          Ideal for: {category.idealFor}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <EditorialPillButton
                variant="solid"
                onClick={() => onDiscussCollaboration(activeCategory.title)}
              >
                Discuss A Collaboration
              </EditorialPillButton>
            </div>
          </motion.div>

          {/* Right: Hyperrealistic Product Shoot Photography */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-[#493B35]/20 bg-[#D5C8BD]/40 p-2.5 sm:p-3">
              <div className="overflow-hidden rounded-[20px]">
                <EditorialImage
                  src={PHOTO_ASSETS.collabCampaign}
                  alt="Luxury commercial product shoot environment with frosted skincare serums and perfume flacon on travertine stone beside draped blush silk"
                  aspectClassName="aspect-[4/3]"
                  imgClassName="hover:scale-[1.03]"
                  fallbackLabel="Commercial Product Campaign Studio"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-4 pb-2 text-xs text-[#493B35]">
                <span className="font-medium tracking-[0.14em] uppercase">
                  Bespoke Still-Life &amp; Campaign Production
                </span>
                <span className="text-[#7B695E]">Travertine · Natural Shadows · Editorial Styling</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
