"use client";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const onMouseMove = useCallback((e: MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
  }, []);

  const onMouseOver = useCallback((e: MouseEvent) => {
    const el = (e.target as HTMLElement).closest("a, button, [data-cursor]");
    setIsHovered(!!el);
  }, []);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse)
    if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
      setIsEnabled(true);
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseover", onMouseOver, { passive: true });
      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseover", onMouseOver);
      };
    }
  }, [onMouseMove, onMouseOver]);

  if (!isEnabled) return null;

  const size = isHovered ? 44 : 14;

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] rounded-full bg-white mix-blend-difference"
      animate={{
        x: pos.x - size / 2,
        y: pos.y - size / 2,
        width: size,
        height: size,
      }}
      transition={{
        type: "spring",
        stiffness: 600,
        damping: 38,
        mass: 0.28,
      }}
    />
  );
}
