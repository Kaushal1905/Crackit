import React, { useState } from 'react';
import { 
  Sparkles, 
  HelpCircle, 
  Play, 
  FileText, 
  Video, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Mic, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb,
  Zap,
  Star,
  Layers,
  Terminal,
  Laptop
} from 'lucide-react';

export function GuideView({ setActiveTab }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const steps = [
    {
      step: '01',
      title: 'Scan & Audit Your Resume',
      tab: 'scanner',
      badge: 'ATS Scanner',
      badgeClass: 'badge-emerald',
      icon: FileText,
      description: 'Upload your PDF resume or paste its raw text to run an instant placement audit.',
      highlights: [
        'Calculates real-time ATS Compatibility Score (0 - 100%)',
        'Auto-extracts programming languages, frameworks & tech skills',
        'Flags missing keywords tailored to your BTech engineering branch',
        'Direct 1-click launch into a personalized mock drill based on your resume'
      ]
    },
    {
      step: '02',
      title: 'Configure Your Mock Interview',
      tab: 'setup',
      badge: 'Configurator',
      badgeClass: 'badge-purple',
      icon: Video,
      description: 'Tailor the simulation to your exact college campus or off-campus interview scenario.',
      highlights: [
        'Supports 7 Engineering Disciplines (CSE, IT, ECE, EEE, AI/DS, Mech, Civil)',
        '3 Distinct Formats: Technical Deep-Dive, Resume Project Grill, or HR & Behavioral',
        'Dual Modes: Voice Speech Mode (AI speaks & listens) or Keyboard Text Mode',
        'Customizable Difficulty: Beginner, Intermediate, or Hard / FAANG level'
      ]
    },
    {
      step: '03',
      title: 'Face the AI Placement Griller',
      tab: 'setup',
      badge: 'Live Room',
      badgeClass: 'badge-indigo',
      icon: Mic,
      description: 'Step into the futuristic candidate terminal with speech synthesis and real-time evaluation.',
      highlights: [
        'AI reads questions aloud using natural web speech synthesis',
        'Speak your answer naturally or type in the candidate console',
        'Request hints whenever stuck to get keyword guidance',
        'Instant grading score (out of 100) and actionable feedback after each answer'
      ]
    },
    {
      step: '04',
      title: 'Analyze Your Performance Scorecard',
      tab: 'history',
      badge: 'Appraisal Report',
      badgeClass: 'badge-amber',
      icon: Award,
      description: 'Review your strengths, growth areas, and printable dialogue transcripts.',
      highlights: [
        'Detailed ratings across Technical Domain, Problem Solving, and Communication',
        'STAR framework adherence score for behavioral responses',
        'Curated BTech revision roadmap & study recommendations',
        'All historical sessions automatically stored offline in your browser'
      ]
    }
  ];

  const placementTips = [
    {
      title: 'Master the STAR Framework',
      icon: Star,
      color: 'var(--accent-purple)',
      description: 'When answering HR or project-based questions, structure your answer:',
      points: [
        'Situation: Set the context of the project or challenge.',
        'Task: What was your specific responsibility or goal?',
        'Action: Exactly what technical steps or code did you implement?',
        'Result: Quantifiable outcome (e.g., "Reduced page load time by 40%").'
      ]
    },
    {
      title: 'Technical Communication & Edge Cases',
      icon: Terminal,
      color: 'var(--primary-light)',
      description: 'How to stand out in technical problem-solving rounds:',
      points: [
        'Always think out loud before jumping into writing solutions.',
        'State Time & Space Complexity (Big-O notation) proactively.',
        'Mention boundary checks & edge cases (null inputs, empty arrays, limits).',
        'Explain trade-offs between alternative approaches.'
      ]
    },
    {
      title: 'Resume & ATS Best Practices',
      icon: Laptop,
      color: 'var(--accent-emerald)',
      description: 'Ensure your resume clears college placement screening gates:',
      points: [
        'Use single-column layouts for 100% reliable ATS parsing.',
        'List measurable metrics with action verbs (Built, Optimized, Deployed).',
        'Categorize skills into Languages, Frameworks, Developer Tools & Databases.',
        'Include live demo links (GitHub, Vercel) for your featured projects.'
      ]
    }
  ];

  const faqs = [
    {
      q: 'Do I need a Google Gemini API Key to use Crackit?',
      a: 'No! Crackit has a powerful built-in offline BTech AI interviewing and scoring engine that works right out of the box with zero setup. Entering your Gemini API key in Settings is completely optional and enables live cloud-based LLM evaluations.'
    },
    {
      q: 'How does Voice Speech Mode work?',
      a: 'Voice mode uses the official Web Speech API built into modern browsers (Chrome, Edge, Safari, Brave). The AI speaks questions via Text-to-Speech (TTS), and clicking "Speak Answer" activates your microphone using Speech-to-Text (STT) to transcribe your spoken words.'
    },
    {
      q: 'My microphone is not capturing audio. What should I check?',
      a: '1. Check the lock icon in your browser address bar and verify Microphone permissions are set to "Allow". 2. Ensure your operating system microphone is not muted. 3. If voice input is inconvenient, you can switch to "Keyboard Text Mode" at any time.'
    },
    {
      q: 'Is my resume and interview data private?',
      a: 'Yes, 100%! All your resumes, ATS scores, and interview transcripts are stored entirely inside your browser using IndexedDB and LocalStorage. None of your resume files or mock answers are uploaded to any external server.'
    },
    {
      q: 'Can I access Crackit on my mobile phone or tablet?',
      a: 'Absolutely! Crackit is fully responsive. You can scan resume text, take mock interviews, practice behavioral answers, and review scorecards seamlessly on your smartphone or tablet.'
    }
  ];

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Hero Guide Banner */}
      <div className="glass-card" style={{
        padding: '3rem 2.2rem',
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(6, 182, 212, 0.05) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.18)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '800px', position: 'relative', zIndex: 2 }}>
          <div className="badge badge-indigo" style={{ marginBottom: '1rem', background: 'rgba(99, 102, 241, 0.08)' }}>
            <BookOpen size={13} style={{ marginRight: '0.3rem', color: 'var(--primary-light)' }} />
            Crackit Placement Handbook & Guide
          </div>

          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, lineHeight: '1.2', marginBottom: '1rem', color: 'var(--text-main)' }}>
            How to Use <span style={{ background: 'linear-gradient(to right, #4f46e5, #7c3aed, #0891b2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Crackit 🎯</span>
          </h1>

          <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem' }}>
            Welcome to Crackit! Built specifically for BTech engineering students to prepare, drill, and crack campus & off-campus placement interviews. Follow this guide to make the most of every feature.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setActiveTab('setup')}>
              <Play size={16} fill="white" />
              <span>Start Mock Interview</span>
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('scanner')}>
              <FileText size={16} />
              <span>Audit Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Step Workflow */}
      <div>
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary-light)' }}>
            WORKFLOW PLAYBOOK
          </span>
          <h2 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>
            4 Steps to Placement Readiness
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div 
                key={idx} 
                className="glass-card glass-card-interactive"
                onClick={() => setActiveTab(st.tab)}
                style={{
                  padding: '1.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  borderTop: '3px solid var(--primary-light)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(99, 102, 241, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(99, 102, 241, 0.2)'
                  }}>
                    <Icon size={22} color="var(--primary-light)" />
                  </div>
                  <span style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-dim)', opacity: 0.4 }}>
                    {st.step}
                  </span>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>{st.title}</h3>
                    <span className={`badge ${st.badgeClass}`} style={{ fontSize: '0.62rem' }}>{st.badge}</span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    {st.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.8rem', borderTop: '1px solid var(--border-glass)' }}>
                  {st.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-main)', lineHeight: '1.4' }}>
                      <CheckCircle2 size={13} color="var(--accent-emerald)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--primary-light)', fontSize: '0.82rem', fontWeight: 700, marginTop: '0.4rem' }}>
                  <span>Open {st.title.split(' ')[0]}</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Placement Preparation Playbook */}
      <div>
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-purple)' }}>
            INTERVIEW STRATEGY
          </span>
          <h2 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>
            Placement Playbook & Golden Rules 💡
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {placementTips.map((tip, idx) => {
            const Icon = tip.icon;
            return (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '1.8rem',
                  borderLeft: `4px solid ${tip.color}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 0, 0, 0.06)'
                  }}>
                    <Icon size={20} color={tip.color} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>{tip.title}</h3>
                </div>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.4' }}>
                  {tip.description}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {tip.points.map((pt, pIdx) => (
                    <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: '1.45' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: tip.color, marginTop: '6px', flexShrink: 0 }} />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="glass-card" style={{ padding: '2.2rem 2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
            <HelpCircle size={12} style={{ marginRight: '0.3rem' }} /> FAQs
          </div>
          <h2 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', fontWeight: 800, color: 'var(--text-main)' }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                borderRadius: '10px',
                overflow: 'hidden',
                transition: 'var(--transition-fast)'
              }}
            >
              <button
                onClick={() => toggleFaq(idx)}
                style={{
                  width: '100%',
                  padding: '1.1rem 1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: '1rem'
                }}
              >
                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {faq.q}
                </span>
                {openFaq === idx ? <ChevronUp size={18} color="var(--primary)" /> : <ChevronDown size={18} color="var(--text-dim)" />}
              </button>

              {openFaq === idx && (
                <div style={{ padding: '0 1.4rem 1.2rem 1.4rem', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Call to Action */}
      <div className="glass-card" style={{
        padding: '2.5rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(139, 92, 246, 0.06) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.2)'
      }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
          Ready to Crack Your Placement? 🎯
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
          Run your first simulated drill now. Tailored to your branch, resume, and target tech role.
        </p>
        <button className="btn-primary" onClick={() => setActiveTab('setup')} style={{ borderRadius: '10px', padding: '0.85rem 2rem' }}>
          <Play size={16} fill="white" />
          <span>Launch Mock Interview Now</span>
        </button>
      </div>

    </div>
  );
}
