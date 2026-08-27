"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSister } from "../context/SisterContext";
import { Sparkles, Heart, X, Check, Gift } from "lucide-react";
import { soundEngine } from "../utils/audio";

export default function SisterNameModal() {
  const {
    sisterName,
    sisterNickname,
    sisterAge,
    customMessage,
    isModalOpen,
    setIsModalOpen,
    saveDetails,
  } = useSister();

  const [name, setName] = useState(sisterName);
  const [nickname, setNickname] = useState(sisterNickname);
  const [age, setAge] = useState(sisterAge);
  const [message, setMessage] = useState(customMessage);

  useEffect(() => {
    setName(sisterName);
    setNickname(sisterNickname);
    setAge(sisterAge);
    setMessage(customMessage);
  }, [sisterName, sisterNickname, sisterAge, customMessage, isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    soundEngine.playSparkle();
    saveDetails(name || "Sister", nickname || "Chote", Number(age) || 21, message);
  };

  if (!isModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pink-900/30 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-lg overflow-hidden bg-gradient-to-b from-white via-pink-50 to-rose-50 border-4 border-pink-200 shadow-2xl rounded-3xl p-6 sm:p-8 text-gray-700"
        >
          {/* Decorative Sparkles & Close Button */}
          <button
            onClick={() => {
              soundEngine.playPop();
              setIsModalOpen(false);
            }}
            className="absolute top-4 right-4 p-2 text-pink-400 hover:text-pink-600 bg-pink-100 hover:bg-pink-200 rounded-full transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-pink-200 text-pink-600 rounded-2xl shadow-inner">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold text-pink-600 flex items-center gap-2">
                Personalize Sister's Party ✨
              </h3>
              <p className="text-xs sm:text-sm text-pink-400 font-medium">
                Customize her name, age, and sweet birthday letter!
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div>
              <label className="block text-xs font-semibold text-pink-700 uppercase tracking-wider mb-1">
                Sister's Real / Full Name 💖
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Mehak, Ananya, Sarah"
                className="w-full px-4 py-2.5 rounded-2xl bg-white border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none text-gray-800 font-heading font-medium transition-all"
                required
              />
            </div>

            {/* Quick Nicknames */}
            <div>
              <label className="block text-xs font-semibold text-pink-700 uppercase tracking-wider mb-1">
                Cute Nickname 💕
              </label>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="e.g. Chote, Pari, Di, Sona"
                  className="col-span-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none text-gray-800 font-heading font-medium transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["Chote", "Pari", "Di", "Bestie", "Sunshine", "Cutie"].map((nick) => (
                  <button
                    key={nick}
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setNickname(nick);
                    }}
                    className={`text-xs px-2.5 py-1 rounded-xl transition-all ${
                      nickname === nick
                        ? "bg-pink-500 text-white font-bold"
                        : "bg-pink-100 text-pink-600 hover:bg-pink-200"
                    }`}
                  >
                    {nick}
                  </button>
                ))}
              </div>
            </div>

            {/* Age Input */}
            <div>
              <label className="block text-xs font-semibold text-pink-700 uppercase tracking-wider mb-1">
                Age (Candle Count 🎂)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-white border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none text-gray-800 font-heading font-medium transition-all"
              />
            </div>

            {/* Custom Message Input */}
            <div>
              <label className="block text-xs font-semibold text-pink-700 uppercase tracking-wider mb-1">
                Personalized Birthday Note 💌
              </label>
              <textarea
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-white border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none text-gray-800 text-sm transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white font-heading font-bold text-lg shadow-lg hover:shadow-pink-300/60 active:scale-95 transition-all flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Save Magic Celebrations ✨</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
