"use client";

import { useEffect, useRef } from "react";

export default function CursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Hide default cursor on body
    document.body.style.cursor = 'none';

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; life: number; color: string }[] = [];
    let mouse = { x: -100, y: -100 };
    let isMoving = false;
    let timeout: NodeJS.Timeout;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const colors = [
      "rgba(99, 102, 241, ", // Indigo
      "rgba(253, 224, 71, ", // Yellow
      "rgba(255, 255, 255, " // White
    ];

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      isMoving = true;

      // Spawn particles
      for (let i = 0; i < 2; i++) {
        const colorPrefix = colors[Math.floor(Math.random() * colors.length)];
        particles.push({
          x: mouse.x,
          y: mouse.y,
          size: Math.random() * 4 + 1,
          speedX: (Math.random() - 0.5) * 2,
          speedY: (Math.random() - 0.5) * 2,
          life: 1, // Opacity limit
          color: colorPrefix
        });
      }

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        isMoving = false;
      }, 50);
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Ensure link hover resets cursor
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('button') || target.closest('a')) {
        document.body.style.cursor = 'none'; // We'll manage the hover state via canvas
      } else {
        document.body.style.cursor = 'none';
      }
    };
    window.addEventListener("mouseover", handleMouseOver);

    let hoverScale = 1;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.life -= 0.015; // Fade out speed
        
        ctx.fillStyle = `${p.color}${p.life})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }

      // Draw main cursor
      if (mouse.x > 0 && mouse.y > 0) {
        ctx.fillStyle = "rgba(255, 255, 255, 1)";
        ctx.beginPath();
        // Slightly larger outline
        ctx.arc(mouse.x, mouse.y, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner dot
        ctx.fillStyle = "rgba(99, 102, 241, 1)";
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.body.style.cursor = 'auto'; // restore
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: "difference" }}
    />
  );
}
