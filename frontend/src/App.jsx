import { useEffect, useRef, useState } from 'react'
import './App.css'
import LearningCenter from './pages/LearningCenter'

const API_URL = 'http://127.0.0.1:8001'

function App() {
  const [activePage, setActivePage] = useState('translator')
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [backendMessage, setBackendMessage] = useState('')

  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [translation, setTranslation] = useState('')
  const [history, setHistory] = useState([])

  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // Check FastAPI backend connection
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${API_URL}/api/health`)

        if (!response.ok) {
          throw new Error('Backend request failed')
        }

        const data = await response.json()

        setBackendStatus(data.status)
        setBackendMessage(data.application)

      } catch (error) {
        console.error('Backend Error:', error)
        setBackendStatus('Disconnected')
        setBackendMessage('')
      }
    }

    checkBackend()
  }, [])

  // Start built-in webcam
  const startCamera = async () => {
    try {
      setCameraError('')

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera is not supported by this browser.')
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      })

      streamRef.current = stream
      setIsCameraOn(true)

    } catch (error) {
      console.error('Camera Error:', error)

      if (error.name === 'NotAllowedError') {
        setCameraError('Camera permission denied. Please allow camera access.')
      } else if (error.name === 'NotFoundError') {
        setCameraError('No camera device was found.')
      } else {
        setCameraError(error.message || 'Unable to access camera.')
      }

      setIsCameraOn(false)
    }
  }

  // Display webcam stream after video element appears
  useEffect(() => {
    if (isCameraOn && videoRef.current && streamRef.current) {
      const video = videoRef.current

      video.srcObject = streamRef.current

      video.play().catch(error => {
        console.error('Video Playback Error:', error)
        setCameraError('Unable to display camera video.')
      })

      return () => {
        video.pause()
        video.srcObject = null
      }
    }
  }, [isCameraOn])

  // Stop webcam
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }

    setIsCameraOn(false)
  }

  // Release camera when leaving the page
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
    }
  }, [])

  // Clear translation text
  const clearText = () => {
    setTranslation('')
  }

  // Toggle voice preference
  const toggleVoice = () => {
    setVoiceEnabled(previous => !previous)
  }

  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">S</div>

          <div>
            <h2>ASL<span>Bridge</span></h2>
            <p>Sign Language Translator</p>
          </div>
        </div>

        {/* Page මාරු කරන Buttons */}
        <nav style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setActivePage('translator')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: activePage === 'translator' ? '#0f766e' : '#e2e8f0',
              color: activePage === 'translator' ? 'white' : '#334155',
              fontWeight: '600'
            }}
          >
            Live Translator
          </button>
          <button
            onClick={() => setActivePage('learning')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: activePage === 'learning' ? '#0f766e' : '#e2e8f0',
              color: activePage === 'learning' ? 'white' : '#334155',
              fontWeight: '600'
            }}
          >
            Learning Center
          </button>
        </nav>

        <div className="status">
          <span
            className="status-dot"
            style={{
              backgroundColor:
                backendStatus === 'healthy'
                  ? '#36B37E'
                  : backendStatus === 'Disconnected'
                    ? '#E05260'
                    : '#E5A93D'
            }}
          />

          {backendStatus === 'healthy'
            ? 'Backend Connected'
            : backendStatus}
        </div>
      </header>

      {activePage === 'learning' ? (
        <LearningCenter />
      ) : (
        <main className="container">

          {/* WELCOME SECTION */}
          <section className="welcome">
            <div>
              <p className="eyebrow">REAL-TIME TRANSLATION</p>

              <h1>
                Breaking barriers,<br />
                <span>one sign at a time.</span>
              </h1>

              <p className="subtitle">
                Communicate naturally with real-time American Sign Language
                recognition and English translation.
              </p>
            </div>

            <div className="hero-symbol">✦</div>
          </section>

          {/* MAIN WORKSPACE */}
          <section className="workspace">

            {/* CAMERA PANEL */}
            <div className="panel camera-panel">

              <div className="panel-heading">
                <div>
                  <h3>Live Camera</h3>
                  <p>Camera input and sign detection</p>
                </div>

                <span className="live-badge">
                  {isCameraOn ? '● LIVE' : '● OFFLINE'}
                </span>
              </div>

              <div className="camera-screen">

                {isCameraOn ? (
                  <video
                    ref={videoRef}
                    className="camera-video"
                    autoPlay
                    playsInline
                    muted
                  />
                ) : (
                  <div className="camera-placeholder">
                    <div className="camera-icon">◉</div>

                    <h3>Camera is not started</h3>

                    <p>
                      Start your camera to see the live preview.
                    </p>

                    {cameraError && (
                      <p className="camera-error">
                        {cameraError}
                      </p>
                    )}
                  </div>
                )}

                <div className="camera-corner top-left"></div>
                <div className="camera-corner top-right"></div>
                <div className="camera-corner bottom-left"></div>
                <div className="camera-corner bottom-right"></div>

              </div>

              <button
                className={isCameraOn ? 'stop-button' : 'start-button'}
                onClick={isCameraOn ? stopCamera : startCamera}
              >
                {isCameraOn ? '■ Stop Camera' : '▶ Start Camera'}
              </button>

            </div>

            {/* TRANSLATION PANEL */}
            <div className="panel translation-panel">

              <div className="panel-heading">
                <div>
                  <h3>English Translation</h3>
                  <p>Recognized sign language output</p>
                </div>

                <span className="language-badge">
                  ASL → EN
                </span>
              </div>

              <div className="translation-screen">

                {translation || (
                  <div className="empty-translation">
                    <div className="text-icon">Aa</div>

                    <h3>Waiting for signs...</h3>

                    <p>
                      Your English translation will appear here.
                    </p>
                  </div>
                )}

              </div>

              <div className="translation-actions">

                <button
                  className="voice-button"
                  onClick={toggleVoice}
                >
                  {voiceEnabled ? '🔊 Voice ON' : '🔇 Voice OFF'}
                </button>

                <button
                  className="clear-button"
                  onClick={clearText}
                >
                  Clear Text
                </button>

              </div>

              <div className="voice-info">
                <span>●</span>
                Voice output preference

                <strong>
                  {voiceEnabled ? 'Enabled' : 'Disabled'}
                </strong>
              </div>

            </div>

          </section>

          {/* TRANSLATION HISTORY */}
          <section className="panel history-panel">

            <div className="panel-heading">
              <div>
                <h3>Translation History</h3>
                <p>Your recent translated sentences</p>
              </div>

              <span className="history-count">
                {history.length} records
              </span>
            </div>

            {history.length === 0 ? (
              <div className="history-empty">
                No translation history yet. Start signing to begin.
              </div>
            ) : (
              history.map((item, index) => (
                <div className="history-item" key={index}>
                  {item}
                </div>
              ))
            )}

          </section>

          {/* FOOTER */}
          <footer>
            <p>ASLBridge · Real-Time Sign Language Translation</p>
            <p>AI-powered communication platform</p>
          </footer>

        </main>
      )}
    </div>
  )
}

export default App