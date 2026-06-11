import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger cleanly
gsap.registerPlugin(ScrollTrigger);

interface FacilityItem {
  icon: string;
  title: string;
  items: string[];
}

const FACILITIES_RE_DATA: FacilityItem[] = [
  {
    icon: "fa-solid fa-dumbbell",
    title: "Strength Training",
    items: ["Full free weights range", "Squat racks & power cages", "Flat, incline & decline benches"]
  },
  {
    icon: "fa-solid fa-person-running",
    title: "Cardio Zone",
    items: ["Commercial treadmills", "Stationary & spin bikes", "Rowing machines"]
  },
  {
    icon: "fa-solid fa-bolt",
    title: "Functional Training",
    items: ["Cross-training open floor", "Battle ropes & sleds", "Kettlebell & TRX area"]
  },
  {
    icon: "fa-solid fa-shower",
    title: "Recovery & Amenities",
    items: ["Hot showers & lockers", "Spacious changing rooms", "Clean & sanitized daily"]
  },
  {
    icon: "fa-solid fa-square-parking",
    title: "Free Parking",
    items: ["Dedicated parking lot", "Safe & well-lit 24/7", "No parking fees ever"]
  }
];

export default function FacilitiesRedesign() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bulletsContainerRefs = useRef<(HTMLUListElement | null)[]>([]);
  
  // Floating energy glow coordinates for canvas effect
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number; duration: number }>>([]);

  // Generate energy particles once mounted
  useEffect(() => {
    const list = Array.from({ length: 8 }).map((_, idx) => ({
      id: idx,
      x: Math.random() * 85 + 5, // % range to stay clear of boundaries
      y: Math.random() * 80 + 10,
      size: Math.random() * 150 + 80, // size in px of blurred glowing ball
      delay: Math.random() * -10,
      duration: Math.random() * 15 + 15
    }));
    setParticles(list);
  }, []);

  // Set up sequential slide reveal and stagger with GSAP ScrollTrigger
  useEffect(() => {
    if (!containerRef.current) return;

    // A. Entrance stagger card reveals - cubic-bezier ease
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      // Card slide up + opacity stagger
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          delay: index * 0.12 // 120ms stagger
        }
      );

      // Icon pop in scale from 0 to 1.15 to 1
      const icon = iconRefs.current[index];
      if (icon) {
        gsap.fromTo(
          icon,
          {
            scale: 0,
            opacity: 0
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(2.2)", // Beautiful pop visual bounce
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              toggleActions: "play none none none"
            },
            delay: index * 0.12 + 0.35
          }
        );
      }

      // Bullets reveal: Slide in sequentially one by one
      const bulletsList = bulletsContainerRefs.current[index];
      if (bulletsList) {
        const listItems = bulletsList.querySelectorAll("li");
        gsap.fromTo(
          listItems,
          {
            x: -25,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            stagger: 0.08, // 80ms stagger
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              toggleActions: "play none none none"
            },
            delay: index * 0.12 + 0.5
          }
        );
      }
    });

    // Clean up scroll triggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // 3D Tilt interaction handling per card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const card = cardRefs.current[idx];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within client bounds
    const y = e.clientY - rect.top;  // y coordinate within client bounds

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles based on position relative to card center (Max 6 deg)
    const rotateX = ((centerY - y) / centerY) * 6; 
    const rotateY = ((x - centerX) / centerX) * 6;

    // Dynamic glow element location trace
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 800,
      scale: 1.03,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (idx: number) => {
    const card = cardRefs.current[idx];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.45)" // Spring physical back snap layout
    });
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full py-10 overflow-hidden"
      id="facilities-anim-grid"
    >
      {/* Immersive lentement animated gradient mesh background */}
      <div className="absolute inset-0 bg-[#050505] z-0 overflow-hidden">
        {/* Subtle glowing moving mesh blobs */}
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-radial from-[#E8264A]/5 to-transparent blur-[160px] animate-mesh-slow pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-radial from-[#1E6FD9]/3 to-transparent blur-[200px] animate-mesh-medium pointer-events-none" />
      </div>

      {/* Floating Diagonal Energy Trail Particles */}
      <div className="absolute inset-0 pointer-events-none select-none z-10 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-gradient-radial from-[#E8264A]/15 via-[#1E6FD9]/3 to-transparent blur-3xl pointer-events-none select-none mix-blend-screen"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `facilitiesDiagonalDrift ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>

      {/* Custom noise mesh overlay */}
      <div className="absolute inset-0 bg-stats-noise-overlay opacity-[0.025] blend-overlay pointer-events-none z-10" />

      {/* Cards 5-column premium viewport row */}
      <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 xl:gap-8">
        {FACILITIES_RE_DATA.map((fac, idx) => {
          return (
            <div
              key={idx}
              ref={(el) => { cardRefs.current[idx] = el; }}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="facilities-luxury-card group relative p-6 sm:p-8 flex flex-col justify-between rounded-2xl bg-neutral-900/15 backdrop-blur-xl border border-white/[0.04] transition-all duration-300 select-none cursor-pointer overflow-hidden transform-gpu"
              style={{
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.5)"
              }}
            >
              {/* Radial gradient background that follows cursor position */}
              <div className="facilities-cursor-glow pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Visual Icon Box */}
                <div 
                  ref={(el) => { iconRefs.current[idx] = el; }}
                  className="relative w-14 h-14 rounded-full bg-neutral-950 border border-white/[0.08] group-hover:border-[#1E6FD9]/30 flex items-center justify-center text-2xl text-neutral-400 group-hover:text-[#1E6FD9] mb-8 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Glowing background ripple expansion */}
                  <span className="absolute inset-0 bg-[#E8264A]/0 group-hover:bg-[#E8264A]/5 group-hover:scale-125 rounded-full transition-all duration-500" />
                  
                  {/* Moving ripple element */}
                  <span className="absolute w-full h-full rounded-full border border-[#E8264A]/0 group-hover:border-[#E8264A]/25 group-hover:animate-icon-glow-ring pointer-events-none z-0" />
                  
                  <i className={`${fac.icon} relative z-10 transition-transform duration-500 group-hover:rotate-6 text-xl sm:text-2xl`} />
                </div>

                {/* Card Title */}
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide uppercase mb-4 transition-colors duration-400 group-hover:text-[#E8264A]">
                  {fac.title}
                </h3>

                {/* Staggered features list */}
                <ul 
                  ref={(el) => { bulletsContainerRefs.current[idx] = el; }}
                  className="space-y-3"
                >
                  {fac.items.map((item, i) => (
                    <li 
                      key={i} 
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-400 leading-normal"
                    >
                      <span className="text-[#E8264A] font-black text-sm relative top-[-1px] transition-transform duration-300 group-hover:translate-x-1">
                        ›
                      </span>
                      <span className="group-hover:text-neutral-300 transition-colors duration-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom decorative amber accents */}
              <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] group-hover:w-full transition-all duration-500" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
