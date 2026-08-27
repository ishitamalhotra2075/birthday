"use client";

import React from "react";
import { SisterProvider } from "../context/SisterContext";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import InteractiveCake from "../components/InteractiveCake";
import HeartfeltMessage from "../components/HeartfeltMessage";
import MemoryGallery from "../components/MemoryGallery";
import BalloonPopGame from "../components/BalloonPopGame";
import SisterNameModal from "../components/SisterNameModal";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <SisterProvider>
      <main className="relative min-h-screen bg-[#FFFDF9] selection:bg-pink-200 selection:text-pink-800">
        {/* Top Sticky Glassmorphism Navbar */}
        <Navbar />

        {/* Hero Section with Floating Balloons & Big Headline */}
        <Hero />

        {/* Interactive Birthday Cake with Clickable Candles */}
        <InteractiveCake />

        {/* Heartfelt Letter & Unseal Envelope Section */}
        <HeartfeltMessage />

        {/* Polaroid Memory Photo Gallery */}
        <MemoryGallery />

        {/* Balloon Pop Mini Game */}
        <BalloonPopGame />

        {/* Footer */}
        <Footer />

        {/* Sister Details Personalization Modal */}
        <SisterNameModal />
      </main>
    </SisterProvider>
  );
}
