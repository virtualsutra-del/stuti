import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Letter {
  id: number;
  title: string;
  emoji: string;
  content: string[];
}

const letters: Letter[] = [
  {
    id: 1,
    title: "Open it when you feel like crying",
    emoji: "💧",
    content: [
      "If you're reading this with heavy eyes, pause for a second.",
      "You don't need to be strong right now.",
      "Crying doesn't mean you're weak. It means you cared enough for something to hurt. And that's rare.",
      "If I were there, I wouldn't tell you to stop. I'd just sit quietly and let the moment pass with you.",
      "Whatever made you feel this way, it doesn't get to decide your worth.",
      "You're allowed to feel. You're allowed to rest.",
      "And even if today feels unbearable, it will not always feel like this.",
      "Breathe. Slowly.",
      "You're not alone. Not now. Not ever."
    ]
  },
  {
    id: 2,
    title: "Open it when you feel insecure",
    emoji: "🪞",
    content: [
      "I wish you could see yourself the way the world does when you walk into a room.",
      "The things you overthink about? Most people never notice them.",
      "The flaws you magnify? They fade next to your presence.",
      "You don't need to be perfect to be loved.\nYou don't need to change to be enough.",
      "If today your mind is being unkind to you, trust this instead:",
      "You are more than what you fear you are lacking.",
      "And you are already enough. Completely."
    ]
  },
  {
    id: 3,
    title: "Open it when you are sad",
    emoji: "🌧️",
    content: [
      "Some days don't come with reasons. They just feel heavy for no clear explanation.",
      "On those days, don't force yourself to be okay.",
      "Sadness isn't failure. It's just a pause.",
      "Let yourself move slowly today.",
      "Drink water. Sit near a window. Let time do its quiet work.",
      "This feeling will pass. They always do.",
      "And when it does, you'll still be you. Still kind. Still strong. Still here."
    ]
  },
  {
    id: 4,
    title: "Open it when you need a shoulder",
    emoji: "🤗",
    content: [
      "You don't have to carry everything on your own.",
      "It's okay to lean.\nIt's okay to say \"I'm tired.\"\nIt's okay to need someone.",
      "If I were there, I wouldn't try to fix anything.\nI'd just stay. That's it. That's enough.",
      "Rest for a moment.",
      "You deserve support as much as you give it."
    ]
  },
  {
    id: 5,
    title: "Open it when you are hungry",
    emoji: "🍓",
    content: [
      "This is your sign to eat something properly.",
      "Not snacks. Not excuses. Real food.",
      "You can't run on empty and still expect yourself to shine.",
      "Take care of your body. It's been working hard for you.",
      "Eat slowly. Enjoy it.",
      "And yes, drink water too. You know you forget."
    ]
  },
  {
    id: 6,
    title: "Open it when you are angry",
    emoji: "🔥",
    content: [
      "Anger usually means something mattered more than you expected.",
      "Before reacting, pause.",
      "Not forever. Just long enough to breathe.",
      "You don't need to say everything right now.",
      "Silence can be stronger than words spoken in heat.",
      "This feeling will settle.",
      "And when it does, you'll be glad you chose calm over regret."
    ]
  },
  {
    id: 7,
    title: "Open it when you feel guilty",
    emoji: "🕊️",
    content: [
      "Guilt means you have a conscience. That already says something good about you.",
      "But don't punish yourself endlessly.",
      "Learn. Apologize if needed. Grow.",
      "You are allowed to make mistakes.",
      "They don't erase the good in you.",
      "Forgive yourself.",
      "You deserve the same kindness you give others."
    ]
  }
];

export function DiarySection() {
  const [openLetter, setOpenLetter] = useState<Letter | null>(null);

  return (
    <section id="diary-section" className="relative min-h-screen py-20 px-4 md:px-8">
      {/* Paper texture background */}
      <div className="absolute inset-0 paper-texture" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-16"
      >
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Letters for You, Stuti
        </motion.h2>
        <p
          className="text-lg opacity-60"
          style={{ fontFamily: "'Dancing Script', cursive", color: '#8a5070', fontSize: '1.4rem' }}
        >
          sealed with love, open when you need them 💌
        </p>
        <motion.div
          className="w-24 h-0.5 mx-auto mt-6 rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, #c44569, transparent)' }}
          animate={{ scaleX: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      {/* Letters Grid */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {letters.map((letter, index) => (
          <motion.div
            key={letter.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onClick={() => setOpenLetter(letter)}
            className="cursor-pointer group"
          >
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-2xl p-6 md:p-8 letter-glow transition-all"
              style={{
                background: 'linear-gradient(145deg, #fff8fa, #fff0f5)',
                border: '1px solid rgba(248, 200, 220, 0.5)',
              }}
            >
              {/* Envelope flap */}
              <div
                className="absolute top-0 left-0 right-0 h-16 rounded-t-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, rgba(232, 130, 154, 0.15), transparent)',
                }}
              />

              {/* Seal */}
              <motion.div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"
                style={{
                  background: 'linear-gradient(135deg, #e8829a, #c44569)',
                  boxShadow: '0 4px 15px rgba(196, 69, 105, 0.3)',
                }}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.3 }}
              >
                {letter.emoji}
              </motion.div>

              {/* Letter number */}
              <p
                className="text-xs font-medium tracking-widest uppercase mb-2 text-center opacity-50"
                style={{ color: '#c44569' }}
              >
                Letter {letter.id}
              </p>

              {/* Title */}
              <h3
                className="text-center font-medium text-sm md:text-base leading-relaxed"
                style={{ fontFamily: "'Lora', serif", color: '#8a5070' }}
              >
                {letter.title}
              </h3>

              {/* Hover indicator */}
              <motion.p
                className="text-center mt-4 text-xs opacity-0 group-hover:opacity-60 transition-opacity"
                style={{ fontFamily: "'Dancing Script', cursive", color: '#c44569' }}
              >
                tap to open 💌
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Open Letter Modal */}
      <AnimatePresence>
        {openLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(80, 20, 40, 0.45)', backdropFilter: 'blur(10px)' }}
            onClick={() => setOpenLetter(null)}
          >
            <motion.div
              initial={{ scale: 0.3, opacity: 0, rotateX: 90 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.3, opacity: 0, rotateX: -90 }}
              transition={{ type: 'spring', damping: 20, stiffness: 150 }}
              className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl p-8 md:p-10"
              style={{
                background: 'linear-gradient(160deg, #fffaf8, #fff5f0, #fef0f5)',
                boxShadow: '0 25px 80px rgba(196, 69, 105, 0.25), 0 0 100px rgba(248, 200, 220, 0.3)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setOpenLetter(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm opacity-40 hover:opacity-80 transition-opacity"
                style={{ color: '#c44569', background: 'rgba(196, 69, 105, 0.1)' }}
              >
                ✕
              </button>

              {/* Emoji */}
              <motion.div
                className="text-4xl text-center mb-4"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {openLetter.emoji}
              </motion.div>

              {/* Title */}
              <h3
                className="text-xl md:text-2xl font-semibold text-center mb-2"
                style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
              >
                Letter {openLetter.id}
              </h3>
              <p
                className="text-sm text-center mb-8 opacity-60 italic"
                style={{ fontFamily: "'Dancing Script', cursive", color: '#8a5070', fontSize: '1.1rem' }}
              >
                {openLetter.title}
              </p>

              {/* Divider */}
              <div
                className="w-16 h-px mx-auto mb-8 rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, #e8829a, transparent)' }}
              />

              {/* Content */}
              <div className="space-y-4">
                {openLetter.content.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                    className="text-sm md:text-base leading-relaxed whitespace-pre-line"
                    style={{ fontFamily: "'Lora', serif", color: '#5a3a4a', lineHeight: '1.85' }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Bottom decoration */}
              <motion.div
                className="text-center mt-8 text-lg opacity-40"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🌸 · 💕 · 🌸
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
