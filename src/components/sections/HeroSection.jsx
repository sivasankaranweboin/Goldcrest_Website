import { HERO_DATA } from '../../data/homeData';
import PillButton, { DiagonalArrowIcon } from '../ui/PillButton';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="lg:min-h-[100svh] flex flex-col justify-between pt-[112px] lg:pt-[120px] pb-10 md:pb-14 px-5 md:px-6 max-w-[1348px] mx-auto"
    >
      {/* Hero Image */}
      <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[340px] rounded-[16px] overflow-hidden bg-[#e3e0d3] border border-[#c9a227]/40">
        <img
          src={HERO_DATA.heroImage}
          alt="Gold Crest luxury financial advisory suite"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#344948]/15 via-transparent to-[#c9a227]/5 pointer-events-none" />
      </div>

      {/* Hero Content Row */}
      <div className="mt-10 md:mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
        {/* Column A: Heading + Primary CTA */}
        <div className="flex-1 max-w-[900px]">
          <h1 className="font-display text-[44px] md:text-[58px] lg:text-[72px] font-semibold leading-[1.08] tracking-[-0.06em] text-[#344948]">
            {HERO_DATA.heading}
          </h1>
          <div className="mt-6">
            <PillButton href={HERO_DATA.primaryCta.href}>
              {HERO_DATA.primaryCta.label}
            </PillButton>
          </div>
        </div>

        {/* Column B: Subtext + Explore Services + 2K+ Trust Block */}
        <div className="w-full lg:w-[360px] shrink-0 flex flex-col gap-5">
          <p className="text-[14px] md:text-[16px] font-light leading-[1.2] text-[#344948]">
            {HERO_DATA.subtext}
          </p>

          <div>
            <a
              href={HERO_DATA.secondaryCta.href}
              className="group inline-flex items-center gap-2.5 text-[16px] md:text-[18px] font-normal tracking-[-0.04em] text-[#344948] hover:opacity-75 transition-opacity"
            >
              <span>{HERO_DATA.secondaryCta.label}</span>
              <DiagonalArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* 2K+ Happy Clients Cream Card */}
          <div className="rounded-[20px] bg-[#e3e0d3] border border-[#c9a227]/60 p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 overflow-hidden">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-display text-[28px] md:text-[34px] font-semibold leading-[1.05] tracking-[-0.06em] text-[#b5891c]">
                {HERO_DATA.trustCount}
              </span>
              <span className="text-[12px] md:text-[13px] font-light leading-[1.15] text-[#344948] max-w-[115px]">
                {HERO_DATA.trustLabel}
              </span>
            </div>

            <div className="flex items-center -space-x-2.5 sm:-space-x-3 shrink-0">
              {HERO_DATA.avatars.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Client ${idx + 1}`}
                  className="w-9 h-9 sm:w-[42px] sm:h-[42px] rounded-[223px] object-cover border-2 border-[#c9a227] bg-[#f7f5f4]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
