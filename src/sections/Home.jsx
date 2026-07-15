import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import SocialLinks from "../components/SocialLinks.jsx";
import { scrollToSection } from "../utils/scroll.js";

function ProfileVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[420px] lg:ml-auto lg:mr-0"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan to-amber opacity-70 blur-sm" />
      <div className="absolute inset-4 rounded-full border border-cyan/30 bg-cyan/10 shadow-glow backdrop-blur-sm" />
      <div className="absolute inset-8 overflow-hidden rounded-full border border-panel-border bg-ink shadow-2xl ring-8 ring-white/[0.04]">
        <div className="grid h-full w-full place-items-center bg-panel text-6xl font-black text-cyan">AA</div>
        <img
          src="/profile-home.png"
          alt="Affan Abdullah profile portrait"
          className="absolute inset-0 h-full w-full rounded-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      </div>
      <motion.div
        className="absolute right-0 top-16 rounded-lg border border-panel-border bg-panel px-4 py-3 text-sm font-bold text-white shadow-lg shadow-black/20"
        animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        AI Engineer
      </motion.div>
      <motion.div
        className="absolute bottom-14 left-0 rounded-lg border border-panel-border bg-panel px-4 py-3 text-sm font-bold text-white shadow-lg shadow-black/20"
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        Agentic AI
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate overflow-hidden bg-gradient-to-r from-ink via-panel to-ink px-4 pb-16 pt-28 text-white sm:pt-32 lg:min-h-screen lg:pb-16">
      <div className="absolute inset-0 -z-10 ai-grid opacity-20 soft-mask" />
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan/[0.14] blur-3xl" />
      <div className="absolute right-0 top-32 -z-10 h-72 w-72 rounded-full bg-amber/[0.10] blur-3xl" />
      <div className="section-shell grid items-center gap-10 md:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 xl:gap-28">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-panel-border bg-panel px-4 py-2 text-sm font-semibold text-slate-200">
            <Sparkles aria-hidden="true" size={16} />
            Full-stack intelligence for real products
          </div>
          <h1 className="max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {"Hi, I'm Affan Abdullah"}
          </h1>
          <p className="mt-6 max-w-3xl text-balance text-xl font-semibold leading-8 text-cyan sm:text-2xl">
            <span className="block">AI Engineer & Agentic AI Developer</span>
            <span className="block">LangChain & LangGraph Specialist</span>
            <span className="block">LLM, RAG & Full-Stack AI Systems</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            I build intelligent AI-powered web applications using modern full-stack technologies, machine learning, and advanced AI systems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-cyan/85"
            >
              View My Projects
              <ArrowRight aria-hidden="true" size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-cyan bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cyan/20"
            >
              <Mail aria-hidden="true" size={18} />
              Contact Me
            </button>
            <a
              href="/Affan-Abdullah-AI-Engineer-Resume.pdf"
              download="Affan-Abdullah-AI-Engineer-Resume.pdf"
              aria-label="Download Affan Abdullah AI Engineer resume PDF"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-panel-border bg-panel px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan hover:bg-panel-raised"
            >
              <Download aria-hidden="true" size={18} />
              My CV
            </a>
          </div>
          <div className="mt-8">
            <SocialLinks inverted />
          </div>
        </motion.div>
        <ProfileVisual />
      </div>
    </section>
  );
}
