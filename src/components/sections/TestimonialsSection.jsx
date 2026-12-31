import { useEffect, useState } from 'react';
import { TESTIMONIALS_DATA } from '../../data/homeData';
import SectionLabel from '../ui/SectionLabel';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [isPaused, setIsPaused] = useState(false);

  const slides = TESTIMONIALS_DATA.slides;
  const current = slides[activeIndex];

  const handlePrev = () => {
    setDirection('prev');
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('next');
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 'next' : 'prev');
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const quoteAnimClass =
    direction === 'next' ? 'animate-review-next' : 'animate-review-prev';

  return (
    <section className="py-10 md:py-14 px-5 md:px-6 max-w-[1348px] mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-5 max-w-[680px]">
          <SectionLabel>{TESTIMONIALS_DATA.sectionLabel}</SectionLabel>
          <h2 className="font-display text-[36px] md:text-[46px] lg:text-[54px] font-medium leading-[1.1] tracking-[-0.06em] text-[#344948]">
            {TESTIMONIALS_DATA.heading}
          </h2>
        </div>

        <p className="text-[14px] md:text-[16px] font-light leading-[1.3] text-[#344948]/85 max-w-[420px]">
          {TESTIMONIALS_DATA.subheading}
        </p>
      </div>

      {/* Slider Card */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="rounded-[28px] md:rounded-[40px] bg-[#344948] text-[#e3e0d3] border border-[#c9a227]/25 p-7 sm:p-10 md:p-14 flex flex-col justify-between gap-12 min-h-[360px] md:min-h-[400px] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4">
          <span
            key={`badge-${activeIndex}`}
            className="inline-block rounded-[62px] bg-[#d4af37] text-[#344948] px-3.5 py-1 text-[12px] font-semibold tracking-[-0.02em] transition-transform duration-300"
          >
            {current.num}
          </span>

          {/* Progress Bars */}
          <div className="flex items-center gap-2" aria-label="Slide indicators">
            {slides.map((slide, idx) => (
              <button
                key={slide.num}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-[4px] rounded-[6px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  idx === activeIndex
                    ? 'w-11 md:w-14 bg-[#d4af37]'
                    : 'w-7 md:w-9 bg-[rgba(227,224,211,0.35)] hover:bg-[rgba(227,224,211,0.7)]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Quote with Directional Blur-Slide Transition */}
        <div className="min-h-[120px] md:min-h-[140px] flex items-center">
          <blockquote
            key={`quote-${activeIndex}`}
            className={`font-display text-[24px] md:text-[34px] lg:text-[40px] font-medium leading-[1.15] tracking-[-0.05em] max-w-[1000px] ${quoteAnimClass}`}
          >
            {current.quote}
          </blockquote>
        </div>

        {/* Author + Prev/Next Buttons */}
        <div className="flex items-end justify-between gap-6 border-t border-[rgba(227,224,211,0.3)] pt-6">
          <div
            key={`author-${activeIndex}`}
            className="flex flex-col gap-1 animate-author-in"
          >
            <span className="text-[18px] md:text-[20px] font-medium tracking-[-0.04em]">
              {current.author}
            </span>
            <span className="text-[13px] md:text-[14px] font-light text-[#e3e0d3]/75">
              {current.role}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#e3e0d3] text-[#344948] flex items-center justify-center hover:bg-[#d4af37] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <svg
                viewBox="0 0 20 16"
                fill="none"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  d="M8.5 15L1 7.5M1 7.5L8.5 0M1 7.5H19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#e3e0d3] text-[#344948] flex items-center justify-center hover:bg-[#d4af37] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <svg
                viewBox="0 0 20 16"
                fill="none"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  d="M11.5 0L19 7.5M19 7.5L11.5 15M19 7.5H1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
