import { motion } from "framer-motion";

interface CuteCharacterProps {
  variant?: "holding" | "laying" | "sad" | "camera";
  className?: string;
}

const CuteCharacter = ({ variant = "holding", className = "" }: CuteCharacterProps) => {
  if (variant === "holding") {
    return (
      <svg viewBox="0 0 200 220" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Flower on head - bigger & prettier */}
        <circle cx="108" cy="25" r="8" fill="hsl(345, 80%, 65%)" />
        <circle cx="92" cy="25" r="8" fill="hsl(340, 70%, 75%)" />
        <circle cx="100" cy="18" r="8" fill="hsl(345, 85%, 60%)" />
        <circle cx="100" cy="32" r="8" fill="hsl(350, 75%, 70%)" />
        <circle cx="100" cy="25" r="5" fill="hsl(50, 90%, 65%)" />
        <line x1="100" y1="33" x2="100" y2="52" stroke="hsl(120, 45%, 45%)" strokeWidth="2.5" />
        {/* Leaf */}
        <ellipse cx="106" cy="43" rx="5" ry="3" fill="hsl(120, 45%, 50%)" transform="rotate(30 106 43)" />

        {/* Body - rounder & cuter */}
        <ellipse cx="100" cy="102" rx="58" ry="52" fill="hsl(150, 45%, 87%)" stroke="hsl(0,0%,20%)" strokeWidth="2.5" />
        {/* Body shine */}
        <ellipse cx="80" cy="80" rx="15" ry="10" fill="hsl(150, 50%, 92%)" opacity="0.5" />

        {/* Eyes - bigger & sparklier */}
        <circle cx="80" cy="86" r="6" fill="hsl(0,0%,10%)" />
        <circle cx="120" cy="86" r="6" fill="hsl(0,0%,10%)" />
        <circle cx="82" cy="83" r="2.5" fill="hsl(0,0%,100%)" />
        <circle cx="122" cy="83" r="2.5" fill="hsl(0,0%,100%)" />
        <circle cx="78" cy="87" r="1" fill="hsl(0,0%,100%)" />
        <circle cx="118" cy="87" r="1" fill="hsl(0,0%,100%)" />

        {/* Smile - bigger */}
        <path d="M 85 102 Q 100 120 115 102" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Blush - more visible */}
        <ellipse cx="68" cy="100" rx="10" ry="6" fill="hsl(345, 80%, 80%)" opacity="0.7" />
        <ellipse cx="132" cy="100" rx="10" ry="6" fill="hsl(345, 80%, 80%)" opacity="0.7" />

        {/* Sparkles around */}
        <text x="145" y="65" fontSize="10" opacity="0.8">✨</text>
        <text x="42" y="70" fontSize="8" opacity="0.6">✨</text>

        {/* Arms holding sign area */}
        <line x1="45" y1="108" x2="25" y2="135" stroke="hsl(0,0%,20%)" strokeWidth="3" strokeLinecap="round" />
        <line x1="155" y1="108" x2="175" y2="135" stroke="hsl(0,0%,20%)" strokeWidth="3" strokeLinecap="round" />
        {/* Little hands */}
        <circle cx="23" cy="137" r="4" fill="hsl(150, 45%, 87%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />
        <circle cx="177" cy="137" r="4" fill="hsl(150, 45%, 87%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />

        {/* Legs */}
        <line x1="80" y1="152" x2="74" y2="185" stroke="hsl(0,0%,20%)" strokeWidth="3" strokeLinecap="round" />
        <line x1="120" y1="152" x2="126" y2="185" stroke="hsl(0,0%,20%)" strokeWidth="3" strokeLinecap="round" />

        {/* Feet - rounder */}
        <ellipse cx="71" cy="188" rx="9" ry="5" fill="hsl(0,0%,20%)" />
        <ellipse cx="129" cy="188" rx="9" ry="5" fill="hsl(0,0%,20%)" />
      </svg>
    );
  }

  if (variant === "laying") {
    return (
      <svg viewBox="0 0 300 160" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Body laying sideways */}
        <ellipse cx="160" cy="100" rx="55" ry="45" fill="hsl(150, 40%, 85%)" stroke="hsl(0,0%,20%)" strokeWidth="2.5" />

        {/* Flower on head */}
        <circle cx="165" cy="52" r="5" fill="hsl(345, 80%, 65%)" />
        <circle cx="157" cy="52" r="5" fill="hsl(340, 70%, 75%)" />
        <circle cx="161" cy="47" r="5" fill="hsl(345, 80%, 60%)" />
        <circle cx="161" cy="57" r="5" fill="hsl(350, 75%, 70%)" />
        <circle cx="161" cy="52" r="3.5" fill="hsl(50, 90%, 60%)" />

        {/* Eyes - dreamy */}
        <circle cx="143" cy="88" r="4" fill="hsl(0,0%,15%)" />
        <circle cx="175" cy="88" r="4" fill="hsl(0,0%,15%)" />
        <circle cx="144" cy="86" r="1.5" fill="hsl(0,0%,100%)" />
        <circle cx="176" cy="86" r="1.5" fill="hsl(0,0%,100%)" />

        {/* Hearts in eyes */}
        <text x="140" y="82" fontSize="8" fill="hsl(345, 80%, 55%)">♥</text>
        <text x="172" y="82" fontSize="8" fill="hsl(345, 80%, 55%)">♥</text>

        {/* Happy smile */}
        <path d="M 148 103 Q 160 118 172 103" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="2" strokeLinecap="round" />

        {/* Blush */}
        <ellipse cx="133" cy="100" rx="8" ry="5" fill="hsl(345, 80%, 80%)" opacity="0.6" />
        <ellipse cx="187" cy="100" rx="8" ry="5" fill="hsl(345, 80%, 80%)" opacity="0.6" />

        {/* Elbow support arm */}
        <line x1="108" y1="110" x2="80" y2="140" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="80" y1="140" x2="85" y2="115" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Hand on face */}
        <circle cx="85" cy="112" r="5" fill="hsl(150, 40%, 85%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />

        {/* Other arm holding rose */}
        <line x1="212" y1="100" x2="240" y2="85" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rose */}
        <circle cx="248" cy="80" r="7" fill="hsl(0, 75%, 50%)" />
        <circle cx="244" cy="76" r="5" fill="hsl(345, 80%, 55%)" />
        <circle cx="252" cy="76" r="5" fill="hsl(0, 65%, 45%)" />
        <line x1="248" y1="87" x2="248" y2="100" stroke="hsl(120, 40%, 40%)" strokeWidth="2" />
        <ellipse cx="244" cy="95" rx="4" ry="2" fill="hsl(120, 40%, 50%)" transform="rotate(-30 244 95)" />

        {/* Legs */}
        <line x1="130" y1="142" x2="110" y2="155" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="190" y1="142" x2="210" y2="155" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="107" cy="157" rx="6" ry="3" fill="hsl(0,0%,20%)" />
        <ellipse cx="213" cy="157" rx="6" ry="3" fill="hsl(0,0%,20%)" />
      </svg>
    );
  }

  if (variant === "sad") {
    return (
      <svg viewBox="0 0 200 220" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Flower drooping */}
        <circle cx="105" cy="30" r="5" fill="hsl(345, 40%, 65%)" opacity="0.7" />
        <circle cx="95" cy="30" r="5" fill="hsl(340, 40%, 70%)" opacity="0.7" />
        <circle cx="100" cy="25" r="5" fill="hsl(345, 40%, 60%)" opacity="0.7" />
        <circle cx="100" cy="28" r="3" fill="hsl(50, 60%, 55%)" />
        <line x1="100" y1="35" x2="100" y2="50" stroke="hsl(120, 30%, 45%)" strokeWidth="2" />

        {/* Body */}
        <ellipse cx="100" cy="100" rx="55" ry="50" fill="hsl(150, 30%, 85%)" stroke="hsl(0,0%,20%)" strokeWidth="2.5" />

        {/* Sad eyes */}
        <circle cx="82" cy="88" r="4" fill="hsl(0,0%,15%)" />
        <circle cx="118" cy="88" r="4" fill="hsl(0,0%,15%)" />
        <circle cx="83" cy="86" r="1.5" fill="hsl(0,0%,100%)" />
        <circle cx="119" cy="86" r="1.5" fill="hsl(0,0%,100%)" />

        {/* Tear */}
        <ellipse cx="78" cy="98" rx="2" ry="3" fill="hsl(200, 70%, 70%)" opacity="0.8" />

        {/* Sad mouth */}
        <path d="M 88 110 Q 100 98 112 110" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="2" strokeLinecap="round" />

        {/* Arms hanging down */}
        <line x1="48" y1="105" x2="35" y2="145" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="152" y1="105" x2="165" y2="145" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Legs */}
        <line x1="80" y1="148" x2="75" y2="180" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="120" y1="148" x2="125" y2="180" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="72" cy="183" rx="8" ry="4" fill="hsl(0,0%,20%)" />
        <ellipse cx="128" cy="183" rx="8" ry="4" fill="hsl(0,0%,20%)" />
      </svg>
    );
  }

  if (variant === "camera") {
    return (
      <svg viewBox="0 0 200 220" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Flower on head */}
        <circle cx="105" cy="28" r="6" fill="hsl(345, 80%, 65%)" />
        <circle cx="95" cy="28" r="6" fill="hsl(340, 70%, 75%)" />
        <circle cx="100" cy="22" r="6" fill="hsl(345, 80%, 60%)" />
        <circle cx="100" cy="28" r="4" fill="hsl(50, 90%, 60%)" />
        <line x1="100" y1="34" x2="100" y2="50" stroke="hsl(120, 40%, 45%)" strokeWidth="2" />

        {/* Body */}
        <ellipse cx="100" cy="100" rx="55" ry="50" fill="hsl(150, 40%, 85%)" stroke="hsl(0,0%,20%)" strokeWidth="2.5" />

        {/* Winking eye */}
        <circle cx="82" cy="85" r="4" fill="hsl(0,0%,15%)" />
        <path d="M 114 85 Q 118 81 122 85" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="83" cy="83" r="1.5" fill="hsl(0,0%,100%)" />

        {/* Smile */}
        <path d="M 88 100 Q 100 115 112 100" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="2" strokeLinecap="round" />

        {/* Blush */}
        <ellipse cx="72" cy="98" rx="8" ry="5" fill="hsl(345, 80%, 80%)" opacity="0.6" />
        <ellipse cx="128" cy="98" rx="8" ry="5" fill="hsl(345, 80%, 80%)" opacity="0.6" />

        {/* Arms holding camera */}
        <line x1="48" y1="100" x2="20" y2="115" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="152" y1="100" x2="40" y2="115" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Camera */}
        <rect x="8" y="108" width="35" height="22" rx="4" fill="hsl(0,0%,30%)" stroke="hsl(0,0%,15%)" strokeWidth="1.5" />
        <circle cx="25" cy="119" r="7" fill="hsl(200, 50%, 40%)" stroke="hsl(0,0%,15%)" strokeWidth="1" />
        <circle cx="25" cy="119" r="4" fill="hsl(200, 60%, 55%)" />
        <rect x="15" y="105" width="12" height="5" rx="2" fill="hsl(0,0%,30%)" stroke="hsl(0,0%,15%)" strokeWidth="1" />
        {/* Flash */}
        <circle cx="37" cy="112" r="2" fill="hsl(50, 90%, 70%)" />

        {/* Legs */}
        <line x1="80" y1="148" x2="75" y2="180" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="120" y1="148" x2="125" y2="180" stroke="hsl(0,0%,20%)" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="72" cy="183" rx="8" ry="4" fill="hsl(0,0%,20%)" />
        <ellipse cx="128" cy="183" rx="8" ry="4" fill="hsl(0,0%,20%)" />
      </svg>
    );
  }

  return null;
};

export default CuteCharacter;
