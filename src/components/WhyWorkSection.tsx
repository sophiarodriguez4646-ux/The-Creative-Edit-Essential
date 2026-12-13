import { motion, useReducedMotion } from 'motion/react';
import { WHY_PILLARS } from '../data/brandData';
import { FourPointStar } from './EditorialPrimitives';

export function WhyWorkSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="why-work-heading"
      className="relative overflow-hidden bg-[#6E5C52] py-18 text-[#FFFDFC] sm:py-24 lg:py-28"
    >
      {/* Layered warm taupe tonal depth inspired by draped silk backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(243,210,210,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(48,39,34,0.42),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 border-b border-[#FFFDFC]/25 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#FCE9E8] uppercase">
              <FourPointStar size={10} />
              <span>The Studio Philosophy</span>
            </div>
            <h2
              id="why-work-heading"
              className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] font-medium tracking-tight text-[#FFFDFC]"
            >
              Why choose to{' '}
              <span className="font-script text-[clamp(3rem,5.2vw,4.6rem)] font-normal text-[#FCE9E8]">
                work with me?
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.7] text-[#FCE9E8]/90">
            Every engagement balances magazine-worthy aesthetics with disciplined brand strategy so
            your online presence earns both attention and trust.
          </p>
        </motion.div>

        {/* Three Editorial Text Pillars with Fine Horizontal Dividers & Delicate Star Accents */}
        <div className="divide-y divide-[#FFFDFC]/20 border-b border-[#FFFDFC]/20">
          {WHY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-baseline gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:col-span-5">
                <FourPointStar size={13} className="shrink-0 text-[#F3D2D2]" />
                <span className="font-display text-xs tracking-[0.22em] text-[#F3D2D2] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="font-display text-base sm:text-lg font-medium tracking-[0.12em] text-[#FFFDFC] uppercase lg:text-xl">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-[15px] leading-[1.7] text-[#FCE9E8]/92 md:col-span-6 md:col-start-7">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
