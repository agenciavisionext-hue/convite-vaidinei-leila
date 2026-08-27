import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoupleMessage } from './components/CoupleMessage';
import { Countdown } from './components/Countdown';
import { VideoTour } from './components/VideoTour';
import { Gallery } from './components/Gallery';
import { VenueLocation } from './components/VenueLocation';
import { RSVPForm } from './components/RSVPForm';
import { Footer } from './components/Footer';
import { FloatingRSVP } from './components/FloatingRSVP';
import './styles/index.css';

export const App: React.FC = () => {
  return (
    <div className="wedding-app-wrapper">
      <Navbar />
      <main id="main-content">
        <Hero />
        <CoupleMessage />
        <Countdown />
        <VideoTour />
        <Gallery />
        <VenueLocation />
        <RSVPForm />
      </main>
      <Footer />
      <FloatingRSVP />
    </div>
  );
};

export default App;
