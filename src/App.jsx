import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toast } from "@/components/shared/Toast";
import { CinematicIntro } from "@/components/shared/CinematicIntro";
import { TechParallaxLayer } from "@/components/shared/TechParallaxLayer";
import { Home } from "@/pages/Home";
import { WorkTree } from "@/pages/WorkTree";
import { NotFound } from "@/pages/NotFound";
import { usePortfolioStore } from "@/store/usePortfolioStore";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const initTheme = usePortfolioStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8] dark:bg-[#0E0E10] text-[#111111] dark:text-[#F4F4F5] relative selection:bg-[#E1602A] selection:text-white transition-colors duration-300">
      <CinematicIntro onComplete={() => setIntroDone(true)} />
      <TechParallaxLayer />
      <ScrollToTop />
      <Navbar />
      <div className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<Home introFinished={introDone} />} />
          <Route path="/work" element={<WorkTree />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <Toast />
    </div>
  );
}

export default App;
