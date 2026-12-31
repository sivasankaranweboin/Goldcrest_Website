import { useState, useRef, useEffect } from 'react';
import {
  BRAND_NAME,
  SERVICES_DATA,
} from '../../data/homeData';
import PillButton from '../ui/PillButton';

function ChevronDown({ open }) {
  return (
    <svg
      viewBox="0 0 12 8"
      fill="none"
      className={`w-2.5 h-2 transition-transform duration-200 ${
        open ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    >
      <path
        d="M1.41 0L6 4.58L10.59 0L12 1.41L6 7.41L0 1.41L1.41 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLogo({ light = false }) {
  const color = light ? 'text-[#e3e0d3]' : 'text-[#344948]';
  const stroke = '#c9a227';

  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="w-8 h-8 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          stroke={stroke}
          strokeWidth="2"
        />
        <path
          d="M11 23L15.5 13L19.5 19L25 11"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="11" r="2.2" fill={stroke} />
      </svg>
      <span className="font-display text-[20px] font-semibold tracking-[-0.05em] leading-none">
        <span className="text-[#b5891c]">{BRAND_NAME.split(' ')[0]}</span>{' '}
        <span>{BRAND_NAME.split(' ').slice(1).join(' ')}</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // 'services' | 'resources' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed top-[40px] left-0 right-0 z-30 h-[60px] bg-[#f7f5f4] border-b border-[rgba(52,73,72,0.4)]"
    >
      <div className="max-w-[1348px] mx-auto h-full px-5 md:px-6 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#top" className="shrink-0 focus:outline-none">
          <BrandLogo />
        </a>

        {/* Desktop & Tablet Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[15px] font-normal tracking-[-0.02em] text-[#344948]"
          aria-label="Primary Navigation"
        >
          <a href="#top" className="hover:opacity-70 transition-opacity">
            Home
          </a>
          <a href="#about" className="hover:opacity-70 transition-opacity">
            About us
          </a>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'services' ? null : 'services')
              }
              className="inline-flex items-center gap-1.5 hover:opacity-70 transition-opacity cursor-pointer"
              aria-expanded={openMenu === 'services'}
            >
              <span>Services</span>
              <ChevronDown open={openMenu === 'services'} />
            </button>

            {openMenu === 'services' && (
              <div className="absolute top-[42px] left-0 w-[560px] rounded-[20px] bg-[#f7f5f4] border border-[rgba(52,73,72,0.4)] p-4 grid grid-cols-2 gap-1.5">
                {SERVICES_DATA.items.map((item) => (
                  <a
                    key={item.num}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-3 px-3 py-2 rounded-[12px] hover:bg-[#e3e0d3]/60 transition-colors"
                  >
                    <span className="text-[12px] font-semibold text-[#b5891c] shrink-0">
                      {item.num}
                    </span>
                    <span className="text-[14px] font-normal text-[#344948]">
                      {item.title}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#consultation"
            className="hover:opacity-70 transition-opacity"
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block shrink-0">
          <PillButton href="#consultation" className="!py-2.5 !px-5 !text-[15px]">
            Book a consultation
          </PillButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          <span
            className={`w-6 h-[2px] rounded-[1px] bg-[#344948] transition-transform duration-200 ${
              mobileOpen ? 'translate-y-[4px] rotate-45' : ''
            }`}
          />
          <span
            className={`w-6 h-[2px] rounded-[1px] bg-[#344948] transition-transform duration-200 ${
              mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#f7f5f4] border-b border-[rgba(52,73,72,0.4)] px-5 py-6 max-h-[calc(100vh-100px)] overflow-y-auto">
          <div className="flex flex-col gap-4 text-[16px] text-[#344948]">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="py-1 font-medium"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="py-1 font-medium"
            >
              About us
            </a>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === 'services' ? null : 'services'
                  )
                }
                className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown open={mobileAccordion === 'services'} />
              </button>
              {mobileAccordion === 'services' && (
                <div className="pl-3 pt-2 flex flex-col gap-2 border-l border-[rgba(52,73,72,0.3)] mt-1">
                  {SERVICES_DATA.items.map((item) => (
                    <a
                      key={item.num}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-[14px] py-1 flex items-center gap-2"
                    >
                      <span className="text-[#783823] text-[12px]">
                        {item.num}
                      </span>
                      <span>{item.title}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="py-1 font-medium"
            >
              Contact
            </a>

            <div className="pt-2">
              <PillButton
                href="#consultation"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Book a consultation
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
