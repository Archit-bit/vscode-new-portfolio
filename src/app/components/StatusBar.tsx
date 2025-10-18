"use client";
import { useTheme } from "@/app/ThemeContext";

interface StatusBarProps {
  activeFile: string;
}

export default function StatusBar({ activeFile }: StatusBarProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="bg-[var(--panel)] text-[var(--muted)] text-xs py-1 px-4 flex justify-between items-center border-t border-[var(--border)]">
      <span>🟢 Portfolio v1.0.0</span>
      <span>{activeFile}</span>
      <span>Next.js • Tailwind • TypeScript</span>
      <span
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="cursor-pointer hover:text-[var(--text)]"
      >
        {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </span>
    </div>
  );
}
