import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Human from "../assets/hm.png";
import { useNavigate } from "react-router-dom";
import { MessageSquare, RefreshCcw, LogOut } from "lucide-react";

export default function VoiceChat() {
  const [started, setStarted] = useState(false);
  const [interviewEnded, setInterviewEnded] = useState(false);
  const [time, setTime] = useState(0);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [userSpeaking, setUserSpeaking] = useState(false);
  const [response, setResponse] = useState("");
  const [history, setHistory] = useState([]);

  const navigate = useNavigate();

  // Timer
  useEffect(() => {
    let interval;
    if (started) interval = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [started]);

  const formatTime = (t) => {
    const m = Math.floor(t / 60).toString().padStart(2, "0");
    const s = (t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Speech Recognition (listen)
  const listen = (callback) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Speech Recognition not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = true;

    let finalTranscript = "";
    let silenceTimer;

    setUserSpeaking(true);
    recognition.start();

    recognition.onresult = (e) => {
      let interimTranscript = "";
      for (let i = e.resultIndex; i < e.results.length; ++i) {
        if (e.results[i].isFinal) finalTranscript += e.results[i][0].transcript + " ";
        else interimTranscript += e.results[i][0].transcript;
      }

      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        recognition.stop();
      }, 4000); // 4 seconds of silence
    };

    recognition.onend = () => {
      setUserSpeaking(false);
      if (finalTranscript.trim() !== "") callback(finalTranscript.trim());
    };

    recognition.onerror = (e) => {
      console.error("Speech recognition error:", e);
      setUserSpeaking(false);
    };
  };

  // Text-to-Speech
  const speakText = (text, callback) => {
    if (!text) return;
    setAiSpeaking(true);
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-IN";
    utter.rate = 1;
    utter.onend = () => {
      setAiSpeaking(false);
      if (callback) callback();
    };
    window.speechSynthesis.speak(utter);
  };
      
  // importing a variable from .env file
  const API_URL = import.meta.env.VITE_API_URL;

  // Send message to backend
  const sendToBackend = async (userMessage) => {
    try {
      const res = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history }),
      });
      const data = await res.json();
      setResponse(data.reply);
      setHistory(data.history);
      speakText(data.reply, () => listen(sendToBackend));
    } catch {
      setResponse("⚠️ Backend not reachable.");
    }
  };



  // Start Interview
  const handleStart = async () => {
    setStarted(true);
    setTime(0);
    setHistory([]);
    try {
       const res = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "", history: [] }),
      });
      const data = await res.json();
      setResponse(data.reply);
      setHistory(data.history);
      speakText(data.reply, () => listen(sendToBackend));
    } catch {
      setResponse("⚠️ Could not connect to backend.");
    }
  };

  // Repeat last AI response
  const handleRepeat = () => {
    window.speechSynthesis.cancel();
    speakText(response);
  };

  /// 🚪 Leave Interview
const handleLeave = async () => {
  window.speechSynthesis.cancel();
  setStarted(false);
  setAiSpeaking(false);
  setUserSpeaking(false);
  setResponse("");
  setHistory([]);
  setTime(0);

  // Mark interview as ended
  setInterviewEnded(true);

  // Redirect to feedback page FIRST
  navigate("/feedback");

  // Fir backend reset
try {
  await fetch(`${API_URL}/reset`, { method: "POST" });
  console.log("Interview reset on backend");
} catch {
  console.warn("Failed to reset interview on backend.");
}


};




  // Go to feedback page
  const handleFeedback = () => {
    navigate("/feedback");
  };

  return (
    <>
      <Navbar />
      <div className="flex flex-col pt-10 items-center justify-center text-white">
        <div
          className="w-full max-w-6xl flex flex-col items-center justify-center py-10 gap-8 
          bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-2xl shadow-2xl 
          border border-gray-800 relative"
        >
          {started && (
            <div className="absolute top-4 right-4 bg-[#111]/90 text-cyan-400 px-4 py-2 rounded-lg">
              {formatTime(time)}
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-12 items-center justify-center">
            {/* AI Avatar */}
            <div
              className={`bg-gradient-to-b from-purple-800 to-purple-900 rounded-2xl p-8 
              w-87 h-70 flex flex-col justify-center items-center shadow-lg border border-purple-700 
              ${aiSpeaking ? "speaking" : ""}`}
            >
              <div className="w-28 h-28 flex items-center justify-center rounded-full bg-purple-600 shadow-lg relative">
                <MessageSquare className="w-14 h-14 text-white" />
                {aiSpeaking && (
                  <div className="absolute top-0 right-0 w-6 h-6 rounded-full bg-cyan-400 animate-pulse"></div>
                )}
              </div>
              <p className="mt-6 text-xl font-semibold">Interview IQ</p>
            </div>

            {/* User Avatar */}
            <div
              className={`bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 
              w-87 h-70 flex flex-col justify-center items-center shadow-lg border border-gray-700 
              ${userSpeaking ? "speaking" : ""}`}
            >
              <div className="relative w-28 h-28">
                <img
                  src={Human}
                  alt="user"
                  className="w-28 h-28 rounded-full border-4 border-gray-700 shadow-md"
                />
                {userSpeaking && (
                  <div className="absolute top-0 right-0 w-6 h-6 rounded-full bg-cyan-400 animate-pulse"></div>
                )}
              </div>
              <p className="mt-6 text-xl font-semibold">You</p>
            </div>
          </div>

          {/* Response Box */}
          <div className="bg-[#1a1a22] px-6 py-4 rounded-xl w-[90%] max-w-3xl text-left shadow-md border border-gray-700">
            <p className="text-lg text-gray-200">
              <span className="text-cyan-400 font-bold">Response: </span>
              {response || "No response yet..."}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-6 mt-4">
            {!started && !interviewEnded && (
              <button
                onClick={handleStart}
                className="px-8 py-3 flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 transition shadow-lg"
              >
                Start Interview
              </button>
            )}

            {started && !interviewEnded && (
              <>
                <button
                  onClick={handleRepeat}
                  className="px-8 py-3 flex items-center gap-2 rounded-lg bg-[#1e1e27] hover:bg-[#2a2a36] transition shadow-lg"
                >
                  <RefreshCcw className="w-5 h-5" /> Repeat
                </button>

                <button
                  onClick={handleLeave}
                  className="px-8 py-3 flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-500 transition shadow-lg"
                >
                  <LogOut className="w-5 h-5" /> Leave
                </button>
              </>
            )}

            {interviewEnded && (
              <button
                onClick={handleFeedback}
                className="px-8 py-3 flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-500 transition shadow-lg"
              >
                <LogOut className="w-5 h-5" /> Feedback
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .speaking {
          animation: pulse-border 1s infinite alternate;
        }
        @keyframes pulse-border {
          0% {
            box-shadow: 0 0 10px 2px rgba(0, 255, 255, 0.6);
          }
          50% {
            box-shadow: 0 0 20px 4px rgba(0, 255, 255, 0.3);
          }
          100% {
            box-shadow: 0 0 10px 2px rgba(0, 255, 255, 0.6);
          }
        }
        .animate-pulse {
          animation: pulse 1s infinite;
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.3;
          }
          100% {
            transform: scale(1);
            opacity: 0.7;
          }
        }
      `}</style>
    </>
  );
}
