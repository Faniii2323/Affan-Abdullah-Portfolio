import { motion, useReducedMotion } from "framer-motion";
import ProjectVisual from "./ProjectVisual.jsx";

export default function ProjectCard({ project }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="glass-panel group flex h-full flex-col overflow-hidden rounded-2xl p-4 transition-colors hover:border-cyan"
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <ProjectVisual number={project.number} name={project.name} Icon={project.Icon} accent={project.accent} imageBase={project.imageBase} />
      <div className="flex flex-1 flex-col p-2 pt-5">
        <div className="mb-3 flex items-center gap-3">
          <span className="rounded-full bg-cyan/20 px-3 py-1 text-xs font-black text-cyan">{project.number}</span>
          <span className="h-px flex-1 bg-panel-border" />
        </div>
        <h3 className="text-xl font-semibold leading-snug text-white">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="badge rounded-full px-3 py-1 text-xs font-semibold">
              {technology}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
