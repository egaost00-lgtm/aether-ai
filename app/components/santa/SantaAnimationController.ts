import { AnimationMixer, LoopOnce, LoopRepeat, MathUtils, type AnimationAction, type AnimationClip, type Object3D } from 'three'
import type { SantaConfig, SantaCue } from './SantaAssistantConfig'

const names: Record<SantaCue, RegExp> = {
  idle: /idle|breath/i, walk: /walk/i, wave: /wave/i, welcome: /welcome|greet|wave/i,
  listen: /listen/i, think: /think/i, speak: /speak|talk/i, gift: /gift|unwrap/i,
}
const oneShot = new Set<SantaCue>(['wave', 'welcome', 'gift'])

export class SantaAnimationController {
  mixer: AnimationMixer
  private active?: AnimationAction
  private cue?: SantaCue
  private actions = new Map<SantaCue, AnimationAction>()
  constructor(private root: Object3D, clips: AnimationClip[], overrides: SantaConfig['clips']) {
    this.mixer = new AnimationMixer(root)
    for (const cue of Object.keys(names) as SantaCue[]) {
      const clip = overrides?.[cue] ? clips.find(clip => clip.name === overrides[cue]) : clips.find(clip => names[cue].test(clip.name))
      if (clip) this.actions.set(cue, this.mixer.clipAction(clip))
    }
    this.mixer.addEventListener('finished', event => { if (event.action === this.active) this.play('idle') })
  }
  duration(cue: SantaCue) { return this.actions.get(cue)?.getClip().duration ?? 0 }
  play(cue: SantaCue) {
    if (this.cue === cue) return
    const next = this.actions.get(cue) ?? this.actions.get('idle')
    const old = this.active
    this.cue = cue
    if (!next || old === next) return
    this.active = next
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1)
    next.setLoop(oneShot.has(cue) && this.actions.has(cue) ? LoopOnce : LoopRepeat, oneShot.has(cue) ? 1 : Infinity)
    next.clampWhenFinished = oneShot.has(cue) && this.actions.has(cue)
    next.play()
    if (old) old.crossFadeTo(next, 0.32, false)
  }
  walkRate(amount: number) {
    if (this.active && this.cue === 'walk') this.active.setEffectiveTimeScale(MathUtils.clamp(amount, 0.12, 1.25))
  }
  dispose() {
    this.mixer.stopAllAction()
    this.mixer.uncacheRoot(this.root)
  }
}
