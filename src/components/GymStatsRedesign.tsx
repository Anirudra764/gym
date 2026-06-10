import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface StatItem {
  id: string;
  targetValue: number;
  suffix: string;
  label: string;
  conversionLabel: string;
  icon: string;
  isFloat?: boolean;
  isSpecialText?: string;
}

const STATS_RE_DATA: StatItem[] = [
  {
    id: "hours",
    targetValue: 24,
    suffix: "/7",
    label: "Always Open",
    conversionLabel: "Open 24 Hours",
    icon: "fa-solid fa-clock-rotate-left"
  },
  {
    id: "rating",
    targetValue: 4.5,
    suffix: " ★",
    label: "Google Rating",
    conversionLabel: "Rated Excellent",
    icon: "fa-solid fa-star",
    isFloat: true
  },
  {
    id: "reviews",
    targetValue: 311,
    suffix: "+",
    label: "Verified Reviews",
    conversionLabel: "Trusted by 300+ Members",
    icon: "fa-solid fa-user-check"
  },
  {
    id: "programs",
    targetValue: 10,
    suffix: "+",
    label: "Fitness Programs",
    conversionLabel: "Diverse Disciplines",
    icon: "fa-solid fa-dumbbell"
  },
  {
    id: "parking",
    targetValue: 100, // We can animate a percentage bar or countdown to FREE
    suffix: "%",
    label: "Dedicated Parking",
    conversionLabel: "Guaranteed Spot",
    icon: "fa-solid fa-square-parking",
    isSpecialText: "FREE"
  }
];

export default function GymStatsRedesign() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dividersRef = useRef<(HTMLDivElement | null)[]>([]);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const particlesRef = useRef<HTMLDivElement | null>(null);
  
  const [pulseActive, setPulseActive] = useState(false);
  const [scrollScale, setScrollScale] = useState(0.95);
  const [scrollOpacity, setScrollOpacity] = useState(0.5);
  const [parallaxY, setParallaxY] = useState(0);

  // Trigger counters and sequential slide-ups on intersection
  useEffect(() => {
    let triggered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            runEntranceAnimations();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Periodic highlighting effect every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseActive(true);
      setTimeout(() => setPulseActive(false), 1200);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Parallax and scale on scroll inside section bounds
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far through the viewport the section is
      const elementHeight = rect.height;
      const elementTop = rect.top;
      
      // Percentage of element visible from -elementHeight to viewportHeight
      const start = viewportHeight;
      const end = -elementHeight;
      const current = elementTop;
      
      const denominator = start - end;
      let progress = denominator === 0 ? 0 : (start - current) / denominator;
      if (isNaN(progress)) progress = 0;
      progress = Math.max(0, Math.min(1, progress));

      // Ease scale inside [0.95, 1.00] range
      const scaleVal = 0.95 + (progress * 0.05);
      // Ease cards opacity inside [0.6, 1.0] range
      const opacityVal = 0.6 + (progress * 0.4);
      // Translate background parallax subtle motion
      const parallaxVal = (progress - 0.5) * -40;

      setScrollScale(scaleVal);
      setScrollOpacity(opacityVal);
      setParallaxY(parallaxVal);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial layout calculations
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const runEntranceAnimations = () => {
    // 1. Sequentially reveal cards with GSAP
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: "power2.out"
        }
      );
    });

    // 2. Animate Dividers from top to bottom
    dividersRef.current.forEach((divider, index) => {
      if (!divider) return;
      gsap.fromTo(
        divider,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.0,
          delay: index * 0.15 + 0.3,
          ease: "power3.out",
          transformOrigin: "top"
        }
      );
    });

    // 3. Increment counters
    STATS_RE_DATA.forEach((stat, index) => {
      const element = numbersRef.current[index];
      if (!element) return;

      if (stat.isSpecialText) {
        // Shimmer in the FREE parking state beautifully
        gsap.fromTo(
          element,
          { opacity: 0, scale: 0.7 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            delay: index * 0.15 + 0.2,
            ease: "back.out(1.7)"
          }
        );
        return;
      }

      const counterObj = { value: 0 };
      gsap.to(counterObj, {
        value: stat.targetValue,
        duration: 2.0,
        delay: index * 0.15 + 0.2,
        ease: "power2.out",
        onUpdate: () => {
          if (stat.isFloat) {
            element.innerText = counterObj.value.toFixed(1);
          } else {
            element.innerText = Math.floor(counterObj.value).toString();
          }
        }
      });
    });
  };

  return (
    <div 
      ref={sectionRef} 
      className="stats-redesign-container relative py-20 overflow-hidden"
      id="gym-premium-stats"
      style={{
        backgroundColor: "#050505",
        transform: `scale(${scrollScale})`,
        transition: "transform 0.1s cubic-bezier(0.1, 0.8, 0.2, 1)"
      }}
    >
      {/* Background Noise Overlay */}
      <div className="absolute inset-0 bg-stats-noise-overlay opacity-[0.035] pointer-events-none mix-blend-overlay z-0" />

      {/* Floating Orange Neon Light Streaks & Glows */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[300px] bg-gradient-to-r from-orange-600/10 via-amber-500/5 to-transparent rounded-full blur-[150px] pointer-events-none select-none z-0 animate-slow-pulse"
        style={{ transform: `translateY(${parallaxY}px)` }}
      />
      <div 
        className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-gradient-to-b from-[#FF7A00]/5 to-transparent rounded-full blur-[130px] pointer-events-none select-none z-0 animate-slow-float"
        style={{ transform: `translateY(${parallaxY * -0.5}px)` }}
      />

      {/* Subtle Floating Particles Layer */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="stats-glass-particle w-1.5 h-1.5 top-1/4 left-1/10" style={{ "--dur": "14s", "--delay": "0s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-[2.5px] h-[2.5px] top-2/3 left-4/5" style={{ "--dur": "18s", "--delay": "2s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-1 h-1 top-1/2 left-3/10" style={{ "--dur": "12s", "--delay": "1s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-2 h-2 top-4/5 left-1/2" style={{ "--dur": "20s", "--delay": "3s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-1 h-1 top-1/3 left-7/10" style={{ "--dur": "15s", "--delay": "4s" } as React.CSSProperties} />
      </div>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 relative z-10">
        
        {/* Statistics Cards Carousel Grid Layout - Kept strictly in a single, non-wrapping row */}
        <div 
          className="grid grid-cols-5 gap-x-2 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 text-center"
          style={{ opacity: scrollOpacity, transition: "opacity 0.2s ease-out" }}
        >
          {STATS_RE_DATA.map((stat, idx) => {
            const isLast = idx === STATS_RE_DATA.length - 1;
            
            return (
              <div key={stat.id} className="relative flex items-center justify-center">
                {/* Statistics Card */}
                <div 
                  ref={(el) => { cardsRef.current[idx] = el; }}
                  className="stats-premium-card w-full group relative p-3 sm:p-5 md:p-6 lg:p-8 flex flex-col justify-center items-center rounded-xl sm:rounded-2xl bg-neutral-900/20 backdrop-blur-md border border-white/5 overflow-hidden transition-all duration-500 hover:scale-[1.03] select-none cursor-pointer"
                >
                  {/* Sliding animated glow element */}
                  <div className="stats-glow-reveal-line" />
                  <div className="stats-radial-glow" />

                  {/* Icon with slight hover tilt */}
                  <div className="relative mb-2 sm:mb-4 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-neutral-950 border border-white/10 group-hover:bg-[#FF7A00]/10 group-hover:border-[#FF7A00]/30 transition-all duration-300">
                    <i className={`${stat.icon} text-xs sm:text-sm md:text-lg text-neutral-400 group-hover:text-[#FF7A00] group-hover:rotate-12 transition-transform duration-500`} />
                    {/* Tiny glowing dot on icon top-right */}
                    <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-[#FF7A00] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_8px_#FF7A00]" />
                  </div>

                  {/* Number Block with Highlight pulse capability */}
                  <div className="relative flex items-center justify-center">
                    <span 
                      ref={(el) => { numbersRef.current[idx] = el; }}
                      className={`font-bebas text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-wide transition-all duration-500 leading-none ${
                        pulseActive ? "stats-text-pulse scale-105" : ""
                      }`}
                    >
                      {stat.isSpecialText ? stat.isSpecialText : "0"}
                    </span>
                    {!stat.isSpecialText && (
                      <span className="font-bebas text-base sm:text-2xl md:text-3xl lg:text-4xl text-[#FF7A00] transition-colors ml-0.5 leading-none">
                        {stat.suffix}
                      </span>
                    )}
                  </div>

                  {/* Standard label */}
                  <span className="mt-1 sm:mt-2 font-accent text-[8px] sm:text-[9.5px] md:text-[11px] tracking-[0.08em] sm:tracking-[0.12em] uppercase font-bold text-neutral-400 group-hover:text-white transition-colors duration-300 line-clamp-1">
                    {stat.label}
                  </span>

                  {/* Highlight/conversion tag badge */}
                  <div className="mt-2 sm:mt-3.5 px-1.5 py-0.5 sm:px-3 sm:py-1 bg-neutral-950 border border-[#FF7A00]/20 rounded-full group-hover:border-[#FF7A00]/50 transition-all duration-300 shadow-md">
                    <span className="font-accent text-[6px] sm:text-[8px] lg:text-[9px] font-black tracking-wider sm:tracking-widest text-[#FF7A00] uppercase block line-clamp-1">
                      {stat.conversionLabel}
                    </span>
                  </div>

                </div>

                {/* Vertical Divider, absolutely positioned relative to parent item */}
                {!isLast && (
                  <div 
                    ref={(el) => { dividersRef.current[idx] = el; }}
                    className="hidden sm:flex absolute right-[-4px] sm:right-[-8px] md:right-[-12px] lg:right-[-16px] w-[1.5px] h-16 sm:h-24 md:h-32 bg-gradient-to-b from-transparent via-[#FF7A00]/25 to-transparent z-20 origin-top pointer-events-none"
                  >
                    {/* Glowing node that animatedly passes down */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#FF7A00] shadow-[0_0_8px_#FF7A00] animate-divider-ping" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
