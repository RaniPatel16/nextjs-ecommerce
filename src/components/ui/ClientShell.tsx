"use client";

import { useState, useEffect, ReactNode } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Client wrapper around server-rendered children.
 * Adds a scroll-to-top helper button without turning child pages into Client Components.
 */
export function ClientShell({ children }: { children: ReactNode }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      {children}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 rounded-full bg-gray-900 p-3 text-white shadow-lg hover:bg-gray-800 transition"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
