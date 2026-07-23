'use client';

import React, { useState, useEffect, useRef } from 'react';

interface QuestionFlow {
  question: string;
  sources: string[];
  answer: string;
  confidence: string;
  responseTime: string;
}

const FLOWS: QuestionFlow[] = [
  {
    question: "How do AI Credits work?",
    sources: ["AI Credits Guide", "Subscription Guide"],
    answer: "AI Credits are used to access AI-powered features such as AI Tutor and AI-generated exams. If your AI Credits run out while creating an exam, PassEduAI automatically switches to Question Bank Mode so you can continue studying without interruption.",
    confidence: "98%",
    responseTime: "0.81 Seconds"
  },
  {
    question: "I forgot my CBT ID.",
    sources: ["Account Recovery Guide", "Student CBT ID Portal"],
    answer: "You can retrieve your CBT ID by checking your registered email for the initial registration confirmation. Alternatively, click the 'Forgot CBT ID' link on the login page or contact support with your payment receipt.",
    confidence: "99%",
    responseTime: "0.52 Seconds"
  },
  {
    question: "Can I get a refund?",
    sources: ["Refund Policy", "Terms & Conditions"],
    answer: "Refunds are eligible within 7 days of subscription purchase if you have not used more than 20% of your allocated AI Credits. Please submit your request via support@passeduai.com with your transaction ID.",
    confidence: "95%",
    responseTime: "0.64 Seconds"
  },
  {
    question: "My payment isn't reflecting.",
    sources: ["Payment Troubleshooting", "Billing Portal"],
    answer: "Payment confirmation can take up to 10 minutes depending on your banking provider. If your subscription is not updated after 15 minutes, please upload your proof of payment inside the Account Dashboard for instant manual credit.",
    confidence: "96%",
    responseTime: "0.78 Seconds"
  },
  {
    question: "How do I prepare for UNILAG?",
    sources: ["UNILAG Post-UTME Guide", "Syllabus Optimizer"],
    answer: "For UNILAG preparation, we recommend focusing on Mathematics, English, and General Paper. Use the PassEduAI Post-UTME Exam Engine to take timed mock exams matching UNILAG's exact CBT interface and time distribution.",
    confidence: "97%",
    responseTime: "0.92 Seconds"
  },
  {
    question: "How is my admission competitiveness calculated?",
    sources: ["Admission Predictor Engine", "JAMB & Post-UTME Weights"],
    answer: "Your admission competitiveness score is calculated using a weighted combination of your JAMB score (50%), Post-UTME score (30%), and O'Level results (20%). It is then cross-referenced against historical department cutoffs.",
    confidence: "94%",
    responseTime: "0.85 Seconds"
  },
  {
    question: "Can I change my target university?",
    sources: ["Target Preferences", "Admission Estimator"],
    answer: "Yes! You can change your target university and department in your School Dashboard settings. The AI model will instantly update your admission probability metrics based on the new university's requirements.",
    confidence: "99%",
    responseTime: "0.45 Seconds"
  },
  {
    question: "Why isn't AI Tutor working?",
    sources: ["System Status", "AI Tutor Debugging"],
    answer: "If AI Tutor is unresponsive, please verify you have active AI Credits. If credits are sufficient, check your internet connection or reload the page. PassEduAI status is currently normal across all tutoring servers.",
    confidence: "98%",
    responseTime: "0.71 Seconds"
  },
  {
    question: "How do I subscribe?",
    sources: ["Subscription Guide", "Pricing Plans"],
    answer: "Navigate to your Account Settings and select 'Upgrade Subscription'. Choose from our Monthly, Quarterly, or JAMB Prep bundles. Payments can be made via credit card, bank transfer, or USSD code.",
    confidence: "99%",
    responseTime: "0.38 Seconds"
  }
];

export default function Console() {
  const [flowIndex, setFlowIndex] = useState(0);
  const [step, setStep] = useState<'typing-question' | 'searching' | 'generating' | 'completed'>('typing-question');
  const [typedQuestion, setTypedQuestion] = useState('');
  const [visibleSources, setVisibleSources] = useState<string[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  
  const currentFlow = FLOWS[flowIndex];
  
  // Typing Question Effect
  useEffect(() => {
    if (step !== 'typing-question') return;
    
    setTypedQuestion('');
    setVisibleSources([]);
    setTypedAnswer('');
    
    let charIndex = 0;
    const targetText = currentFlow.question;
    
    const interval = setInterval(() => {
      setTypedQuestion(targetText.slice(0, charIndex + 1));
      charIndex++;
      
      if (charIndex >= targetText.length) {
        clearInterval(interval);
        // Pause briefly, then transition to searching
        setTimeout(() => {
          setStep('searching');
        }, 800);
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, [step, flowIndex, currentFlow.question]);
  
  // Searching State Effect
  useEffect(() => {
    if (step !== 'searching') return;
    
    // Animate sources checkmarks one by one
    let sourceIdx = 0;
    const loadNextSource = () => {
      if (sourceIdx < currentFlow.sources.length) {
        setVisibleSources(prev => [...prev, currentFlow.sources[sourceIdx]]);
        sourceIdx++;
        setTimeout(loadNextSource, 600);
      } else {
        // Complete sources scan, wait a bit, then generate response
        setTimeout(() => {
          setStep('generating');
        }, 800);
      }
    };
    
    const initialDelay = setTimeout(loadNextSource, 500);
    return () => clearTimeout(initialDelay);
  }, [step, flowIndex, currentFlow.sources]);
  
  // Generating (Streaming Answer) Effect
  useEffect(() => {
    if (step !== 'generating') return;
    
    let charIndex = 0;
    const targetText = currentFlow.answer;
    
    // We stream character by character, slightly faster than question typing for conversational feel
    const interval = setInterval(() => {
      setTypedAnswer(targetText.slice(0, charIndex + 1));
      charIndex++;
      
      if (charIndex >= targetText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setStep('completed');
        }, 500);
      }
    }, 15);
    
    return () => clearInterval(interval);
  }, [step, flowIndex, currentFlow.answer]);
  
  // Completed state pause before recycling
  useEffect(() => {
    if (step !== 'completed') return;
    
    const timeout = setTimeout(() => {
      // Loop or go to next index
      setFlowIndex(prev => (prev + 1) % FLOWS.length);
      setStep('typing-question');
    }, 6000); // Wait 6 seconds for readability
    
    return () => clearTimeout(timeout);
  }, [step]);
  
  return (
    <div className="glass-panel" style={{
      width: '100%',
      maxWidth: '520px',
      margin: '0 auto',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 20,
      background: 'rgba(6, 8, 22, 0.7)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 40px rgba(109, 94, 248, 0.15)'
    }}>
      {/* Console Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(15, 23, 42, 0.4)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '0.05em',
            color: 'var(--text-primary)',
            opacity: 0.9
          }}>
            PassEduAI AI Assistant
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'var(--success)',
            boxShadow: '0 0 10px var(--success)',
            display: 'inline-block'
          }}></span>
          <span style={{ fontSize: '11px', color: 'var(--success)', fontWeight: '500' }}>
            Online
          </span>
        </div>
      </div>
      
      {/* Console Content */}
      <div style={{
        padding: '24px',
        fontFamily: "'Geist Mono', 'Fira Code', monospace",
        fontSize: '13.5px',
        lineHeight: '1.6',
        color: 'var(--text-primary)',
        minHeight: '380px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }}>
        {/* User Question */}
        <div>
          <span style={{ color: 'var(--primary-accent)', fontWeight: 'bold', marginRight: '8px' }}>&gt;</span>
          <span>{typedQuestion}</span>
          {step === 'typing-question' && <span className="cursor-blink"></span>}
        </div>
        
        {/* Searching Status */}
        {step !== 'typing-question' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
              Searching knowledge base...
            </div>
            
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {visibleSources.map((src, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(109, 94, 248, 0.1)',
                  border: '1px solid rgba(109, 94, 248, 0.2)',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  color: '#A78BFA',
                  animation: 'fadeIn 0.3s ease-out forwards'
                }}>
                  <span style={{ color: 'var(--success)' }}>✓</span>
                  <span>{src}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Generating Status & Response */}
        {(step === 'generating' || step === 'completed') && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            borderTop: '1px dashed rgba(255,255,255,0.06)',
            paddingTop: '16px'
          }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
              Generating response...
            </div>
            <div style={{ color: '#E2E8F0', whiteSpace: 'pre-wrap' }}>
              {typedAnswer}
              {step === 'generating' && <span className="cursor-blink"></span>}
            </div>
          </div>
        )}
        
        {/* Completed Metrics Card */}
        {step === 'completed' && (
          <div style={{
            marginTop: 'auto',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '14px 18px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            fontSize: '11.5px',
            animation: 'fadeIn 0.4s ease-out'
          }}>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: '2px' }}>Sources</div>
              <div style={{ color: '#A78BFA', fontWeight: '500' }}>
                {currentFlow.sources.join(', ')}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '2px' }}>Confidence</div>
              <div style={{ color: 'var(--success)', fontWeight: '600' }}>
                {currentFlow.confidence}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: '2px' }}>Response Time</div>
              <div style={{ color: '#E2E8F0', fontWeight: '500' }}>
                {currentFlow.responseTime}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '2px' }}>Status</div>
              <div style={{ color: 'var(--success)', fontWeight: '600' }}>Verified</div>
            </div>
          </div>
        )}
      </div>
      
      {/* Neon Edge Highlights */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--primary-accent), var(--secondary-accent), transparent)',
        opacity: 0.6
      }} />
      
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
