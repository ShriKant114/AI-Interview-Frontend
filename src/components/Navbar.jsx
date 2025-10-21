import React from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react"; // Lucide user icon
import logo from "../assets/logo.png";

export default function Navbar({ userName = "Shrikant", userImage }) {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/"); // Home page route
  };

  return (
    <nav className="w-full bg-black text-white mt-8">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-2 py-2">
        {/* Left Side: Logo + Brand */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={goHome} // Click pe navigate
        >
          <img
            src={logo}
            alt="InterviewIQ Logo"
            className="w-12 h-12 object-contain rounded-xl"
          />
          <div>
            <div className="text-2xl font-bold tracking-wide">InterviewIQ</div>
            <div className="text-sm text-gray-400">AI interview practice</div>
          </div>
        </div>

        {/* Right Side: User Avatar */}
        <div className="flex items-center">
          {userImage ? (
            <img
              src={userImage}
              alt={`${userName} Avatar`}
              className="w-12 h-12 rounded-full border-2 border-gray-600 object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-600">
              <User className="w-6 h-6 text-white" />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
