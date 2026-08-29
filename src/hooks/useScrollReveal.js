import { useEffect } from "react";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function useScrollSpy(sectionIds = ["hero", "about", "work", "stack", "contact"], offset = 120) {
  const setActiveSection = usePortfolioStore((state) => state.setActiveSection);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, offset, setActiveSection]);
}
