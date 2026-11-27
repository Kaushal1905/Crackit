import React from 'react';
import { Sparkles, User, Settings, LogOut, LogIn, Cpu, GraduationCap, Menu, X, BookOpen } from 'lucide-react';

export function Navbar({ 
  currentUser, 
  onOpenAuth, 
  onLogout, 
  onOpenSettings, 
  activeTab, 
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen
}) {
  return (
    <header className="app-navbar" style={{
      background: 'rgba(255, 255, 255, 0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(99, 102, 241, 0.12)',
      padding: '0.75rem 1.8rem',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)'
    }}>
      {/* Brand & Mobile Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        {/* Mobile Hamburger Toggle Button */}
        <button
          className="navbar-mobile-toggle"
          onClick={() => setIsMobileOpen?.(!isMobileOpen)}
          aria-label={isMobileOpen ? "Close Menu" : "Open Menu"}
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('dashboard')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '11px',
            background: 'linear-gradient(135deg, var(--primary), var(--accent-purple))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            animation: 'pulse-glow 3s infinite ease-in-out',
            flexShrink: 0
          }}>
            <Cpu size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #0f172a, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Crackit
              </span>
              <span style={{ fontSize: '1.05rem' }}>🎯</span>
              <span className="badge badge-indigo navbar-btech-badge" style={{ fontSize: '0.62rem', padding: '0.12rem 0.45rem', border: '1px solid rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.06)' }}>BTech AI</span>
            </div>
            <p className="navbar-tagline" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.03em', fontWeight: 600 }}>Mock karo, Crack karo.</p>
          </div>
        </div>
      </div>

      {/* Actions / User Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
        {/* Guide / How to Use Button */}
        <button 
          className="btn-secondary navbar-action-btn" 
          onClick={() => setActiveTab('guide')}
          style={{ 
            padding: '0.45rem 0.85rem', 
            fontSize: '0.8rem', 
            background: activeTab === 'guide' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.85)',
            border: activeTab === 'guide' ? '1px solid var(--primary-light)' : '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '8px',
            color: activeTab === 'guide' ? 'var(--primary)' : 'var(--text-main)',
            fontWeight: activeTab === 'guide' ? 700 : 500
          }}
          title="Placement Guide & How to Use"
        >
          <BookOpen size={14} color={activeTab === 'guide' ? 'var(--primary)' : 'var(--text-muted)'} />
          <span className="navbar-btn-text">Guide</span>
        </button>

        {/* Settings Button */}
        <button 
          className="btn-secondary navbar-action-btn" 
          onClick={onOpenSettings}
          style={{ 
            padding: '0.45rem 0.85rem', 
            fontSize: '0.8rem', 
            background: activeTab === 'settings' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.85)',
            border: activeTab === 'settings' ? '1px solid var(--primary-light)' : '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '8px',
            color: activeTab === 'settings' ? 'var(--primary)' : 'var(--text-main)',
            fontWeight: activeTab === 'settings' ? 700 : 500
          }}
          title="API & Voice Settings"
        >
          <Settings size={14} style={{ animation: 'spin 8s linear infinite', color: 'var(--text-muted)' }} />
          <span className="navbar-btn-text">Settings</span>
        </button>

        {currentUser ? (
          <div className="navbar-user-card" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.6rem', 
            background: 'rgba(255, 255, 255, 0.85)', 
            padding: '0.35rem 0.75rem', 
            borderRadius: 'var(--radius-full)', 
            border: '1px solid rgba(99, 102, 241, 0.15)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)'
          }}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              style={{ 
                width: '28px', 
                height: '28px', 
                borderRadius: '50%', 
                background: 'rgba(99,102,241,0.05)',
                border: '1px solid rgba(99, 102, 241, 0.2)'
              }}
            />
            <div className="navbar-user-info" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.2 }}>{currentUser.name}</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <GraduationCap size={10} />
                {currentUser.branch ? currentUser.branch.split(' ')[0] : 'BTech'}
              </span>
            </div>
            <button 
              onClick={onLogout} 
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem', marginLeft: '0.2rem', display: 'flex', alignItems: 'center' }}
              title="Sign Out"
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-rose)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <LogOut size={13} />
            </button>
          </div>
        ) : (
          <button className="btn-primary" onClick={onOpenAuth} style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem', borderRadius: '8px' }}>
            <LogIn size={13} />
            <span>Login</span>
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
