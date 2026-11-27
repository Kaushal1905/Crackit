import React, { useState, useEffect } from 'react';
import { Sparkles, FileText, Video, Award, TrendingUp, Cpu, ArrowRight, Play, CheckCircle2, Clock } from 'lucide-react';
import { dbService } from '../db/database';

export function Dashboard({ currentUser, setActiveTab, onSelectSession }) {
  const [sessions, setSessions] = useState([]);
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    async function loadData() {
      const userId = currentUser ? currentUser.id : 'guest';
      const userSessions = await dbService.getUserSessions(userId);
      const userResumes = await dbService.getUserResumes(userId);
      setSessions(userSessions);
      setResumes(userResumes);
    }
    loadData();
  }, [currentUser]);

  const latestResume = resumes.length > 0 ? resumes[0] : null;
  const avgScore = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.overallScore || 0), 0) / sessions.length)
    : 78;

  // ATS percentage score
  const atsPercentage = latestResume ? latestResume.atsScore : 0;

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '2.2rem' }}>
      {/* Hero Welcome Banner */}
      <div className="glass-card" style={{ 
        padding: '3rem 2.5rem', 
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(147, 51, 234, 0.04) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.15)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 30px rgba(99, 102, 241, 0.02)'
      }}>
        {/* Futuristic Background Accents */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'rgba(147, 51, 234, 0.06)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '20%',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'rgba(8, 145, 178, 0.04)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '780px' }}>
          <div className="badge badge-indigo" style={{ marginBottom: '1rem', background: 'rgba(99, 102, 241, 0.06)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <Sparkles size={13} style={{ marginRight: '0.3rem', color: 'var(--primary-light)' }} /> 
            Placements Grilling Console v2.0
          </div>
          
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: '1.2', marginBottom: '1rem', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
            Transform Your Placement Journey with <span style={{ background: 'linear-gradient(to right, #4f46e5, #7c3aed, #0891b2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.15))' }}>Adaptive AI</span>
          </h1>
          
          <p style={{ fontSize: '1.02rem', color: 'var(--text-muted)', lineHeight: '1.65', marginBottom: '2.2rem' }}>
            Run technical mock drills matching your engineering discipline: <strong>{currentUser?.branch || 'General Engineering'}</strong>. Upload your resume to target missing keywords, optimize ATS scores, and receive instant performance metrics.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setActiveTab('setup')} style={{ padding: '0.8rem 1.6rem', borderRadius: '10px' }}>
              <Play size={16} fill="white" />
              <span>Launch Mock Interview</span>
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('scanner')} style={{ padding: '0.8rem 1.6rem', borderRadius: '10px' }}>
              <FileText size={16} />
              <span>Scan & Audit Resume</span>
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('guide')} style={{ padding: '0.8rem 1.6rem', borderRadius: '10px' }}>
              <Sparkles size={16} color="var(--primary-light)" />
              <span>How It Works</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row with Glowing Dials */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.2rem' }}>
        
        {/* Stat 1: Interviews */}
        <div className="glass-card" style={{ padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>DRILLED SESSIONS</span>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.4rem', color: 'var(--text-main)' }}>
              {sessions.length}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
              <TrendingUp size={12} /> Active progress tracking
            </p>
          </div>
          {/* Radial Indicator SVG */}
          <div style={{ width: '65px', height: '65px', position: 'relative' }}>
            <svg width="65" height="65" viewBox="0 0 36 36">
              <path stroke="rgba(0,0,0,0.04)" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path stroke="var(--primary-light)" strokeWidth="3" strokeDasharray={`${Math.min(sessions.length * 15, 100)}, 100`} strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{ filter: 'drop-shadow(0 0 3px var(--primary-light))' }} />
            </svg>
            <Video size={20} color="var(--primary-light)" style={{ position: 'absolute', top: '22px', left: '22px' }} />
          </div>
        </div>

        {/* Stat 2: Avg Score */}
        <div className="glass-card" style={{ padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>AVG GRADING</span>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.4rem', color: 'var(--text-main)' }}>
              {avgScore}%
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 600 }}>
              Technical & HR combined
            </p>
          </div>
          {/* Radial Indicator SVG */}
          <div style={{ width: '65px', height: '65px', position: 'relative' }}>
            <svg width="65" height="65" viewBox="0 0 36 36">
              <path stroke="rgba(0,0,0,0.04)" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path stroke="var(--accent-purple)" strokeWidth="3" strokeDasharray={`${avgScore}, 100`} strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{ filter: 'drop-shadow(0 0 3px var(--accent-purple))' }} />
            </svg>
            <Award size={20} color="var(--accent-purple)" style={{ position: 'absolute', top: '22px', left: '22px' }} />
          </div>
        </div>

        {/* Stat 3: ATS Score */}
        <div className="glass-card" style={{ padding: '1.5rem 1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>ATS SCAN RATING</span>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.4rem', color: 'var(--text-main)' }}>
              {latestResume ? `${latestResume.atsScore}%` : '---'}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary-light)', marginTop: '0.5rem', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setActiveTab('scanner')}>
              {latestResume ? 'View skill gaps →' : 'Audit your resume →'}
            </p>
          </div>
          {/* Radial Indicator SVG */}
          <div style={{ width: '65px', height: '65px', position: 'relative' }}>
            <svg width="65" height="65" viewBox="0 0 36 36">
              <path stroke="rgba(0,0,0,0.04)" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path stroke="var(--accent-cyan)" strokeWidth="3" strokeDasharray={`${atsPercentage || 10}, 100`} strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{ filter: 'drop-shadow(0 0 3px var(--accent-cyan))' }} />
            </svg>
            <FileText size={20} color="var(--accent-cyan)" style={{ position: 'absolute', top: '22px', left: '22px' }} />
          </div>
        </div>
      </div>

      {/* Two Column Grid: Main Action Cards & Recent History */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
        
        {/* Left Column: Prep Terminal Workflow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '4px', height: '16px', background: 'var(--primary-light)', borderRadius: '4px' }} />
            PREPARATION MATRIX
          </h3>
          
          <div className="glass-card glass-card-interactive" onClick={() => setActiveTab('scanner')} style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.4rem', borderLeft: '3px solid var(--accent-cyan)' }}>
            <div style={{ 
              padding: '1rem', 
              background: 'rgba(8, 145, 178, 0.06)', 
              borderRadius: '14px', 
              border: '1px solid rgba(8, 145, 178, 0.12)',
              boxShadow: '0 2px 10px rgba(8, 145, 178, 0.05)'
            }}>
              <FileText size={28} color="var(--accent-cyan)" />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.2rem', color: 'var(--text-main)' }}>1. Upload & Scan Resume</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Instant ATS audit, technical keywords mapping, and tailored prompt seeding.</p>
            </div>
            <ArrowRight size={18} color="var(--text-dim)" />
          </div>

          <div className="glass-card glass-card-interactive" onClick={() => setActiveTab('setup')} style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.4rem', borderLeft: '3px solid var(--accent-purple)' }}>
            <div style={{ 
              padding: '1rem', 
              background: 'rgba(139, 92, 246, 0.06)', 
              borderRadius: '14px', 
              border: '1px solid rgba(139, 92, 246, 0.12)',
              boxShadow: '0 2px 10px rgba(139, 92, 246, 0.05)'
            }}>
              <Video size={28} color="var(--accent-purple)" />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.2rem', color: 'var(--text-main)' }}>2. Live AI Mock Interview</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Targeted HR or domain grilling sessions using active Speech synthesizers.</p>
            </div>
            <ArrowRight size={18} color="var(--text-dim)" />
          </div>

          <div className="glass-card glass-card-interactive" onClick={() => setActiveTab('history')} style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.4rem', borderLeft: '3px solid var(--primary-light)' }}>
            <div style={{ 
              padding: '1rem', 
              background: 'rgba(99, 102, 241, 0.06)', 
              borderRadius: '14px', 
              border: '1px solid rgba(99, 102, 241, 0.12)',
              boxShadow: '0 2px 10px rgba(99, 102, 241, 0.05)'
            }}>
              <Award size={28} color="var(--primary-light)" />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.2rem', color: 'var(--text-main)' }}>3. Audit Performance Reports</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Review detailed score breakdowns, keywords accuracy, and recommended study items.</p>
            </div>
            <ArrowRight size={18} color="var(--text-dim)" />
          </div>
        </div>

        {/* Right Column: Console Log / Recent Sessions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifycontent: 'space-between' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
              <span style={{ width: '4px', height: '16px', background: 'var(--accent-purple)', borderRadius: '4px' }} />
              CONSOLE LOG HISTORICALS
            </h3>
            <button 
              onClick={() => setActiveTab('history')}
              style={{ background: 'none', border: 'none', color: 'var(--primary-light)', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
            >
              <span>View Archives</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {sessions.length === 0 ? (
            <div className="glass-card" style={{ 
              padding: '3rem 2rem', 
              textAlign: 'center', 
              color: 'var(--text-muted)',
              border: '1px dashed rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '260px',
              background: 'rgba(0, 0, 0, 0.01)'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.02)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                border: '1px solid rgba(0,0,0,0.04)'
              }}>
                <Video size={24} color="var(--text-dim)" />
              </div>
              <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>No Drills logged in local Database</p>
              <p style={{ fontSize: '0.78rem', marginTop: '0.3rem', maxWidth: '300px', lineHeight: '1.4' }}>Launch your first simulated interview setup to generate deep scorecards.</p>
              <button className="btn-primary" onClick={() => setActiveTab('setup')} style={{ marginTop: '1.4rem', padding: '0.6rem 1.2rem', fontSize: '0.82rem', borderRadius: '8px' }}>
                Launch First Session
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sessions.slice(0, 3).map(sess => (
                <div 
                  key={sess.id} 
                  className="glass-card glass-card-interactive" 
                  onClick={() => onSelectSession(sess)}
                  style={{ 
                    padding: '1.2rem 1.5rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    borderLeft: '3px solid var(--primary-light)'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' }}>{sess.branch ? sess.branch.replace('Engineering', 'Eng.').split(' ')[0] : 'BTech'}</span>
                      <span className="badge badge-indigo" style={{ fontSize: '0.62rem', padding: '0.15rem 0.5rem' }}>{sess.interviewType}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Clock size={11} /> {new Date(sess.createdAt).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span>{sess.targetRole ? sess.targetRole.split('(')[0] : 'Role Preference'}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ 
                      fontSize: '1.3rem', 
                      fontWeight: 900, 
                      color: 'var(--primary)',
                      textShadow: '0 2px 4px rgba(79, 70, 229, 0.1)'
                    }}>
                      {sess.overallScore}%
                    </div>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Score</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
