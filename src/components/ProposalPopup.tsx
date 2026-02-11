import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProposalPopupProps {
  isOpen: boolean;
  onAccepted: () => void;
}

export function ProposalPopup({ isOpen, onAccepted }: ProposalPopupProps) {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const yesScale = 1 + noCount * 0.2;
  const yesPadding = 16 + noCount * 6;

  const handleNo = useCallback(() => {
    setNoCount((c) => c + 1);
    // Move the no button to random position
    if (noButtonRef.current) {
      const parent = noButtonRef.current.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const maxX = parentRect.width - 100;
        const maxY = parentRect.height - 50;
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        noButtonRef.current.style.position = 'absolute';
        noButtonRef.current.style.left = `${newX}px`;
        noButtonRef.current.style.top = `${newY}px`;
      }
    }
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
  }, []);

  const noMessages = [
    "No",
    "Are you sure? 🥺",
    "Really really sure?",
    "Think again... 💕",
    "Pls? 🥹",
    "Last chance!",
    "Don't do this 😭",
    "I'll cry...",
    "Okay fine... jk tap Yes!",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(80, 20, 40, 0.5)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="relative w-full max-w-md rounded-3xl p-8 text-center overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #fff5f8, #fdf0f5, #f8e8f0)',
              boxShadow: '0 20px 60px rgba(196, 69, 105, 0.3), 0 0 80px rgba(248, 200, 220, 0.4)',
            }}
          >
            {/* Decorative hearts */}
            <div className="absolute top-4 left-4 text-2xl opacity-30">💕</div>
            <div className="absolute top-4 right-4 text-2xl opacity-30">💕</div>
            <div className="absolute bottom-4 left-4 text-xl opacity-20">🌸</div>
            <div className="absolute bottom-4 right-4 text-xl opacity-20">🌸</div>

            {!accepted ? (
              <>
                {/* Hugging GIF */}
                <motion.div
                  className="mx-auto mb-6 w-40 h-40 rounded-2xl overflow-hidden"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <img
                    src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjA4YjY1OW1vOGZqNjhxZjQzaWh5aGtjNDR1b252d2EzbDNlOTZrcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Ie4CIIvQS0bk3zwZlM/giphy.gif"
                    alt="Cute hugging bears"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Question */}
                <motion.h2
                  className="text-2xl md:text-3xl font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Stuti…
                </motion.h2>
                <p
                  className="text-lg md:text-xl mb-8 opacity-80"
                  style={{ fontFamily: "'Dancing Script', cursive", color: '#8a5070' }}
                >
                  will you be the love of my life?
                </p>

                {/* Buttons area */}
                <div className="relative min-h-[120px] flex items-center justify-center gap-4">
                  {/* Yes Button */}
                  <motion.button
                    onClick={handleYes}
                    whileHover={{ scale: yesScale * 1.05 }}
                    whileTap={{ scale: yesScale * 0.95 }}
                    className="relative z-10 rounded-full font-semibold text-white transition-all glow-pulse"
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: `${16 + noCount * 2}px`,
                      padding: `${12 + noCount * 3}px ${yesPadding}px`,
                      background: 'linear-gradient(135deg, #e8829a, #c44569)',
                      transform: `scale(${yesScale})`,
                      boxShadow: '0 4px 20px rgba(196, 69, 105, 0.4)',
                    }}
                  >
                    Yes 💖
                  </motion.button>

                  {/* No Button */}
                  <motion.button
                    ref={noButtonRef}
                    onClick={handleNo}
                    whileHover={{ scale: 0.9 }}
                    className="rounded-full font-medium transition-all z-20"
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: `${Math.max(14 - noCount, 10)}px`,
                      padding: `${Math.max(10 - noCount, 4)}px ${Math.max(20 - noCount * 2, 8)}px`,
                      background: 'linear-gradient(135deg, #e0d0d5, #d0c0c8)',
                      color: '#8a7080',
                    }}
                  >
                    {noMessages[Math.min(noCount, noMessages.length - 1)]}
                  </motion.button>
                </div>
              </>
            ) : (
              /* Accepted State */
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  💖
                </motion.div>
                <h2
                  className="text-2xl md:text-3xl font-bold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
                >
                  I KNEW YOU LOVE ME TOO
                </h2>
                <p
                  className="text-xl mb-8 opacity-80"
                  style={{ fontFamily: "'Dancing Script', cursive", color: '#e8829a' }}
                >
                  ... HEHE &gt;.&lt;
                </p>

                {/* Floating celebration hearts */}
                <div className="flex justify-center gap-2 mb-8">
                  {['💕', '🌸', '✨', '💗', '🌷'].map((emoji, i) => (
                    <motion.span
                      key={i}
                      className="text-2xl"
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </div>

                <motion.button
                  onClick={onAccepted}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full px-8 py-4 font-semibold text-white text-lg glow-pulse"
                  style={{
                    fontFamily: "'Lora', serif",
                    background: 'linear-gradient(135deg, #e8829a, #c44569, #a03050)',
                    boxShadow: '0 6px 30px rgba(196, 69, 105, 0.5)',
                  }}
                >
                  Move to the Garden of Letters 💌
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
