import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navSections } from "../../data/sections";
import { weddingConfig } from "../../data/weddingConfig";
import { cn } from "../../utils/cn";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "bg-void/90 backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 md:px-10">
        <button
          onClick={() => scrollTo("opening")}
          className="font-mono text-sm tracking-widest text-cyan"
          aria-label="Scroll to top"
        >
          &lt;{weddingConfig.monogram}/&gt;
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => scrollTo(section.id)}
                className="font-mono text-xs lowercase tracking-[0.1em] text-ink-dim transition-colors hover:text-cyan"
              >
                ./{section.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="text-cyan md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden bg-void/95 backdrop-blur-sm transition-[max-height] duration-500 ease-out md:hidden",
          menuOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <ul className="flex flex-col gap-1 px-6 pb-6">
          {navSections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => scrollTo(section.id)}
                className="w-full py-3 text-left font-mono text-sm lowercase tracking-[0.1em] text-ink/90 transition-colors hover:text-cyan"
              >
                ./{section.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
