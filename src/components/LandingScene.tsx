import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LandingSceneProps {
  onPlantGrown: () => void;
}

export function LandingScene({ onPlantGrown }: LandingSceneProps) {
  const [phase, setPhase] = useState<'seed' | 'growing' | 'grown'>('seed');

  const handleSeedTap = () => {
    if (phase !== 'seed') return;
    setPhase('growing');
    setTimeout(() => {
      setPhase('grown');
      onPlantGrown();
    }, 3500);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fdf6f0] via-[#f9e4ec] to-[#f0d4e0]" />
      
      {/* Instruction text */}
      <AnimatePresence>
        {phase === 'seed' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center mb-16"
          >
            <h1 
              className="text-2xl md:text-4xl font-medium tracking-wide"
              style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
            >
              TAP THE SEED TO GROW A PLANT
            </h1>
            <motion.p 
              className="mt-3 text-sm md:text-base opacity-60"
              style={{ fontFamily: "'Lora', serif", color: '#8a5070' }}
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✨ something magical awaits ✨
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Plant SVG Area */}
      <div className="relative z-10 flex flex-col items-center" style={{ minHeight: 400 }}>
        {/* The Plant */}
        <svg viewBox="0 0 200 350" width="240" height="400" className="overflow-visible">
          {/* Stem */}
          {phase !== 'seed' && (
            <motion.path
              d="M100 300 Q98 250 100 200 Q102 150 100 100 Q99 80 100 60"
              stroke="#6a994e"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          )}

          {/* Left branch */}
          {phase !== 'seed' && (
            <motion.path
              d="M100 200 Q70 185 55 160"
              stroke="#6a994e"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeInOut" }}
            />
          )}

          {/* Right branch */}
          {phase !== 'seed' && (
            <motion.path
              d="M100 160 Q130 145 145 120"
              stroke="#6a994e"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1.8, ease: "easeInOut" }}
            />
          )}

          {/* Left branch 2 */}
          {phase !== 'seed' && (
            <motion.path
              d="M100 120 Q65 105 50 85"
              stroke="#6a994e"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 2.0, ease: "easeInOut" }}
            />
          )}

          {/* Leaves */}
          {phase !== 'seed' && (
            <>
              {/* Leaf 1 - left */}
              <motion.ellipse
                cx="48" cy="155" rx="18" ry="10"
                fill="#86c166"
                transform="rotate(-30, 48, 155)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 2.2, duration: 0.6 }}
              />
              {/* Leaf 2 - right */}
              <motion.ellipse
                cx="152" cy="115" rx="18" ry="10"
                fill="#86c166"
                transform="rotate(30, 152, 115)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 2.4, duration: 0.6 }}
              />
              {/* Leaf 3 - left */}
              <motion.ellipse
                cx="44" cy="80" rx="16" ry="9"
                fill="#a7d88e"
                transform="rotate(-25, 44, 80)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 2.6, duration: 0.6 }}
              />
              {/* Leaf 4 - top */}
              <motion.ellipse
                cx="100" cy="52" rx="14" ry="8"
                fill="#86c166"
                transform="rotate(10, 100, 52)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 2.8, duration: 0.6 }}
              />
            </>
          )}

          {/* Heart Fruits */}
          {phase === 'grown' && (
            <>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5, type: 'spring', stiffness: 200 }}
              >
                <path
                  d="M55 195 C55 190, 48 185, 45 190 C42 185, 35 190, 35 195 C35 202, 45 210, 45 210 C45 210, 55 202, 55 195Z"
                  fill="#e8829a"
                  className="cursor-pointer"
                  filter="url(#fruit-glow)"
                />
              </motion.g>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5, type: 'spring', stiffness: 200 }}
              >
                <path
                  d="M160 110 C160 105, 153 100, 150 105 C147 100, 140 105, 140 110 C140 117, 150 125, 150 125 C150 125, 160 117, 160 110Z"
                  fill="#c44569"
                  className="cursor-pointer"
                  filter="url(#fruit-glow)"
                />
              </motion.g>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 200 }}
              >
                <path
                  d="M110 55 C110 50, 103 45, 100 50 C97 45, 90 50, 90 55 C90 62, 100 70, 100 70 C100 70, 110 62, 110 55Z"
                  fill="#f8c8dc"
                  className="cursor-pointer"
                  filter="url(#fruit-glow)"
                />
              </motion.g>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5, type: 'spring', stiffness: 200 }}
              >
                <path
                  d="M52 75 C52 70, 45 65, 42 70 C39 65, 32 70, 32 75 C32 82, 42 90, 42 90 C42 90, 52 82, 52 75Z"
                  fill="#e8829a"
                  className="cursor-pointer"
                  filter="url(#fruit-glow)"
                />
              </motion.g>

              {/* Glow filter */}
              <defs>
                <filter id="fruit-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="glow"/>
                  <feMerge>
                    <feMergeNode in="glow"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
            </>
          )}

          {/* Soil */}
          <ellipse cx="100" cy="310" rx="55" ry="12" fill="#8B6914" opacity="0.35"/>
          <ellipse cx="100" cy="308" rx="48" ry="10" fill="#a0784c" opacity="0.5"/>

          {/* Seed */}
          {phase === 'seed' && (
            <motion.g
              className="cursor-pointer seed-glow"
              onClick={handleSeedTap}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              animate={{ y: [0, -3, 0] }}
              transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
            >
              <ellipse cx="100" cy="295" rx="12" ry="8" fill="#8B6914" />
              <ellipse cx="100" cy="293" rx="10" ry="7" fill="#a67c52" />
              <ellipse cx="98" cy="291" rx="4" ry="3" fill="#c4a47a" opacity="0.5" />
            </motion.g>
          )}
        </svg>
      </div>

      {/* Tap fruit instruction */}
      <AnimatePresence>
        {phase === 'grown' && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="relative z-10 mt-4 text-lg md:text-xl text-center"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#c44569' }}
          >
            ✨ Tap a heart-fruit to discover something special ✨
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
