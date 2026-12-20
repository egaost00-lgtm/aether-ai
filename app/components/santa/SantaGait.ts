// Body space is 2000 units high. One complete left/right cycle advances 1000 units.
const tau = 2 * Math.PI
const clamp = (v:number) => Math.max(0, Math.min(1,v))
const smooth = (v:number) => clamp(v)**2 * (3 - 2*clamp(v))

// Integral of a smoothly ramped cadence. Distance and pose share this clock.
export function progress(time:number, cycles:number) {
  const speed = .82
  const ramp = .48
  const duration = cycles/speed + ramp
  const edge = (t:number) => {
    const x = clamp(t/ramp)
    return speed*ramp*x*x*x*(1-.5*x)
  }
  const distance = time < ramp ? edge(time) :
    time > duration-ramp ? cycles-edge(duration-time) : speed*(time-ramp/2)
  return {distance, duration}
}

export function drawGait(g: CanvasRenderingContext2D, img: CanvasImageSource, distance:number, right?:CanvasImageSource) {
  const {sin,cos} = Math
  const {width,height} = g.canvas
  const t = distance+.283
  const u = tau*t
  const floor = 1954
  const bob = 18*cos(2*u-.92) + 2.5*cos(4*u-.4)
  g.clearRect(0,0,width,height)
  g.save()
  g.translate(width*.5,0)
  g.scale(height/2000,height/2000)
  function contact(x:number,y:number,size:number,alpha:number) {
    g.save()
    g.beginPath()
    g.moveTo(-600,2070); g.lineTo(-600,1390); g.lineTo(-213,1390); g.lineTo(-213,1120)
    g.lineTo(140,1120); g.lineTo(140,1320); g.lineTo(600,1320); g.lineTo(600,2070); g.closePath(); g.clip()
    g.translate(x,y)
    g.scale(size,size*.095)
    const glow = g.createRadialGradient(0,0,0,0,0,1)
    glow.addColorStop(0,'rgba(0,5,16,'+alpha+')')
    glow.addColorStop(1,'rgba(0,5,16,0)')
    g.fillStyle=glow
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  contact(0,floor-4,515,.27)
  function leg(p:number,back:boolean) {
    p -= Math.floor(p)
    // Double support, followed by heel lift, toe-off and forward swing.
    const q = clamp((p-.57)/.43)
    const path = -285 + p*1000 - 1000*smooth(q)
    const lift = sin(Math.PI*q)**2
    const pitch = .108*(1-smooth(p/.125)) - .385*smooth((p-.44)/.17)
      + .493*smooth((p-.655)/.30)
    const pivot = pitch < 0 ? -169 : 62
    const baseline = floor - (back ? 12 : 0)
    const x = path + pivot*(1-cos(pitch)) + 92*sin(pitch)
    const y = baseline - 92*cos(pitch) - pivot*sin(pitch) - 89*lift
    // Keep the knee under the coat while the trailing boot clears the ground.
    const knee = -58 - 100*lift + 57*sin(p*tau-.6)
    const shin = Math.atan2(knee-x,500)
    contact(path-45,baseline,222,.66-.47*lift)
    g.save()
    g.beginPath()
    g.moveTo(-600,2070); g.lineTo(-600,1390); g.lineTo(-213,1390); g.lineTo(-213,1120)
    g.lineTo(140,1120); g.lineTo(140,1320); g.lineTo(600,1320); g.lineTo(600,2070); g.closePath(); g.clip()
    g.translate(x,y)
    if (back) g.filter='brightness(72%)'
    g.save()
    g.rotate(shin)
    g.beginPath()
    g.roundRect(-141,-608,269,635,108)
    g.clip()
    g.drawImage(img,750,778,260,603,-139,-622,260,603)
    g.restore()
    g.rotate(pitch)
    g.drawImage(img,680,1322,310,190,-209,-78,310,190)
    g.restore()
  }
  g.save()
  if(right)g.scale(-1,1)
  leg(t+.5,true)
  leg(t,false)
  g.restore()
  if(right){
    // Moving the free arm independently keeps the strap on the far shoulder.
    g.save()
    g.translate(0,955+bob)
    g.rotate(-.011*sin(u+.35)-.018)
    g.drawImage(right,917,20,332,754,-305,-906,638,1448)
    g.translate(-60,-390)
    g.rotate(-.35*cos(u-.23)+.045)
    g.drawImage(right,1314,259,141,438,-132,-124,271,842)
    g.restore()
    g.restore()
    return
  }
  g.save()
  g.translate(0,955+bob)
  g.rotate(.011*sin(u+.35)+.018)
  // The near hand carries the bag. The free arm swings against the near leg.
  g.save()
  g.translate(-111,-462)
  g.rotate(.445*cos(u-.23)+.14+.035*sin(2*u))
  g.drawImage(img,740,50,280,704,-166,-118,280,704)
  g.restore()
  g.beginPath()
  g.rect(-304,-916,735,1140)
  g.rect(-304,223,650,351)
  g.clip()
  g.drawImage(img,0,0,735,1490,-304,-916,735,1490)
  g.restore()
  g.restore()
}
