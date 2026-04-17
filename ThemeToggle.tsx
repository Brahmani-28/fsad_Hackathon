"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Check initial state from local storage securely
    const saved = localStorage.getItem("survet_theme");
    if (saved === "light") {
      setIsLight(true);
      document.documentElement.classList.add("theme-light");
    }
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.documentElement.classList.remove("theme-light");
      localStorage.setItem("survet_theme", "dark");
      setIsLight(false);
    } else {
      document.documentElement.classList.add("theme-light");
      localStorage.setItem("survet_theme", "light");
      setIsLight(true);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex items-center justify-between shadow-lg shadow-black/10">
      <div>
        <h3 className="text-white font-medium text-lg">Platform Theme</h3>
        <p className="text-white/50 text-sm mt-1">Switch seamlessly between dark and light appearance modes depending on your environment.</p>
      </div>
      <button
        onClick={toggleTheme}
        type="button"
        className="w-16 h-8 bg-black/40 rounded-full p-1 border border-white/10 relative transition-colors focus:outline-none shrink-0"
      >
        <div 
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 absolute top-0.5 ${isLight ? 'translate-x-8 bg-white' : 'translate-x-0 bg-indigo'}`}
        >
          {isLight ? <Sun className="w-3.5 h-3.5 text-black" /> : <Moon className="w-3.5 h-3.5 text-white" />}
        </div>
      </button>
    </div>
  );
}
