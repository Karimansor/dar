import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId = 'home' | 'prices' | 'services' | 'articles' | 'about' | 'quote';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'prices', label: 'الأسعار' },
  { id: 'services', label: 'الخدمات' },
  { id: 'articles', label: 'المقالات' },
  { id: 'about', label: 'من نحن' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBFAF7]/95 backdrop-blur-sm border-b border-[#26241F]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#26241F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B42] rounded"
        >
          دار للتشطيب
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="القائمة الرئيسية"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#666157]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B42] rounded ${
                  isActive
                    ? 'text-[#26241F] font-semibold'
                    : 'text-[#666157] hover:text-[#26241F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#9E7B42]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu toggle on <md) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('quote')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B42] focus-visible:ring-offset-2 ${
              activePage === 'quote'
                ? 'bg-[#7F6130] text-white'
                : 'bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730]'
            }`}
          >
            طلب مقايسة
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#26241F]/15 text-[#26241F] hover:bg-[#F4F1EA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B42]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="md:hidden border-t border-[#26241F]/10 bg-[#FBFAF7] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-right px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F4F1EA] text-[#26241F] font-semibold'
                    : 'text-[#666157] hover:bg-[#F4F1EA]/60 hover:text-[#26241F]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
