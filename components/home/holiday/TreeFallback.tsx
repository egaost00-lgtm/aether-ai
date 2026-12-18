import { createTree, floorY, ribbonPoint, starY, viewCenter, viewHeight } from './treeGeometry'

const data = createTree(6600)
const top = -viewCenter - viewHeight / 2
const colors = ['#247ac9', '#4bb5ff', '#67d8ff', '#a0edff', '#e3fbff', '#fff1c9']
const bins = colors.map(() => '')
const coord = (n: number) => n.toFixed(3)
const project = (x: number, y: number, z: number) => {
  const d = 1 + z * .026
  return `${coord(x * d)} ${coord(-y * d)}`
}
for (let i = 0; i < data.seeds.length; i++) {
  const s = data.seeds[i], index = s < .19 ? 0 : s < .53 ? 1 : s < .77 ? 2 : s < .92 ? 3 : s < .987 ? 4 : 5
  bins[index] += `M${project(data.positions[i * 3], data.positions[i * 3 + 1], data.positions[i * 3 + 2])}h.001`
}
let branches = ''
for (let i = 0; i < data.edges.length; i += 6) {
  branches += `M${project(data.edges[i], data.edges[i + 1], data.edges[i + 2])}L${project(data.edges[i + 3], data.edges[i + 4], data.edges[i + 5])}`
}
const ribbon = Array.from({ length: 420 }, (_, i) => {
  const t = i / 420, a = ribbonPoint(t), b = ribbonPoint((i + 1) / 420)
  return { front: a[2] > -.12, path: `M${project(...a)}L${project(...b)}` }
})
const front = ribbon.filter(x => x.front).map(x => x.path).join('')
const back = ribbon.filter(x => !x.front).map(x => x.path).join('')

export function StarArtwork({ energized, paused }: { energized: boolean; paused: boolean }) {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox={`-3.5 ${top} 7 ${viewHeight}`} aria-hidden="true">
      <defs>
        <radialGradient id="star-aura"><stop stopColor="#ffe5a0" stopOpacity=".78"/><stop offset=".22" stopColor="#ffc66d" stopOpacity=".25"/><stop offset="1" stopColor="#f9aa44" stopOpacity="0"/></radialGradient>
        <radialGradient id="ice-aura"><stop stopColor="#37a7ff" stopOpacity=".29"/><stop offset=".42" stopColor="#2066be" stopOpacity=".12"/><stop offset="1" stopColor="#175ba3" stopOpacity="0"/></radialGradient>
        <radialGradient id="lake-aura"><stop stopColor="#c4eaff" stopOpacity=".32"/><stop offset=".24" stopColor="#62bcff" stopOpacity=".25"/><stop offset="1" stopColor="#296ebc" stopOpacity="0"/></radialGradient>
        <radialGradient id="core-star"><stop stopColor="white"/><stop offset=".35" stopColor="#fff4c9"/><stop offset="1" stopColor="#e3a54d" stopOpacity=".72"/></radialGradient>
        <filter id="star-soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation=".045"/></filter>
      </defs>
      <ellipse cy=".25" rx="3.43" ry="3.18" fill="url(#ice-aura)"/>
      <ellipse cy={-floorY + .09} rx="2.98" ry=".36" fill="url(#lake-aura)"/>
      <g transform={`translate(0 ${-starY})`}>
        <g className="motion-safe:animate-[aether-star-breathe_5s_ease-in-out_infinite]" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          <circle r={energized ? '1.09' : '.81'} fill="url(#star-aura)" className="transition-all duration-700"/>
          <path d="M0-.53Q.028-.075 .10-.023L.40 0 .10 .023Q.028 .082 0 .54Q-.028 .082-.10 .023L-.40 0-.10-.023Q-.028-.075 0-.53Z" fill="#ffc76e" filter="url(#star-soft)"/>
          <path d="M0-.46Q.035-.053 .105-.025L.35 0 .105 .025Q.035 .062 0 .47Q-.035 .062-.105 .025L-.35 0-.105-.025Q-.035-.053 0-.46Z" fill="url(#core-star)"/>
          <path d="M-.139-.132 0-.037.139-.132.035 0 .139 .132 0 .037-.139 .132-.035 0Z" fill="#ffe3a4" opacity=".75"/>
          <circle r=".039" fill="#fffdf4"/>
        </g>
      </g>
      {energized && <g key="pulse" transform={`translate(0 ${-starY})`} opacity="0" className="motion-safe:animate-[aether-star-ring_850ms_ease-out_forwards]">
        <circle r=".35" fill="none" stroke="#ffe6ac" strokeWidth=".013"/>
        {Array.from({ length: 16 }, (_, i) => {
          const angle = i * 2.39996, distance = .16 + i % 5 * .042
          return <circle key={i} cx={Math.cos(angle) * distance} cy={Math.sin(angle) * distance} r={i % 3 === 0 ? '.013' : '.008'} fill="#fff0bd"/>
        })}
      </g>}
    </svg>
  )
}

export default function TreeFallback() {
  return (
    <svg className="absolute inset-0 size-full overflow-visible transition-[filter] duration-500 group-hover/tree:brightness-125 group-focus-within/tree:brightness-125" viewBox={`-3.5 ${top} 7 ${viewHeight}`} aria-hidden="true">
      <defs>
        <linearGradient id="reflection-fade" x1="0%" y1="0%" x2="0%" y2="100%"><stop stopColor="white" stopOpacity=".7"/><stop offset=".82" stopColor="black"/></linearGradient>
        <mask id="ice-reflection"><rect x="-3" y={-floorY} width="6" height="1.15" fill="url(#reflection-fade)"/></mask>
        <filter id="reflect-soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation=".028 .012"/></filter>
        <filter id="ribbon-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".036"/></filter>
      </defs>
      <g mask="url(#ice-reflection)" opacity=".64" filter="url(#reflect-soft)">
        <use href="#fallback-tree" transform={`translate(0 ${-floorY * 1.23}) scale(1 -.23)`}/>
      </g>
      <g id="fallback-tree" fill="none">
        <path d={back} stroke="#cf9853" strokeWidth=".0252" opacity=".696"/>
        <path d={branches} stroke="#4baaff" strokeWidth=".008" opacity=".29"/>
        {bins.map((d, i) => <path key={i} d={d} stroke={colors[i]} strokeLinecap="round" strokeWidth={[.011, .013, .013, .017, .020, .023][i]} opacity={[.67, .76, .82, .9, .97, .86][i]}/>)}
        <path d={front} stroke="#ffbc69" strokeWidth=".1104" filter="url(#ribbon-soft)" opacity=".768"/>
        <path d={front} stroke="#f6c47f" strokeWidth=".0312"/>
        <path d={front} stroke="#fff1c4" strokeWidth=".012"/>
      </g>
    </svg>
  )
}
