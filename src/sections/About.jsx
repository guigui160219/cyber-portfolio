import React from "react";
import SystemCard from "../components/ui/SystemCard";
import { Cpu, HardDrive, Network, Code } from "lucide-react";
import FadeIn from "../components/ui/FadeIn";


export default function About() {
  // Données des compétences modélisées proprement
  const coreModules = [
    {
      title: "MODULE_01 // SOFTWARE_ENG",
      subtitle: "SYS_REV_1.0",
      icon: <Code className="w-5 h-5 text-cyan-400" />,
      desc: "Conception d'applications robustes, POO avancée, et structuration d'architectures logicielles propres, scalables et maintenables.",
      techs: ["C / C++", "C# / .NET", "Python", "Git / CI-CD"],
    },
    {
      title: "MODULE_02 // INDUSTRIAL_IT",
      subtitle: "SYS_REV_1.2",
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      desc: "Programmation d'automates (S7/TIA Portal), SCADA, et intégration des systèmes de production avec les réseaux d'entreprise.",
      techs: ["Siemens PLC", "HMI / SCADA", "Profibus/Profinet", "IEC 61131-3"],
    },
    {
      title: "MODULE_03 // IoT_EMBEDDED",
      subtitle: "SYS_REV_0.9",
      icon: <Network className="w-5 h-5 text-amber-400" />,
      desc: "Interconnexion de capteurs, traitement de données en périphérie (Edge) et communication via des protocoles légers et sécurisés.",
      techs: [
        "MQTT / HTTP",
        "Raspberry Pi / ESP32",
        "Modbus",
        "Linux Embedded",
      ],
    },
    {
      title: "MODULE_04 // MODERN_FRONTEND",
      subtitle: "SYS_REV_2.0",
      icon: <HardDrive className="w-5 h-5 text-purple-400" />,
      desc: "Développement d'interfaces de contrôle dynamiques et modernes (IHM Web) performantes pour la supervision de processus complexes.",
      techs: ["React", "Vite", "Tailwind CSS", "REST APIs"],
    },
  ];

  return (
    <FadeIn>
    <section
      id="about"
      className="animate-fade-in-up py-20 border-t border-cyber-grid"
    >
      {/* En-tête de Section */}
      <div className="mb-12 font-mono">
        <div className="text-xs text-cyan-400 mb-1 tracking-widest">
          // INITIALIZING DIAGNOSTIC...
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          SYSTEM_SPECIFICATIONS
        </h2>
      </div>

      {/* Grille principale : 2 colonnes sur PC */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colonne Gauche : Profil Matériel (40% de l'espace) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="border-l-2 border-cyan-500 pl-4 space-y-4">
            <h3 className="font-mono text-xs text-gray-500 tracking-wider">
              HARDWARE_PROFILE
            </h3>
            <p className="text-gray-300 leading-relaxed font-sans text-base">
              Passionné par la convergence entre le code pur et le monde
              physique, je me spécialise dans la création de passerelles
              logicielles intelligentes.
            </p>
            <p className="text-gray-400 leading-relaxed font-sans text-sm">
              Mon approche repose sur la rigueur de l'informatique industrielle
              alliée à la vélocité et à l'ergonomie des technologies frontend
              modernes. Qu'il s'agisse de piloter un automate, de faire
              transiter des payloads IoT ou de designer un dashboard de
              supervision en temps réel, je vise la performance brute et la
              fiabilité.
            </p>
          </div>

          {/* Petit bloc de métriques système purement esthétique mais immersif */}
          <div className="bg-cyber-gray/20 border border-cyber-grid p-4 font-mono text-[11px] text-gray-500 space-y-2">
            <div className="flex justify-between">
              <span>OPERATING_SYSTEM :</span>{" "}
              <span className="text-gray-300">ENG_MINDSET_v2.6</span>
            </div>
            <div className="flex justify-between">
              <span>COMPILER :</span>{" "}
              <span className="text-gray-300">VS_CODE / TIA_PORTAL</span>
            </div>
            <div className="flex justify-between">
              <span>UPTIME :</span>{" "}
              <span className="text-emerald-400 animate-pulse">
                CONTINUOUS_LEARNING
              </span>
            </div>
          </div>
        </div>

        {/* Colonne Droite : Modules de compétences (60% de l'espace) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {coreModules.map((module) => (
            <SystemCard
              key={module.title}
              title={module.title}
              subtitle={module.subtitle}
              badgeColor={
                module.title.includes("01")
                  ? "text-cyan-400"
                  : module.title.includes("02")
                    ? "text-emerald-400"
                    : module.title.includes("03")
                      ? "text-amber-400"
                      : "text-purple-400"
              }
            >
              {/* Contenu personnalisé injecté via 'children' */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-cyber-gray/80 border border-cyber-grid rounded-sm mt-0.5">
                  {module.icon}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {module.desc}
                </p>
              </div>

              {/* Mini-badges de technos au bas de chaque carte */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-cyber-grid/40 mt-3">
                {module.techs.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono bg-cyber-gray px-2 py-0.5 text-gray-400 border border-cyber-grid/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SystemCard>
          ))}
        </div>
      </div>
    </section>
    </FadeIn>
  );
}
