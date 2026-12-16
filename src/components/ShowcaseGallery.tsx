import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SHOWCASE_ITEMS, type ShowcaseCategory, type ShowcaseItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ShowcaseGalleryProps {
  onRequestQuote: () => void;
}

type ShowcaseFilter = 'all' | ShowcaseCategory;

const FILTER_TABS: { id: ShowcaseFilter; label: string }[] = [
  { id: 'all', label: 'كل المساحات' },
  { id: 'living', label: 'الاستقبال والنوم' },
  { id: 'wet', label: 'المطابخ والحمامات' },
  { id: 'craft', label: 'الأرضيات والنجارة' },
];

function ShowcaseCard({
  item,
  featured = false,
  heightClass,
  onSelect,
}: {
  item: ShowcaseItem;
  featured?: boolean;
  heightClass: string;
  onSelect: (item: ShowcaseItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group relative block w-full ${heightClass} rounded-xl overflow-hidden border border-[#26241F]/12 bg-[#EFECE4] text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]`}
    >
      <ResilientImage
        src={item.image}
        alt={item.alt}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#191714]/90 via-[#191714]/30 to-[#191714]/10 transition-opacity duration-300"
      />

      <span
        aria-hidden="true"
        className="absolute top-3.5 left-3.5 w-9 h-9 rounded-lg bg-[#191714]/65 text-[#FBFAF7] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#9E7B42] transition-colors"
      >
        <Maximize2 className="w-4 h-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-medium text-[#E5C992]">
          <span>{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.packageLabel}</span>
        </div>
        <h3
          className={`font-display font-bold text-[#FBFAF7] leading-snug ${
            featured ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'
          }`}
        >
          {item.title}
        </h3>
        {featured && (
          <p className="text-xs sm:text-sm text-[#E9E4D8]/90 line-clamp-1 mt-0.5">
            {item.specs}
          </p>
        )}
      </div>
    </button>
  );
}

export function ShowcaseGallery({ onRequestQuote }: ShowcaseGalleryProps) {
  const [filter, setFilter] = useState<ShowcaseFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const handleSelectItem = (item: ShowcaseItem) => {
    const idx = visibleItems.findIndex((entry) => entry.id === item.id);
    setActiveIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      aria-labelledby="showcase-heading"
      className="py-14 sm:py-16 bg-[#F4F1EA]/75 border-y border-[#26241F]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div>
            <p className="text-sm font-medium text-[#9E7B42] mb-1">نماذج من تنفيذنا</p>
            <h2
              id="showcase-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]"
            >
              تفاصيل التشطيب في كل مساحة
            </h2>
            <p className="mt-1 text-sm text-[#666157]">
              اضغط على أي صورة لعرض المواصفات الفنية وبنود التنفيذ لكل فراغ.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية نماذج الأعمال"
            className="flex items-center gap-1 p-1 bg-white border border-[#26241F]/12 rounded-lg max-w-full overflow-x-auto self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveIndex(null);
                  }}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#26241F] text-[#FBFAF7]'
                      : 'text-[#666157] hover:text-[#26241F] hover:bg-[#F4F1EA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
              <div className="lg:col-span-7">
                <ShowcaseCard
                  item={visibleItems[0]}
                  featured
                  heightClass="h-[280px] sm:h-[360px] lg:h-[410px]"
                  onSelect={handleSelectItem}
                />
              </div>
              <div className="lg:col-span-5">
                <ShowcaseCard
                  item={visibleItems[1]}
                  featured
                  heightClass="h-[280px] sm:h-[360px] lg:h-[410px]"
                  onSelect={handleSelectItem}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {visibleItems.slice(2).map((item) => (
                <ShowcaseCard
                  key={item.id}
                  item={item}
                  heightClass="h-[240px] sm:h-[260px]"
                  onSelect={handleSelectItem}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {visibleItems.map((item) => (
              <ShowcaseCard
                key={item.id}
                item={item}
                featured
                heightClass="h-[280px] sm:h-[370px]"
                onSelect={handleSelectItem}
              />
            ))}
          </div>
        )}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#191714]/80 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-[1000px] bg-[#FBFAF7] rounded-2xl overflow-hidden border border-[#26241F]/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative lg:col-span-7 bg-[#191714] h-[250px] sm:h-[380px] lg:h-[490px]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="إغلاق العرض"
                className="lg:hidden absolute top-3.5 left-3.5 z-10 w-10 h-10 rounded-full bg-[#191714]/80 text-[#FBFAF7] hover:bg-[#191714] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#26241F]/10">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-medium text-[#9E7B42]">
                      {activeItem.categoryLabel} · {activeItem.packageLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums text-xs font-medium text-[#666157]">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(visibleItems.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(null)}
                      aria-label="إغلاق العرض"
                      className="hidden lg:flex w-8 h-8 rounded-lg border border-[#26241F]/15 text-[#26241F] hover:bg-[#F4F1EA] items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3
                  id="lightbox-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#26241F] leading-snug"
                >
                  {activeItem.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#666157]">
                  {activeItem.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#26241F]/10">
                  <p className="text-xs font-semibold text-[#26241F] mb-2.5">
                    أبرز بنود التنفيذ الظاهرة:
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#666157]">
                    {activeItem.specs.split(' · ').map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9E7B42] shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#26241F]/10">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="الصورة السابقة"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="w-10 h-10 rounded-lg border border-[#26241F]/15 text-[#26241F] hover:bg-[#F4F1EA] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="الصورة التالية"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visibleItems.length)
                    }
                    className="w-10 h-10 rounded-lg border border-[#26241F]/15 text-[#26241F] hover:bg-[#F4F1EA] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(null);
                    onRequestQuote();
                  }}
                  className="px-4 py-2.5 rounded-lg bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  اطلب مقايسة بمواصفات مشابهة
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
