import React, { useState } from "react";
import SystemCard from "../components/ui/SystemCard";
import { Eye, FolderGit2, Cpu, Code, Layers } from "lucide-react";
import FadeIn from "../components/ui/FadeIn";

// Extraction et structuration technique de tes projets réels
const PROJECTS_DATA = [
  {
    id: 1,
    title: "INDUSTRY_4.0_XR_PROJECT",
    category: "indus",
    desc: "Intégration des technologies de Réalité Extended (XR) appliquées à l'environnement industriel. Conception d'interfaces immersives pour la supervision de processus complexes et la maintenance assistée.",
    techs: ["XR Tech", "Unity 3D", "C#", "Industrial IT"],
    metrics: "RENDER: 90FPS // LATENCY: LOW",
  },
  {
    id: 2,
    title: "ALGORITHMIC_LOGIC_CORE",
    category: "software",
    desc: "Développement de modules de logique pure et d'exercices algorithmiques bas niveau. Optimisation des structures de données pour le traitement efficace de flux d'informations.",
    techs: ["C Language", "Python", "Data Structures"],
    metrics: "COMPIL: GCC // MEMORY: OPTIMIZED",
  },
  {
    id: 3,
    title: "SUPERVISION_WEB_INTERFACE",
    category: "web",
    desc: "Création d'applications et de dashboards web réactifs dédiés à l'affichage de données système. Focus sur les bonnes pratiques frontend, l'ergonomie et la vitesse de chargement.",
    techs: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    metrics: "LIGHTHOUSE: 100% // DOM_ELEMENTS: SLIM",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "all", label: "[ ALL_SYS ]" },
    { id: "indus", label: "[ INDUSTRY_4.0 / XR ]" },
    { id: "software", label: "[ SOFTWARE_ENG ]" },
    { id: "web", label: "[ WEB_SUPERVISION ]" },
  ];

  // Filtrage à la volée
  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeFilter);

  return (
    <FadeIn>
      <section
        id="projects"
        className="animate-fade-in-up py-20 border-t border-cyber-grid"
      >
        {/* En-tête de section style console */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 font-mono">
          <div>
            <div className="text-xs text-cyan-400 mb-1 tracking-widest">
              // QUERYING_REPOS_STATUS_OK...
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              DEPLOYED_MODULES
            </h2>
          </div>

          {/* Filtres interactifs */}
          <div className="flex flex-wrap gap-2 text-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3 py-1.5 transition-all duration-150 font-mono tracking-wider cursor-pointer ${
                  activeFilter === cat.id
                    ? "bg-cyan-500 text-cyber-bg border border-cyan-500 font-bold"
                    : "bg-cyber-gray/40 text-gray-400 border border-cyber-grid hover:border-cyan-500/40 hover:text-cyan-400"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grille d'affichage dynamique */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <SystemCard
              key={project.id}
              title={`PRJ // ${project.title}`}
              subtitle={`SYS_CAT_${project.category.toUpperCase()}`}
              badgeColor={
                project.category === "indus"
                  ? "text-emerald-400"
                  : project.category === "software"
                    ? "text-cyan-400"
                    : "text-purple-400"
              }
            >
              {/* Structure interne de la carte de projet */}
              <div className="space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    {project.desc}
                  </p>

                  {/* Diagnostics / Métriques */}
                  <div className="bg-cyber-bg/60 border border-cyber-grid px-2.5 py-1.5 font-mono text-[10px] text-emerald-400/80 tracking-wide">
                    {project.metrics}
                  </div>
                </div>

                {/* Footer de la carte : Stack & Actions */}
                <div className="space-y-3 pt-3 border-t border-cyber-grid/40">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono bg-cyber-gray px-2 py-0.5 text-gray-400 border border-cyber-grid/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 font-mono text-[11px] pt-1">
                    <a
                      href="#code"
                      className="flex items-center gap-1.5 text-gray-500 hover:text-cyan-400 transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      SRC_CODE
                    </a>
                    <a
                      href="#view"
                      className="flex items-center gap-1.5 text-gray-500 hover:text-emerald-400 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      LIVE_MONITOR
                    </a>
                  </div>
                </div>
              </div>
            </SystemCard>
          ))}
        </div>
      </section>
    </FadeIn>
  );
}
