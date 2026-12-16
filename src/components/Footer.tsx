import { CONTACT_INFO } from '../data/siteData';
import type { PageId } from './Header';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(
    CONTACT_INFO.defaultWhatsappText
  )}`;

  return (
    <footer className="bg-[#1F1D19] text-[#EAE6DC] border-t border-[#26241F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-bold text-[#FBFAF7] hover:text-[#D1B073] transition-colors cursor-pointer"
            >
              دار للتشطيب
            </button>
            <p className="mt-4 text-sm leading-7 text-[#BEB7A8] max-w-md">
              تشطيب شقق وفلل من أول المحارة لحد التسليم. بنستلم الشقة على الطوب أو المحارة
              ونسلمها جاهزة للسكن، بعرض سعر مكتوب بالبنود قبل بدء الشغل، والباقات شاملة
              الخامات والتركيب لحد التسليم.
            </p>
          </div>

          {/* Sections */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-[#FBFAF7] mb-4">الأقسام</h4>
            <ul className="space-y-2.5 text-sm text-[#BEB7A8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  تشطيب شقة كاملة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  كل الخدمات
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('prices')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  الأسعار والحاسبة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  طلب مقايسة
                </button>
              </li>
            </ul>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-[#FBFAF7] mb-4">صفحات</h4>
            <ul className="space-y-2.5 text-sm text-[#BEB7A8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('articles')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  المقالات والأدلة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  من نحن ومعايير التسليم
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="hover:text-[#FBFAF7] transition-colors cursor-pointer"
                >
                  احجز معاينة مجانية
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-[#FBFAF7] mb-4">تواصل معنا</h4>
            <ul className="space-y-2.5 text-sm text-[#BEB7A8]">
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="hover:text-[#FBFAF7] transition-colors tabular-nums"
                  dir="ltr"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FBFAF7] transition-colors"
                >
                  واتساب: <span className="tabular-nums" dir="ltr">{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#FBFAF7] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="pt-1 text-xs text-[#9C9586]">
                {CONTACT_INFO.workingHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9C9586]">
          <p>© ٢٠٢٦ دار للتشطيب — نموذج عرض تجريبي</p>
          <p>تغطية شاملة للشقق والفلل والمشاريع الكاملة</p>
        </div>
      </div>
    </footer>
  );
}
