import { useState } from 'react';
import { CheckSquare, Square, Phone, Mail, MessageSquare } from 'lucide-react';
import { CONTACT_INFO, HANDOVER_CHECKLIST, WORK_RULES } from '../data/siteData';
import type { PageId } from './Header';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(['hc-1', 'hc-2']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const whatsappUrl = `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(
    CONTACT_INFO.defaultWhatsappText
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-[#26241F]/10 mb-10">
          <div className="text-xs text-[#666157] mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#26241F] cursor-pointer"
            >
              الرئيسية
            </button>
            <span className="mx-2" aria-hidden="true">‹</span>
            <span>من نحن ومعايير الاستلام</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26241F]">
            إحنا مين وبنشتغل إزاي في الموقع
          </h1>
          <p className="mt-3 text-base text-[#666157] max-w-3xl leading-relaxed">
            فريق دار للتشطيب متخصص في تشطيب الشقق والفلل من أول المحارة أو الطوب الأحمر لحد
            التسليم، بنقطة تواصل واحدة مسؤولة عن المواعيد وعرض السعر المكتوب بالبنود.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Editorial Principles & Handover Checklist */}
          <div className="lg:col-span-8 space-y-10">
            <section className="bg-white border border-[#26241F]/12 rounded-xl p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#26241F]">
                التعديلات والخامات والضمان
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#26241F]/90 leading-relaxed">
                <p>
                  <strong>نقطة تواصل واحدة:</strong> الشغل مش سايب على بعضه؛ فيه مسؤول
                  واحد بتتكلم معاه من المعاينة للتسليم، وكل بند ليه فني متخصص (سباك،
                  كهربائي، فني سيراميك، فني جبس، نجار، ونقاش) بيستلم الشغل من اللي قبله
                  وهو جاهز.
                </p>
                <p>
                  <strong>التعديلات بتتكتب قبل ما تتنفذ:</strong> أي حاجة تتغير بعد
                  توقيع عرض السعر — بند يتزود، خامة تتبدل، مكان بريزة يتنقل — بتتكتب
                  بسعرها وتأثيرها الزمني قبل التنفيذ عشان تفضل محمي من أي مفاجآت في آخر
                  الشغل.
                </p>
                <p>
                  <strong>اللي مش من ضمن شغلنا:</strong> بننفذ كل بنود التشطيب الثابتة،
                  بينما الأثاث والأجهزة الكهربائية والستائر والنجف مش ضمن الباقات
                  وبنوضح ده من أول يوم.
                </p>
              </div>

              <div className="pt-4 border-t border-[#26241F]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WORK_RULES.map((r) => (
                  <div key={r.num} className="p-4 rounded-lg bg-[#FBFAF7] border border-[#26241F]/10">
                    <div className="text-xs font-bold text-[#9E7B42] tabular-nums">{r.num}</div>
                    <h3 className="font-display text-lg font-bold text-[#26241F] mt-1">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#666157] leading-relaxed">
                      {r.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Handover Checklist */}
            <section
              aria-labelledby="handover-heading"
              className="bg-white border border-[#26241F]/12 rounded-xl p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h2 id="handover-heading" className="font-display text-2xl font-bold text-[#26241F]">
                    قائمة الاستلام النهائي بند بند
                  </h2>
                  <p className="text-sm text-[#666157] mt-1">
                    الاستلام عندنا مش "خد المفتاح وامشي" — دي النقاط اللي بنراجعها معاك في الشقة:
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#9E7B42] tabular-nums whitespace-nowrap">
                  تمت مراجعة {checkedIds.length} من {HANDOVER_CHECKLIST.length}
                </span>
              </div>

              <div className="divide-y divide-[#26241F]/10">
                {HANDOVER_CHECKLIST.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={checked}
                      className="w-full py-4 flex items-start gap-3.5 text-right hover:bg-[#FBFAF7] px-2 rounded transition-colors cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-[#9E7B42] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-5 h-5 text-[#666157] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <div className="text-sm font-semibold text-[#26241F]">
                          {item.trade}
                        </div>
                        <div className="text-xs sm:text-sm text-[#666157] mt-0.5 leading-relaxed">
                          {item.text}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Contact & Inspection Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#26241F] text-[#FBFAF7] rounded-xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold">تواصل معانا مباشرة</h3>
              <p className="mt-2 text-sm text-[#D3CCC0] leading-relaxed">
                متاحين للرد على استفسارات الأسعار وتحديد مواعيد المعاينة المجانية
                لشقتك أو فيلتك في مختلف المناطق.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E5C992]" aria-hidden="true" />
                  <span className="tabular-nums" dir="ltr">
                    {CONTACT_INFO.phone}
                  </span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#E5C992]" aria-hidden="true" />
                  <span>محادثة واتساب مباشرة</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E5C992]" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>

              <p className="mt-4 text-xs text-[#BEB7A8]">{CONTACT_INFO.workingHours}</p>

              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="mt-6 w-full py-3 rounded-lg bg-[#FBFAF7] text-[#26241F] hover:bg-[#EAE5D9] text-sm font-semibold transition-colors cursor-pointer"
              >
                سجّل طلب معاينة مجانية
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
