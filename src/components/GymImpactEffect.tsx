import React, { useEffect } from "react";

export default function GymImpactEffect() {
  useEffect(() => {
    const isCtaButton = (el: HTMLElement): boolean => {
      const tagName = el.tagName.toLowerCase();
      
      // Look at the clicked element and its parent elements up to 2 levels (in case icon or span was clicked inside the button)
      let currentEl: HTMLElement | null = el;
      let depth = 0;
      
      while (currentEl && depth < 3) {
        const tag = currentEl.tagName.toLowerCase();
        if (tag === "button" || tag === "a" || currentEl.getAttribute("role") === "button") {
          const text = (currentEl.textContent || "").trim().toUpperCase();
          const keywords = [
            "JOIN NOW", 
            "BOOK TRIAL", 
            "FREE TRIAL", 
            "CLAIM YOUR", 
            "START FREE", 
            "SUBMIT", 
            "BOOK A SESSION", 
            "CLAIM PASS", 
            "GET PASS"
          ];
          const hasKeyword = keywords.some(kw => text.includes(kw));
          
          const classString = currentEl.className ? String(currentEl.className).toUpperCase() : "";
          const hasCtaClass = classString.includes("CTA") || classString.includes("PRIMARY") || classString.includes("GOLD") || classString.includes("ORANGE") || classString.includes("RED") || classString.includes("BLUE");
          
          if (hasKeyword || hasCtaClass) {
            return true;
          }
        }
        currentEl = currentEl.parentElement;
        depth++;
      }
      
      return false;
    };

    const getTargetCtaElement = (el: HTMLElement): HTMLElement | null => {
      let currentEl: HTMLElement | null = el;
      let depth = 0;
      while (currentEl && depth < 3) {
        const tag = currentEl.tagName.toLowerCase();
        if (tag === "button" || tag === "a" || currentEl.getAttribute("role") === "button") {
          return currentEl;
        }
        currentEl = currentEl.parentElement;
        depth++;
      }
      return null;
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      if (isCtaButton(target)) {
        const ctaBtn = getTargetCtaElement(target);
        if (!ctaBtn) return;

        // 1. Button compression effect (scale to 0.93)
        ctaBtn.classList.remove("cta-click-impact");
        // Trigger reflow to restart animation if clicked repeatedly
        void ctaBtn.offsetWidth;
        ctaBtn.classList.add("cta-click-impact");

        // Remove the compression animation class after it completes (250ms)
        setTimeout(() => {
          ctaBtn.classList.remove("cta-click-impact");
        }, 300);

        // 2. Spawn golden shockwave ring expanding outward
        const rect = ctaBtn.getBoundingClientRect();
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const centerX = rect.left + rect.width / 2 + scrollLeft;
        const centerY = rect.top + rect.height / 2 + scrollTop;

        const ring = document.createElement("div");
        ring.className = "gold-shockwave-ring";
        ring.style.left = `${centerX}px`;
        ring.style.top = `${centerY}px`;
        document.body.appendChild(ring);

        // Remove the ring once animation concludes
        setTimeout(() => {
          if (ring.parentNode) {
            ring.parentNode.removeChild(ring);
          }
        }, 650);

        // 3. Screen micro-shake "thud" visual (2px for 100ms)
        const homeEl = document.getElementById("home");
        if (homeEl) {
          homeEl.classList.remove("screen-thud-shake");
          void homeEl.offsetWidth; // Trigger reflow
          homeEl.classList.add("screen-thud-shake");

          setTimeout(() => {
            homeEl.classList.remove("screen-thud-shake");
          }, 110);
        }
      }
    };

    window.addEventListener("click", handleGlobalClick, true);

    return () => {
      window.removeEventListener("click", handleGlobalClick, true);
    };
  }, []);

  return null; // Side-effect only component
}
