import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contacts from './components/Contacts';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-neutral-50 text-neutral-900 min-h-screen">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contacts />
      </main>
    </div>
  );
}

export default App;