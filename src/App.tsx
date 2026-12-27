import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { ResultsPage } from './pages/ResultsPage';
import { NoticesPage } from './pages/NoticesPage';
import { ContactPage } from './pages/ContactPage';
import { PAGE_IDS, PAGE_TITLES, type PageId } from './types';

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return (PAGE_IDS as string[]).includes(hash) ? (hash as PageId) : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [defaultAdmissionClass, setDefaultAdmissionClass] = useState<string>('Class 1');

  const navigateTo = useCallback((page: PageId, defaultClass?: string) => {
    if (defaultClass) {
      setDefaultAdmissionClass(defaultClass);
    }
    setCurrentPage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncPageFromUrl = () => {
      setCurrentPage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncPageFromUrl);
    window.addEventListener('popstate', syncPageFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncPageFromUrl);
      window.removeEventListener('popstate', syncPageFromUrl);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage key="home" onNavigate={navigateTo} />}
        {currentPage === 'about' && <AboutPage key="about" onNavigate={navigateTo} />}
        {currentPage === 'academics' && <AcademicsPage key="academics" onNavigate={navigateTo} />}
        {currentPage === 'facilities' && (
          <FacilitiesPage key="facilities" onNavigate={navigateTo} />
        )}
        {currentPage === 'results' && <ResultsPage key="results" onNavigate={navigateTo} />}
        {currentPage === 'notices' && <NoticesPage key="notices" onNavigate={navigateTo} />}
        {currentPage === 'contact' && (
          <ContactPage
            key="contact"
            defaultClass={defaultAdmissionClass}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <WhatsAppFloat />
    </div>
  );
}
