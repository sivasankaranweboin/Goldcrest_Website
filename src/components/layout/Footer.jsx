import { BRAND_NAME, FOOTER_DATA } from '../../data/homeData';
import { BrandLogo } from './Navbar';
import PillButton from '../ui/PillButton';

export default function Footer() {
  return (
    <footer className="bg-[#344948] text-[#e3e0d3] pt-16 md:pt-20 overflow-hidden">
      <div className="max-w-[1348px] mx-auto px-5 md:px-6 flex flex-col gap-14">
        {/* Upper Block */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Left Column: Brand, Contact, Socials, Map */}
          <div className="flex-1 max-w-[680px] flex flex-col gap-6">
            <a href="#top" className="w-fit">
              <BrandLogo light />
            </a>

            <div className="flex flex-col gap-3 text-[14px] md:text-[15px] font-light leading-[1.35] text-[#e3e0d3]/90">
              <a
                href={FOOTER_DATA.addressHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline max-w-[440px]"
              >
                {FOOTER_DATA.address}
              </a>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <a
                  href={`mailto:${FOOTER_DATA.email}`}
                  className="hover:underline"
                >
                  {FOOTER_DATA.email}
                </a>
                <a
                  href={FOOTER_DATA.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {FOOTER_DATA.phone}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={FOOTER_DATA.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-[46px] h-[46px] rounded-[120px] border border-[#e3e0d3] flex items-center justify-center hover:bg-[#e3e0d3] hover:text-[#344948] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={FOOTER_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-[46px] h-[46px] rounded-[120px] border border-[#e3e0d3] flex items-center justify-center hover:bg-[#e3e0d3] hover:text-[#344948] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21a9 9 0 1 0-7.75-4.42L3 21l4.58-1.2A8.96 8.96 0 0 0 12 21Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-1.2c.3-.3.8-.3 1.1 0l1.2 1.2c.3.3.3.8 0 1.1-.8.8-2 1.1-3.2.7-2.6-.9-4.9-3.2-5.8-5.8-.4-1.2-.1-2.4.7-3.2.3-.3.8-.3 1.1 0l1.2 1.2c.3.3.3.8 0 1.1L9.5 9.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full max-w-[520px] h-[180px] rounded-[12px] overflow-hidden border border-[rgba(227,224,211,0.3)]">
              <iframe
                title="Office Location Map"
                src={FOOTER_DATA.mapEmbedUrl}
                className="w-full h-full border-0 grayscale contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Explore & What WE HANDLE + CTA */}
          <div className="w-full lg:max-w-[560px] flex flex-col justify-between gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-8">
              {/* Explore */}
              <div className="flex flex-col gap-4">
                <span className="text-[12px] uppercase tracking-[-0.02em] text-[rgba(227,224,211,0.65)]">
                  Explore
                </span>
                <ul className="flex flex-col gap-2.5 text-[15px] font-light list-none m-0 p-0">
                  {FOOTER_DATA.exploreLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:underline">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What WE HANDLE (Split into two columns) */}
              <div className="flex flex-col gap-4">
                <span className="text-[12px] uppercase tracking-[-0.02em] text-[rgba(227,224,211,0.65)]">
                  What WE HANDLE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  <ul className="flex flex-col gap-2.5 text-[15px] font-light list-none m-0 p-0">
                    {FOOTER_DATA.whatWeHandle.slice(0, 6).map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="hover:underline">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col gap-2.5 text-[15px] font-light list-none m-0 p-0">
                    {FOOTER_DATA.whatWeHandle.slice(6).map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="hover:underline">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <PillButton href="#consultation" variant="gold">
                Book a consultation
              </PillButton>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[rgba(227,224,211,0.3)] pt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] font-light text-[#e3e0d3]/80">
          <span>{FOOTER_DATA.copyright}</span>
        </div>
      </div>

      {/* Bottom Giant Ticker Marquee */}
      <div className="mt-10 pb-4 w-full overflow-hidden select-none">
        <div className="animate-marquee-footer flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              className="flex items-center gap-[24px] pr-[24px] list-none m-0 p-0"
              aria-hidden={dup === 1}
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <li key={`${dup}-${idx}`} className="shrink-0">
                  <h3 className="font-display text-[60px] md:text-[94px] lg:text-[160px] font-semibold leading-[0.8] tracking-[-0.06em] text-[#e2c15a]">
                    {BRAND_NAME}
                  </h3>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
}
