'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
      padding: '60px 0 40px',
      position: 'relative',
      zIndex: 10,
      background: '#04050d'
    }}>
      <style>{`
        .footer-grid {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 40px;
        }
        @media (max-width: 768px) {
          .footer-grid {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 32px !important;
          }
          .footer-links-group {
            flex-direction: column !important;
            gap: 32px !important;
          }
        }
      `}</style>

      <div className="container footer-grid">
        {/* Logo & Desc */}
        <div style={{ maxWidth: '320px' }}>
          <span style={{
            fontSize: '22px',
            fontWeight: '800',
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            display: 'block',
            marginBottom: '12px'
          }}>
            PassEduAI
          </span>
          <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', lineHeight: '1.6', margin: 0 }}>
            AI-powered learning and assessment platform. Revolutionizing JAMB and Post-UTME preparation through high-fidelity simulations.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links-group" style={{ display: 'flex', gap: '80px' }}>
          <div>
            <h5 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '700', marginBottom: '18px', margin: 0 }}>Resources</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', marginTop: '12px' }}>
              <a href="#features" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Help Center</a>
              <a href="#coverage" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Documentation</a>
            </div>
          </div>

          <div>
            <h5 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '700', marginBottom: '18px', margin: 0 }}>Legal</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', marginTop: '12px' }}>
              <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms & Conditions</a>
              <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Refund Policy</a>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h5 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '700', marginBottom: '18px', margin: 0 }}>Get in Touch</h5>
          <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', marginBottom: '10px', marginTop: '12px' }}>
            For general inquiries or partnerships:
          </p>
          <a href="mailto:support@passeduai.com" style={{
            fontFamily: "'Geist Mono', monospace",
            color: 'var(--primary-accent)',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '14px'
          }}>
            support@passeduai.com
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="container" style={{
        marginTop: '60px',
        paddingTop: '24px',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '13px'
      }}>
        &copy; {new Date().getFullYear()} PassEduAI Support. All rights reserved.
      </div>
    </footer>
  );
}
