import React, { useEffect } from 'react';
import { Award, CheckCircle2, AlertTriangle, BookOpen, RotateCcw, Share2, Sparkles, Clock, ArrowLeft, Download } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ReportView({ session, onBackToDashboard, onRetake }) {
  useEffect(() => {
    // Confetti celebration
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  }, []);

  if (!session) return null;

  const { scorecard, transcript, branch, targetRole, interviewType, overallScore, durationSeconds, createdAt } = session;

  const formatTimer = (secs) => {
    const mins = Math.floor((secs || 0) / 60);
    const s = (secs || 0) % 60;
    return `${mins}m ${s}s`;
  };

  return (
    <div className="page-enter" style={{ maxWidth: '950px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Action Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <button className="btn-secondary" onClick={onBackToDashboard} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: '8px' }}>
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </button>

        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button className="btn-secondary" onClick={() => window.print()} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: '8px' }}>
            <Download size={16} />
            <span>Print Report</span>
          </button>
          <button className="btn-primary" onClick={onRetake} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: '8px' }}>
            <RotateCcw size={16} />
            <span>Retake Mock Session</span>
          </button>
        </div>
      </div>

      {/* Hero Scorecard Banner */}
      <div className="glass-card" style={{ 
        padding: '2.5rem', 
        background: 'linear-gradient(135deg, rgba(79,70,229,0.08) 0%, rgba(16,185,129,0.05) 100%)', 
        border: '1px solid rgba(99, 102, 241, 0.25)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap', 
        gap: '2rem',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)'
      }}>
        <div>
          <div className="badge badge-emerald" style={{ marginBottom: '0.6rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
            <Sparkles size={12} style={{ color: 'var(--accent-emerald)' }} /> Official Performance Appraisal Matrix
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>
            {branch} Interview Audit
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            Target Designation: <strong style={{ color: 'var(--text-main)' }}>{targetRole}</strong> • Session Duration: <strong style={{ color: 'var(--text-main)' }}>{formatTimer(durationSeconds)}</strong>
          </p>
        </div>

        {/* Overall Score Circle Indicator */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '105px', height: '105px', position: 'relative', margin: '0 auto' }}>
            <svg width="105" height="105" viewBox="0 0 36 36">
              <path stroke="rgba(0,0,0,0.04)" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path 
                stroke="var(--accent-emerald)" 
                strokeWidth="3.2" 
                strokeDasharray={`${overallScore}, 100`} 
                strokeLinecap="round" 
                fill="none" 
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                style={{ filter: 'drop-shadow(0 0 6px var(--accent-emerald))' }}
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{overallScore}%</span>
              <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginTop: '2px' }}>OVERALL</span>
            </div>
          </div>
          <span className="badge badge-emerald" style={{ marginTop: '0.8rem', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
            {overallScore >= 80 ? 'Placement Ready' : overallScore >= 65 ? 'Good Progress' : 'Needs Practice'}
          </span>
        </div>
      </div>

      {/* Domain Metrics Grid */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Competency Audit Breakdown</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {[
            { label: 'Technical Domain Knowledge', score: scorecard.technicalRating || 75, color: 'var(--primary-light)' },
            { label: 'Communication & Structure', score: scorecard.communicationRating || 70, color: 'var(--accent-purple)' },
            { label: 'Problem Solving & Logic', score: scorecard.problemSolvingRating || 72, color: 'var(--accent-cyan)' },
            { label: 'STAR Framework Adherence', score: scorecard.starMethodRating || 68, color: 'var(--accent-emerald)' }
          ].map((m, idx) => (
            <div key={idx} style={{ background: 'rgba(0,0,0,0.01)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.6rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{m.label}</span>
                <strong style={{ fontWeight: 800, color: m.color }}>{m.score}%</strong>
              </div>
              <div style={{ height: '7px', background: 'rgba(0,0,0,0.04)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${m.score}%`, height: '100%', background: m.color, borderRadius: '4px', boxShadow: `0 2px 4px rgba(0,0,0,0.05)` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.8rem' }}>
        {/* Strengths */}
        <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--accent-emerald)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
            <CheckCircle2 size={18} color="var(--accent-emerald)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Demonstrated Strengths</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {(scorecard.strengths || ["Demonstrated good fundamental grasp"]).map((s, idx) => (
              <div key={idx} style={{ 
                fontSize: '0.86rem', 
                color: 'var(--text-main)', 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '0.6rem',
                lineHeight: '1.4'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-emerald)', marginTop: '6px', flexShrink: 0 }} />
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Areas */}
        <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--accent-amber)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
            <AlertTriangle size={18} color="var(--accent-amber)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Actionable Growth Areas</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {(scorecard.weaknesses || ["Practice elaborate responses"]).map((w, idx) => (
              <div key={idx} style={{ 
                fontSize: '0.86rem', 
                color: 'var(--text-main)', 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '0.6rem',
                lineHeight: '1.4'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-amber)', marginTop: '6px', flexShrink: 0 }} />
                <span>{w}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Curated BTech Study Recommendations */}
      <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--primary-light)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
          <BookOpen size={18} color="var(--primary-light)" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Placement Resource Matrix</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {(scorecard.studyRecommendations || []).map((rec, idx) => (
            <div key={idx} style={{ 
              background: 'rgba(99,102,241,0.03)', 
              padding: '1.1rem 1.3rem', 
              borderRadius: '10px', 
              border: '1px solid rgba(99,102,241,0.12)', 
              fontSize: '0.85rem', 
              fontWeight: 600,
              lineHeight: '1.4',
              color: 'var(--text-main)'
            }}>
              💡 {rec}
            </div>
          ))}
        </div>
      </div>

      {/* Transcript Replay */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Dialogue Log Transcript</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
          {(transcript || []).map((turn, idx) => (
            <div key={idx} style={{ 
              background: 'rgba(0,0,0,0.01)', 
              padding: '1.5rem', 
              borderRadius: '14px', 
              border: '1px solid rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem'
            }}>
              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--primary)' }}>
                Q{idx + 1}: "{turn.question}"
              </div>

              <div style={{ 
                background: 'rgba(255,255,255,0.85)', 
                padding: '1rem', 
                borderRadius: '8px', 
                fontSize: '0.88rem', 
                color: 'var(--text-main)', 
                lineHeight: '1.5',
                borderLeft: '2px solid rgba(0,0,0,0.08)'
              }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>Your Response:</span> "{turn.candidateAnswer}"
              </div>

              {turn.eval && (
                <div style={{ 
                  fontSize: '0.84rem', 
                  color: 'var(--text-muted)', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '0.4rem',
                  paddingLeft: '0.2rem'
                }}>
                  <div>
                    Grader Score: <strong style={{ color: 'var(--accent-emerald)', fontSize: '0.9rem' }}>{turn.eval.score} / 100</strong> 
                    <span style={{ margin: '0 0.8rem', color: 'rgba(0,0,0,0.08)' }}>|</span> 
                    Depth: <strong style={{ color: 'var(--text-main)' }}>{turn.eval.technicalDepth}</strong>
                  </div>
                  <div style={{ lineHeight: '1.4' }}>Feedback: {turn.eval.feedback}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
