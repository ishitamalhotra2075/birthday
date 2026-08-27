"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Sparkles, Flame, RotateCcw, Heart, Send, Moon, Star, Gift } from "lucide-react";

export default function InteractiveCake() {
  const { sisterName, sisterAge } = useSister();
  const [candleCount, setCandleCount] = useState(Math.min(sisterAge || 5, 12));
  // Track blown state of each candle
  const [blownCandles, setBlownCandles] = useState({});
  const [wishModalOpen, setWishModalOpen] = useState(false);
  const [wishText, setWishText] = useState("");
  const [lanterns, setLanterns] = useState([]);

  // Sync initial candle count when sisterAge changes
  useEffect(() => {
    const defaultCount = Math.min(sisterAge || 5, 12);
    setCandleCount(defaultCount);
    const initialBlown = {};
    for (let i = 0; i < defaultCount; i++) initialBlown[i] = false;
    setBlownCandles(initialBlown);
  }, [sisterAge]);

  const handleBlowCandle = (index) => {
    if (blownCandles[index]) return;

    soundEngine.playBlow();
    const updated = { ...blownCandles, [index]: true };
    setBlownCandles(updated);

    // Check if ALL candles are now blown out!
    const allBlown = Object.keys(updated).length === candleCount && Object.values(updated).every(Boolean);
    if (allBlown) {
      setTimeout(() => {
        soundEngine.playCelebrationFanfare();
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ["#FFD1DC", "#FFB6C1", "#E6E6FA", "#FFF0F5", "#FF69B4", "#FDE047", "#6EE7B7"],
        });
        setWishModalOpen(true);
      }, 300);
    }
  };

  const blowAllCandles = () => {
    soundEngine.playBlow();
    const allBlown = {};
    for (let i = 0; i < candleCount; i++) allBlown[i] = true;
    setBlownCandles(allBlown);

    setTimeout(() => {
      soundEngine.playCelebrationFanfare();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#FFD1DC", "#FFB6C1", "#E6E6FA", "#FFF0F5", "#FF69B4", "#FDE047"],
      });
      setWishModalOpen(true);
    }, 400);
  };

  const relightCandles = () => {
    soundEngine.playSparkle();
    const initialBlown = {};
    for (let i = 0; i < candleCount; i++) initialBlown[i] = false;
    setBlownCandles(initialBlown);
  };

  const updateCandleCount = (count) => {
    soundEngine.playPop();
    setCandleCount(count);
    const updated = {};
    for (let i = 0; i < count; i++) updated[i] = false;
    setBlownCandles(updated);
  };

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    soundEngine.playSparkle();
    setLanterns((prev) => [
      ...prev,
      { id: Date.now(), text: wishText, x: Math.random() * 70 + 15 },
    ]);
    setWishText("");
    setWishModalOpen(false);

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.4 },
      colors: ["#FDE047", "#F472B6", "#C084FC"],
    });
  };

  const candlesBlownCount = Object.values(blownCandles).filter(Boolean).length;

  return (
    <section id="cake" className="relative py-20 px-4 bg-gradient-to-b from-[#FFFDF9] via-pink-50/60 to-purple-50/40 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Title */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-heading font-semibold text-xs tracking-wider uppercase mb-3">
          <Sparkles className="w-4 h-4 text-pink-500" />
          <span>Interactive Birthday Cake</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-pink-600 mb-3">
          Make a Wish & Blow the Candles! 🎂
        </h2>
        <p className="font-body text-pink-700/80 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Click on each candle flame to blow it out! When all candles are blown out, your secret birthday wish will be unlocked! ✨
        </p>

        {/* Candle Count Selector */}
        <div className="flex items-center justify-center space-x-3 mb-10">
          <span className="text-xs font-heading font-bold text-pink-600 uppercase tracking-wide">
            Candles:
          </span>
          {[1, 3, 5, 8, 12].map((num) => (
            <button
              key={num}
              onClick={() => updateCandleCount(num)}
              className={`px-3 py-1.5 rounded-2xl text-xs font-heading font-bold transition-all ${
                candleCount === num
                  ? "bg-pink-500 text-white shadow-md scale-105"
                  : "bg-white text-pink-600 border border-pink-200 hover:bg-pink-100"
              }`}
            >
              {num} {num === 1 ? "Candle" : "Candles"}
            </button>
          ))}
        </div>

        {/* Cake Container */}
        <div className="relative max-w-md mx-auto my-8 p-6 sm:p-10 bg-white/70 backdrop-blur-md rounded-3xl border-2 border-pink-100 shadow-2xl flex flex-col items-center">
          {/* Candle Flames Row */}
          <div className="flex justify-center items-end space-x-2 sm:space-x-4 mb-2 z-20 min-h-[70px]">
            {Array.from({ length: candleCount }).map((_, idx) => {
              const isBlown = blownCandles[idx];
              return (
                <div
                  key={idx}
                  onClick={() => handleBlowCandle(idx)}
                  className="relative flex flex-col items-center cursor-pointer group"
                  title="Click to blow flame!"
                >
                  {/* Smoke particle when blown */}
                  {isBlown && (
                    <div className="absolute -top-8 w-4 h-8 flex flex-col items-center animate-smoke pointer-events-none">
                      <div className="w-2 h-2 rounded-full bg-gray-400/60 blur-[1px]"></div>
                      <div className="w-3 h-3 rounded-full bg-gray-300/40 blur-[1px] -mt-1"></div>
                    </div>
                  )}

                  {/* Flame */}
                  {!isBlown ? (
                    <motion.div
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-5 h-7 sm:w-6 sm:h-8 rounded-full bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 animate-flame shadow-md cursor-pointer mb-0.5"
                    >
                      <div className="w-2 h-3 bg-white/80 rounded-full mx-auto mt-1 blur-[0.5px]"></div>
                    </motion.div>
                  ) : (
                    <div className="w-1.5 h-3 bg-gray-400 rounded-t-full mb-0.5 opacity-60"></div>
                  )}

                  {/* Candle Stick */}
                  <div className="w-3.5 h-14 sm:w-4 sm:h-16 rounded-t-lg bg-gradient-to-r from-pink-300 via-pink-200 to-purple-300 border-x border-pink-400/40 shadow-xs relative overflow-hidden">
                    {/* Stripes pattern on candle */}
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.6)_25%,rgba(255,255,255,0.6)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.6)_75%)] bg-[length:10px_10px]"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Styled SVG Cake Artwork */}
          <div className="w-full max-w-[320px] relative z-10">
            <svg viewBox="0 0 300 220" className="w-full h-auto drop-shadow-xl">
              {/* Cake Stand Base */}
              <ellipse cx="150" cy="205" rx="140" ry="12" fill="#E2E8F0" opacity="0.6" />
              <path d="M40,200 Q150,215 260,200 L240,210 Q150,220 60,210 Z" fill="#CBD5E1" />
              <rect x="70" y="195" width="160" height="8" rx="4" fill="#F1F5F9" />

              {/* Bottom Tier (Strawberry Pink) */}
              <rect x="50" y="130" width="200" height="65" rx="12" fill="#FFB6C1" />
              {/* Bottom Tier Drips */}
              <path d="M50,130 Q60,150 75,130 Q90,155 105,130 Q120,150 135,130 Q150,155 165,130 Q180,150 195,130 Q210,155 225,130 Q240,150 250,130 L250,140 Q240,160 225,140 Q210,165 195,140 Q180,160 165,140 Q150,165 135,140 Q120,160 105,140 Q90,165 75,140 Q60,160 50,140 Z" fill="#FFF0F5" />
              {/* Sprinkles on Bottom Tier */}
              <circle cx="80" cy="170" r="3" fill="#FF69B4" />
              <circle cx="120" cy="180" r="2.5" fill="#FDE047" />
              <circle cx="170" cy="175" r="3" fill="#C084FC" />
              <circle cx="210" cy="168" r="2.5" fill="#6EE7B7" />

              {/* Middle Tier (Vanilla Cream) */}
              <rect x="80" y="75" width="140" height="60" rx="10" fill="#FFFDD0" />
              {/* Middle Tier Frosting Drips */}
              <path d="M80,75 Q92,92 105,75 Q118,95 130,75 Q143,92 155,75 Q168,95 180,75 Q192,92 205,75 Q215,90 220,75 L220,85 Q210,100 195,85 Q180,105 165,85 Q150,105 135,85 Q120,105 105,85 Q90,100 80,85 Z" fill="#FFD1DC" />
              {/* Cute Hearts on Middle Tier */}
              <path d="M110,105 Q110,100 114,100 Q118,100 118,105 Q118,110 114,114 L114,114 Q110,110 110,105 Z" fill="#FF69B4" />
              <path d="M150,105 Q150,100 154,100 Q158,100 158,105 Q158,110 154,114 L154,114 Q150,110 150,105 Z" fill="#FF69B4" />
              <path d="M180,105 Q180,100 184,100 Q188,100 188,105 Q188,110 184,114 L184,114 Q180,110 180,105 Z" fill="#FF69B4" />

              {/* Top Whipped Cream Swirls & Cherries */}
              <circle cx="100" cy="70" r="10" fill="#FFF0F5" />
              <circle cx="130" cy="68" r="11" fill="#FFF0F5" />
              <circle cx="160" cy="68" r="11" fill="#FFF0F5" />
              <circle cx="190" cy="70" r="10" fill="#FFF0F5" />

              {/* Strawberries / Cherries on Top */}
              <circle cx="115" cy="62" r="6" fill="#F43F5E" />
              <circle cx="175" cy="62" r="6" fill="#F43F5E" />
            </svg>
          </div>

          {/* Status & Control Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full">
            <button
              onClick={blowAllCandles}
              className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-heading font-bold text-sm shadow-md hover:shadow-lg hover:scale-102 transition-all flex items-center justify-center gap-1.5"
            >
              <Flame className="w-4 h-4" />
              <span>Blow All Candles</span>
            </button>

            <button
              onClick={relightCandles}
              className="w-full py-2.5 px-4 rounded-2xl bg-pink-100 text-pink-700 hover:bg-pink-200 font-heading font-bold text-sm transition-all flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Relight Candles</span>
            </button>
          </div>
        </div>

        {/* Floating Sky Lanterns Displayed when wishes sent */}
        {lanterns.length > 0 && (
          <div className="relative w-full h-40 my-4 overflow-hidden bg-gradient-to-b from-slate-900 via-purple-950 to-pink-950 rounded-3xl p-4 shadow-xl text-left">
            <div className="text-xs text-amber-200 font-heading font-semibold flex items-center gap-1 mb-2">
              <Moon className="w-4 h-4 text-yellow-300" />
              <span>{sisterName}'s Floating Birthday Wish Lanterns Sky ✨</span>
            </div>
            {lanterns.map((l) => (
              <motion.div
                key={l.id}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: -60, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 8, ease: "easeOut" }}
                style={{ left: `${l.x}%` }}
                className="absolute flex items-center space-x-2 bg-gradient-to-t from-amber-500 to-yellow-300 px-3 py-1.5 rounded-full text-slate-900 font-heading font-bold text-xs shadow-lg shadow-amber-500/50"
              >
                <span>🏮</span>
                <span className="truncate max-w-[150px]">{l.text}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Make a Wish Modal */}
      <AnimatePresence>
        {wishModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pink-950/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-md bg-white border-4 border-pink-200 shadow-2xl rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden"
            >
              <div className="w-16 h-16 rounded-full bg-pink-100 text-pink-500 mx-auto flex items-center justify-center text-3xl mb-4 animate-bounce">
                🎉
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-pink-600 mb-2">
                All Candles Blown Out! ✨
              </h3>
              <p className="text-sm text-pink-700/80 font-body mb-6">
                Yay {sisterName}! Your candles are blown out! Now type your secret birthday wish below to launch it into the sky 🏮✨
              </p>

              <form onSubmit={handleSendWish} className="space-y-4">
                <input
                  type="text"
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="e.g. World travel, endless ice cream, & eternal happiness! 💖"
                  className="w-full px-4 py-3 rounded-2xl bg-pink-50 border-2 border-pink-200 outline-none focus:border-pink-400 text-sm font-heading font-medium text-pink-800"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-heading font-bold text-sm rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Launch Wish Lantern ✨</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWishModalOpen(false)}
                    className="px-4 py-3 bg-pink-100 text-pink-600 font-heading font-bold text-sm rounded-2xl"
                  >
                    Close
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
