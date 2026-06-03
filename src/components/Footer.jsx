import React from "react";
import { Cpu, Link2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-cyber-grid bg-cyber-bg py-8 font-mono text-xs text-gray-600 mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Droits & Versioning */}
        <div className="space-y-1 text-center sm:text-left">
          <p>© {currentYear} G_DEVILLERS. ALL_RIGHTS_RESERVED.</p>
          <p className="text-[10px] text-gray-700 tracking-wider">
            BUILD_VERSION:{" "}
            <span className="text-cyan-500/60">v4.2.0-stable</span> // ENV:
            PRODUCTION
          </p>
        </div>

        {/* Info d'architecture au centre */}
        <div className="hidden lg:flex items-center gap-2 text-[10px] text-gray-700 bg-cyber-gray/10 border border-cyber-grid/40 px-2.5 py-1">
          <Cpu className="w-3 h-3 text-cyan-500/40" />
          <span>HOST: LOCALHOST</span>
        </div>

        {/* Liens réseaux sécurisés */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Link2 className="w-3.5 h-3.5 text-cyan-500/60" />
            <span>GITHUB</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
          >
            <Link2 className="w-3.5 h-3.5 text-emerald-500/60" />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
