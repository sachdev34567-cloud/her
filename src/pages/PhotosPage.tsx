import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CuteCharacter from "@/components/CuteCharacter";
import FloatingHearts from "@/components/FloatingHearts";
import picture1 from "@/assets/picture1.jpeg";
import picture2 from "@/assets/picture2.jpeg";


const PhotosPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background py-8">
      <FloatingHearts count={15} />

      <div className="relative z-10 flex flex-col items-center gap-6 px-4 w-full max-w-4xl">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-romantic text-4xl md:text-6xl font-bold text-gradient-love text-center"
        >
          FOREVER TOGETHER
        </motion.h1>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-full flex flex-col md:flex-row gap-6 items-stretch"
        >
          {/* Left - Photos section */}
          <div className="flex-1 rounded-2xl border-2 border-primary/40 bg-card/80 p-4 md:p-6 shadow-glow-pink backdrop-blur-sm">
  <div className="grid grid-cols-1 gap-4">

    {/* Photo 1 */}
    <div className="relative aspect-[4/3] rounded-xl border-2 border-dashed border-primary/50 bg-secondary/50 overflow-hidden">
      <img
        src={picture1}
        alt="Photo 1"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>

    {/* Photo 2 */}
    <div className="relative aspect-[4/3] rounded-xl border-2 border-dashed border-primary/50 bg-secondary/50 overflow-hidden">
      <img
        src={picture2}
        alt="Photo 2"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>

  </div>
</div>

          {/* Right - Note section */}
<div className="flex-1 relative">
  {/* Red heart top-left */}
  <motion.div
    className="absolute -top-3 -left-3 text-2xl z-20"
    animate={{ scale: [1, 1.3, 1] }}
    transition={{ duration: 1.5, repeat: Infinity }}
  >
    ❤️
  </motion.div>

  <div className="relative rounded-2xl border-2 border-primary/20 bg-card/90 p-5 md:p-6 shadow-glow-pink backdrop-blur-sm h-[220px]">
    {/* Spiral notebook lines */}
    <div className="absolute inset-5 md:inset-6 pointer-events-none">
      {[...Array(7)].map((_, i) => (
        <div
          key={i}
          className="border-b border-primary/10"
          style={{ height: "26px" }}
        />
      ))}
    </div>

    {/* Spiral dots */}
    <div className="absolute left-1 top-5 bottom-5 flex flex-col gap-[22px] pointer-events-none">
      {[...Array(7)].map((_, i) => (
        <div key={i} className="w-2 h-2 rounded-full bg-primary/20" />
      ))}
    </div>

    <div className="relative z-10 pl-4">
      <p className="font-body text-sm md:text-base text-foreground/80 leading-relaxed italic">
        Your smile is my weakness. It melts my heart instantly — and I swear I love you more every day. ♥️♥️♥️
      </p>
    </div>
  </div>
</div>
        </motion.div>

        {/* Character with camera - bottom left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="self-start"
        >
          <CuteCharacter variant="camera" className="w-28 h-28 md:w-36 md:h-36" />
        </motion.div>

        {/* Back button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/yes")}
          className="rounded-full border-2 border-primary/40 bg-secondary px-6 py-2 font-body text-sm font-semibold text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
        >
          ← Back
        </motion.button>
      </div>
    </div>
  );
};

export default PhotosPage;
