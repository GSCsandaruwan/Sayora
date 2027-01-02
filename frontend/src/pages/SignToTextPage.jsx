import React, { useState, useRef, useEffect } from "react";

const API_BASE_URL = "http://127.0.0.1:8000/api/sign-to-text";

export default function SignToText() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [statusText, setStatusText] = useState("Camera Stopped");
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [recognizedSign, setRecognizedSign] = useState("—");
  const [englishText, setEnglishText] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [continuousMode, setContinuousMode] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [history, setHistory] = useState([
    { en: "Hello", conf: "98.4%", time: "10:42 AM" },
    { en: "Thank you", conf: "96.1%", time: "10:40 AM" },
    { en: "How are you?", conf: "95.2%", time: "10:38 AM" },
    { en: "I am happy", conf: "94.8%", time: "10:35 AM" },
  ]);

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/status`);
      if (response.ok) {
        setBackendStatus("● FastAPI Backend: Ready");
      } else {
        setBackendStatus("● FastAPI Backend: Error");
      }
    } catch (err) {
      setBackendStatus("● FastAPI Backend: Offline");
    }
  };

  const updateTranslationUI = (data) => {
    const confFormatted = `${(data.confidence * 100).toFixed(1)}%`;
    setRecognizedSign(data.sign);
    setEnglishText(data.english_text);
    setConfidence(confFormatted);

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setHistory((prev) => [
      { en: data.english_text, conf: confFormatted, time: now },
      ...prev.slice(0, 9),
    ]);

    if (autoSpeak) {
      speakText(data.english_text);
    }
  };

  const captureAndPredict = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video.videoWidth === 0 || video.videoHeight === 0) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const formData = new FormData();
      formData.append("file", blob, "frame.jpg");

      try {
        const response = await fetch(`${API_BASE_URL}/predict`, {
          method: "POST",
          body: formData,
        });
        if (response.ok) {
          const data = await response.json();
          updateTranslationUI(data);
        }
      } catch (err) {
        console.error("Prediction error:", err);
      }
    }, "image/jpeg");
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      setStatusText("AI Detection: Running");
    } catch (err) {
      console.error("Camera error:", err);
      setStatusText("Camera Permission Denied");
    }
  };

  const stopCamera = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setStatusText("Camera Stopped");
  };

  const clearText = () => {
    setRecognizedSign("—");
    setEnglishText("");
    setConfidence(null);
  };

  const speakText = (text) => {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  const copyText = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
  };

  const simulateSign = async () => {
    try {
      setStatusText("Sending Demo Request...");
      const response = await fetch(`${API_BASE_URL}/demo`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to fetch demo sign");
      const data = await response.json();
      updateTranslationUI(data);
      setStatusText(cameraActive ? "AI Detection: Running" : "Demo Sign Received");
    } catch (err) {
      console.error("Demo error:", err);
      setStatusText("Backend Connection Failed");
    }
  };

  useEffect(() => {
    checkBackendStatus();
    return () => stopCamera();
  }, []);

  useEffect(() => {
    if (cameraActive && continuousMode) {
      intervalRef.current = setInterval(captureAndPredict, 2000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [cameraActive, continuousMode, autoSpeak]);

  return (
    <div style={styles.page}>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Sign to Text Translation</h1>
          {/* [CHANGED] Updated SLSL (Sri Lankan Sign Language) to ASL (American Sign Language) */}
          <p style={styles.subtitle}>
            Real-time ASL (American Sign Language) Recognition
          </p>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.badgeSuccess}>{backendStatus}</span>
        </div>
      </div>

      {/* [CHANGED] Used Tailwind responsive grid instead of fixed 2-column inline style */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Live Webcam Feed</span>
            <span style={cameraActive ? styles.badgeLive : styles.badgeIdle}>
              {cameraActive ? "● Camera: Active · 30 FPS" : "● Camera: Off"}
            </span>
          </div>

          <div style={styles.videoBox}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: cameraActive ? "block" : "none",
              }}
            />
            {!cameraActive && (
              <div style={styles.videoPlaceholder}>
                <p style={{ margin: 0, fontWeight: 600 }}>Webcam Preview</p>
                <small style={{ color: "#64748B" }}>
                  Click "Start Camera" to begin
                </small>
              </div>
            )}
            <div style={styles.statusOverlay}>{statusText}</div>
          </div>

          <div style={styles.controls}>
            <button
              onClick={startCamera}
              style={styles.btnPrimary}
              disabled={cameraActive}
            >
              Start Camera
            </button>
            <button
              onClick={stopCamera}
              style={styles.btnSecondary}
              disabled={!cameraActive}
            >
              Stop Camera
            </button>
            <button onClick={clearText} style={styles.btnSecondary}>
              Clear Text
            </button>
            <button onClick={simulateSign} style={styles.btnOutline}>
              Demo Sign
            </button>
          </div>

          <div style={styles.metaRow}>
            {/* [CHANGED] Updated SLSL Demo v1 to ASL Demo v1 */}
            <span>Model: ASL Demo v1</span>
            <span>·</span>
            <span>Confidence: {confidence || "—"}</span>
          </div>
        </div>

        <div style={styles.rightCol}>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Recognized Sign Display</div>
            <div style={styles.recognizedBox}>{recognizedSign}</div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardTitle}>English Text Output</div>
            <p style={styles.outputText}>
              {englishText || "Recognized English translation will appear here..."}
            </p>
            <div style={styles.smallBtnRow}>
              <button
                onClick={() => speakText(englishText)}
                style={styles.btnSmall}
              >
                Speak
              </button>
              <button
                onClick={() => copyText(englishText)}
                style={styles.btnSmall}
              >
                Copy
              </button>
            </div>
          </div>

          <div style={styles.card}>
            <label style={styles.toggleRow}>
              <span>Continuous Translation Mode</span>
              <input
                type="checkbox"
                checked={continuousMode}
                onChange={(e) => setContinuousMode(e.target.checked)}
              />
            </label>
            <label style={{ ...styles.toggleRow, marginTop: 10 }}>
              <span>Autospeak Output (English)</span>
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
              />
            </label>
          </div>
        </div>
      </div>

      <div style={{ ...styles.card, marginTop: 20 }}>
        <div style={styles.cardTitle}>Translation History & Recent Activity</div>
        <div style={{ marginTop: 12 }}>
          {history.map((item, idx) => (
            <div key={idx} style={styles.historyRow}>
              <span>
                <strong>{item.en}</strong> · {item.conf} Confidence
              </span>
              <span style={{ color: "#64748B", fontSize: 13 }}>{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#F5F8FA",
    minHeight: "100vh",
    padding: "24px",
    fontFamily: "'Inter', sans-serif",
    color: "#1E293B",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "12px",
  },
  title: { margin: 0, fontSize: "26px", color: "#142D4E" },
  subtitle: { margin: "4px 0 0", fontSize: "14px", color: "#64748B" },
  headerRight: { display: "flex", alignItems: "center", gap: "12px" },
  badgeSuccess: {
    backgroundColor: "#DCFCE7",
    color: "#16A34A",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
  },
  rightCol: { display: "flex", flexDirection: "column", gap: "16px" },
  card: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
    flexWrap: "wrap",
    gap: "8px",
  },
  cardTitle: { fontSize: "16px", fontWeight: 600, color: "#142D4E" },
  badgeLive: {
    backgroundColor: "#DCFCE7",
    color: "#16A34A",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 600,
  },
  badgeIdle: {
    backgroundColor: "#F1F5F9",
    color: "#64748B",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 600,
  },
  videoBox: {
    position: "relative",
    backgroundColor: "#E2E8F0",
    borderRadius: "10px",
    height: "360px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  videoPlaceholder: { textAlign: "center", color: "#142D4E" },
  statusOverlay: {
    position: "absolute",
    top: "12px",
    right: "12px",
    backgroundColor: "rgba(255,255,255,0.92)",
    color: "#142D4E",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 600,
  },
  controls: { display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" },
  btnPrimary: {
    backgroundColor: "#0F766E",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "8px",
    padding: "0 18px",
    height: "44px",
    fontWeight: 600,
    cursor: "pointer",
  },
  btnSecondary: {
    backgroundColor: "#FFFFFF",
    color: "#0F766E",
    border: "1px solid #0F766E",
    borderRadius: "8px",
    padding: "0 16px",
    height: "44px",
    fontWeight: 600,
    cursor: "pointer",
  },
  btnOutline: {
    backgroundColor: "#F0FDFA",
    color: "#0F766E",
    border: "1px solid #14B8A6",
    borderRadius: "8px",
    padding: "0 16px",
    height: "44px",
    fontWeight: 600,
    cursor: "pointer",
  },
  metaRow: {
    marginTop: "14px",
    display: "flex",
    gap: "8px",
    fontSize: "13px",
    color: "#64748B",
    flexWrap: "wrap",
  },
  recognizedBox: {
    marginTop: "10px",
    fontSize: "20px",
    fontWeight: 700,
    color: "#0F766E",
    minHeight: "32px",
  },
  outputText: { margin: "10px 0", fontSize: "15px", color: "#1E293B" },
  smallBtnRow: { display: "flex", gap: "8px" },
  btnSmall: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "6px",
    padding: "6px 12px",
    fontSize: "13px",
    cursor: "pointer",
    color: "#142D4E",
  },
  toggleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
    cursor: "pointer",
  },
  historyRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #E2E8F0",
    fontSize: "14px",
    flexWrap: "wrap",
    gap: "6px",
  },
};
