const PARTICLES = [
  { id: 1, type: 'sparkle', size: 5, color: '#D4AF37', dx: -24, dy: -68, rot: 45, dur: 480, delay: 0, ox: 0, oy: 0 },
  { id: 2, type: 'dot', size: 3, color: '#F3E5AB', dx: -52, dy: -92, rot: 0, dur: 520, delay: 20, ox: -8, oy: -4 },
  { id: 3, type: 'dot', size: 2, color: '#E8DFC8', dx: -12, dy: -115, rot: 0, dur: 540, delay: 10, ox: 10, oy: -2 },
  { id: 4, type: 'sparkle', size: 4, color: '#F3E5AB', dx: -86, dy: -56, rot: -35, dur: 500, delay: 30, ox: -16, oy: 2 },
  { id: 5, type: 'dot', size: 4, color: '#D4AF37', dx: 18, dy: -74, rot: 0, dur: 460, delay: 15, ox: 14, oy: -6 },
  { id: 6, type: 'dot', size: 2.5, color: '#E8DFC8', dx: -110, dy: -88, rot: 0, dur: 560, delay: 40, ox: -22, oy: 4 },
  { id: 7, type: 'sparkle', size: 5, color: '#E8DFC8', dx: -44, dy: -136, rot: 60, dur: 580, delay: 25, ox: -6, oy: -10 },
  { id: 8, type: 'dot', size: 3, color: '#D4AF37', dx: -72, dy: -112, rot: 0, dur: 510, delay: 0, ox: -12, oy: -8 },
  { id: 9, type: 'dot', size: 2, color: '#F3E5AB', dx: 8, dy: -52, rot: 0, dur: 450, delay: 35, ox: 6, oy: 4 },
  { id: 10, type: 'sparkle', size: 4, color: '#D4AF37', dx: -132, dy: -46, rot: -50, dur: 540, delay: 15, ox: -26, oy: 0 },
  { id: 11, type: 'dot', size: 3.5, color: '#E8DFC8', dx: -28, dy: -154, rot: 0, dur: 600, delay: 45, ox: -2, oy: -12 },
  { id: 12, type: 'dot', size: 2.5, color: '#D4AF37', dx: -96, dy: -128, rot: 0, dur: 570, delay: 20, ox: -18, oy: -6 },
  { id: 13, type: 'sparkle', size: 4.5, color: '#F3E5AB', dx: 22, dy: -108, rot: 30, dur: 520, delay: 10, ox: 12, oy: -8 },
  { id: 14, type: 'dot', size: 3, color: '#E8DFC8', dx: -62, dy: -42, rot: 0, dur: 460, delay: 25, ox: -14, oy: 6 },
  { id: 15, type: 'dot', size: 2, color: '#D4AF37', dx: -148, dy: -76, rot: 0, dur: 590, delay: 50, ox: -28, oy: -2 },
  { id: 16, type: 'sparkle', size: 3.5, color: '#E8DFC8', dx: -18, dy: -88, rot: -40, dur: 490, delay: 5, ox: 4, oy: -4 },
  { id: 17, type: 'dot', size: 4, color: '#F3E5AB', dx: -80, dy: -150, rot: 0, dur: 610, delay: 35, ox: -10, oy: -10 },
  { id: 18, type: 'dot', size: 2.5, color: '#D4AF37', dx: 14, dy: -132, rot: 0, dur: 550, delay: 30, ox: 16, oy: -4 },
  { id: 19, type: 'sparkle', size: 5, color: '#D4AF37', dx: -116, dy: -104, rot: 55, dur: 560, delay: 15, ox: -20, oy: -4 },
  { id: 20, type: 'dot', size: 3, color: '#E8DFC8', dx: -38, dy: -62, rot: 0, dur: 470, delay: 0, ox: -4, oy: 2 },
];

export default function SnapTransitionOverlay({ triggerKey, isActive }) {
  if (!isActive || triggerKey === 0) return null;

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
    >
      {/* Subtle 450ms Obsidian Fade Wash */}
      <div
        className="snap-fade-wash absolute inset-0"
        style={{ backgroundColor: 'rgba(11, 11, 14, 0.32)' }}
      />

      {/* Lightweight Champagne Gold & Ivory Dust Sprinkles */}
      <div className="absolute bottom-8 right-14">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="snap-sprinkle absolute block"
            style={{
              left: `${p.ox}px`,
              top: `${p.oy}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
              '--dur': `${p.dur}ms`,
              '--delay': `${p.delay}ms`,
            }}
          >
            {p.type === 'sparkle' ? (
              <svg
                viewBox="0 0 16 16"
                width={p.size}
                height={p.size}
                fill={p.color}
                className="block"
              >
                <path d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z" />
              </svg>
            ) : (
              <span
                className="block rounded-full w-full h-full"
                style={{ backgroundColor: p.color }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
