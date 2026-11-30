import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';

import { Dashboard } from './pages/Dashboard';
import { ResumeScannerView } from './pages/ResumeScannerView';
import { InterviewSetup } from './pages/InterviewSetup';
import { InterviewRoom } from './pages/InterviewRoom';
import { ReportView } from './pages/ReportView';
import { HistoryView } from './pages/HistoryView';
import { SettingsView } from './pages/SettingsView';
import { GuideView } from './pages/GuideView';
import { AuthPage } from './pages/AuthPage';

import { dbService } from './db/database';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Inter-view State Transfer
  const [activeResumeData, setActiveResumeData] = useState(null);
  const [activeInterviewConfig, setActiveInterviewConfig] = useState(null);
  const [activeSession, setActiveSession] = useState(null);

  useEffect(() => {
    const user = dbService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    dbService.logout();
    setCurrentUser(null);
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
  };

  // Flow Triggers
  const handleStartInterviewWithResume = (resumeData) => {
    setActiveResumeData(resumeData);
    setActiveTab('setup');
    setIsMobileMenuOpen(false);
  };

  const handleLaunchInterview = (config) => {
    setActiveInterviewConfig(config);
    setActiveTab('room');
    setIsMobileMenuOpen(false);
  };

  const handleFinishInterview = (sessionObj) => {
    setActiveSession(sessionObj);
    setActiveTab('report');
    setIsMobileMenuOpen(false);
  };

  const handleSelectHistorySession = (sessionObj) => {
    setActiveSession(sessionObj);
    setActiveTab('report');
    setIsMobileMenuOpen(false);
  };

  // If not authenticated, display the dedicated Sign-In / Sign-Up Gateway page
  if (!currentUser) {
    return (
      <AuthPage 
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onOpenSettings={() => {
          setActiveTab('settings');
          setIsMobileMenuOpen(false);
        }}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsMobileMenuOpen(false);
        }}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />

      {/* Main Container with Sidebar */}
      <div className="app-layout">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }} 
          isMobileOpen={isMobileMenuOpen}
          setIsMobileOpen={setIsMobileMenuOpen}
        />

        <main className="main-content">
          {activeTab === 'dashboard' && (
            <Dashboard
              currentUser={currentUser}
              setActiveTab={setActiveTab}
              onSelectSession={handleSelectHistorySession}
            />
          )}

          {activeTab === 'scanner' && (
            <ResumeScannerView
              onStartInterviewWithResume={handleStartInterviewWithResume}
            />
          )}

          {activeTab === 'setup' && (
            <InterviewSetup
              currentUser={currentUser}
              initialResumeData={activeResumeData}
              onLaunchInterview={handleLaunchInterview}
            />
          )}

          {activeTab === 'room' && activeInterviewConfig && (
            <InterviewRoom
              config={activeInterviewConfig}
              currentUser={currentUser}
              onFinishInterview={handleFinishInterview}
            />
          )}

          {activeTab === 'report' && (
            <ReportView
              session={activeSession}
              onBackToDashboard={() => setActiveTab('dashboard')}
              onRetake={() => setActiveTab('setup')}
            />
          )}

          {activeTab === 'history' && (
            <HistoryView
              currentUser={currentUser}
              onSelectSession={handleSelectHistorySession}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView />
          )}

          {activeTab === 'guide' && (
            <GuideView 
              setActiveTab={setActiveTab}
            />
          )}
        </main>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
