import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { tree } from './art/scene.js'

gsap.registerPlugin(ScrollTrigger)

// Menggambar jalur berkelok yang melewati setiap node stage.
// Karena y selalu naik, posisi x maskot cukup dihitung dari y tanpa mengukur panjang path.
export function drawTrail(root, motion) {
  const svg = root.querySelector('svg')
  const walker = root.querySelector('.walker')
  const sprite = walker.firstElementChild
  let nodes = [], amp = 0, end = 0, frame = 0, y = 0

  const xAt = (py) => {
    const i = Math.max(0, nodes.findLastIndex((n) => n.y <= py))
    const a = nodes[i], b = nodes[i + 1]
    const span = b ? b.y - a.y : end - a.y
    if (!b || !span) return a.x
    return a.x + Math.sin(((py - a.y) / span) * Math.PI * 2) * amp * (i % 2 ? -1 : 1)
  }

  const place = () => {
    if (!nodes.length) return
    const half = walker.offsetWidth / 2
    const hop = motion ? Math.abs(Math.sin(y / 26)) * 9 : 0
    gsap.set(walker, { x: xAt(y) - half, y: y - half * 1.5 - hop })
    svg.querySelector('#lit rect')?.setAttribute('height', Math.max(0, y))
  }

  const draw = () => {
    const box = root.getBoundingClientRect()
    nodes = [...root.querySelectorAll('.stage:not([hidden]) .node')].map((n) => {
      const r = n.getBoundingClientRect()
      return { x: r.x - box.x + r.width / 2, y: r.y - box.y + r.height / 2 }
    })
    if (!nodes.length) return
    const wide = box.width >= 700
    amp = wide ? 44 : 8
    end = nodes.at(-1).y
    const pts = []
    for (let py = nodes[0].y; py < end; py += 8) pts.push(`${xAt(py).toFixed(1)} ${py.toFixed(1)}`)
    pts.push(`${nodes.at(-1).x} ${end}`)
    const d = 'M' + pts.join('L')
    const w = wide ? 26 : 14
    const line = (c, sw, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
    // Pohon berdiri di sisi kosong tiap kelokan.
    const trees = wide ? nodes.slice(0, -1).map((n, i) => {
      const span = nodes[i + 1].y - n.y, side = i % 2 ? 1 : -1
      return span < 260 ? '' : tree(n.x - side * -40, n.y + span * .3, .55) + tree(n.x + side * -40, n.y + span * .8, .45, '#b4cf8c', '#93b26c')
    }).join('') : ''
    svg.innerHTML = `<defs><clipPath id="lit"><rect x="-60" width="${box.width + 120}" height="0"/></clipPath></defs>
      ${line('#e9cf9d', w, 'transform="translate(0 5)"')}${line('#fffaf0', w)}<g clip-path="url(#lit)">${line('var(--c)', w)}</g>${line('var(--d)', 3, 'stroke-dasharray="2 14" opacity=".75"')}${trees}`
    y = motion ? Math.min(end, Math.max(nodes[0].y, y)) : nodes[0].y
    place()
  }

  const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { draw(); if (motion) ScrollTrigger.refresh() }) }
  const ro = new ResizeObserver(schedule)
  ro.observe(root)

  if (motion) {
    // Titik berjalan di 45% tinggi layar, dengan jeda kecil supaya terasa berlari menyusul.
    const pos = { p: 0 }
    gsap.to(pos, {
      p: 1, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 45%', end: 'bottom 45%', scrub: .5 },
      onUpdate: () => {
        const to = Math.min(end, Math.max(nodes[0]?.y ?? 0, pos.p * root.offsetHeight))
        if (Math.abs(to - y) > .5) gsap.set(sprite, { rotation: Math.sin(to / 26) * 6, transformOrigin: '50% 100%' })
        y = to
        place()
      },
    })
  }
  schedule.stop = () => { ro.disconnect(); cancelAnimationFrame(frame) }
  return schedule
}
