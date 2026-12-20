export type Expression = {
  time:number; look:number; pitch:number; talking:number
  wave:number; listen:number; think:number
}

export function face(g:CanvasRenderingContext2D,img:CanvasImageSource,e:Expression,restPose?:HTMLImageElement) {
  const {time:t,look,pitch,wave,listen,think,talking}=e
  const {sin,cos}=Math
  const {width:w,height:h}=g.canvas
  g.clearRect(0,0,w,h)
  g.save()
  g.translate(w/2,h*.987)
  const s=h/1580
  g.scale(s,s)
  const breathe=sin(t*1.92)*6.5+sin(t*3.84)*1.1
  const tilt=look*.008+.003*sin(t*1.1)
  g.save()
  g.scale(1,.086)
  const sh=g.createRadialGradient(0,0,0,0,0,320)
  sh.addColorStop(0,'#020715be')
  sh.addColorStop(1,'#02071500')
  g.fillStyle=sh
  g.fillRect(-320,-320,640,640)
  g.restore()
  g.translate(0,-1520)
  g.save()
  g.translate(0,1465)
  g.rotate(tilt)
  g.translate(-276,-1465)
  g.save(); g.beginPath(); g.ellipse(114,421,82,117,.25,0,Math.PI*2);g.clip();g.drawImage(img,101,311,95,228,28,298,172,251);g.restore()
  g.beginPath()
  g.moveTo(0,208);g.lineTo(590,208);g.lineTo(590,397);g.lineTo(638,507);g.lineTo(638,859);g.lineTo(552,919);g.lineTo(552,1536);g.lineTo(0,1536);g.closePath();g.clip()
  g.drawImage(img,0,210,652,1326,0,210,652,1326)
  g.restore()
  // The sleeve pivots around the sewn shoulder, with the palm rotating at the cuff.
  g.save()
  g.translate(-94-970*tilt,375+breathe)
  if(restPose?.naturalWidth===1536 && wave<.12){
    g.translate(-64,-17)
    g.rotate(.15+.035*sin(t*1.92))
    g.drawImage(restPose,1314,259,141,438,-101,-90,206,640)
  }else{
  g.rotate(-.77+.59*wave+.15*wave*sin(t*6)+.04*sin(t*2.1)+talking*.14)
  g.translate(-900,-1250)
  g.save()
  g.beginPath()
  g.moveTo(550,1150);g.lineTo(1024,1150);g.lineTo(1024,1536);g.lineTo(550,1536);g.closePath();g.clip()
  g.drawImage(img,550,1166,474,370,550,1166,474,370)
  g.restore()
  g.translate(679,1179)
  g.rotate(.33*wave*sin(t*6.5+.7)+.07*listen)
  g.beginPath();g.moveTo(-91,-189);g.lineTo(47,-189);g.lineTo(93,-86);g.lineTo(60,14);g.lineTo(-50,14);g.closePath();g.clip()
  g.drawImage(img,588,990,184,203,-91,-189,184,203)
  }
  g.restore()
  g.save()
  g.translate(-6-1180*tilt+look*27,271+breathe+pitch*10+talking*6-8*think)
  g.rotate(.056*look+.014*sin(t*1.65)+.103*listen-.07*think+.026*talking*sin(t*5))
  const scale=.78+.024*listen
  g.scale(scale,scale)
  g.translate(-783,-305)
  g.drawImage(img,625,0,389,500,625,0,389,500)
  // Draw only the lower face from the speaking pose, aligned to the upper lip.
  if(talking>.005){
    g.save()
    g.beginPath()
    g.ellipse(782,259,60,27,0,0,Math.PI*2)
    g.clip()
    g.globalAlpha=Math.min(1,talking*2.6)
    const opening=6+32*talking
    g.drawImage(img,734,727,132,62,716,238,132,opening+20)
    g.restore()
  }
  g.restore()
  g.restore()
}

export function expression() {
  const e:Expression={time:0,look:0,pitch:0,talking:0,wave:0,listen:0,think:0}
  return (t:number,dt:number,x:number,y:number,say:boolean,listen:boolean,think:boolean,wave:boolean) => {
    const blend=1-Math.exp(-dt*6)
    e.time=t
    e.look+=(x-e.look)*blend
    e.pitch+=(y-e.pitch)*blend
    e.wave+=(Number(wave)-e.wave)*blend
    e.listen+=(Number(listen)-e.listen)*blend
    e.think+=(Number(think)-e.think)*blend
    const syllable=Math.max(0,.44+.31*Math.sin(26*t)+.22*Math.sin(14*t+.9)+.15*Math.sin(37*t))
    e.talking+=((say?syllable:0)-e.talking)*(1-Math.exp(-dt*28))
    return e
  }
}
