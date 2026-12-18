const midnight = (date: string) => Date.parse(date + 'T00:00:00+05:30')
const start = midnight('2026-12-19'), christmas = midnight('2026-12-25')
const next = midnight('2026-12-26'), january = midnight('2027-01-01'), end = midnight('2027-01-02')

export function phase(now: number) {
  if (now < start || now >= end) return { title: '', target: 0 }
  if (now < christmas) return { title: 'Christmas in', target: christmas }
  if (now < next) return { title: 'Merry Christmas', target: 0 }
  if (now < january) return { title: 'New Year in', target: january }
  return { title: 'Happy New Year 2027', target: 0 }
}

export function digits(target: number, now: number) {
  const s = Math.max(0, Math.ceil((target-now)/1000))
  return [Math.floor(s/86400), Math.floor(s/3600)%24, Math.floor(s/60)%60, s%60]
    .map(n => String(n).padStart(2,'0'))
}

// Short filtered noise transient and alternating escapement resonance.
function tick(ctx: AudioContext, odd: boolean) {
  const t = ctx.currentTime, sample = ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.04),ctx.sampleRate)
  const data = sample.getChannelData(0)
  for (let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*Math.exp(-i/(ctx.sampleRate*.006))
  const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), volume=ctx.createGain()
  source.buffer=sample
  filter.type='bandpass'
  filter.frequency.value=odd?2950:2250
  filter.Q.value=2
  volume.gain.value=.34
  source.connect(filter).connect(volume).connect(ctx.destination)
  source.start(t)
  const tone=ctx.createOscillator(), envelope=ctx.createGain()
  tone.frequency.value=odd?1640:1270
  envelope.gain.setValueAtTime(.033,t+.008)
  envelope.gain.exponentialRampToValueAtTime(.0001,t+.045)
  tone.connect(envelope).connect(ctx.destination)
  tone.start(t+.008)
  tone.stop(t+.046)
}

export function mountClock(root: HTMLDivElement) {
  let context:AudioContext | undefined, timer=0, last=-1, current='', disposed=false, enabled=false
  let faces: HTMLElement[]=[]
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
  const labels=['Days','Hours','Minutes','Seconds']
  function add(tag:string, parent:HTMLElement, name:string, text='') {
    const el=document.createElement(tag)
    el.className=name
    el.textContent=text
    parent.append(el)
    return el
  }
  function stopAudio(){
    enabled=false
    if(context) void context.close().catch(()=>{})
    context=undefined
  }
  function draw(title:string, countdown:boolean) {
    root.replaceChildren()
    faces=[]
    stopAudio()
    if(!title) return
    const panel=add('div',root,'ac-panel')
    const top=add('div',panel,'ac-top')
    add('span',top,'ac-title',title)
    if(!countdown){
      panel.classList.add('ac-party')
      const fx=add('div',panel,'ac-fx')
      fx.setAttribute('aria-hidden','true')
      if(!reduce.matches) {
        const gold=title.startsWith('Merry')
        for(let i=0;i<54;i++){
          const dot=add('i',fx,'ac-dot')
          const a=i*2.39996, radius=20+i%13*3
          dot.style.left=gold ? (i*37%100)+'%' : [15,52,86][i%3]+'%'
          dot.style.background=gold?'#ffd57b':['#ffe1a1','#93eaff','#fff'][i%3]
          dot.style.setProperty('--dx',(gold?Math.sin(a)*14:Math.cos(a)*radius)+'px')
          dot.style.setProperty('--dy',(gold?-30-i%6*9:Math.sin(a)*radius)+'px')
          dot.style.animationDelay=(gold?i*.043:(i%3)*.52)+'s'
        }
      }
      return
    }
    add('span',top,'ac-zone','IST')
    const row=add('div',panel,'ac-row')
    row.setAttribute('role','timer')
    row.setAttribute('aria-live','off')
    for(const label of labels){
      const cell=add('div',row,'ac-cell')
      faces.push(add('div',cell,'ac-face'))
      add('span',cell,'ac-label',label)
    }
    const button=document.createElement('button')
    button.type='button'
    button.className='ac-sound'
    button.setAttribute('aria-label','Clock ticking sound')
    const status=add('span',button,'ac-state')
    function reflect(){
      button.setAttribute('aria-pressed',String(enabled))
      button.title=enabled?'Mute ticking':'Enable ticking'
      status.textContent=enabled?'Sound on':'Sound off'
    }
    reflect()
    top.append(button)
    button.onclick=async()=>{
      if(enabled){stopAudio(); reflect(); return}
      try{
        const audio=new AudioContext()
        context=audio
        enabled=true
        reflect()
        await audio.resume()
        if(audio===context && !disposed && !document.hidden) tick(audio,false)
      }catch{
        stopAudio()
        reflect()
        status.textContent='Unavailable'
      }
    }
  }
  function update(){
    window.clearTimeout(timer)
    if(disposed || document.hidden) return
    const now=Date.now(), {title,target}=phase(now)
    const changed=current!==title
    if(changed){current=title;draw(title,!!target)}
    const second=Math.floor(now/1000)
    if(target){
      const values=digits(target,now)
      faces.forEach((face,i)=>{
        const old=face.dataset.value
        if(old===values[i]) return
        face.dataset.value=values[i]
        face.replaceChildren()
        add('span',face,'ac-number',values[i])
        if(old && !reduce.matches && second===last+1){
          const back=add('span',face,'ac-number ac-old',old)
          back.setAttribute('aria-hidden','true')
          const flap=add('span',face,'ac-flap',old)
          flap.setAttribute('aria-hidden','true')
          const lower=add('span',face,'ac-lower',values[i])
          lower.setAttribute('aria-hidden','true')
          lower.onanimationend=()=>{flap.remove();back.remove();lower.remove()}
        }
      })
      if(enabled && context?.state==='running' && second===last+1) tick(context,second%2===1)
    }
    last=second
    timer=window.setTimeout(update,1000-Date.now()%1000+5)
  }
  function visibility(){
    window.clearTimeout(timer)
    last=-1
    if(!document.hidden) update()
  }
  document.addEventListener('visibilitychange',visibility)
  update()
  return ()=>{
    disposed=true
    document.removeEventListener('visibilitychange',visibility)
    window.clearTimeout(timer)
    stopAudio()
    root.replaceChildren()
  }
}
