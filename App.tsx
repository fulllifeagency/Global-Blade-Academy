import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsIntro from './components/StatsIntro';
import CourseSection from './components/CourseSection';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased bg-white text-slate-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <StatsIntro />
        <CourseSection />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;