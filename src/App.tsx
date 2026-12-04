import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {PageRoute} from './data/rayPoolsData';
import {AboutContactPage} from './pages/AboutContactPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {WorkPage} from './pages/WorkPage';

const PAGE_META: Record<PageRoute, {title: string; description: string}> = {
  home: {
    title: 'Ray Pools | Pool Service San Antonio, TX (@rayspoolservice)',
    description:
      'Professional swimming pool service in San Antonio, Texas. Discover the Ray Pools approach to keeping swimming pools clear, clean, and inviting.',
  },
  services: {
    title: 'Pool Services San Antonio | Ray Pools (@rayspoolservice)',
    description:
      'Swimming pool cleaning, routine pool maintenance, water clarity care, and equipment pad upkeep in San Antonio, Texas by Ray Pools.',
  },
  work: {
    title: 'Our Work & Pool Environments | Ray Pools San Antonio',
    description:
      'Explore swimming pool visual standards, water clarity, and official Ray Pools (@rayspoolservice) Instagram and Threads presence in San Antonio, TX.',
  },
  about: {
    title: 'About & Contact Ray Pools | San Antonio Pool Service',
    description:
      'Connect with Ray Pools (@rayspoolservice) in San Antonio, Texas via Instagram, Threads, or submit a swimming pool service enquiry.',
  },
};

function parseRouteFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '');
  const path = window.location.pathname;
  const target = hash || path;
  if (target.startsWith('/services')) return 'services';
  if (target.startsWith('/work')) return 'work';
  if (target.startsWith('/about') || target.startsWith('/contact')) return 'about';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromLocation());
  const [transitioning, setTransitioning] = useState(false);

  const navigate = useCallback((page: PageRoute, sectionHash?: string) => {
    const hashMap: Record<PageRoute, string> = {
      home: '#/',
      services: '#/services',
      work: '#/work',
      about: '#/about',
    };
    const nextHash = sectionHash ? `${hashMap[page]}#${sectionHash}` : hashMap[page];

    if (page !== currentPage) {
      setTransitioning(true);
      window.setTimeout(() => {
        window.history.pushState(null, '', nextHash);
        setCurrentPage(page);
        setTransitioning(false);

        if (sectionHash) {
          window.setTimeout(() => {
            document.getElementById(sectionHash)?.scrollIntoView({behavior: 'smooth'});
          }, 90);
        } else {
          window.scrollTo({top: 0, behavior: 'auto'});
        }
      }, 140);
    } else if (sectionHash) {
      window.history.replaceState(null, '', nextHash);
      document.getElementById(sectionHash)?.scrollIntoView({behavior: 'smooth'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, [currentPage]);

  useEffect(() => {
    const onPopOrHash = () => {
      setCurrentPage(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopOrHash);
    window.addEventListener('hashchange', onPopOrHash);
    return () => {
      window.removeEventListener('popstate', onPopOrHash);
      window.removeEventListener('hashchange', onPopOrHash);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5] text-[#263A49]">
      <Navbar currentPage={currentPage} onNavigate={navigate} hasLightHero />

      <main
        className={`flex-1 transition-opacity duration-200 ${
          transitioning ? 'opacity-40' : 'opacity-100'
        }`}
      >
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}
        {currentPage === 'work' && <WorkPage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
