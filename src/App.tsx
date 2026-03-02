import { useState } from 'react';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Intro from './components/Intro';
import AboutMe from './components/AboutMe';
import MyProjects from './components/MyProjects';
import MySkills from './components/MySkills';
import MyStrengths from './components/MyStrengths';
import Contact from './components/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full min-h-screen bg-[#0F172A] text-[#F8FAFC] overflow-x-hidden font-sans">
      
      {isLoading && (
        <Preloader onComplete={() => setIsLoading(false)} />
      )}

      {!isLoading && (
        <main>
          <Hero />

          <Intro />

          <AboutMe />

          <MyProjects />

          <MySkills />

          <MyStrengths />

          <Contact />

        </main>
      )}

    </div>
  );
}

export default App;