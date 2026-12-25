import { useEffect, type RefObject } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  radius: number;
  green: number;
  blue: number;
}

const useMouseHoverAnimation = (canvasRef: RefObject<HTMLCanvasElement>) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const particles: Particle[] = Array.from({ length: 500 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, alpha: 0, life: 0,
      radius: Math.random() * 5, green: 255, blue: 255,
    }));
    const mouse = { x: 0, y: 0, moved: false };
    const idle = { x: width / 2, y: height / 2, vx: 0, vy: 0 };
    let targetX = 0;
    let targetY = height / 2;
    let particleIndex = 0;
    let frame = 0;

    const spawn = (target: { x: number; y: number }) => {
      targetX += (target.x - targetX) * 0.2;
      targetY += (target.y - targetY) * 0.2;
      const particle = particles[particleIndex];
      particle.x = targetX;
      particle.y = targetY;
      particle.vx = Math.random() * 4 - 1;
      particle.vy = Math.random() * 4 - 1;
      particle.life = 150;
      particle.alpha = 1;
      particle.green = Math.round(255 * (particle.x / width));
      particle.blue = Math.round(255 * (particle.y / height));
      particle.radius = Math.random() * 5;
      particleIndex = (particleIndex + 1) % particles.length;
    };

    const onMouseMove = (event: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect();
      mouse.x = event.clientX - bounds.left;
      mouse.y = event.clientY - bounds.top;
      mouse.moved = true;
      spawn(mouse);
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);
      if (!mouse.moved) {
        idle.vx = (idle.vx + Math.random() * 4 - 2) * 0.98;
        idle.vy = (idle.vy + Math.random() * 4 - 2) * 0.98;
        idle.x = Math.max(0, Math.min(width, idle.x + idle.vx));
        idle.y = Math.max(0, Math.min(height, idle.y + idle.vy));
        spawn(idle);
      }

      particles.forEach((particle) => {
        if (particle.life > 0) {
          particle.life -= 2;
          if (particle.life < 50) {
            particle.vx = (particle.vx + Math.random() * 4 - 2) * 0.9;
            particle.vy = (particle.vy + Math.random() * 4 - 2) * 0.9;
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.alpha = particle.life / 50;
          }
        }
        context.beginPath();
        context.fillStyle = `rgba(255, ${particle.green}, ${particle.blue}, ${particle.alpha})`;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      frame = window.requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', onMouseMove);
    frame = window.requestAnimationFrame(animate);
    return () => {
      canvas.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(frame);
    };
  }, [canvasRef]);
};

export default useMouseHoverAnimation;
