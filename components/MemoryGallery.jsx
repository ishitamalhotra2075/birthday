"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSister } from "../context/SisterContext";
import { soundEngine } from "../utils/audio";
import { Image as ImageIcon, Sparkles, Heart, Plus, X, ZoomIn } from "lucide-react";

export default function MemoryGallery() {
  const { sisterName } = useSister();

  const [memories, setMemories] = useState([
    {
      id: 1,
      image: "/images/memory1.jpg",
      caption: "Sharing Sweet Cupcakes & Laughs 🧁✨",
      date: "Forever Memories",
      rotate: "-3deg",
      sticker: "🌸",
    },
    {
      id: 2,
      image: "/images/memory2.jpg",
      caption: "Stargazing & Wish Lanterns Sky 🏮🌌",
      date: "Late Night Talks",
      rotate: "2deg",
      sticker: "✨",
    },
    {
      id: 3,
      image: "/images/memory3.jpg",
      caption: "Birthday Girl Flower Crown Princess 👑🌸",
      date: "Special Celebrations",
      rotate: "-2deg",
      sticker: "💖",
    },
  ]);

  const [selectedImage, setSelectedImage] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newCaption.trim()) return;

    soundEngine.playSparkle();
    const newCard = {
      id: Date.now(),
      image: newImageUrl.trim() || "/images/memory1.jpg",
      caption: newCaption,
      date: "Just Added 💕",
      rotate: `${Math.floor(Math.random() * 8 - 4)}deg`,
      sticker: ["🦄", "🎉", "🧁", "💖"][Math.floor(Math.random() * 4)],
    };

    setMemories([newCard, ...memories]);
    setNewCaption("");
    setNewImageUrl("");
    setShowAddModal(false);
  };

  return (
    <section id="gallery" className="relative py-20 px-4 bg-gradient-to-b from-[#FFFDF9] via-pink-50/50 to-purple-50/30">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-heading font-semibold text-xs tracking-wider uppercase mb-3">
          <ImageIcon className="w-4 h-4 text-pink-500" />
          <span>Polaroid Memory Gallery</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-pink-600 mb-3">
          Moments & Precious Memories 🖼️✨
        </h2>
        <p className="font-body text-pink-700/80 text-base sm:text-lg max-w-xl mx-auto mb-10">
          A cute photo album celebrating your sweetest adventures together! Tap any polaroid to zoom in! 💕
        </p>

        {/* Add Memory Button */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => {
              soundEngine.playPop();
              setShowAddModal(true);
            }}
            className="px-5 py-2.5 rounded-2xl bg-pink-100 hover:bg-pink-200 text-pink-700 font-heading font-bold text-sm shadow-xs transition-all flex items-center space-x-2 border border-pink-200"
          >
            <Plus className="w-4 h-4 text-pink-600" />
            <span>Add Custom Polaroid Memory 📸</span>
          </button>
        </div>

        {/* Polaroids Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
          {memories.map((m) => (
            <motion.div
              key={m.id}
              whileHover={{ scale: 1.05, rotate: "0deg", zIndex: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ transform: `rotate(${m.rotate})` }}
              onClick={() => {
                soundEngine.playSparkle();
                setSelectedImage(m);
              }}
              className="cursor-pointer bg-white p-4 pb-6 rounded-2xl shadow-xl border border-pink-100 flex flex-col items-center relative group"
            >
              {/* Tape decor */}
              <div className="absolute -top-3 w-20 h-5 bg-amber-100/80 shadow-xs rotate-[-2deg]"></div>

              {/* Sticker */}
              <div className="absolute top-2 right-2 text-2xl group-hover:scale-125 transition-transform z-10">
                {m.sticker}
              </div>

              {/* Image Frame */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-pink-50 mb-4 shadow-inner">
                <img
                  src={m.image}
                  alt={m.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-pink-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-2.5 bg-white/90 rounded-full text-pink-600 shadow-md">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <h4 className="font-heading font-bold text-base text-pink-800 text-center px-2">
                {m.caption}
              </h4>
              <span className="text-xs text-pink-400 font-medium mt-1">
                {m.date}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pink-950/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-4 sm:p-6 max-w-2xl w-full shadow-2xl border-4 border-pink-200 relative overflow-hidden text-center"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-pink-100 rounded-full text-pink-600 hover:bg-pink-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-pink-50 shadow-md">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-heading font-bold text-2xl text-pink-700">
                {selectedImage.caption}
              </h3>
              <p className="text-xs text-pink-400 mt-1">{selectedImage.date}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Memory Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pink-900/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-4 border-pink-200 relative text-left"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 bg-pink-100 rounded-full text-pink-600 hover:bg-pink-200"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-heading font-bold text-xl text-pink-600 mb-4 flex items-center gap-2">
                Add Polaroid Memory 📸
              </h3>

              <form onSubmit={handleAddMemory} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-pink-700 uppercase mb-1">
                    Caption 📝
                  </label>
                  <input
                    type="text"
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="e.g. Fun day at the beach with Sister!"
                    className="w-full px-4 py-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-sm font-heading focus:border-pink-400 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-700 uppercase mb-1">
                    Image URL (Optional) 🖼️
                  </label>
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Leave empty to use sample memory picture"
                    className="w-full px-4 py-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-sm font-heading focus:border-pink-400 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-pink-500 text-white rounded-2xl font-heading font-bold text-sm hover:bg-pink-600 shadow-md"
                >
                  Add To Polaroid Album ✨
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
