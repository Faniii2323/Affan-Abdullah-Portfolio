import { Blocks, Lightbulb, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import SectionReveal from "../components/SectionReveal.jsx";

const features = [
  {
    title: "AI Innovation",
    text: "I build intelligent AI solutions using modern machine learning, LLMs, AI agents, and automation technologies.",
    Icon: Lightbulb,
  },
  {
    title: "Problem Solver",
    text: "I transform complex business challenges into scalable, AI-powered applications with practical real-world impact.",
    Icon: Blocks,
  },
  {
    title: "Clean Architecture",
    text: "I develop secure, maintainable, and production-ready software by following modern engineering best practices.",
    Icon: ShieldCheck,
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-soft py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading title="About Me" description="Get to know more about my background and passion" />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <SectionReveal className="dark-panel overflow-hidden rounded-2xl p-3 text-white sm:p-4">
            <div className="relative aspect-[4/5] h-full min-h-[520px] overflow-hidden rounded-xl border border-panel-border bg-ink">
              <div className="grid h-full w-full place-items-center bg-panel px-8 text-center text-3xl font-black text-cyan sm:text-4xl">
                Affan Abdullah
              </div>
              <img
                src="/about-portrait.png"
                alt="Affan Abdullah full portrait"
                className="absolute inset-0 h-full w-full object-contain object-center"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            </div>
          </SectionReveal>
          <SectionReveal className="dark-panel flex rounded-2xl p-7 text-white sm:p-9 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan">My Journey</p>
              <h3 className="text-2xl font-bold">Building practical AI systems from idea to deployment.</h3>
              <div className="mt-6 space-y-5 text-base leading-8 text-gray-300">
                <p>
                  {"I'm"} a passionate Full-Stack AI Engineer with over 2 years of experience designing and developing intelligent AI-powered
                  applications. My journey began with Python programming and machine learning, and has evolved into building production-ready AI
                  systems using Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), AI Agents, Computer Vision, Natural Language
                  Processing, and modern full-stack technologies.
                </p>
                <p>
                  I enjoy transforming complex ideas into practical AI solutions that solve real-world business challenges. Whether {"it's"} developing
                  intelligent chatbots, multi-agent systems, custom machine learning models, or AI-powered web applications, I focus on building
                  scalable, efficient, and reliable software. I continuously explore emerging AI technologies to stay at the forefront of innovation
                  and deliver impactful solutions.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map(({ title, text, Icon }, index) => (
            <motion.article
              key={title}
              className="glass-panel flex min-h-[210px] flex-col rounded-2xl p-6 sm:p-7"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-cyan/20 text-cyan">
                <Icon aria-hidden="true" size={23} />
              </div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
