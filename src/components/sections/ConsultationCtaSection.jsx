import { CONSULTATION_CTA_DATA } from '../../data/homeData';
import PillButton from '../ui/PillButton';

export default function ConsultationCtaSection() {
  return (
    <section
      id="consultation"
      className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto"
    >
      <div className="rounded-[34px] md:rounded-[40px] bg-[#344948] text-[#e3e0d3] p-6 sm:p-8 md:p-10 flex flex-col gap-8">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(227,224,211,0.3)] pb-5">
          <span className="text-[12px] md:text-[14px] uppercase tracking-[-0.02em]">
            {CONSULTATION_CTA_DATA.eyebrow}
          </span>
          <span className="inline-block rounded-[62px] border border-[#e2c15a]/70 px-3.5 py-1 text-[12px] uppercase tracking-[-0.02em] text-[#e2c15a]">
            {CONSULTATION_CTA_DATA.badge}
          </span>
        </div>

        {/* Middle Heading + CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-[740px]">
            <h2 className="font-display text-[36px] md:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em]">
              {CONSULTATION_CTA_DATA.heading}
            </h2>
            <p className="text-[14px] md:text-[16px] font-light leading-[1.3] text-[#e3e0d3]/90 max-w-[600px]">
              {CONSULTATION_CTA_DATA.body}
            </p>
          </div>

          <div className="shrink-0">
            <PillButton href="#consultation" variant="gold">
              {CONSULTATION_CTA_DATA.ctaLabel}
            </PillButton>
          </div>
        </div>

        {/* Bottom 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] pt-2">
          {CONSULTATION_CTA_DATA.cards.map((card) => (
            <div
              key={card.tag}
              className="rounded-[20px] border border-[rgba(227,224,211,0.4)] p-6 flex flex-col justify-between gap-6"
            >
              <span className="text-[12px] uppercase tracking-[-0.02em] text-[#e2c15a]">
                {card.tag}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-sans-inter text-[20px] md:text-[22px] font-medium leading-[1.1] tracking-[-0.05em]">
                  {card.title}
                </h3>
                <p className="text-[14px] font-light leading-[1.25] text-[#e3e0d3]/85">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
