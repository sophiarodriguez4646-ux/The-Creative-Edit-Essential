import { BRAND_PARTNERS } from '../data/brandData';
import { FourPointStar } from './EditorialPrimitives';

export function BrandStrip() {
  return (
    <section
      id="brand-strip"
      aria-label="Selected brand collaborations"
      className="border-y border-[#493B35]/15 bg-[#FFFDFC]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-6 sm:px-8 sm:py-7">
        <div className="no-scrollbar flex items-center justify-start gap-8 overflow-x-auto lg:justify-between lg:gap-6">
          {BRAND_PARTNERS.map((partner, index) => (
            <div
              key={partner.id}
              className="flex shrink-0 items-center gap-8 lg:flex-1 lg:justify-between"
            >
              <div className="flex flex-col">
                <span className="font-display text-sm font-medium tracking-[0.22em] text-[#302722] uppercase whitespace-nowrap sm:text-[15px]">
                  {partner.name}
                </span>
                <span className="mt-0.5 text-[11px] tracking-[0.06em] text-[#7B695E] whitespace-nowrap">
                  {partner.descriptor}
                </span>
              </div>
              {index < BRAND_PARTNERS.length - 1 && (
                <FourPointStar
                  size={10}
                  className="shrink-0 text-[#D9B5B3]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
