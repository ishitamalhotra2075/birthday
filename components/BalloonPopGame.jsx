"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Gamepad2, Trophy, Sparkles, RefreshCw, Heart } from "lucide-react";

export default function BalloonPopGame() {
  const { sisterName } = useSister();

  const compliments = [
    "You are 100% pure sunshine! ☀️",
    "World's Sweetest Sister Award 🏆",
    "Partner in Crime for Life! 👯‍♀️",
    "Queen of Good Vibes & Smiles ✨",
    "Best Listener in the Whole World 💖",
    "Master of Cute Hugs & Laughs 🫂",
    "You Deserve All The Cupcakes! 🧁",
    "10/10 Sibling Rating ⭐⭐⭐⭐⭐",
  ];

  const initialBalloons = [
    { id: 1, color: "from-pink-300 to-rose-400", x: 15, y: 20, emoji: "💖", popped: false },
    { id: 2, color: "from-purple-300 to-indigo-400", x: 40, y: 40, emoji: "👑", popped: false },
    { id: 3, color: "from-amber-200 to-orange-300", x: 70, y: 15, emoji: "✨", popped: false },
    { id: 4, color: "from-pink-400 to-purple-400", x: 25, y: 70, emoji: "🦄", popped: false },
    { id: 5, color: "from-rose-300 to-pink-500", x: 60, y: 65, emoji: "🧁", popped: false },
    { id: 6, color: "from-purple-400 to-pink-300", x: 80, y: 50, emoji: "🌸", popped: false },
  ];

  const [gameBalloons, setGameBalloons] = useState(initialBalloons);
  const [score, setScore] = useState(0);
  const [lastCompliment, setLastCompliment] = useState("");

  const popGameBalloon = (id) => {
    soundEngine.playPop();
    confetti({
      particleCount: 35,
      spread: 60,
      colors: ["#FF69B4", "#FDE047", "#C084FC"],
    });

    const chosenCompliment = compliments[Math.floor(Math.random() * compliments.length)];
    setLastCompliment(chosenCompliment);
    setScore((prev) => prev + 100);

    setGameBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );
  };

  const resetGame = () => {
    soundEngine.playSparkle();
    setGameBalloons(initialBalloons.map((b) => ({ ...b, popped: false })));
    setScore(0);
    setLastCompliment("");
  };

  const allPopped = gameBalloons.every((b) => b.popped);

  return (
    <section id="game" className="relative py-20 px-4 bg-gradient-to-b from-purple-50/30 via-pink-50/60 to-[#FFFDF9]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Title */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-heading font-semibold text-xs tracking-wider uppercase mb-3">
          <Gamepad2 className="w-4 h-4 text-pink-500" />
          <span>Sister Mini-Game</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-pink-600 mb-3">
          Pop Balloons for Surprises! 🎈✨
        </h2>
        <p className="font-body text-pink-700/80 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Tap on each floating balloon to pop it and collect sweet birthday compliments & points for {sisterName}!
        </p>

        {/* Scoreboard Bar */}
        <div className="flex items-center justify-between max-w-md mx-auto p-4 bg-white/80 backdrop-blur-md rounded-2xl border-2 border-pink-100 shadow-md mb-6">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="font-heading font-bold text-sm text-pink-700">
              Score: <span className="text-pink-600 text-lg">{score}</span> pts
            </span>
          </div>

          <button
            onClick={resetGame}
            className="px-3 py-1.5 rounded-xl bg-pink-100 text-pink-700 hover:bg-pink-200 font-heading font-bold text-xs transition-all flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Game
          </button>
        </div>

        {/* Compliment Banner */}
        {lastCompliment && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="max-w-md mx-auto mb-6 p-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-heading font-bold text-sm shadow-md"
          >
            ✨ {lastCompliment}
          </motion.div>
        )}

        {/* Game Playfield */}
        <div className="relative max-w-2xl h-80 sm:h-96 mx-auto bg-gradient-to-b from-pink-100/50 via-purple-50/40 to-white/60 rounded-3xl border-4 border-pink-200 shadow-xl overflow-hidden p-4">
          {gameBalloons.map((b) => {
            if (b.popped) return null;
            return (
              <motion.div
                key={b.id}
                animate={{
                  y: [0, -15, 0],
                  rotate: [-3, 3, -3],
                }}
                transition={{
                  duration: 3 + b.id * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ top: `${b.y}%`, left: `${b.x}%` }}
                onClick={() => popGameBalloon(b.id)}
                className="absolute cursor-pointer group"
              >
                <div
                  className={`w-16 h-20 sm:w-20 sm:h-24 rounded-full bg-gradient-to-tr ${b.color} shadow-lg shadow-pink-300/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform relative`}
                >
                  {b.emoji}
                  <div className="absolute top-2 left-3 w-4 h-6 bg-white/40 rounded-full blur-[1px]"></div>
                </div>
                <div className="w-0.5 h-10 bg-pink-300 mx-auto"></div>
              </motion.div>
            );
          })}

          {allPopped && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center text-3xl mb-3 animate-bounce">
                🏆
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-pink-600 mb-2">
                All Balloons Popped! 🎉
              </h3>
              <p className="text-sm text-pink-700/80 font-body mb-4">
                You've unlocked the <strong>Ultimate Sister Champion Badge</strong>! 💖
              </p>
              <button
                onClick={resetGame}
                className="px-6 py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-heading font-bold rounded-2xl shadow-md hover:scale-105 transition-all"
              >
                Play Again ✨
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
