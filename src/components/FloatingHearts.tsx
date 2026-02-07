import { useMemo } from "react";
import { motion } from "framer-motion";

const FloatingHearts = ({ count = 20, className = "" }: { count?: number; className?: string }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 8,
      size: 12 + Math.random() * 24,
      opacity: 0.3 + Math.random() * 0.5,
      emoji: Math.random() > 0.5 ? "❤️" : "💕",
    }));
  }, [count]);

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 0 }}>
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            top: "-5%",
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360],
            x: [0, Math.sin(heart.id) * 30],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
