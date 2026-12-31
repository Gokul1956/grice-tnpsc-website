export default function BrandLogo({ variant = 'dark', compact = false }) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2A4A] shadow-sm ring-1 ring-[#D4A017]/50">
        <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" aria-hidden="true">
          <path
            d="M24 5L40 12V25C40 34.2 33.2 41.6 24 44C14.8 41.6 8 34.2 8 25V12L24 5Z"
            fill="#173A63"
            stroke="#D4A017"
            strokeWidth="2.2"
          />
          <path
            d="M16 24.5C16 19.8 19.6 16 24.3 16C27 16 29.4 17.2 31 19.2L28.1 21.5C27.2 20.3 25.9 19.6 24.3 19.6C21.6 19.6 19.6 21.8 19.6 24.5C19.6 27.3 21.6 29.4 24.3 29.4C26.5 29.4 28.2 28.2 28.8 26.2H24.3V23H32.6C32.7 23.5 32.7 24.1 32.7 24.6C32.7 29.5 29.1 33 24.3 33C19.6 33 16 29.3 16 24.5Z"
            fill="#FFFFFF"
          />
          <circle cx="24" cy="11.3" r="1.8" fill="#D4A017" />
        </svg>
      </div>
      <div className="min-w-0">
        <div
          className={`text-lg font-extrabold tracking-tight leading-none ${
            isLight ? 'text-white' : 'text-[#0F2A4A]'
          }`}
        >
          GRICE
        </div>
        {!compact && (
          <div
            className={`mt-0.5 text-[11px] font-medium leading-tight tracking-wide ${
              isLight ? 'text-[#D4A017]' : 'text-[#4A607A]'
            }`}
          >
            TNPSC Coaching · Melur
          </div>
        )}
      </div>
    </div>
  );
}
