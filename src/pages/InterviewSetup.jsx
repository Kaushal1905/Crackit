import React, { useState } from 'react';
import { Video, Sparkles, GraduationCap, Briefcase, Mic, MessageSquare, ShieldCheck, Play } from 'lucide-react';

export function InterviewSetup({ currentUser, initialResumeData, onLaunchInterview }) {
  const [branch, setBranch] = useState(
    initialResumeData?.detectedBranch || currentUser?.branch || 'Computer Science & Engineering'
  );
  const [targetRole, setTargetRole] = useState(
    currentUser?.targetRole || 'Software Development Engineer (SDE-1)'
  );
  const [interviewType, setInterviewType] = useState(
    initialResumeData ? 'Resume Project Grill' : 'Technical Deep-Dive'
  );
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [mode, setMode] = useState('voice'); // 'voice' or 'text'
  const [questionCount, setQuestionCount] = useState(4);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLaunchInterview({
      branch,
      targetRole,
      interviewType,
      difficulty,
      mode,
      questionCount,
      resumeParsedData: initialResumeData || null
    });
  };

  return (
    <div className="page-enter" style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div>
        <div className="badge badge-purple" style={{ marginBottom: '0.5rem', background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.25)' }}>
          <Sparkles size={12} style={{ color: 'var(--primary)' }} /> Mock Room Configurator
        </div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Initialize Mock Session</h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Configure engineering branch metrics, target roles, difficulty gradients, and input speech mode.
        </p>
      </div>

      {initialResumeData && (
        <div className="glass-card" style={{ 
          padding: '1.2rem 1.6rem', 
          borderLeft: '4px solid var(--accent-emerald)', 
          background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.05) 0%, rgba(99, 102, 241, 0.01) 100%)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          boxShadow: '0 4px 20px rgba(16, 185, 129, 0.02)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <ShieldCheck size={22} color="#059669" />
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Scanned Resume Loaded ({initialResumeData.allSkills.length} Tech Skills • ATS {initialResumeData.atsScore}%)
            </span>
          </div>
          <span className="badge badge-emerald" style={{ fontSize: '0.68rem', letterSpacing: '0.04em' }}>Resume Injectors Active</span>
        </div>
      )}

      {/* Configuration Form */}
      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.2rem', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
        {/* Branch & Target Role */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.2rem' }}>
          <div className="form-group">
            <label className="form-label">Engineering Discipline / Branch</label>
            <div style={{ position: 'relative' }}>
              <GraduationCap size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--primary)' }} />
              <select className="form-select" style={{ paddingLeft: '2.6rem', background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(0,0,0,0.08)' }} value={branch} onChange={(e) => setBranch(e.target.value)}>
                <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
                <option value="Information Technology (IT)">Information Technology (IT)</option>
                <option value="Electronics & Communication Engineering (ECE)">Electronics & Comm (ECE)</option>
                <option value="Electrical & Electronics Engineering (EEE)">Electrical & Electronics (EEE)</option>
                <option value="Artificial Intelligence & Data Science">Artificial Intelligence & Data Science</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Target Role</label>
            <div style={{ position: 'relative' }}>
              <Briefcase size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--primary)' }} />
              <select className="form-select" style={{ paddingLeft: '2.6rem', background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(0,0,0,0.08)' }} value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
                <option value="Software Development Engineer (SDE-1)">Software Engineer (SDE-1)</option>
                <option value="Frontend / Full Stack Engineer">Frontend / Full Stack Engineer</option>
                <option value="Backend & Cloud Engineer">Backend & Cloud Engineer</option>
                <option value="Data Scientist / AI Engineer">Data Scientist / AI Engineer</option>
                <option value="Embedded Systems / VLSI Engineer">Embedded Systems / VLSI Engineer</option>
                <option value="Core Mechanical Design Engineer">Core Mechanical Design Engineer</option>
                <option value="QA / Automation Test Engineer">QA / Automation Test Engineer</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interview Type Selector Cards */}
        <div>
          <label className="form-label" style={{ marginBottom: '0.7rem', display: 'block' }}>Interview Format & Focus</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              { id: 'Technical Deep-Dive', title: 'Technical Deep-Dive', desc: 'Core CS / Engineering fundamentals & theory logic' },
              { id: 'Resume Project Grill', title: 'Resume Project Grill', desc: 'Deep questions auditing your resume projects' },
              { id: 'HR & Behavioral', title: 'HR & Behavioral', desc: 'STAR framework, situational leadership & EQ metrics' }
            ].map((t) => (
              <div
                key={t.id}
                onClick={() => setInterviewType(t.id)}
                style={{
                  padding: '1.2rem',
                  borderRadius: '10px',
                  border: interviewType === t.id ? '2px solid var(--primary-light)' : '1px solid rgba(0,0,0,0.06)',
                  background: interviewType === t.id 
                    ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(147, 51, 234, 0.03) 100%)' 
                    : 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  boxShadow: interviewType === t.id ? '0 4px 15px rgba(99, 102, 241, 0.05)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: interviewType === t.id ? 'translateY(-2px)' : 'none'
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.3rem', color: 'var(--text-main)' }}>{t.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mode Selector: Voice Speech vs Text */}
        <div>
          <label className="form-label" style={{ marginBottom: '0.7rem', display: 'block' }}>Interview Audio & Input Mode</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.2rem' }}>
            <div
              onClick={() => setMode('voice')}
              style={{
                padding: '1.3rem',
                borderRadius: '10px',
                border: mode === 'voice' ? '2px solid var(--accent-cyan)' : '1px solid rgba(0,0,0,0.06)',
                background: mode === 'voice' 
                  ? 'linear-gradient(135deg, rgba(8, 145, 178, 0.08) 0%, rgba(99, 102, 241, 0.03) 100%)' 
                  : 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
                boxShadow: mode === 'voice' ? '0 4px 15px rgba(8, 145, 178, 0.05)' : 'none',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: mode === 'voice' ? 'translateY(-2px)' : 'none'
              }}
            >
              <div style={{ 
                padding: '0.7rem', 
                background: mode === 'voice' ? 'rgba(8,145,178,0.12)' : 'rgba(0,0,0,0.02)', 
                borderRadius: '10px',
                border: mode === 'voice' ? '1px solid rgba(8,145,178,0.2)' : '1px solid transparent'
              }}>
                <Mic size={22} color={mode === 'voice' ? 'var(--accent-cyan)' : 'var(--text-dim)'} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--text-main)' }}>Voice Speech Mode</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Speak answers naturally; AI talks in return</div>
              </div>
            </div>

            <div
              onClick={() => setMode('text')}
              style={{
                padding: '1.3rem',
                borderRadius: '10px',
                border: mode === 'text' ? '2px solid var(--accent-purple)' : '1px solid rgba(0,0,0,0.06)',
                background: mode === 'text' 
                  ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(99, 102, 241, 0.03) 100%)' 
                  : 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
                boxShadow: mode === 'text' ? '0 4px 15px rgba(139, 92, 246, 0.05)' : 'none',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: mode === 'text' ? 'translateY(-2px)' : 'none'
              }}
            >
              <div style={{ 
                padding: '0.7rem', 
                background: mode === 'text' ? 'rgba(139,92,246,0.12)' : 'rgba(0,0,0,0.02)', 
                borderRadius: '10px',
                border: mode === 'text' ? '1px solid rgba(139,92,246,0.2)' : '1px solid transparent'
              }}>
                <MessageSquare size={22} color={mode === 'text' ? 'var(--accent-purple)' : 'var(--text-dim)'} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--text-main)' }}>Keyboard Text Mode</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Type replies in interactive live terminal console</div>
              </div>
            </div>
          </div>
        </div>

        {/* Difficulty & Question Count */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.2rem' }}>
          <div className="form-group">
            <label className="form-label">Difficulty Level</label>
            <select className="form-select" style={{ background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(0,0,0,0.08)' }} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="Beginner">Beginner (Basic Definitions & Concepts)</option>
              <option value="Intermediate">Intermediate (Standard Placement Level)</option>
              <option value="Hard / FAANG">Hard / FAANG (Deep Architecture & Algorithms)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Questions</label>
            <select className="form-select" style={{ background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(0,0,0,0.08)' }} value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))}>
              <option value={3}>3 Questions (Placement Sprint)</option>
              <option value={4}>4 Questions (Standard Audit Mock)</option>
              <option value={5}>5 Questions (Deep Comprehensive Grill)</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginTop: '0.5rem', borderRadius: '10px' }}>
          <Play size={18} fill="white" />
          <span>Launch AI Interview Session</span>
        </button>
      </form>
    </div>
  );
}
