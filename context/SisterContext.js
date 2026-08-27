"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const SisterContext = createContext();

export function SisterProvider({ children }) {
  const [sisterName, setSisterName] = useState("Mehak");
  const [sisterNickname, setSisterNickname] = useState("Chote");
  const [sisterAge, setSisterAge] = useState(21);
  const [customMessage, setCustomMessage] = useState(
    "To my wonderful sister, thank you for filling my life with laughter, warmth, and unending joy. You deserve all the happiness, magic, and sweet treats in the world today and every single day! Happy Birthday! 🎉💖✨"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  // Load from localStorage if present
  useEffect(() => {
    try {
      const savedName = localStorage.getItem("birthday_sister_name");
      const savedNickname = localStorage.getItem("birthday_sister_nickname");
      const savedAge = localStorage.getItem("birthday_sister_age");
      const savedMessage = localStorage.getItem("birthday_sister_message");

      if (savedName) setSisterName(savedName);
      if (savedNickname) setSisterNickname(savedNickname);
      if (savedAge) setSisterAge(parseInt(savedAge, 10));
      if (savedMessage) setCustomMessage(savedMessage);
    } catch (e) {
      console.log("LocalStorage access error:", e);
    }
  }, []);

  const saveDetails = (name, nickname, age, message) => {
    setSisterName(name);
    setSisterNickname(nickname);
    setSisterAge(age);
    setCustomMessage(message);

    try {
      localStorage.setItem("birthday_sister_name", name);
      localStorage.setItem("birthday_sister_nickname", nickname);
      localStorage.setItem("birthday_sister_age", age.toString());
      localStorage.setItem("birthday_sister_message", message);
    } catch (e) {
      console.log("LocalStorage save error:", e);
    }
    setIsModalOpen(false);
  };

  return (
    <SisterContext.Provider
      value={{
        sisterName,
        setSisterName,
        sisterNickname,
        setSisterNickname,
        sisterAge,
        setSisterAge,
        customMessage,
        setCustomMessage,
        isModalOpen,
        setIsModalOpen,
        saveDetails,
        musicPlaying,
        setMusicPlaying,
      }}
    >
      {children}
    </SisterContext.Provider>
  );
}

export function useSister() {
  const context = useContext(SisterContext);
  if (!context) {
    throw new Error("useSister must be used within a SisterProvider");
  }
  return context;
}
