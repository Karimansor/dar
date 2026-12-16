import { useState } from 'react';
import { ChevronDown, ArrowLeft } from 'lucide-react';
import {
  ARTICLES_LIST,
  CONTACT_INFO,
  EXECUTION_STAGES,
  FAQ_ITEMS,
  IMAGES,
  SERVICE_REGIONS,
  WORK_RULES,
  type ArticleItem,
} from '../data/siteData';
import { FINISHING_PACKAGES, formatEgp } from '../utils/estimator';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { CostCalculator, type CalculatorTransferPayload } from './CostCalculator';
import type { PageId } from './Header';
import { ResilientImage } from './ResilientImage';
import { ShowcaseGallery } from './ShowcaseGallery';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenArticle: (article: ArticleItem) => void;
  onRequestQuoteWithEstimate: (payload: CalculatorTransferPayload) => void;
}

export function HomeView({
  onNavigate,
  onOpenArticle,
  onRequestQuoteWithEstimate,
}: HomeViewProps) {
  const [selectedRegionId, setSelectedRegionId] = useState(SERVICE_REGIONS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedRegion =
    SERVICE_REGIONS.find((r) => r.id === selectedRegionId) ?? SERVICE_REGIONS[0];

  const whatsappUrl = `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(
    CONTACT_INFO.defaultWhatsappText
  )}`;

  const scrollToStages = () => {
    const el = document.getElementById('stages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[580px] sm:min-h-[640px] flex items-center overflow-hidden bg-[#1F1D19]">
        <ResilientImage
          src={IMAGES.heroLiving}
          alt="صالة بعد تشطيب كامل بدهانات وجبس بورد"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#191714]/90 via-[#191714]/65 to-[#191714]/45"
        />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-20 text-center">
          <p className="text-xs sm:text-sm font-medium text-[#E5C992] mb-4">
            تشطيب كامل · شقق وفلل على المفتاح
          </p>
          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.75rem)] font-bold leading-[1.2] text-[#FBFAF7] max-w-3xl mx-auto">
            شقة تتسلَّم جاهزة… من أول محارة لآخر تفصيلة
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#E9E4D8] max-w-2xl mx-auto">
            سباكة وكهرباء ومحارة وسيراميك وجبس بورد ونجارة ودهانات، بأسعار معلنة للمتر
            شاملة الخامات والتركيب لحد التسليم، وعرض سعر مكتوب بالبنود قبل ما نبدأ.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="px-6 py-3 rounded-md bg-[#FBFAF7] text-[#26241F] hover:bg-[#EAE5D9] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              اطلب مقايسة مجانية
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-md border border-[#FBFAF7]/40 text-[#FBFAF7] hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap"
            >
              تواصل واتساب
            </a>
          </div>
        </div>
      </section>

      {/* 4-column Trust & Scope Strip directly below hero */}
      <section aria-label="ملخص الخدمة" className="bg-white border-b border-[#26241F]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 lg:gap-0 lg:divide-x lg:divide-x-reverse lg:divide-[#26241F]/10">
            <div className="lg:px-6 first:lg:pr-0">
              <div className="font-display text-lg sm:text-xl font-bold text-[#26241F] tabular-nums">
                8 بنود متكاملة
              </div>
              <div className="text-xs sm:text-sm text-[#666157] mt-0.5">
                من التأسيس والمحارة حتى التسليم
              </div>
            </div>
            <div className="lg:px-6">
              <div className="font-display text-lg sm:text-xl font-bold text-[#26241F]">
                تغطية شاملة للمدن والمحافظات
              </div>
              <div className="text-xs sm:text-sm text-[#666157] mt-0.5">
                تنفيذ كامل للشقق والفلل والمشاريع
              </div>
            </div>
            <div className="lg:px-6 pt-4 border-t border-[#26241F]/10 lg:pt-0 lg:border-t-0">
              <div className="font-display text-lg sm:text-xl font-bold text-[#26241F]">
                معاينة مجانية
              </div>
              <div className="text-xs sm:text-sm text-[#666157] mt-0.5">
                وعرض سعر مكتوب بالبنود قبل البدء
              </div>
            </div>
            <div className="lg:px-6 last:lg:pl-0 pt-4 border-t border-[#26241F]/10 lg:pt-0 lg:border-t-0">
              <div className="font-display text-lg sm:text-xl font-bold text-[#26241F] tabular-nums">
                4 باقات معلنة
              </div>
              <div className="text-xs sm:text-sm text-[#666157] mt-0.5">
                تبدأ من 2,900 جنيه للمتر المسطح
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Before / After Slider */}
      <BeforeAfterSlider onExploreStages={scrollToStages} />

      {/* 01. Execution Stages */}
      <section id="stages" aria-labelledby="stages-heading" className="py-16 sm:py-20 bg-[#FBFAF7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#26241F]/10">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
                01
              </span>
              <div>
                <h2 id="stages-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
                  مراحل التنفيذ
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#666157]">
                  سبع مراحل بالترتيب الهندسي الصحيح، وكل مرحلة بتتسلم قبل اللي بعدها.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              تفاصيل كل البنود ←
            </button>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6 lg:gap-5">
            {EXECUTION_STAGES.map((stage) => (
              <li
                key={stage.num}
                className="pt-4 border-t-2 border-[#26241F]/15 hover:border-[#9E7B42] transition-colors"
              >
                <span className="block text-xs font-bold text-[#9E7B42] tabular-nums mb-2">
                  {stage.num}
                </span>
                <h3 className="font-display text-lg font-bold text-[#26241F] mb-2">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#666157]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Architectural Showcase Gallery */}
      <ShowcaseGallery onRequestQuote={() => onNavigate('quote')} />

      {/* 02. Packages & Live Cost Estimator */}
      <section aria-labelledby="packages-heading" className="py-16 sm:py-20 bg-[#FBFAF7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
                02
              </span>
              <div>
                <h2 id="packages-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
                  أسعار الباقات بالمتر وحاسبة التكلفة
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#666157] max-w-2xl">
                  أسعار تقديرية للمتر المسطح (مساحة الأرضية)، شاملة الخامات والتركيب لحد
                  التسليم، وبتتأكد بعد المعاينة.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('prices')}
              className="text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              مقارنة مواصفات الباقات بالتفصيل ←
            </button>
          </div>

          {/* Clean architectural pricing table */}
          <div className="bg-white border border-[#26241F]/12 rounded-xl overflow-hidden mb-10">
            <div className="px-6 py-3.5 bg-[#F4F1EA] border-b border-[#26241F]/10 flex items-center justify-between text-xs font-semibold text-[#666157]">
              <span>الباقة</span>
              <span>سعر تقديري للمتر</span>
            </div>
            <div className="divide-y divide-[#26241F]/10">
              {FINISHING_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FBFAF7] transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-bold text-[#26241F]">
                        {pkg.name}
                      </span>
                      {pkg.highlight && (
                        <span className="text-xs font-semibold text-[#9E7B42]">
                          · {pkg.highlight}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#666157] mt-0.5">{pkg.tagline}</p>
                  </div>
                  <div className="font-display text-lg font-bold text-[#26241F] tabular-nums whitespace-nowrap">
                    {formatEgp(pkg.ratePerSqm)} جنيه/م²{' '}
                    <span className="text-xs font-normal text-[#666157]">تقديري</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Instant Estimator */}
          <CostCalculator
            onRequestQuoteWithEstimate={onRequestQuoteWithEstimate}
            compact
          />
        </div>
      </section>

      {/* 03. How We Work (Split with balanced image stretch) */}
      <section aria-labelledby="how-heading" className="py-16 sm:py-20 bg-[#F4F1EA]/70 border-y border-[#26241F]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
              03
            </span>
            <div>
              <h2 id="how-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
                بنشتغل إزاي
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#666157]">
                أربع قواعد ثابتة في كل شقة وفيلا بنستلمها.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#26241F]/10 min-h-[300px]">
              <ResilientImage
                src={IMAGES.ceramic}
                alt="ممر داخل شقة بعد التشطيب بالسيراميك والدهان"
                className="w-full h-full object-cover"
              />
            </div>

            <ol className="lg:col-span-7 divide-y divide-[#26241F]/12 bg-white border border-[#26241F]/12 rounded-xl px-6 sm:px-8">
              {WORK_RULES.map((rule) => (
                <li key={rule.num} className="py-6 flex items-start gap-5">
                  <span className="font-display text-xl font-bold text-[#9E7B42] tabular-nums shrink-0 mt-0.5">
                    {rule.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#26241F]">
                      {rule.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#666157] leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 04. Where We Work (Interactive Region Tabs) */}
      <section aria-labelledby="where-heading" className="py-16 sm:py-20 bg-[#FBFAF7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
              04
            </span>
            <div>
              <h2 id="where-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
                بنشتغل فين
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#666157] max-w-2xl">
                نغطي المدن الرئيسية والمجتمعات العمرانية الجديدة، ونسافر للمشاريع الكبيرة في
                مختلف المحافظات. المعاينة والتسليم بيتنسقوا على حسب المكان.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="نطاق العمل الجغرافي"
            className="flex flex-wrap gap-2 mb-6"
          >
            {SERVICE_REGIONS.map((region) => {
              const active = region.id === selectedRegionId;
              return (
                <button
                  key={region.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedRegionId(region.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                      : 'bg-white text-[#26241F] border-[#26241F]/15 hover:bg-[#F4F1EA]'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#26241F]/12 rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#26241F]">
                {selectedRegion.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#26241F]">
                {selectedRegion.governorates.join(' · ')}
              </p>
              <p className="mt-3 text-sm text-[#666157] leading-relaxed">
                {selectedRegion.inspectionNote}
              </p>
            </div>
            <div className="md:col-span-5 md:border-r border-[#26241F]/10 md:pr-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#9E7B42]">نظام الإشراف والمعاينة</div>
                <div className="mt-1 text-sm font-semibold text-[#26241F]">
                  {selectedRegion.turnaround}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#26241F] hover:text-[#9E7B42] transition-colors cursor-pointer self-start"
              >
                <span>احجز معاينة في {selectedRegion.name}</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Featured Articles */}
      <section aria-labelledby="articles-heading" className="py-16 sm:py-20 bg-[#F4F1EA]/70 border-y border-[#26241F]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
                05
              </span>
              <div>
                <h2 id="articles-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
                  مقالات وأدلة عن التشطيب والأسعار
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#666157]">
                  أسعار السوق، خطوات التشطيب بالترتيب، وأخطاء بتكلف فلوس في الموقع.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              تصفح كل المقالات ←
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES_LIST.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#26241F]/12 rounded-xl p-6 flex flex-col justify-between hover:border-[#9E7B42] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#666157] mb-3">
                    <span>{article.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <time>{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#26241F] leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#666157] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="mt-5 pt-4 border-t border-[#26241F]/10 text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] flex items-center justify-between w-full cursor-pointer"
                >
                  <span>اقرأ الدليل</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. FAQ Accordion */}
      <section aria-labelledby="faq-heading" className="py-16 sm:py-20 bg-[#FBFAF7]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="flex items-baseline gap-4 mb-8">
            <span className="font-display text-2xl font-bold text-[#9E7B42] tabular-nums">
              06
            </span>
            <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]">
              أسئلة بتوصلنا كتير
            </h2>
          </div>

          <div className="bg-white border border-[#26241F]/12 rounded-xl divide-y divide-[#26241F]/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right font-display text-base sm:text-lg font-bold text-[#26241F] hover:bg-[#FBFAF7] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9E7B42] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-[#666157] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Band */}
      <section className="py-16 bg-[#26241F] text-[#FBFAF7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              عايز مقايسة مكتوبة بالبنود لشقتك؟
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#D3CCC0] max-w-xl">
              ابعت المساحة والمنطقة وحالة الشقة، وبنرتب معاك معاينة مجانية وعرض سعر مفصل
              قبل ما تبدأ أي شغل.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="px-6 py-3 rounded-md bg-[#FBFAF7] text-[#26241F] hover:bg-[#EAE5D9] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              طلب مقايسة
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-md border border-white/30 text-[#FBFAF7] hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap"
            >
              واتساب مباشر
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
