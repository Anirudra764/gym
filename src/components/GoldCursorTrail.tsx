import React, { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function GoldCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<Point>({ x: 0, y: 0 });
  const historyRef = useRef<Point[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const lastHoveredEl = useRef<HTMLElement | null>(null);
  const isFinePointerRef = useRef<boolean>(true);

  useEffect(() => {
    // Check if the current device has a fine pointer (like a mouse) to prevent rendering on touchscreens
    const mediaQuery = window.matchMedia("(pointer: fine)");
    isFinePointerRef.current = mediaQuery.matches;

    const handleMediaChange = (e: MediaQueryListEvent) => {
      isFinePointerRef.current = e.matches;
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    }

    if (!isFinePointerRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Color palette for brand energetic look (Hot Red, Electric Blue, Violet Purple, Pure White)
    const brandGradients = [
      "rgba(232, 38, 74, ",   // Hot Red
      "rgba(30, 111, 217, ",  // Electric Blue
      "rgba(123, 53, 193, ",  // Violet Purple
      "rgba(255, 255, 255, "  // Pure White
    ];

    // Create explosion function
    const createExplosion = (x: number, y: number, count = 22) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4.5;
        const radius = 1.5 + Math.random() * 3;
        const color = brandGradients[Math.floor(Math.random() * brandGradients.length)];
        
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius,
          color,
          alpha: 1.0,
          decay: 0.02 + Math.random() * 0.035, // will fade in about 30 - 50 frames
        });
      }
    };

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Push a new location into history
      historyRef.current.unshift({ x: e.clientX, y: e.clientY });

      // Constrain history size to keep exactly the described trail length (10 dots)
      if (historyRef.current.length > 10) {
        historyRef.current.pop();
      }
    };

    // Trigger explosive burst on click as well for extreme interactivity
    const handleMouseClick = (e: MouseEvent) => {
      createExplosion(e.clientX, e.clientY, 32);
    };

    // Listen for hovering over interactive items
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Detect buttons, anchors, inputs, or anything styling pointer cursor
      const interactiveEl = target.closest("button") || 
                            target.closest("a") || 
                            target.closest("[role='button']") || 
                            target.closest("input") || 
                            target.closest("select") || 
                            target.closest("textarea") ||
                            target.closest(".interactive-hover") ||
                            (window.getComputedStyle(target).cursor === "pointer" ? target : null);

      if (interactiveEl) {
        if (lastHoveredEl.current !== interactiveEl) {
          lastHoveredEl.current = interactiveEl as HTMLElement;
          // Spawn vibrant golden particle blast on enter!
          createExplosion(mouseRef.current.x, mouseRef.current.y, 18);
        }
      } else {
        lastHoveredEl.current = null;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleMouseClick);
    window.addEventListener("mouseover", handleMouseOver);

    // Physics update and render Loop
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isFinePointerRef.current) {
        animationFrameId = requestAnimationFrame(update);
        return;
      }

      // 1. Draw the 10 Gold dots energy trail
      const history = historyRef.current;
      if (history.length > 0) {
        // If mouse is stationary, slowly decay trail or pull items together
        if (history.length > 1) {
          for (let i = 1; i < history.length; i++) {
            // Soft interpolation to pull stationary dots together towards primary coordinate
            history[i].x += (history[i - 1].x - history[i].x) * 0.28;
            history[i].y += (history[i - 1].y - history[i].y) * 0.28;
          }
        }

        // Draw dots from oldest to newest so core sits on top
        for (let i = history.length - 1; i >= 0; i--) {
          const pt = history[i];
          const index = history.length - 1 - i; // 0 (oldest) to 9 (newest)
          
          // Calculate fading properties
          const alpha = (i === 0) ? 0.95 : Math.max(0.05, 0.8 * (1 - i / history.length));
          const size = Math.max(1, 5.5 * (1 - i / history.length));

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, size, 0, Math.PI * 2);
          
          // Outer brand glowing halo for top elements
          if (i < 3) {
            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(232, 38, 74, 0.8)";
          } else if (i < 7) {
            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(30, 111, 217, 0.8)";
          } else {
            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(123, 53, 193, 0.8)";
          }

          // Cycle gradients based on index: Red -> Blue -> Purple
          let colorString = "232, 38, 74"; // Default Red
          if (i === 0) {
            colorString = "255, 255, 255"; // White tip
          } else if (i < 4) {
            colorString = "232, 38, 74";   // Hot Red
          } else if (i < 7) {
            colorString = "30, 111, 217";  // Electric Blue
          } else {
            colorString = "123, 53, 193";  // Violet Purple
          }

          ctx.fillStyle = `rgba(${colorString}, ${alpha})`;
          ctx.fill();
        }
        
        // Reset shadow effects
        ctx.shadowBlur = 0;
      }

      // 2. Drive & Draw active explosive particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        
        // Apply air resistance / slowing dynamic
        p.vx *= 0.94;
        p.vy *= 0.94;
        
        // Decay parameters
        p.alpha -= p.decay;
        p.radius *= 0.96;

        if (p.alpha <= 0 || p.radius < 0.2) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Dynamic glow on flying sparkles
        if (p.alpha > 0.4) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color + "0.6)";
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.fill();
      }
      
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleMouseClick);
      window.removeEventListener("mouseover", handleMouseOver);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-90 select-none mix-blend-screen hidden lg:block"
      style={{ backfaceVisibility: "hidden" }}
    />
  );
}
