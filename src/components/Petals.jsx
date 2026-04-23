import { motion } from "framer-motion";

const petalCount = 14;

export default function Petals() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {Array.from({ length: petalCount }).map((_, i) => {
        const left = (i / petalCount) * 100 + Math.random() * 5;
        const duration = 18 + Math.random() * 16;
        const delay = -Math.random() * duration;
        const scale = 0.6 + Math.random() * 0.7;
        return (
          <motion.span
            key={i}
            className="absolute -top-10 block"
            style={{
              left: `${left}%`,
              width: 14 * scale,
              height: 14 * scale,
              borderRadius: "65% 35% 65% 35% / 35% 65% 35% 65%",
              background:
                "radial-gradient(circle at 30% 30%, #ffbcce, #f7a4bd 60%, transparent 70%)",
              opacity: 0.55,
              filter: "blur(.3px)",
            }}
            animate={{
              y: ["0vh", "120vh"],
              x: [0, 60, -30],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
