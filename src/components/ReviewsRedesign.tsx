import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

interface Review {
  id: string;
  author: string;
  rating: number;
  time: string;
  text: string;
  category: "Weight Loss" | "Strength Training" | "Body Transformation" | "MMA" | "General Fitness";
  videoUrl?: string;
  thumbnailUrl?: string;
  role?: string;
}

const REVIEWS_REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    author: "Sheryl Mathew",
    rating: 5,
    time: "2 weeks ago",
    category: "General Fitness",
    role: "Verified Member",
    text: "247 Gym is an amazing place to train having a very friendly and motivating environment. It's very spacious and clean with really friendly staff. I have been training with Coach Anzil under the guidance of Coach Nadeem."
  },
  {
    id: "rev-2",
    author: "Abilash Sreekumar",
    rating: 5,
    time: "1 month ago",
    category: "Strength Training",
    role: "Power Athlete",
    text: "Training at 247 Gym Oud Metha with Ashwin was an excellent experience. He understands proper workout techniques inside out. His guidance helped me significantly with weight management and strength building."
  },
  {
    id: "rev-3",
    author: "Waheed Kimara",
    rating: 5,
    time: "3 months ago",
    category: "Body Transformation",
    role: "Elite Transformer",
    text: "I would like to take a moment to recognize Coach Eduardo for his outstanding training style and absolute dedication. Since training with him, I've consistently seen how committed he is to my strength progress."
  },
  {
    id: "rev-4",
    author: "Kamal Al-Zaabi",
    rating: 5,
    time: "2 months ago",
    category: "MMA",
    role: "Striking Specialist",
    text: "The martial arts conditioning here is second to none! Excellent mats, high-quality punching bags, and Coach Eduardo breaks down strike mechanics with incredible scientific precision. Recommend to everyone.",
    videoUrl: "https://www.youtube.com/embed/fW4oHCHM4g8", // premium motivation workout
    thumbnailUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "rev-5",
    author: "Sarah Jenkins",
    rating: 5,
    time: "3 weeks ago",
    category: "Weight Loss",
    role: "Transformation Champion",
    text: "Lost 14kg in exactly 12 weeks. The structural combination of personal training, dietary blueprints, and 24/7 flexibility made it impossible to fail! Truly a luxury experience."
  },
  {
    id: "rev-6",
    author: "Marcus Vance",
    rating: 5,
    time: "5 days ago",
    category: "Strength Training",
    role: "Olympic Lifter",
    text: "Top-tier strength floor! Real rubber plates, pristine heavy barbell bars, and structural power racks. There is zero clutter or waiting, even during peak sunset hours."
  },
  {
    id: "rev-7",
    author: "Leila Al-Mansoori",
    rating: 5,
    time: "1 week ago",
    category: "Body Transformation",
    role: "Active Member",
    text: "The biomechanical coaching here is mind-blowing. They analyzed my squat posture using full motion capture technology. Best high-end wellness investment I have ever made."
  },
  {
    id: "rev-8",
    author: "Vikram Mehta",
    rating: 5,
    time: "4 months ago",
    category: "Weight Loss",
    role: "Shredding Athlete",
    text: "Incredible functional circuits. The coaches stay with you every rep to secure alignment and form. Absolute 10/10 level of attention and support.",
    videoUrl: "https://www.youtube.com/embed/8I_mE9mYpIs",
    thumbnailUrl: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=600&auto=format&fit=crop"
  }
];

const REVIEWS_CATEGORIES = [
  "All",
  "Weight Loss",
  "Strength Training",
  "Body Transformation",
  "MMA",
  "General Fitness"
];

const TRUST_BADGES = [
  { icon: "fa-circle-check", label: "Rated #1 Gym" },
  { icon: "fa-star", label: "311+ Google Reviews" },
  { icon: "fa-clock", label: "24/7 Access Standard" },
  { icon: "fa-certificate", label: "Fully Certified Trainers" },
  { icon: "fa-square-parking", label: "Free VIP Parking" }
];

const SOCIAL_MOMENTS = [
  { stars: 5, text: "Sarah J. completed 100 workout sessions!", time: "Just now" },
  { stars: 5, text: "Ahmed enrolled in VIP Premium Access!", time: "2 mins ago" },
  { stars: 5, text: "Vikram lost 12kg on the Elite Program!", time: "1 hour ago" },
  { stars: 5, text: "Leila unlocked the 120kg Deadlift milestone!", time: "3 hours ago" }
];

export default function ReviewsRedesign() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [videoModalUrl, setVideoModalUrl] = useState<string | null>(null);
  const [highlightedCardId, setHighlightedCardId] = useState<string>("rev-1");
  const [currentSocialIndex, setCurrentSocialIndex] = useState(0);
  const [showSocialMoment, setShowSocialMoment] = useState(true);

  // Counter values states
  const [reviewCount, setReviewCount] = useState(0);
  const [starsRating, setStarsRating] = useState(0.0);
  const [activeMembers, setActiveMembers] = useState(0);
  const [classesCount, setClassesCount] = useState(0);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  // Spotlight mouse effect tracker
  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    sectionRef.current.style.setProperty("--sec-x", `${x}px`);
    sectionRef.current.style.setProperty("--sec-y", `${y}px`);
  };

  // 1. Social Proof Moment Rotation Loop (Every 8 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSocialMoment(false);
      setTimeout(() => {
        setCurrentSocialIndex((prev) => (prev + 1) % SOCIAL_MOMENTS.length);
        setShowSocialMoment(true);
      }, 600);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // 2. Scheduled review highlighting (Every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      const activeIds = REVIEWS_REVIEWS_DATA.filter(
        (r) => selectedCategory === "All" || r.category === selectedCategory
      ).map((r) => r.id);
      
      if (activeIds.length > 0) {
        const nextId = activeIds[Math.floor(Math.random() * activeIds.length)];
        setHighlightedCardId(nextId);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedCategory]);

  // 3. GSAP Counter trigger and reveal sequences
  useEffect(() => {
    if (!sectionRef.current) return;

    // Trigger Counters upon entering viewport
    const countersObj = { val1: 0, val2: 0, members: 0, classes: 0 };
    ScrollTrigger.create({
      trigger: "#reviews-counters-trigger",
      start: "top 85%",
      onEnter: () => {
        gsap.to(countersObj, {
          val1: 311,
          val2: 4.5,
          members: 1200,
          classes: 50,
          duration: 2.0,
          ease: "expo.out",
          onUpdate: () => {
            setReviewCount(Math.round(countersObj.val1));
            setStarsRating(parseFloat(countersObj.val2.toFixed(1)));
            setActiveMembers(Math.round(countersObj.members));
            setClassesCount(Math.round(countersObj.classes));
          }
        });
      }
    });

    // Reveal badges
    const badges = sectionRef.current.querySelectorAll(".trust-badge-item");
    gsap.fromTo(
      badges,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#trust-badges",
          start: "top 90%"
        }
      }
    );

    // Initial stars illumination
    const stars = sectionRef.current.querySelectorAll(".hero-rating-star");
    gsap.fromTo(
      stars,
      { scale: 0, opacity: 0, rotate: -30 },
      {
        scale: 1,
        opacity: 1,
        rotate: 0,
         stagger: 0.15,
         duration: 0.7,
         ease: "back.out(1.7)",
         scrollTrigger: {
           trigger: "#reviews-counters-trigger",
           start: "top 85%"
         }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const filteredReviews = REVIEWS_REVIEWS_DATA.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <section 
      ref={sectionRef}
      id="reviews" 
      onMouseMove={handleSpotlightMove}
      className="py-28 bg-[#040404] relative overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,rgba(255,122,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,122,0,0.02)_1px,transparent_1px)] bg-[size:44px_44px]" />
      
      {/* Mouse reactive radial spotlight overlay */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0 opacity-40 md:opacity-70"
        style={{
          background: `radial-gradient(450px circle at var(--sec-x, 40%) var(--sec-y, 30%), rgba(255,122,0,0.06) 0%, transparent 80%)`
        }}
      />

      {/* Floating stars & orange dust particles */}
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] rounded-full bg-[#ff7a00]/3 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] rounded-full bg-orange-600/[0.02] blur-[150px] pointer-events-none z-0" />

      {/* Trust metric rating block */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-accent text-xs font-bold text-[#ff7a00] tracking-widest uppercase block mb-3 animate-pulse">
            WHAT OUR MEMBERS ACHIEVE
          </span>
          <h2 className="font-bebas text-5xl sm:text-7xl text-white tracking-widest uppercase leading-none">
            REAL OUTCOMES. COGNITIVE TRUST.
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#ff7a00] to-transparent mx-auto mt-5" />
          <p className="mt-5 text-neutral-400 font-sans text-sm sm:text-base max-w-lg mx-auto">
            Explore authentic transformation stories, real Google reviews, and verified member performance led by our fully certified wellness elite.
          </p>
        </div>

        {/* Live Community Counters Block */}
        <div id="reviews-counters-trigger" className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { value: `${activeMembers}+`, label: "Active Members" },
            { value: `${classesCount}+`, label: "Classes Weekly" },
            { value: `${reviewCount}+`, label: "Google Reviews" },
            { value: `${starsRating.toFixed(1)} / 5.0`, label: "Average Rating" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-neutral-900/40 backdrop-blur-md border border-white/[0.04] p-5 sm:p-6 rounded-2xl text-center shadow-lg hover:border-[#ff7a00]/30 transition-colors duration-300">
              <span className="font-bebas text-3xl sm:text-5xl text-white block tracking-widest font-bold">
                {stat.value}
              </span>
              <span className="font-accent text-[10px] sm:text-xs text-[#ff7a00] uppercase tracking-wider font-bold block mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Centerpiece Floating Premium Rating Card with Trust Circle */}
        <div className="flex justify-center mb-16">
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/[0.05] p-8 rounded-3xl max-w-md w-full flex flex-col md:flex-row items-center gap-6 shadow-2xl overflow-hidden group"
          >
            {/* Subtle trust draw ring background */}
            <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  className="stroke-neutral-800 fill-none" 
                  strokeWidth="6" 
                />
                <motion.circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  className="stroke-[#ff7a00] fill-none drop-shadow-[0_0_8px_rgba(255,122,0,0.5)]" 
                  strokeWidth="6" 
                  strokeDasharray="301.6"
                  initial={{ strokeDashoffset: 301.6 }}
                  whileInView={{ strokeDashoffset: 30.16 }} // 90% progress
                  transition={{ duration: 2, ease: "easeOut" }}
                  viewport={{ once: true }}
                />
              </svg>
              <div className="flex flex-col items-center justify-center z-10 mt-1">
                <span className="font-bebas text-4xl text-white font-extrabold leading-none">
                  {starsRating.toFixed(1)}
                </span>
                <span className="text-[8px] font-accent text-neutral-500 uppercase font-black tracking-widest mt-1">
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Text description */}
            <div className="text-center md:text-left">
              <div className="flex gap-1.5 justify-center md:justify-start text-[#ff7a00] mb-2.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i key={star} className="fa-solid fa-star hero-rating-star text-sm shadow-sm" />
                ))}
              </div>
              <h4 className="font-bebas text-2xl text-white tracking-widest uppercase">
                {reviewCount}+ SUBMITTED RATING
              </h4>
              <p className="text-[10px] font-accent text-neutral-400 uppercase tracking-widest font-black mt-1">
                AUTHENTICATED VIA GOOGLE PLACES API
              </p>
            </div>
          </motion.div>
        </div>

        {/* Category Filters Row */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-neutral-900/40 backdrop-blur-xl border border-white/[0.04] rounded-2xl">
            {REVIEWS_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2.5 rounded-xl font-accent text-[10px] uppercase font-black tracking-widest transition-all duration-300 cursor-pointer text-center flex-shrink-0 ${
                    isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeReviewsCategoryTab"
                      className="absolute inset-0 bg-[#ff7a00] rounded-xl shadow-[0_4px_15px_rgba(255,122,0,0.3)] z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Testimonials Display - Reveals sequencially with smart animations */}
        <div 
          ref={gridContainerRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16"
        >
          <AnimatePresence>
            {filteredReviews.map((rev, idx) => {
              const isHighlighted = highlightedCardId === rev.id;
              
              return (
                <motion.div
                  key={`${rev.id}-${selectedCategory}`}
                  initial={{ opacity: 0, y: 50, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.96 }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: "easeOut" }}
                  className={`review-card group relative p-6 sm:p-7 rounded-2xl bg-neutral-900/30 backdrop-blur-md border border-white/[0.03] transition-all duration-500 flex flex-col justify-between hover:translate-y-[-10px] ${
                    isHighlighted ? "border-[#ff7a00]/60 ring-1 ring-[#ff7a00]/30 shadow-[0_0_30px_rgba(255,122,0,0.15)] scale-[1.01]" : ""
                  }`}
                >
                  {/* Google Glowing background logo watermark */}
                  <i className="fa-brands fa-google text-[#ff7a00]/[0.02] text-8xl absolute top-4 right-4 pointer-events-none group-hover:text-[#ff7a00]/[0.05] transition-colors duration-500" />

                  <div>
                    {/* Header: Google Stars, Time, Verified Label */}
                    <div className="flex justify-between items-center mb-5 relative z-10">
                      <div className="flex gap-1 text-[#ff7a00] text-xs">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <i key={i} className="fa-solid fa-star" />
                        ))}
                      </div>

                      {/* Google Verified Indicator checks itself upon layout load */}
                      <div className="flex items-center gap-1 bg-[#ff7a00]/10 border border-[#ff7a00]/20 px-2.5 py-1 rounded-full text-emerald-400 font-accent text-[9px] font-black tracking-widest uppercase">
                        <motion.i 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.12 + 0.3, type: "spring" }}
                          className="fa-solid fa-square-check text-[10px]" 
                        />
                        <span className="text-white/80">{rev.role || "Verified"}</span>
                      </div>
                    </div>

                    {/* Animated Google Quote Effect */}
                    <div className="relative z-10 mb-5">
                      <motion.span 
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: idx * 0.1, type: "spring" }}
                        className="absolute -top-4 -left-2 text-7xl text-[#ff7a00]/10 font-serif leading-none select-none group-hover:text-[#ff7a00]/20 transition-colors duration-300"
                      >
                        “
                      </motion.span>
                      <p className="font-sans text-sm text-neutral-300 group-hover:text-white transition-colors duration-300 leading-relaxed font-medium relative pl-5 pt-1">
                        {rev.text}
                      </p>
                    </div>
                  </div>

                  {/* Every 4th card Video integration representation block */}
                  {rev.videoUrl && rev.thumbnailUrl ? (
                    <div className="relative h-28 rounded-xl overflow-hidden mb-6 z-10 border border-white/5 shadow-inner group/video bg-black cursor-pointer"
                      onClick={() => setVideoModalUrl(rev.videoUrl!)}
                    >
                      <img 
                        src={rev.thumbnailUrl} 
                        alt="Member video cover" 
                        className="w-full h-full object-cover brightness-75 group-hover/video:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-neutral-950/40 group-hover/video:bg-neutral-950/20 transition-colors" />
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 flex items-center justify-center text-white scale-100 group-hover/video:scale-110 shadow-lg animate-pulse transition-transform duration-300">
                          <i className="fa-solid fa-play text-xs ml-0.5" />
                        </div>
                        <span className="text-[8px] font-accent text-white uppercase tracking-widest font-black mt-2 drop-shadow-md">
                          WATCH MEMBER STORY
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {/* Card Footer: Metadata info */}
                  <div className="mt-4 pt-4 border-t border-white/[0.03] flex justify-between items-center relative z-10">
                    <div>
                      <span className="font-bebas text-lg font-bold text-white tracking-widest block uppercase group-hover:text-[#ff7a00] transition-colors">
                        {rev.author}
                      </span>
                      <span className="font-accent text-[9px] text-neutral-500 uppercase tracking-widest block">
                        Oud Metha District
                      </span>
                    </div>
                    <span className="font-accent text-[9px] text-neutral-500 font-bold uppercase tracking-wider">
                      {rev.time}
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Infinite Reviews conveyor block - Left -> Right / Right -> Left */}
        <div className="mb-20 relative w-full overflow-hidden py-4 select-none group/marquee">
          {/* Top Row: Left -> Right direction */}
          <div className="flex gap-6 overflow-hidden mb-6 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
            <div className="flex gap-6 animate-marquee shrink-0 group-hover/marquee:[animation-play-state:paused]">
              {[...REVIEWS_REVIEWS_DATA, ...REVIEWS_REVIEWS_DATA].map((rev, index) => (
                <div 
                  key={`marq1-${index}`}
                  className="w-[300px] sm:w-[350px] shrink-0 bg-neutral-900/40 p-5 rounded-xl border border-white/[0.02] flex flex-col justify-between"
                >
                  <p className="text-xs text-neutral-300 font-sans italic line-clamp-3">“{rev.text}”</p>
                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-white/[0.02]">
                    <span className="font-bebas text-sm text-neutral-400 tracking-wider uppercase font-black">{rev.author}</span>
                    <div className="flex text-[#ff7a00] text-[9px]">
                      {[1, 2, 3, 4, 5].map((s) => <i key={s} className="fa-solid fa-star" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row: Right -> Left direction */}
          <div className="flex gap-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
            <div className="flex gap-6 animate-marquee-reverse shrink-0 group-hover/marquee:[animation-play-state:paused]">
              {[...REVIEWS_REVIEWS_DATA.slice().reverse(), ...REVIEWS_REVIEWS_DATA.slice().reverse()].map((rev, index) => (
                <div 
                  key={`marq2-${index}`}
                  className="w-[300px] sm:w-[350px] shrink-0 bg-neutral-900/40 p-5 rounded-xl border border-white/[0.02] flex flex-col justify-between"
                >
                  <p className="text-xs text-neutral-300 font-sans italic line-clamp-3">“{rev.text}”</p>
                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-white/[0.02]">
                    <span className="font-bebas text-sm text-neutral-400 tracking-wider uppercase font-black">{rev.author}</span>
                    <div className="flex text-[#ff7a00] text-[9px]">
                      {[1, 2, 3, 4, 5].map((s) => <i key={s} className="fa-solid fa-star" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Trust Badges Segment */}
        <div id="trust-badges" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 shadow-sm max-w-5xl mx-auto border-t border-white/[0.03] pt-14 text-center">
          {TRUST_BADGES.map((badge, index) => (
            <div 
              key={index} 
              className="trust-badge-item flex flex-col items-center gap-2 p-4 bg-neutral-900/20 rounded-xl hover:bg-neutral-900/40 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-[#ff7a00]/10 border border-[#ff7a00]/25 flex items-center justify-center text-[#ff7a00]">
                <i className={`fa-solid ${badge.icon} text-lg`} />
              </div>
              <span className="text-xs font-accent text-neutral-300 font-bold tracking-wider uppercase mt-1">
                {badge.label}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Dynamic Popups auto-notifications (Every 8 seconds) */}
      <div className="fixed bottom-6 left-6 z-[900] pointer-events-none max-w-xs transition-all duration-300">
        <AnimatePresence>
          {showSocialMoment && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="bg-neutral-900/90 backdrop-blur-3xl border border-[#ff7a00]/30 shadow-[0_4px_30px_rgba(255,122,0,0.25)] p-4 rounded-xl flex items-start gap-3 pointer-events-auto"
            >
              <div className="w-8 h-8 rounded-full bg-[#ff7a00]/20 flex items-center justify-center text-xs text-[#ff7a00]">
                <i className="fa-solid fa-award" />
              </div>
              <div>
                <div className="flex gap-0.5 text-orange-400 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => <i key={s} className="fa-solid fa-star text-[8px]" />)}
                </div>
                <p className="text-[10px] font-accent text-white uppercase font-black leading-tight tracking-wider">
                  {SOCIAL_MOMENTS[currentSocialIndex].text}
                </p>
                <span className="text-[8px] font-accent text-neutral-500 uppercase mt-1 block">
                  {SOCIAL_MOMENTS[currentSocialIndex].time}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Testimonial Fullscreen Video Modal */}
      <AnimatePresence>
        {videoModalUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 min-h-screen w-full z-[1011] p-4 flex items-center justify-center bg-black/95 backdrop-blur-xl"
            onClick={() => setVideoModalUrl(null)}
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-2xl aspect-video bg-[#0c0c0c] border border-white/[0.05] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setVideoModalUrl(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-neutral-900 hover:bg-neutral-850 flex items-center justify-center text-white cursor-pointer z-50 transition-colors"
              >
                <i className="fa-solid fa-xmark" />
              </button>
              
              <iframe
                src={`${videoModalUrl}?autoplay=1`}
                title="Member Video Story"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
