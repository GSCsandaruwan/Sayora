import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Mic,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Bookmark,
  Download,
  Square,
  Languages,
} from "lucide-react";

const VoiceToSignPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recognizedText, setRecognizedText] = useState("Hello, how are you?");
  const [confidence, setConfidence] = useState(97.4);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState("1.0x");
  const [activeTokenIndex, setActiveTokenIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  // Dynamically generate tokens from recognizedText instead of hardcoded array
  const tokens = useMemo(() => {
    const cleaned = recognizedText
      .replace(/[^\w\s]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return cleaned.length > 0
      ? cleaned.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      : [];
  }, [recognizedText]);

  const recognitionRef = useRef(null);

  const handleStartRecording = () => {
    setStatusMessage("");
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatusMessage(
        "Speech recognition is not supported in this browser. Please type your text below."
      );
      return;
    }

    setIsRecording(true);
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(" ");
      setRecognizedText(transcript);
      setConfidence(96.8);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setStatusMessage("Microphone error occurred. Please check permissions.");
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleClear = () => {
    setRecognizedText("");
    setConfidence(0);
    setActiveTokenIndex(0);
    setIsPlaying(false);
    setStatusMessage("");
  };

  const handleTranslateToSign = () => {
    if (!recognizedText.trim()) return;
    setActiveTokenIndex(0);
    setIsPlaying(true);
  };

  const handlePlayAudio = () => {
    if (!recognizedText.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(recognizedText);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  // Keep activeTokenIndex in bounds when tokens change
  useEffect(() => {
    if (activeTokenIndex >= tokens.length && tokens.length > 0) {
      setActiveTokenIndex(0);
    }
  }, [tokens.length, activeTokenIndex]);

  useEffect(() => {
    let interval;
    if (isPlaying && tokens.length > 0) {
      const speedMs =
        playbackSpeed === "0.5x" ? 2000 : playbackSpeed === "1.5x" ? 800 : 1200;
      interval = setInterval(() => {
        setActiveTokenIndex((prev) => (prev + 1) % tokens.length);
      }, speedMs);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, tokens.length]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Sub-header description */}
      <div className="mb-4">
        {/* [CHANGED] Updated SLSL to ASL */}
        <p className="text-sm text-slate-500">
          Translate spoken English into ASL sign animations in real-time
        </p>
      </div>

      {/* Two-Column Workspace (responsive stack on mobile, 2 columns on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT CARD: Voice Input & Audio Processing */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#198f81] flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                  Voice Input & Speech Recognition
                </p>
                <h2 className="text-base font-bold text-slate-800">
                  Voice Input & Audio Processing
                </h2>
              </div>
            </div>

            {/* Input Language Info */}
            <div className="mt-5">
              <label className="block text-xs font-semibold text-slate-600 mb-2">
                Input Language
              </label>
              <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700">
                English (US)
              </div>
            </div>

            {/* Big Mic Button & Waveform */}
            <div className="flex flex-col items-center justify-center py-6">
              <button
                type="button"
                onClick={
                  isRecording ? handleStopRecording : handleStartRecording
                }
                aria-label={isRecording ? "Stop recording" : "Start recording"}
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-all shadow-lg cursor-pointer ${
                  isRecording
                    ? "bg-teal-100 ring-8 ring-teal-50 scale-105"
                    : "bg-slate-100 hover:bg-teal-50"
                }`}
              >
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white transition-colors ${
                    isRecording ? "bg-[#198f81]" : "bg-[#1e7a70]"
                  }`}
                >
                  <Mic className="w-8 h-8 sm:w-9 sm:h-9" />
                </div>
              </button>

              {/* Start / Stop Controls */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                    isRecording
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-[#198f81] hover:bg-[#147469] text-white shadow-sm cursor-pointer"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  Start Recording
                </button>
                <button
                  type="button"
                  onClick={handleStopRecording}
                  disabled={!isRecording}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    !isRecording
                      ? "border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed"
                      : "border-rose-200 text-rose-600 bg-rose-50 hover:bg-rose-100 cursor-pointer"
                  }`}
                >
                  <Square className="w-3.5 h-3.5 fill-rose-600" />
                  Stop Recording
                </button>
              </div>

              {/* Waveform Visualization */}
              <div className="flex items-center gap-1 h-8 mt-5">
                {[
                  12, 20, 8, 28, 16, 24, 10, 30, 18, 14, 26, 8, 22, 16, 28, 12,
                  20, 8, 14, 24, 10, 18,
                ].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isRecording
                        ? "bg-[#198f81] animate-pulse"
                        : "bg-slate-300"
                    }`}
                    style={{
                      height: isRecording ? `${h}px` : "6px",
                    }}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2 text-center flex items-center gap-1.5">
                {isRecording ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    Recording... Speak clearly into your microphone
                  </>
                ) : (
                  "Click Start Recording or press the mic icon to speak"
                )}
              </p>

              {/* Inline status/error message for unsupported browser or mic issues */}
              {statusMessage && (
                <p className="text-xs text-amber-600 mt-2 text-center">
                  {statusMessage}
                </p>
              )}
            </div>

            {/* Recognized Speech Output Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-500 mb-1.5">
                Recognized Speech Output
              </p>
              <textarea
                rows={2}
                value={recognizedText}
                onChange={(e) => setRecognizedText(e.target.value)}
                placeholder="Your spoken English text will appear here..."
                className="w-full bg-transparent text-sm font-medium text-slate-800 focus:outline-none resize-none"
              />
              {confidence > 0 && recognizedText.trim() && (
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[11px] font-semibold text-[#198f81]">
                  Confidence: {confidence}%
                </span>
              )}
            </div>
          </div>

          {/* Responsive flex-wrap for mobile screens */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-5 mt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTranslateToSign}
                disabled={!recognizedText.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#198f81] hover:bg-[#147469] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium shadow-sm transition cursor-pointer"
              >
                <Languages className="w-4 h-4" />
                Translate to Sign
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition cursor-pointer"
              >
                Clear
              </button>
            </div>
            <button
              type="button"
              onClick={handlePlayAudio}
              disabled={!recognizedText.trim()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Play Audio
            </button>
          </div>
        </section>

        {/* [CHANGED] Updated comment from SLSL to ASL */}
        {/* RIGHT CARD: ASL Sign Language Display */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#198f81] flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                  Sign Language Animation
                </p>
                {/* [CHANGED] Updated SLSL to ASL */}
                <h2 className="text-base font-bold text-slate-800">
                  ASL Sign Language Display
                </h2>
              </div>
            </div>

            {/* Animation Viewport */}
            <div className="relative mt-5 rounded-2xl border border-slate-200 bg-slate-50 h-72 sm:h-80 flex flex-col items-center justify-center overflow-hidden">
              <div className="flex flex-col items-center justify-center text-center p-4">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-teal-100/70 border-4 border-white shadow-md flex items-center justify-center text-5xl sm:text-6xl mb-3">
                  👋
                </div>
                {/* [CHANGED] Updated SLSL to ASL */}
                <p className="text-xs text-slate-400">
                  ASL Avatar Animation Preview
                </p>
              </div>

              {/* Overlay Gesture Caption */}
              <div className="w-full bg-slate-900/65 backdrop-blur-sm text-white text-center py-2.5 text-sm font-medium absolute bottom-0">
                Showing gesture:{" "}
                <span className="font-semibold">
                  {tokens[activeTokenIndex] || "—"}
                </span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={tokens.length === 0}
                  className="w-9 h-9 rounded-lg bg-[#198f81] hover:bg-[#147469] disabled:opacity-50 text-white flex items-center justify-center transition cursor-pointer"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTokenIndex(0);
                    setIsPlaying(false);
                  }}
                  disabled={tokens.length === 0}
                  className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 flex items-center justify-center transition cursor-pointer"
                  title="Replay"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Controls */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
                {["0.5x", "1.0x", "1.5x"].map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                      playbackSpeed === speed
                        ? "bg-white text-slate-800 shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {speed === "1.0x" ? "1.0x (Normal)" : speed}
                  </button>
                ))}
              </div>
            </div>

            {/* Word Token Breakdown */}
            <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center flex-wrap gap-2 min-h-[54px]">
              {tokens.length === 0 ? (
                <span className="text-xs text-slate-400">
                  Word tokens will appear here after you speak or type text.
                </span>
              ) : (
                tokens.map((word, index) => (
                  <React.Fragment key={`${word}-${index}`}>
                    <button
                      type="button"
                      onClick={() => setActiveTokenIndex(index)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition cursor-pointer ${
                        activeTokenIndex === index
                          ? "bg-[#198f81] text-white shadow-sm"
                          : "bg-white border border-slate-200 text-slate-700 hover:border-teal-300"
                      }`}
                    >
                      [{word}]
                    </button>
                    {index < tokens.length - 1 && (
                      <span className="text-slate-400 font-bold">→</span>
                    )}
                  </React.Fragment>
                ))
              )}
            </div>
          </div>

          {/* Responsive stacking on very small mobile screens */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-5 mt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => alert("Saved to History!")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              Save to History
            </button>
            <button
              type="button"
              onClick={() => alert("Downloading animation...")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Animation
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default VoiceToSignPage;