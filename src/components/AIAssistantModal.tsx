'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Search, Check, Sparkles, Clock, Percent, ThumbsUp, ThumbsDown, LogIn, Edit2 } from 'lucide-react';
import { useSession, signIn } from '@/lib/auth-client';

interface Message {
  id?: string; // Message ID from DB (for feedback)
  sender: 'user' | 'ai';
  text: string;
  isStreaming?: boolean;
  searching?: boolean;
  thinking?: boolean;
  sources?: string[];
  confidence?: string;
  latency?: string;
  feedbackSubmitted?: 'positive' | 'negative';
}

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAssistantModal({ isOpen, onClose }: AIAssistantModalProps) {
  const { data: session } = useSession();
  const [visitorId, setVisitorId] = useState<string>('');
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editInputValue, setEditInputValue] = useState<string>('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Generate or load visitorId from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      let vid = localStorage.getItem('passeduai_visitor_id');
      if (!vid) {
        vid = crypto.randomUUID();
        localStorage.setItem('passeduai_visitor_id', vid);
      }
      setVisitorId(vid);
    }
  }, []);

  const fetchConversations = async () => {
    if (!visitorId) return [];
    try {
      const url = `/api/conversations?visitorId=${visitorId}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
        return data;
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
    }
    return [];
  };

  const loadConversationMessages = async (id: string) => {
    try {
      setIsLoading(true);
      setConversationId(id);
      const res = await fetch(`/api/conversations?id=${id}&visitorId=${visitorId}`);
      if (res.ok) {
        const detail = await res.json();
        if (detail.messages) {
          setMessages(detail.messages.map((m: any) => ({
            id: m.id,
            sender: m.sender === 'USER' ? 'user' : 'ai',
            text: m.text,
            sources: m.sources,
            confidence: m.confidence,
            latency: m.latency
          })));
        }
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Load latest conversation history when modal opens or session state changes
  useEffect(() => {
    if (!isOpen || !visitorId) return;

    const init = async () => {
      setIsLoading(true);
      const loaded = await fetchConversations();
      if (loaded && loaded.length > 0) {
        const latest = loaded[0];
        await loadConversationMessages(latest.id);
      } else {
        resetToWelcome();
      }
      setIsLoading(false);
    };

    init();
  }, [isOpen, visitorId, session]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const resetToWelcome = () => {
    setConversationId(null);
    setMessages([
      {
        sender: 'ai',
        text: "Hello! I am PassEduAI's official AI Support assistant. Ask me anything about accounts, AI Credits, billing, refunds, or JAMB/Post-UTME prep!"
      }
    ]);
  };

  const handleFeedback = async (messageId: string, index: number, isPositive: boolean) => {
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, isPositive })
      });

      if (res.ok) {
        setMessages(prev => {
          const copy = [...prev];
          copy[index] = {
            ...copy[index],
            feedbackSubmitted: isPositive ? 'positive' : 'negative'
          };
          return copy;
        });
      }
    } catch (err) {
      console.error('Failed to submit message feedback:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    setIsLoading(true);

    // Save previous welcome layout state check
    const wasInitial = messages.length === 1 && !conversationId;

    // Add user message locally
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);

    // Add placeholder AI loading message locally
    setMessages(prev => [...prev, {
      sender: 'ai',
      text: '',
      searching: true,
      sources: []
    }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: userText,
          conversationId: conversationId || undefined,
          visitorId: visitorId || undefined
        })
      });

      // Guest limit hit (API returns 403)
      if (res.status === 403) {
        // Rollback placeholder messages
        setMessages(prev => prev.slice(0, -2));
        setShowAuthPrompt(true);
        setIsLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error('Failed to fetch AI streaming response.');
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assistantText = '';
      let activeConvId = conversationId;

      if (reader) {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() || ''; // Hold trailing incomplete line

          for (const line of lines) {
            if (!line.trim()) continue;
            try {
              const data = JSON.parse(line);

              if (data.event === 'conversationId') {
                activeConvId = data.conversationId;
                setConversationId(data.conversationId);
              } else if (data.event === 'searching') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = true;
                  return copy;
                });
              } else if (data.event === 'sources') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.sources = data.sources;
                  return copy;
                });
              } else if (data.event === 'thinking') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = false;
                  last.thinking = true;
                  return copy;
                });
              } else if (data.event === 'token') {
                assistantText += data.token;
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.thinking = false;
                  last.isStreaming = true;
                  last.text = assistantText;
                  return copy;
                });
              } else if (data.event === 'done') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.isStreaming = false;
                  last.id = data.messageId; // Attach DB message ID for feedback
                  last.confidence = data.confidence;
                  last.latency = data.latency;
                  return copy;
                });
                fetchConversations();
              } else if (data.event === 'error') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = false;
                  last.thinking = false;
                  last.isStreaming = false;
                  last.text = data.message;
                  return copy;
                });
              }
            } catch (err) {
              console.error('Error parsing NDJSON event stream:', err);
            }
          }
        }
      }

    } catch (err) {
      console.error('Streaming request failed:', err);
      // Remove loading placeholders and print error response
      setMessages(prev => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        last.searching = false;
        last.thinking = false;
        last.isStreaming = false;
        last.text = 'Sorry, we encountered a connection issue. Please check your settings or try again.';
        return copy;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditSubmit = async (msgId: string, newText: string, index: number) => {
    setIsLoading(true);

    // Truncate React state messages up to this index
    const updatedMessages = messages.slice(0, index + 1);
    updatedMessages[index].text = newText;

    // Append loading placeholder
    setMessages([...updatedMessages, {
      sender: 'ai',
      text: '',
      searching: true,
      sources: []
    }]);

    setEditingMessageId(null);
    setEditInputValue('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: newText,
          conversationId: conversationId || undefined,
          visitorId: visitorId || undefined,
          editMessageId: msgId
        })
      });

      if (res.status === 403) {
        // Rollback placeholder messages
        setMessages(prev => prev.slice(0, -2));
        setShowAuthPrompt(true);
        setIsLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error('Failed to fetch AI streaming response.');
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assistantText = '';

      if (reader) {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.trim()) continue;
            try {
              const data = JSON.parse(line);

              if (data.event === 'searching') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = true;
                  return copy;
                });
              } else if (data.event === 'sources') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.sources = data.sources;
                  return copy;
                });
              } else if (data.event === 'thinking') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = false;
                  last.thinking = true;
                  return copy;
                });
              } else if (data.event === 'token') {
                assistantText += data.token;
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.thinking = false;
                  last.isStreaming = true;
                  last.text = assistantText;
                  return copy;
                });
              } else if (data.event === 'done') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.isStreaming = false;
                  last.id = data.messageId;
                  last.confidence = data.confidence;
                  last.latency = data.latency;
                  return copy;
                });
                fetchConversations();
              } else if (data.event === 'error') {
                setMessages(prev => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  last.searching = false;
                  last.thinking = false;
                  last.isStreaming = false;
                  last.text = data.message;
                  return copy;
                });
              }
            } catch (err) {
              console.error('Error parsing stream:', err);
            }
          }
        }
      }
    } catch (err) {
      console.error('Streaming request failed:', err);
      setMessages(prev => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        last.searching = false;
        last.thinking = false;
        last.isStreaming = false;
        last.text = 'Sorry, we encountered a connection issue. Please check your settings or try again.';
        return copy;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signIn.social({
        provider: 'google',
        callbackURL: window.location.href // Redirect back to this landing page
      });
    } catch (err) {
      console.error('Failed to trigger Google Social login:', err);
    }
  };

  if (!isOpen) return null;

  // Initial state check: no active conversation list logs loaded
  const isInitialState = messages.length === 1 && !conversationId;
  const welcomeText = messages[0]?.text || '';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <style>{`
        @keyframes backdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalScaleIn {
          from { opacity: 0; transform: scale(0.97) translateY(15px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes orbMorph1 {
          0% { border-radius: 45% 55% 70% 30% / 45% 45% 55% 55%; transform: rotate(0deg) scale(1); }
          50% { border-radius: 65% 35% 55% 45% / 55% 45% 65% 35%; transform: rotate(180deg) scale(1.05); }
          100% { border-radius: 45% 55% 70% 30% / 45% 45% 55% 55%; transform: rotate(360deg) scale(1); }
        }
        @keyframes orbMorph2 {
          0% { border-radius: 65% 35% 55% 45% / 55% 45% 65% 35%; transform: rotate(0deg) scale(1.05); }
          50% { border-radius: 45% 55% 70% 30% / 45% 45% 55% 55%; transform: rotate(-180deg) scale(0.95); }
          100% { border-radius: 65% 35% 55% 45% / 55% 45% 65% 35%; transform: rotate(-360deg) scale(1.05); }
        }
        @keyframes orbPulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.15); opacity: 0.55; }
        }
        @keyframes siriWavePulse {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        @media (max-width: 640px) {
          .modal-container {
            max-width: 100% !important;
            height: 100% !important;
            border-radius: 0px !important;
            border: none !important;
          }
          .siri-prompt-title {
            font-size: 24px !important;
          }
          .siri-prompt-subtitle {
            font-size: 13px !important;
          }
          .siri-prompt-text {
            font-size: 12.5px !important;
            padding: 0 16px !important;
          }
          .siri-input-wrapper {
            padding: 16px 16px 24px 16px !important;
          }
        }
      `}</style>
      
      {/* Backdrop blur */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(6, 8, 22, 0.82)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          cursor: 'pointer',
          animation: 'backdropFadeIn 0.3s ease-out forwards',
          zIndex: 1
        }}
      />

      {/* Siri Inspired Modal Container */}
      <div
        className="modal-container"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          height: '620px',
          borderRadius: '36px',
          backgroundColor: '#060816',
          border: '1px solid rgba(109, 94, 248, 0.15)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 50px rgba(109, 94, 248, 0.15)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10,
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          animation: 'modalScaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}
      >
        
        {/* Top Header Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 24px',
          zIndex: 20,
          backgroundColor: isInitialState ? 'transparent' : 'rgba(6, 8, 22, 0.85)',
          borderBottom: isInitialState ? '1px solid transparent' : '1px solid rgba(255, 255, 255, 0.06)',
          backdropFilter: isInitialState ? 'none' : 'blur(20px)',
          transition: 'all 0.3s ease'
        }}>
          
          {/* Header Title with Mini Orb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {!isInitialState && (
              <div style={{
                position: 'relative',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6D5EF8 0%, #8B5CF6 100%)',
                animation: 'orbMorph1 6s linear infinite',
                boxShadow: '0 0 10px rgba(109, 94, 248, 0.6)'
              }} />
            )}
            <span style={{
              fontSize: '13px',
              fontWeight: '600',
              color: '#FFFFFF',
              opacity: 0.9,
              letterSpacing: '0.02em'
            }}>
              {isInitialState ? '' : 'PassEduAI Assistant'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Conversations history toggle button */}
            {!isInitialState && (
              <button
                onClick={() => {
                  setShowHistory(!showHistory);
                  fetchConversations();
                }}
                style={{
                  padding: '4px 10px',
                  fontSize: '11px',
                  color: showHistory ? '#FFFFFF' : '#94A3B8',
                  background: showHistory ? 'rgba(109, 94, 248, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid ' + (showHistory ? 'rgba(109, 94, 248, 0.4)' : 'rgba(255, 255, 255, 0.08)'),
                  borderRadius: '100px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.2s'
                }}
              >
                {showHistory ? 'Back to Chat' : 'History'}
              </button>
            )}

            {/* New conversation reload button */}
            {!isInitialState && !showHistory && (
              <button
                onClick={resetToWelcome}
                style={{
                  padding: '4px 10px',
                  fontSize: '11px',
                  color: '#A78BFA',
                  background: 'rgba(109, 94, 248, 0.1)',
                  border: '1px solid rgba(109, 94, 248, 0.2)',
                  borderRadius: '100px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                + New Chat
              </button>
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              style={{
                padding: '6px',
                color: '#94a3b8',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                width: '28px',
                height: '28px'
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Dynamic Display State */}
        {showHistory ? (
          /* CONVERSATIONS HISTORY VIEW */
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            zIndex: 10
          }}>
            <h3 style={{ fontSize: '15px', color: '#FFFFFF', fontWeight: '600', marginBottom: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '12px' }}>
              Chat History
            </h3>
            {conversations.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', marginTop: '40px' }}>
                No past conversations found. Send a message to start a new chat!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {conversations.map((c) => {
                  const isActive = c.id === conversationId;
                  return (
                    <div
                      key={c.id}
                      onClick={() => {
                        loadConversationMessages(c.id);
                        setShowHistory(false);
                      }}
                      style={{
                        padding: '12px 16px',
                        borderRadius: '12px',
                        background: isActive ? 'rgba(109, 94, 248, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid ' + (isActive ? 'rgba(109, 94, 248, 0.3)' : 'rgba(255, 255, 255, 0.05)'),
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                        }
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13.5px', color: '#FFFFFF', fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '280px' }}>
                          {c.title || 'New Chat'}
                        </span>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                          {new Date(c.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : isInitialState ? (
          
          /* INITIAL STATE */
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 32px 40px 32px',
            zIndex: 10
          }}>
            
            {/* Morphing Liquid Orb */}
            <div style={{
              position: 'relative',
              width: '140px',
              height: '140px',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                position: 'absolute',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(109, 94, 248, 0.35) 0%, rgba(139, 92, 246, 0.1) 60%, transparent 80%)',
                filter: 'blur(20px)',
                animation: 'orbPulseGlow 4s ease-in-out infinite'
              }} />

              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #6D5EF8 0%, #8B5CF6 100%)',
                boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.4), 0 0 35px rgba(109, 94, 248, 0.5)',
                animation: 'orbMorph1 12s linear infinite',
                mixBlendMode: 'screen',
                opacity: 0.85
              }} />

              <div style={{
                position: 'absolute',
                width: '92%',
                height: '92%',
                background: 'linear-gradient(225deg, #4F46E5 0%, #EC4899 100%)',
                boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.4), 0 0 25px rgba(79, 70, 229, 0.3)',
                animation: 'orbMorph2 8s linear infinite',
                mixBlendMode: 'screen',
                opacity: 0.8
              }} />

              <div style={{
                position: 'absolute',
                width: '45%',
                height: '45%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #ffffff 0%, rgba(255, 255, 255, 0.1) 80%)',
                filter: 'blur(4px)',
                opacity: 0.55
              }} />
            </div>

            {/* Siri typography */}
            <div className="siri-prompt-subtitle" style={{
              color: '#94a3b8',
              fontSize: '14px',
              fontWeight: '500',
              letterSpacing: '0.02em',
              marginBottom: '6px'
            }}>
              Hello Student
            </div>

            <h2 className="siri-prompt-title" style={{
              fontSize: '30px',
              fontWeight: '700',
              color: '#FFFFFF',
              textAlign: 'center',
              letterSpacing: '-0.02em',
              lineHeight: '1.2',
              margin: '0 0 16px 0'
            }}>
              How can I help you today?
            </h2>

            <p className="siri-prompt-text" style={{
              color: 'var(--text-muted)',
              fontSize: '13.5px',
              lineHeight: '1.6',
              textAlign: 'center',
              maxWidth: '380px',
              margin: 0
            }}>
              {welcomeText}
            </p>

          </div>
        ) : (
          
          /* CHAT LOG STATE */
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            zIndex: 10
          }}>
            {messages.map((msg, index) => {
              const isAI = msg.sender === 'ai';
              return (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    maxWidth: '85%',
                    alignSelf: isAI ? 'flex-start' : 'flex-end',
                    alignItems: isAI ? 'flex-start' : 'flex-end',
                    marginLeft: isAI ? 0 : 'auto'
                  }}
                >
                   {/* Speaker name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', padding: '0 4px' }}>
                    <span style={{
                      fontSize: '10px',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.05em',
                      fontWeight: '600',
                      textTransform: 'uppercase'
                    }}>
                      {isAI ? 'AI Support' : 'You'}
                    </span>
                    {!isAI && msg.id && !isLoading && (
                      <button
                        onClick={() => {
                          setEditingMessageId(msg.id!);
                          setEditInputValue(msg.text);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          color: 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          transition: 'color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#A78BFA'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                        title="Edit message"
                      >
                        <Edit2 size={11} />
                      </button>
                    )}
                  </div>

                  {/* Bubble content */}
                  <div
                    style={{
                      padding: '14px 18px',
                      borderRadius: isAI ? '20px 20px 20px 6px' : '20px 20px 6px 20px',
                      fontSize: '14px',
                      lineHeight: '1.6',
                      border: isAI ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(109, 94, 248, 0.25)',
                      background: isAI ? 'rgba(255, 255, 255, 0.02)' : 'rgba(109, 94, 248, 0.15)',
                      color: isAI ? '#F1F5F9' : '#FFFFFF',
                      textAlign: 'left',
                      position: 'relative',
                      whiteSpace: 'pre-wrap',
                      width: editingMessageId === msg.id ? '100%' : 'auto'
                    }}
                  >
                    {editingMessageId === msg.id ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '260px' }}>
                        <textarea
                          value={editInputValue}
                          onChange={(e) => setEditInputValue(e.target.value)}
                          rows={2}
                          style={{
                            width: '100%',
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(109, 94, 248, 0.4)',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            padding: '8px',
                            fontSize: '13.5px',
                            outline: 'none',
                            resize: 'none',
                            fontFamily: 'inherit'
                          }}
                        />
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => setEditingMessageId(null)}
                            style={{
                              padding: '3px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: 'none',
                              color: '#94A3B8',
                              fontSize: '11px',
                              cursor: 'pointer'
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => {
                              if (editInputValue.trim()) {
                                handleEditSubmit(msg.id!, editInputValue.trim(), index);
                              }
                            }}
                            disabled={!editInputValue.trim()}
                            style={{
                              padding: '3px 10px',
                              borderRadius: '6px',
                              background: 'linear-gradient(135deg, #6D5EF8 0%, #8B5CF6 100%)',
                              border: 'none',
                              color: '#FFFFFF',
                              fontSize: '11px',
                              fontWeight: '600',
                              cursor: 'pointer',
                              opacity: editInputValue.trim() ? 1 : 0.5
                            }}
                          >
                            Save & Submit
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {msg.searching && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace', fontSize: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                              <Search size={12} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
                              <span>Searching documentation base...</span>
                            </div>
                          </div>
                        )}

                        {msg.thinking && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontFamily: 'monospace', fontSize: '12px' }}>
                            <Sparkles size={12} style={{ color: 'var(--secondary-accent)' }} />
                            <span>Thinking...</span>
                          </div>
                        )}

                        {(!msg.searching && !msg.thinking) && (
                          <div>
                            <span>{msg.text}</span>
                            {msg.isStreaming && (
                              <span style={{
                                display: 'inline-block',
                                width: '2px',
                                height: '14px',
                                backgroundColor: 'var(--primary-accent)',
                                marginLeft: '4px',
                                verticalAlign: 'middle'
                              }} />
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* System statistics card with message rating feedback icons */}
                  {isAI && (msg.confidence || msg.id) && (
                    <div
                      style={{
                        marginTop: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '10px',
                        fontFamily: 'monospace',
                        background: 'rgba(255, 255, 255, 0.01)',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        width: '100%'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '12px' }}>
                        {msg.confidence && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                            <Percent size={9} />
                            <span>Confidence: <strong style={{ color: 'var(--success)' }}>{msg.confidence}</strong></span>
                          </div>
                        )}
                        {msg.latency && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                            <Clock size={9} />
                            <span>Latency: <strong style={{ color: '#FFFFFF' }}>{msg.latency}</strong></span>
                          </div>
                        )}
                      </div>

                      {/* Thumbs up / down icons */}
                      {msg.id && !msg.searching && !msg.thinking && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            onClick={() => handleFeedback(msg.id!, index, true)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: msg.feedbackSubmitted === 'positive' ? 'var(--success)' : '#94a3b8',
                              cursor: 'pointer',
                              padding: '2px',
                              display: 'flex',
                              alignItems: 'center'
                            }}
                            title="Thumbs up"
                          >
                            <ThumbsUp size={10} />
                          </button>
                          <button
                            onClick={() => handleFeedback(msg.id!, index, false)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: msg.feedbackSubmitted === 'negative' ? '#EF4444' : '#94a3b8',
                              cursor: 'pointer',
                              padding: '2px',
                              display: 'flex',
                              alignItems: 'center'
                            }}
                            title="Thumbs down"
                          >
                            <ThumbsDown size={10} />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Ambient bottom rising glow (only in initial state) */}
        {isInitialState && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '160px',
            background: 'linear-gradient(to top, rgba(109, 94, 248, 0.12), transparent)',
            pointerEvents: 'none',
            zIndex: 1
          }} />
        )}

        {/* Bottom Siri input capsule bar (Anchored) */}
        {!showHistory && (
          <div className="siri-input-wrapper" style={{
            padding: '20px 32px 32px 32px',
            zIndex: 15,
            position: 'relative'
          }}>
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '9999px',
                padding: '8px 24px',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
                gap: '12px'
              }}
            >
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                disabled={isLoading || showAuthPrompt}
                placeholder="Ask me anything..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '14.5px',
                  outline: 'none',
                  padding: '8px 0'
                }}
              />

              {!isLoading ? (
                /* Send Button */
                <button
                  type="submit"
                  disabled={!inputValue.trim() || showAuthPrompt}
                  style={{
                    background: 'linear-gradient(135deg, #6D5EF8 0%, #8B5CF6 100%)',
                    border: 'none',
                    color: '#FFFFFF',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    cursor: (!inputValue.trim() || showAuthPrompt) ? 'default' : 'pointer',
                    opacity: (!inputValue.trim() || showAuthPrompt) ? 0.3 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <Send size={16} />
                </button>
              ) : (
                /* Siri Wave Bars */
                <div style={{ display: 'flex', gap: '3px', alignItems: 'center', height: '24px' }}>
                  <div style={{ width: '2px', height: '4px', backgroundColor: 'var(--primary-accent)', borderRadius: '1px', animation: 'siriWavePulse 1.1s ease-in-out infinite', animationDelay: '0.1s' }} />
                  <div style={{ width: '2px', height: '4px', backgroundColor: 'var(--secondary-accent)', borderRadius: '1px', animation: 'siriWavePulse 1.4s ease-in-out infinite', animationDelay: '0.4s' }} />
                  <div style={{ width: '2px', height: '4px', backgroundColor: 'var(--blue-accent)', borderRadius: '1px', animation: 'siriWavePulse 1.2s ease-in-out infinite', animationDelay: '0.2s' }} />
                  <div style={{ width: '2px', height: '4px', backgroundColor: '#EC4899', borderRadius: '1px', animation: 'siriWavePulse 1.5s ease-in-out infinite', animationDelay: '0.5s' }} />
                  <div style={{ width: '2px', height: '4px', backgroundColor: 'var(--success)', borderRadius: '1px', animation: 'siriWavePulse 1.3s ease-in-out infinite', animationDelay: '0.3s' }} />
                </div>
              )}
            </form>
          </div>
        )}

        {/* Guest rate-limit login modal overlay */}
        {showAuthPrompt && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(6, 8, 22, 0.95)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(109, 94, 248, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)',
              border: '1px solid rgba(109, 94, 248, 0.2)',
              borderRadius: '24px',
              padding: '32px 24px',
              maxWidth: '380px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(109, 94, 248, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#A78BFA',
                marginBottom: '16px'
              }}>
                <LogIn size={22} />
              </div>

              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 10px 0' }}>
                Save your conversations
              </h3>
              
              <p style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-muted)', margin: '0 0 24px 0' }}>
                Sign in with Google to continue chatting, save your conversation history, and access your chats across devices.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
                <button
                  onClick={handleGoogleLogin}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #6D5EF8 0%, #8B5CF6 100%)',
                    border: 'none',
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 15px rgba(109, 94, 248, 0.4)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.22-.66-.35-1.36-.35-2.09z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  Google
                </button>
                <button
                  onClick={() => setShowAuthPrompt(false)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#94a3b8',
                    fontWeight: '500',
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
