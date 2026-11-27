import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertTriangle, Sparkles, ArrowRight, RefreshCw, Cpu, Layers } from 'lucide-react';
import { resumeParser } from '../services/resumeParser';
import { dbService } from '../db/database';

export function ResumeScannerView({ onStartInterviewWithResume }) {
  const [file, setFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [useTextInput, setUseTextInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [parsedResult, setParsedResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setError('');
    setLoading(true);

    try {
      const extractedText = await resumeParser.extractTextFromPDF(uploadedFile);
      if (!extractedText || extractedText.trim().length < 30) {
        throw new Error('Could not extract text from this file. Please paste the resume text directly using the text tab.');
      }
      setRawText(extractedText);
      const result = resumeParser.parseResumeText(extractedText);
      setParsedResult(result);
      await dbService.saveResume({ filename: uploadedFile.name, rawText: extractedText, parsedData: result, atsScore: result.atsScore });
    } catch (err) {
      setError(err.message || 'Error parsing resume file.');
    } finally {
      setLoading(false);
    }
  };

  const handleTextSubmit = async () => {
    if (!rawText.trim() || rawText.trim().length < 30) {
      setError('Please paste at least 30 characters of resume content.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const result = resumeParser.parseResumeText(rawText);
      setParsedResult(result);
      await dbService.saveResume({ filename: 'Pasted_Resume_Content.txt', rawText, parsedData: result, atsScore: result.atsScore });
    } catch (err) {
      setError('Error analyzing resume text.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '2.2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.2rem' }}>
        <div>
          <div className="badge badge-emerald" style={{ marginBottom: '0.5rem', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
            <Sparkles size={12} style={{ color: 'var(--accent-emerald)' }} /> BTech ATS Parser & Auditor
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Resume Auditing Terminal</h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Perform a digital audit on your BTech resume to scan technical keywords, CGPA, and placement readiness.
          </p>
        </div>

        {/* Input Mode Switcher */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.65)', padding: '0.2rem', borderRadius: '10px', border: '1px solid var(--border-glass)' }}>
          <button
            onClick={() => setUseTextInput(false)}
            style={{
              padding: '0.5rem 1.2rem',
              borderRadius: '8px',
              border: 'none',
              background: !useTextInput ? 'var(--primary-light)' : 'transparent',
              color: !useTextInput ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            Upload PDF Document
          </button>
          <button
            onClick={() => setUseTextInput(true)}
            style={{
              padding: '0.5rem 1.2rem',
              borderRadius: '8px',
              border: 'none',
              background: useTextInput ? 'var(--primary-light)' : 'transparent',
              color: useTextInput ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          >
            Paste Text Log
          </button>
        </div>
      </div>

      {/* Upload Zone & Scanner */}
      {!useTextInput ? (
        <div 
          className="glass-card scan-grid" 
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            border: loading ? '2px solid var(--accent-cyan)' : '2px dashed rgba(99, 102, 241, 0.25)',
            background: loading ? 'rgba(8, 145, 178, 0.03)' : 'rgba(99, 102, 241, 0.01)',
            cursor: loading ? 'default' : 'pointer',
            transition: 'all 0.3s ease'
          }}
          onClick={() => { if (!loading) document.getElementById('resume-file-input').click() }}
        >
          <input 
            type="file" 
            id="resume-file-input" 
            accept=".pdf,.txt" 
            style={{ display: 'none' }} 
            onChange={handleFileUpload} 
            disabled={loading}
          />
          {loading && <div className="scan-laser" />}
          
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'rgba(99, 102, 241, 0.08)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.2rem',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            animation: loading ? 'pulse 1s infinite alternate' : 'none'
          }}>
            <Upload size={28} color="var(--primary-light)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            {file ? file.name : 'Click to Upload Resume (PDF / TXT)'}
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {loading ? 'Laser grid scanner sweeping content...' : 'Compatible with standard placement templates up to 10MB'}
          </p>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '1.8rem', position: 'relative' }}>
          {loading && <div className="scan-laser" />}
          <label className="form-label" style={{ marginBottom: '0.6rem', display: 'block' }}>Paste Resume Plain Text</label>
          <textarea
            className="form-textarea"
            rows={8}
            placeholder="Paste your BTech resume text here (Education, Technical Skills, Projects, Experience)..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            disabled={loading}
          />
          <button className="btn-primary" onClick={handleTextSubmit} style={{ marginTop: '1.2rem', borderRadius: '8px' }} disabled={loading}>
            {loading ? 'Analyzing Log Text...' : 'Analyze Resume Text'}
          </button>
        </div>
      )}

      {error && (
        <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.2)', color: '#e11d48', padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', background: 'rgba(255, 255, 255, 0.5)' }}>
          <RefreshCw size={28} color="var(--accent-cyan)" style={{ animation: 'spin-rot 1.5s linear infinite' }} />
          <p style={{ marginTop: '1.2rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '0.02em' }}>EXTRACTING SKILL META-DATA & AUDITING ATS...</p>
        </div>
      )}

      {/* Parsed Result Display */}
      {parsedResult && !loading && (
        <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
          {/* Top Scorecard Banner */}
          <div className="glass-card" style={{ 
            padding: '2.2rem 2rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            flexWrap: 'wrap', 
            gap: '1.5rem', 
            background: 'linear-gradient(135deg, rgba(16,185,129,0.04) 0%, rgba(99,102,241,0.04) 100%)',
            border: '1px solid rgba(99,102,241,0.15)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {/* Score radial */}
              <div style={{ width: '85px', height: '85px', position: 'relative' }}>
                <svg width="85" height="85" viewBox="0 0 36 36">
                  <path stroke="rgba(0,0,0,0.04)" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path 
                    stroke={parsedResult.atsScore >= 75 ? 'var(--accent-emerald)' : 'var(--accent-amber)'} 
                    strokeWidth="3.2" 
                    strokeDasharray={`${parsedResult.atsScore}, 100`} 
                    strokeLinecap="round" 
                    fill="none" 
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                    style={{ filter: `drop-shadow(0 0 3px ${parsedResult.atsScore >= 75 ? 'var(--accent-emerald)' : 'var(--accent-amber)'})` }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{parsedResult.atsScore}</span>
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Score</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>ATS Optimization Matrix</h3>
                  <span className={`badge ${parsedResult.atsScore >= 75 ? 'badge-emerald' : 'badge-amber'}`} style={{ fontSize: '0.65rem' }}>
                    {parsedResult.atsScore >= 75 ? 'Placement Ready' : 'Refinement Advised'}
                  </span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Discipline Category: <strong style={{ color: 'var(--text-main)' }}>{parsedResult.detectedBranch}</strong> • Extracted CGPA: <strong style={{ color: 'var(--text-main)' }}>{parsedResult.cgpa}</strong>
                </p>
              </div>
            </div>

            <button className="btn-primary" onClick={() => onStartInterviewWithResume(parsedResult)} style={{ borderRadius: '10px' }}>
              <span>Start Tailored AI Mock</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Grid Breakdown: Extracted Skills & Projects */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem' }}>
            {/* Technical Skills Card */}
            <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--primary-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
                <Cpu size={18} color="var(--primary-light)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Extracted Tech Skills ({parsedResult.allSkills.length})</h3>
              </div>

              {parsedResult.allSkills.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No standard tech keywords detected.</p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {parsedResult.allSkills.map((sk, idx) => (
                    <span key={idx} className="badge badge-indigo" style={{ fontSize: '0.76rem', padding: '0.35rem 0.75rem', background: 'rgba(99, 102, 241, 0.04)' }}>
                      {sk}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Extracted Projects Card */}
            <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--accent-purple)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
                <Layers size={18} color="var(--accent-purple)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Extracted Projects & Highlights</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {parsedResult.projects.map((proj, idx) => (
                  <div key={idx} style={{ 
                    background: 'rgba(0,0,0,0.01)', 
                    padding: '0.8rem 1rem', 
                    borderRadius: '8px', 
                    border: '1px solid rgba(0,0,0,0.03)', 
                    fontSize: '0.85rem', 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: '0.6rem',
                    lineHeight: '1.4'
                  }}>
                    <CheckCircle2 size={14} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{proj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ATS Improvement Suggestions */}
          <div className="glass-card" style={{ padding: '1.8rem', borderLeft: '3px solid var(--accent-amber)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-main)' }}>ATS Core Improvement Recommendations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {parsedResult.suggestions.map((sug, idx) => (
                <div key={idx} style={{ 
                  fontSize: '0.88rem', 
                  color: 'var(--text-muted)', 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '0.6rem',
                  lineHeight: '1.4'
                }}>
                  <div style={{ 
                    width: '6px', 
                    height: '6px', 
                    borderRadius: '50%', 
                    background: 'var(--accent-amber)', 
                    marginTop: '6px', 
                    flexShrink: 0,
                    boxShadow: '0 0 6px var(--accent-amber)' 
                  }} />
                  <span>{sug}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin-rot {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
