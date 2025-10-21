import React, { useState } from "react";

export default function VoiceInterview() {
  const [response, setResponse] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🎤 Speech Recognition (User speaks)
  const listen = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.start();
    setListening(true);

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("User said:", transcript);
      setListening(false);
      sendToBackend(transcript);
    };

    recognition.onerror = (err) => {
      console.error("Speech recognition error:", err);
      setListening(false);
    };
  };

  // 📤 Send text to backend
  const sendToBackend = async (query) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      if (data.response) {
        setResponse(data.response);
        speakAndListen(data.response); // Gemini voice + auto start user listen
      } else {
        setResponse("Error: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      setResponse("Server not reachable");
    }
    setLoading(false);
  };

  // 🔊 Text-to-Speech + Auto Listen after Gemini finishes
  const speakAndListen = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-IN";
    utter.rate = 1;

    // Jab Gemini bolna khatam kare, automatically user ke liye listen start kare
    utter.onend = () => {
      listen();
    };

    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6">
      <h1 className="text-2xl font-bold mb-6">🎙 AI Voice Chat (Gemini Backend)</h1>

      <button
        onClick={listen}
        disabled={listening || loading}
        className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-500 transition shadow-lg"
      >
        {listening ? "Listening..." : loading ? "Thinking..." : "🎤 Speak Now"}
      </button>

      <div className="mt-6 w-full max-w-xl bg-gray-900 p-6 rounded-xl border border-gray-700 text-left">
        <p className="text-cyan-400 font-semibold">Response:</p>
        <p className="text-gray-200 mt-2">{response || "No response yet..."}</p>
      </div>
    </div>
  );
}
