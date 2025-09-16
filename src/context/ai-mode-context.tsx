"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

interface AiModeContextType {
  isAiModeUnlocked: boolean;
  toggleAiMode: () => void;
  handleLogoClick: () => void;
}

const AiModeContext = createContext<AiModeContextType | undefined>(undefined);

export const AiModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAiModeUnlocked, setIsAiModeUnlocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [clickTimeout, setClickTimeout] = useState<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const storedValue = localStorage.getItem("aiModeUnlocked");
    if (storedValue === "true") {
      setIsAiModeUnlocked(true);
    }
  }, []);

  const toggleAiMode = useCallback(() => {
    setIsAiModeUnlocked(prev => {
      const newState = !prev;
      localStorage.setItem("aiModeUnlocked", String(newState));
      toast({
        title: `🤖 Hidden AI Mode ${newState ? 'Unlocked' : 'Locked'}`,
        description: newState
          ? "The AI assistant may now provide more direct suggestions."
          : "The AI assistant has returned to standard mode.",
      });
      return newState;
    });
  }, [toast]);

  const handleLogoClick = useCallback(() => {
    if (clickTimeout) {
      clearTimeout(clickTimeout);
    }

    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);

    if (newClickCount === 3) {
      toggleAiMode();
      setClickCount(0);
    } else {
      const timeout = setTimeout(() => {
        setClickCount(0);
      }, 500); // 500ms window for triple click
      setClickTimeout(timeout);
    }
  }, [clickCount, clickTimeout, toggleAiMode]);

  return (
    <AiModeContext.Provider value={{ isAiModeUnlocked, toggleAiMode, handleLogoClick }}>
      {children}
    </AiModeContext.Provider>
  );
};

export const useAiMode = () => {
  const context = useContext(AiModeContext);
  if (context === undefined) {
    throw new Error("useAiMode must be used within an AiModeProvider");
  }
  return context;
};
