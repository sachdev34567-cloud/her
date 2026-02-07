import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";

const GiftPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-romantic-deep py-8">
      <FloatingHearts count={20} />

      {/* Glowing hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl md:text-5xl glow-heart"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 2.5 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 px-4 max-w-lg">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-romantic text-4xl md:text-5xl font-bold text-romantic-deep-fg glow-heart">
            Happy Rose Day Darling
          </h1>
          <motion.span
            className="inline-block text-3xl mt-2"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.div>

        {/* Flower bouquet */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", delay: 0.3, bounce: 0.4 }}
          className="text-8xl md:text-9xl"
        >
          💐
        </motion.div>

        {/* Love notes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="w-full space-y-3"
        >
          {[
            "Your Fan Boy Loves You So Much ❤️",
            "You mean world to me, My Love 🫶",
            "Love Your Smile Soooo Muchhhh 🫶",
            "You Are My Everything 💕",
            "Thank you, for being in my life 🫶",
          ].map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.2 }}
              className="rounded-xl border border-heart-pink/30 bg-heart-pink/10 px-5 py-3 text-center backdrop-blur-sm"
            >
              <p className="font-romantic text-lg md:text-xl text-romantic-deep-fg font-semibold">
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Back button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/yes")}
          className="mt-4 rounded-full border-2 border-heart-pink/40 bg-heart-pink/20 px-6 py-2 font-body text-sm font-semibold text-romantic-deep-fg transition-all hover:bg-heart-pink/40"
        >
          ← Back
        </motion.button>
      </div>
    </div>
  );
};

export default GiftPage;
