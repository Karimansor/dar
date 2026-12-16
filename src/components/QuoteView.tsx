import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Check, ExternalLink, Printer } from 'lucide-react';
import {
  CONDITION_OPTIONS,
  FINISHING_PACKAGES,
  buildWhatsAppQuoteUrl,
  formatQuoteMessage,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../utils/estimator';
import { CONTACT_INFO } from '../data/siteData';
import type { PageId } from './Header';

export interface SubmittedQuoteRecord extends QuoteFormValues {
  id: string;
  createdAt: string;
}

interface QuoteViewProps {
  initialPrefill?: Partial<QuoteFormValues> | null;
  onNavigate: (page: PageId) => void;
}

const STORAGE_KEY = 'dar_finishing_demo_quotes_v1';

export function QuoteView({ initialPrefill, onNavigate }: QuoteViewProps) {
  const [values, setValues] = useState<QuoteFormValues>({
    area: initialPrefill?.area || '',
    condition: initialPrefill?.condition || '',
    zone: initialPrefill?.zone || '',
    phone: initialPrefill?.phone || '',
    packagePreference: initialPrefill?.packagePreference || '',
    note: initialPrefill?.note || '',
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedQuoteRecord | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedList, setSavedList] = useState<SubmittedQuoteRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedQuoteRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialPrefill) {
      setValues((prev) => ({
        ...prev,
        area: initialPrefill.area ?? prev.area,
        condition: initialPrefill.condition ?? prev.condition,
        packagePreference: initialPrefill.packagePreference ?? prev.packagePreference,
        note: initialPrefill.note ?? prev.note,
      }));
    }
  }, [initialPrefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const record: SubmittedQuoteRecord = {
      ...values,
      id: `REQ-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
    const nextList = [record, ...savedList].slice(0, 5);
    setSavedList(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore storage quota failures
    }
    setSubmittedRecord(record);
  };

  const handleCopyMessage = async (record: QuoteFormValues) => {
    try {
      await navigator.clipboard.writeText(formatQuoteMessage(record));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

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
            <span>طلب مقايسة تشطيب</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26241F]">
            طلب مقايسة ومعاينة مجانية لشقتك
          </h1>
          <p className="mt-3 text-base text-[#666157] max-w-2xl leading-relaxed">
            املا بيانات الشقة، وبنجهزلك ملخص المقايسة ورسالة واتساب جاهزة. المعاينة مجانية،
            وعرض السعر بيوصلك مكتوب بالبنود قبل ما نبدأ.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quote Request Form or Confirmation Card */}
          <div className="lg:col-span-7 bg-white border border-[#26241F]/12 rounded-xl p-6 sm:p-8">
            {submittedRecord ? (
              <div className="space-y-6" data-testid="quote-confirmation">
                <div className="flex items-start gap-3 pb-5 border-b border-[#26241F]/10">
                  <CheckCircle2 className="w-7 h-7 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#26241F]">
                      تم تجهيز طلب المقايسة بنجاح ({submittedRecord.id})
                    </h2>
                    <p className="mt-1 text-sm text-[#666157]">
                      تقدر تبعت الرسالة الجاهزة على واتساب فوراً أو تنسخ ملخص البنود.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FBFAF7] border border-[#26241F]/12 rounded-lg p-5">
                  <div className="text-xs font-semibold text-[#9E7B42] mb-2">
                    نص رسالة طلب المقايسة الجاهز:
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-[#26241F] leading-7">
                    {formatQuoteMessage(submittedRecord)}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppQuoteUrl(submittedRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730] text-sm font-semibold transition-colors"
                  >
                    <span>ابعت الطلب على واتساب الآن</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyMessage(submittedRecord)}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#26241F]/20 text-[#26241F] hover:bg-[#F4F1EA] text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>نسخ الملخص</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#26241F]/20 text-[#26241F] hover:bg-[#F4F1EA] text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>طباعة</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="text-sm font-medium text-[#666157] hover:text-[#26241F] underline underline-offset-4 cursor-pointer mr-auto"
                  >
                    تعديل أو إضافة طلب جديد
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#26241F]">
                    بيانات الشقة
                  </h2>
                  <p className="text-xs sm:text-sm text-[#666157] mt-1">
                    الرقم بيتستخدم للتواصل وتحديد ميعاد المعاينة بس.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-area"
                      className="block text-sm font-semibold text-[#26241F] mb-1.5"
                    >
                      مساحة الشقة (م²)
                    </label>
                    <input
                      id="quote-area"
                      name="area"
                      type="text"
                      inputMode="numeric"
                      value={values.area}
                      onChange={(e) => setValues({ ...values, area: e.target.value })}
                      placeholder="مثال: 120"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FBFAF7] border rounded-lg focus:outline-none ${
                        errors.area
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#26241F]/20 focus:border-[#9E7B42]'
                      }`}
                    />
                    {errors.area && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-condition"
                      className="block text-sm font-semibold text-[#26241F] mb-1.5"
                    >
                      حالة الشقة
                    </label>
                    <select
                      id="quote-condition"
                      name="condition"
                      value={values.condition}
                      onChange={(e) => setValues({ ...values, condition: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FBFAF7] border rounded-lg focus:outline-none ${
                        errors.condition
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#26241F]/20 focus:border-[#9E7B42]'
                      }`}
                    >
                      <option value="">اختار الحالة</option>
                      {CONDITION_OPTIONS.map((c) => (
                        <option key={c.id} value={c.label}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    {errors.condition && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.condition}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-zone"
                      className="block text-sm font-semibold text-[#26241F] mb-1.5"
                    >
                      المنطقة أو الحي
                    </label>
                    <input
                      id="quote-zone"
                      name="zone"
                      type="text"
                      value={values.zone}
                      onChange={(e) => setValues({ ...values, zone: e.target.value })}
                      placeholder="مثال: مدينة نصر"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#FBFAF7] border rounded-lg focus:outline-none ${
                        errors.zone
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#26241F]/20 focus:border-[#9E7B42]'
                      }`}
                    />
                    {errors.zone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.zone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[#26241F] mb-1.5"
                    >
                      رقم الموبايل
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="01xxxxxxxxx"
                      className={`w-full px-3.5 py-2.5 text-sm text-right bg-[#FBFAF7] border rounded-lg tabular-nums focus:outline-none ${
                        errors.phone
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#26241F]/20 focus:border-[#9E7B42]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-package"
                    className="block text-sm font-semibold text-[#26241F] mb-1.5"
                  >
                    الباقة المفضلة (اختياري)
                  </label>
                  <select
                    id="quote-package"
                    name="packagePreference"
                    value={values.packagePreference}
                    onChange={(e) =>
                      setValues({ ...values, packagePreference: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBFAF7] border border-[#26241F]/20 rounded-lg focus:outline-none focus:border-[#9E7B42]"
                  >
                    <option value="">لسه ما حددتش / عايز ترشيح في المعاينة</option>
                    {FINISHING_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name} ({pkg.ratePerSqm.toLocaleString('ar-EG')} ج/م²)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-note"
                    className="block text-sm font-semibold text-[#26241F] mb-1.5"
                  >
                    حاجة تحب تقولها؟ (اختياري)
                  </label>
                  <textarea
                    id="quote-note"
                    name="note"
                    rows={3}
                    value={values.note}
                    onChange={(e) => setValues({ ...values, note: e.target.value })}
                    placeholder="مثال: عايز أبدأ بالسباكة والكهرباء الأول"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBFAF7] border border-[#26241F]/20 rounded-lg focus:outline-none focus:border-[#9E7B42]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730] text-sm font-semibold transition-colors cursor-pointer"
                >
                  تجهيز طلب المقايسة
                </button>

                <p className="text-xs text-[#666157] text-center">
                  أو كلمنا مباشرة على{' '}
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="font-semibold text-[#26241F] underline tabular-nums"
                    dir="ltr"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* Complementary Info & Saved Requests */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#26241F]/12 rounded-xl p-6">
              <h3 className="font-display text-lg font-bold text-[#26241F] mb-3">
                بعد ما تبعت الطلب بيحصل إيه؟
              </h3>
              <ol className="space-y-3 text-sm text-[#666157]">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#9E7B42] tabular-nums">١.</span>
                  <span>بنكلمك نأكد المساحة والمنطقة وحالة الشقة.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#9E7B42] tabular-nums">٢.</span>
                  <span>بنحدد ميعاد معاينة مجانية، وبعدها عرض سعر مكتوب بالبنود.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#9E7B42] tabular-nums">٣.</span>
                  <span>لو العرض مناسب، بنقسم الشغل لمراحل بجدول زمني ونبدأ بالتأسيس.</span>
                </li>
              </ol>
            </div>

            <div className="bg-[#F4F1EA] border border-[#26241F]/10 rounded-xl p-6">
              <h3 className="font-display text-lg font-bold text-[#26241F] mb-2">
                تحب تقارن الأسعار قبل المعاينة؟
              </h3>
              <p className="text-sm text-[#666157] leading-relaxed mb-4">
                استخدم حاسبة التكلفة عشان تشوف تقسيم البنود المتوقع والمدة الزمنية لكل
                باقة.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('prices')}
                className="text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] cursor-pointer"
              >
                افتح حاسبة الأسعار والمقارنة ←
              </button>
            </div>

            {savedList.length > 0 && (
              <div className="bg-white border border-[#26241F]/12 rounded-xl p-6">
                <h3 className="font-display text-base font-bold text-[#26241F] mb-3">
                  طلباتك السابقة المحفوظة ({savedList.length})
                </h3>
                <ul className="divide-y divide-[#26241F]/10 text-xs sm:text-sm">
                  {savedList.map((item) => (
                    <li key={item.id} className="py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#26241F]">
                          {item.area} م² · {item.zone}
                        </div>
                        <div className="text-xs text-[#666157]">
                          {item.condition} · {item.createdAt}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(item)}
                        className="text-xs font-semibold text-[#9E7B42] hover:text-[#7F6130] cursor-pointer whitespace-nowrap"
                      >
                        عرض الملخص
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
