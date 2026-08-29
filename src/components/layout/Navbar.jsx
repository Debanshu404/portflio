import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Sparkles, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./MobileNav";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = usePortfolioStore((state) => state.activeSection);
  const theme = usePortfolioStore((state) => state.theme);
  const toggleTheme = usePortfolioStore((state) => state.toggleTheme);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "about", label: "About", code: "01", href: "#about", isRoute: false },
    { id: "stack", label: "Tech Stack", code: "02", href: "#stack", isRoute: false },
    { id: "experience", label: "Experience", code: "03", href: "#experience", isRoute: false },
    { id: "work", label: "Work", code: "04", href: "/work", isRoute: true },
    { id: "contact", label: "Contact", code: "05", href: "#contact", isRoute: false },
  ];

  const handleNavClick = (e, link) => {
    if (link.isRoute) return;

    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/" + link.href);
      return;
    }

    const targetId = link.href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-black/[0.08] dark:border-white/10 shadow-sm py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5] hover:text-[#E1602A] dark:hover:text-[#E1602A] transition-colors"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141416] dark:bg-white text-white dark:text-black shadow-sm group-hover:bg-[#E1602A] dark:group-hover:bg-[#E1602A] dark:group-hover:text-white transition-colors">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          </div>
          <div className="flex items-center gap-1">
            <span>Debanshu</span>
            <span className="font-mono text-xs text-zinc-400 font-normal">.pati</span>
          </div>
        </Link>

        {/* Center Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-black/[0.08] dark:border-white/10 rounded-full px-3 py-1 shadow-sm">
          {navLinks.map((link) => {
            const isCurrent =
              (location.pathname === "/" && activeSection === link.id) ||
              (link.isRoute && location.pathname === link.href);

            if (link.isRoute) {
              return (
                <Link
                  key={link.id}
                  to={link.href}
                  className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-medium transition-all ${
                    isCurrent
                      ? "bg-[#141416] dark:bg-white text-white dark:text-black"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/10"
                  }`}
                >
                  <span className="font-mono text-[10px] text-zinc-400 mr-1.5">{link.code}</span>
                  {link.label}
                </Link>
              );
            }

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-medium transition-all ${
                  isCurrent
                    ? "bg-[#141416] dark:bg-white text-white dark:text-black"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/10"
                }`}
              >
                <span className="font-mono text-[10px] text-zinc-400 mr-1.5">{link.code}</span>
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Dark Mode / Light Mode Toggle + CTA */}
        <div className="flex items-center gap-3">
          
          {/* Dark / Light Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:border-[#E1602A] hover:text-[#E1602A] dark:hover:text-[#E1602A] transition-all shadow-sm group"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 90, scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4 text-[#E1602A]" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 90, scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4 text-zinc-700 group-hover:text-[#E1602A]" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <Button
            variant="default"
            size="sm"
            className="hidden sm:inline-flex gap-1.5 font-sans text-xs shadow-md shadow-[#E1602A]/20"
            onClick={(e) =>
              handleNavClick(e, { href: "#contact", id: "contact", isRoute: false })
            }
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>

          <MobileNav navLinks={navLinks} />
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
