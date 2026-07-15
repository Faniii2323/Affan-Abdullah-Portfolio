import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import SkillCard from "../components/SkillCard.jsx";
import { skillCategories } from "../data/skills.js";

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="bg-ink py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading title="My Skills" description="Building intelligent AI solutions with modern technologies and scalable engineering." />
        <motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.06 },
            },
          }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
              }}
            >
              <SkillCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
