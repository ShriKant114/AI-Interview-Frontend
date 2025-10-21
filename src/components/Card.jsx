import React from "react";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import cardsData from "../data/Cardsdata";

export default function InterviewCards() {

  const navigate = useNavigate(); // ✅ Initialize navigate

  return (
    <section className="max-w-screen-xl mx-auto flex flex-col items-center py-20 gap-12 rounded-2xl mt-10 px-4 md:px-0">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white mb-10 tracking-wide">
        Practice Interview Categories
      </h2>

      {/* Grid */}
      <div className="grid gap-10 w-full grid-cols-[repeat(auto-fit,minmax(320px,1fr))] justify-center">
        {cardsData.map((card, index) => (
          <div
            key={index}
            className="relative bg-gradient-to-br from-[#1c1c20]/90 to-[#0f0f12]/90 backdrop-blur-xl 
                       rounded-3xl border border-[#2c2c2c]/60 p-8 shadow-lg
                       hover:shadow-[0_0_35px_rgba(99,102,241,0.5)]
                       hover:-translate-y-2 transition-all duration-300 flex flex-col"
          >
            {/* Tag */}
            <div className="absolute top-0 right-0 bg-indigo-600/90 text-xs px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl text-white font-semibold tracking-wide shadow-md">
              {card.tag}
            </div>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              {/* Circular Icon (smaller) */}
              <div
                className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-md
                            bg-gradient-to-br ${card.color} transition-transform duration-300 hover:scale-110`}
              >
                {card.icon ? (
                  <card.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                ) : (
                  <span className="text-base md:text-lg font-bold text-white">{card.initials}</span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-white leading-snug tracking-wide">
                {card.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed flex-grow">
              {card.desc}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <p className="text-yellow-400 text-sm font-medium">{card.rating} / 5</p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto">
              {/* Participants */}
              <div className="flex -space-x-3">
                {["U1", "U2", "U3"].map((user, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center 
                               text-xs text-gray-300 border border-gray-700 shadow-md"
                  >
                    {user}
                  </div>
                ))}
              </div>

              {/* Button */}
              <button onClick={() => navigate("/InterviewUI")}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 
                                 text-white px-5 py-2.5 rounded-full text-sm md:text-base font-semibold 
                                 shadow-lg hover:shadow-[0_0_20px_rgba(79,70,229,0.7)] 
                                 transition-all duration-300">


                Take Interview
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
