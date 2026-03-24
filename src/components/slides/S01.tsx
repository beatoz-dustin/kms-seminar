"use client";

export default function S01() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-gray-950">
      {/* Cyan glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-cyan-400/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/3 right-1/3 w-[200px] h-[200px] bg-cyan-600/8 rounded-full blur-[60px]" />

      {/* Content */}
      <div className="relative z-10 text-center space-y-8">
        <div className="space-y-4">
          <div className="text-cyan-400 text-sm font-mono tracking-[0.3em] uppercase">
            Beatoz Custody
          </div>
          <h1 className="text-6xl font-bold text-white tracking-tight leading-tight">
            KMS 기반 지갑 관리
          </h1>
          <div className="h-1 w-24 bg-cyan-500 mx-auto rounded-full" />
        </div>

        <p className="text-xl text-gray-300 font-light max-w-2xl leading-relaxed">
          서명 위임 아키텍처 &amp; 블록체인 기초
        </p>

        <div className="pt-8 text-gray-500 text-sm font-mono">
          Internal Seminar &middot; 2026-03-24
        </div>
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}
