import { useEffect, useRef, useState } from 'react';
import { HOW_IT_WORKS_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';

export default function HowItWorksSection() {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-5 max-w-[820px]">
          <SectionLabel>{HOW_IT_WORKS_DATA.sectionLabel}</SectionLabel>
          <h2 className="font-display text-[32px] md:text-[44px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948]">
            {HOW_IT_WORKS_DATA.heading}
          </h2>
        </div>

        <span className="text-[14px] md:text-[16px] font-light tracking-[-0.02em] text-[#344948]/80">
          {HOW_IT_WORKS_DATA.subtext}
        </span>
      </div>

      {/* Left Summary Card + 4 Step Cards */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-[22px] lg:gap-4">
        {/* Left Dark Summary Card */}
        <div
          className={`w-full lg:max-w-[328px] shrink-0 rounded-[22px] md:rounded-[28px] bg-[#344948] text-[#e3e0d3] p-7 flex flex-col justify-between gap-8 border border-[#c9a227]/30 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex flex-col gap-4">
            <span className="text-[12px] uppercase tracking-[-0.02em] text-[#e2c15a]">
              {HOW_IT_WORKS_DATA.summaryCard.badge}
            </span>
            <h3 className="font-display text-[36px] md:text-[44px] font-medium leading-[1.1] tracking-[-0.06em] text-[#e2c15a]">
              {HOW_IT_WORKS_DATA.summaryCard.title}
            </h3>
            <p className="text-[14px] md:text-[15px] font-light leading-[1.3] text-[#e3e0d3]/85">
              {HOW_IT_WORKS_DATA.summaryCard.desc}
            </p>
          </div>

          <ul className="flex flex-col gap-2.5 border-t border-[rgba(227,224,211,0.3)] pt-5 text-[14px] font-light">
            {HOW_IT_WORKS_DATA.summaryCard.points.map((pt, idx) => (
              <li key={idx} className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2c15a]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4 Step Cards with Album Pics & Royal Transition */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {HOW_IT_WORKS_DATA.steps.map((step, idx) => (
            <div
              key={step.tag}
              style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
              className={`group relative overflow-hidden rounded-[20px] border border-[rgba(52,73,72,0.4)] bg-[#f7f5f4] p-5 flex flex-col justify-between gap-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-[#c9a227] hover:shadow-[0_22px_45px_-14px_rgba(181,137,28,0.28)] ${
                revealed
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-[0.98]'
              }`}
            >
              {/* Royal Gold Shimmer Sweep Layer */}
              <div className="royal-sheen-layer" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold uppercase tracking-[-0.02em] text-[#b5891c]">
                  {step.tag}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#c9a227]/40 group-hover:bg-[#c9a227] group-hover:scale-125 transition-all duration-500" />
              </div>

              {/* Album Picture */}
              <div className="relative z-10 w-full aspect-[4/3] rounded-[14px] overflow-hidden border border-[#c9a227]/35 bg-[#e3e0d3]">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#344948]/30 via-transparent to-[#c9a227]/10 opacity-80 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Step Title & Description */}
              <div className="relative z-10 flex flex-col gap-2">
                <h4 className="font-sans-inter text-[20px] md:text-[22px] font-medium leading-[1.1] tracking-[-0.05em] text-[#344948] group-hover:text-[#9e7b1b] transition-colors duration-300">
                  {step.title}
                </h4>
                <p className="text-[14px] font-light leading-[1.25] text-[#344948]/85">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
