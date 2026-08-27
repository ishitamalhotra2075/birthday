"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Heart, Mail, Sparkles, Gift, CheckCircle, Ticket, Edit2, Bookmark } from "lucide-react";

export default function HeartfeltMessage() {
  const { sisterName, sisterNickname, customMessage } = useSister();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("letter");
  const [redeemedCoupons, setRedeemedCoupons] = useState({});

  const coupons = [
    { id: 1, title: "1x Free Midnight Ice Cream 🍦", desc: "Redeemable anytime for your favorite flavor!" },
    { id: 2, title: "1x Zero Argument Pass 🏳️", desc: "I will automatically agree with you on everything for 1 full day!" },
    { id: 3, title: "1x Movie & Snack Night 🍿", desc: "You pick the movie, I provide the popcorn and snacks!" },
    { id: 4, title: "Unlimited Hugs & Support 🫂", desc: "Valid forever with zero expiration date!" },
  ];

  const sisterTraits = [
    { emoji: "🌸", title: "Sweetest Heart", desc: "You bring so much gentleness and love into everyone's life." },
    { emoji: "👑", title: "Queen of Fun", desc: "No boring moment ever exists when you are around!" },
    { emoji: "👗", title: "Fashion Icon (and Closet Stealer!)", desc: "Even when you borrow my clothes without asking!" },
    { emoji: "🛡️", title: "Forever Bestie", desc: "Always in my corner, no matter what happens." },
  ];

  const handleOpenEnvelope = () => {
    soundEngine.playSparkle();
    setIsOpen(!isOpen);
    if (!isOpen) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#FFD1DC", "#FFB6C1", "#E6E6FA"],
      });
    }
  };

  const redeemCoupon = (id) => {
    soundEngine.playPop();
    setRedeemedCoupons((prev) => ({ ...prev, [id]: true }));
    confetti({
      particleCount: 40,
      spread: 50,
      colors: ["#FF69B4", "#FDE047"],
    });
  };

  return (
    <section id="letter" className="relative py-20 px-4 bg-gradient-to-b from-purple-50/40 via-pink-50/70 to-[#FFFDF9]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Tag */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-heading font-semibold text-xs tracking-wider uppercase mb-3">
          <Mail className="w-4 h-4 text-pink-500" />
          <span>Heartfelt Birthday Card</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-pink-600 mb-3">
          A Special Letter For You 💌
        </h2>
        <p className="font-body text-pink-700/80 text-base sm:text-lg max-w-xl mx-auto mb-10">
          Tap the wax seal envelope below to open your custom birthday card!
        </p>

        {/* Envelope Container */}
        <div className="relative max-w-2xl mx-auto">
          {/* Closed Envelope view */}
          {!isOpen && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenEnvelope}
              className="cursor-pointer bg-gradient-to-b from-pink-200 via-rose-100 to-pink-200 border-4 border-pink-300 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group"
            >
              {/* Envelope flap aesthetic */}
              <div className="absolute top-0 inset-x-0 h-24 bg-pink-300/40 clip-path-polygon-[0_0,100%_0,50%_100%]"></div>
              
              <div className="relative z-10 my-6 flex flex-col items-center">
                {/* Wax Seal */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 shadow-xl border-2 border-amber-200 flex items-center justify-center text-pink-700 group-hover:rotate-12 transition-transform mb-3">
                  <Heart className="w-8 h-8 fill-pink-600 text-pink-600" />
                </div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-pink-800">
                  To: Dearest {sisterName} ({sisterNickname}) 💕
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-pink-600/80 mt-1">
                  Click to unseal your birthday card ✨
                </p>
              </div>
            </motion.div>
          )}

          {/* Opened Letter View */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white border-4 border-pink-200 shadow-2xl rounded-3xl p-6 sm:p-10 relative overflow-hidden text-left"
            >
              {/* Tape decorative elements */}
              <div className="absolute -top-3 left-10 w-24 h-6 bg-pink-200/70 rotate-[-6deg] shadow-xs"></div>
              <div className="absolute -top-3 right-10 w-24 h-6 bg-purple-200/70 rotate-[6deg] shadow-xs"></div>

              {/* Header Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-8 pb-4 border-b border-pink-100">
                <button
                  onClick={() => setActiveTab("letter")}
                  className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-heading font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "letter"
                      ? "bg-pink-500 text-white shadow-md"
                      : "bg-pink-50 text-pink-600 hover:bg-pink-100"
                  }`}
                >
                  <Mail className="w-4 h-4" /> Personal Note
                </button>
                <button
                  onClick={() => setActiveTab("reasons")}
                  className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-heading font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "reasons"
                      ? "bg-pink-500 text-white shadow-md"
                      : "bg-pink-50 text-pink-600 hover:bg-pink-100"
                  }`}
                >
                  <Sparkles className="w-4 h-4" /> Why You're Amazing
                </button>
                <button
                  onClick={() => setActiveTab("coupons")}
                  className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-heading font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "coupons"
                      ? "bg-pink-500 text-white shadow-md"
                      : "bg-pink-50 text-pink-600 hover:bg-pink-100"
                  }`}
                >
                  <Ticket className="w-4 h-4" /> Birthday Vouchers
                </button>
              </div>

              {/* Tab 1: Personal Letter */}
              {activeTab === "letter" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-lg text-pink-600">
                      Dear {sisterName},
                    </span>
                    <span className="text-xs text-pink-400 font-medium">
                      With All My Love ❤️
                    </span>
                  </div>

                  <div className="p-6 bg-pink-50/60 rounded-2xl border border-pink-100 leading-relaxed font-body text-base text-pink-900 shadow-inner">
                    <p className="whitespace-pre-line">{customMessage}</p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-pink-500 font-medium">
                    <span>Forever & Always, Your Sibling 💕</span>
                    <button
                      onClick={handleOpenEnvelope}
                      className="text-pink-600 underline font-heading"
                    >
                      Close Card
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Why You're Amazing */}
              {activeTab === "reasons" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sisterTraits.map((t, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 shadow-xs flex items-start space-x-3"
                    >
                      <span className="text-3xl">{t.emoji}</span>
                      <div>
                        <h4 className="font-heading font-bold text-sm text-pink-700">
                          {t.title}
                        </h4>
                        <p className="text-xs text-pink-600/80 mt-1">
                          {t.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Birthday Vouchers */}
              {activeTab === "coupons" && (
                <div className="space-y-3">
                  <p className="text-xs text-pink-500 font-semibold mb-2">
                    Click any voucher to redeem your sister birthday gift! 🎁
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {coupons.map((c) => {
                      const isRedeemed = redeemedCoupons[c.id];
                      return (
                        <div
                          key={c.id}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                            isRedeemed
                              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                              : "bg-gradient-to-r from-amber-50 to-pink-50 border-amber-200"
                          }`}
                        >
                          <div>
                            <h4 className="font-heading font-bold text-sm text-pink-800 flex items-center justify-between">
                              <span>{c.title}</span>
                              {isRedeemed && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                            </h4>
                            <p className="text-xs text-pink-600/80 mt-1">{c.desc}</p>
                          </div>
                          <button
                            onClick={() => redeemCoupon(c.id)}
                            disabled={isRedeemed}
                            className={`mt-3 py-1.5 px-3 rounded-xl text-xs font-heading font-bold transition-all ${
                              isRedeemed
                                ? "bg-emerald-200 text-emerald-800 cursor-default"
                                : "bg-pink-500 text-white hover:bg-pink-600 shadow-xs active:scale-95"
                            }`}
                          >
                            {isRedeemed ? "Redeemed! 🎉" : "Redeem Gift Voucher ✨"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
