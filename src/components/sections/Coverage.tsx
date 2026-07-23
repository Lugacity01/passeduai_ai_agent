'use client';

import React from 'react';

const COVERAGE_ITEMS = [
  { title: "Account & Login", desc: "Access retrieval & settings" },
  { title: "AI Credits", desc: "Token updates & quotas" },
  { title: "Subscription & Billing", desc: "Premium upgrades & cycles" },
  { title: "Payments & Refunds", desc: "Failed logs & receipts" },
  { title: "JAMB Preparation", desc: "Mock schedules & syllabi" },
  { title: "Post-UTME Preparation", desc: "School formats & scoring" },
  { title: "Admission Competitiveness", desc: "Score calculation models" },
  { title: "School Dashboard", desc: "Settings & panel options" },
  { title: "Technical Support", desc: "System errors & fixes" },
  { title: "Policies & Privacy", desc: "Terms & security guides" }
];

export default function Coverage() {
  return (
    <section id="coverage" className="scroll-reveal" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <style>{`
        .coverage-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          max-width: 1100px;
          margin: 0 auto;
        }
        @media (max-width: 1024px) {
          .coverage-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .coverage-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .coverage-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 className="glow-text-secondary" style={{ fontSize: '38px', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Knowledge Coverage
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
            Comprehensive documentation database covering the entire student and dashboard lifecycle.
          </p>
        </div>

        <div className="coverage-grid">
          {COVERAGE_ITEMS.map((item, idx) => (
            <div key={idx} className="glass-panel glass-panel-hover" style={{
              padding: '24px 20px',
              borderRadius: '20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--success)',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                ✓
              </div>
              <div>
                <h4 style={{ fontSize: '14.5px', fontWeight: '700', color: '#F1F5F9', marginBottom: '4px' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
