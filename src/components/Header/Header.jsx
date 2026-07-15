import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { navItems } from "../../data/navigation.js";
import { useActiveSection } from "../../hooks/useActiveSection.js";
import { scrollToSection } from "../../utils/scroll.js";
import MobileMenu from "./MobileMenu.jsx";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleSelect = (id) => {
    setIsMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <div
        className={`mx-auto flex min-h-[64px] max-w-6xl items-center justify-between rounded-lg px-5 py-2 shadow-lg transition-all duration-300 sm:px-8 ${
          isScrolled || isMenuOpen
            ? "border border-panel-border bg-ink/90 text-white shadow-black/25 backdrop-blur-sm"
            : "border border-panel-border/70 bg-ink/80 text-white backdrop-blur-sm"
        }`}
      >
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="group flex items-center gap-3 rounded-lg pr-2 text-left text-white"
          aria-label="Go to home section"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-cyan text-sm font-black text-white shadow-glow ring-1 ring-white/10">
            AA
          </span>
          <span className="hidden text-sm font-bold leading-tight sm:block">
            Affan Abdullah
            <span className="block text-xs font-semibold text-slate-400">AI Engineer</span>
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`group relative py-2 text-sm font-medium transition ${
                activeSection === item.id
                  ? "text-cyan"
                  : "text-white/80 hover:text-cyan"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-cyan transition-all duration-300 ${
                  activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="inline-grid h-11 w-11 place-items-center rounded-lg border border-panel-border bg-panel text-slate-200 transition hover:border-cyan hover:text-white md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((value) => !value)}
        >
          {isMenuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
      </div>
      <MobileMenu isOpen={isMenuOpen} activeSection={activeSection} onSelect={handleSelect} />
    </header>
  );
}
