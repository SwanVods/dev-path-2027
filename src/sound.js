// Efek suara klik. Tone.js dimuat setelah halaman tampil karena ukurannya besar.
const KEY = 'devpath:mute'
let muted = false
try { muted = localStorage.getItem(KEY) === '1' } catch { /* bersuara */ }

let lib, kit
const load = () => (lib ??= import('tone').catch(() => { lib = null }))

function build(Tone) {
  Tone.getContext().lookAhead = 0 // biar bunyinya pas di jari, tanpa jeda
  const out = new Tone.Volume(-8).toDestination()
  const soft = new Tone.Filter(2400, 'lowpass').connect(out)
  // "Tuk" pendek dari membran, "tik" tipis dari noise.
  const body = new Tone.MembraneSynth({ pitchDecay: .012, octaves: 2.5, envelope: { attack: .001, decay: .07, sustain: 0, release: .03 } }).connect(soft)
  const tick = new Tone.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: .001, decay: .018, sustain: 0, release: .01 }, volume: -14 }).connect(soft)
  const bell = new Tone.PolySynth(Tone.Synth, { oscillator: { type: 'sine' }, envelope: { attack: .003, decay: .16, sustain: 0, release: .1 }, volume: -9 }).connect(out)

  let last = 0
  const tap = (note, vel, len = .04) => {
    last = Math.max(Tone.now(), last + .01) // synth satu suara menolak dua nada di waktu yang sama
    body.triggerAttackRelease(note, len, last, vel)
    tick.triggerAttackRelease(.02, last, vel)
  }
  const ring = (notes, gap) => notes.forEach((n, i) => bell.triggerAttackRelease(n, .1, Tone.now() + i * gap, .7))

  return {
    tap: () => tap('G3', .55),
    key: () => tap('C2', 1, .1),
    open: () => tap('C4', .45),
    close: () => tap('E3', .45),
    check: () => { tap('G3', .4); ring(['E5', 'A5'], .06) },
    uncheck: () => tap('D3', .5),
    stage: () => ring(['C5', 'E5', 'G5', 'C6'], .09),
  }
}

export async function play(name) {
  if (muted) return
  const asked = performance.now()
  const Tone = await load()
  if (!Tone) return
  try {
    await Tone.start()
    kit ??= build(Tone)
    // Kalau Tone baru selesai dimuat jauh setelah diklik, lebih baik diam.
    if (performance.now() - asked < 400) kit[name]()
  } catch { /* suara gagal tidak boleh mengganggu halaman */ }
}

const icon = () => `<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>${muted ? '<path d="M16 9.5l5 5M21 9.5l-5 5"/>' : '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>'}</svg>`

export function initSound() {
  const btn = document.getElementById('sound')
  const show = () => { btn.innerHTML = icon(); btn.setAttribute('aria-pressed', !muted) }
  btn.onclick = () => {
    muted = !muted
    try { localStorage.setItem(KEY, muted ? '1' : '0') } catch { /* abaikan */ }
    show()
    play('tap')
  }
  show()

  // Satu pendengar untuk semua tombol dan link. Yang punya suara sendiri pakai data-sound.
  // Fase capture: aria-expanded masih nilai lama saat dibaca.
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button, a')
    if (!el || el === btn) return
    const open = el.getAttribute('aria-expanded')
    play(el.dataset.sound ?? (open === 'false' ? 'open' : open === 'true' ? 'close' : 'tap'))
  }, true)

  if (document.readyState === 'complete') load()
  else addEventListener('load', load, { once: true })
}
