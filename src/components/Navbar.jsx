import React from "react";
import { Terminal } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { label: "// HOME", href: "#home" },
    { label: "// SYSTEM", href: "#about" },
    { label: "// PROJECTS", href: "#projects" },
    { label: "// CONTACT", href: "#contact" },
  ];

  return (
    <header className="w-full border-b border-cyber-grid bg-cyber-bg/80 backdrop-blur-md sticky top-0 z-50">
      <div className="h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2 font-mono text-sm tracking-wider">
          <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-gray-500">G.DEVILLERS :</span>
          <span className="text-cyan-400 font-bold">~$/root</span>
        </div>

        {/* Navigation - Visible sur PC, masquée sur mobile pour le moment */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 relative py-2 group"
            >
              {item.label}
              {/* Ligne d'accentuation high-tech au survol */}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Status Badge (Esprit IoT/Machine) */}
        <div className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-mono text-emerald-400 tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          SYS_ONLINE
        </div>
      </div>
    </header>
  );
}
