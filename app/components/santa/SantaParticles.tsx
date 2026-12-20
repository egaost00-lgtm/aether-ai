const snow = Array.from({ length: 34 }, (_, i) => ({
  x: 6 + (i * 29.31) % 88,
  y: 6 + (i * 37.97) % 82,
  size: i % 9 === 0 ? 3 : 1 + i % 2,
  delay: -(i % 12),
}))

export default function SantaParticles({ magic }: { magic: boolean }) {
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {snow.map(({ x, y, size, delay }, i) => <i key={i} className={`santa-snow ${i % 4 === 0 ? 'santa-snow-gold' : ''}`} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${delay}s`, opacity: 0.22 + (i % 4) * 0.14 }} />)}
    {magic && snow.slice(0, 8).map((_, i) => <i key={`magic-${i}`} className="santa-magic" style={{ left: `${38 + i * 4}%`, top: `${33 + i % 3 * 4}%`, animationDelay: `${i * 0.065}s` }} />)}
  </div>
}
