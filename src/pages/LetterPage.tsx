import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";

const LetterPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-romantic-deep py-8">
      <FloatingHearts count={15} />

      <div className="relative z-10 flex flex-col items-center gap-6 px-4 w-full max-w-2xl">
        {/* Letter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="w-[90%] md:w-[80%] relative"
        >
          <div className="rounded-2xl bg-gradient-to-b from-card/95 to-card/85 p-6 md:p-10 shadow-glow-pink backdrop-blur-sm border border-primary/20">
            {/* Lines */}
            <div className="absolute inset-6 md:inset-10 pointer-events-none">
              {[...Array(18)].map((_, i) => (
                <div
                  key={i}
                  className="border-b border-primary/8"
                  style={{ height: "28px" }}
                />
              ))}
            </div>

            {/* Red margin line */}
            <div className="absolute left-10 md:left-14 top-6 md:top-10 bottom-6 md:bottom-10 border-l-2 border-heart-red/20 pointer-events-none" />

            <div className="relative z-10 pl-4 md:pl-6">
              <h2 className="font-romantic text-2xl md:text-4xl font-bold text-primary mb-6 text-center">
                My Love ❤️
              </h2>

              <div className="font-body text-sm md:text-base text-foreground leading-[28px] space-y-4">
                <p>
                  From the very first moment I saw you, something inside me changed. Your smile became my favorite sight, your laugh became my favorite sound, and being with you became my favorite feeling in this whole world.♥️
                </p>
                <p>
                  Every day with you feels like a blessing I never want to take for granted. You make the ordinary feel extraordinary, and even the simplest moments with you become memories I cherish forever.♥️
                </p>
                <p>
                  I know I'm not perfect, and I know I make mistakes. But I promise you this — I will never stop trying to be better for you. You deserve the world, and I want to spend every day proving that to you.♥️
                </p>
                <p>
                  Thank you for being you. Thank you for your patience, your love, your beautiful heart. You are the most amazing person I've ever known, and I'm so lucky to have you in my life. ♥️
                </p>
                <p className="text-center font-semibold text-primary text-base md:text-lg mt-6">
                  I love you more than words could ever say. ♥️
                </p>
                <p className="text-right font-romantic text-lg md:text-xl text-primary mt-4">
                  Forever Yours ❤️
                </p>
              </div>
            </div>
          </div>

          {/* Decorative hearts */}
          <motion.div
            className="absolute -top-4 -right-4 text-3xl"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💕
          </motion.div>
          <motion.div
            className="absolute -bottom-3 -left-3 text-2xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          >
            ❤️
          </motion.div>
        </motion.div>

        {/* Back button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/yes")}
          className="rounded-full border-2 border-heart-pink/40 bg-heart-pink/20 px-6 py-2 font-body text-sm font-semibold text-romantic-deep-fg transition-all hover:bg-heart-pink/40"
        >
          ← Back
        </motion.button>
      </div>
    </div>
  );
};

export default LetterPage;
