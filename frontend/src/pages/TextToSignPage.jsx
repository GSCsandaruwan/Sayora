import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  Camera,
  Type,
  Mic,
  BookOpen,
  User,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  ArrowLeftRight,
} from 'lucide-react';
import './TextToSignPage.css';

const DEFAULT_PHRASES = [
  { id: 1, text: 'Hello', duration: 2 },
  { id: 2, text: 'How are you?', duration: 2 },
];

export default function TextToSignPage({
  user = { name: 'Chathuni' },
  onNavigate,
  onLogout,
}) {
  const [text, setText] = useState('Hello, how are you?');
  const [phrases, setPhrases] = useState(DEFAULT_PHRASES);
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(50);
  const [currentTime, setCurrentTime] = useState(2);
  const [duration] = useState(4);
  const [speed, setSpeed] = useState('1.0x');
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const timerRef = useRef(null);

  const maxChars = 200;
  const userName = user?.name || 'Chathuni';

  useEffect(() => {
    if (isPlaying) {
      const speedMultiplier = parseFloat(speed.replace('x', ''));
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1 * speedMultiplier;
          if (next >= duration) {
            setIsPlaying(false);
            setProgress(100);
            return duration;
          }
          setProgress((next / duration) * 100);
          const nextIndex = next < duration / 2 ? 0 : 1;
          setActivePhraseIndex(Math.min(nextIndex, Math.max(phrases.length - 1, 0)));
          return next;
        });
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isPlaying, speed, duration, phrases.length]);

  const handleTextChange = (e) => {
    if (e.target.value.length <= maxChars) {
      setText(e.target.value);
    }
  };

  const handleTranslate = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const splitParts = trimmed
      .split(/[,?.!]+/)
      .map((item) => item.trim())
      .filter(Boolean);

    const mapped = (splitParts.length ? splitParts : [trimmed]).map((part, idx) => ({
      id: idx + 1,
      text: part,
      duration: 2,
    }));

    setPhrases(mapped);
    setActivePhraseIndex(0);
    setCurrentTime(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleClear = () => {
    setText('');
    setPhrases([]);
    setActivePhraseIndex(0);
    setIsPlaying(false);
    setCurrentTime(0);
    setProgress(0);
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setProgress(0);
    setActivePhraseIndex(0);
    setIsPlaying(true);
  };

  const formatTime = (sec) => {
    const totalSec = Math.max(0, Math.floor(sec));
    const mins = Math.floor(totalSec / 60);
    const rem = totalSec % 60;
    return `${mins}:${rem < 10 ? `0${rem}` : rem}`;
  };

  const currentGesture = phrases[activePhraseIndex]?.text || 'None selected';

  return (
    <div className="sayora-tts-shell">
      {/* Sidebar */}
      <aside className="sayora-tts-sidebar">
        <div>
          <div className="sayora-tts-brand">
            <h1>SAYORA</h1>
            <p>SLSL Bridge Platform</p>
          </div>

          <nav className="sayora-tts-nav">
            <button
              type="button"
              className="sayora-tts-nav-btn"
              onClick={() => onNavigate?.('dashboard')}
            >
              <LayoutDashboard size={17} /> Dashboard
            </button>

            <div className="sayora-tts-nav-group">
              <span>TRANSLATION</span>
              <button
                type="button"
                className="sayora-tts-nav-btn"
                onClick={() => onNavigate?.('sign-to-text')}
              >
                <Camera size={17} /> Sign to Text
              </button>
              <button
                type="button"
                className="sayora-tts-nav-btn active"
                onClick={() => onNavigate?.('text-to-sign')}
              >
                <Type size={17} /> Text to Sign
              </button>
              <button
                type="button"
                className="sayora-tts-nav-btn"
                onClick={() => onNavigate?.('voice-to-sign')}
              >
                <Mic size={17} /> Voice to Sign
              </button>
            </div>

            <div className="sayora-tts-nav-group">
              <span>LEARNING</span>
              <button
                type="button"
                className="sayora-tts-nav-btn"
                onClick={() => onNavigate?.('learning')}
              >
                <BookOpen size={17} /> Learning Center
              </button>
            </div>

            <div className="sayora-tts-nav-group">
              <span>ACCOUNT</span>
              <button
                type="button"
                className="sayora-tts-nav-btn"
                onClick={() => onNavigate?.('profile')}
              >
                <User size={17} /> My Profile
              </button>
              <button
                type="button"
                className="sayora-tts-nav-btn"
                onClick={() => onNavigate?.('settings')}
              >
                <Settings size={17} /> Settings
              </button>
            </div>
          </nav>
        </div>

        <div className="sayora-tts-sidebar-footer">
          <button
            type="button"
            className="sayora-tts-nav-btn"
            onClick={onLogout}
          >
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="sayora-tts-main">
        {/* Top Header */}
        <header className="sayora-tts-topbar">
          <div className="sayora-tts-topbar-left">
            <div className="sayora-tts-title-line">
              <h2>Text to Sign</h2>
              <span className="sayora-tts-badge">
                <span className="sayora-tts-dot" /> Backend Connected (FastAPI)
              </span>
            </div>
            <p>Translation / Text to Sign</p>
          </div>

          <div className="sayora-tts-topbar-right">
            <div className="sayora-tts-search">
              <Search size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
              />
            </div>

            <button type="button" className="sayora-tts-bell" aria-label="Notifications">
              <Bell size={18} />
            </button>

            <div className="sayora-tts-user">
              <div className="sayora-tts-user-avatar">{userName.charAt(0)}</div>
              <span>{userName}</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="sayora-tts-content">
          <div className="sayora-tts-grid">
            {/* Left Card: Input & Translation */}
            <section className="sayora-tts-card">
              <div className="sayora-tts-card-head">
                <h3>Input &amp; Translation</h3>
              </div>

              <div className="sayora-tts-subhead">
                <h4>Translate Text to Sign Language</h4>
                <p>Enter English text to generate sign language animation</p>
              </div>

              <div className="sayora-tts-lang-row">
                <select
                  className="sayora-tts-select"
                  value="en"
                  disabled
                >
                  <option value="en">Input Language: English</option>
                </select>

                <div className="sayora-tts-segmented">
                  <button type="button" className="active">
                    English
                  </button>
                </div>
              </div>

              <div className="sayora-tts-textarea-box">
                <textarea
                  rows={6}
                  value={text}
                  onChange={handleTextChange}
                  placeholder="Type English text here..."
                />
                <button
                  type="button"
                  className="sayora-tts-mic-btn"
                  title="Optional voice input"
                  onClick={() => onNavigate?.('voice-to-sign')}
                >
                  <Mic size={17} />
                </button>
              </div>

              <div className="sayora-tts-meta">
                <span>
                  {text.length} / {maxChars}
                </span>
                <span>Optional voice input</span>
              </div>

              <div className="sayora-tts-actions">
                <button
                  type="button"
                  className="sayora-tts-btn-primary"
                  onClick={handleTranslate}
                >
                  <ArrowLeftRight size={16} /> Translate to Sign Language
                </button>

                <button
                  type="button"
                  className="sayora-tts-btn-secondary"
                  onClick={handleClear}
                >
                  <Trash2 size={15} /> Clear
                </button>
              </div>

              <div className="sayora-tts-breakdown">
                <h4>Phrase Breakdown</h4>
                <div className="sayora-tts-chips">
                  {phrases.length > 0 ? (
                    phrases.map((phrase, idx) => (
                      <button
                        key={phrase.id}
                        type="button"
                        className={`sayora-tts-chip ${idx === activePhraseIndex ? 'active' : ''}`}
                        onClick={() => setActivePhraseIndex(idx)}
                      >
                        {phrase.text}
                      </button>
                    ))
                  ) : (
                    <span className="sayora-tts-empty">No phrases yet</span>
                  )}
                </div>
              </div>
            </section>

            {/* Right Card: Sign Animation Display */}
            <section className="sayora-tts-card">
              <div className="sayora-tts-card-head">
                <h3>Sign Animation Display</h3>
              </div>

              <div className="sayora-tts-avatar-top">
                <h4>Sign Language Avatar</h4>
                <span className="sayora-tts-live-tag">Live Rendering • SLSL Avatar</span>
              </div>

              <div className="sayora-tts-stage">
                <div className="sayora-tts-avatar-box">
                  <div className="sayora-tts-avatar-emoji" aria-hidden="true">
                    🤟
                  </div>
                  <p>{isPlaying ? 'Playing SLSL gesture...' : 'SLSL Avatar Ready'}</p>
                </div>

                <div className="sayora-tts-scrubber">
                  <div className="sayora-tts-time">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                  <div className="sayora-tts-track">
                    <div
                      className="sayora-tts-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="sayora-tts-controls">
                <button
                  type="button"
                  className="sayora-tts-btn-primary"
                  onClick={() => setIsPlaying((prev) => !prev)}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  {isPlaying ? 'Pause' : 'Play Animation'}
                </button>

                <button
                  type="button"
                  className="sayora-tts-btn-secondary"
                  onClick={() => setIsPlaying(false)}
                >
                  <Pause size={15} /> Pause
                </button>

                <button
                  type="button"
                  className="sayora-tts-btn-secondary"
                  onClick={handleReplay}
                >
                  <RotateCcw size={15} /> Replay
                </button>

                <div className="sayora-tts-speed-wrap">
                  <button
                    type="button"
                    className="sayora-tts-btn-secondary"
                    onClick={() => setShowSpeedMenu((prev) => !prev)}
                  >
                    Speed: {speed} <ChevronDown size={14} />
                  </button>

                  {showSpeedMenu && (
                    <div className="sayora-tts-speed-menu">
                      {['0.75x', '1.0x', '1.25x'].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          className={speed === rate ? 'selected' : ''}
                          onClick={() => {
                            setSpeed(rate);
                            setShowSpeedMenu(false);
                          }}
                        >
                          {rate}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="sayora-tts-gesture-line">
                <span>Current Gesture:</span>
                <strong>{currentGesture}</strong>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}