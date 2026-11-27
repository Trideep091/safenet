"use client";

import React from "react";
import { Sun, Moon } from "@phosphor-icons/react";
import { useTheme } from "@/context/ThemeContext";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="border border-[#D8D2C5] dark:border-[#36332E] bg-[#F3EFE6] dark:bg-[#201E1B] hover:bg-[#EAE5DA] dark:hover:bg-[#2A2723] text-[#1C1B18] dark:text-[#EDE8DF] p-1.5 rounded-sm transition-colors duration-150 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]"
    >
      {theme === "light" ? (
        <Moon size={16} className="text-[#1C1B18]" />
      ) : (
        <Sun size={16} className="text-[#EDE8DF]" />
      )}
    </button>
  );
};
