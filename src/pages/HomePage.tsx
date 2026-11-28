import React from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSearch } from '../components/HeroSearch';
import { DiscoveryCarousels } from '../components/DiscoveryCarousels';
import { UpdatesSection } from '../components/UpdatesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { JoinNetworkSection } from '../components/JoinNetworkSection';
import { Footer } from '../components/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSearch />
        <DiscoveryCarousels />
        <UpdatesSection />
        <TestimonialsSection />
        <JoinNetworkSection />
      </main>
      <Footer />
    </div>
  );
};
