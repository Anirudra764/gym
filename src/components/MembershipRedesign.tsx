import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger cleanly
gsap.registerPlugin(ScrollTrigger);

interface PricingFieldProps {
  billingCycle: "monthly" | "yearly";
  setBillingCycle: (cycle: "monthly" | "yearly") => void;
  openBookingModal: (planName?: string) => void;
}

export default function MembershipRedesign({ billingCycle, setBillingCycle, openBookingModal }: PricingFieldProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  
  // Toggles and badge refs
  const toggleRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);

  // Cards and specific elements refs
  const basicCardRef = useRef<HTMLDivElement | null>(null);
  const premiumCardRef = useRef<HTMLDivElement | null>(null);
  const eliteCardRef = useRef<HTMLDivElement | null>(null);

  // Prices numerical text fields
  const basicPriceRef = useRef<HTMLSpanElement | null>(null);
  const premiumPriceRef = useRef<HTMLSpanElement | null>(null);
  const elitePriceRef = useRef<HTMLSpanElement | null>(null);

  // Lists container refs for stagger reveal
  const basicFeaturesRef = useRef<HTMLUListElement | null>(null);
  const premiumFeaturesRef = useRef<HTMLUListElement | null>(null);
  const eliteFeaturesRef = useRef<HTMLUListElement | null>(null);

  // Orbiting light particle ref
  const energyOrbRef = useRef<HTMLDivElement | null>(null);

  const [hasRevealed, setHasRevealed] = useState(false);

  // Values representing current displayed price to run counting effects
  const [prices, setPrices] = useState({
    basic: 0,
    premium: 0,
    elite: 0
  });

  const getTargetPrices = (cycle: "monthly" | "yearly") => {
    return {
      basic: cycle === "monthly" ? 199 : 159,
      premium: cycle === "monthly" ? 349 : 279,
      elite: cycle === "monthly" ? 699 : 559
    };
  };

  // 1. Initial prices sync and counting
  useEffect(() => {
    const targets = getTargetPrices(billingCycle);

    // Apply scaling / fade animation transition on changing toggle
    if (hasRevealed) {
      const cards = [basicCardRef.current, premiumCardRef.current, eliteCardRef.current];
      
      // Toggle transition animation
      gsap.fromTo(cards, 
        { scale: 0.97, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out", stagger: 0.05 }
      );

      // Animate price numbers beautifully with digit blur effect
      const counters = {
        basic: prices.basic || targets.basic,
        premium: prices.premium || targets.premium,
        elite: prices.elite || targets.elite
      };

      // Apply keyframe blur classes temporarily via ref
      const priceContainers = [basicPriceRef.current, premiumPriceRef.current, elitePriceRef.current];
      priceContainers.forEach(el => el?.classList.add("price-temporary-blur"));

      gsap.to(counters, {
        basic: targets.basic,
        premium: targets.premium,
        elite: targets.elite,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          setPrices({
            basic: Math.round(counters.basic),
            premium: Math.round(counters.premium),
            elite: Math.round(counters.elite)
          });
        },
        onComplete: () => {
          priceContainers.forEach(el => el?.classList.remove("price-temporary-blur"));
        }
      });
    } else {
      // First render set price targets directly
      setPrices(targets);
    }
  }, [billingCycle, hasRevealed]);

  // 2. Set up entrance and ScrollTrigger timelines
  useEffect(() => {
    if (!sectionRef.current) return;

    // Step 1: Background Reveal ScrollTrigger
    gsap.fromTo(
      sectionRef.current.querySelector(".pricing-bg-grid"),
      { opacity: 0 },
      {
        opacity: 0.15,
        duration: 1.5,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );

    // Step 2: Toggle Switch Entrance with bounce save badge
    if (toggleRef.current) {
      gsap.fromTo(
        toggleRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    if (badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { y: -45, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          delay: 0.4,
          ease: "bounce.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Step 3: Cards stagger presentation
    const cards = [basicCardRef.current, premiumCardRef.current, eliteCardRef.current];
    gsap.fromTo(
      cards,
      { opacity: 0, y: 80, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.0,
        stagger: 0.2, // 200ms stagger offset
        ease: "cubic-bezier(0.22, 1, 0.36, 1)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none"
        },
        onComplete: () => {
          setHasRevealed(true);
          // Kickoff numbers count up starting from 0 to current target
          triggerFirstPricingCounter();
        }
      }
    );

    // 3. Stagger-reveal elements inside list
    const lists = [basicFeaturesRef.current, premiumFeaturesRef.current, eliteFeaturesRef.current];
    lists.forEach((list, idx) => {
      if (!list) return;
      const listItems = list.querySelectorAll("li");
      gsap.fromTo(
        listItems,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.08, // 80ms stagger
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: list,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          delay: idx * 0.2
        }
      );
    });

    // 4. Repeated Energy Trail Orbit
    const startEnergyTrail = () => {
      if (!energyOrbRef.current) return;
      
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 6 });
      
      tl.fromTo(energyOrbRef.current,
        { left: "20%", top: "45%", opacity: 0, scale: 0.5 },
        { opacity: 0.8, scale: 1.2, duration: 1.0, ease: "power1.in" }
      )
      .to(energyOrbRef.current, {
        left: "50%",
        top: "35%",
        duration: 1.5,
        ease: "power2.inOut"
      })
      .to(energyOrbRef.current, {
        left: "80%",
        top: "50%",
        duration: 1.5,
        ease: "power2.out"
      })
      .to(energyOrbRef.current, {
        opacity: 0,
        scale: 0.4,
        duration: 0.8,
        ease: "power1.out"
      });
    };

    setTimeout(() => {
      startEnergyTrail();
    }, 1500);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const triggerFirstPricingCounter = () => {
    const targets = getTargetPrices(billingCycle);
    const counters = { basic: 0, premium: 0, elite: 0 };
    
    gsap.to(counters, {
      basic: targets.basic,
      premium: targets.premium,
      elite: targets.elite,
      duration: 2.0,
      ease: "power3.out",
      onUpdate: () => {
        setPrices({
          basic: Math.round(counters.basic),
          premium: Math.round(counters.premium),
          elite: Math.round(counters.elite)
        });
      }
    });
  };

  // 3D Tilt interaction logic
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardRef: React.RefObject<HTMLDivElement | null>, maxTilt = 6) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    card.style.setProperty("--m-x", `${x}px`);
    card.style.setProperty("--m-y", `${y}px`);

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 800,
      duration: 0.35,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (cardRef: React.RefObject<HTMLDivElement | null>) => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.45)"
    });
  };

  return (
    <div 
      ref={sectionRef} 
      className="relative py-28 bg-[#050505] overflow-hidden"
      id="membership"
    >
      {/* Dynamic Grid Background Overlay */}
      <div className="pricing-bg-grid absolute inset-0 opacity-10 pointer-events-none select-none z-0 bg-[linear-gradient(to_right,rgba(232,38,74,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(232,38,74,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Luxury Metallic Shine mesh backing */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] rounded-full bg-gradient-radial from-[#1E6FD9]/4 to-transparent blur-[160px] pointer-events-none select-none z-0" />

      {/* Floating Orange Dust/Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="stats-glass-particle w-1 h-1 top-10 left-10" style={{ "--dur": "22s", "--delay": "0s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-1.5 h-1.5 top-40 left-3/4" style={{ "--dur": "18s", "--delay": "3s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-1 h-1 top-2/3 left-1/4" style={{ "--dur": "25s", "--delay": "1s" } as React.CSSProperties} />
        <div className="stats-glass-particle w-2 h-2 top-4/5 left-1/2" style={{ "--dur": "30s", "--delay": "5s" } as React.CSSProperties} />
      </div>

      {/* Energy light orbit orb */}
      <div 
        ref={energyOrbRef} 
        className="absolute w-24 h-24 rounded-full bg-gradient-radial from-[#E8264A]/30 via-[#1E6FD9]/5 to-transparent blur-2xl pointer-events-none z-10 opacity-0"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Heading with high end typography */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-accent text-xs font-bold text-[#E8264A] tracking-widest uppercase block animate-pulse">
            MEMBERSHIP PLANS
          </span>
          <h2 className="mt-2 font-bebas text-5xl md:text-7xl text-white tracking-wide uppercase">
            Invest In Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8264A] to-[#1E6FD9]">Transformation</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#E8264A] to-transparent mx-auto mt-4" />
          <p className="mt-5 text-neutral-400 font-sans text-sm sm:text-base max-w-md mx-auto">
            Flexible plans. Zero hidden fees. Built around Oud Metha&#39;s premier active lifestyle standards.
          </p>

          {/* Toggle Switch */}
          <div 
            ref={toggleRef} 
            className="mt-10 inline-flex items-center gap-4 bg-neutral-900/90 border border-white/5 shadow-2xl p-2 rounded-full relative"
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-7 py-2.5 rounded-full font-accent text-xs uppercase tracking-widest font-black transition-all cursor-pointer ${
                billingCycle === "monthly" 
                  ? "bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] text-white shadow-[0_0_15px_rgba(232,38,74,0.5)]" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-7 py-2.5 rounded-full font-accent text-xs uppercase tracking-widest font-black transition-all cursor-pointer ${
                billingCycle === "yearly" 
                  ? "bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] text-white shadow-[0_0_15px_rgba(232,38,74,0.5)]" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Yearly
            </button>
            
            <span 
              ref={badgeRef} 
              className="absolute -top-4 -right-4 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] text-white text-[9px] font-accent font-black py-1 px-3.5 rounded-full shadow-2xl uppercase tracking-wider z-10"
            >
              Save 20%
            </span>
          </div>
        </div>

        {/* 3 Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch pt-6 max-w-6xl mx-auto">
          
          {/* CARD 1: BASIC */}
          <div 
            ref={basicCardRef}
            onMouseMove={(e) => handleMouseMove(e, basicCardRef, 6)}
            onMouseLeave={() => handleMouseLeave(basicCardRef)}
            className="pricing-luxury-card basic-card group relative p-8 md:p-10 flex flex-col justify-between rounded-2xl bg-neutral-900/25 backdrop-blur-xl border border-white/[0.04] overflow-hidden transition-all duration-300"
          >
            <div className="pricing-spotlight-glow pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div>
              <span className="font-accent text-xs font-bold text-neutral-400 uppercase tracking-widest block">BASIC</span>
              <span className="mt-1 font-accent text-neutral-500 text-xs block">Gym Access Spec</span>
              
              <div className="my-8 flex items-baseline">
                <span className="font-bebas text-5xl md:text-6xl text-white tracking-wide" ref={basicPriceRef}>
                  AED {prices.basic}
                </span>
                <span className="text-neutral-500 font-accent text-xs ml-1">/ month</span>
              </div>

              <div className="w-full h-[1px] bg-white/[0.05] my-6" />

              <ul ref={basicFeaturesRef} className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  24/7 Gym Access
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Premium Strength Floor
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Cardio & Free Weight Zones
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Lockers & Showers Access
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Free Dedicated Parking
                </li>
              </ul>
            </div>

            <button
              onClick={() => openBookingModal("Basic Plan")}
              className="mt-10 w-full py-3.5 border border-[#E8264A]/40 hover:border-[#E8264A] hover:bg-[#E8264A]/10 text-white font-accent font-black tracking-widest text-xs transition-all uppercase cursor-pointer rounded-xl"
            >
              GET STARTED
            </button>
          </div>

          {/* CARD 2: PREMIUM (Featured Elevated with Border Draw Outline Trace) */}
          <div 
            ref={premiumCardRef}
            onMouseMove={(e) => handleMouseMove(e, premiumCardRef, 8)}
            onMouseLeave={() => handleMouseLeave(premiumCardRef)}
            className="pricing-luxury-card premium-hero-card group relative p-8 md:p-10 flex flex-col justify-between rounded-2xl bg-neutral-900/40 backdrop-blur-2xl border-2 border-[#E8264A]/60 overflow-hidden transition-all duration-300"
          >
            {/* Animated neon red border drawing container */}
            <div className="premium-border-glow-contour absolute inset-0 rounded-2xl pointer-events-none" />

            <div className="pricing-spotlight-glow pointer-events-none absolute -inset-px rounded-2xl opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#E8264A]/5 via-transparent to-transparent pointer-events-none" />

            {/* Shine sweep beam */}
            <div className="shine-beam" />

            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] text-white text-[10px] font-accent font-black py-1.5 px-5 tracking-[0.22em] rounded-full uppercase shadow-[0_4px_15px_rgba(232,38,74,0.4)]">
              MOST POPULAR
            </span>

            <div>
              <div className="flex justify-between items-start mt-2">
                <div>
                  <span className="font-accent text-xs font-bold text-[#E8264A] uppercase tracking-widest block">PREMIUM ⭐</span>
                  <span className="mt-1 font-accent text-neutral-300 text-xs block">Most Chosen Plan</span>
                </div>
                <div className="premium-icon-glow w-10 h-10 rounded-full bg-[#1E6FD9]/10 flex items-center justify-center text-[#1E6FD9] shadow-[0_0_15px_rgba(30,111,217,0.2)]">
                  <i className="fa-solid fa-crown text-base" />
                </div>
              </div>
              
              <div className="my-8 flex items-baseline">
                <span className="font-bebas text-5xl md:text-6xl text-white tracking-wide" ref={premiumPriceRef}>
                  AED {prices.premium}
                </span>
                <span className="text-neutral-500 font-accent text-xs ml-1">/ month</span>
              </div>

              <div className="w-full h-[1px] bg-white/[0.08] my-6" />

              <ul ref={premiumFeaturesRef} className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  24/7 Gym Access
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  Premium Strength Floor
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  Cardio & Free Weight Zones
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  Lockers & Showers Access
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  Free Dedicated Parking
                </li>
                <li className="flex items-center gap-3 text-sm text-[#E8264A] font-bold">
                  <span className="pricing-check-bullet bg-[#E8264A]/35 border-[#E8264A]"><i className="fa-solid fa-star text-xs text-white" /></span>
                  Group Classes Included
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-200">
                  <span className="pricing-check-bullet bg-[#E8264A]/20 border-[#E8264A]/50"><i className="fa-solid fa-check text-xs text-[#E8264A]" /></span>
                  Monthly Fitness Assessment
                </li>
              </ul>
            </div>

            <button
              onClick={() => openBookingModal("Premium Plan")}
              className="mt-10 w-full py-4 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] hover:brightness-110 text-white font-accent font-black tracking-widest text-xs transition-all uppercase cursor-pointer rounded-xl shadow-[0_4px_20px_rgba(232,38,74,0.3)] animate-breath"
            >
              JOIN NOW
            </button>
          </div>

          {/* CARD 3: ELITE */}
          <div 
            ref={eliteCardRef}
            onMouseMove={(e) => handleMouseMove(e, eliteCardRef, 6)}
            onMouseLeave={() => handleMouseLeave(eliteCardRef)}
            className="pricing-luxury-card elite-card group relative p-8 md:p-10 flex flex-col justify-between rounded-2xl bg-neutral-900/25 backdrop-blur-xl border border-white/[0.04] overflow-hidden transition-all duration-300"
          >
            <div className="pricing-spotlight-glow pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Metallic shine sweeping effect for elite */}
            <div className="shine-beam" />

            <div>
              <span className="font-accent text-xs font-bold text-[#E8264A] uppercase tracking-widest block">ELITE</span>
              <span className="mt-1 font-accent text-neutral-400 text-xs block">Full Transformation Package</span>
              
              <div className="my-8 flex items-baseline">
                <span className="font-bebas text-5xl md:text-6xl text-white tracking-wide" ref={elitePriceRef}>
                  AED {prices.elite}
                </span>
                <span className="text-neutral-500 font-accent text-xs ml-1">/ month</span>
              </div>

              <div className="w-full h-[1px] bg-white/[0.05] my-6" />

              <ul ref={eliteFeaturesRef} className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  24/7 Gym Access
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Premium Strength Floor
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  All Group Classes Included
                </li>
                <li className="flex items-center gap-3 text-sm text-[#E8264A] font-bold">
                  <span className="pricing-check-bullet bg-[#E8264A]/30 border-[#E8264A]"><i className="fa-solid fa-dumbbell text-xs text-white" /></span>
                  8 PT Coach Slots / Month
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Weekly Assessment Tracking
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Nutrition Diet Meal Plans
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="pricing-check-bullet"><i className="fa-solid fa-check text-xs" /></span>
                  Unlimited Guest invites
                </li>
              </ul>
            </div>

            <button
              onClick={() => openBookingModal("Elite Plan")}
              className="mt-10 w-full py-3.5 border border-[#E8264A]/40 hover:border-[#E8264A] hover:bg-[#E8264A]/10 text-white font-accent font-black tracking-widest text-xs transition-all uppercase cursor-pointer rounded-xl"
            >
              GET ELITE
            </button>
          </div>

        </div>

        <div className="mt-14 text-center text-sm font-accent text-neutral-500 max-w-lg mx-auto">
          * Premium memberships include dedicated access to premium locker key tags, private shower kits, and physical trial consult trackers. Cancel or switch billing tiers anytime.
        </div>

      </div>
    </div>
  );
}
