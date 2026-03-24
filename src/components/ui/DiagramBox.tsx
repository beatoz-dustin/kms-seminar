"use client";

interface DiagramBoxProps {
  children: React.ReactNode;
  className?: string;
}

export default function DiagramBox({ children, className = "" }: DiagramBoxProps) {
  return (
    <div
      className={`bg-gray-900/60 border border-gray-700 rounded-xl p-6 font-mono text-sm leading-relaxed ${className}`}
    >
      {children}
    </div>
  );
}

export function Box({
  children,
  color = "gray",
  className = "",
}: {
  children: React.ReactNode;
  color?: "cyan" | "amber" | "green" | "red" | "gray" | "purple";
  className?: string;
}) {
  const colors = {
    cyan: "border-cyan-500/60 bg-cyan-950/40 text-cyan-300",
    amber: "border-amber-500/60 bg-amber-950/40 text-amber-300",
    green: "border-green-500/60 bg-green-950/40 text-green-300",
    red: "border-red-500/60 bg-red-950/40 text-red-300",
    gray: "border-gray-600 bg-gray-800/60 text-gray-300",
    purple: "border-purple-500/60 bg-purple-950/40 text-purple-300",
  };

  return (
    <div
      className={`border rounded-lg px-4 py-2.5 text-sm font-medium ${colors[color]} ${className}`}
    >
      {children}
    </div>
  );
}

export function Arrow({ direction = "down", className = "" }: { direction?: "down" | "right"; className?: string }) {
  return (
    <div className={`text-gray-500 text-center ${className}`}>
      {direction === "down" ? "▼" : "▶"}
    </div>
  );
}
