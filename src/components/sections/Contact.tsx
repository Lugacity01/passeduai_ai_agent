'use client';

import React from 'react';

interface ContactProps {
  onOpenAssistant: () => void;
}

export default function Contact({ onOpenAssistant }: ContactProps) {
  return (
    <section id="contact" className="scroll-reveal" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <style>{`
        .contact-panel {
          padding: 60px 40px;
          text-align: center;
          background: linear-gradient(180deg, rgba(109, 94, 248, 0.05) 0%, rgba(6, 8, 22, 0) 100%);
          border: 1px solid rgba(109, 94, 248, 0.15);
          boxShadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 60px rgba(109, 94, 248, 0.1);
        }
        @media (max-width: 640px) {
          .contact-panel {
            padding: 40px 24px !important;
          }
          .contact-panel h2 {
            font-size: 28px !important;
          }
          .contact-panel p {
            font-size: 14.5px !important;
            margin-bottom: 24px !important;
          }
          .contact-email {
            font-size: 16px !important;
            padding: 8px 18px !important;
          }
          .contact-buttons {
            flex-direction: column !important;
            width: 100% !important;
          }
          .contact-buttons button, .contact-buttons a {
            width: 100% !important;
          }
        }
      `}</style>

      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="glass-panel contact-panel">
          <h2 className="glow-text-primary" style={{ fontSize: '42px', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '16px', margin: 0 }}>
            Still need help?
          </h2>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '16px',
            maxWidth: '520px',
            margin: '0 auto 36px',
            lineHeight: '1.6'
          }}>
            If your question requires additional human assistance or manual credentials validation, our support team is ready to step in.
          </p>

          <div style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '18px',
            width: '100%'
          }}>
            <span className="contact-email" style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: '20px',
              fontWeight: '600',
              color: '#A78BFA',
              letterSpacing: '0.02em',
              background: 'rgba(255,255,255,0.02)',
              padding: '10px 24px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}>
              support@passeduai.com
            </span>

            <div className="contact-buttons" style={{ display: 'flex', gap: '16px', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={onOpenAssistant} style={{ padding: '16px 36px', fontSize: '16px' }}>
                Open AI Assistant
              </button>
              <a href="mailto:support@passeduai.com" className="btn-secondary" style={{ padding: '16px 36px', fontSize: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
