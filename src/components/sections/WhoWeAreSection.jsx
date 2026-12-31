import { WHO_WE_ARE_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';

export default function WhoWeAreSection() {
  return (
    <section
      id="about"
      className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-12">
        <div className="lg:w-[320px] shrink-0">
          <SectionLabel>{WHO_WE_ARE_DATA.sectionLabel}</SectionLabel>
        </div>

        <div className="flex-1 max-w-[920px] flex flex-col gap-6">
          <h2 className="font-display text-[36px] md:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948]">
            {WHO_WE_ARE_DATA.heading}
          </h2>
          <p className="font-display text-[24px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948]/85">
            {WHO_WE_ARE_DATA.quote}
          </p>
          <span className="text-[12px] md:text-[14px] font-medium uppercase tracking-[-0.02em] text-[#b5891c]">
            {WHO_WE_ARE_DATA.attribution}
          </span>
        </div>
      </div>

      {/* Our Story Dark Card + Our Expertise Cream Card */}
      <div className="rounded-[34px] md:rounded-[40px] bg-[#344948] text-[#e3e0d3] p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row justify-between gap-8 lg:gap-10">
        {/* Left: Our Story */}
        <div className="flex-1 max-w-[668px] flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(227,224,211,0.4)] pb-4">
            <span className="text-[12px] md:text-[14px] uppercase tracking-[-0.02em]">
              {WHO_WE_ARE_DATA.storyHeader}
            </span>
            <span className="text-[12px] md:text-[14px] uppercase tracking-[-0.02em] text-[#e2c15a]">
              {WHO_WE_ARE_DATA.storySince}
            </span>
          </div>

          <h3 className="font-display text-[32px] md:text-[44px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em]">
            {WHO_WE_ARE_DATA.storyTitle}
          </h3>

          <div className="flex flex-col gap-4 text-[14px] md:text-[16px] font-light leading-[1.35] text-[#e3e0d3]/90">
            {WHO_WE_ARE_DATA.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* Right: Our Expertise */}
        <div className="w-full lg:max-w-[348px] shrink-0 rounded-[22px] md:rounded-[28px] bg-[#e3e0d3] text-[#344948] p-5 md:p-6 flex flex-col justify-between gap-6">
          <div className="border-b border-[rgba(52,73,72,0.4)] pb-3">
            <span className="text-[12px] md:text-[14px] font-normal uppercase tracking-[-0.02em]">
              {WHO_WE_ARE_DATA.expertiseTitle}
            </span>
          </div>

          <div className="flex flex-col divide-y divide-[rgba(52,73,72,0.25)]">
            {WHO_WE_ARE_DATA.expertiseItems.map((item) => (
              <div
                key={item.num}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-4"
              >
                <span className="text-[12px] font-semibold text-[#b5891c]">
                  {item.num}
                </span>
                <span className="text-[16px] md:text-[18px] font-medium tracking-[-0.04em]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Four Strengths Row */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {WHO_WE_ARE_DATA.strengths.map((item) => (
          <div
            key={item.num}
            className="rounded-[20px] border border-[rgba(52,73,72,0.4)] p-6 flex flex-col justify-between gap-5"
          >
            <span className="text-[12px] font-semibold uppercase tracking-[-0.02em] text-[#b5891c]">
              {item.num}
            </span>
            <div className="flex flex-col gap-1.5">
              <h4 className="font-sans-inter text-[20px] md:text-[22px] font-medium leading-[1.1] tracking-[-0.05em] text-[#344948]">
                {item.title}
              </h4>
              <p className="text-[14px] font-light leading-[1.25] text-[#344948]/85">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
