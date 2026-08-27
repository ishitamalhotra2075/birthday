"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Sparkles, Music, Edit3, Heart, Cake, Mail, Image, Gamepad2 } from "lucide-react";

export default function Navbar() {
  const { sisterName, sisterNickname, setIsModalOpen, musicPlaying, setMusicPlaying } = useSister();
  const [activeNote, setActiveNote] = useState("");

  const triggerConfetti = () => {
    soundEngine.playSparkle();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.1 },
      colors: ["#FFD1DC", "#FFB6C1", "#E6E6FA", "#FFF0F5", "#FF69B4"],
    });
  };

  const toggleMusic = () => {
    soundEngine.playPop();
    const isPlaying = soundEngine.playHappyBirthdaySong((note) => {
      setActiveNote(note ? `🎵 ${note}` : "");
    });
    setMusicPlaying(isPlaying);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-3 bg-white/70 backdrop-blur-lg border-b border-pink-100 shadow-sm transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand & Sister Title */}
        <a href="#hero" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-300 via-pink-400 to-purple-300 flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform">
            🎂
          </div>
          <div>
            <span className="font-heading font-bold text-lg sm:text-xl text-pink-600 group-hover:text-pink-700 transition-colors flex items-center gap-1.5">
              {sisterName}'s Birthday <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            </span>
            <span className="block text-[11px] font-medium text-pink-400 -mt-1">
              Dedicated to {sisterNickname || "Sister"} 💕
            </span>
          </div>
        </a>

        {/* Section Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-pink-50/80 p-1.5 rounded-full border border-pink-100">
          <a
            href="#hero"
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-pink-700 hover:bg-white hover:shadow-xs transition-all flex items-center gap-1"
          >
            <span>🎈</span> Home
          </a>
          <a
            href="#cake"
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-pink-700 hover:bg-white hover:shadow-xs transition-all flex items-center gap-1"
          >
            <Cake className="w-3.5 h-3.5 text-pink-500" /> Cake
          </a>
          <a
            href="#letter"
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-pink-700 hover:bg-white hover:shadow-xs transition-all flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5 text-pink-500" /> Letter
          </a>
          <a
            href="#gallery"
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-pink-700 hover:bg-white hover:shadow-xs transition-all flex items-center gap-1"
          >
            <Image className="w-3.5 h-3.5 text-pink-500" /> Gallery
          </a>
          <a
            href="#game"
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-pink-700 hover:bg-white hover:shadow-xs transition-all flex items-center gap-1"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-pink-500" /> Mini-Game
          </a>
        </div>

        {/* Actions (Music, Confetti, Customize) */}
        <div className="flex items-center space-x-2">
          {/* Music Toggle */}
          <button
            onClick={toggleMusic}
            className={`px-3 py-2 rounded-2xl text-xs font-heading font-bold flex items-center gap-1.5 transition-all shadow-xs ${
              musicPlaying
                ? "bg-pink-500 text-white animate-pulse"
                : "bg-pink-100 text-pink-700 hover:bg-pink-200"
            }`}
            title="Play Happy Birthday Song"
          >
            <Music className={`w-4 h-4 ${musicPlaying ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">
              {musicPlaying ? activeNote || "Playing..." : "Song"}
            </span>
          </button>

          {/* Confetti Burst */}
          <button
            onClick={triggerConfetti}
            className="px-3 py-2 rounded-2xl bg-gradient-to-r from-amber-200 via-pink-200 to-rose-200 text-pink-800 text-xs font-heading font-bold hover:scale-105 active:scale-95 transition-all shadow-xs flex items-center gap-1"
            title="Throw Confetti!"
          >
            <span>🎉</span>
            <span className="hidden sm:inline">Confetti</span>
          </button>

          {/* Customize Sister Name */}
          <button
            onClick={() => {
              soundEngine.playPop();
              setIsModalOpen(true);
            }}
            className="p-2 rounded-2xl bg-pink-100 text-pink-600 hover:bg-pink-200 hover:text-pink-800 transition-all shadow-xs"
            title="Customize Sister Name & Settings"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
