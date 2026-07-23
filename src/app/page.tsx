'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import WhyChoose from '@/components/sections/WhyChoose';
import Questions from '@/components/sections/Questions';
import Coverage from '@/components/sections/Coverage';
import Stats from '@/components/sections/Stats';
import Contact from '@/components/sections/Contact';
import AIAssistantModal from '@/components/AIAssistantModal';

export default function Home() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>

      {/* Background Lighting & Orbs */}
      <div className="bg-grid" />
      <div className="glowing-orb orb-purple" />
      <div className="glowing-orb orb-blue" />
      <div className="glowing-orb orb-pink" />

      {/* Transparent / Glassy Navigation */}
      <Navbar onOpenAssistant={() => setIsAssistantOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenAssistant={() => setIsAssistantOpen(true)} />

      {/* Why Use PassEduAI AI Support */}
      <WhyChoose />

      {/* What Can You Ask? */}
      <Questions />

      {/* Knowledge Coverage */}
      <Coverage />

      {/* Support Statistics */}
      <Stats />

      {/* Contact Section */}
      <Contact onOpenAssistant={() => setIsAssistantOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Live AI Assistant Modal Chatbot Overlay */}
      <AIAssistantModal isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
    </div>
  );
}
