'use client';

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useState } from "react";

export default function ThemeToggle({ className = "" }: { className?: string}) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => {setTheme(isDark ? 'light' : 'dark')}}
      className={`rounded-full size-10 overflow-hidden cursor-pointer ${className}`}
    >
      <div className="relative size-full theme-toggle-icon transition-transform duration-500 ease-out origin-bottom theme-toggle-icon">
        <Sun size={20} className="absolute inset-0 m-auto theme-colors" />
        <Moon size={20} className="absolute inset-0 m-auto translate-y-10 rotate-180 theme-colors"/>
      </div>
    </button>
  );
}