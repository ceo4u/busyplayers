import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSearch } from '../components/HeroSearch';
import { DiscoveryCarousels } from '../components/DiscoveryCarousels';
import { UpdatesSection } from '../components/UpdatesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { JoinNetworkSection } from '../components/JoinNetworkSection';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/motion/Reveal';

export const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'athletes' | 'teams' | 'coaches'>('athletes');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        <HeroSearch onTabChange={setActiveTab} />
        <Reveal>
          <DiscoveryCarousels activeTab={activeTab} />
        </Reveal>
        <Reveal>
          <UpdatesSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <JoinNetworkSection />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
};
