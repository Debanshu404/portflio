import React, { useState } from "react";
import { Mail, Copy, Check, Send, Github, Twitter, Code2, MessageSquare, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/useClipboard";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { sendContactMessage } from "@/lib/emailService";

export function Contact() {
  const { copied, copy } = useClipboard();
  const showToast = usePortfolioStore((state) => state.showToast);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await sendContactMessage(formData);
      setLoading(false);
      setSubmitted(true);
      showToast(res.message || "Message sent successfully!", "success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setLoading(false);
      showToast(err.message || "Failed to send message", "error");
    }
  };

  const socialChannels = [
    {
      name: "GitHub",
      handle: "@Debanshu404",
      url: "https://github.com/Debanshu404",
      icon: <Github className="h-4 w-4" />,
    },
    {
      name: "X (Twitter)",
      handle: "@Debanshu_pati",
      url: "https://x.com/Debanshu_pati",
      icon: <Twitter className="h-4 w-4" />,
    },
    {
      name: "LeetCode",
      handle: "Debanshu_pati",
      url: "https://leetcode.com/u/Debanshu_pati/",
      icon: <Code2 className="h-4 w-4" />,
    },
    {
      name: "Email",
      handle: "debanshupati12345@gmail.com",
      url: "mailto:debanshupati12345@gmail.com",
      icon: <Mail className="h-4 w-4" />,
      isEmail: true,
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-transparent border-t border-black/[0.06] dark:border-white/[0.06] overflow-hidden text-[#111111] dark:text-[#F4F4F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-3 font-medium">
            <span>04 // INITIATE_HANDSHAKE</span>
            <span className="h-px w-12 bg-[#E1602A]/30" />
          </div>
          <h2 className="editorial-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
            Get in Touch <span className="block text-zinc-400 dark:text-zinc-500 font-normal text-2xl sm:text-3xl lg:text-4xl mt-1">Let's discuss full-stack roles & collaborations</span>
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 max-w-2xl font-sans leading-relaxed">
            Open to full-time roles, internship opportunities, freelance projects, and high-impact engineering conversations.
          </p>
        </ScrollReveal>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Channels & Copy Card (5 cols) */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-4">
            
            {/* Quick Email Copy Card */}
            <div className="editorial-card p-6 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-black/[0.08] dark:border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E1602A] font-semibold">
                    DIRECT INBOX
                  </span>
                  <p className="font-sans text-base text-black dark:text-white font-semibold break-all">
                    debanshupati12345@gmail.com
                  </p>
                </div>
                <button
                  onClick={() => copy("debanshupati12345@gmail.com", "Email copied to clipboard!")}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:bg-[#E1602A] hover:text-white transition-all flex-shrink-0"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="pt-3 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between">
                <a
                  href="mailto:debanshupati12345@gmail.com"
                  className="text-xs font-sans font-medium text-[#E1602A] hover:underline inline-flex items-center gap-1"
                >
                  <span>Launch Mail App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="text-[11px] font-sans text-zinc-600 dark:text-zinc-400 font-medium flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A] animate-pulse" />
                  Response in &lt; 24 hrs
                </span>
              </div>
            </div>

            {/* Social Channels List */}
            <div className="space-y-2">
              {socialChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.url}
                  target={channel.isEmail ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md hover:border-black/20 dark:hover:border-white/20 hover:shadow-sm transition-all text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 group-hover:bg-[#141416] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-colors">
                      {channel.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-black dark:text-white">
                        {channel.name}
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 dark:text-zinc-500">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-[#E1602A] transition-colors" />
                </a>
              ))}
            </div>

          </ScrollReveal>

          {/* Right Column: Contact Message Form (7 cols) */}
          <ScrollReveal delay={0.2} className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-black/[0.08] dark:border-white/10">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                <MessageSquare className="h-4 w-4 text-[#E1602A]" />
                <h3 className="font-display text-lg font-bold text-black dark:text-white">
                  Send a Direct Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-700 dark:text-zinc-300 font-medium block" htmlFor="name">
                      Your Name <span className="text-[#E1602A]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.04] px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#E1602A] focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-all font-sans text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-700 dark:text-zinc-300 font-medium block" htmlFor="email">
                      Email Address <span className="text-[#E1602A]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.04] px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#E1602A] focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-all font-sans text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-700 dark:text-zinc-300 font-medium block" htmlFor="message">
                    Message <span className="text-[#E1602A]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, team, or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.04] px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#E1602A] focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-all resize-none font-sans text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  disabled={loading}
                  className="w-full justify-center gap-2 font-sans text-sm py-3.5 rounded-full shadow-md shadow-[#E1602A]/20"
                >
                  {loading ? (
                    <span>Transmitting message...</span>
                  ) : submitted ? (
                    <span className="flex items-center gap-1.5">
                      <Check className="h-4 w-4" /> Message Sent Successfully ✓
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" /> Send Message
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

export default Contact;
