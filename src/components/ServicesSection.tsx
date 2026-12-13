import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/brandData';
import { EditorialImage, EditorialPillButton, FourPointStar } from './EditorialPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative bg-[#FCE9E8] pt-6 pb-20 sm:pb-24 lg:pb-28">
      {/* Organic Curved Editorial Transition Header */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-t-[48px] bg-[#FFFDFC] px-5 pt-16 pb-14 sm:rounded-t-[80px] sm:px-8 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#493B35]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#7B695E] uppercase">
                <FourPointStar size={10} />
                <span>Curated Offerings</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,3.8rem)] leading-[1.02] font-medium tracking-tight text-[#302722]">
                <span className="font-script mr-1 text-[clamp(3.6rem,6vw,5.2rem)] font-normal text-[#493B35]">
                  S
                </span>
                ervices
              </h2>
              <p className="mt-3 max-w-md text-base leading-[1.7] text-[#493B35]">
                Creative solutions for brands ready to stand out.
              </p>
            </div>

            <p className="max-w-lg text-sm leading-[1.75] text-[#7B695E]">
              Whether you are refining a personal brand from scratch or commissioning seasonal
              campaign assets, each partnership is tailored around clarity, timeless luxury visuals,
              and measurable commercial momentum.
            </p>
          </div>

          {/* Asymmetric 2-Column Editorial Grid alternating White & Blush */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:pb-6 lg:gap-8">
            {SERVICES.map((service, index) => {
              const isBlush = service.surface === 'blush';
              const offsetClass = index % 2 === 1 ? 'md:translate-y-6' : '';

              return (
                <motion.article
                  key={service.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-[#493B35]/20 p-5 sm:p-7 lg:p-8 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(48,39,34,0.22)] ${
                    isBlush ? 'bg-[#FCE9E8]' : 'bg-[#FFFDFC]'
                  } ${offsetClass}`}
                >
                  <div>
                    {/* Unique Hyperrealistic Service Photography */}
                    <div className="mb-6 overflow-hidden rounded-[18px] sm:rounded-[20px] border border-[#493B35]/15 bg-[#D5C8BD]/35">
                      <EditorialImage
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        aspectClassName="aspect-[4/3]"
                        imgClassName={`${service.imageFocalClass ?? 'object-center'} group-hover:scale-[1.03]`}
                        fallbackLabel={service.title}
                      />
                    </div>

                    <div className="flex items-start justify-between gap-4 border-b border-[#493B35]/14 pb-5">
                      <div>
                        <span className="text-xs font-medium tracking-[0.2em] text-[#7B695E] tabular-nums">
                          {service.number} · {service.timeline}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-medium tracking-[0.04em] text-[#302722] sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-script text-4xl leading-none text-[#7B695E]/80"
                      >
                        {service.accentInitial}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-medium tracking-[0.14em] text-[#7B695E] uppercase">
                      {service.subtitle}
                    </p>

                    <p className="mt-4 text-[15px] leading-[1.7] text-[#493B35]">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#493B35]/12 pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#302722]"
                        >
                          <Check
                            size={15}
                            strokeWidth={1.8}
                            className="mt-0.5 shrink-0 text-[#7B695E]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#493B35]/14 pt-6">
                    <div>
                      <span className="block text-[11px] tracking-[0.14em] text-[#7B695E] uppercase">
                        Investment
                      </span>
                      <span className="font-display text-lg font-medium text-[#302722] tabular-nums">
                        {service.startingPrice}
                      </span>
                    </div>

                    <EditorialPillButton
                      variant={index === 3 ? 'solid' : 'outline'}
                      onClick={() => onSelectService(service.title)}
                    >
                      {service.ctaLabel}
                    </EditorialPillButton>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
