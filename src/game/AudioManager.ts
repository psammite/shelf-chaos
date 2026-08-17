export class AudioManager {
  private context?: AudioContext; private musicTimer?: number
  enabled = true; music = false
  unlock() { this.context ??= new AudioContext(); void this.context.resume() }
  tone(frequency: number, duration = .08, type: OscillatorType = 'sine', volume = .06) {
    if (!this.enabled) return; this.unlock(); const ctx = this.context!; const o = ctx.createOscillator(); const g = ctx.createGain()
    o.type = type; o.frequency.setValueAtTime(frequency, ctx.currentTime); g.gain.setValueAtTime(volume, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration)
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + duration)
  }
  swipe() { this.tone(240, .06, 'sawtooth', .035) }
  crash() { this.tone(95, .13, 'square', .04) }
  combo(multiplier: number) { this.tone(420 + multiplier * 90, .12, 'sine', .05) }
  meow() { this.tone(520, .1, 'triangle', .05); window.setTimeout(() => this.tone(390, .18, 'triangle', .045), 80) }
  setMusic(on: boolean) { this.music = on; window.clearInterval(this.musicTimer); if (on) { let i = 0; const notes = [196,247,294,247]; this.musicTimer = window.setInterval(() => this.tone(notes[i++ % notes.length], .18, 'triangle', .018), 500) } }
  dispose() { window.clearInterval(this.musicTimer); void this.context?.close(); this.context = undefined }
}

