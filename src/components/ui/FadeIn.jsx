import React from "react";
import { motion } from "framer-motion";

export default function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      // 1. État de départ : légèrement plus bas et invisible
      initial={{ opacity: 0, y: 20 }}
      // 2. Déclenchement automatique au scroll dès que 15% de l'élément est visible
      whileInView={{ opacity: 1, y: 0 }}
      // 3. L'animation ne se joue qu'une seule fois (pas de va-et-vient au scroll)
      viewport={{ once: true, amount: 0.15 }}
      // 4. Configuration de la transition style "hardware" (rapide et fluide)
      transition={{
        duration: 3,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // Notre fameuse courbe premium vue en CSS pur
      }}
    >
      {children}
    </motion.div>
  );
}
