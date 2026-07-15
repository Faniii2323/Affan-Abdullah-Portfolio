import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navItems } from "../../data/navigation.js";

export default function MobileMenu({ isOpen, activeSection, onSelect }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-menu"
          className="fixed inset-x-4 top-24 z-40 rounded-lg border border-panel-border bg-panel p-4 shadow-2xl shadow-black/30 backdrop-blur-sm md:hidden"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <nav aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                      activeSection === item.id ? "bg-cyan text-white" : "text-slate-300 hover:bg-cyan/20 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-xs opacity-70">
                      0{navItems.indexOf(item) + 1}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
