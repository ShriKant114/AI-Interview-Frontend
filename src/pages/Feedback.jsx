import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Feedback() {
  const [qaHistory, setQaHistory] = useState([]);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await fetch("http://127.0.0.1:3000/feedback");
        const data = await res.json();
        setQaHistory(data.history);
      } catch (err) {
        console.error("Error fetching feedback:", err);
      }
    };

    fetchFeedback();
  }, []);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center pt-10 text-white">
        <h1 className="text-3xl font-bold mb-6">Interview Feedback</h1>

        {qaHistory.length === 0 ? (
          <p>No feedback available yet.</p>
        ) : (
          <div className="w-[90%] max-w-4xl flex flex-col gap-4">
            {qaHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg ${
                  msg.role === "user"
                    ? "bg-gray-700 text-cyan-400"
                    : "bg-gray-800 text-white"
                }`}
              >
                <strong>{msg.role === "user" ? "You" : "AI"}:</strong>{" "}
                {msg.content}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
