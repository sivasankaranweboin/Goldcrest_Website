import { RELATED_SERVICES_DATA } from '../../data/homeData';

export default function RelatedServicesSection() {
  return (
    <section className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto">
      <h2 className="font-display text-[28px] md:text-[36px] font-medium leading-[1.1] tracking-[-0.05em] text-[#344948] text-center mb-10">
        {RELATED_SERVICES_DATA.heading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RELATED_SERVICES_DATA.items.map((item) => (
          <a
            key={item.num}
            href={item.href}
            className="group relative overflow-hidden rounded-[16px] bg-[#e3e0d3] border border-transparent hover:border-[#c9a227] p-6 md:p-8 min-h-[180px] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-14px_rgba(52,73,72,0.28)]"
          >
            {/* Hover Cover Image */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#344948]/88 via-[#344948]/70 to-[#344948]/45" />
            </div>

            {/* Top Row: Number + Circular Arrow */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="font-sans-inter text-[32px] md:text-[38px] font-normal leading-none tracking-[-0.05em] text-[#344948] group-hover:text-[#e2c15a] transition-colors duration-300">
                {item.num}
              </span>

              <span className="w-9 h-9 rounded-full border border-[#344948]/50 text-[#344948] group-hover:bg-[#d4af37] group-hover:text-[#344948] group-hover:border-[#d4af37] flex items-center justify-center transition-colors duration-300">
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            {/* Title */}
            <h3 className="relative z-10 font-sans-inter text-[18px] md:text-[20px] font-normal leading-[1.2] tracking-[-0.03em] text-[#344948] group-hover:text-[#ffffff] transition-colors duration-300">
              {item.title}
            </h3>

            {/* Subtle Geometric Petal Watermark */}
            <svg
              viewBox="0 0 100 100"
              className="absolute -bottom-2 -right-2 w-24 h-24 text-[#344948]/[0.08] group-hover:opacity-0 transition-opacity duration-300 pointer-events-none"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M50 50C50 25 25 0 0 0C0 25 25 50 50 50Z" />
              <path d="M50 50C75 50 100 25 100 0C75 0 50 25 50 50Z" />
              <path d="M50 50C50 75 75 100 100 100C100 75 75 50 50 50Z" />
              <path d="M50 50C25 50 0 75 0 100C25 100 50 75 50 50Z" />
            </svg>
          </a>
        ))}
      </div>
    </section>
  );
}
