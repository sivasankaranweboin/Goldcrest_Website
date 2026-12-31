import { SERVICES_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';
import { ArrowIcon } from '../ui/PillButton';

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#344948] text-[#e3e0d3] py-14 md:py-16">
      <div className="max-w-[1348px] mx-auto px-5 md:px-6 flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-[820px]">
            <SectionLabel theme="dark">
              {SERVICES_DATA.sectionLabel}
            </SectionLabel>
            <h2 className="font-display text-[32px] md:text-[44px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em]">
              {SERVICES_DATA.heading}
            </h2>
          </div>

          <div className="shrink-0">
            <span className="inline-block rounded-[62px] border border-[#e2c15a]/70 px-4 py-2 text-[12px] uppercase tracking-[-0.02em] text-[#e2c15a]">
              {SERVICES_DATA.badge}
            </span>
          </div>
        </div>

        {/* Service Cards: 1-col / 2-col grid on smaller screens, horizontal rows on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-0">
          {SERVICES_DATA.items.map((service) => (
            <a
              key={service.num}
              id={service.href.replace('#', '')}
              href={service.href}
              className="group rounded-[20px] lg:rounded-none border border-[rgba(227,224,211,0.4)] lg:border-0 lg:border-b lg:border-[rgba(227,224,211,0.4)] lg:first:border-t p-6 lg:px-4 lg:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 transition-colors hover:bg-[#3f5956]/40"
            >
              {/* Number + Title (gap expands 40px -> 51px on desktop hover) */}
              <div className="flex items-center gap-6 lg:gap-[40px] lg:group-hover:gap-[51px] transition-all duration-300">
                <span className="text-[13px] md:text-[14px] font-medium tracking-[-0.04em] text-[#e2c15a]">
                  {service.num}
                </span>
                <h3 className="font-sans-inter text-[22px] md:text-[26px] font-medium leading-[1.1] tracking-[-0.06em] text-[#e3e0d3]">
                  {service.title}
                </h3>
              </div>

              {/* Description + Arrow */}
              <div className="w-full lg:w-[560px] flex items-center justify-between gap-4">
                <span className="text-[14px] md:text-[16px] font-light leading-[1.2] text-[#e3e0d3]/85">
                  {service.desc}
                </span>
                <span className="w-10 h-10 rounded-full border border-[#e2c15a]/60 text-[#e2c15a] group-hover:bg-[#d4af37] group-hover:text-[#344948] group-hover:border-[#d4af37] transition-colors flex items-center justify-center shrink-0">
                  <ArrowIcon className="w-3.5 h-3.5" rotated />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
