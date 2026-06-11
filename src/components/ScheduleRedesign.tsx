import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

interface ClassItem {
  time: string;
  className: string;
  trainer: string;
  spots: number;
}

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const SCHEDULE_DATA: Record<string, ClassItem[]> = {
  "Monday": [
    { time: "6:00 AM", className: "HIIT Blast", trainer: "Coach Anzil", spots: 15 },
    { time: "7:00 AM", className: "Functional Training", trainer: "Coach Ashwin", spots: 12 },
    { time: "6:00 PM", className: "Kickboxing", trainer: "Coach Eduardo", spots: 10 },
    { time: "7:00 PM", className: "Strength & Tone", trainer: "Coach Nadeem", spots: 8 },
    { time: "8:00 PM", className: "Yoga & Recovery", trainer: "Coach Anzil", spots: 20 }
  ],
  "Tuesday": [
    { time: "6:00 AM", className: "Spin Endurance", trainer: "Coach Ashwin", spots: 10 },
    { time: "7:00 AM", className: "Core Shredder", trainer: "Coach Anzil", spots: 14 },
    { time: "6:30 PM", className: "Muay Thai", trainer: "Coach Eduardo", spots: 12 },
    { time: "7:30 PM", className: "Powerlifting Basic", trainer: "Coach Nadeem", spots: 6 },
    { time: "8:30 PM", className: "Deep Stretch", trainer: "Coach Anzil", spots: 15 }
  ],
  "Wednesday": [
    { time: "6:00 AM", className: "HIIT Blast", trainer: "Coach Anzil", spots: 11 },
    { time: "7:00 AM", className: "Functional Training", trainer: "Coach Ashwin", spots: 15 },
    { time: "6:00 PM", className: "Body Combat", trainer: "Coach Ashwin", spots: 18 },
    { time: "7:00 PM", className: "Self Defense", trainer: "Coach Eduardo", spots: 9 },
    { time: "8:00 PM", className: "Yoga Flow", trainer: "Coach Anzil", spots: 22 }
  ],
  "Thursday": [
    { time: "6:30 AM", className: "Cardio Blast", trainer: "Coach Ashwin", spots: 14 },
    { time: "7:30 PM", className: "Kickboxing Adv", trainer: "Coach Eduardo", spots: 8 },
    { time: "8:00 PM", className: "Hypertrophy Session", trainer: "Coach Nadeem", spots: 10 }
  ],
  "Friday": [
    { time: "7:00 AM", className: "Functional Circuit", trainer: "Coach Anzil", spots: 16 },
    { time: "6:00 PM", className: "MetCon Burn", trainer: "Coach Ashwin", spots: 12 },
    { time: "7:00 PM", className: "Active Recovery", trainer: "Coach Eduardo", spots: 25 }
  ],
  "Saturday": [
    { time: "9:00 AM", className: "Weekend Warrior", trainer: "Coach Ashwin", spots: 10 },
    { time: "10:00 AM", className: "Karate", trainer: "Coach Eduardo", spots: 15 },
    { time: "11:30 AM", className: "Strengths Focus", trainer: "Coach Nadeem", spots: 8 }
  ],
  "Sunday": [
    { time: "10:00 AM", className: "Morning Yoga", trainer: "Coach Anzil", spots: 18 },
    { time: "4:00 PM", className: "Engine Conditioning", trainer: "Coach Ashwin", spots: 14 },
    { time: "5:00 PM", className: "Open Sparring", trainer: "Coach Eduardo", spots: 12 }
  ]
};

interface ScheduleRedesignProps {
  openBookingModal: () => void;
}

export default function ScheduleRedesign({ openBookingModal }: ScheduleRedesignProps) {
  const [activeDay, setActiveDay] = useState("Monday");
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const accentLineRef = useRef<HTMLDivElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tableContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Scroll trigger Parallax Depth for container background
    gsap.fromTo(sectionRef.current,
      { backgroundPosition: "50% 0px" },
      {
        backgroundPosition: "50% -80px",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );

    // Header reveal (Fade in, Y: 30px -> 0, letter spacing reduction)
    if (headingRef.current) {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 30, letterSpacing: "0.25em" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.15em",
          duration: 1.0,
          ease: "cubic-bezier(0.22, 1, 0.36, 1)",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Horizontal expansion of the divider width 0% -> 100%
    if (accentLineRef.current) {
      gsap.fromTo(accentLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: accentLineRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Tabs navigation reveal (fade, slide Y: 20px -> 0)
    if (tabsRef.current) {
      gsap.fromTo(tabsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tabsRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // Table container reveal (Opacity 0 -> 1, Y: 40px -> 0)
    if (tableContainerRef.current) {
      gsap.fromTo(tableContainerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tableContainerRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="classes" 
      className="py-28 bg-[#050505] relative overflow-hidden transition-all duration-1000"
      style={{ backgroundImage: "linear-gradient(to bottom, #030303 0%, #0c0c0c 100%)" }}
    >
      {/* Faint subtle grid pattern background */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[size:44px_44px]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.015) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.015) 1px, transparent 1px)`
        }}
      />

      {/* Gentle ambient glow of brand red mesh in the background */}
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[70vw] h-[400px] rounded-full bg-[#E8264A]/3 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header container */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-accent text-xs font-bold text-[#E8264A] tracking-widest uppercase block mb-3 opacity-90">
            GROUP FITNESS & STRENGTH
          </span>
          <h2 
            ref={headingRef}
            className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-widest uppercase"
          >
            JOIN THE ENERGY. BOOK YOUR SPOT.
          </h2>
          
          <div className="flex justify-center mt-4">
            <div 
              ref={accentLineRef}
              className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#E8264A] to-transparent origin-center"
            />
          </div>
          <p className="mt-5 text-neutral-400 font-sans text-sm sm:text-base max-w-lg mx-auto">
            Experience premium curated classes led by REP-certified elite coaches. Designed with luxury class capacities to protect form, density, and pace.
          </p>
        </div>

        {/* Day selection tabs */}
        <div className="max-w-4xl mx-auto mb-12">
          <div 
            ref={tabsRef}
            className="flex flex-nowrap overflow-x-auto scroller-no-bar justify-start md:justify-center gap-1.5 p-1 bg-neutral-900/45 backdrop-blur-xl border border-white/[0.04] rounded-xl"
          >
            {WEEKDAYS.map((day) => {
              const isActive = activeDay === day;
              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`relative px-5 py-3 rounded-lg font-accent text-[11px] uppercase tracking-widest font-black transition-all duration-300 cursor-pointer min-w-[100px] flex-shrink-0 text-center ${
                    isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                  }`}
                  id={`schedule-tab-${day}`}
                >
                  {/* Shared background tab glider using motion layoutId */}
                  {isActive && (
                    <motion.div
                      layoutId="activeScheduleDayTab"
                      className="absolute inset-0 bg-gradient-to-r from-[#E8264A] to-[#1E6FD9] rounded-lg shadow-[0_4px_15px_rgba(232,38,74,0.35)] z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{day.slice(0, 3)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timetable active schedule view */}
        <div ref={tableContainerRef} className="max-w-4xl mx-auto">
          <div className="bg-neutral-900/30 backdrop-blur-md border border-white/[0.04] rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Table Header row */}
            <div className="bg-neutral-900/60 p-5 border-b border-white/[0.04] flex justify-between items-center z-10">
              <span className="font-accent text-xs uppercase tracking-widest text-neutral-400 font-black">
                Class Timings for: <strong className="text-white ml-1">{activeDay}</strong>
              </span>
              <span className="text-[10px] font-accent text-[#1E6FD9] bg-[#1E6FD9]/10 px-3 py-1 border border-[#1E6FD9]/20 font-black tracking-widest uppercase rounded">
                Oud Metha Standard schedule
              </span>
            </div>

            {/* List with row transition animations */}
            <div className="divide-y divide-white/[0.03]">
              <AnimatePresence>
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="divide-y divide-white/[0.03]"
                >
                  {SCHEDULE_DATA[activeDay].map((cls, idx) => (
                    <motion.div
                      key={`${activeDay}-${idx}`}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08, duration: 0.45, ease: "easeOut" }}
                      className="corporate-schedule-row p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/[0.015] transition-all duration-300 text-neutral-300 relative border-l-[3px] border-transparent hover:border-[#E8264A] group"
                    >
                      {/* Left Block: Timings, Class, Instructor */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-y-2 gap-x-12">
                        {/* Time Column */}
                        <div className="font-sans text-sm text-neutral-400 font-semibold min-w-[70px]">
                          {cls.time}
                        </div>
                        
                        {/* Title & Instructor */}
                        <div>
                          <h4 className="font-sans text-base font-bold text-white tracking-normal uppercase transition-colors duration-200 group-hover:text-[#1E6FD9] relative inline-block group/title cursor-pointer">
                            {cls.className}
                            <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-[#E8264A] transition-all duration-300 group-hover/title:w-full" />
                          </h4>
                          <div className="text-xs text-neutral-500 mt-1 font-accent tracking-wide transition-colors duration-300 group-hover:text-neutral-400">
                            Instructor: <strong className="text-neutral-300 group-hover:text-white transition-colors duration-200">{cls.trainer}</strong>
                          </div>
                        </div>
                      </div>

                      {/* Right Block: Status Indicator & Action Booking Button */}
                      <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                        {/* Active spots count and pulse dot indicator */}
                        <div className="flex items-center gap-2 font-accent text-xs">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 opacity-90" />
                          </span>
                          <span className="text-emerald-400 font-black tracking-wider uppercase">{cls.spots} slots left</span>
                        </div>
                        
                        {/* Booking CTA Button */}
                        <button
                          onClick={openBookingModal}
                          className="px-5 py-2.5 border border-white/10 hover:border-[#E8264A] hover:bg-[#E8264A]/10 text-neutral-300 hover:text-white font-accent font-black text-xs tracking-widest uppercase transition-all duration-300 active:scale-95 rounded-lg whitespace-nowrap shadow-sm cursor-pointer"
                        >
                          BOOK SLOT
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Global CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={openBookingModal}
            id="schedule-register-cta"
            className="px-8 py-4 bg-transparent border-2 border-[#E8264A] text-white hover:bg-[#E8264A] font-accent font-black text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(232,38,74,0.1)] hover:shadow-[0_0_25px_rgba(232,38,74,0.4)] hover:translate-y-[-2px] cursor-pointer rounded-xl"
          >
            BOOK A FREE CLASS TODAY
          </button>
        </div>

      </div>
    </section>
  );
}
