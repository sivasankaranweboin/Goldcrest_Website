export function ArrowIcon({ className = 'w-4 h-4', rotated = false }) {
  return (
    <svg
      viewBox="0 0 16 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-transform duration-300 ${
        rotated ? '-rotate-45 group-hover:rotate-0' : ''
      }`}
      aria-hidden="true"
    >
      <path
        d="M0.75 6.75H14.75M14.75 6.75L8.75 0.75M14.75 6.75L8.75 12.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DiagonalArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 1L15 15M15 15V3.75M15 15H3.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PillButton({
  children,
  href = '#consultation',
  variant = 'dark',
  className = '',
  onClick,
}) {
  const styles =
    variant === 'gold'
      ? 'bg-[#d4af37] text-[#344948] hover:bg-[#e2c15a] font-medium'
      : variant === 'cream'
      ? 'bg-[#e3e0d3] text-[#344948] hover:bg-[#e2c15a] border border-[#c9a227]/40'
      : 'bg-[#344948] text-[#e3e0d3] hover:bg-[#3f5956] border border-[#c9a227]/50';

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-3 rounded-[62px] px-6 py-3.5 text-[14px] md:text-[18px] font-light leading-[1.1] tracking-[-0.06em] transition-colors duration-200 ${styles} ${className}`}
    >
      <span>{children}</span>
      <ArrowIcon className="w-3.5 h-3.5 shrink-0" rotated />
    </a>
  );
}
