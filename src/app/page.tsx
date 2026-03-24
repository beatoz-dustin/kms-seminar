"use client";

import { useState, useEffect, useCallback } from "react";
import { slides } from "@/components/slides";
import ProgressBar from "@/components/ui/ProgressBar";

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [pageInput, setPageInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const total = slides.length;

  const goTo = useCallback(
    (n: number) => setCurrent(Math.max(0, Math.min(n, total - 1))),
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showInput) return;

      // 숫자키 → 페이지 입력 모드 진입
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        setPageInput(e.key);
        setShowInput(true);
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
          e.preventDefault();
          goTo(current + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "Backspace":
          e.preventDefault();
          goTo(current - 1);
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(total - 1);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo, total, showInput]);

  const handlePageSubmit = () => {
    const page = parseInt(pageInput, 10);
    if (!isNaN(page)) goTo(page - 1);
    setPageInput("");
    setShowInput(false);
  };

  const handlePageCancel = () => {
    setPageInput("");
    setShowInput(false);
  };

  const SlideComponent = slides[current];

  return (
    <div className="h-screen w-screen bg-[#030712] flex items-center justify-center">
      <div className="w-full h-full max-w-[1920px] max-h-[1080px] aspect-video relative overflow-hidden">
        <SlideComponent />
        <ProgressBar current={current} total={total} />
        <div className="absolute bottom-3 right-8 text-sm text-gray-500 font-mono z-50">
          {current + 1} <span className="text-gray-700">/</span> {total}
        </div>
        {showInput && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg px-6 py-4 flex items-center gap-3">
              <span className="text-gray-400 text-sm">Go to page:</span>
              <input
                autoFocus
                type="text"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value.replace(/\D/g, ""))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handlePageSubmit();
                  if (e.key === "Escape") handlePageCancel();
                }}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white font-mono text-lg w-20 text-center outline-none focus:border-cyan-500"
              />
              <span className="text-gray-500 text-sm">/ {total}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
