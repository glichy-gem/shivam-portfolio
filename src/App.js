import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import SkillsProjects from './components/sections/SkillsProjects';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import TerminalLoader from './components/ui/TerminalLoader';
import ChatBot from './components/ui/ChatBot';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <TerminalLoader onComplete={() => setIsLoading(false)} />;
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-secondary-900 transition-colors duration-300">
        <Navbar />
        
        {/* Placeholder sections for navigation testing */}
        <main>
          <section id="home" className="min-h-screen pt-16">
            <Hero />
          </section>
          
          <section id="about" className="min-h-screen pt-16">
            <About />
          </section>
          
          <section id="experience" className="min-h-screen pt-16">
            <Experience />
          </section>
          
          <section id="skills-projects" className="min-h-screen pt-16">
            <SkillsProjects />
          </section>
          
          <section id="contact" className="min-h-screen pt-16">
            <Contact />
          </section>
        </main>
        
        <Footer />
        <ChatBot />
      </div>
    </ThemeProvider>
  );
}

export default App;
