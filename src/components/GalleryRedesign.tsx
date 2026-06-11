import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Import Real Gym Images
import gymImg1 from "../assets/images/unnamed (1).jpg";
import gymImg2 from "../assets/images/unnamed (2).jpg";
import gymImg3 from "../assets/images/unnamed (3).jpg";
import gymImg4 from "../assets/images/unnamed (4).jpg";
import gymImg5 from "../assets/images/unnamed (5).jpg";
import gymImg6 from "../assets/images/unnamed (6).jpg";
import gymImg7 from "../assets/images/unnamed (7).jpg";
import gymImg8 from "../assets/images/unnamed (8).jpg";
import gymImg9 from "../assets/images/unnamed (9).jpg";
import gymImg10 from "../assets/images/unnamed (10).jpg";
import gymImg11 from "../assets/images/unnamed (11).jpg";
import gymImg12 from "../assets/images/unnamed (12).jpg";

interface GalleryItem {
  category: string;
  title: string;
  heightClass: string;
  image: string;
  description: string;
}

const GALLERY_DATA: GalleryItem[] = [
  { category: "equipment", title: "Premium Strength Floor", heightClass: "h-72 sm:h-80", image: gymImg1, description: "Uncompromising heavy lifting infrastructure featuring premium custom selectorized lines, high-grade barbells, and structural plates." },
  { category: "classes", title: "HIIT Performance Group", heightClass: "h-80 sm:h-96", image: gymImg2, description: "High-intensity metabolic conditioning designed to challenge your peak cardiorespiratory threshold in a team dynamic." },
  { category: "community", title: "The Fitness Tribe", heightClass: "h-72", image: gymImg3, description: "A focused collective of goal-driven athletes, elite lifters, and supportive health enthusiasts of Oud Metha." },
  { category: "transformations", title: "12-Week Overhaul Success", heightClass: "h-96", image: gymImg4, description: "Stunning real outcomes powered by customized nutrition regimes, progressive loading, and 1-on-1 coaching blocks." },
  { category: "equipment", title: "Olympic Lifting Racks", heightClass: "h-80 sm:h-96", image: gymImg5, description: "Elite-grade lifting platforms equipped with absolute balance rubber weights, hard-wood inserts, and professional collars." },
  { category: "classes", title: "Striking & Muay Thai Combat", heightClass: "h-72 sm:h-80", image: gymImg6, description: "Authentic ring conditioning and pad training designed to sharpen offensive striking mechanics and core power output." },
  { category: "community", title: "Coaching Collaboration", heightClass: "h-96", image: gymImg7, description: "Deep anatomical consultations, postural diagnostics, and body-composition reviews to build your personal roadmap." },
  { category: "transformations", title: "Lean Muscle Hypertrophy", heightClass: "h-72 sm:h-80", image: gymImg8, description: "Substantial physique re-composition showcasing significant skeletal muscle density gain and targeted fat loss." },
  { category: "equipment", title: "Premium Cardiovascular Hub", heightClass: "h-72", image: gymImg9, description: "State-of-the-art curve treadmills, clean spin trainers, and indoor rowers connected dynamically with tracking readouts." },
  { category: "classes", title: "Yoga & Flexibility Flow", heightClass: "h-80 sm:h-96", image: gymImg10, description: "Deep athletic restoration and decompression designed to lengthen connective tissue, restore mobility, and lower stress." },
  { category: "community", title: "Oud Metha Team Spirit", heightClass: "h-72 sm:h-80", image: gymImg11, description: "Our positive, high-intensity energy environment is fueled by healthy competitive drive and modern, structured workouts." },
  { category: "transformations", title: "Elite Strength Evolution", heightClass: "h-80 sm:h-96", image: gymImg12, description: "Realized milestones in deadlifts, clinical squats, and clean power presses tracked systematically via our member ledger." }
];

interface GalleryRedesignProps {
  openBookingModal: () => void;
}

export default function GalleryRedesign({ openBookingModal }: GalleryRedesignProps) {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleLettersRef = useRef<HTMLHeadingElement | null>(null);
  const textDescRef = useRef<HTMLParagraphElement | null>(null);
  const dividerLabelRef = useRef<HTMLDivElement | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement | null>(null);
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  // Filtered dataset
  const filteredData = GALLERY_DATA.filter(
    (item) => activeTab === "All" || item.category === activeTab
  );

  // 1. Initial Reveals and ScrollTrigger configuration
  useEffect(() => {
    if (!sectionRef.current) return;

    // Header animate (upward, fade, letter-spacing reduction, blur)
    if (titleLettersRef.current) {
      const text = titleLettersRef.current.innerText;
      titleLettersRef.current.innerHTML = text
        .split("")
        .map((char) => `<span class="inline-block title-char-letter">${char === " " ? "&nbsp;" : char}</span>`)
        .join("");

      const chars = titleLettersRef.current.querySelectorAll(".title-char-letter");
      gsap.fromTo(
        chars,
        { opacity: 0, y: 40, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.0,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleLettersRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    if (textDescRef.current) {
      gsap.fromTo(
        textDescRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textDescRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    if (dividerLabelRef.current) {
      gsap.fromTo(
        dividerLabelRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: dividerLabelRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Tabs loading sequence (Opacity 0 -> 1, Y: 30px -> 0, Stagger 100ms)
    if (tabsContainerRef.current) {
      const tabs = tabsContainerRef.current.querySelectorAll(".category-tab-btn");
      gsap.fromTo(
        tabs,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tabsContainerRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Floating large light sweeps
    const startLightSweeper = () => {
      const tracker = sectionRef.current?.querySelector(".light-sweep-tracker");
      if (!tracker) return;
      gsap.fromTo(tracker,
        { left: "-100%", top: "0%", opacity: 0 },
        {
          left: "200%",
          top: "100%",
          opacity: 0.12,
          duration: 4.5,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 8
        }
      );
    };
    startLightSweeper();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // 2. Animate item lists during Category Switching using FLIP-like fade logic
  useEffect(() => {
    if (!gridContainerRef.current) return;
    const cards = gridContainerRef.current.querySelectorAll(".gallery-animated-card");
    
    // Animate new elements in
    gsap.fromTo(
      cards,
      { opacity: 0, scale: 0.94, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "cubic-bezier(0.25, 1, 0.5, 1)",
        clearProps: "transform"
      }
    );
  }, [activeTab]);

  // 3. Keep-alive Featured Card Attention Highlight triggers every 8 seconds
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      if (!gridContainerRef.current) return;
      const cards = gridContainerRef.current.querySelectorAll(".gallery-animated-card");
      if (cards.length === 0) return;

      const randomIndex = Math.floor(Math.random() * cards.length);
      const randomCard = cards[randomIndex] as HTMLElement;

      gsap.timeline()
        .to(randomCard, {
          scale: 1.018,
          borderColor: "#E8264A",
          boxShadow: "0 0 20px rgba(232,38,74,0.25)",
          duration: 0.4,
          yoyo: true,
          repeat: 1,
          ease: "power1.inOut"
        });
    }, 8000);

    return () => clearInterval(pulseInterval);
  }, [activeTab]);

  // Spotlight mouse effect on hover
  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>, card: HTMLDivElement) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--g-x", `${x}px`);
    card.style.setProperty("--g-y", `${y}px`);
  };

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className="py-28 bg-[#050505] relative overflow-hidden"
    >
      {/* Background slow mesh and subtle grid patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,rgba(232,38,74,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(232,38,74,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      <div className="absolute top-1/2 left-1/4 w-[80vw] h-[600px] rounded-full bg-gradient-radial from-[#E8264A]/2 via-transparent to-transparent blur-[140px] pointer-events-none" />

      {/* Floating Red/Blue Light diagonal sweep tracker */}
      <div className="light-sweep-tracker absolute w-96 h-96 rounded-full bg-[#E8264A]/10 blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Cinematic Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-accent text-xs font-bold text-[#E8264A] tracking-widest uppercase block mb-3 animate-pulse">
            THE INTENSITY DISTRICT
          </span>
          <h2 
            ref={titleLettersRef}
            className="font-bebas text-5xl sm:text-7xl text-white tracking-widest uppercase leading-none select-none inline-block"
          >
            INSIDE 247 GYM
          </h2>
          
          <div className="flex justify-center mt-5">
            <div 
              ref={dividerLabelRef}
              className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#E8264A] to-transparent origin-center"
            />
          </div>
          <p 
            ref={textDescRef}
            className="mt-5 text-neutral-400 font-sans text-sm sm:text-base max-w-md mx-auto"
          >
            Explore our state-of-the-art modular performance spaces, high-density plate loaded compounds, and vibrant community districts.
          </p>
        </div>

        {/* Category Tabs Row with gliding active accent slider */}
        <div ref={tabsContainerRef} className="max-w-2xl mx-auto mb-14 px-2">
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-neutral-900/40 backdrop-blur-xl border border-white/[0.04] rounded-2xl relative">
            {["All", "equipment", "classes", "community", "transformations"].map((cat) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`category-tab-btn relative px-5 py-2.5 rounded-xl font-accent text-[10px] uppercase font-black tracking-widest transition-all duration-300 cursor-pointer min-w-[90px] text-center ${
                    isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                  }`}
                  id={`gallery-tab-${cat}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeGalleryTabGlider"
                      className="absolute inset-0 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] rounded-xl shadow-[0_4px_15px_rgba(232,38,74,0.3)] z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CSS Masonry / Responsive Grid with parallax offset attributes */}
        <div 
          ref={gridContainerRef}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 pt-2 space-y-6 max-w-6xl mx-auto"
        >
          {filteredData.map((item, idx) => {
            // Apply slight vertical shift based on index (simulating parallax column depth nicely)
            const yOffsetClass = idx % 3 === 1 ? "lg:translate-y-4" : idx % 3 === 2 ? "lg:-translate-y-4" : "";

            return (
              <div
                key={`${item.title}-${idx}`}
                onClick={() => setSelectedItem(item)}
                onMouseMove={(e) => handleSpotlightMove(e, e.currentTarget as HTMLDivElement)}
                className={`gallery-animated-card group relative break-inside-avoid w-full rounded-2xl overflow-hidden bg-neutral-900/30 backdrop-blur-md border border-white/[0.03] shadow-lg cursor-pointer transition-all duration-500 hover:translate-y-[-10px] hover:border-[#E8264A]/30 ${yOffsetClass}`}
              >
                {/* Spotlight background gradient element */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                  style={{
                    background: `radial-gradient(180px circle at var(--g-x, 0px) var(--g-y, 0px), rgba(30,111,217,0.12) 0%, transparent 80%)`
                  }}
                />

                {/* Main Image content zone */}
                <div className={`w-full ${item.heightClass} relative flex justify-center items-center overflow-hidden bg-neutral-950 p-6`}>
                  
                  {/* Luxury dark mask shutter overlay that slides up on initial display */}
                  <div className="absolute inset-0 bg-[#050505] z-20 pointer-events-none animate-shutter-up" />

                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 select-none group-hover:scale-110 group-hover:blur-[0.5px] brightness-[0.75] group-hover:brightness-[0.85]" 
                    />
                  )}

                  {/* Elegant dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none z-1" />

                  {/* Floating Category Indicator badge */}
                  <span className="absolute top-4 right-4 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/[0.08] text-white/90 group-hover:text-white group-hover:border-[#E8264A]/50 font-accent text-[8px] font-black py-1 px-3.5 rounded-full uppercase tracking-widest z-10 shadow-sm transition-colors duration-300">
                    {item.category}
                  </span>

                  {/* Interactive card content */}
                  <div className="text-center z-10 flex flex-col items-center">
                    {/* Hover scalable/rotates center design icon */}
                    <div className="w-12 h-12 rounded-full bg-neutral-950/85 border border-white/[0.08] group-hover:border-[#E8264A]/40 flex items-center justify-center text-[#E8264A] text-sm mb-4 transition-all duration-300 shadow-xl group-hover:scale-115 group-hover:rotate-[6deg] group-hover:bg-[#E8264A]/10">
                      {item.category === "equipment" ? (
                        <i className="fa-solid fa-dumbbell" />
                      ) : item.category === "classes" ? (
                        <i className="fa-solid fa-people-group" />
                      ) : item.category === "community" ? (
                        <i className="fa-solid fa-handshake" />
                      ) : (
                        <i className="fa-solid fa-bolt" />
                      )}
                    </div>
                    
                    <h4 className="font-bebas text-xl sm:text-2xl text-white tracking-widest uppercase px-4 leading-tight drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[9px] font-accent text-neutral-400 uppercase tracking-[0.25em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      TAP FOR GALLERY SHOWCASE
                    </p>
                  </div>

                  {/* Sleek cover reveal block on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/98 via-neutral-950/90 to-transparent py-8 px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-start text-left z-20">
                    <span className="font-accent text-[8px] text-[#E8264A] font-black tracking-widest uppercase mb-1">{item.category} District</span>
                    <h4 className="font-bebas text-2xl text-white tracking-wide leading-tight mb-2 uppercase">{item.title}</h4>
                    <p className="text-neutral-300 text-xs font-sans leading-relaxed mb-4 line-clamp-3">
                      {item.description}
                    </p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        openBookingModal();
                      }}
                      className="font-accent text-[9px] bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] text-white px-5 py-2.5 rounded-lg font-black uppercase tracking-widest transition-all duration-200 shadow-md hover:brightness-110 cursor-pointer"
                    >
                      REGISTER ZONE ACCESS
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Cinematic Fullscreen Expansion Dialog Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 min-h-screen w-full z-[1000] p-4 flex items-center justify-center bg-black/95 backdrop-blur-2xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-3xl bg-[#0a0a0a] border border-white/[0.04] rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(232,38,74,0.15)] origin-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button element */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-white hover:text-[#E8264A] transition-colors z-50 cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-sm" />
              </button>

              <div className="grid md:grid-cols-12">
                
                {/* Photo half screen */}
                <div className="md:col-span-7 h-64 md:h-[420px] relative bg-black">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.title} 
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-transparent to-transparent z-10" />
                </div>

                {/* Metadata content panel */}
                <div className="md:col-span-5 p-8 flex flex-col justify-between items-start bg-neutral-950">
                  <div className="w-full">
                    {/* Tag label */}
                    <span className="inline-block bg-[#E8264A]/10 text-[#E8264A] border border-[#E8264A]/25 font-accent text-[9px] font-black py-1 px-3 rounded-full uppercase tracking-widest mb-6">
                      {selectedItem.category} Zone
                    </span>

                    {/* Sequential Header Title with 100ms offset */}
                    <motion.h3 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-tight uppercase mb-4"
                    >
                      {selectedItem.title}
                    </motion.h3>

                    {/* Decriptive Paragraph */}
                    <motion.p 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      className="text-neutral-400 font-sans text-sm leading-relaxed mb-6"
                    >
                      {selectedItem.description}
                    </motion.p>
                  </div>

                  {/* Booking Link CTA */}
                  <motion.button 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    onClick={() => {
                      setSelectedItem(null);
                      openBookingModal();
                    }}
                    className="w-full md:w-auto px-7 py-3.5 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] hover:brightness-110 text-white font-accent font-black tracking-widest text-xs transition-all uppercase rounded-xl shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    BOOK AN HOUR PASSPORT ➔
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
