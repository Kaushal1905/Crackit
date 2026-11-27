import React from 'react';
import { Sparkles, User, Settings, LogOut, LogIn, Cpu, GraduationCap } from 'lucide-react';

export function Navbar({ currentUser, onOpenAuth, onLogout, onOpenSettings, activeTab, setActiveTab }) {
  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.65)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(99, 102, 241, 0.12)',
      padding: '0.9rem 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)'
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => setActiveTab('dashboard')} 
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
      >
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, var(--primary), var(--accent-purple))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(99, 102, 241, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          animation: 'pulse-glow 3s infinite ease-in-out'
        }}>
          <Cpu size={24} color="#ffffff" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #0f172a, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Crackit
            </span>
            <span style={{ fontSize: '1.15rem' }}>🎯</span>
            <span className="badge badge-indigo" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem', border: '1px solid rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.06)' }}>BTech AI</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.03em', fontWeight: 600 }}>Mock karo, Crack karo.</p>
        </div>
      </div>

      {/* Actions / User Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          className="btn-secondary" 
          onClick={onOpenSettings}
          style={{ 
            padding: '0.5rem 1rem', 
            fontSize: '0.82rem', 
            background: 'rgba(255, 255, 255, 0.8)',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            borderRadius: '8px'
          }}
          title="API & Voice Settings"
        >
          <Settings size={14} style={{ animation: 'spin 8s linear infinite', color: 'var(--text-muted)' }} />
          <span>Settings</span>
        </button>

        {currentUser ? (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.8rem', 
            background: 'rgba(255, 255, 255, 0.7)', 
            padding: '0.4rem 0.9rem', 
            borderRadius: 'var(--radius-full)', 
            border: '1px solid rgba(99, 102, 241, 0.15)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)'
          }}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: 'rgba(99,102,241,0.05)',
                border: '1px solid rgba(99, 102, 241, 0.2)'
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>{currentUser.name}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <GraduationCap size={10} />
                {currentUser.branch ? currentUser.branch.split(' ')[0] : 'BTech'}
              </span>
            </div>
            <button 
              onClick={onLogout} 
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem', marginLeft: '0.4rem', display: 'flex', alignItems: 'center' }}
              title="Sign Out"
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-rose)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <LogOut size={14} />
            </button>
          </div>
        ) : (
          <button className="btn-primary" onClick={onOpenAuth} style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem', borderRadius: '8px' }}>
            <LogIn size={14} />
            <span>Terminal Login</span>
          </button>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}
