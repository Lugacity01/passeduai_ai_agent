'use client';

import React from 'react';
import Console from '../Console';

interface HeroProps {
  onOpenAssistant: () => void;
}

export default function Hero({ onOpenAssistant }: HeroProps) {
  return (
    <section style={{
      paddingTop: '140px',
      paddingBottom: '80px',
      position: 'relative',
      zIndex: 10
    }}>
      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            text-align: center !important;
          }
          .hero-left {
            display: flex;
            flex-direction: column;
            align-items: center !important;
          }
          .hero-left h1 {
            font-size: 44px !important;
          }
          .hero-left h2 {
            font-size: 22px !important;
          }
          .hero-left p {
            font-size: 15px !important;
            max-width: 100% !important;
          }
          .hero-buttons {
            justify-content: center !important;
          }
        }
      `}</style>

      <div className="container hero-grid">
        {/* Hero Left */}
        <div className="hero-left" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center' }}>
            <span className="glass-panel" style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '13px',
              fontWeight: '600',
              color: '#A78BFA',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid rgba(139, 92, 246, 0.25)',
              background: 'rgba(139, 92, 246, 0.05)'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--secondary-accent)', display: 'inline-block' }}></span>
              New: Version 2.0 Agent Online
            </span>
          </div>

          <h1 className="glow-text-primary" style={{
            fontSize: '62px',
            lineHeight: '1.1',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(to right, #FFFFFF, #E2E8F0 50%, #8B5CF6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0
          }}>
            PassEduAI AI Support
          </h1>

          <h2 style={{
            fontSize: '28px',
            fontWeight: '600',
            color: '#F1F5F9',
            marginTop: '-10px',
            letterSpacing: '-0.01em',
            margin: 0
          }}>
            Get instant answers, anytime.
          </h2>

          <p style={{
            fontSize: '16px',
            lineHeight: '1.7',
            color: 'var(--text-muted)',
            maxWidth: '540px',
            margin: 0
          }}>
            Our AI-powered support assistant helps you find accurate answers to your questions about PassEduAI. Whether you need help with your account, subscriptions, AI Credits, JAMB preparation, Post-UTME, payments, or technical issues, we're here to help 24 hours a day.
            <br /><br />
            Every response is generated using PassEduAI's official documentation, ensuring you receive reliable and up-to-date information whenever you need it.
          </p>

          <div className="hero-buttons" style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
            <button className="btn-primary" onClick={onOpenAssistant}>
              Open AI Assistant
            </button>
            <a href="#coverage" className="btn-secondary">
              Documentation
            </a>
          </div>
        </div>

        {/* Hero Right: Floating Support Console */}
        <div className="float-element" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Console />
        </div>
      </div>
    </section>
  );
}
