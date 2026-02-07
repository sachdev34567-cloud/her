import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CuteCharacter from "@/components/CuteCharacter";
import FloatingHearts from "@/components/FloatingHearts";

const NoPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background">
      <FloatingHearts count={10} />

      <div className="relative z-10 flex flex-col items-center gap-6 px-4 max-w-lg">
        {/* Sad character */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <CuteCharacter variant="sad" className="w-36 h-36 md:w-44 md:h-44" />
        </motion.div>

        {/* Sorry letter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative w-full"
        >
          <div className="rounded-2xl border-2 border-primary/30 bg-card/90 p-6 md:p-8 shadow-glow-pink backdrop-blur-sm">
            {/* Letter lines background */}
            <div className="absolute inset-6 md:inset-8 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="border-b border-primary/10"
                  style={{ height: "28px" }}
                />
              ))}
            </div>

            <div className="relative z-10">
              <h2 className="font-romantic text-2xl md:text-3xl font-bold text-primary text-center mb-4">
                I'm Sorry, Disha... 💔
              </h2>

              <div className="font-body text-sm md:text-base text-foreground/80 leading-relaxed space-y-3">
                <p>
                  I know you're mad at me, and I understand why. I was so busy focusing on the bigger problems that I completely overlooked the smaller ones — the ones that actually matter to you the most.
                </p>
                <p>
                  I'm truly sorry for that. I should have paid more attention, listened more carefully, and shown you that even the little things matter to me because <span className="font-semibold text-primary">you</span> matter to me.
                </p>
                <p>
                  I promise I will improve myself. I will work on my mistakes and be the person you deserve. Please forgive me... please smile again. 🥺
                </p>
                <p className="text-center font-semibold text-primary">
                  Please accept my proposal... I really really love you. 🫶❤️
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Will you be my valentine - YES */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-3 mt-2"
        >
          <p className="font-romantic text-xl md:text-2xl text-primary font-bold">
            ❤️ Will you be my Valentine? ❤️
          </p>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            onClick={() => navigate("/yes")}
            className="rounded-full border-2 border-dashed border-primary bg-primary px-10 py-3 font-body text-lg font-bold text-primary-foreground shadow-glow-pink transition-all hover:shadow-glow-red"
          >
            Yes ❤️
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default NoPage;
