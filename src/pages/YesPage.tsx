import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CuteCharacter from "@/components/CuteCharacter";
import FloatingHearts from "@/components/FloatingHearts";

const YesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-romantic-deep">
      <FloatingHearts count={30} />

      {/* Glowing background hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl md:text-6xl glow-heart"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 px-4">
        {/* Character laying with rose */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", duration: 1 }}
        >
          <CuteCharacter variant="laying" className="w-64 h-36 md:w-80 md:h-44" />
        </motion.div>

        {/* Celebration text */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5, bounce: 0.5 }}
          className="text-center"
        >
          <h1 className="font-romantic text-3xl md:text-5xl font-bold text-romantic-deep-fg glow-heart leading-tight">
            OMG, YOU SAID YESSSSSSSSSSSS!!!!!!!!!!!!!!!!!
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-3 font-romantic text-2xl md:text-3xl text-heart-pink"
          >
            I LOVE YOU SOOOOO MUCHHHHHH 🫶
          </motion.p>
        </motion.div>

        {/* Three thumbnails */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-8 flex flex-col md:flex-row gap-6"
        >
          {/* Photo Thumbnail */}
          <motion.div
            whileHover={{ scale: 1.12, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/photos")}
            className="group cursor-pointer flex flex-col items-center gap-3"
          >
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-heart-pink/40 to-heart-red/40 border-2 border-heart-pink/60 flex items-center justify-center shadow-glow-pink transition-all group-hover:shadow-glow-red overflow-hidden">
              <motion.div
                className="text-6xl"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                📸
              </motion.div>
              <motion.div
                className="absolute top-2 right-2 text-2xl"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                ❤️
              </motion.div>
              <motion.div
                className="absolute bottom-2 left-2 text-lg"
                animate={{ scale: [1, 1.3, 1], rotate: [0, 15, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                💕
              </motion.div>
            </div>
            <p className="font-romantic text-base font-bold text-romantic-deep-fg">Photos 💖</p>
          </motion.div>

          {/* Letter Thumbnail */}
          <motion.div
            whileHover={{ scale: 1.12, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/letter")}
            className="group cursor-pointer flex flex-col items-center gap-3"
          >
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-romantic-deep-fg/15 to-romantic-deep-fg/5 border-2 border-romantic-deep-fg/40 flex items-center justify-center shadow-glow-pink transition-all group-hover:shadow-glow-red overflow-hidden">
              {/* Envelope */}
              <motion.div
                className="text-6xl"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                ✉️
              </motion.div>
              <motion.div
                className="absolute -top-1 left-1/2 -translate-x-1/2 text-2xl"
                animate={{ y: [0, -10, 0], scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💕
              </motion.div>
              <motion.div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xl"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ❤️
              </motion.div>
            </div>
            <p className="font-romantic text-base font-bold text-romantic-deep-fg">Letter 💌</p>
          </motion.div>

          {/* Gift Thumbnail */}
          <motion.div
            whileHover={{ scale: 1.12, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/gift")}
            className="group cursor-pointer flex flex-col items-center gap-3"
          >
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-heart-red/40 to-heart-pink/30 border-2 border-heart-red/60 flex items-center justify-center shadow-glow-red transition-all group-hover:shadow-glow-pink overflow-hidden">
              <motion.div
                className="text-6xl"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                🎁
              </motion.div>
              <motion.div
                className="absolute top-2 left-2 text-lg"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              >
                🎀
              </motion.div>
              <motion.div
                className="absolute bottom-2 right-2 text-lg"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                ✨
              </motion.div>
            </div>
            <p className="font-romantic text-base font-bold text-romantic-deep-fg">Gift 🎀</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default YesPage;
