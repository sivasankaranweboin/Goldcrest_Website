import { TICKER_ITEMS } from '../../data/homeData';

export default function NewsTicker() {
  return (
    <div className="fixed top-0 left-0 right-0 z-40 h-[40px] bg-[#344948] text-[#e3e0d3] overflow-hidden flex items-center">
      <div className="animate-marquee-ticker flex items-center whitespace-nowrap">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            className="flex items-center gap-[60px] pr-[60px] list-none m-0 p-0"
            aria-hidden={dup === 1}
          >
            {TICKER_ITEMS.map((item, idx) => (
              <li key={`${dup}-${idx}`} className="shrink-0">
                <a
                  href="https://www.incometax.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] md:text-[14px] font-light tracking-[-0.02em] text-[#e3e0d3] hover:underline"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
