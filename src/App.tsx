import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CapabilityStatementModal } from './components/CapabilityStatementModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import type { PageId } from './types/portfolio';

interface RouteState {
  page: PageId;
  caseStudySlug: string | null;
  insightSlug: string | null;
}

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'projects',
  'experience',
  'insights',
  'contact',
];

function parseHashRoute(): RouteState {
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash) {
    return { page: 'home', caseStudySlug: null, insightSlug: null };
  }

  const parts = rawHash.split('/').filter(Boolean);
  const head = parts[0] as PageId;

  if (head === 'projects' && parts[1]) {
    return { page: 'projects', caseStudySlug: parts[1], insightSlug: null };
  }

  if (head === 'insights' && parts[1]) {
    return { page: 'insights', caseStudySlug: null, insightSlug: parts[1] };
  }

  if (VALID_PAGES.includes(head)) {
    return { page: head, caseStudySlug: null, insightSlug: null };
  }

  return { page: 'home', caseStudySlug: null, insightSlug: null };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [capabilityOpen, setCapabilityOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (page: PageId) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page, caseStudySlug: null, insightSlug: null });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCaseStudy = (slug: string) => {
    const nextHash = `#/projects/${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page: 'projects', caseStudySlug: slug, insightSlug: null });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openInsight = (slug: string | null) => {
    const nextHash = slug ? `#/insights/${slug}` : '#/insights';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page: 'insights', caseStudySlug: null, insightSlug: slug });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#121619]">
      <Navbar currentPage={route.page} onNavigate={navigate} />

      <main
        key={`${route.page}-${route.caseStudySlug ?? route.insightSlug ?? 'index'}`}
        className="no-print portfolio-route flex-1"
      >
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectCaseStudy={openCaseStudy}
            onEnquireService={handleEnquireService}
            onOpenCapabilityStatement={() => setCapabilityOpen(true)}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onOpenCapabilityStatement={() => setCapabilityOpen(true)}
          />
        )}

        {route.page === 'services' && (
          <ServicesPage onEnquireService={handleEnquireService} />
        )}

        {route.page === 'projects' && !route.caseStudySlug && (
          <ProjectsPage onSelectCaseStudy={openCaseStudy} />
        )}

        {route.page === 'projects' && route.caseStudySlug && (
          <CaseStudyPage
            slug={route.caseStudySlug}
            onBackToProjects={() => navigate('projects')}
            onSelectCaseStudy={openCaseStudy}
            onEnquireProject={handleEnquireService}
          />
        )}

        {route.page === 'experience' && <ExperiencePage />}

        {route.page === 'insights' && (
          <InsightsPage
            selectedArticleSlug={route.insightSlug}
            onSelectArticle={openInsight}
            onSelectCaseStudy={openCaseStudy}
          />
        )}

        {route.page === 'contact' && (
          <ContactPage
            initialService={preselectedService}
            onOpenCapabilityStatement={() => setCapabilityOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCapabilityStatement={() => setCapabilityOpen(true)}
      />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="no-print fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DE4D1E] text-white shadow-sm transition-colors hover:bg-[#C23E13] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <CapabilityStatementModal
        isOpen={capabilityOpen}
        onClose={() => setCapabilityOpen(false)}
      />
    </div>
  );
}
