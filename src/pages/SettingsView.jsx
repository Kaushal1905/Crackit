import React, { useState, useEffect } from 'react';
import { Sliders, Key, Volume2, Save, CheckCircle2, Shield } from 'lucide-react';
import { dbService } from '../db/database';

export function SettingsView() {
  const [settings, setSettings] = useState({
    geminiApiKey: '',
    voiceSpeed: 1,
    voicePitch: 1,
    autoPlayVoice: true,
    googleClientId: '',
    enableGoogleSandbox: true
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = dbService.getSettings();
    setSettings(s);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    dbService.saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Platform Settings</h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Configure API credentials, AI speech audio preferences, and database settings.
        </p>
      </div>

      {saved && (
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#6ee7b7', padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <CheckCircle2 size={18} />
          <span>Settings saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Gemini API Key */}
        <div className="form-group">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <label className="form-label">Google Gemini API Key (Optional)</label>
            <span className="badge badge-indigo" style={{ fontSize: '0.7rem' }}>Live LLM AI</span>
          </div>
          <div style={{ position: 'relative' }}>
            <Key size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-dim)' }} />
            <input
              type="password"
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
              placeholder="AIzaSy..."
              value={settings.geminiApiKey}
              onChange={(e) => setSettings({ ...settings, geminiApiKey: e.target.value })}
            />
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            Intervio has a powerful built-in offline BTech AI interviewer engine. Entering your key enables optional live Gemini 1.5 Flash API calls for deeper customized answer evaluations.
          </p>
        </div>


        {/* Voice Preferences */}
        <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Volume2 size={20} color="var(--primary-light)" />
            AI Voice Synthesis Preferences
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
            <div className="form-group">
              <label className="form-label">Voice Reading Speed: {settings.voiceSpeed}x</label>
              <input
                type="range"
                min="0.7"
                max="1.4"
                step="0.1"
                value={settings.voiceSpeed}
                onChange={(e) => setSettings({ ...settings, voiceSpeed: parseFloat(e.target.value) })}
                style={{ width: '100%', accentColor: 'var(--primary)' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Voice Pitch: {settings.voicePitch}</label>
              <input
                type="range"
                min="0.8"
                max="1.3"
                step="0.1"
                value={settings.voicePitch}
                onChange={(e) => setSettings({ ...settings, voicePitch: parseFloat(e.target.value) })}
                style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.5rem' }}>
            <input
              type="checkbox"
              id="auto-play-voice"
              checked={settings.autoPlayVoice}
              onChange={(e) => setSettings({ ...settings, autoPlayVoice: e.target.checked })}
              style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
            />
            <label htmlFor="auto-play-voice" style={{ fontSize: '0.9rem', cursor: 'pointer' }}>
              Automatically speak AI interviewer questions when loaded
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '1rem' }}>
          <Save size={18} />
          <span>Save Preferences</span>
        </button>
      </form>
    </div>
  );
}
