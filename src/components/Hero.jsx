import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import heroImage from "../assets/hero.png";

export default function HeroSection() {
    const navigate = useNavigate(); // ✅ Initialize navigate

    return (
        <section className="max-w-screen-xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-[5%] py-24 gap-12 bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-2xl mt-10">

            {/* Text Content */}
            <div className="max-w-xl text-center md:text-left">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-6 leading-tight text-white">
                    Get Interview-Ready with <br className="hidden md:block" />
                    AI-Powered Practice & Feedback
                </h1>
                <p className="text-gray-400 text-base md:text-lg mb-10">
                    Practice real interview questions and get instant feedback in real-time to improve faster.
                </p>

                <button
                    onClick={() => navigate("/InterviewUI")} // ✅ Now it works
                    className="bg-gradient-to-r from-cyan-700 to-indigo-600 text-white py-3 px-6 text-xl font-bold rounded-2xl shadow-xl transform hover:scale-105 hover:from-cyan-600 hover:to-indigo-500 transition-all duration-300"
                >
                    Start an Interview
                </button>
            </div>

            {/* Hero Image */}
            <div className="w-full max-w-md mx-auto transform hover:scale-101 transition-transform duration-500">
                <img
                    src={heroImage}
                    alt="AI Interview Robot"
                    className="w-full rounded-3xl shadow-2xl object-cover"
                />
            </div>
        </section>
    );
}
