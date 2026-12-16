import { FINISHING_PACKAGES, formatEgp } from '../utils/estimator';
import { CostCalculator, type CalculatorTransferPayload } from './CostCalculator';
import type { PageId } from './Header';

interface PricesViewProps {
  onNavigate: (page: PageId) => void;
  onRequestQuoteWithEstimate: (payload: CalculatorTransferPayload) => void;
}

const PRICING_FACTORS = [
  {
    num: '01',
    title: 'المساحة وحالة الشقة',
    desc: 'شقة على الطوب الأحمر غير شقة نصف تشطيب، وشقة قديمة محتاجة خلع وترميم ونقل مخلفات قبل أي بند جديد.',
  },
  {
    num: '02',
    title: 'البنود الداخلة في الشغل',
    desc: 'التشطيب الكامل بيشمل التأسيس والتشطيبات، والبند الواحد (أو التعديل الإضافي) بيتحسب لوحده بوضوح.',
  },
  {
    num: '03',
    title: 'الخامات والتركيب',
    desc: 'أسعار الباقات شاملة الخامات والتركيب لحد التسليم. وأي بند بره الباقة بيتكتب بسعره في عرض السعر قبل التنفيذ.',
  },
  {
    num: '04',
    title: 'الدور والمكان',
    desc: 'الدور العالي من غير مصعد، أو محافظة بعيدة، بيتحسبوا في عرض السعر من الأول مش في الآخر.',
  },
];

export function PricesView({ onNavigate, onRequestQuoteWithEstimate }: PricesViewProps) {
  return (
    <div className="py-8 sm:py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="pb-6 border-b border-[#26241F]/10 mb-7">
          <div className="text-xs text-[#666157] mb-1.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#26241F] cursor-pointer"
            >
              الرئيسية
            </button>
            <span className="mx-2" aria-hidden="true">‹</span>
            <span>الأسعار والباقات</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26241F]">
            الأسعار والباقات وحاسبة المقايسة
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#666157] max-w-2xl leading-relaxed">
            الأسعار بتتحدد بعد المعاينة حسب حالة الشقة والبنود، وبتتكتب في عرض سعر
            بالبنود قبل بدء الشغل. تقدر تستخدم الحاسبة للتقدير المبدئي أو تقارن مواصفات
            الباقات الأربع مباشرة.
          </p>
        </div>

        {/* Interactive Calculator */}
        <section aria-label="حاسبة تكلفة التشطيب" className="mb-14">
          <CostCalculator onRequestQuoteWithEstimate={onRequestQuoteWithEstimate} />
        </section>

        {/* Full Side-by-Side Spec Comparison Matrix */}
        <section aria-labelledby="matrix-heading" className="mb-16">
          <div className="mb-6">
            <span className="text-sm font-semibold text-[#9E7B42]">01</span>
            <h2 id="matrix-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
              مقارنة مواصفات الباقات بند بند
            </h2>
            <p className="mt-1 text-sm text-[#666157]">
              الأسعار تقديرية للمتر المسطح شاملة الخامات والمصنعية والإشراف حتى التسليم.
            </p>
          </div>

          <div className="bg-white border border-[#26241F]/12 rounded-xl overflow-x-auto">
            <table className="w-full text-right border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#F4F1EA] border-b border-[#26241F]/12">
                  <th className="p-4 text-xs font-semibold text-[#666157] w-44">البند / المواصفة</th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <th key={pkg.id} className="p-4 align-top">
                      <div className="font-display text-lg font-bold text-[#26241F]">
                        {pkg.name}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#9E7B42] tabular-nums">
                        {formatEgp(pkg.ratePerSqm)} ج/م²
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26241F]/10 text-xs sm:text-sm text-[#26241F]">
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    السباكة والعزل
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.plumbing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    الكهرباء واللوحة
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.electrical}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    الأرضيات والسيراميك
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.flooring}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    الأسقف والجبس بورد
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.gypsum}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    النقاشة والدهانات
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.paint}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    النجارة والأبواب
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top leading-relaxed">
                      {pkg.specs.carpentry}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold bg-[#FBFAF7] text-[#666157]">
                    الضمان والاستلام
                  </th>
                  {FINISHING_PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-4 align-top font-medium text-[#7F6130] leading-relaxed">
                      {pkg.specs.warranty}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 02. Factors Determining Price */}
        <section aria-labelledby="factors-heading">
          <div className="mb-6">
            <span className="text-sm font-semibold text-[#9E7B42]">02</span>
            <h2 id="factors-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
              إيه اللي بيحدد السعر النهائي
            </h2>
            <p className="mt-1 text-sm text-[#666157]">
              مفيش رقم واحد ينفع لكل شقة؛ دي العوامل الأربعة اللي بنراجعها في المعاينة:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PRICING_FACTORS.map((factor) => (
              <div
                key={factor.num}
                className="bg-white border border-[#26241F]/12 rounded-xl p-6 flex items-start gap-4"
              >
                <span className="font-display text-xl font-bold text-[#9E7B42] tabular-nums shrink-0">
                  {factor.num}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#26241F]">
                    {factor.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#666157] leading-relaxed">
                    {factor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
