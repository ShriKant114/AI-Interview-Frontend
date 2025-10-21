import React from "react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/yourusername",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    invert: true,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
    img: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/yourusername",
    img: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/yourusername",
    img: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 lg:px-8">
        {/* Left Text */}
        <div className="text-center md:text-left text-gray-400 text-sm mb-4 md:mb-0">
          © 2025 Your Name. All rights reserved. |{" "}
          <a href="#" className="text-blue-400 hover:underline">
            Terms & Conditions
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6 justify-center">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transform hover:scale-110 hover:shadow-lg transition-all duration-300 rounded-full p-1"
            >
              <img
                src={link.img}
                alt={link.name}
                className={`w-6 h-6 ${link.invert ? "invert" : ""}`}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
