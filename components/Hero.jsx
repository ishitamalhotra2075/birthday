"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Sparkles, Heart, Cake, Mail, Play, Wand2 } from "lucide-react";

export default function Hero() {
  const { sisterName, sisterNickname, setIsModalOpen, setMusicPlaying } = useSister();

  // Floating Balloons state
  const [balloons, setBalloons] = useState([
    { id: 1, color: "bg-pink-400", x: "8%", delay: 0, speed: 18, emoji: "🎈", popped: false },
    { id: 2, color: "bg-purple-300", x: "20%", delay: 3, speed: 22, emoji: "💖", popped: false },
    { id: 3, color: "bg-rose-300", x: "35%", delay: 1, speed: 19, emoji: "🎂", popped: false },
    { id: 4, color: "bg-amber-200", x: "50%", delay: 4, speed: 24, emoji: "✨", popped: false },
    { id: 5, color: "bg-pink-300", x: "65%", delay: 2, speed: 20, emoji: "🦄", popped: false },
    { id: 6, color: "bg-purple-400", x: "80%", delay: 5, speed: 21, emoji: "🌸", popped: false },
    { id: 7, color: "bg-rose-400", x: "90%", delay: 1.5, speed: 17, emoji: "🎉", popped: false },
  ]);

  // Initial trigger of confetti on page load
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.3 },
        colors: ["#FFD1DC", "#FFB6C1", "#E6E6FA", "#FFF0F5", "#FF69B4", "#FDE047"],
      });
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const popBalloon = (id) => {
    soundEngine.playPop();
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.5 },
      colors: ["#FF69B4", "#FFB6C1", "#E6E6FA"],
    });

    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );

    // Respawn balloon after 2 seconds
    setTimeout(() => {
      setBalloons((prev) =>
        prev.map((b) => (b.id === id ? { ...b, popped: false } : b))
      );
    }, 2500);
  };

  const handlePlaySong = () => {
    soundEngine.playPop();
    const isPlaying = soundEngine.playHappyBirthdaySong();
    setMusicPlaying(isPlaying);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-28 pb-16 px-4 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-pink-100/80 via-purple-50/50 to-[#FFFDF9]"
    >
      {/* Floating Animated Background Balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={
              b.popped
                ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] }
                : { y: "-20vh", opacity: [0, 0.9, 0.9, 0] }
            }
            transition={
              b.popped
                ? { duration: 0.25 }
                : {
                    duration: b.speed,
                    repeat: Infinity,
                    delay: b.delay,
                    ease: "linear",
                  }
            }
            style={{ left: b.x }}
            onClick={() => popBalloon(b.id)}
            className="absolute pointer-events-auto cursor-pointer group"
          >
            <div className="relative flex flex-col items-center">
              <div
                className={`w-14 h-18 sm:w-16 sm:h-20 rounded-full ${b.color} shadow-lg shadow-pink-200/50 flex items-center justify-center text-xl sm:text-2xl group-hover:scale-110 transition-transform`}
              >
                {b.emoji}
                <div className="absolute top-2 left-3 w-4 h-6 bg-white/40 rounded-full blur-[1px]"></div>
              </div>
              <div className="w-0.5 h-12 bg-pink-300/60"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 text-3xl animate-float">✨</div>
        <div className="absolute top-1/3 right-12 text-3xl animate-float-slow">💖</div>
        <div className="absolute bottom-1/4 left-1/6 text-2xl animate-float">🌸</div>
        <div className="absolute top-1/2 right-1/5 text-2xl animate-float-slow">🦄</div>
        <div className="absolute bottom-1/3 right-10 text-3xl animate-float">🧁</div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Cute Birthday Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/90 border-2 border-pink-200 shadow-md mb-6"
        >
          <span className="text-xl">🎂</span>
          <span className="font-heading font-bold text-xs sm:text-sm text-pink-600 tracking-wide uppercase">
            Official Birthday Celebration Page
          </span>
          <span className="text-xl">✨</span>
        </motion.div>

        {/* Animated Big Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 leading-tight mb-4 drop-shadow-sm"
        >
          Happy Birthday, <br />
          <span className="relative inline-block text-pink-600 underline decoration-pink-300 decoration-wavy underline-offset-8">
            {sisterName}! 💕
          </span>
        </motion.h1>

        {/* Subtitle / Sweet tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg sm:text-2xl text-pink-700/80 max-w-2xl mx-auto mb-8 font-medium leading-relaxed"
        >
          To the world's most wonderful, sweet, and mischievous sister{" "}
          <span className="inline-block font-bold text-pink-600">({sisterNickname})</span>!
          May your day be overflowing with magic, cake, floating balloons, and endless laughter! 🎈✨
        </motion.p>

        {/* Interactive Action Buttons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10"
        >
          <a
            href="#cake"
            onClick={() => soundEngine.playSparkle()}
            className="px-6 py-3.5 rounded-3xl bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 hover:from-pink-500 hover:to-rose-500 text-white font-heading font-bold text-base sm:text-lg shadow-lg shadow-pink-300/60 hover:shadow-pink-400/80 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
          >
            <Cake className="w-5 h-5" />
            <span>Blow Candles 🎂</span>
          </a>

          <a
            href="#letter"
            onClick={() => soundEngine.playSparkle()}
            className="px-6 py-3.5 rounded-3xl bg-white text-pink-600 border-2 border-pink-200 hover:bg-pink-50 hover:border-pink-300 font-heading font-bold text-base sm:text-lg shadow-md hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
          >
            <Mail className="w-5 h-5 text-pink-500" />
            <span>Read Love Note 💌</span>
          </a>

          <button
            onClick={handlePlaySong}
            className="px-6 py-3.5 rounded-3xl bg-purple-100 text-purple-700 border-2 border-purple-200 hover:bg-purple-200 font-heading font-bold text-base sm:text-lg shadow-md hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
          >
            <Play className="w-5 h-5 fill-purple-600 text-purple-600" />
            <span>Play Song 🎵</span>
          </button>
        </motion.div>


      </div>
    </section>
  );
}
