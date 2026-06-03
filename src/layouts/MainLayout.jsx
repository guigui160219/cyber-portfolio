import React from "react";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-400">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <main className="flex-grow z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
        {children}
      </main>
    </div>
  );
}
