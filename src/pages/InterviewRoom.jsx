import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Volume2, HelpCircle, ArrowRight, CheckCircle2, Clock, Cpu, RefreshCw, AlertCircle } from 'lucide-react';
import { aiInterviewer } from '../services/aiInterviewer';
import { speechService } from '../services/speechService';
import { dbService } from '../db/database';

export function InterviewRoom({ config, currentUser, onFinishInterview }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [candidateText, setCandidateText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [transcript, setTranscript] = useState([]);
  const [currentEval, setCurrentEval] = useState(null);
  const [showHint, setShowHint] = useState(false);

  // Timer
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef(null);

  const settings = dbService.getSettings();

  // Initialize Questions
  useEffect(() => {
    const qList = aiInterviewer.generateQuestions({
      branch: config.branch,
      interviewType: config.interviewType,
      resumeParsedData: config.resumeParsedData,
      questionCount: config.questionCount || 4
    });

    setQuestions(qList);

    // Start timer
    timerRef.current = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      speechService.stopSpeech();
      speechService.stopListening();
    };
  }, []);

  // Speak current question when index changes (if voice mode enabled)
  useEffect(() => {
    if (questions.length > 0 && questions[currentIndex]) {
      const q = questions[currentIndex];
      setCandidateText('');
      setCurrentEval(null);
      setShowHint(false);

      if (config.mode === 'voice' && settings.autoPlayVoice !== false) {
        speakQuestion(q.question);
      }
    }
  }, [currentIndex, questions]);

  const speakQuestion = (text) => {
    setIsAISpeaking(true);
    speechService.speak(text, {
      rate: settings.voiceSpeed || 1.0,
      pitch: settings.voicePitch || 1.0,
      onEnd: () => setIsAISpeaking(false),
      onError: () => setIsAISpeaking(false)
    });
  };

  // Toggle Mic STT
  const toggleListening = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    } else {
      speechService.stopSpeech();
      setIsAISpeaking(false);

      speechService.startListening({
        onResult: (res) => {
          setCandidateText(res.combined);
        },
        onError: (err) => {
          setIsListening(false);
        },
        onEnd: () => {
          setIsListening(false);
        }
      });
      setIsListening(true);
    }
  };

  // Submit Answer
  const handleSubmitAnswer = async () => {
    if (!candidateText.trim()) return;

    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    }

    const q = questions[currentIndex];
    setEvaluating(true);

    try {
      const evalResult = await aiInterviewer.evaluateAnswer({
        question: q,
        candidateAnswer: candidateText,
        targetRole: config.targetRole,
        geminiApiKey: settings.geminiApiKey
      });

      setCurrentEval(evalResult);

      const turn = {
        question: q.question,
        candidateAnswer: candidateText,
        eval: evalResult,
        timestamp: new Date().toISOString()
      };

      setTranscript(prev => [...prev, turn]);

      // Speak feedback short summary if in voice mode
      if (config.mode === 'voice') {
        speechService.speak(evalResult.feedback, {
          rate: settings.voiceSpeed || 1.0
        });
      }
    } catch (e) {
      console.error('Eval error:', e);
    } finally {
      setEvaluating(false);
    }
  };

  // Move to next question or complete
  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishAndSave();
    }
  };

  const finishAndSave = async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    speechService.stopSpeech();
    speechService.stopListening();

    const finalScorecard = aiInterviewer.calculateFinalScorecard(
      transcript,
      config.branch,
      config.targetRole
    );

    const sessionObj = await dbService.saveSession({
      branch: config.branch,
      targetRole: config.targetRole,
      interviewType: config.interviewType,
      difficulty: config.difficulty,
      mode: config.mode,
      transcript,
      scorecard: finalScorecard,
      overallScore: finalScorecard.overallScore,
      durationSeconds: elapsedSeconds
    });

    onFinishInterview(sessionObj);
  };

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentIndex];

  if (!currentQ) {
    return (
      <div className="glass-card page-enter" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <RefreshCw size={36} color="var(--primary-light)" style={{ animation: 'spin-rot 1.5s linear infinite' }} />
        <p style={{ marginTop: '1.2rem', fontWeight: 800, letterSpacing: '0.04em', color: 'var(--text-main)' }}>LAUNCHING INTERVIEW ENVIRONMENT MATRIX...</p>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      
      {/* Top Session Dashboard Bar */}
      <div className="glass-card" style={{ 
        padding: '1.1rem 1.6rem', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap', 
        gap: '1rem',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <div style={{ 
            padding: '0.45rem 0.9rem', 
            background: 'rgba(79, 70, 229, 0.08)', 
            borderRadius: '8px', 
            border: '1px solid rgba(99, 102, 241, 0.25)', 
            color: 'var(--primary)', 
            fontWeight: 800, 
            fontSize: '0.8rem',
            letterSpacing: '0.05em'
          }}>
            QUESTION {currentIndex + 1} OF {questions.length}
          </div>
          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            {config.branch.split(' ')[0]} • {config.interviewType}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#059669', fontWeight: 800, fontSize: '0.95rem' }}>
            <Clock size={16} />
            <span>{formatTimer(elapsedSeconds)}</span>
          </div>

          <button className="btn-outline-danger" onClick={finishAndSave} style={{ fontSize: '0.78rem', padding: '0.45rem 1rem', borderRadius: '8px' }}>
            End & Save Audit
          </button>
        </div>
      </div>

      {/* Two Column Layout: Left Column AI & Visualizers, Right Column Input */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
        
        {/* Left Column: AI Console & Simulated Webcam */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* AI Panel */}
          <div className="glass-card" style={{ 
            padding: '2rem 1.8rem', 
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.65) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.4rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Pulsing AI Circle */}
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent-purple) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isAISpeaking ? '0 0 20px rgba(99, 102, 241, 0.35)' : 'none',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease'
                }}>
                  <Cpu size={28} color="#fff" />
                </div>
                {isAISpeaking && (
                  <>
                    <span className="sonar-ring" />
                    <span className="sonar-ring-delay" />
                  </>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.73rem', color: 'var(--primary-light)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  AI INSTRUCTOR MATRIX
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.1rem' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: isAISpeaking ? 'var(--accent-cyan)' : 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{isAISpeaking ? 'Synthesizing voice...' : 'Awaiting candidate...'}</span>
                </div>
              </div>

              <button 
                onClick={() => speakQuestion(currentQ.question)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem' }}
                title="Replay Voice Query"
                onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <Volume2 size={15} />
                <span>Replay</span>
              </button>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.7)',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              padding: '1.2rem',
              borderRadius: '10px',
              color: 'var(--text-main)',
              fontSize: '1.1rem',
              fontWeight: 700,
              lineHeight: '1.5',
              position: 'relative'
            }}>
              "{currentQ.question}"
            </div>
          </div>

          {/* Simulated Webcam View with HUD overlay */}
          <div className="glass-card" style={{ 
            height: '240px', 
            background: 'rgba(255, 255, 255, 0.4)', 
            border: '1px solid rgba(0, 0, 0, 0.04)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* HUD Corner indicators */}
            <div style={{ position: 'absolute', top: '15px', left: '15px', width: '12px', height: '12px', borderTop: '2px solid var(--primary-light)', borderLeft: '2px solid var(--primary-light)' }} />
            <div style={{ position: 'absolute', top: '15px', right: '15px', width: '12px', height: '12px', borderTop: '2px solid var(--primary-light)', borderRight: '2px solid var(--primary-light)' }} />
            <div style={{ position: 'absolute', bottom: '15px', left: '15px', width: '12px', height: '12px', borderBottom: '2px solid var(--primary-light)', borderLeft: '2px solid var(--primary-light)' }} />
            <div style={{ position: 'absolute', bottom: '15px', right: '15px', width: '12px', height: '12px', borderBottom: '2px solid var(--primary-light)', borderRight: '2px solid var(--primary-light)' }} />

            {/* Glowing HUD Grid scanning */}
            <div className="scan-laser" style={{ animationDuration: '6s', opacity: 0.2 }} />

            {/* Candidate avatar inside mock web feed */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', zIndex: 2 }}>
              <img 
                src={currentUser?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=mockcandidate`} 
                alt="Candidate Profile" 
                style={{ 
                  width: '74px', 
                  height: '74px', 
                  borderRadius: '50%', 
                  background: 'rgba(99, 102, 241, 0.05)',
                  border: isListening ? '2.5px solid var(--accent-rose)' : '2px solid rgba(0,0,0,0.06)',
                  boxShadow: isListening ? '0 0 20px rgba(244,63,94,0.15)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              />
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{currentUser?.name || 'Local Candidate'}</span>
                <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginTop: '0.1rem' }}>
                  {isListening ? 'AUDIO FEED ACTIVE' : 'VIDEO STREAM STANDBY'}
                </p>
              </div>
            </div>

            {/* Voice visualizer in corner */}
            {isListening && (
              <div style={{ 
                position: 'absolute', 
                bottom: '15px', 
                left: '20px', 
                display: 'flex', 
                gap: '4px', 
                alignItems: 'center', 
                height: '24px' 
              }}>
                <div className="sound-wave-bar" style={{ height: '6px' }} />
                <div className="sound-wave-bar" style={{ height: '14px' }} />
                <div className="sound-wave-bar" style={{ height: '22px' }} />
                <div className="sound-wave-bar" style={{ height: '10px' }} />
                <div className="sound-wave-bar" style={{ height: '5px' }} />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Candidate Input Terminal & Grading Feedback */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          
          {!currentEval ? (
            <div className="glass-card" style={{ 
              padding: '1.8rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.2rem',
              height: '100%',
              background: 'rgba(255,255,255,0.5)',
              border: '1px solid rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  CANDIDATE RESPONSE TERMINAL {isListening && <span style={{ color: 'var(--accent-rose)', marginLeft: '0.6rem', animation: 'blink 1.2s infinite' }}>● RECORDING</span>}
                </span>

                <button 
                  type="button" 
                  onClick={() => setShowHint(!showHint)} 
                  style={{ background: 'none', border: 'none', color: 'var(--accent-amber)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                >
                  <HelpCircle size={14} />
                  <span>{showHint ? 'Hide Hint' : 'Request Hint'}</span>
                </button>
              </div>

              <textarea
                className="form-textarea"
                rows={9}
                style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '0.88rem', 
                  resize: 'none', 
                  background: 'rgba(255, 255, 255, 0.75)',
                  flex: 1
                }}
                placeholder={config.mode === 'voice' ? "> Press 'Speak Answer' to transmit voice audio, or type your response logs here..." : "> Input your response logs here..."}
                value={candidateText}
                onChange={(e) => setCandidateText(e.target.value)}
              />

              {showHint && (
                <div className="page-enter" style={{ padding: '1rem', background: 'rgba(217, 119, 6, 0.05)', border: '1px solid rgba(217, 119, 6, 0.2)', borderRadius: '8px', color: 'var(--accent-amber)', fontSize: '0.82rem', lineHeight: '1.4' }}>
                  <strong style={{ textTransform: 'uppercase', fontSize: '0.75rem', display: 'block', marginBottom: '0.3rem', color: 'var(--accent-amber)' }}>Core Keyword Seeding Guidelines:</strong> 
                  {currentQ.keywords?.join(', ')}
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                {config.mode === 'voice' && (
                  <button
                    onClick={toggleListening}
                    style={{
                      padding: '0.75rem 1.4rem',
                      borderRadius: '8px',
                      border: isListening ? '1px solid var(--accent-rose)' : '1px solid rgba(99,102,241,0.2)',
                      background: isListening ? 'rgba(244, 63, 94, 0.12)' : 'rgba(99, 102, 241, 0.08)',
                      color: isListening ? 'var(--accent-rose)' : 'var(--primary)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                    <span>{isListening ? 'Mute Mic' : 'Speak Answer'}</span>
                  </button>
                )}

                <button
                  className="btn-primary"
                  onClick={handleSubmitAnswer}
                  disabled={evaluating || !candidateText.trim()}
                  style={{ opacity: !candidateText.trim() ? 0.4 : 1, marginLeft: 'auto', borderRadius: '8px' }}
                >
                  {evaluating ? (
                    <>
                      <RefreshCw size={16} style={{ animation: 'spin-rot 1.5s linear infinite' }} />
                      <span>Grading Response...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} fill="white" />
                      <span>Transmit Logs</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* AI Answer Feedback Screen Overlay */
            <div className="glass-card page-enter" style={{ 
              padding: '2rem 1.8rem', 
              background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.04) 0%, rgba(99, 102, 241, 0.02) 100%)', 
              border: '1px solid rgba(5, 150, 105, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
              height: '100%'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={20} color="#059669" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Grader Feedback</h3>
                </div>
                <div style={{ 
                  background: 'rgba(5, 150, 105, 0.08)', 
                  color: '#059669', 
                  padding: '0.45rem 1rem', 
                  borderRadius: '12px', 
                  fontWeight: 900, 
                  fontSize: '1.15rem',
                  border: '1px solid rgba(5, 150, 105, 0.2)'
                }}>
                  {currentEval.score} / 100
                </div>
              </div>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: '1.55', flex: 1 }}>
                {currentEval.feedback}
              </p>

              {currentEval.matchedKeywords && currentEval.matchedKeywords.length > 0 && (
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 700, display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase' }}>Audited Skill Hits:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {currentEval.matchedKeywords.map((kw, i) => (
                      <span key={i} className="badge badge-emerald" style={{ fontSize: '0.72rem', padding: '0.25rem 0.6rem' }}>✓ {kw}</span>
                    ))}
                  </div>
                </div>
              )}

              {currentEval.followUp && (
                <div style={{ 
                  background: 'rgba(99, 102, 241, 0.04)', 
                  padding: '1.1rem', 
                  borderRadius: '8px', 
                  border: '1px solid rgba(99, 102, 241, 0.12)'
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary-light)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>AI Follow-up Matrix:</span>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', marginTop: '0.25rem', lineHeight: '1.4' }}>
                    "{currentEval.followUp}"
                  </p>
                </div>
              )}

              <button className="btn-primary" onClick={handleNextQuestion} style={{ width: '100%', justifyContent: 'center', borderRadius: '8px', padding: '0.9rem' }}>
                <span>{currentIndex < questions.length - 1 ? 'Proceed to Next Matrix' : 'Audit Final Scorecard'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .sonar-ring {
          position: absolute;
          top: -3px;
          left: -3px;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          border: 2px solid var(--primary-light);
          animation: sonar 2s infinite ease-out;
          opacity: 0;
          pointer-events: none;
        }
        .sonar-ring-delay {
          position: absolute;
          top: -3px;
          left: -3px;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          border: 2px solid var(--accent-purple);
          animation: sonar 2s infinite ease-out;
          animation-delay: 1s;
          opacity: 0;
          pointer-events: none;
        }
        @keyframes sonar {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.35); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
