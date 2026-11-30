import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Mail, 
  User, 
  GraduationCap, 
  Briefcase, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  School, 
  Calendar,
  ShieldCheck,
  Video,
  FileText
} from 'lucide-react';
import { dbService } from '../db/database';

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

export function AuthPage({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [settings, setSettings] = useState({ googleClientId: '', enableGoogleSandbox: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    branch: 'Computer Science & Engineering',
    year: 'Final Year (4th)',
    targetRole: 'Software Development Engineer (SDE-1)'
  });

  // Simulated Google Account (for local testing when sandbox enabled)
  const [googleAccount] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.btech@gmail.com',
    picture: 'https://lh3.googleusercontent.com/a/ACg8ocI8v14Q-avatar-google=s96-c',
    branch: 'Computer Science & Engineering',
    targetRole: 'Software Development Engineer (SDE-1)'
  });

  useEffect(() => {
    const currentSettings = dbService.getSettings();
    setSettings(currentSettings);
  }, []);

  // Initialize Google Identity Services (GIS) button
  useEffect(() => {
    let checkInterval;
    
    if (!settings.enableGoogleSandbox && settings.googleClientId) {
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
                  const user = await dbService.loginWithGoogle({
                    name: payload.name || payload.email.split('@')[0],
                    email: payload.email,
                    picture: payload.picture,
                    googleId: payload.sub,
                    branch: formData.branch,
                    targetRole: formData.targetRole,
                    isSandbox: false
                  });
                  onAuthSuccess(user);
                } else {
                  throw new Error('Could not retrieve profile information from Google credential.');
                }
              } catch (err) {
                setError(err.message || 'Google authentication failed.');
              } finally {
                setLoading(false);
              }
            }
          });

          setTimeout(() => {
            const btnContainer = document.getElementById("auth-page-google-btn");
            if (btnContainer && window.google?.accounts?.id) {
              btnContainer.innerHTML = '';
              window.google.accounts.id.renderButton(btnContainer, {
                theme: "filled_blue",
                size: "large",
                width: 320,
                text: isLogin ? "continue_with" : "signup_with",
                shape: "rectangular"
              });
            }
          }, 100);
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
        }, 150);
      }
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, [settings.enableGoogleSandbox, settings.googleClientId, isLogin]);

  const handleGoogleSandboxClick = async () => {
    setLoading(true);
    setError('');
    try {
      const user = await dbService.loginWithGoogle({
        name: googleAccount.name,
        email: googleAccount.email,
        picture: googleAccount.picture,
        googleId: 'sandbox_123',
        branch: formData.branch || googleAccount.branch,
        targetRole: formData.targetRole || googleAccount.targetRole,
        isSandbox: true
      });
      onAuthSuccess(user);
    } catch (e) {
      setError(e.message || 'Sandbox sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        if (!formData.email.trim()) throw new Error('Please enter your email address');
        if (!formData.password) throw new Error('Please enter your password');

        const user = await dbService.loginUser(formData.email, formData.password);
        onAuthSuccess(user);
      } else {
        if (!formData.name.trim()) throw new Error('Please enter your full name');
        if (!formData.email.trim() || !formData.email.includes('@')) throw new Error('Please enter a valid email address');
        if (!formData.password || formData.password.length < 4) throw new Error('Password must be at least 4 characters long');
        if (!formData.college.trim()) throw new Error('Please enter your college/university name');

        const user = await dbService.registerUser(formData);
        onAuthSuccess(user);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleContinueAsGuest = () => {
    const guestUser = {
      id: 'guest_' + Date.now(),
      name: 'Guest Engineer',
      email: 'guest@crackit.local',
      branch: 'Computer Science & Engineering',
      targetRole: 'Software Development Engineer (SDE-1)',
      year: 'Final Year (4th)',
      college: 'Autonomous Tech Institute',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=GuestCandidate`
    };
    dbService.setCurrentUser(guestUser);
    onAuthSuccess(guestUser);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      position: 'relative',
      background: 'var(--bg-dark)'
    }}>
      {/* Background Neon Gradient Elements */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '15%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'rgba(99, 102, 241, 0.08)',
        filter: 'blur(90px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '15%',
        width: '380px',
        height: '380px',
        borderRadius: '50%',
        background: 'rgba(139, 92, 246, 0.07)',
        filter: 'blur(100px)',
        pointerEvents: 'none'
      }} />

      {/* Main Container */}
      <div style={{
        width: '100%',
        maxWidth: '1050px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
        gap: '2.5rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2
      }}>

        {/* Left Side: Brand Identity & Feature Highlights */}
        <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem', padding: '1rem' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, var(--primary), var(--accent-purple))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              animation: 'pulse-glow 3s infinite ease-in-out'
            }}>
              <Cpu size={26} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '1.9rem', fontWeight: 900, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #0f172a, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Crackit
                </span>
                <span style={{ fontSize: '1.4rem' }}>🎯</span>
                <span className="badge badge-indigo" style={{ fontSize: '0.7rem' }}>BTech AI</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Mock karo, Crack karo.</p>
            </div>
          </div>

          <div>
            <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', fontWeight: 800, lineHeight: '1.25', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              Your AI-Powered <span style={{ background: 'linear-gradient(to right, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Placement Grilling</span> Companion
            </h1>
            <p style={{ fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Built specifically for engineering students. Drill live mock interviews, audit your resume for ATS screening gates, and receive instant performance metrics tailored to your college placements.
            </p>
          </div>

          {/* Quick Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255, 255, 255, 0.65)', padding: '0.85rem 1.1rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(79, 70, 229, 0.08)', borderRadius: '8px' }}>
                <Video size={18} color="var(--primary)" />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>Live AI Mock Interviews</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Speech-synthesized technical & HR grilling sessions.</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255, 255, 255, 0.65)', padding: '0.85rem 1.1rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.08)', borderRadius: '8px' }}>
                <FileText size={18} color="var(--accent-emerald)" />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>ATS Resume Scanner</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Instant keyword gaps extraction and ATS score audits.</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255, 255, 255, 0.65)', padding: '0.85rem 1.1rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(139, 92, 246, 0.08)', borderRadius: '8px' }}>
                <ShieldCheck size={18} color="var(--accent-purple)" />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>7 Engineering Branches</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Branch-specific questions across CSE, IT, ECE, EEE, Mech, Civil & AI.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Card */}
        <div className="glass-card page-enter" style={{
          padding: '2.4rem 2rem',
          background: 'rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 40px -10px rgba(0, 0, 0, 0.08), 0 0 25px rgba(99, 102, 241, 0.05)',
          border: '1px solid rgba(99, 102, 241, 0.18)',
          width: '100%'
        }}>
          {/* Tab Selector: Login vs Sign Up */}
          <div style={{
            display: 'flex',
            background: 'rgba(0, 0, 0, 0.03)',
            padding: '0.25rem',
            borderRadius: '10px',
            marginBottom: '1.8rem',
            border: '1px solid var(--border-glass)'
          }}>
            <button
              type="button"
              onClick={() => { setIsLogin(true); setError(''); }}
              style={{
                flex: 1,
                padding: '0.65rem',
                borderRadius: '8px',
                border: 'none',
                background: isLogin ? 'var(--primary-light)' : 'transparent',
                color: isLogin ? '#ffffff' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsLogin(false); setError(''); }}
              style={{
                flex: 1,
                padding: '0.65rem',
                borderRadius: '8px',
                border: 'none',
                background: !isLogin ? 'var(--primary-light)' : 'transparent',
                color: !isLogin ? '#ffffff' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              Create Account
            </button>
          </div>

          <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {isLogin ? 'Welcome Back to Crackit' : 'Create Student Profile'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              {isLogin 
                ? 'Sign in to access your interview scorecards & history' 
                : 'Setup your engineering profile for personalized AI mock grilling'}
            </p>
          </div>

          {error && (
            <div style={{
              background: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.25)',
              color: '#e11d48',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          {/* Google Sign-In Container */}
          {!settings.enableGoogleSandbox ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.2rem', minHeight: '44px' }}>
              <div id="auth-page-google-btn"></div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGoogleSandboxClick}
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                background: '#ffffff',
                color: 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                marginBottom: '1.2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.59H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.41l3.99-3.14z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.14c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
              <span>{isLogin ? 'Continue with Google' : 'Sign up with Google'}</span>
            </button>
          )}

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {isLogin ? 'OR EMAIL & PASSWORD' : 'OR FILL CANDIDATE PROFILE'}
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-glass)' }} />
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {!isLogin && (
              <div className="form-group" style={{ marginBottom: 0 }}>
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

            <div className="form-group" style={{ marginBottom: 0 }}>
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

            <div className="form-group" style={{ marginBottom: 0 }}>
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

            {/* Additional Candidate Info in Sign Up mode */}
            {!isLogin && (
              <>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">College / University</label>
                  <div style={{ position: 'relative' }}>
                    <School size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                    <input
                      type="text"
                      className="form-input"
                      style={{ paddingLeft: '2.4rem' }}
                      placeholder="e.g. IIT Bombay / State Technical University"
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      required={!isLogin}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Branch</label>
                    <select
                      className="form-select"
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    >
                      <option value="Computer Science & Engineering">CSE</option>
                      <option value="Information Technology (IT)">IT</option>
                      <option value="Electronics & Communication Engineering (ECE)">ECE</option>
                      <option value="Electrical & Electronics Engineering (EEE)">EEE</option>
                      <option value="Artificial Intelligence & Data Science">AI & DS</option>
                      <option value="Mechanical Engineering">Mech</option>
                      <option value="Civil Engineering">Civil</option>
                    </select>
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Year / Status</label>
                    <select
                      className="form-select"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    >
                      <option value="Final Year (4th)">Final Year (4th)</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="Recent Graduate">Recent Graduate</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Target Role Preference</label>
                  <div style={{ position: 'relative' }}>
                    <Briefcase size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
                    <select
                      className="form-select"
                      style={{ paddingLeft: '2.4rem' }}
                      value={formData.targetRole}
                      onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                    >
                      <option value="Software Development Engineer (SDE-1)">Software Development Engineer (SDE-1)</option>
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

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '0.85rem',
                fontSize: '0.95rem',
                borderRadius: '8px',
                marginTop: '0.6rem'
              }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : (isLogin ? 'Sign In to Crackit' : 'Create Account & Enter Console')}
            </button>
          </form>

          {/* Toggle Login / Register */}
          <div style={{ textAlign: 'center', marginTop: '1.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {isLogin ? "New to Crackit? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              style={{ background: 'none', border: 'none', color: 'var(--primary-light)', fontWeight: 700, cursor: 'pointer' }}
            >
              {isLogin ? 'Create Account' : 'Sign In'}
            </button>
          </div>

          {/* Guest Access Alternative */}
          <div style={{ textAlign: 'center', marginTop: '1rem', borderTop: '1px solid var(--border-glass)', paddingTop: '0.8rem' }}>
            <button
              type="button"
              onClick={handleContinueAsGuest}
              style={{ background: 'none', border: 'none', color: 'var(--text-dim)', fontSize: '0.78rem', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Want to test first? Continue as Guest →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
