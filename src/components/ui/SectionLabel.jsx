export default function SectionLabel({
  children,
  theme = 'light',
  className = '',
}) {
  const textColor = theme === 'dark' ? 'text-[#e3e0d3]' : 'text-[#344948]';
  const dotColor = theme === 'dark' ? 'bg-[#e2c15a]' : 'bg-[#c9a227]';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      <span
        className={`text-[12px] md:text-[14px] font-normal uppercase leading-[1.1] tracking-[-0.02em] ${textColor}`}
      >
        {children}
      </span>
    </div>
  );
}
