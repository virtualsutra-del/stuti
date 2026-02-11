import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
}

export function Ending() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const emojis = ['💕', '💗', '💖', '❤️', '🩷', '🤍', '💞'];
    const generated: FloatingHeart[] = [];
    for (let i = 0; i < 20; i++) {
      generated.push({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 20 + 14,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 5,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      });
    }
    setHearts(generated);
  }, []);

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Warm pastel glow background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #f9e4ec, #f8d0dc, #f0c0d0, #e8b0c4)',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.4), transparent 70%)',
        }}
      />

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute pointer-events-none"
          style={{
            left: `${heart.left}%`,
            bottom: '-20px',
            fontSize: heart.size,
          }}
          animate={{
            y: [0, -500 - Math.random() * 300],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 1, 1, 0],
            rotate: [0, (Math.random() - 0.5) * 60],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="relative z-10 text-center max-w-2xl"
      >
        <motion.div
          className="text-5xl mb-8"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🌸
        </motion.div>

        <h2
          className="text-2xl md:text-4xl font-bold mb-6 leading-relaxed"
          style={{ fontFamily: "'Playfair Display', serif", color: '#8a3050' }}
        >
          Stuti, this little garden
          <br />
          will always be here for you.
        </h2>

        <motion.div
          className="w-20 h-0.5 mx-auto mb-6 rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, #c44569, transparent)' }}
          animate={{ scaleX: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <p
          className="text-lg opacity-70 mb-8"
          style={{ fontFamily: "'Dancing Script', cursive", color: '#6a3050', fontSize: '1.4rem' }}
        >
          made with all my love, just for you 💕
        </p>

        <motion.div
          className="flex justify-center gap-3"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {['🌷', '💌', '🌸', '💖', '🌹'].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-2xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
