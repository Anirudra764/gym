import React, { useState, useEffect, useRef } from "react";

// Import trainer images
import gymImg17 from "../assets/images/unnamed (17).jpg";
import gymImg18 from "../assets/images/unnamed (18).jpg";
import gymImg19 from "../assets/images/unnamed (19).jpg";
import gymImg20 from "../assets/images/unnamed (20).jpg";

interface SkillBarProps {
  key?: number | string;
  label: string;
  targetValue: number;
  triggerReanimate: boolean;
}

function SkillBar({ label, targetValue, triggerReanimate }: SkillBarProps) {
  const [value, setValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Re-animate when visible OR when hovered (via triggerReanimate change)
  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 1000; // 1s loading bar
    const stepTime = Math.max(10, Math.floor(duration / targetValue));
    
    // Reset to start whenever triggered
    setValue(0);

    const timer = setInterval(() => {
      start += 1;
      if (start >= targetValue) {
        setValue(targetValue);
        clearInterval(timer);
      } else {
        setValue(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, targetValue, triggerReanimate]);

  return (
    <div className="mb-3.5" ref={barRef}>
      <div className="flex justify-between items-center text-[11px] uppercase tracking-wider font-accent text-neutral-400 mb-1">
        <span className="font-semibold">{label}</span>
        <span className="font-mono text-[#C9A84C] font-bold">{value}%</span>
      </div>
      <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
        <div 
          className="h-full bg-gradient-to-r from-[#C9A84C] via-[#E2C775] to-amber-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(201,168,76,0.5)]"
          style={{ width: isVisible ? `${targetValue}%` : "0%" }}
        />
      </div>
    </div>
  );
}

interface TrainerItemRedesigned {
  name: string;
  specialty: string;
  specialtyShort: string;
  specialtyIcon: string;
  experience: string;
  certifications: string[];
  initials: string;
  photo?: string;
  skills: { label: string; value: number }[];
}

const TRAINERS_RE_DATA: TrainerItemRedesigned[] = [
  {
    name: "Coach Anzil",
    specialty: "Group Fitness & HIIT",
    specialtyShort: "MARTIAL ARTS",
    specialtyIcon: "fa-solid fa-bolt",
    experience: "6+ YEARS",
    certifications: ["REPs Level 3", "ASFA HIIT Certified", "First Aid Specialist"],
    initials: "AZ",
    photo: gymImg17,
    skills: [
      { label: "Strength", value: 85 },
      { label: "Endurance", value: 92 },
      { label: "Technique", value: 88 }
    ]
  },
  {
    name: "Coach Ashwin",
    specialty: "Strength & Weight Management",
    specialtyShort: "CROSS FIT",
    specialtyIcon: "fa-solid fa-dumbbell",
    experience: "8+ YEARS",
    certifications: ["NCSF Master Coach", "ISSA Weight Mgmt", "Precision Nutrition"],
    initials: "AS",
    photo: gymImg18,
    skills: [
      { label: "Strength", value: 95 },
      { label: "Endurance", value: 72 },
      { label: "Technique", value: 90 }
    ]
  },
  {
    name: "Coach Eduardo",
    specialty: "Personal Training & Conditioning",
    specialtyShort: "COMBAT",
    specialtyIcon: "fa-solid fa-hand-fist",
    experience: "7+ YEARS",
    certifications: ["NASM Performance Enh.", "Muay Thai Kru Certified", "CPR/AED Specialist"],
    initials: "ED",
    photo: gymImg19,
    skills: [
      { label: "Strength", value: 88 },
      { label: "Endurance", value: 90 },
      { label: "Technique", value: 92 }
    ]
  },
  {
    name: "Coach Nadeem",
    specialty: "Strength Coaching & Supervision",
    specialtyShort: "YOGA",
    specialtyIcon: "fa-solid fa-fire",
    experience: "10+ YEARS",
    certifications: ["CSCS Coach", "IFBB Pro Trainer Certification", "Kettlebell Level 2"],
    initials: "ND",
    photo: gymImg20,
    skills: [
      { label: "Strength", value: 92 },
      { label: "Endurance:   ", value: 85 },
      { label: "Technique", value: 94 }
    ]
  }
];

export default function PersonalTrainersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [reanimateTrigger, setReanimateTrigger] = useState<boolean[]>( [false, false, false, false] );
  
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Smooth scroll to card
  const scrollToCard = (idx: number) => {
    setActiveIndex(idx);
    const container = scrollContainerRef.current;
    if (!container) return;

    const cards = container.children;
    if (cards && cards[idx]) {
      const card = cards[idx] as HTMLElement;
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: "smooth"
      });
    }
  };

  // Monitor scroll end to update active dot automatically
  const handleScrollState = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollPos = container.scrollLeft;
    const containerWidth = container.offsetWidth;
    const cardElements = container.children;
    if (cardElements.length === 0) return;

    let closestIdx = 0;
    let minDifference = Infinity;

    for (let i = 0; i < cardElements.length; i++) {
      const card = cardElements[i] as HTMLElement;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const viewportCenter = scrollPos + containerWidth / 2;
      const diff = Math.abs(cardCenter - viewportCenter);
      
      if (diff < minDifference) {
        minDifference = diff;
        closestIdx = i;
      }
    }

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  // Drag to scroll logic for desktop / touch gesture support
  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    isDragging.current = true;
    startX.current = e.pageX - container.offsetLeft;
    scrollLeft.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Scroll multiplier
    container.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  return (
    <section 
      id="trainers" 
      className="py-24 relative overflow-hidden trainers-diagonal-pat"
    >
      {/* Background elegant flare */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* SECTION HEADER REDESIGN */}
        <div className="text-center max-w-4xl mx-auto mb-16 px-4">
          <span className="font-accent text-xs font-bold text-[#C9A84C] tracking-[0.2em] uppercase block mb-3">
            MEET YOUR COACHES
          </span>
          
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide flex flex-wrap justify-center gap-x-4">
            <span className="relative pb-2 inline-block overflow-hidden">
              <span className="relative z-10">EXPERT</span>
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange-500 to-[#C9A84C] animate-wipe-underline drop-shadow-[0_0_8px_#F97316]" />
            </span>
            <span className="relative pb-2 inline-block overflow-hidden">
              <span className="relative z-10">TRAINERS.</span>
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange-500 to-[#C9A84C] animate-wipe-underline [animation-delay:200ms] drop-shadow-[0_0_8px_#F97316]" />
            </span>
            <span className="relative pb-2 inline-block overflow-hidden">
              <span className="relative z-10">REAL</span>
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange-500 to-[#C9A84C] animate-wipe-underline [animation-delay:400ms] drop-shadow-[0_0_8px_#F97316]" />
            </span>
            <span className="relative pb-2 inline-block overflow-hidden">
              <span className="relative z-10">RESULTS.</span>
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange-500 to-[#C9A84C] animate-wipe-underline [animation-delay:600ms] drop-shadow-[0_0_8px_#F97316]" />
            </span>
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mt-8 text-neutral-400 text-xs sm:text-sm font-accent border-t border-white/5 pt-6 select-none">
            <span className="flex items-center gap-1.5"><span className="text-[#C9A84C] font-bold">✓</span> All Trainers Certified</span>
            <span className="text-neutral-800 hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5"><span className="text-[#C9A84C] font-bold">✓</span> 10+ Years Avg Experience</span>
            <span className="text-neutral-800 hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5"><span className="text-[#C9A84C] font-bold">✓</span> 300+ Clients Transformed</span>
          </div>
        </div>

        {/* Carousel indicator bar at top-left / center on mobile */}
        <div className="flex justify-between items-center mb-6 max-w-6xl mx-auto px-4 md:px-0 select-none">
          <div className="flex items-center gap-2">
            {TRAINERS_RE_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToCard(idx)}
                className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                  activeIndex === idx ? "w-6 bg-[#C9A84C]" : "w-2 bg-neutral-700 hover:bg-neutral-500"
                }`}
                aria-label={`Go to trainer ${idx + 1}`}
              />
            ))}
          </div>
          <span className="text-[10px] uppercase tracking-widest font-accent text-neutral-500 hidden sm:inline">
            SWIPE OR CLICK DOTS TO EXPLORE
          </span>
        </div>

        {/* Swipeable container */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-6 px-4 md:px-0 max-w-6xl mx-auto cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TRAINERS_RE_DATA.map((tr, index) => {
            const isHovered = hoveredCard === index;

            // Trigger skill bar animation restart on entry or hover
            const handleCardEnter = () => {
              setHoveredCard(index);
              // Toggle trigger
              setReanimateTrigger(prev => {
                const next = [...prev];
                next[index] = !next[index];
                return next;
              });
            };

            return (
              <div
                key={index}
                id={`trainer-card-${index}`}
                onMouseEnter={handleCardEnter}
                onMouseLeave={() => setHoveredCard(null)}
                className="trainer-card-custom shrink-0 snap-center group select-none"
              >
                {/* Embedded inner layout that creates 2px border inside */}
                <div className="trainer-card-inner p-6 flex flex-col justify-between flex-grow h-full">
                  <div>
                    {/* Visual Avatar Structure */}
                    <div className="flex justify-center items-center relative overflow-visible h-48 mb-6 mt-2">
                      
                      {/* Rotating Dashed outer ring */}
                      <div className="dashed-ring-rotating" />

                      {/* Flip Core Circle */}
                      <div className="trainer-circle-wrapper">
                        <div className="trainer-circle-flipper">
                          
                          {/* FRONT CIRCLE */}
                          <div className="trainer-circle-front overflow-hidden flex items-center justify-center">
                            {tr.photo ? (
                              <img 
                                src={tr.photo} 
                                alt={tr.name} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 pointer-events-none select-none" 
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-b from-neutral-900 to-black flex items-center justify-center">
                                <span className="font-bebas text-4xl text-[#C9A84C] tracking-[0.2em]">{tr.initials}</span>
                              </div>
                            )}

                            {/* Specialty Text Large overlay on front */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pt-8 pb-3 px-2 flex items-end justify-center select-none text-center">
                              <span className="font-bebas text-base text-white/90 tracking-widest uppercase text-shadow-sm leading-none">
                                {tr.specialtyShort}
                              </span>
                            </div>
                          </div>

                          {/* BACK CIRCLE */}
                          <div className="trainer-circle-back flex flex-col items-center justify-center text-center p-3">
                            <i className={`${tr.specialtyIcon} text-white text-3xl mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]`} />
                            <span className="font-bebas text-sm text-neutral-900 font-extrabold uppercase tracking-widest mb-1">
                              {tr.specialtyShort}
                            </span>
                            <div className="w-8 h-[2px] bg-neutral-900 my-1 opacity-80" />
                            <span className="font-accent text-[9px] text-neutral-900 font-extrabold tracking-widest uppercase">
                              BOOK SESSION
                            </span>
                          </div>

                        </div>
                      </div>

                      {/* Years Experience Badges */}
                      <span className="absolute bottom-2 right-6 bg-black text-[#C9A84C] border border-[#C9A84C]/40 font-accent text-[9.5px] font-bold py-1 px-3 rounded-full uppercase tracking-wider shadow-md select-none z-10">
                        {tr.experience}
                      </span>
                    </div>

                    {/* MIDDLE SECTION - Trainer Info */}
                    <div className="text-center mt-2 border-b border-white/5 pb-4 mb-4 select-none">
                      <h3 className="font-bebas text-[28px] text-white tracking-wide uppercase leading-tight">
                        {tr.name}
                      </h3>
                      <p className="font-accent text-[13px] text-[#C9A84C] font-bold uppercase tracking-[0.12em] mt-1">
                        {tr.specialty}
                      </p>
                    </div>

                    {/* Animated Skill bars */}
                    <div className="px-1 select-none">
                      {tr.skills.map((sk, sIdx) => (
                        <SkillBar 
                          key={sIdx} 
                          label={sk.label} 
                          targetValue={sk.value} 
                          triggerReanimate={reanimateTrigger[index]} 
                        />
                      ))}
                    </div>

                    {/* Certification Tags list */}
                    <div className="flex flex-wrap gap-1.5 justify-center mt-5 mb-2 select-none">
                      {tr.certifications.slice(0, 2).map((cert, cIdx) => (
                        <span 
                          key={cIdx} 
                          className="bg-[#1A1A1A] border border-[#C9A84C]/30 hover:border-[#C9A84C] px-2.5 py-1 text-[11px] uppercase font-accent text-white rounded-full transition-all duration-300 hover:shadow-[0_0_10px_rgba(201,168,76,0.35)] cursor-default font-semibold"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* BOTTOM SECTION - Hidden panel slide reveal on card hover */}
                  <div className="trainer-bottom-panel select-none">
                    <div className="text-[11px] text-[#C9A84C] font-accent font-bold mb-2 flex items-center gap-1.5 justify-center">
                      <span>🗓</span> Book a session with {tr.name.split(" ")[1]}
                    </div>
                    <a 
                      href="https://wa.me/+971585240247" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-accent font-black text-xs tracking-widest rounded-lg transition-all duration-200 cursor-pointer uppercase shadow-lg shadow-emerald-950/40"
                    >
                      <i className="fa-brands fa-whatsapp text-lg" /> WHATSAPP BOOK ➔
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
