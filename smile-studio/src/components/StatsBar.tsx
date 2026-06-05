"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

function useCountUp(end: number, duration = 2200) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let frame: number;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, end, duration]);

  return { count, ref };
}

const stats = [
  { end: 12000, suffix: "+", label: "Pacientes tratados", prefix: "" },
  { end: 98, suffix: "%", label: "Satisfacción garantizada", prefix: "" },
  { end: 15, suffix: "", label: "Años en el barrio", prefix: "" },
  { end: 24, suffix: "h", label: "Respuesta garantizada", prefix: "" },
];

function StatItem({
  end,
  suffix,
  prefix,
  label,
  delay,
}: {
  end: number;
  suffix: string;
  prefix: string;
  label: string;
  delay: number;
}) {
  const { count, ref } = useCountUp(end);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay }}
      className="text-center px-6 py-2"
    >
      <p className="font-serif text-5xl md:text-6xl text-[#1A1A1A] tracking-tight">
        {prefix}
        {end >= 1000 ? count.toLocaleString("es-ES") : count}
        {suffix}
      </p>
      <p className="text-sm text-[#6B6B6B] mt-2 tracking-wide">{label}</p>
    </motion.div>
  );
}

export default function StatsBar() {
  return (
    <section className="py-20 bg-white border-y border-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-100">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
