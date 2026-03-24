"use client";

interface SlideLayoutProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export default function SlideLayout({
  title,
  subtitle,
  children,
  className = "",
}: SlideLayoutProps) {
  return (
    <div
      className={`slide-container w-full h-full flex flex-col px-16 py-12 ${className}`}
    >
      {title && (
        <div className="mb-8 shrink-0">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-gray-400 mt-2">{subtitle}</p>
          )}
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full" />
        </div>
      )}
      <div className="flex-1 min-h-0 overflow-y-auto">{children}</div>
    </div>
  );
}
