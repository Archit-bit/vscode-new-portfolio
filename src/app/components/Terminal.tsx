"use client";
import { useEffect, useState } from "react";

export default function Terminal() {
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[var(--panel-light)] border-t border-[var(--border)] text-sm px-4 py-2 font-mono">
      <div className="text-[var(--green)]">
        archit@portfolio:~${" "}
        <span className="text-[var(--cyan)]">npm run dev</span>
      </div>
      <div className="text-[var(--muted)]">&gt; Building for production...</div>
      <div className="text-[var(--green)]">✔ Compiled successfully</div>
      <div className="text-[var(--pink)] mt-2">{showCursor ? "_" : ""}</div>
    </div>
  );
}
