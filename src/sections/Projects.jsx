import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="bg-soft py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          title="Featured Projects"
          description="AI-powered systems built to solve real-world business, education, automation, and computer-vision challenges."
        />
        <motion.div
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.05 },
            },
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.number}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
