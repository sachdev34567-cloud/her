import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CuteCharacter from "@/components/CuteCharacter";
import FloatingHearts from "@/components/FloatingHearts";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background">
      <FloatingHearts count={25} />

      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Character holding sign */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative"
        >
          <CuteCharacter variant="holding" className="w-56 h-56 md:w-72 md:h-72" />

          {/* Sign / textarea */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-[36%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] md:w-[260px]"
          >
            <div className="rounded-xl border-2 border-foreground/20 bg-secondary/80 px-4 py-4 text-center shadow-glow-pink backdrop-blur-sm">
              <p className="font-romantic text-xl md:text-2xl font-bold text-foreground leading-tight">
                Disha, Will you be my valentine? ❤️
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Big curvy heart arrow pointing to YES */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="-mt-2 mb-1 -ml-16 md:-ml-24"
        >
          <svg width="120" height="100" viewBox="0 0 120 100" className="text-accent">
            {/* Heart shape at the curve */}
            <path
              d="M35 25 C35 15, 25 10, 20 18 C15 10, 5 15, 5 25 C5 38, 20 45, 20 45 C20 45, 35 38, 35 25Z"
              fill="hsl(345, 80%, 55%)"
              opacity="0.9"
            />
            {/* Curvy line coming out of heart going down */}
            <path
              d="M20 45 C25 55, 40 58, 45 65 C50 72, 38 78, 45 85"
              fill="none"
              stroke="hsl(345, 80%, 55%)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Arrow head pointing down-left toward YES */}
            <path
              d="M38 78 L45 87 L52 80"
              fill="none"
              stroke="hsl(345, 80%, 55%)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/yes")}
            className="rounded-full border-2 border-dashed border-primary bg-secondary px-8 py-3 font-body text-lg font-bold text-foreground shadow-glow-pink transition-all hover:bg-primary hover:text-primary-foreground"
          >
            YES
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/no")}
            className="rounded-full border-2 border-dashed border-primary/60 bg-secondary px-8 py-3 font-body text-lg font-bold text-foreground/80 transition-all hover:bg-primary/20"
          >
            NO
          </motion.button>
        </div>
      </div>

      {/* Corner hearts decoration */}
      <div className="absolute top-4 left-4 text-3xl animate-heartbeat">❤️</div>
      <div className="absolute top-4 right-4 text-2xl animate-heartbeat" style={{ animationDelay: "0.3s" }}>💕</div>
      <div className="absolute bottom-4 left-4 text-4xl animate-heartbeat" style={{ animationDelay: "0.6s" }}>💖</div>
      <div className="absolute bottom-4 right-4 text-3xl animate-heartbeat" style={{ animationDelay: "0.9s" }}>❤️</div>
      <div className="absolute top-1/4 left-8 text-xl animate-float">✨</div>
      <div className="absolute top-1/3 right-10 text-xl animate-float" style={{ animationDelay: "1s" }}>✨</div>
    </div>
  );
};

export default Index;
