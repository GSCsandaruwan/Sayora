import React, { useState, useRef, useEffect } from "react";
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
  const [recognizedText, setRecognizedText] = useState(
    "Hello, how are you?"
  );
  const [confidence, setConfidence] = useState(97.4);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState("1.0x");
  const [activeTokenIndex, setActiveTokenIndex] = useState(0);
 

  const tokens = ["Hello", "How", "Are", "You"];
  const recognitionRef = useRef(null);

  const handleStartRecording = () => {
    setIsRecording(true);

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = true;
      recognition.continuous = true;

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setRecognizedText(transcript);
        setConfidence(96.8);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
    }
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
  };

  const handleTranslateToSign = () => {
    if (!recognizedText.trim()) return;
    setIsPlaying(true);
    setActiveTokenIndex(0);
  };

  const handlePlayAudio = () => {
    if (!recognizedText.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(recognizedText);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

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
      {/* Sub-header description (Header component එකේ title එකට යටින් ඕන නම්) */}
      <div className="mb-4">
        <p className="text-sm text-slate-500">
          Translate spoken English into SLSL sign animations in real-time
        </p>
      </div>

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT CARD: Voice Input & Audio Processing */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#198f81] flex items-center justify-center">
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
                onClick={
                  isRecording ? handleStopRecording : handleStartRecording
                }
                className={`w-28 h-28 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  isRecording
                    ? "bg-teal-100 ring-8 ring-teal-50 scale-105"
                    : "bg-slate-100 hover:bg-teal-50"
                }`}
              >
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-white transition-colors ${
                    isRecording ? "bg-[#198f81]" : "bg-[#1e7a70]"
                  }`}
                >
                  <Mic className="w-9 h-9" />
                </div>
              </button>

              {/* Start / Stop Controls */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                    isRecording
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-[#198f81] hover:bg-[#147469] text-white shadow-sm"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  Start Recording
                </button>
                <button
                  onClick={handleStopRecording}
                  disabled={!isRecording}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    !isRecording
                      ? "border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed"
                      : "border-rose-200 text-rose-600 bg-rose-50 hover:bg-rose-100"
                  }`}
                >
                  <Square className="w-3.5 h-3.5 fill-rose-600" />
                  Stop Recording
                </button>
              </div>

              {/* Waveform Visualization */}
              <div className="flex items-center gap-1 h-8 mt-5">
                {[
                  12, 20, 8, 28, 16, 24, 10, 30, 18, 14, 26, 8, 22, 16, 28,
                  12, 20, 8, 14, 24, 10, 18,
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
                  ></div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                {isRecording ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                    Recording... Speak clearly into your microphone
                  </>
                ) : (
                  "Click Start Recording or press the mic icon to speak"
                )}
              </p>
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
              {confidence > 0 && (
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[11px] font-semibold text-[#198f81]">
                  Confidence: {confidence}%
                </span>
              )}
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="flex items-center justify-between pt-5 mt-4 border-t border-slate-100">
            <div className="flex items-center gap-2.5">
              <button
                onClick={handleTranslateToSign}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#198f81] hover:bg-[#147469] text-white text-sm font-medium shadow-sm transition"
              >
                <Languages className="w-4 h-4" />
                Translate to Sign
              </button>
              <button
                onClick={handleClear}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition"
              >
                Clear
              </button>
            </div>
            <button
              onClick={handlePlayAudio}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition"
            >
              <Volume2 className="w-4 h-4" />
              Play Audio
            </button>
          </div>
        </section>

        {/* RIGHT CARD: SLSL Sign Language Display */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#198f81] flex items-center justify-center">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                  Sign Language Animation
                </p>
                <h2 className="text-base font-bold text-slate-800">
                  SLSL Sign Language Display
                </h2>
              </div>
            </div>

            {/* Animation Viewport */}
            <div className="relative mt-5 rounded-2xl border border-slate-200 bg-slate-50 h-80 flex flex-col items-center justify-center overflow-hidden">
              <div className="flex flex-col items-center justify-center text-center p-4">
                <div className="w-36 h-36 rounded-full bg-teal-100/70 border-4 border-white shadow-md flex items-center justify-center text-6xl mb-3">
                  👋
                </div>
                <p className="text-xs text-slate-400">
                  SLSL Avatar Animation Preview
                </p>
              </div>

              {/* Overlay Gesture Caption */}
              <div className="w-full bg-slate-900/65 backdrop-blur-sm text-white text-center py-2.5 text-sm font-medium absolute bottom-0">
                Showing gesture:{" "}
                <span className="font-semibold">
                  {tokens[activeTokenIndex]}
                </span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-between mt-5">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-9 h-9 rounded-lg bg-[#198f81] hover:bg-[#147469] text-white flex items-center justify-center transition"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
                <button
                  onClick={() => setIsPlaying(false)}
                  className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition"
                  title="Pause"
                >
                  <Pause className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setActiveTokenIndex(0);
                    setIsPlaying(false);
                  }}
                  className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition"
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
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition ${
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
            <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center flex-wrap gap-2">
              {tokens.map((word, index) => (
                <React.Fragment key={word}>
                  <button
                    onClick={() => setActiveTokenIndex(index)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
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
              ))}
            </div>
          </div>

          {/* Bottom Save & Download Buttons */}
          <div className="flex items-center gap-3 pt-5 mt-4 border-t border-slate-100">
            <button
              onClick={() => alert("Saved to History!")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition"
            >
              <Bookmark className="w-4 h-4" />
              Save to History
            </button>
            <button
              onClick={() => alert("Downloading animation...")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition"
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
