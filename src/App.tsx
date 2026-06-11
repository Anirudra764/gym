import React, { useState, useEffect, useRef } from "react";
import GoldCursorTrail from "./components/GoldCursorTrail";
import GymImpactEffect from "./components/GymImpactEffect";
import GymStatsRedesign from "./components/GymStatsRedesign";
import PersonalTrainersSection from "./components/TrainersRedesign";
import FacilitiesRedesign from "./components/FacilitiesRedesign";
import MembershipRedesign from "./components/MembershipRedesign";
import ScheduleRedesign from "./components/ScheduleRedesign";
import GalleryRedesign from "./components/GalleryRedesign";
import ReviewsRedesign from "./components/ReviewsRedesign";
import HeroImageSequence from "./components/HeroImageSequence";

// Real Gym Image Assets
import logoImg from "./assets/images/logo.svg";
import gymImg0 from "./assets/images/unnamed.jpg";
import gymImg1 from "./assets/images/unnamed (1).jpg";
import gymImg2 from "./assets/images/unnamed (2).jpg";
import gymImg3 from "./assets/images/unnamed (3).jpg";
import gymImg4 from "./assets/images/unnamed (4).jpg";
import gymImg5 from "./assets/images/unnamed (5).jpg";
import gymImg6 from "./assets/images/unnamed (6).jpg";
import gymImg7 from "./assets/images/unnamed (7).jpg";
import gymImg8 from "./assets/images/unnamed (8).jpg";
import gymImg9 from "./assets/images/unnamed (9).jpg";
import gymImg10 from "./assets/images/unnamed (10).jpg";
import gymImg11 from "./assets/images/unnamed (11).jpg";
import gymImg12 from "./assets/images/unnamed (12).jpg";
import gymImg13 from "./assets/images/unnamed (13).jpg";
import gymImg14 from "./assets/images/unnamed (14).jpg";
import gymImg15 from "./assets/images/unnamed (15).jpg";
import gymImg16 from "./assets/images/unnamed (16).jpg";
import gymImg17 from "./assets/images/unnamed (17).jpg";
import gymImg18 from "./assets/images/unnamed (18).jpg";
import gymImg19 from "./assets/images/unnamed (19).jpg";
import gymImg20 from "./assets/images/unnamed (20).jpg";
import gymImg21 from "./assets/images/unnamed (21).jpg";
import gymImg22 from "./assets/images/unnamed (22).jpg";
import gymPng from "./assets/images/unnamed.png";

// Types
interface ClassScheduleItem {
  time: string;
  className: string;
  trainer: string;
  spots: number;
}

interface ProgramItem {
  id: string;
  icon: string;
  name: string;
  description: string;
}

interface FacilityItem {
  icon: string;
  title: string;
  items: string[];
}

interface TrainerItem {
  name: string;
  specialty: string;
  experience: string;
  certifications: string[];
  initials: string;
  photo?: string;
}

interface TransformationItem {
  beforeWeight: string;
  afterWeight: string;
  duration: string;
  trainer: string;
  quote: string;
  name: string;
  imageBefore?: string;
  imageAfter?: string;
}

interface ReviewItem {
  author: string;
  rating: number;
  time: string;
  text: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface GalleryItem {
  category: "equipment" | "classes" | "community" | "transformations";
  title: string;
  heightClass: string;
  colorClass: string;
  image?: string;
}

// Datasets
const STATS_DATA = [
  { value: 24, suffix: "/7", label: "Always Open" },
  { value: 4.5, suffix: " ★", label: "Google Rating", isFloat: true },
  { value: 311, suffix: "+", label: "Verified Reviews" },
  { value: 10, suffix: "+", label: "Fitness Programs" },
  { value: 0, suffix: "Free", label: "Dedicated Parking", isSpecial: true }
];

const FACILITIES_DATA: FacilityItem[] = [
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

const PROGRAMS_DATA: ProgramItem[] = [
  { id: "weight-loss", icon: "🔥", name: "Weight Loss Program", description: "Burn fat, build confidence — with a customizable, progressive roadmap." },
  { id: "muscle-build", icon: "💪", name: "Muscle Building", description: "Progressive overload optimization. Heavy compound lifts. Maximum gains." },
  { id: "pt", icon: "👤", name: "Personal Training", description: "Your unique goals, your busy schedule, your dedicated elite performance coach." },
  { id: "strength", icon: "⚡", name: "Strength Training", description: "Powerlifting and structural fundamentals tailored for beginners to veterans." },
  { id: "transformation", icon: "🔄", name: "Body Transformation", description: "12-week comprehensive physiological, aesthetic, and nutrition-driven overhaul." },
  { id: "functional", icon: "🏃", name: "Functional Fitness", description: "Enhance mobility, expand work capacity, and feel bulletproof daily." }
];

const MARTIAL_ARTS_CARDS = [
  { title: "Kickboxing", desc: "High-energy cardiovascular conditioning meets explosive striking mechanics.", icon: "fa-hand-fist" },
  { title: "Muay Thai", desc: "The legendary art of eight limbs, perfect for all age groups and skill tiers.", icon: "fa-shield-halved" },
  { title: "Self Defense", desc: "Real-world situational awareness tactics that construct deep confidence.", icon: "fa-user-ninja" },
  { title: "Karate", desc: "Classic combat philosophy, discipline, precise focus, and dynamic forms.", icon: "fa-award" }
];

const MARTIAL_ARTS_SCHEDULE = [
  { day: "Monday", className: "Kickboxing", time: "7:00 PM", level: "All Levels" },
  { day: "Tuesday", className: "Muay Thai", time: "6:30 PM", level: "Beginner" },
  { day: "Wednesday", className: "Self Defense", time: "7:00 PM", level: "All Levels" },
  { day: "Thursday", className: "Kickboxing Adv", time: "7:30 PM", level: "Intermediate" },
  { day: "Saturday", className: "Karate", time: "10:00 AM", level: "All Levels" },
  { day: "Sunday", className: "Open Sparring", time: "5:00 PM", level: "Members Only" }
];

const TRAINERS_DATA: TrainerItem[] = [
  {
    name: "Coach Anzil",
    specialty: "Group Fitness & HIIT",
    experience: "6+ Years",
    certifications: ["REPs Level 3", "ASFA HIIT Certified", "First Aid Specialist"],
    initials: "AZ",
    photo: gymImg17
  },
  {
    name: "Coach Ashwin",
    specialty: "Strength & Weight Management",
    experience: "8+ Years",
    certifications: ["NCSF Master Coach", "ISSA Weight Mgmt", "Precision Nutrition"],
    initials: "AS",
    photo: gymImg18
  },
  {
    name: "Coach Eduardo",
    specialty: "Personal Training & Conditioning",
    experience: "7+ Years",
    certifications: ["NASM Performance Enh.", "Muay Thai Kru Certified", "CPR/AED Specialist"],
    initials: "ED",
    photo: gymImg19
  },
  {
    name: "Coach Nadeem",
    specialty: "Strength Coaching & Supervision",
    experience: "10+ Years",
    certifications: ["CSCS Coach", "IFBB Pro Trainer Certification", "Kettlebell Level 2"],
    initials: "ND",
    photo: gymImg20
  }
];

const TRANSFORMATIONS_DATA: TransformationItem[] = [
  {
    beforeWeight: "Lost 18kg",
    afterWeight: "Slim & Fit",
    duration: "4 Months",
    trainer: "Coach Ashwin",
    quote: "I never thought I could do it. 247 Gym changed my life, coaching made it sustainable.",
    name: "Abilash S., Dubai",
    imageBefore: gymImg21,
    imageAfter: gymImg22
  },
  {
    beforeWeight: "Lean Frame",
    afterWeight: "Gained 8kg Muscle",
    duration: "6 Months",
    trainer: "Coach Eduardo",
    quote: "Eduardo's energy and dedication pushed me beyond my limits. Best equipment configuration.",
    name: "Waheed K., Dubai",
    imageBefore: gymImg3,
    imageAfter: gymImg4
  },
  {
    beforeWeight: "Fatigued & Overweight",
    afterWeight: "Lost 12kg & Toned",
    duration: "3 Months",
    trainer: "Coach Anzil & Nadeem",
    quote: "Spacious, clean, friendly staff — open hours let me train around shift work seamlessly.",
    name: "Sheryl M., Dubai",
    imageBefore: gymImg15,
    imageAfter: gymPng
  }
];


const FAQ_DATA: FAQItem[] = [
  {
    q: "Is 247 Gym really open 24 hours?",
    a: "Yes — we are completely open 24 hours a day, 7 days a week, 365 days a year. Train at midnight or 5 AM — we're always operational and fully staffed."
  },
  {
    q: "Where is 247 Gym located?",
    a: "We are located on 2nd Street, Oud Metha, Dubai, UAE. We feature prime placement and easy accessibility from major transit roads."
  },
  {
    q: "Is parking free?",
    a: "Yes, we offer completely free, secure, and well-lit dedicated parking spots directly in front of the facility for our members."
  },
  {
    q: "Do you offer personal training?",
    a: "Yes, we have certified, industry-leading personal trainers customized for strength development, bodybuilding, sport conditioning, and weight management."
  },
  {
    q: "Can I try the gym before joining?",
    a: "Absolutely. You can claim a free guest pass and trial consultation block by completing any of our booking forms or sending a quick WhatsApp message."
  },
  {
    q: "Do you offer martial arts classes?",
    a: "Yes! High-level combat disciplines such as Kickboxing, Muay Thai, Karate, and targeted self-defense programs are hosted regularly by expert handlers."
  },
  {
    q: "Are group classes included in membership?",
    a: "Absolutely. Group scheduled items are fully included in our Premium and Elite pricing tiers. Basic access members can pay on demand."
  },
  {
    q: "How do I get started?",
    a: "Click any 'Join Now' indicator, fill out the simple details panel, or text our support line directly. We will activate your pass in minutes!"
  }
];

const NAV_OPTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "membership", label: "Membership" },
  { id: "programs", label: "Programs" },
  { id: "classes", label: "Classes" },
  { id: "trainers", label: "Trainers" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" }
];

export default function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollWidth, setScrollWidth] = useState(0);

  // Core interactive states
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  // Modals & Popups
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Trust numbers animated
  const [visibleStats, setVisibleStats] = useState({
    hours: 0,
    rating: 0,
    reviews: 0,
    programs: 0,
    parking: "Free"
  });
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsAnimated, setStatsAnimated] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    goal: "General Fitness",
    membershipOption: "Premium Plan"
  });

  // Track page scroll to manage progress bar and sticky nav
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      let scrolledPercent = height === 0 ? 0 : (winScroll / height) * 100;
      if (isNaN(scrolledPercent)) scrolledPercent = 0;
      setScrollWidth(scrolledPercent);

      if (winScroll > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect active section on scroll
      const sections = NAV_OPTIONS.map(opt => opt.id);
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger countdown stats once standard observer hooks hit
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !statsAnimated) {
          setStatsAnimated(true);
          let startTimes = Date.now();
          const duration = 1500;

          const animateNumbers = () => {
            const timePassed = Date.now() - startTimes;
            const progress = Math.min(timePassed / duration, 1);

            setVisibleStats({
              hours: Math.floor(progress * 24),
              rating: parseFloat((progress * 4.5).toFixed(1)),
              reviews: Math.floor(progress * 311),
              programs: Math.floor(progress * 10),
              parking: "Free"
            });

            if (progress < 1) {
              requestAnimationFrame(animateNumbers);
            } else {
              setVisibleStats({
                hours: 24,
                rating: 4.5,
                reviews: 311,
                programs: 10,
                parking: "Free"
              });
            }
          };

          requestAnimationFrame(animateNumbers);
        }
      },
      { threshold: 0.15 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [statsAnimated]);

  // Initial trigger for Lead modal block after 8 seconds (persisted 24 hrs)
  useEffect(() => {
    const isDismissed = localStorage.getItem("lead_dismiss_24");
    const currentTime = Date.now();
    const dismissDur = 24 * 60 * 60 * 1000; // 24 Hours

    if (!isDismissed || (currentTime - parseInt(isDismissed)) > dismissDur) {
      const timer = setTimeout(() => {
        setIsModalOpen(true);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Form submission logic
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage("✓ Request Received! We'll contact you within 2 hours.");
    setShowToast(true);
    setIsModalOpen(false);
    
    // Clear form
    setFormData({
      name: "",
      phone: "",
      email: "",
      goal: "General Fitness",
      membershipOption: "Premium Plan"
    });

    // Save dismissal key so it doesn't bother the user again for 24h
    localStorage.setItem("lead_dismiss_24", Date.now().toString());

    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  const handleDismissModal = () => {
    setIsModalOpen(false);
    localStorage.setItem("lead_dismiss_24", Date.now().toString());
  };

  const openBookingModal = (planName?: string) => {
    if (planName) {
      setFormData(prev => ({ ...prev, membershipOption: planName }));
    }
    setIsModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-dark-bg text-white selection:bg-gold selection:text-black font-sans overflow-x-hidden" id="home">
      {/* Custom Gold Energy Trail & Interactive Bullet Exploder Cursor */}
      <GoldCursorTrail />
      {/* Physical Thud & Gold Shockwave Rings for Primary CTAs */}
      <GymImpactEffect />

      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollWidth}%` }} />

      {/* FIXED HEADER NAVBAR */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-t-[3.5px] border-t-gold ${scrolled ? "bg-black/95 backdrop-blur-md py-4 border-b border-gold/10 shadow-[0_4px_35px_rgba(0,0,0,0.85)]" : "bg-black/98 py-5 border-b border-white/5"}`}>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-x-4 transition-all duration-500">
          
          {/* Logo Brand matching the Image */}
          <a href="#home" className="flex items-center gap-3 select-none shrink-0 group hover:opacity-90 transition-opacity">
            <img 
              src={logoImg} 
              alt="247 Gym Logo" 
              className="h-12 w-auto object-contain xl:h-14 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]" 
            />
            {/* Brand Text on the Right */}
            <div className="flex flex-col items-start leading-none border-l border-white/10 pl-3">
              <div className="flex items-center gap-1.5">
                <span className="font-bebas text-3xl xl:text-4xl tracking-wider text-[#1E6FD9] leading-none">247</span>
                <span className="font-bebas text-3xl xl:text-4xl tracking-wider text-white leading-none">GYM</span>
              </div>
              <span className="font-accent text-[9.5px] tracking-[0.26em] text-white/40 font-bold mt-1 uppercase leading-none">
                THE FITNESS DISTRICT
              </span>
            </div>
          </a>

          {/* Large Desktop Navigation Links (Clean uppercase tracking-widest condensed font matching photo) */}
          <nav className="hidden lg:flex items-center justify-center flex-nowrap whitespace-nowrap gap-x-3.5 xl:gap-x-6 2xl:gap-x-8 mx-auto">
            {NAV_OPTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-bebas text-[15.5px] xl:text-[18px] 2xl:text-[20.5px] uppercase tracking-[0.06em] xl:tracking-[0.09em] transition-all duration-300 relative py-2 px-1 group ${activeSection === item.id ? "text-gold" : "text-neutral-300 hover:text-gold"}`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-[2.5px] bg-gold transition-all duration-300 ${activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"}`} />
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action Button */}
          <div className="hidden lg:flex items-center ml-0 shrink-0 transition-all duration-500">
            <button
              id="nav-join-btn"
              onClick={openBookingModal}
              className="bg-gold hover:bg-gold-light text-black font-accent font-black px-6 py-2.5 border-0 tracking-widest text-[12px] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              JOIN NOW
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            id="mobile-menu-hamburger"
            className="ml-auto lg:hidden text-white hover:text-gold transition-colors p-2 text-2xl focus:outline-none cursor-pointer"
            aria-label="Open navigation menu"
          >
            <i className="fa-solid fa-bars" />
          </button>
        </div>
      </header>

      {/* MOBILE FULL SCREEN SLIDER OVERLAY */}
      <div className={`fixed inset-0 z-50 bg-black/98 transition-all duration-500 flex flex-col justify-center items-center ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <button
          onClick={() => setMobileMenuOpen(false)}
          id="mobile-menu-close"
          className="absolute top-6 right-6 text-white hover:text-gold text-3xl focus:outline-none cursor-pointer"
          aria-label="Close menu"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <nav className="flex flex-col gap-3.5 text-center overflow-y-auto max-h-[80vh] py-10 w-full px-6">
          {NAV_OPTIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className="font-bebas text-2xl tracking-wider text-white hover:text-gold transition-colors uppercase"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openBookingModal();
            }}
            id="mobile-drawer-join-btn"
            className="mt-6 bg-gold hover:bg-gold-light text-black font-accent font-bold px-8 py-3 tracking-widest text-sm transition-all duration-300 cursor-pointer max-w-xs mx-auto w-full"
          >
            JOIN NOW
          </button>
        </nav>
      </div>

      {/* SECTION 1: HERO CONTAINER */}
      <section className="relative min-h-screen flex items-center bg-radial from-[#E8264A]/10 via-neutral-950 to-dark-bg overflow-hidden pt-24 lg:pt-20">
        {/* Animated Background Image Sequence */}
        <HeroImageSequence />
        
        {/* Dynamic Float Particle background overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-particle w-1 h-1 top-1/4 left-1/5" style={{ "--dur": "7s", "--delay": "0s" } as React.CSSProperties} />
          <div className="floating-particle w-1.5 h-1.5 top-1/3 left-3/4" style={{ "--dur": "10s", "--delay": "2s" } as React.CSSProperties} />
          <div className="floating-particle w-1 h-1 top-2/3 left-1/3" style={{ "--dur": "9s", "--delay": "1s" } as React.CSSProperties} />
          <div className="floating-particle w-2 h-2 top-3/4 left-2/3" style={{ "--dur": "12s", "--delay": "4s" } as React.CSSProperties} />
          <div className="floating-particle w-1 h-1 top-1/2 left-8/9" style={{ "--dur": "8s", "--delay": "3s" } as React.CSSProperties} />
        </div>

        {/* Ambient background glow ring */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-6 lg:px-12 xl:px-14 flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
          
          {/* Left Section - Hero details (the main header area shifted to the left) */}
          <div className="w-full lg:w-[55%] flex flex-col items-start text-left justify-center py-8 lg:py-12">
            <span className="font-accent text-xs font-bold tracking-[0.3em] text-gold uppercase bg-gold/10 px-4 py-1.5 border border-gold/20 mb-6 inline-block rounded-full">
              DUBAI&#39;S #1 FITNESS DESTINATION · OUD METHA
            </span>

            <h1 className="font-bebas text-6xl md:text-8xl xl:text-[100px] leading-[0.9] tracking-tight text-white select-none text-left">
              TRAIN <span className="text-neutral-400">ANYTIME.</span> <br />
              <span className="text-gold relative inline-block">
                TRANSFORM
                <span className="absolute left-0 bottom-1 w-full h-[6px] bg-gold" />
              </span> <br />
              EVERY DAY.
            </h1>

            <p className="mt-6 font-sans text-neutral-300 text-base md:text-lg max-w-xl leading-relaxed text-left">
              State-of-the-art equipment. Expert personal trainers. Combat disciplines. 
              Group classes. A premium 24/7 fitness community built in Oud Metha to guide your physical evolution.
            </p>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap gap-4 justify-start items-center w-full">
              <button
                onClick={openBookingModal}
                id="hero-join-btn"
                className="px-8 py-3.5 bg-gold hover:bg-gold-light text-black font-accent font-bold text-sm tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer relative overflow-hidden group hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
              >
                JOIN NOW <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="#contact"
                className="px-8 py-3.5 border border-gold hover:border-gold-light text-gold hover:text-gold-light hover:bg-gold-glow/20 font-accent font-bold text-sm tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 text-center"
              >
                BOOK FREE TRIAL
              </a>
              
              <a
                href="tel:+971585240247"
                className="px-6 py-3 text-white hover:text-gold font-accent text-sm tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-phone text-gold animate-bounce" /> CALL US
              </a>
            </div>

            {/* Tiny trust checklist labels */}
            <div className="mt-10 flex flex-wrap gap-4 md:gap-7 justify-start text-xs tracking-widest font-accent text-neutral-400">
              <span className="flex items-center gap-1.5"><i className="fa-solid fa-bolt text-gold" /> OPEN 24/7</span>
              <span className="flex items-center gap-1.5"><i className="fa-solid fa-star text-gold" /> 4.5 GOOGLE RATING</span>
              <span className="flex items-center gap-1.5"><i className="fa-solid fa-location-dot text-gold" /> OUD METHA, DUBAI</span>
            </div>
          </div>

          {/* Right Section - Immersive Highlight Collage matching the user's uploaded image */}
          <div className="w-full lg:w-[45%] relative h-[420px] lg:h-[580px] rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.9)] border border-white/5 bg-black hidden md:flex flex-col justify-between group">
            
            {/* 2x2 Grid Layout for Background Collage */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[1px] bg-neutral-900/40">
              {/* Cell 1: Top-Left (Gym Exterior) */}
              <div className="relative w-full h-full overflow-hidden">
                <img 
                  src={gymImg0} 
                  alt="Gym Exterior" 
                  className="w-full h-full object-cover opacity-60 brightness-[0.7] group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Cell 2: Top-Right (Gym Rigs & Interior) */}
              <div className="relative w-full h-full overflow-hidden">
                <img 
                  src={gymImg12} 
                  alt="Gym Interior" 
                  className="w-full h-full object-cover opacity-60 brightness-[0.7] group-hover:scale-105 transition-transform duration-700 delay-75" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Cell 3: Bottom-Left (Selfie Workout) */}
              <div className="relative w-full h-full overflow-hidden">
                <img 
                  src={gymImg20} 
                  alt="Workout Athlete" 
                  className="w-full h-full object-cover opacity-60 brightness-[0.7] group-hover:scale-105 transition-transform duration-700 delay-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              </div>

              {/* Cell 4: Bottom-Right (Neon Entrance) */}
              <div className="relative w-full h-full overflow-hidden">
                <img 
                  src={gymImg21} 
                  alt="Gym Glass Entrance" 
                  className="w-full h-full object-cover opacity-60 brightness-[0.7] group-hover:scale-105 transition-transform duration-700 delay-150" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
              </div>
            </div>



            {/* Center Logo Shield Graphic Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none select-none">
              <div className="relative w-44 md:w-56 h-44 md:h-56 flex items-center justify-center p-2 rounded-full transform group-hover:scale-105 transition-transform duration-500">
                {/* Neon Shield outer circle pulsed glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#E8264A] via-[#1E6FD9] to-[#7B35C1] rounded-full opacity-[0.25] blur-xl animate-pulse scale-110" />
                <div className="absolute inset-4 bg-black rounded-full border border-white/10 shadow-2xl" />
                
                <img 
                  src={logoImg} 
                  alt="247 Gym Logo Badge" 
                  className="relative z-10 w-[92%] h-[92%] object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] animate-float-slow" 
                />
                
                {/* Center shield neon border glow circles */}
                <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none" />
              </div>
            </div>

            {/* Bottom Graphic & Text Bar Overlay */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent pt-12 pb-6 px-4 md:px-6 flex flex-col items-center gap-4 text-center">
              
              {/* Quality Bar Wrapper with subtle frame */}
              <div className="w-full max-w-lg bg-black/85 backdrop-blur-md px-4 py-2.5 border border-white/10 rounded-xl shadow-2xl z-20">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-xs tracking-wider uppercase font-semibold font-accent text-neutral-300">
                  <span className="flex items-center gap-1">
                    <i className="fa-solid fa-dumbbell text-rose-500 text-xs" /> STRENGTH
                  </span>
                  <span className="text-white/20 select-none">|</span>
                  <span className="flex items-center gap-1">
                    <i className="fa-solid fa-person-running text-sky-400 text-xs" /> ENDURANCE
                  </span>
                  <span className="text-white/20 select-none">|</span>
                  <span className="flex items-center gap-1">
                    <span className="text-pink-500 text-xs">💪</span> DISCIPLINE
                  </span>
                  <span className="text-white/20 select-none">|</span>
                  <span className="flex items-center gap-1">
                    <i className="fa-solid fa-heart-pulse text-cyan-400 text-xs" /> TRANSFORMATION
                  </span>
                </div>
              </div>

              {/* Motto bottom line */}
              <div className="font-bebas text-lg md:text-xl tracking-[0.2em] uppercase font-bold text-center mt-1 scale-105">
                <span className="text-sky-400 drop-shadow-[0_0_8px_rgba(58,189,248,0.2)]">TRAIN HARD.</span>{" "}
                <span className="text-rose-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.2)]">STAY FOCUSED.</span>{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.2)]">LIVE STRONG.</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bouncing scrolling helper arrow */}
        <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold/60 hover:text-gold transition-colors animate-bounce-slow text-xl py-2 px-4 z-10" aria-label="Scroll down to About section">
          <i className="fa-solid fa-chevron-down" />
        </a>

      </section>

      {/* SECTION 2: TRUST BAR / REDESIGNED STATS */}
      <GymStatsRedesign />

      {/* SECTION 3: ABOUT / WHY CHOOSE US */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">ABOUT 247 GYM</span>
              <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Why Dubai Trains Here</h2>
              
              <p className="mt-6 font-sans text-neutral-300 text-lg leading-relaxed">
                Located in the high-energy epicenter of Oud Metha, <strong className="text-white">247 Gym – The Fitness District</strong> is Dubai&#39;s premier 24-hour premium athletic complex. Spanning the largest single-floor workout zone in the sector, we host standard muscle engineering machines, combat systems, classes, and master supervision — catering to your active lifecycle every day. Our front doors remain open, secure, and welcoming around the clock.
              </p>

              {/* Six Key Features Grid */}
              <div className="grid sm:grid-cols-2 gap-6 mt-10">
                <div id="about-feat-1" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-up-right-and-down-left-from-center" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Largest Workout Area in Oud Metha</h3>
                    <p className="mt-1 text-sm text-neutral-400">Extremely spacious floor layout allows clean navigation without queueing.</p>
                  </div>
                </div>

                <div id="about-feat-2" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-weight-hanging" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Modern Strength & Cardio Equipment</h3>
                    <p className="mt-1 text-sm text-neutral-400">Premium commercial-tier heavy weights, power stations, and cardio metrics.</p>
                  </div>
                </div>

                <div id="about-feat-3" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-user-tie" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Personal Training Programs</h3>
                    <p className="mt-1 text-sm text-neutral-400">Certified global coaching handlers aligned to guide your developmental habits.</p>
                  </div>
                </div>

                <div id="about-feat-4" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-fire-flame-curved" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Weight Loss Overhaul Plans</h3>
                    <p className="mt-1 text-sm text-neutral-400">Data-driven physiological metrics mapping weight containment and metabolic toning.</p>
                  </div>
                </div>

                <div id="about-feat-5" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-face-punch-combative" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Combat Martial Arts Classes</h3>
                    <p className="mt-1 text-sm text-neutral-400">Kickboxing, Muay Thai techniques, Karate, and self-defense tracks under pro instructors.</p>
                  </div>
                </div>

                <div id="about-feat-6" className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/15">
                    <i className="fa-solid fa-users" />
                  </div>
                  <div>
                    <h3 className="font-accent text-sm font-bold text-white uppercase tracking-wider">Supportive Fitness District</h3>
                    <p className="mt-1 text-sm text-neutral-400">A community where coaches know your name and teammates spur your progress.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Custom Mockup CSS cards (As Specified, no photo broken tags) */}
            <div className="lg:col-span-5 relative h-[450px] w-full flex justify-center items-center mt-12 lg:mt-0">
              
              {/* Backglow layer */}
              <div className="absolute w-72 h-72 bg-gold/5 blur-3xl z-0" />

              {/* Large Vibe Card */}
              <div 
                className="absolute top-4 left-6 w-[80%] h-[360px] border border-gold/30 rounded-lg shadow-2xl p-8 flex flex-col justify-between z-10 transform -rotate-2 hover:rotate-0 hover:border-gold transition-all duration-500 overflow-hidden"
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.75)), url(${gymImg20})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat"
                }}
              >
                <div className="flex justify-between items-start z-10 relative">
                  <span className="font-accent text-[11px] text-gold tracking-widest uppercase bg-black/40 px-2 py-0.5 rounded leading-none">THE INTENSITY DISTRICT</span>
                  <i className="fa-solid fa-gem text-gold animate-pulseAndGlow" />
                </div>
                <div className="z-10 relative">
                  <h3 className="font-bebas text-5xl text-white tracking-wide leading-tight drop-shadow-md">
                    STRENGTH <br />
                    <span className="text-gold">POWER</span> <br />
                    COMMUNITY
                  </h3>
                  <p className="mt-4 text-xs font-accent text-neutral-300 uppercase tracking-widest bg-black/40 w-max px-2 py-0.5 rounded">ESTABLISHED IN DUBAI</p>
                </div>
              </div>

              {/* Overlapping Small Stat Card */}
              <div className="absolute bottom-4 right-6 w-[60%] bg-dark-mid border border-gold/40 rounded-lg shadow-2xl p-6 z-20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <i className="fa-solid fa-user-group" />
                  </div>
                  <div>
                    <h4 className="font-accent text-sm font-bold text-white">311+ Members</h4>
                    <span className="text-xs text-neutral-400">Verified Success Trust</span>
                  </div>
                </div>
                <div className="flex gap-1 items-center mt-4 text-gold text-xs">
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star-half" />
                  <span className="ml-1 text-white text-xs font-accent">4.5 Rating</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 4: WORLD CLASS FACILITIES */}
      <section className="py-24 bg-dark-card relative" id="facilities">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">WORLD-CLASS FACILITIES</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Everything You Need. Nothing You Don&#39;t.</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-4" />
          </div>

          {/* Cards Grid - Upgraded with premium luxury interactive GSAP 3D layout */}
          <FacilitiesRedesign />

        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 5: MEMBERSHIP PLANS */}
      <MembershipRedesign 
        billingCycle={billingCycle} 
        setBillingCycle={setBillingCycle} 
        openBookingModal={openBookingModal} 
      />

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 6: TRAINING PROGRAMS BENTO GRID */}
      <section id="programs" className="py-24 bg-dark-card relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">TRAINING PROGRAMS</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Find Your Training Program</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS_DATA.map((prog, idx) => (
              <div
                key={prog.id}
                id={`program-card-${prog.id}`}
                className="bg-neutral-900 border border-gold/10 rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-gold hover:-translate-y-1.5 group select-none"
              >
                <div>
                  <span className="text-4xl block mb-6 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform w-fit">{prog.icon}</span>
                  <h3 className="font-bebas text-2xl text-gold tracking-wider uppercase mb-2 group-hover:text-white transition-colors">{prog.name}</h3>
                  <p className="text-sm text-neutral-400 font-sans leading-relaxed">{prog.description}</p>
                </div>
                
                <button
                  onClick={openBookingModal}
                  className="mt-6 inline-flex items-center gap-1.5 font-accent text-xs font-bold text-gold hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
                >
                  LEARN MORE <i className="fa-solid fa-arrow-right text-[10px]" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 7: MARTIAL ARTS COMBAT ZONE */}
      <section id="combat-fitness" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">MARTIAL ARTS & COMBAT FITNESS</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Train Like a Fighter</h2>
            <p className="mt-4 text-neutral-400 font-sans text-base max-w-md mx-auto">Build elite reflexes, conditioning, and confidence inside our combat zones.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left 2x2 grid */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
              {MARTIAL_ARTS_CARDS.map((card, index) => (
                <div key={index} id={`combat-card-${index}`} className="bg-neutral-900/40 border border-gold/10 p-6 rounded-lg hover:border-gold/30 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mb-4">
                      <i className={`fa-solid ${card.icon}`} />
                    </div>
                    <h3 className="font-accent text-base font-bold text-white uppercase tracking-wider mb-2">{card.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
                  </div>
                  <button onClick={openBookingModal} className="mt-4 font-accent text-[11px] text-gold hover:text-gold-light transition-colors cursor-pointer uppercase tracking-wider text-left">
                    FREE ASSESSMENT ➔
                  </button>
                </div>
              ))}
            </div>

            {/* Right Class Schedule Table */}
            <div className="lg:col-span-6 bg-neutral-900 border border-gold/20 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bebas text-2xl tracking-wider text-gold">Combat Schedule</h3>
                  <span className="font-accent text-[10px] bg-gold/15 text-gold py-1 px-3 border border-gold/25 rounded font-bold uppercase tracking-widest">Master Supervision</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-accent whitespace-nowrap text-sm">
                    <thead>
                      <tr className="border-b border-gold/25 text-gold font-bold uppercase tracking-widest text-[11px]">
                        <th className="pb-3 pr-2">DAY</th>
                        <th className="pb-3 px-2">CLASS</th>
                        <th className="pb-3 px-2">TIME</th>
                        <th className="pb-3 pl-2">LEVEL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gold/10 text-neutral-300">
                      {MARTIAL_ARTS_SCHEDULE.map((item, index) => (
                        <tr key={index} className="hover:text-gold hover:bg-gold-glow/5 transition-colors">
                          <td className="py-3 pr-2 font-bold">{item.day}</td>
                          <td className="py-3 px-2 font-bebas text-base tracking-wider text-white">{item.className}</td>
                          <td className="py-3 px-2">{item.time}</td>
                          <td className="py-3 pl-2 text-xs uppercase tracking-wider text-neutral-400">{item.level}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className="mt-8 w-full py-3 bg-gold hover:bg-gold-light text-black font-accent font-bold tracking-widest text-xs transition-all uppercase cursor-pointer"
              >
                BOOK A MARTIAL ARTS CLASS
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 8: GROUP CLASSES / INTERACTIVE WEEKLY SCHEDULE */}
      <ScheduleRedesign openBookingModal={openBookingModal} />

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 9: PERSONAL TRAINERS REDESIGN */}
      <PersonalTrainersSection />

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 10: TRANSFORMATION STORIES */}
      <section className="py-24 relative overflow-hidden" id="transformations">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">REAL RESULTS</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Transformations That Speak</h2>
            <p className="mt-4 text-neutral-400 font-sans text-base max-w-md mx-auto">Real weight loss and developmental gains accomplished by our members inside Oud Metha.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TRANSFORMATIONS_DATA.map((item, index) => (
              <div
                key={index}
                id={`transform-card-${index}`}
                className="bg-neutral-900 border border-gold/15 rounded-xl p-8 shadow-xl flex flex-col justify-between"
              >
                <div>
                  {/* Side-by-side pure CSS before/after simulation visual panel */}
                  <div className="grid grid-cols-2 gap-2 mb-6 h-36">
                    <div className="rounded-lg bg-gradient-to-b from-neutral-800 to-neutral-950 border border-neutral-700/50 flex flex-col justify-center items-center relative overflow-hidden">
                      {item.imageBefore && (
                        <img src={item.imageBefore} alt="Before Transformation" className="absolute inset-0 w-full h-full object-cover opacity-70" />
                      )}
                      {/* Dark overlay for text readability */}
                      <div className="absolute inset-0 bg-black/40" />
                      <span className="font-accent text-[9px] text-neutral-300 font-bold uppercase tracking-widest absolute top-2 z-10">BEFORE</span>
                      {!item.imageBefore ? (
                        <>
                          <span className="font-accent text-sm font-bold text-neutral-400 tracking-wider z-10">PREVIOUS STATUS</span>
                          <span className="font-bebas text-lg text-neutral-400 tracking-wider opacity-60 z-10">FATIGUE</span>
                        </>
                      ) : null}
                    </div>

                    <div className="rounded-lg bg-gradient-to-b from-[#E8264A]/60 to-black border-2 border-gold flex flex-col justify-center items-center relative overflow-hidden shadow-lg animate-pulseAndLight">
                      {item.imageAfter && (
                        <img src={item.imageAfter} alt="After Transformation" className="absolute inset-0 w-full h-full object-cover" />
                      )}
                      {/* Subtle dark overlay for text readability */}
                      <div className="absolute inset-0 bg-black/20" />
                      <span className="font-accent text-[9px] text-gold font-bold uppercase tracking-widest absolute top-2 z-10">AFTER</span>
                      <div className="z-10 text-center px-1 flex flex-col gap-1 items-center">
                        <span className="font-accent text-[11px] font-bold text-white tracking-wider block bg-black/75 px-2 py-0.5 rounded leading-none">{item.beforeWeight}</span>
                        <span className="font-bebas text-sm text-gold tracking-wider block bg-black/75 px-2 py-0.5 rounded leading-none">{item.afterWeight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Coach and Period metadata */}
                  <div className="flex flex-wrap justify-between items-center text-xs tracking-widest font-accent text-neutral-400 border-b border-gold/10 pb-4 mb-4">
                    <span className="font-bold">PERIOD: <strong className="text-white">{item.duration}</strong></span>
                    <span className="font-bold">COACH: <strong className="text-gold">{item.trainer}</strong></span>
                  </div>

                  {/* Testimony Quote */}
                  <p className="italic text-neutral-300 text-sm leading-relaxed mb-6 font-sans">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex gap-2.5 items-center">
                  <div className="w-1 h-3.5 bg-gold" />
                  <span className="font-accent text-[11px] font-bold text-white uppercase tracking-wider block leading-none">{item.name}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 11: INSIDE 247 GYM (CSS MASONRY GRID AND CATEGORY SLIDERS) */}
      <GalleryRedesign openBookingModal={openBookingModal} />

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 12: GOOGLE REVIEWS REDESIGNED WITH ULTRA-PREMIUM ENGAGEMENT */}
      <ReviewsRedesign />

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 13: FAQ ACCORDIONS */}
      <section id="faq" className="py-24 bg-dark-bg relative">
        <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">HELP DESK</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Frequently Asked Questions</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  id={`faq-item-${index}`}
                  className="bg-neutral-900 border border-gold/15 rounded-xl overflow-hidden transition-all duration-300 hover:border-gold/30"
                >
                  <button
                    onClick={() => {
                      setOpenFAQIndex(isOpen ? null : index);
                    }}
                    className="w-full p-5 md:p-6 text-left flex justify-between items-center font-accent text-base font-bold text-white uppercase tracking-wider transition-colors hover:text-gold cursor-pointer focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className={`w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold transition-transform duration-300 ${isOpen ? "rotate-45 border-gold bg-gold-glow" : ""}`}>
                      <i className="fa-solid fa-plus text-xs" />
                    </span>
                  </button>

                  <div className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-60 border-t border-gold/10 opacity-100 p-5 md:p-6" : "max-h-0 opacity-0 overflow-hidden"}`}>
                    <p className="font-sans text-neutral-300 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 14: FREE TRIAL FORM */}
      <section className="py-24 bg-neutral-950 relative overflow-hidden" id="trial-section">
        {/* Decorative glowing backdrops */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="bg-neutral-900 border border-gold/20 rounded-2xl p-8 md:p-12 shadow-2xl relative">
            
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">promo claim</span>
              <h2 className="mt-2 font-bebas text-4xl md:text-5xl text-white tracking-wide">Claim Your Free Trial Session</h2>
              <p className="mt-3 text-neutral-400 font-sans text-sm">No commitment. No card needed. Get matched with Oud Metha&#39;s premier coaches today.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-username" className="font-accent text-xs font-bold text-gold uppercase tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    id="form-username"
                    required
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-black/40 text-white font-sans text-sm border border-gold/25 focus:border-gold focus:shadow-[0_0_8px_rgba(201,168,76,0.25)] rounded-lg px-4 py-3 outline-none transition-all placeholder:text-neutral-600"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-phone" className="font-accent text-xs font-bold text-gold uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    id="form-phone"
                    required
                    placeholder="+971 58 522 XXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-black/40 text-white font-sans text-sm border border-gold/25 focus:border-gold focus:shadow-[0_0_8px_rgba(201,168,76,0.25)] rounded-lg px-4 py-3 outline-none transition-all placeholder:text-neutral-600"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-email" className="font-accent text-xs font-bold text-gold uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    id="form-email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-black/40 text-white font-sans text-sm border border-gold/25 focus:border-gold focus:shadow-[0_0_8px_rgba(201,168,76,0.25)] rounded-lg px-4 py-3 outline-none transition-all placeholder:text-neutral-600"
                  />
                </div>

                {/* Fitness Goal */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-goal" className="font-accent text-xs font-bold text-gold uppercase tracking-wider">Your Fitness Goal</label>
                  <select
                    id="form-goal"
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="bg-black border border-gold/25 focus:border-gold focus:shadow-[0_0_8px_rgba(201,168,76,0.25)] text-white font-sans text-sm rounded-lg px-4 py-3 outline-none transition-all cursor-pointer"
                  >
                    <option value="Weight Loss">Weight Loss Overhaul</option>
                    <option value="Muscle Building">Muscle Hypertrophy</option>
                    <option value="General Fitness">General Active Fitness</option>
                    <option value="Martial Arts">Combat Martial Arts</option>
                    <option value="Personal Training">Personal Coaching</option>
                    <option value="Body Transformation">Body Transformation Program</option>
                  </select>
                </div>

              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gold/10">
                <span className="font-accent text-xs text-neutral-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <i className="fa-solid fa-circle-check text-gold" /> We respect your privacy and will never spam.
                </span>
                <button
                  type="submit"
                  id="form-submit-trial"
                  className="w-full sm:w-auto px-8 py-3.5 bg-gold hover:bg-gold-light text-black font-accent font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:shadow-[0_4px_15px_rgba(201,168,76,0.3)] cursor-pointer"
                >
                  BOOK MY FREE TRIAL ➔
                </button>
              </div>

            </form>

          </div>

        </div>
      </section>

      {/* SIGNATURE DIAGONAL SEPARATOR */}
      <div className="gold-slash-divider" />

      {/* SECTION 15: CONTACT DETAILS & GEOLOCATION EMBED */}
      <section id="contact" className="py-24 bg-dark-card relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-accent text-xs font-bold text-gold tracking-widest uppercase">FIND THE TRIBAL DISTRICT</span>
            <h2 className="mt-2 font-bebas text-4xl md:text-6xl text-white tracking-wide">Connect & Start Your Journey</h2>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Contact Fields card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              <div id="contact-info-block" className="space-y-4">
                
                <div className="bg-neutral-900 border border-gold/10 hover:border-gold/30 rounded-xl p-5 flex gap-4 transition-colors">
                  <div className="w-12 h-12 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/20 shrink-0">
                    <i className="fa-solid fa-location-dot" />
                  </div>
                  <div>
                    <h3 className="font-accent text-xs font-bold text-neutral-400 uppercase tracking-widest">FACILITY ADDRESS</h3>
                    <p className="mt-1 font-sans text-white text-sm font-semibold leading-relaxed">2nd St - Oud Metha - Dubai - United Arab Emirates</p>
                    <span className="font-accent text-[10px] text-gold uppercase font-bold tracking-widest block mt-1">Plus Code: 68R5+4G Dubai</span>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-gold/10 hover:border-gold/30 rounded-xl p-5 flex gap-4 transition-colors">
                  <div className="w-12 h-12 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/20 shrink-0">
                    <i className="fa-solid fa-phone" />
                  </div>
                  <div>
                    <h3 className="font-accent text-xs font-bold text-neutral-400 uppercase tracking-widest">PHONE BOOKING LINE</h3>
                    <a href="tel:+971585240247" className="mt-1 font-sans text-white text-base font-bold tracking-wider hover:text-gold block transition-colors leading-none">+971 58 524 0247</a>
                    <span className="font-accent text-[10px] text-neutral-500 uppercase tracking-widest block mt-1">Cell Voice Call or Text Message</span>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-gold/10 hover:border-gold/30 rounded-xl p-5 flex gap-4 transition-colors">
                  <div className="w-12 h-12 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-lg border border-emerald-500/20 shrink-0">
                    <i className="fa-brands fa-whatsapp" />
                  </div>
                  <div>
                    <h3 className="font-accent text-xs font-bold text-neutral-400 uppercase tracking-widest">SUPPORT WHATSAPP</h3>
                    <a href="https://wa.me/+971585240247" target="_blank" rel="noreferrer" className="mt-1 font-sans text-emerald-400 text-base font-bold tracking-wider hover:text-emerald-300 block transition-colors leading-none">+971 58 524 0247</a>
                    <span className="font-accent text-[10px] text-neutral-500 uppercase tracking-widest block mt-1">Chat Instantly and Claim Consultation</span>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-gold/10 hover:border-gold/30 rounded-xl p-5 flex gap-4 transition-colors">
                  <div className="w-12 h-12 rounded bg-gold/10 flex items-center justify-center text-gold text-lg border border-gold/20 shrink-0">
                    <i className="fa-solid fa-clock" />
                  </div>
                  <div>
                    <h3 className="font-accent text-xs font-bold text-neutral-400 uppercase tracking-widest">ACTIVE OPERATIONS</h3>
                    <p className="mt-1 font-sans text-white text-sm font-semibold leading-relaxed">Open 24 Hours / 7 Days / 365 Days</p>
                    <span className="font-accent text-[10px] text-gold uppercase font-bold tracking-widest block mt-1">Full Staff Present Around Clock</span>
                  </div>
                </div>

              </div>

              {/* Conversion Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <a
                  href="tel:+971585240247"
                  className="py-3.5 rounded-xl border border-gold hover:bg-gold-glow text-gold hover:text-gold-light text-center font-accent font-bold tracking-widest text-xs uppercase cursor-pointer flex justify-center items-center gap-1.5 active:scale-95 transition-all duration-300"
                >
                  <i className="fa-solid fa-phone" /> CALL NOW
                </a>
                <a
                  href="https://wa.me/+971585240247"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-center font-accent font-bold tracking-widest text-xs uppercase cursor-pointer flex justify-center items-center gap-1.5 active:scale-95 transition-all duration-300 shadow-[0_4px_12px_rgba(16,185,129,0.2)]"
                >
                  <i className="fa-brands fa-whatsapp text-lg" /> WHATSAPP US
                </a>
                <a
                  href="https://www.instagram.com/247gymdxb/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#F56040] to-[#FCAF45] hover:brightness-110 text-white text-center font-accent font-bold tracking-widest text-xs uppercase cursor-pointer flex justify-center items-center gap-1.5 active:scale-95 transition-all duration-300 shadow-[0_4px_12px_rgba(245,96,64,0.25)]"
                >
                  <i className="fa-brands fa-instagram text-lg" /> INSTAGRAM
                </a>
              </div>

            </div>

            {/* Right Map Embed (Oud Metha, Dubai) */}
            <div className="lg:col-span-7 bg-neutral-900 border border-gold/15 rounded-xl p-2 h-[450px] relative overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2325372338604!2d55.3094895!3d25.2283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d377b21e8fd%3A0xe7a50fc419ca6cc5!2s247%20Gym%20-%20The%20Fitness%20District!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                className="rounded-lg outline-none border-0 grayscale brightness-75 select-none"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location of 247 Gym, Oud Metha, Dubai"
              />
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black pt-16 pb-8 border-t-2 border-gold/40 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 z-10 relative">
          
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* Col 1 Brand Block */}
            <div className="lg:col-span-4 flex flex-col items-start gap-4">
              <a href="#home" className="flex items-center gap-3.5 select-none hover:opacity-95 transition-opacity">
                <img 
                  src={logoImg} 
                  alt="247 Gym Logo" 
                  className="h-12 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" 
                />
                <div className="flex flex-col items-start leading-none border-l border-white/10 pl-3">
                  <div className="flex items-center gap-1">
                    <span className="font-bebas text-4xl tracking-tight text-[#1E6FD9]">247</span>
                    <span className="font-bebas text-4xl tracking-tight text-white">GYM</span>
                  </div>
                  <span className="font-accent text-[11px] tracking-[0.25em] text-neutral-400 font-bold -mt-0.5 leading-none">THE FITNESS DISTRICT</span>
                </div>
              </a>

              <p className="font-sans text-neutral-400 text-sm leading-relaxed mt-2 max-w-sm">
                Dubai&#39;s premier 24/7 fitness brand situated in Oud Metha. Modern steel, combat arts development grids, certified coaches, and an active district operating 24 hours of every day.
              </p>

              {/* Social icons row */}
              <div className="flex gap-4 mt-2">
                <a href="https://www.instagram.com/247gymdxb/?hl=en" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-gold/15 flex items-center justify-center text-neutral-400 hover:text-gold hover:border-gold hover:scale-110 transition-all cursor-pointer" aria-label="Visit Instagram Profile">
                  <i className="fa-brands fa-instagram text-sm" />
                </a>
                <a href="https://www.facebook.com/247gymdxb" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-gold/15 flex items-center justify-center text-neutral-400 hover:text-gold hover:border-gold hover:scale-110 transition-all cursor-pointer" aria-label="Visit Facebook Page">
                  <i className="fa-brands fa-facebook-f text-sm" />
                </a>
                <a href="https://wa.me/+971585240247" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-gold/15 flex items-center justify-center text-neutral-400 hover:text-gold hover:border-gold hover:scale-110 transition-all cursor-pointer" aria-label="Start WhatsApp Chat">
                  <i className="fa-brands fa-whatsapp text-sm" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-gold/15 flex items-center justify-center text-neutral-400 hover:text-gold hover:border-gold hover:scale-110 transition-all cursor-pointer" aria-label="Visit LinkedIn Profile">
                  <i className="fa-brands fa-linkedin-in text-sm" />
                </a>
              </div>
            </div>

            {/* Col 2 Quick navigation Links */}
            <div className="lg:col-span-2">
              <h3 className="font-accent text-xs font-bold text-gold tracking-widest uppercase mb-6 leading-none">QUICK NAVIGATION</h3>
              <ul className="space-y-3 font-accent text-xs">
                <li><a href="#home" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">HOME</a></li>
                <li><a href="#about" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">ABOUT</a></li>
                <li><a href="#membership" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">MEMBERSHIP</a></li>
                <li><a href="#programs" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">PROGRAMS</a></li>
                <li><a href="#classes" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">CLASSES</a></li>
                <li><a href="#trainers" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">TRAINERS</a></li>
                <li><a href="#gallery" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">GALLERY</a></li>
                <li><a href="#contact" className="text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">CONTACT</a></li>
              </ul>
            </div>

            {/* Col 3 Active Workout Programs */}
            <div className="lg:col-span-3">
              <h3 className="font-accent text-xs font-bold text-gold tracking-widest uppercase mb-6 leading-none">TRAINING DISTRICT</h3>
              <ul className="space-y-3 font-sans text-xs text-neutral-400">
                <li><a href="#programs" className="hover:text-gold transition-colors">Weight Loss Overhaul Programs</a></li>
                <li><a href="#programs" className="hover:text-gold transition-colors">Compound Muscle Hypertrophy</a></li>
                <li><a href="#programs" className="hover:text-gold transition-colors">1-on-1 Elite Personal Coaching</a></li>
                <li><a href="#combat-fitness" className="hover:text-gold transition-colors">Muay Thai & Striking Arts</a></li>
                <li><a href="#combat-fitness" className="hover:text-gold transition-colors">Situational Awareness Self-Defense</a></li>
                <li><a href="#classes" className="hover:text-gold transition-colors">HIIT Blast Group Circuits</a></li>
                <li><a href="#membership" className="hover:text-gold transition-colors">Weekend Warrior Active Cycles</a></li>
              </ul>
            </div>

            {/* Col 4 Detailed contacts */}
            <div className="lg:col-span-3 flex flex-col items-start justify-between">
              <div>
                <h3 className="font-accent text-xs font-bold text-gold tracking-widest uppercase mb-6 leading-none">CONTACT</h3>
                
                <div className="space-y-4 font-sans text-xs text-neutral-400">
                  <span className="flex items-center gap-2 block"><i className="fa-solid fa-location-dot text-gold" /> 2nd St, Oud Metha, Dubai, UAE</span>
                  <a href="tel:+971585240247" className="flex items-center gap-2 hover:text-gold transition-colors block"><i className="fa-solid fa-phone text-gold" /> +971 58 524 0247</a>
                  <span className="flex items-center gap-2 block"><i className="fa-solid fa-clock text-gold" /> Open 24/7/365</span>
                </div>
              </div>

              {/* Chat action layout */}
              <a
                href="https://wa.me/+971585240247"
                className="mt-6 flex items-center gap-2 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/30 hover:border-emerald-500 text-white font-accent text-[10px] font-bold tracking-widest uppercase transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-lg text-emerald-400 group-hover:text-white" /> WHATSAPP CHAT
              </a>
            </div>

          </div>

          {/* Bottom Copyright Block */}
          <div className="mt-16 pt-8 border-t border-neutral-900 text-center select-none">
            <p className="font-sans text-[11px] text-neutral-500">
              &copy; {new Date().getFullYear()} 247 Gym – The Fitness District, Oud Metha. Crafted with excellence for premium performance. All rights reserved.
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING STICKY WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-40 group">
        <a
          href="https://wa.me/+971585240247"
          target="_blank"
          rel="noreferrer"
          className="whatsapp-upgraded relative w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl duration-300 block cursor-pointer select-none"
          aria-label="Chat with support staff on WhatsApp"
        >
          {/* Pulsing ring visual */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] pulse-ring pointer-events-none" />
          <i className="fa-brands fa-whatsapp animate-bounce-slow" />
        </a>
        
        {/* Tooltip on hovering floating block */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-neutral-900 text-white font-accent text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg border border-gold/15 whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat With Us
        </span>
      </div>

      {/* LEAD CONSULTATION POPUP MODAL (Triggers via Join Now, Trial claims or automatically after 8s) */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all duration-300 px-4 ${isModalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div
          className={`bg-neutral-900 border-2 border-gold rounded-2xl w-full max-w-lg shadow-[0_20px_50px_rgba(201,168,76,0.3)] relative transition-all duration-300 ${isModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}`}
          role="dialog"
          aria-modal="true"
        >
          
          <button
            onClick={handleDismissModal}
            className="absolute top-4 right-4 text-neutral-400 hover:text-gold text-2xl focus:outline-none cursor-pointer p-1"
            aria-label="Close modal window"
          >
            <i className="fa-solid fa-xmark" />
          </button>

          <div className="p-8">
            <div className="text-center mb-6">
              <span className="font-accent text-[10px] bg-gold/15 text-gold py-1 px-3 border border-gold/25 rounded font-bold uppercase tracking-widest inline-block select-none animate-pulse">
                🎯 LIMITED TIME OFFER
              </span>
              <h2 className="mt-3 font-bebas text-3xl md:text-4xl text-white tracking-wide">FREE FITNESS CONSULTATION</h2>
              <p className="mt-2 text-neutral-400 font-sans text-xs">Claim your free 1-on-1 session with a certified personal master trainer. No commitments required.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="flex flex-col gap-1">
                <label htmlFor="modal-name" className="font-accent text-[11px] font-bold text-gold uppercase tracking-widest block">Your Full Name *</label>
                <input
                  type="text"
                  id="modal-name"
                  required
                  placeholder="e.g. Sheryl Mathew"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-black text-white font-sans text-sm border border-gold/25 focus:border-gold rounded-lg px-4 py-3 outline-none transition-colors placeholder:text-neutral-700"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="modal-phone" className="font-accent text-[11px] font-bold text-gold uppercase tracking-widest block">Your Phone Number *</label>
                <input
                  type="tel"
                  id="modal-phone"
                  required
                  placeholder="+971 58 524 0247"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-black text-white font-sans text-sm border border-gold/25 focus:border-gold rounded-lg px-4 py-3 outline-none transition-colors placeholder:text-neutral-700"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="modal-goal" className="font-accent text-[11px] font-bold text-gold uppercase tracking-widest block">Your Fitness Goal *</label>
                <select
                  id="modal-goal"
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="bg-black border border-gold/25 focus:border-gold text-white font-sans text-sm rounded-lg px-4 py-3 outline-none transition-colors cursor-pointer"
                >
                  <option value="Weight Loss">Weight Loss Overhaul</option>
                  <option value="Muscle Building">Muscle Building Hypertrophy</option>
                  <option value="General Fitness">General Active Toning</option>
                  <option value="Martial Arts">Combat Martial Arts</option>
                  <option value="Personal Training">1-on-1 Personal Training</option>
                  <option value="Body Transformation">Body Transformation Overhaul</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="modal-plan" className="font-accent text-[11px] font-bold text-gold uppercase tracking-widest block">Selected Membership Plan *</label>
                <select
                  id="modal-plan"
                  value={formData.membershipOption}
                  onChange={(e) => setFormData({ ...formData, membershipOption: e.target.value })}
                  className="bg-black border border-gold/25 focus:border-gold text-white font-sans text-sm rounded-lg px-4 py-3 outline-none transition-colors cursor-pointer"
                >
                  <option value="Basic Plan">Basic Plan (AED 199/m)</option>
                  <option value="Premium Plan">Premium Plan (AED 349/m)</option>
                  <option value="Elite Plan">Elite Plan (AED 699/m)</option>
                  <option value="Free Trial Only">Free Trial Session Only</option>
                </select>
              </div>

              <button
                type="submit"
                id="modal-submit-cta"
                className="mt-6 w-full py-4 bg-gold hover:bg-gold-light text-black font-accent font-bold tracking-widest text-xs transition-all uppercase cursor-pointer shadow-lg"
              >
                CLAIM MY FREE SESSION
              </button>

            </form>
          </div>

        </div>
      </div>

      {/* TOAST SUCCESS NOTIFICATION */}
      <div className={`fixed bottom-6 right-6 z-50 bg-[#0A0A0A] border-2 border-gold text-white p-5 rounded-xl shadow-[0_10px_30px_rgba(201,168,76,0.3)] transition-all duration-300 flex items-center gap-3 ${showToast ? "opacity-100 translate-y-0 translate-x-0" : "opacity-0 translate-y-4 translate-x-4 pointer-events-none"}`}>
        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold">
          <i className="fa-solid fa-check" />
        </div>
        <div>
          <h4 className="font-accent text-xs font-bold text-white uppercase tracking-wider">Success Registered</h4>
          <p className="font-sans text-[11px] text-neutral-400 leading-tight">{toastMessage || "Request Received!"}</p>
        </div>
      </div>

    </div>
  );
}
