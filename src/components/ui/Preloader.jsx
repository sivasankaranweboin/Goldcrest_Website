import { useEffect, useState } from 'react';

const COLUMN_DELAYS_MS = [520, 260, 0, 260, 520];

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex pointer-events-none"
      aria-hidden="true"
    >
      {COLUMN_DELAYS_MS.map((delay, idx) => (
        <div
          key={idx}
          className="gc-preloader-col h-full w-1/5 bg-[#344948]"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}
