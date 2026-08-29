import React, { useState, useEffect } from 'react';
import { History, Video, Clock, Award, ChevronRight, Trash2 } from 'lucide-react';
import { dbService } from '../db/database';

export function HistoryView({ currentUser, onSelectSession }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSessions() {
      const userId = currentUser ? currentUser.id : 'guest';
      const list = await dbService.getUserSessions(userId);
      setSessions(list);
      setLoading(false);
    }
    loadSessions();
  }, [currentUser]);

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Audit Logs Archives</h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Review your past AI mock interviews, detailed scorecards, and historical placement audits.
        </p>
      </div>

      {loading ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <History className="animate-pulse" size={28} color="var(--primary-light)" style={{ animation: 'pulse 1.5s infinite' }} />
          <p style={{ marginTop: '1rem', fontWeight: 600 }}>Loading archives...</p>
        </div>
      ) : sessions.length === 0 ? (
        <div className="glass-card" style={{ 
          padding: '4rem 2rem', 
          textAlign: 'center', 
          color: 'var(--text-muted)',
          border: '1px dashed rgba(0, 0, 0, 0.08)'
        }}>
          <History size={36} color="var(--text-dim)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--text-main)', fontWeight: 700 }}>No Historical Logs Saved</h3>
          <p style={{ fontSize: '0.82rem', marginTop: '0.4rem', maxWidth: '300px', margin: '0.4rem auto 0 auto', lineHeight: '1.4' }}>
            Complete a mock interview session to automatically save your performance report here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {sessions.map(sess => (
            <div
              key={sess.id}
              className="glass-card glass-card-interactive"
              onClick={() => onSelectSession(sess)}
              style={{
                padding: '1.4rem 1.6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                borderLeft: '3px solid var(--primary-light)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flex: 1, minWidth: '280px' }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  background: 'rgba(99,102,241,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                  flexShrink: 0
                }}>
                  <Video size={24} color="var(--primary-light)" />
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 750, color: 'var(--text-main)' }}>{sess.branch}</h3>
                    <span className="badge badge-indigo" style={{ fontSize: '0.62rem', padding: '0.15rem 0.5rem' }}>{sess.interviewType}</span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Clock size={12} /> {new Date(sess.createdAt).toLocaleString()}
                    </span>
                    <span>•</span>
                    <span>Role: {sess.targetRole}</span>
                    <span>•</span>
                    <span>{sess.mode === 'voice' ? '🎙️ Voice Feed' : '💬 Keyboard'}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    fontSize: '1.4rem', 
                    fontWeight: 900, 
                    color: 'var(--primary)',
                    textShadow: '0 2px 4px rgba(79, 70, 229, 0.1)'
                  }}>
                    {sess.overallScore}%
                  </div>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Score</span>
                </div>
                <ChevronRight size={20} color="var(--text-dim)" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
