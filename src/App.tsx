/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import type { ArticleItem } from './data/siteData';
import type { QuoteFormValues } from './utils/estimator';
import { AboutView } from './components/AboutView';
import { ArticlesView } from './components/ArticlesView';
import type { CalculatorTransferPayload } from './components/CostCalculator';
import { Footer } from './components/Footer';
import { Header, type PageId } from './components/Header';
import { HomeView } from './components/HomeView';
import { PricesView } from './components/PricesView';
import { QuoteView } from './components/QuoteView';
import { ServicesView } from './components/ServicesView';

const VALID_PAGES: PageId[] = ['home', 'prices', 'services', 'articles', 'about', 'quote'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<Partial<QuoteFormValues> | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
      if (next !== 'articles') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'articles') {
      setSelectedArticle(null);
    }
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (article: ArticleItem) => {
    setSelectedArticle(article);
    setActivePage('articles');
    window.history.pushState(null, '', '#articles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestQuoteWithEstimate = (payload: CalculatorTransferPayload) => {
    setQuotePrefill({
      area: String(payload.areaSqm),
      condition: payload.conditionLabel,
      packagePreference: payload.packageName,
      note: payload.note,
    });
    navigate('quote');
  };

  const handleQuoteForService = (serviceTitle: string) => {
    setQuotePrefill({
      note: `محتاج مقايسة لبند: ${serviceTitle}`,
    });
    navigate('quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF7] text-[#26241F]">
      <Header activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenArticle={handleOpenArticle}
            onRequestQuoteWithEstimate={handleRequestQuoteWithEstimate}
          />
        )}

        {activePage === 'prices' && (
          <PricesView
            onNavigate={navigate}
            onRequestQuoteWithEstimate={handleRequestQuoteWithEstimate}
          />
        )}

        {activePage === 'services' && (
          <ServicesView
            onNavigate={navigate}
            onQuoteForService={handleQuoteForService}
          />
        )}

        {activePage === 'articles' && (
          <ArticlesView
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
            onNavigate={navigate}
          />
        )}

        {activePage === 'about' && <AboutView onNavigate={navigate} />}

        {activePage === 'quote' && (
          <QuoteView initialPrefill={quotePrefill} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
