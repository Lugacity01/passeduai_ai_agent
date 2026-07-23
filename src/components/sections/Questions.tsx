'use client';

import React from 'react';

const QUESTIONS = [
  "How do AI Credits work?",
  "I forgot my CBT ID.",
  "Can I upgrade my subscription?",
  "How do I prepare for UNILAG?",
  "Can I get a refund?",
  "Why isn't AI Tutor responding?",
  "How is my admission competitiveness calculated?",
  "How do I change my target university?",
  "My payment failed."
];

export default function Questions() {
  return (
    <section className="scroll-reveal" style={{ padding: '80px 0', position: 'relative', zIndex: 10, background: 'rgba(15, 23, 42, 0.2)' }}>
      <style>{`
        .questions-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1080px;
          margin: 0 auto;
        }
        @media (max-width: 991px) {
          .questions-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .questions-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 className="glow-text-primary" style={{ fontSize: '38px', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            What Can You Ask?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
            Our support model is pre-trained to answer any questions regarding learning dashboards and exam engines.
          </p>
        </div>

        {/* Staggered conversation snippets */}
        <div className="questions-grid">
          {QUESTIONS.map((q, idx) => (
            <div key={idx} className="glass-panel" style={{
              padding: '20px 24px',
              borderRadius: '18px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              transition: 'all 0.3s ease'
            }}>
              <span style={{
                color: 'var(--primary-accent)',
                fontWeight: 'bold',
                fontSize: '16px',
                lineHeight: '1.2'
              }}>&gt;</span>
              <span style={{ fontSize: '14px', color: '#E2E8F0', fontWeight: '500' }}>{q}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
