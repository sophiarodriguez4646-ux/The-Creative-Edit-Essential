import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/brandData';
import { EditorialImage, EditorialPillButton, FourPointStar } from './EditorialPrimitives';

interface AboutSectionProps {
  onEnquire: () => void;
}

export function AboutSection({ onEnquire }: AboutSectionProps) {
  const [storyOpen, setStoryOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryOpen(false);
    };
    if (storyOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [storyOpen]);

  return (
    <section id="about" className="relative bg-[#FCE9E8] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Arched Hyperrealistic Seated Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[460px] overflow-hidden rounded-t-[220px] rounded-b-[28px] border border-[#493B35]/20 bg-[#D5C8BD]/40 p-2.5 sm:p-3">
              <div className="overflow-hidden rounded-t-[210px] rounded-b-[20px]">
                <EditorialImage
                  src={PHOTO_ASSETS.aboutPortrait}
                  alt="Overhead editorial creative workspace flatlay featuring laptop, pink CONTENT magazine, UGC strategy sheets, cameras, headphones, and smartphone gimbal"
                  aspectClassName="aspect-[3/4]"
                  imgClassName="hover:scale-[1.03]"
                  fallbackLabel="Alina Moreau · Creative Desk"
                />
              </div>
            </div>
            <FourPointStar
              size={15}
              className="pointer-events-none absolute -bottom-2 right-6 text-[#493B35]/45 sm:right-10"
            />
          </motion.div>

          {/* Right Column: Editorial Narrative, Signature & Secondary Atelier Specimen */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#7B695E] uppercase">
              <FourPointStar size={10} />
              <span>The Person Behind The Content</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-medium tracking-tight text-[#302722]">
              <span className="font-script mr-2 text-[clamp(2.8rem,4.6vw,4.1rem)] font-normal text-[#493B35]">
                Not just
              </span>
              creating content. Creating a point of view.
            </h2>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-[#493B35] sm:text-base">
              I&apos;m Alina, a creative entrepreneur passionate about the intersection of
              storytelling, aesthetics and digital identity. I believe a strong personal brand
              should feel unmistakably yours. Through thoughtful strategy, intentional visuals and
              meaningful content, I help ideas become brands people remember.
            </p>

            {/* Signature & Secondary Editorial Specimen Row */}
            <div className="mt-8 grid grid-cols-1 items-center gap-6 border-t border-[#493B35]/15 pt-8 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <p className="font-script text-4xl leading-none text-[#493B35]">
                  With love, Alina
                </p>
                <p className="mt-2 text-xs tracking-[0.14em] text-[#7B695E] uppercase">
                  Founder &amp; Creative Director · Est. 2021
                </p>

                <div className="mt-6">
                  <EditorialPillButton
                    variant="outline"
                    onClick={() => setStoryOpen(true)}
                  >
                    More About My Story
                  </EditorialPillButton>
                </div>
              </div>

              {/* Tactile Atelier Palette & Mood Plate (complementary architectural card, zero repeated photos) */}
              <div className="sm:col-span-5">
                <div className="rounded-t-[72px] rounded-b-[20px] border border-[#493B35]/20 bg-[#FFFDFC] p-5">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-[#7B695E] uppercase">
                    <span>Atelier Code</span>
                    <FourPointStar size={10} className="text-[#493B35]" />
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-1.5">
                    <span className="h-9 rounded-md bg-[#FCE9E8] border border-[#493B35]/10" title="Pale Blush" />
                    <span className="h-9 rounded-md bg-[#D9B5B3]" title="Muted Rose" />
                    <span className="h-9 rounded-md bg-[#B8A69B]" title="Warm Taupe" />
                    <span className="h-9 rounded-md bg-[#493B35]" title="Chocolate" />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#493B35]">
                    Linen, natural daylight, editorial restraint, and story-driven positioning.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Story & Manifesto Modal */}
      {storyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302722]/65 p-4 backdrop-blur-sm"
          onClick={() => setStoryOpen(false)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#493B35]/25 bg-[#FFFDFC] p-6 text-[#302722] shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setStoryOpen(false)}
              aria-label="Close story modal"
              className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#493B35]/20 text-[#302722] transition-colors hover:bg-[#FCE9E8]"
            >
              <X size={18} strokeWidth={1.6} />
            </button>

            <div className="flex items-center gap-2 pr-12 text-[11px] tracking-[0.2em] text-[#7B695E] uppercase">
              <FourPointStar size={10} />
              <span>Editorial Biography</span>
            </div>

            <h3
              id="story-modal-title"
              className="mt-3 pr-10 font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#302722]"
            >
              From Fashion Editorial to Personal Brand Studio
            </h3>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#493B35]">
              <p>
                Before founding her independent studio between Paris and London, Alina spent six
                years producing fashion campaigns and digital editorials for emerging luxury
                houses. Time and again, she noticed brilliant female founders hiding behind
                inconsistent visuals or borrowing templates that flattened their real personality.
              </p>
              <p>
                Alina Moreau Studio was created to bridge that gap—bringing magazine-level creative
                direction, calm strategic clarity, and warm, human storytelling to personal brands
                and lifestyle businesses ready to feel unmistakable.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#493B35]/15 py-5 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-medium text-[#302722] tabular-nums">
                  45+
                </p>
                <p className="mt-1 text-xs text-[#7B695E]">Founder &amp; brand identities shaped</p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#302722] tabular-nums">
                  18M+
                </p>
                <p className="mt-1 text-xs text-[#7B695E]">Organic editorial campaign impressions</p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#302722] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#7B695E]">Bespoke creative direction, zero templates</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="font-script text-3xl text-[#493B35]">With love, Alina</span>
              <EditorialPillButton
                variant="solid"
                onClick={() => {
                  setStoryOpen(false);
                  onEnquire();
                }}
              >
                Start Your Story
              </EditorialPillButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
