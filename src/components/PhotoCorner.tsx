import { motion } from 'framer-motion';

const photos = [
  {
    id: 1,
    caption: "You make every moment feel like a dream.",
    rotation: "-3deg",
    color: "#f8c8dc",
    url: "/src/assets/stuti_1.jpg"
  },
  {
    id: 2,
    caption: "That smile is my favorite view.",
    rotation: "2deg",
    color: "#d4b8e0",
    url: "/src/assets/stuti_2.jpg"
  },
  {
    id: 3,
    caption: "Some moments are worth holding onto forever.",
    rotation: "-1deg",
    color: "#ffd1dc",
  },
  {
    id: 4,
    caption: "You make the ordinary feel magical.",
    rotation: "3deg",
    color: "#e8c8d8",
  },
];

export function PhotoCorner() {
  return (
    <section className="relative py-20 px-4 md:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fef0f5] via-[#fdf6f0] to-[#f9e4ec]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center mb-16"
      >
        <h2
          className="text-3xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: '#c44569' }}
        >
          Little Moments of You 🌷
        </h2>
        <p
          className="text-lg opacity-60"
          style={{ fontFamily: "'Dancing Script', cursive", color: '#8a5070', fontSize: '1.3rem' }}
        >
          memories I hold close to my heart
        </p>
      </motion.div>

      {/* Photo Grid */}
      <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-14">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 60, rotate: Number(photo.rotation.replace('deg', '')) }}
            whileInView={{ opacity: 1, y: 0, rotate: Number(photo.rotation.replace('deg', '')) }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex justify-center"
          >
            <div
              className="polaroid w-full max-w-[280px]"
              style={{ '--rotation': photo.rotation } as React.CSSProperties}
            >
              {/* Photo placeholder or image */}
              <div
                className="w-full aspect-square rounded-sm flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  background: photo.url ? 'white' : `linear-gradient(135deg, ${photo.color}40, ${photo.color}80)`,
                }}
              >
                {photo.url ? (
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.style.background = `linear-gradient(135deg, ${photo.color}40, ${photo.color}80)`;
                      const fallback = target.parentElement!.querySelector('.fallback-content') as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}

                {/* Beautiful placeholder content (fallback) */}
                <div
                  className={`absolute inset-0 flex items-center justify-center fallback-content ${photo.url ? 'hidden' : 'flex'}`}
                >
                  <div className="text-center">
                    <motion.div
                      className="text-5xl mb-3"
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {['🌸', '💐', '🌷', '🌹'][index % 4]}
                    </motion.div>
                    <p
                      className="text-xs opacity-50 px-4"
                      style={{ fontFamily: "'Dancing Script', cursive", color: '#8a5070' }}
                    >
                      {photo.url ? 'Click to reveal' : 'a photo of you goes here'}
                    </p>
                  </div>
                </div>

                {/* Decorative overlay */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, white, transparent 60%)',
                  }}
                />
              </div>

              {/* Caption */}
              <p
                className="text-center mt-1 text-sm leading-relaxed"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  color: '#8a5070',
                  fontSize: '0.95rem',
                }}
              >
                "{photo.caption}"
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
