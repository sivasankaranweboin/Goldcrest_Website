import { useState } from 'react';
import { FAQ_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-10">
        {/* Left Sticky Header Column */}
        <div className="w-full lg:w-[340px] shrink-0 flex flex-col gap-5">
          <div className="border-t border-[rgba(52,73,72,0.4)] pt-4">
            <SectionLabel>{FAQ_DATA.sectionLabel}</SectionLabel>
          </div>
          <h2 className="font-display text-[36px] md:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948]">
            {FAQ_DATA.heading}
          </h2>
          <p className="text-[14px] md:text-[16px] font-light leading-[1.3] text-[#344948]/85">
            {FAQ_DATA.subheading}
          </p>
        </div>

        {/* Right FAQ Accordion List */}
        <div className="flex-1 rounded-[20px] md:rounded-[22px] border border-[rgba(52,73,72,0.4)] p-5 md:p-7 flex flex-col gap-4">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.num}
                className="border-b border-[rgba(52,73,72,0.25)] last:border-b-0 pb-4 last:pb-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left py-2 cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[12px] font-semibold text-[#b5891c] shrink-0">
                      {item.num}
                    </span>
                    <span className="font-sans-inter text-[18px] md:text-[22px] lg:text-[24px] font-medium leading-[1.15] tracking-[-0.05em] text-[#344948]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-[140px] border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#344948] text-[#e2c15a] border-[#c9a227]'
                        : 'bg-transparent text-[#344948] border-[rgba(52,73,72,0.4)] group-hover:bg-[#e3e0d3]/60'
                    }`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`w-3.5 h-3.5 transition-transform duration-500 ${
                        isOpen ? 'rotate-[135deg]' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M6 0V12M12 6H0"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-2'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pl-8 pr-14 pb-2 text-[14px] md:text-[16px] font-light leading-[1.35] text-[#344948]/85">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
