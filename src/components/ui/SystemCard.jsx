import React from "react";

export default function SystemCard({
  title,
  subtitle,
  children,
  status = "ONLINE",
  badgeColor = "text-cyan-400",
}) {
  return (
    <div className="border border-cyber-grid bg-cyber-gray/30 p-5 relative backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-300 group">
      {/* En-tête de la carte style module industriel */}
      <div className="flex items-center justify-between border-b border-cyber-grid pb-3 mb-4 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-current ${badgeColor} animate-pulse`}
          />
          <span className="text-gray-400 tracking-wider font-bold">
            {title}
          </span>
        </div>
        <span className="text-gray-600 tracking-mono">{subtitle}</span>
      </div>

      {/* Contenu de la carte */}
      <div className="text-sm text-gray-400 space-y-3">{children}</div>

      {/* Coins décoratifs cyber subtils visibles au survol du parent */}
      <span className="absolute top-0 right-0 w-1 h-[1px] bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute top-0 right-0 h-1 w-[1px] bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
