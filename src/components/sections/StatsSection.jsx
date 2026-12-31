import { STATS_DATA } from '../../data/homeData';

export default function StatsSection() {
  return (
    <section className="py-10 md:py-12 px-5 md:px-6 max-w-[1348px] mx-auto">
      <div className="rounded-[20px] border border-[rgba(52,73,72,0.4)] grid grid-cols-2 lg:grid-cols-3 overflow-hidden">
        {STATS_DATA.map((stat, idx) => {
          const spanClass =
            idx === 0
              ? 'col-span-2 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-[rgba(52,73,72,0.4)]'
              : idx === 1
              ? 'border-r border-[rgba(52,73,72,0.4)]'
              : '';

          return (
            <div
              key={stat.label}
              className={`p-7 flex flex-col justify-between gap-4 min-h-[130px] md:min-h-[142px] ${spanClass}`}
            >
              <span className="font-sans-inter text-[26px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] tracking-[-0.06em] text-[#b5891c]">
                {stat.value}
              </span>
              <span className="text-[14px] md:text-[16px] font-light leading-[1.2] text-[#344948]">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
