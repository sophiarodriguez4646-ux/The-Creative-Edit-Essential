import { motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../data/brandData';
import { FourPointStar } from './EditorialPrimitives';

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-[#493B35]/12 bg-[#FCE9E8] py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#493B35]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#7B695E] uppercase">
              <FourPointStar size={10} />
              <span>Client Perspectives</span>
            </div>
            <h2
              id="testimonials-heading"
              className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.05] font-medium tracking-tight text-[#302722]"
            >
              <span className="font-script mr-2 text-[clamp(3.1rem,5vw,4.5rem)] font-normal text-[#493B35]">
                Kind
              </span>
              words.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#493B35]">
            Reflections from founders, stylists, and luxury lifestyle brands partnered with the
            studio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-[26px] border border-[#493B35]/18 bg-[#F3D2D2]/35 p-7 sm:p-8"
            >
              <div>
                <div
                  className="flex items-center gap-1.5 text-[#493B35]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <FourPointStar key={starIdx} size={12} />
                  ))}
                </div>

                <p className="mt-5 text-[15px] leading-[1.75] text-[#302722]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-7 border-t border-[#493B35]/14 pt-5">
                <p className="font-display text-base font-medium text-[#302722]">
                  {item.clientName}
                </p>
                <p className="mt-0.5 text-xs text-[#493B35]">
                  {item.role} · {item.business}
                </p>
                <p className="mt-2 text-xs font-medium tracking-[0.04em] text-[#7B695E]">
                  {item.outcome}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
