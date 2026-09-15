import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full px-6 py-6 md:px-10 lg:px-16">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <NavLink
          to="/"
          className="font-display text-2xl tracking-tight text-charcoal"
        >
          Renuka<span className="text-blush">♡</span>
        </NavLink>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative text-sm transition-colors duration-300 ${
                  isActive
                    ? "text-charcoal"
                    : "text-muted hover:text-charcoal"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory md:inline-flex"
        >
          Resume <span>↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="rounded-lg border border-charcoal/10 px-3 py-2 text-lg leading-none text-charcoal transition-colors duration-300 hover:border-blush hover:bg-blush/10 md:hidden"
        >
          {isMenuOpen ? "×" : "☰"}
        </button>

      </nav>

      {/* Mobile Navigation */}
      <div
        className={`mx-auto max-w-7xl overflow-hidden transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "mt-4 max-h-[500px] rounded-2xl border border-charcoal/10 bg-cream p-2 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm transition-colors duration-300 ${
                  isActive
                    ? "bg-blush/20 text-charcoal"
                    : "text-muted hover:bg-blush/10 hover:text-charcoal"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
          >
            Resume <span>↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;