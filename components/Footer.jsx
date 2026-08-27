"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Heart, Sparkles, Share2, Edit3, ArrowUp } from "lucide-react";

export default function Footer() {
  const { sisterName, sisterNickname, setIsModalOpen } = useSister();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    soundEngine.playSparkle();
    confetti({
      particleCount: 50,
      spread: 60,
      colors: ["#FFD1DC", "#FFB6C1", "#FF69B4"],
    });

    const shareData = {
      title: `Happy Birthday ${sisterName}! 🎂✨`,
      text: `Check out this cute birthday celebration page for ${sisterName} (${sisterNickname})! 💕`,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const scrollToTop = () => {
    soundEngine.playPop();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-16 pb-12 px-4 bg-gradient-to-b from-[#FFFDF9] via-pink-100/60 to-purple-100/80 border-t border-pink-200 text-center overflow-hidden">
      {/* Decorative Sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-4 left-10 text-xl animate-float">✨</div>
        <div className="absolute top-8 right-12 text-xl animate-float-slow">💖</div>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Floating Heart Icon */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-400 to-rose-400 text-white flex items-center justify-center text-xl shadow-lg shadow-pink-300/50 mb-4 animate-bounce">
          💖
        </div>

        <h3 className="font-heading font-bold text-2xl text-pink-700 mb-2">
          Made With Endless Love for {sisterName} ({sisterNickname}) 💕
        </h3>

        <p className="font-body text-sm text-pink-600/80 max-w-md mx-auto mb-6">
          Wishing you a year filled with sweet surprises, endless warm hugs, victory cupcakes, and magic! 🎈✨
        </p>

        {/* Share & Customize Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            onClick={handleShare}
            className="px-5 py-2.5 rounded-2xl bg-white text-pink-600 border border-pink-200 hover:bg-pink-50 font-heading font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4 text-pink-500" />
            <span>{copied ? "Link Copied! 📋" : "Share Celebration Page 💕"}</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              setIsModalOpen(true);
            }}
            className="px-5 py-2.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-heading font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Sister Name ✏️</span>
          </button>
        </div>

        {/* Back to Top button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-white text-pink-500 border border-pink-200 hover:bg-pink-50 shadow-md hover:scale-110 transition-transform mb-6"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        <p className="text-xs text-pink-400 font-medium">
          © {new Date().getFullYear()} Sister's Birthday Special • Created with Framer Motion & Next.js 🎂
        </p>
      </div>
    </footer>
  );
}
