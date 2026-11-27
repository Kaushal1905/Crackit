import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, User, GraduationCap, Briefcase, Sparkles, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { dbService } from '../db/database';

// Decode JSON Web Tokens returned by Google Identity Services OAuth callback
function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Failed to decode JWT:', e);
    return null;
  }
}

export function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [settings, setSettings] = useState({ googleClientId: '', enableGoogleSandbox: true });

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    branch: 'Computer Science & Engineering',
    year: 'Final Year (4th)',
    targetRole: 'Software Development Engineer (SDE-1)'
  });

  // Google Simulated Account State
  const [googleAccount, setGoogleAccount] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.btech@gmail.com',
    picture: 'https://lh3.googleusercontent.com/a/ACg8ocI8v14Q-avatar-google=s96-c',
    branch: 'Computer Science & Engineering',
    targetRole: 'Software Development Engineer (SDE-1)'
  });

  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch settings when the modal is opened
  useEffect(() => {
    if (isOpen) {
      setSettings(dbService.getSettings());
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const user = await dbService.loginUser(formData.email, formData.password);
        onAuthSuccess(user);
      } else {
        if (!formData.name.trim()) throw new Error('Please enter your full name');
        if (!formData.email.trim()) throw new Error('Please enter a valid email address');
        if (formData.password.length < 4) throw new Error('Password must be at least 4 characters long');

        const user = await dbService.registerUser(formData);
        onAuthSuccess(user);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  // Google Auth Handlers
  const handleGoogleSelectAccount = async (acct) => {
    setLoading(true);
    setError('');
    try {
      const user = await dbService.loginWithGoogle({
        name: acct.name,
        email: acct.email,
        picture: acct.picture,
        googleId: acct.googleId || '',
        branch: acct.branch || formData.branch,
        targetRole: acct.targetRole || formData.targetRole,
        isSandbox: settings.enableGoogleSandbox
      });
      onAuthSuccess(user);
      setShowGooglePrompt(false);
      onClose();
    } catch (e) {
      setError(e.message || 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomGoogleSubmit = async (e) => {
    e.preventDefault();
    if (!customGoogleEmail || !customGoogleEmail.includes('@')) {
      setError('Please enter a valid Gmail address.');
      return;
    }
    const nameFromEmail = customGoogleEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    await handleGoogleSelectAccount({
      name: nameFromEmail,
      email: customGoogleEmail,
      picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nameFromEmail)}`
    });
  };

  // Google Identity Services (GIS) Button Initialization
  useEffect(() => {
    let checkInterval;
    
    if (isOpen && !settings.enableGoogleSandbox && settings.googleClientId) {
      const initGoogle = () => {
        if (window.google?.accounts?.id) {
          window.google.accounts.id.initialize({
            client_id: settings.googleClientId,
            callback: async (response) => {
              setLoading(true);
              setError('');
              try {
                const payload = decodeJwt(response.credential);
                if (payload && payload.email) {
                  await handleGoogleSelectAccount({
                    name: payload.name || payload.email.split('@')[0],
                    email: payload.email,
                    picture: payload.picture,
                    googleId: payload.sub
                  });
                } else {
                  throw new Error('Could not retrieve profile information from Google credential.');
                }
              } catch (err) {
                setError(err.message || 'Real Google authentication failed.');
              } finally {
                setLoading(false);
              }
            }
          });

          // Wait a layout tick for the target container to be rendered in the DOM
          setTimeout(() => {
            const btnContainer = document.getElementById("real-google-signin-btn");
            if (btnContainer && window.google?.accounts?.id) {
              window.google.accounts.id.renderButton(btnContainer, {
                theme: "filled_blue",
                size: "large",
                width: 380,
                text: "continue_with",
                shape: "rectangular"
              });
            }
          }, 80);
        }
      };

      if (window.google?.accounts?.id) {
        initGoogle();
      } else {
        checkInterval = setInterval(() => {
          if (window.google?.accounts?.id) {
            initGoogle();
            clearInterval(checkInterval);
          }
        }, 100);
      }
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, [isOpen, settings.enableGoogleSandbox, settings.googleClientId]);

  // UNCONDITIONAL Early Return for closed state (placed below all hook declarations)
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 8, 15, 0.85)',
      backdropFilter: 'blur(14px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      {/* Main Container */}
      <div className="glass-card" style={{ width: '100%', maxWidth: '480px', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--accent-purple))',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.8rem',
            boxShadow: '0 4px 20px var(--primary-glow)'
          }}>
            <Sparkles size={24} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>
            {isLogin ? 'Welcome Back to Crackit 🎯' : 'Create BTech Student Profile'}
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            {isLogin ? 'Sign in to access your interview scorecards & history' : 'Tailor AI mock interviews to your engineering branch'}
          </p>
        </div>

        {error && (
          <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', color: '#fecdd3', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Google Authentication Button */}
        {!settings.enableGoogleSandbox ? (
          settings.googleClientId ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.2rem', minHeight: '44px' }}>
              <div id="real-google-signin-btn"></div>
            </div>
          ) : (
            <div style={{ 
              background: 'rgba(239, 68, 68, 0.08)', 
              border: '1px solid rgba(239, 68, 68, 0.2)', 
              padding: '0.8rem', 
              borderRadius: 'var(--radius-sm)', 
              color: '#fca5a5', 
              fontSize: '0.8rem', 
              marginBottom: '1.2rem',
              textAlign: 'center'
            }}>
              Google OAuth Client ID Missing. Configure it in Settings.
            </div>
          )
        ) : (
          <button
            type="button"
            onClick={() => handleGoogleSelectAccount(googleAccount)}
            style={{
              width: '100%',
              padding: '0.8rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.06)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'var(--transition-fast)',
              marginBottom: '1.2rem'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'}
          >
            {/* Google Colored Logo */}
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            <span>Continue with Google (Sandbox)</span>
          </button>
        )}

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>OR EMAIL</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
        </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                    <input
                      type="text"
                      className="form-input"
                      style={{ paddingLeft: '2.4rem' }}
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                  <input
                    type="email"
                    className="form-input"
                    style={{ paddingLeft: '2.4rem' }}
                    placeholder="student@college.edu.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                  <input
                    type="password"
                    className="form-input"
                    style={{ paddingLeft: '2.4rem' }}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <>
                  <div className="form-group">
                    <label className="form-label">Engineering Branch</label>
                    <div style={{ position: 'relative' }}>
                      <GraduationCap size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                      <select
                        className="form-select"
                        style={{ paddingLeft: '2.4rem' }}
                        value={formData.branch}
                        onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      >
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
                    <label className="form-label">Target Role Preference</label>
                    <div style={{ position: 'relative' }}>
                      <Briefcase size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                      <select
                        className="form-select"
                        style={{ paddingLeft: '2.4rem' }}
                        value={formData.targetRole}
                        onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                      >
                        <option value="Software Development Engineer (SDE-1)">Software Engineer (SDE-1)</option>
                        <option value="Frontend / Full Stack Engineer">Frontend / Full Stack Engineer</option>
                        <option value="Backend & Cloud Engineer">Backend & Cloud Engineer</option>
                        <option value="Data Scientist / AI Engineer">Data Scientist / AI Engineer</option>
                        <option value="Embedded Systems / VLSI Engineer">Embedded Systems / VLSI Engineer</option>
                        <option value="Core Mechanical Design Engineer">Core Mechanical Design Engineer</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }} disabled={loading}>
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account & Start')}
              </button>
            </form>

            {/* Toggle Login/Register */}
            <div style={{ textAlign: 'center', marginTop: '1.2rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isLogin ? "Don't have an account? " : "Already registered? "}
              <button
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                style={{ background: 'none', border: 'none', color: 'var(--primary-light)', fontWeight: 600, cursor: 'pointer' }}
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </div>
      </div>
    </div>
  );
}
