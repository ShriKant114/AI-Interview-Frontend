import React from "react";

export default function AboutUs() {
  return (
    <section className="max-w-screen-xl mx-auto px-[5%] py-15 gap-12 bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-2xl">
      <div className="w-full">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-6 text-center text-white">
          About Us
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-base md:text-lg mb-12 text-center leading-relaxed max-w-5xl mx-auto">
          At InterviewIQ, we know how overwhelming interviews can feel. That’s why we created a space where you can practice confidently with the help of AI. Whether you're brushing up on frontend, backend, or even technical HR rounds — our platform is designed to give you that real interview experience without the pressure.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {[
            {
              title: "Real-Life Simulation",
              desc: "Feel like you're in an actual interview room. Real questions. Real scenarios. Real growth.",
            },
            {
              title: "Instant AI Feedback",
              desc: "Get quick, smart feedback on your answers — know what’s working and what needs polish.",
            },
            {
              title: "Multiple Interview Tracks",
              desc: "Choose what you want to master: frontend, backend, Python, AI/ML, HR and more.",
            },
            {
              title: "Practice Your Way",
              desc: "No schedules. No stress. Just open InterviewIQ whenever you’re ready to grow.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1a1b1e] p-6 rounded-xl text-center shadow-lg border border-[#2c2c2e] hover:scale-[1.04] transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
