'use client';

import React, { useState, useEffect } from 'react';
import { useSession, signOut } from '@/lib/auth-client';

interface NavbarProps {
  onOpenAssistant: () => void;
}

export default function Navbar({ onOpenAssistant }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (!showDropdown) return;
    const handleClose = () => setShowDropdown(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [showDropdown]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      padding: '0 24px',
      ...(scrolled ? {
        background: 'rgba(6, 8, 22, 0.75)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
      } : {
        background: 'transparent',
        borderBottom: '1px solid transparent'
      })
    }}>
      <style>{`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .nav-logo-text {
            font-size: 18px !important;
          }
          .nav-badge {
            font-size: 10px !important;
            padding: 2px 6px !important;
          }
        }
      `}</style>

      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        padding: 0
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="nav-logo-text" style={{
            fontSize: '22px',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #FFFFFF 30%, #8B5CF6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            PassEduAI
          </span>
          <span className="nav-badge" style={{
            background: 'rgba(109, 94, 248, 0.15)',
            border: '1px solid rgba(109, 94, 248, 0.3)',
            color: '#A78BFA',
            fontSize: '11px',
            padding: '2px 8px',
            borderRadius: '6px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Support
          </span>
        </div>

        {/* Links - Desktop */}
        <div className="nav-links" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          fontSize: '14.5px',
          fontWeight: '500'
        }}>
          <a href="#features" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Features</a>
          <a href="#coverage" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Knowledge Coverage</a>
          <a href="#stats" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Statistics</a>
          <a href="#contact" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>Contact Support</a>
        </div>

        {/* CTA */}
        <div style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
          {session?.user ? (
            <>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  outline: 'none',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      border: '2px solid var(--primary-accent)',
                      boxShadow: '0 0 15px rgba(109, 94, 248, 0.4)',
                      objectFit: 'cover'
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: 'var(--primary-accent)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '600',
                      fontSize: '16px',
                      boxShadow: '0 0 15px rgba(109, 94, 248, 0.4)',
                    }}
                  >
                    {(session.user.name || session.user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
              </button>

              {showDropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: '52px',
                    right: 0,
                    width: '240px',
                    background: 'rgba(10, 12, 30, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '16px',
                    padding: '16px',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.5)',
                    zIndex: 200,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '12px' }}>
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name || 'User'}
                        style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                      />
                    ) : (
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-accent)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {(session.user.name || session.user.email || 'U').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#FFFFFF', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {session.user.name || 'User'}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {session.user.email}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <button
                      onClick={() => {
                        onOpenAssistant();
                        setShowDropdown(false);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        color: '#FFFFFF',
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                      AI Chat Assistant
                    </button>

                    <button
                      onClick={async () => {
                        await signOut();
                        setShowDropdown(false);
                        window.location.reload();
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        color: '#EF4444',
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                      </svg>
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <button className="btn-primary" style={{ padding: '10px 18px', borderRadius: '10px', fontSize: '13px' }} onClick={onOpenAssistant}>
              Open AI Assistant
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
