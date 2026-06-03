import React from "react";
import FaceIn from "../components/ui/FadeIn";
import { Cpu, ArrowUpRight, Binary } from "lucide-react";
import FadeIn from "../components/ui/FadeIn";

export default function Hero() {
  return (
    <FadeIn>
      <section
        id="home"
        className="animate-fade-in-up flex-grow flex flex-col lg:flex-row items-center justify-between gap-12 pt-12 pb-16 md:pt-20"
      >
        {/* Bloc Gauche : Textes et Actions */}
        <div className="flex-1 space-y-6">
          {/* Subtitle / Badge */}
          <div className="inline-flex items-center gap-2 border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 text-xs font-mono text-cyan-400 tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            STACK_INITIALIZED // READY_TO_BUILD
          </div>

          {/* Titre Principal High-Tech */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Concevoir des systèmes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              robustes & connectés.
            </span>
          </h1>

          {/* Pitch Métier */}
          <p className="text-gray-400 max-w-xl text-base sm:text-lg leading-relaxed font-sans">
            Développeur logiciel orienté informatique industrielle et solutions
            modernes. Je crée des architectures fluides et performantes, de la
            logique bas niveau aux interfaces de contrôle de pointe.
          </p>

          {/* Boutons d'actions style industriel */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="flex items-center gap-2 bg-cyan-500 text-cyber-bg font-mono text-xs font-bold px-5 py-3.5 tracking-wider hover:bg-cyan-400 transition-colors active:scale-97 duration-150"
            >
              EXECUTE_PROJECTS
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 border border-cyber-grid bg-cyber-gray font-mono text-xs px-5 py-3.5 text-gray-300 hover:text-white hover:border-cyan-500/40 transition-colors tracking-wider"
            >
              <Binary className="w-4 h-4 text-cyan-400" />
              CONNECT_SYS
            </a>
          </div>
        </div>

        {/* Bloc Droite : Terminal de Télémétrie */}
        <div className="w-full lg:w-[460px] aspect-square border border-cyber-grid bg-cyber-gray/40 p-6 font-mono text-xs text-gray-400 relative backdrop-blur-sm shadow-2xl">
          {/* Header style fenêtre OS / Terminal */}
          <div className="flex gap-1.5 mb-6 border-b border-cyber-grid pb-4 items-center">
            <span className="w-2 h-2 rounded-full bg-red-500/40" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
            <span className="w-2 h-2 rounded-full bg-green-500/40" />
            <span className="ml-2 text-[10px] text-gray-500 tracking-mono">
              core_telemetry.sh
            </span>
          </div>

          {/* Contenu des Logs simulés */}
          <div className="space-y-4">
            <p className="text-cyan-400/80">[OK] Abstraction layer loaded.</p>
            <p className="text-emerald-400/80">
              [OK] Secure MQTT broker handshake successful.
            </p>

            <div className="space-y-1.5 pl-4 border-l border-cyber-grid text-[11px]">
              <p>
                <span className="text-gray-600">// TARGET_INFO</span>
              </p>
              <p>
                <span className="text-gray-500">IDENTITY :</span> Guillaume
                Devillers
              </p>
              <p>
                <span className="text-gray-500">FOCUS :</span> Industrial IT &
                Software Eng.
              </p>
              <p>
                <span className="text-gray-500">LOCATION :</span> Belgium
              </p>
            </div>

            <p className="text-yellow-400/70 animate-pulse">
              [WARN] Continuous learning matrix active. Optimizing skills...
            </p>

            {/* Fausse barre de progression de chargement de la stack */}
            <div className="pt-2">
              <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                <span>COMPILING_FRONTEND_STACK</span>
                <span>100%</span>
              </div>
              <div className="w-full h-1 bg-cyber-grid relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-cyan-500 to-emerald-500" />
              </div>
            </div>
          </div>

          {/* Code de filigrane industriel discret au fond */}
          <div className="absolute bottom-4 right-4 text-[36px] font-bold text-cyber-grid/60 pointer-events-none select-none font-sans">
            0x7E4
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
