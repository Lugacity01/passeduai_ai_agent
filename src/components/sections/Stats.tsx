'use client';

import React from 'react';

const STATS_ITEMS = [
  { label: "Knowledge Articles", val: "128+" },
  { label: "Topics Covered", val: "10+" },
  { label: "Average Response Time", val: "0.8s" },
  { label: "Availability", val: "24/7" }
];

export default function Stats() {
  return (
    <section id="stats" className="scroll-reveal" style={{ padding: '80px 0', position: 'relative', zIndex: 10, background: 'rgba(15, 23, 42, 0.2)' }}>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          max-width: 1000px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 className="glow-text-primary" style={{ fontSize: '38px', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            System Performance
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
            Real-time benchmarks of our vector index matching and server operations.
          </p>
        </div>

        <div className="stats-grid">
          {STATS_ITEMS.map((stat, idx) => (
            <div key={idx} className="glass-panel glass-panel-hover float-delayed" style={{
              padding: '30px 24px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                fontSize: '44px',
                fontWeight: '800',
                color: '#FFFFFF',
                background: 'linear-gradient(135deg, #FFFFFF, var(--primary-accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px'
              }}>
                {stat.val}
              </div>
              <div style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                fontWeight: '600',
                letterSpacing: '0.02em'
              }}>
                {stat.label}
              </div>

              {/* Glow dot in corner */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--primary-accent)',
                boxShadow: '0 0 8px var(--primary-accent)'
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
