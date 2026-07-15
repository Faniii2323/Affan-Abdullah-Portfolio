import { ArrowUp } from "lucide-react";
import { socials } from "../data/socials.js";
import { scrollToSection } from "../utils/scroll.js";

export default function Footer() {
  return (
    <footer className="bg-panel px-4 py-10 text-gray-400">
      <div className="section-shell flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-black text-white">Affan Abdullah</p>
          <p className="mt-2 max-w-xl text-sm leading-6">AI Engineer and Agentic AI Developer building LLM, RAG, automation, and full-stack AI systems.</p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="grid h-11 w-11 place-items-center rounded-full border border-panel-border text-slate-200 transition hover:border-cyan hover:text-cyan"
              aria-label={label}
            >
              <Icon aria-hidden="true" size={18} />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="grid h-11 w-11 place-items-center rounded-full bg-cyan text-white transition hover:-translate-y-0.5"
            aria-label="Back to top"
          >
            <ArrowUp aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
      <div className="section-shell mt-8 border-t border-panel-border pt-6 text-sm text-gray-400">
        Copyright {new Date().getFullYear()} Affan Abdullah. All rights reserved.
      </div>
    </footer>
  );
}
