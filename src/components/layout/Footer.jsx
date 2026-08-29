import React from "react";
import { Link } from "react-router-dom";
import { Github, Twitter, Mail, Code2, ArrowUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToContact = () => {
    const elem = document.getElementById("contact");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#141416] text-white overflow-hidden">
      
      {/* Full-Width Burnt Orange Banner */}
      <div className="bg-gradient-to-r from-[#E1602A] via-[#EA580C] to-[#C2410C] text-white py-12 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-white/80 font-semibold block">
              COLLABORATION & HIRING
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready to build something high-impact?
            </h3>
            <p className="text-sm text-white/90 font-sans font-light">
              High-performance frontend & backend code without unnecessary complexity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="dark"
              size="lg"
              onClick={scrollToContact}
              className="gap-2 font-sans text-sm rounded-full px-7 shadow-xl shadow-black/20"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-zinc-400">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand & Sign-off */}
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <div className="flex items-center gap-2 font-mono text-sm text-zinc-300">
              <span className="text-[#E1602A] font-bold">❯</span>
              <span className="font-semibold text-white font-display text-base">Debanshu Pati</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400 font-sans text-xs">MERN Stack Specialist</span>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              console.log(<span className="text-[#E1602A]">"Built with precision and care."</span>);
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href="mailto:debanshupati12345@gmail.com"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-[#E1602A] hover:text-white hover:border-transparent transition-all"
              title="Email Debanshu"
              aria-label="Send email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Debanshu404"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-[#E1602A] hover:text-white hover:border-transparent transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/Debanshu_pati"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-[#E1602A] hover:text-white hover:border-transparent transition-all"
              title="X (Twitter) Profile"
              aria-label="X Twitter Profile"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://leetcode.com/u/Debanshu_pati/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-[#E1602A] hover:text-white hover:border-transparent transition-all"
              title="LeetCode Profile"
              aria-label="LeetCode Profile"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-all ml-2"
              title="Scroll to top"
              aria-label="Scroll to top of page"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-zinc-500 font-sans">
          <p>© {new Date().getFullYear()} Debanshu Pati. Editorial Portfolio.</p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-zinc-300 transition-colors">Home</Link>
            <Link to="/work" className="hover:text-zinc-300 transition-colors">Work Tree</Link>
            <a href="#contact" className="hover:text-zinc-300 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
