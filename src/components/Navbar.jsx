import { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { href: '#courses', label: 'Courses' },
  { href: '#faculty', label: 'Faculty' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#why-grice', label: 'Why GRICE' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onRequestCallback }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onRequestCallback();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#DCE5F0] bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-b border-[#DCE5F0]/70 bg-white'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#D4A017]"
          aria-label="GRICE Home"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#0F2A4A]/85 transition-colors hover:bg-[#F4F7FB] hover:text-[#0F2A4A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F2A4A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#173A63] hover:shadow-md active:scale-[0.98]"
          >
            <PhoneCall className="h-4 w-4 text-[#D4A017]" />
            <span>Request Callback</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] text-[#0F2A4A] transition-colors hover:bg-[#E8EEF6] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="animate-fade-slide border-t border-[#DCE5F0] bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0F2A4A] transition-colors hover:bg-[#F4F7FB]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-[#DCE5F0] pt-3">
            <button
              type="button"
              onClick={handleCtaClick}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#173A63]"
            >
              <PhoneCall className="h-4 w-4 text-[#D4A017]" />
              <span>Request Callback</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
