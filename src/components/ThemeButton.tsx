import React, { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeButton(): React.JSX.Element {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      type="button"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setIsDark((v) => !v)}
      className="inline-flex items-center gap-2 button-outline"
    >
      {isDark ? (
        <FiSun
          className={`cursor-pointer text-amber-300`}
          onClick={() => setIsDark(true)}
          color={`#fff`}
        />
      ) : (
        <FiMoon
          className={`cursor-pointer`}
          onClick={() => setIsDark(false)}
          color={`black`}
        />
      )}
      <span className="text-sm text-textPrimary">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
