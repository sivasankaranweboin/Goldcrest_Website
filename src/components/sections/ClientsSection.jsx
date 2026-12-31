import { CLIENTS_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';

export default function ClientsSection() {
  return (
    <section className="py-20 md:py-[100px] overflow-hidden">
      <div className="max-w-[1348px] mx-auto px-5 md:px-6 flex flex-col gap-5 mb-14">
        <SectionLabel>{CLIENTS_DATA.sectionLabel}</SectionLabel>
        <h2 className="font-display text-[36px] md:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948] max-w-[760px]">
          {CLIENTS_DATA.heading}
        </h2>
        <p className="text-[14px] md:text-[16px] font-light leading-[1.3] text-[#344948]/85 max-w-[600px]">
          {CLIENTS_DATA.subheading}
        </p>
      </div>

      {/* Horizontal Logo Marquee */}
      <div className="w-full overflow-hidden py-4">
        <div className="animate-marquee-logos flex items-center">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              className="flex items-center gap-[84px] md:gap-[168px] pr-[84px] md:pr-[168px] list-none m-0 p-0"
              aria-hidden={dup === 1}
            >
              {CLIENTS_DATA.logos.map((logo, idx) => (
                <li key={`${dup}-${idx}`} className="shrink-0">
                  <img
                    src={logo}
                    alt={`Client partner ${idx + 1}`}
                    loading="lazy"
                    className="h-[90px] md:h-[140px] w-auto object-contain grayscale opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
