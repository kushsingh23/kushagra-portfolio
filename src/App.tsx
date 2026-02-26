import { useState, useEffect, useRef } from 'react';
import { DotNav } from './components/DotNav';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { Showreel } from './components/Showreel';
import { Contact } from './components/Contact';

const SECTIONS = ['hero', 'categories', 'showreel', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollTop;
      const windowHeight = window.innerHeight;
      
      const index = Math.round(scrollPosition / windowHeight);
      if (SECTIONS[index] && SECTIONS[index] !== activeSection) {
        setActiveSection(SECTIONS[index]);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element && containerRef.current) {
      // Smooth scroll to the element
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-grain bg-charcoal-900 min-h-screen text-gray-200 font-sans">
      <DotNav 
        sections={SECTIONS} 
        activeSection={activeSection} 
        onNavigate={scrollToSection} 
      />
      
      <main 
        ref={containerRef}
        className="scroll-snap-container"
      >
        <Hero onScrollDown={() => scrollToSection('categories')} />
        <Categories />
        <Showreel />
        <Contact />
      </main>
    </div>
  );
}

