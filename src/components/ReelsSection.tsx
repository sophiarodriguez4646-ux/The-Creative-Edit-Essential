import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Film } from 'lucide-react';
import { PHOTO_ASSETS, REEL_MODULES } from '../data/brandData';
import { EditorialImage, EditorialPillButton, FourPointStar } from './EditorialPrimitives';

interface ReelsSectionProps {
  onCommissionReels: () => void;
}

export function ReelsSection({ onCommissionReels }: ReelsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(REEL_MODULES[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeReel = REEL_MODULES.find((r) => r.id === selectedId) ?? REEL_MODULES[0];

  return (
    <section className="relative bg-[#FCE9E8] pt-4">
      {/* Organic Curved Upper Boundary in Warm Taupe */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-t-[52px] bg-[#6E5C52] px-5 pt-16 pb-20 text-[#FFFDFC] sm:rounded-t-[88px] sm:px-8 sm:pt-22 sm:pb-24 lg:pt-24 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(243,210,210,0.16),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-[1260px]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#FFFDFC]/20 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#FCE9E8] uppercase">
                <FourPointStar size={10} />
                <span>Vertical Motion &amp; Narrative</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08] font-medium tracking-tight text-[#FFFDFC]">
                Professional{' '}
                <span className="font-script text-[clamp(2.9rem,4.9vw,4.3rem)] font-normal text-[#FCE9E8]">
                  Reels / Shorts
                </span>
              </h2>
              <p className="mt-2.5 text-base text-[#FCE9E8]/90">
                Stories designed to capture attention.
              </p>
            </div>

            <EditorialPillButton variant="light-outline" onClick={onCommissionReels}>
              Commission Reels Series
            </EditorialPillButton>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Unique Hyperrealistic Motion Portrait (9:16 / 3:4 arched frame) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="mx-auto max-w-[400px] overflow-hidden rounded-t-[180px] rounded-b-[26px] border border-[#FFFDFC]/25 bg-[#302722]/30 p-2.5">
                <div className="relative overflow-hidden rounded-t-[170px] rounded-b-[18px]">
                  <EditorialImage
                    src={PHOTO_ASSETS.reelsMotion}
                    alt="Alina Moreau walking gracefully in an ivory trench coat along sunlit Parisian stone arches while filming vertical lifestyle footage"
                    aspectClassName="aspect-[3/4]"
                    imgClassName="hover:scale-[1.03]"
                    fallbackLabel="Reels & Motion Editorial"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#302722]/80 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-[#FFFDFC] sm:inset-x-5 sm:bottom-5 sm:text-xs">
                    <span className="tracking-[0.12em] sm:tracking-[0.14em] uppercase">9:16 Vertical Direction</span>
                    <span className="tabular-nums text-[#FCE9E8]">24fps · Natural Light</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Three Interactive Reel Modules + Real Storyboard Concept Preview */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {REEL_MODULES.map((module) => {
                  const isActive = module.id === selectedId;
                  return (
                    <button
                      key={module.id}
                      type="button"
                      onClick={() => setSelectedId(module.id)}
                      aria-pressed={isActive}
                      className={`group flex flex-col justify-between rounded-[20px] sm:rounded-[22px] border p-4 lg:p-5 text-left transition-all duration-200 min-h-[44px] ${
                        isActive
                          ? 'border-[#FCE9E8] bg-[#FFFDFC] text-[#302722] shadow-lg'
                          : 'border-[#FFFDFC]/25 bg-[#302722]/25 text-[#FFFDFC] hover:border-[#FFFDFC]/55 hover:bg-[#302722]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs tracking-[0.2em] tabular-nums ${
                            isActive ? 'text-[#7B695E]' : 'text-[#FCE9E8]/80'
                          }`}
                        >
                          {module.number}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isActive ? 'text-[#493B35]' : 'text-[#FCE9E8]/75'
                          }`}
                        />
                      </div>

                      <div className="mt-4 sm:mt-5">
                        <h3 className="font-display text-sm font-medium tracking-[0.08em] uppercase">
                          {module.title}
                        </h3>
                        <p
                          className={`mt-1.5 text-xs ${
                            isActive ? 'text-[#7B695E]' : 'text-[#FCE9E8]/75'
                          }`}
                        >
                          {module.duration}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Production Treatment & Shot-List Panel (Zero fake video scrubbers) */}
              <div className="mt-6 rounded-[24px] sm:rounded-[28px] border border-[#FFFDFC]/25 bg-[#FFFDFC] p-5 text-[#302722] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#493B35]/14 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Film size={16} strokeWidth={1.7} className="shrink-0 text-[#7B695E]" />
                    <span className="font-display text-sm font-medium tracking-[0.12em] uppercase">
                      {activeReel.title} — Production Treatment
                    </span>
                  </div>
                  <span className="text-xs text-[#7B695E]">
                    {activeReel.format} · {activeReel.duration}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-[1.7] text-[#493B35]">
                  {activeReel.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#493B35]/12 pt-5 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#7B695E] uppercase">
                      Opening Hook &amp; Pacing
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#302722]">{activeReel.hook}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#7B695E]">
                      {activeReel.pacingNote}
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#7B695E] uppercase">
                      Editorial Shot Breakdown
                    </p>
                    <ul className="mt-2 space-y-2">
                      {activeReel.shotList.map((shot) => (
                        <li
                          key={shot}
                          className="border-b border-[#493B35]/10 pb-2 text-sm text-[#493B35] last:border-b-0 last:pb-0"
                        >
                          {shot}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
