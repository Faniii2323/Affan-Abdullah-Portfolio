import { motion, useReducedMotion } from "framer-motion";

export default function SkillCard({ category }) {
  const { title, description, Icon, skills } = category;
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="glass-panel group flex h-full min-h-[294px] flex-col rounded-2xl p-6 transition-colors hover:border-cyan"
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/20 text-cyan shadow-glow ring-1 ring-cyan/20 transition group-hover:bg-cyan group-hover:text-white">
        <Icon aria-hidden="true" size={25} strokeWidth={2.4} />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="badge rounded-full px-3 py-1 text-xs font-semibold">
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
