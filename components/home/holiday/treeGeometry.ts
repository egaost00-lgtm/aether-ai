export const floorY = -2.50
export const starY = 3.02
export const viewHeight = 7.4
export const viewCenter = -0.36
export const tau = Math.PI * 2

export function randomFrom(seed: number) {
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
}

type Point = [number, number, number]
export function createTree(count: number) {
  const random = randomFrom(20261225)
  const positions = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const edges: number[] = []
  const branches = Array.from({ length: 13 }, (_, layer) => {
    const h = layer / 13
    return Array.from({ length: 15 - Math.floor(layer * .65) }, (_, b) => ({
      angle: tau * b / (15 - Math.floor(layer * .65)) + layer * 2.39 + (random() - .5) * .25,
      length: 2.50 * (1 - h) ** .93 * (.75 + random() * .33),
      y: -2.10 + layer * .371 + (random() - .5) * .23,
      lift: (random() - .55) * .46,
    }))
  }).flat()
  const point = (b: typeof branches[number], t: number, a: number, rise: number): Point => {
    const r = b.length * t
    const y = b.y + .34 * (1 - t) ** 2 + b.lift * t - .29 * t + .15 * t ** 8 + rise
    return [Math.cos(b.angle) * r - Math.sin(b.angle) * a, y, Math.sin(b.angle) * r + Math.cos(b.angle) * a]
  }
  branches.forEach((b, index) => {
    for (let j = 0; j < 8; j++) {
      const t = j / 8
      edges.push(...point(b, t, 0, 0), ...point(b, t + .125, 0, 0))
      if (j > 1) for (const side of [-1, 1]) {
        const start = point(b, t, 0, 0)
        const end = point(b, t + .105, side * b.length * (.16 - t * .10) * (.65 + random() * .7), (random() - .48) * .18)
        if (random() > .14) edges.push(...start, ...end)
      }
    }
    if (index % 3 === 0) {
      const next = branches[(index + 1) % branches.length]
      edges.push(...point(b, .62, 0, 0), ...point(next, .46, 0, 0))
    }
  })
  for (let i = 0; i < count; i++) {
    let p: Point
    if (i % 22 === 0) {
      const a = random() * tau, r = random() * .16
      p = [Math.cos(a) * r, floorY + random() * 4.94, Math.sin(a) * r]
    } else if (i % 29 === 0) {
      const a = random() * tau, r = (random() ** .65) * 2.35
      p = [Math.cos(a) * r, floorY + random() * .12, Math.sin(a) * r]
    } else {
      const b = branches[Math.floor(random() ** 1.20 * branches.length)]
      const t = .15 + random() ** .80 * .85
      const spread = Math.sin(Math.PI * t) * (.13 + b.length * .10)
      const twig = Math.sin(t * 50 + b.angle) * .48
      const a = (twig + (random() - .5) * 1.7) * spread
      const rise = (random() - .49) * (.11 + .20 * Math.sin(Math.PI * t)) + a * .25
      p = point(b, t, a, rise)
    }
    positions.set(p, i * 3)
    seeds[i] = random()
  }
  return { positions, seeds, edges: new Float32Array(edges) }
}

export function ribbonPoint(t: number, offset = 0): Point {
  const angle = tau * (4.10 * t + .17) + offset
  const r = 2.55 * (1 - t) ** 1.06 + .10
  return [Math.cos(angle) * r, -2.27 + t * 5.14 + Math.sin(angle) * .145, Math.sin(angle) * r]
}
