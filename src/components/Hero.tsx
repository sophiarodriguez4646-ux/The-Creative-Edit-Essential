import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/brandData';
import { EditorialPillButton, FourPointStar } from './EditorialPrimitives';

interface HeroProps {
  onExploreWorld: () => void;
  onWorkWithMe: () => void;
}

export function Hero({ onExploreWorld, onWorkWithMe }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 48]
  );

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Alina Moreau Luxury Personal Brand Introduction"
      className="relative w-full overflow-hidden bg-[#FCE9E8] lg:min-h-[100svh]"
    >
      {/* Seamless Edge-to-Edge Hero Portrait Layer (Center & Right: ~68% width on desktop, Upper stage on mobile) */}
      <motion.div
        style={{ y: portraitY }}
        initial={shouldReduceMotion ? false : { opacity: 0.01, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[54svh] min-h-[360px] max-h-[540px] sm:h-[58svh] sm:min-h-[420px] sm:max-h-[600px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[68%] xl:w-[66%]"
      >
        {!imgError ? (
          <img
            src={PHOTO_ASSETS.heroPortrait}
            alt="Alina Moreau wearing a tailored warm taupe suit blazer and oversized blush-pink silk bow in soft editorial studio lighting"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[50%_10%] lg:object-[50%_8%]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F3D2D2] via-[#D5C8BD] to-[#B8A69B]">
            <span className="font-script text-4xl text-[#493B35]">Alina Moreau</span>
          </div>
        )}

        {/* Top Atmospheric Scrim so the transparent navbar stays razor-sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FCE9E8]/85 via-[#FCE9E8]/40 to-transparent lg:h-32"
        />

        {/* Desktop Left-Edge Atmospheric Blend: melts photograph seamlessly into the blush-taupe editorial canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[46%] lg:bg-gradient-to-r lg:from-[#FCE9E8] lg:via-[#FCE9E8]/72 lg:to-transparent"
        />

        {/* Subtle Right & Bottom Depth Scrim for editorial richness and caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#FCE9E8] via-[#FCE9E8]/60 to-transparent lg:h-40 lg:from-[#302722]/32 lg:via-[#302722]/10 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-28 lg:bg-gradient-to-l lg:from-[#302722]/28 lg:to-transparent"
        />
      </motion.div>

      {/* Subtle Warm Radial Blush Wash Behind Left Typography Zone on Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[54%] lg:bg-[radial-gradient(ellipse_at_28%_52%,rgba(252,233,232,0.96)_0%,rgba(252,233,232,0.82)_58%,transparent_100%)]"
      />

      {/* Far-Right Vertical Editorial Caption (Desktop XL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex xl:absolute xl:right-6 xl:top-1/2 xl:-translate-y-1/2 xl:z-20 xl:items-center xl:gap-3 xl:[writing-mode:vertical-rl]"
      >
        <FourPointStar size={9} className="text-[#FCE9E8]/90" />
        <span className="text-[10px] font-medium tracking-[0.26em] text-[#FFFDFC]/90 uppercase drop-shadow-sm">
          Alina Moreau Studio · Paris &amp; London · Edition 2026
        </span>
      </div>

      {/* Foreground Editorial Content Stage */}
      <div className="relative z-10 mx-auto -mt-10 flex w-full max-w-[1380px] flex-col justify-between px-5 pb-10 sm:px-8 sm:pb-14 lg:mt-0 lg:min-h-[100svh] lg:px-10 lg:pt-24 xl:pt-28 lg:pb-8 xl:pb-10">
        {/* Top spacer for vertical balance on desktop */}
        <div className="hidden xl:block xl:h-6" aria-hidden="true" />

        {/* Left-Aligned Luxury Editorial Typography Block */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl lg:max-w-[540px] xl:max-w-[640px]"
        >
          <div className="flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] sm:tracking-[0.22em] text-[#493B35] uppercase">
            <FourPointStar size={10} className="shrink-0 text-[#7B695E]" />
            <span>Creative Direction · Personal Branding</span>
          </div>

          <h1 className="mt-4 sm:mt-5 font-display text-[clamp(2.05rem,5.1vw,4.85rem)] leading-[0.95] font-semibold tracking-[-0.02em] text-[#302722] uppercase">
            <span className="block">
              Your{' '}
              <span className="font-script text-[1.28em] leading-[0.8] font-normal tracking-normal normal-case text-[#493B35]">
                Story.
              </span>
            </span>
            <span className="mt-1.5 block">
              Your{' '}
              <span className="font-script text-[1.28em] leading-[0.8] font-normal tracking-normal normal-case text-[#493B35]">
                Style.
              </span>
            </span>
            <span className="mt-2 block">Your Brand.</span>
          </h1>

          <div className="my-5 sm:my-6 flex items-center gap-3">
            <span className="h-px w-16 bg-[#493B35]/40" />
            <FourPointStar size={9} className="text-[#7B695E]" />
          </div>

          <p className="max-w-md text-[14.5px] sm:text-base leading-[1.72] text-[#302722]/90">
            Creating distinctive digital identities through thoughtful storytelling, creative
            direction and unforgettable content.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <EditorialPillButton variant="solid" onClick={onExploreWorld}>
              Explore My World
            </EditorialPillButton>
            <EditorialPillButton variant="outline" onClick={onWorkWithMe}>
              Work With Me
            </EditorialPillButton>
          </div>
        </motion.div>

        {/* Bottom Editorial Footer Strip inside the 100vh Stage */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#493B35]/18 pt-5 lg:mt-8 xl:mt-10"
        >
          <a
            href="#brand-strip"
            className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-[#493B35] uppercase transition-colors hover:text-[#302722]"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={13} strokeWidth={1.6} />
          </a>

          <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.18em] text-[#493B35] uppercase lg:text-[#FFFDFC] lg:drop-shadow-[0_1px_4px_rgba(48,39,34,0.45)]">
            <span className="tabular-nums">01 / 04</span>
            <span className="h-px w-8 bg-current opacity-60" />
            <span className="inline-flex items-center gap-2">
              <FourPointStar size={9} />
              <span>Signature Portrait Campaign</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
