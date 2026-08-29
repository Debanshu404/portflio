import React, { useState, useEffect } from "react";
import { Terminal, Check, Copy } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { useClipboard } from "@/hooks/useClipboard";

const terminalSnippets = [
  {
    cmd: "git commit -m 'feat: optimize render pipeline'",
    output: "[main 7f2a1b9] 95+ PageSpeed achieved ✓",
    tag: "git",
    color: "text-[#E1602A]",
  },
  {
    cmd: "npm run build && vite-bundle-analyzer",
    output: "✓ dist/ ready: 35% bundle reduction achieved",
    tag: "vite",
    color: "text-teal-400",
  },
  {
    cmd: "npx create-mern-stack --clean-architecture",
    output: "MongoDB connected · Express API running on :5000",
    tag: "mern",
    color: "text-amber-400",
  },
  {
    cmd: "curl -I https://torqdesigns.com/work",
    output: "HTTP/2 200 OK · 100% pixel-perfect UI rendered",
    tag: "curl",
    color: "text-emerald-400",
  },
];

export function CodeTerminal({ className }) {
  const [index, setIndex] = useState(0);
  const { copied, copy } = useClipboard();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % terminalSnippets.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = terminalSnippets[index];

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#161619]/95 text-zinc-100 shadow-2xl backdrop-blur-xl ${className}`}
    >
      {/* Terminal Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="font-mono text-xs font-medium text-zinc-400 pl-1">
            debanshu@terminal: ~/portfolio
          </span>
        </div>
        <button
          onClick={() => copy(current.cmd, "Terminal command copied")}
          className="text-zinc-400 hover:text-white transition-colors p-1 rounded"
          title="Copy command"
          aria-label="Copy terminal command"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Terminal Content */}
      <div className="p-4 font-mono text-xs space-y-2 min-h-[96px] flex flex-col justify-center bg-[#101012]">
        <div className="flex items-center gap-2 text-zinc-200">
          <span className="text-[#E1602A] font-bold select-none">❯</span>
          <span className="text-zinc-100">{current.cmd}</span>
        </div>
        <div className="flex items-center gap-2 pl-4 text-[11px] text-zinc-400">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className={current.color}>{current.output}</span>
        </div>
      </div>
    </div>
  );
}
