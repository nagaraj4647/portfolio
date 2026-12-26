import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Hero from './components/Hero';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

// Home ships in the main chunk; every other route is fetched on demand so the
// first paint on mobile data stays small.
const About = lazy(() => import('./components/About'));
const TechStack = lazy(() => import('./components/TechStack'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Admin = lazy(() => import('./components/Admin'));

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Tech Stack', href: '/techstack' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

function App() {
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin';
  const activeSection = location.pathname === '/' ? 'home' : location.pathname.slice(1);

  // Cursor glow effect (desktop only)
  useEffect(() => {
    const glow = document.querySelector('.cursor-glow');
    if (!glow || window.innerWidth <= 768) return undefined;

    const handleMouseMove = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <ParticleBackground />

      <div className="aurora-bg" />
      <div className="grid-pattern" />

      <div className="cursor-glow" />

      {!isAdminPage && <Navbar activeSection={activeSection} />}
      {!isAdminPage && <MobileBottomNav activeSection={activeSection} navLinks={navLinks} />}

      <main style={{ minHeight: '100vh', overflowX: 'hidden' }}>
        <Suspense fallback={<div className="route-fallback" />}>
          <Routes location={location}>
            <Route path="/" element={<PageTransition><Hero /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/techstack" element={<PageTransition><TechStack /></PageTransition>} />
            <Route path="/skills" element={<PageTransition><Skills /></PageTransition>} />
            <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;
