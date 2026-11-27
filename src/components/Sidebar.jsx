import React from 'react';
import { LayoutDashboard, FileText, Video, History, BookOpen, ShieldCheck, X } from 'lucide-react';

export function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'scanner', label: 'Resume Scanner', icon: FileText, badge: 'ATS AI' },
    { id: 'setup', label: 'Mock Interview', icon: Video, badge: 'Live AI' },
    { id: 'history', label: 'Past Reports', icon: History, badge: null },
    { id: 'guide', label: 'How to Use', icon: BookOpen, badge: 'Guide' }
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isMobileOpen && (
        <div 
          className="sidebar-backdrop"
          onClick={() => setIsMobileOpen?.(false)}
        />
      )}

      <aside className={`app-sidebar ${isMobileOpen ? 'open' : ''}`}>
        {/* Mobile Header in Drawer */}
        <div className="sidebar-mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>Crackit</span>
            <span>🎯</span>
          </div>
          <button 
            className="sidebar-close-btn"
            onClick={() => setIsMobileOpen?.(false)}
            aria-label="Close Navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{ 
            fontSize: '0.68rem', 
            fontWeight: 800, 
            textTransform: 'uppercase', 
            letterSpacing: '0.12em', 
            color: 'var(--text-dim)', 
            padding: '0 0.8rem 0.6rem 0.8rem',
            borderBottom: '1px solid rgba(0, 0, 0, 0.04)',
            marginBottom: '0.3rem'
          }}>
            Control Center
          </p>
          
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`sidebar-btn ${isActive ? 'active' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.8rem 1rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: isActive 
                    ? 'linear-gradient(90deg, rgba(79, 70, 229, 0.08) 0%, rgba(147, 51, 234, 0.04) 100%)' 
                    : 'transparent',
                  boxShadow: isActive ? 'inset 0 0 10px rgba(99, 102, 241, 0.05)' : 'none',
                  borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  textAlign: 'left',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', transform: isActive ? 'translateX(2px)' : 'none', transition: 'transform 0.3s' }}>
                  <Icon size={18} color={isActive ? 'var(--primary)' : 'var(--text-muted)'} style={{ filter: isActive ? 'drop-shadow(0 0 2px rgba(79,70,229,0.2))' : 'none' }} />
                  <span>{item.label}</span>
                </div>
                
                {isActive && (
                  <span style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    boxShadow: '0 0 6px var(--primary)',
                    position: 'absolute',
                    right: '12px'
                  }} />
                )}

                {item.badge && !isActive && (
                  <span className={`badge ${item.id === 'guide' ? 'badge-purple' : 'badge-indigo'}`} style={{ 
                    fontSize: '0.6rem', 
                    padding: '0.12rem 0.45rem', 
                    background: item.id === 'guide' ? 'rgba(139, 92, 246, 0.08)' : 'rgba(99, 102, 241, 0.05)',
                    border: '1px solid rgba(99, 102, 241, 0.15)' 
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Engineering Discipline Badge Box */}
        <div className="glass-card sidebar-badge-card" style={{ 
          padding: '1.1rem 1rem', 
          marginTop: '1.5rem', 
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.04) 0%, rgba(99, 102, 241, 0.02) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.12)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.01)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <ShieldCheck size={16} color="#059669" />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>Placements Core Ready</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: '1.45' }}>
            Real-time AI grilling across CS, IT, ECE, EEE, Mech, Civil & Data Science domains.
          </p>
        </div>
      </aside>
    </>
  );
}
