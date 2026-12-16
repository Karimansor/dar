import { useMemo, useState } from 'react';
import { Search, ArrowRight, ArrowLeft } from 'lucide-react';
import {
  ARTICLES_LIST,
  type ArticleCategory,
  type ArticleItem,
} from '../data/siteData';
import type { PageId } from './Header';

interface ArticlesViewProps {
  selectedArticle: ArticleItem | null;
  onSelectArticle: (article: ArticleItem | null) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: { id: ArticleCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'prices', label: 'أسعار ومقايسات' },
  { id: 'foundation', label: 'مراحل التأسيس' },
  { id: 'decor', label: 'ديكور وتشطيبات' },
  { id: 'areas', label: 'أدلة المناطق' },
];

export function ArticlesView({
  selectedArticle,
  onSelectArticle,
  onNavigate,
}: ArticlesViewProps) {
  const [category, setCategory] = useState<ArticleCategory>('all');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES_LIST.filter((a) => {
      const catMatch = category === 'all' || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  if (selectedArticle) {
    return (
      <div className="py-12 sm:py-16">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] mb-6 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>الرجوع لكل المقالات</span>
          </button>

          <article className="bg-white border border-[#26241F]/12 rounded-xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#666157] mb-3">
              <span className="font-semibold text-[#9E7B42]">
                {selectedArticle.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <time>{selectedArticle.date}</time>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#26241F] leading-tight">
              {selectedArticle.title}
            </h1>
            <p className="mt-4 text-base text-[#666157] leading-relaxed pb-6 border-b border-[#26241F]/10">
              {selectedArticle.excerpt}
            </p>

            <div className="mt-8 space-y-8">
              {selectedArticle.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#26241F] mb-3">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#26241F]/90 leading-8">
                    {sec.body}
                  </p>
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5 bg-[#FBFAF7] p-5 rounded-lg border border-[#26241F]/10 text-sm text-[#26241F]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="leading-relaxed">
                          • {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#26241F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#666157]">
                عايز تطبق الكلام ده على شقتك بعرض سعر مكتوب بالبنود؟
              </p>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-5 py-2.5 rounded-md bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730] text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                اطلب معاينة مجانية
              </button>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-[#26241F]/10 mb-8">
          <div className="text-xs text-[#666157] mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#26241F] cursor-pointer"
            >
              الرئيسية
            </button>
            <span className="mx-2" aria-hidden="true">‹</span>
            <span>المقالات والأدلة</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26241F]">
            أدلة التشطيب وأسعار السوق في مصر
          </h1>
          <p className="mt-3 text-base text-[#666157] max-w-2xl leading-relaxed">
            شروحات عملية من واقع المواقع: ترتيب البنود، اختبار السباكة والعزل، مقارنة
            الباقات، وتفاصيل الأسعار حسب المنطقة.
          </p>

          {/* Search & Category Controls */}
          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="تصنيف المقالات"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F1EA] rounded-lg border border-[#26241F]/10"
            >
              {CATEGORIES.map((cat) => {
                const active = cat.id === category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#26241F] font-semibold shadow-sm'
                        : 'text-[#666157] hover:text-[#26241F]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="article-search" className="sr-only">
                ابحث في المقالات
              </label>
              <Search
                className="w-4 h-4 text-[#666157] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="article-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن حمام، نقاشة، معادي..."
                className="w-full pr-9 pl-3 py-2 text-sm bg-white border border-[#26241F]/20 rounded-lg focus:outline-none focus:border-[#9E7B42]"
              />
            </div>
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="bg-white border border-[#26241F]/12 rounded-xl p-10 text-center">
            <p className="font-display text-xl font-bold text-[#26241F]">
              مفيش مقالات مطابقة لكلمة البحث
            </p>
            <p className="mt-2 text-sm text-[#666157]">
              جرّب كلمة تانية زي "سباكة" أو "باقات" أو امسح الفلتر.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold rounded-md bg-[#26241F] text-[#FBFAF7] cursor-pointer"
            >
              عرض كل المقالات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#26241F]/12 rounded-xl p-6 flex flex-col justify-between hover:border-[#9E7B42] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#666157] mb-3">
                    <span className="font-semibold text-[#9E7B42]">
                      {article.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time>{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#26241F] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#666157] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="mt-5 pt-4 border-t border-[#26241F]/10 text-sm font-semibold text-[#26241F] hover:text-[#9E7B42] flex items-center justify-between w-full cursor-pointer"
                >
                  <span>اقرأ الدليل كامل</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
