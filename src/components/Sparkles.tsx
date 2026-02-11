import { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  type: 'star' | 'dot' | 'heart';
  color: string;
}

export function Sparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const colors = ['#f8c8dc', '#d4b8e0', '#ffd1dc', '#e8829a', '#f9e4ec', '#d4a574'];
    const generated: Sparkle[] = [];
    for (let i = 0; i < 30; i++) {
      generated.push({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 6 + 3,
        duration: Math.random() * 12 + 8,
        delay: Math.random() * 10,
        type: ['star', 'dot', 'heart'][Math.floor(Math.random() * 3)] as Sparkle['type'],
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setSparkles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle-particle"
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          {s.type === 'heart' ? (
            <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill={s.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          ) : s.type === 'star' ? (
            <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill={s.color}>
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>
            </svg>
          ) : (
            <div style={{ width: s.size, height: s.size, borderRadius: '50%', backgroundColor: s.color }} />
          )}
        </div>
      ))}
    </div>
  );
}
