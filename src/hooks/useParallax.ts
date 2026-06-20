import { useEffect } from 'react';
import { useMotionValue, useSpring, useTransform } from 'motion/react';

export function useParallax() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 400 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Background moves slightly opposite to mouse
  const bgX = useTransform(smoothMouseX, [-0.5, 0.5], ['2%', '-2%']);
  const bgY = useTransform(smoothMouseY, [-0.5, 0.5], ['2%', '-2%']);

  // Character moves more noticeably
  const charX = useTransform(smoothMouseX, [-0.5, 0.5], ['-3%', '3%']);
  const charY = useTransform(smoothMouseY, [-0.5, 0.5], ['-3%', '3%']);

  // UI moves slightly with mouse
  const uiX = useTransform(smoothMouseX, [-0.5, 0.5], ['-1%', '1%']);
  const uiY = useTransform(smoothMouseY, [-0.5, 0.5], ['-1%', '1%']);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -0.5 to 0.5
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return { bgX, bgY, charX, charY, uiX, uiY };
}
