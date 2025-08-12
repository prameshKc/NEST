import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EventsBanner from './components/EventsBanner';
import AboutSection from './components/AboutSection';
import ProgramsSection from './components/ProgramsSection';
import UpcomingEvents from './components/UpcomingEvents';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <EventsBanner />
      <AboutSection />
      <ProgramsSection />
      <UpcomingEvents />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;