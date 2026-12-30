import gsap from 'gsap'
import { topicsOf } from '../data/index.js'
import { mascot } from '../art/mascots.js'
import { back, check, chev, star } from '../art/icons.js'
import * as logos from '../tool-icons.js'
import { clear, count, isDone, setDone } from '../store.js'
import { drawTrail } from '../trail.js'
import { play } from '../sound.js'
import { t as tr } from '../i18n.js'
import { credit } from './credit.js'

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const step = ([title, note = '', cmd], i) => `<li class="step relative flex flex-col rounded-3xl bg-shell p-5 pt-8 chunk">
  <span class="absolute -top-5 left-5 grid size-11 place-items-center rounded-2xl font-display text-xl" style="background:var(--c);box-shadow:0 4px 0 var(--d)">${i + 1}</span>
  <h3 class="text-lg">${esc(title)}</h3>${note ? `<p class="mt-2.5 text-soft">${esc(note)}</p>` : ''}
  ${cmd ? `<div class="mt-auto pt-3"><code class="block rounded-xl bg-ink px-3 py-2 text-sm break-words text-cream">${esc(cmd)}</code></div>` : ''}</li>`

const topic = (t) => `<li class="topic rounded-2xl" data-id="${t.id}" data-level="${t.level}" data-min="${+t.min}">
  <div class="flex items-start">
    <label class="tick mt-0.5"><input type="checkbox" class="sr-only" ${isDone(t.id) ? 'checked' : ''} aria-label="${esc(tr().tick(t.name))}"><span>${check}</span></label>
    <div class="min-w-0 grow">
      <button class="more flex min-h-12 w-full items-center gap-1 rounded-xl sm:gap-2 py-1.5 pr-1 text-left" aria-expanded="false">
        <span class="name grow leading-snug font-bold">${esc(t.name)} <span class="next hidden rounded-full bg-coral-deep px-2 py-0.5 align-[2px] text-[13px] font-extrabold whitespace-nowrap text-white">${tr().here}</span></span>
        ${t.min ? star + '<span class="sr-only">bare minimum</span>' : ''}<span class="chip chip-${t.level}">${tr()[t.level]}</span>${chev}</button>
      <div class="fold"><div><p class="pr-4 pb-3 text-[16px] text-soft">${esc(t.desc)}</p></div></div>
    </div>
  </div></li>`

const stage = (s, i) => `<li class="stage relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-2 pb-16 md:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)] md:gap-x-4 md:pb-24" data-i="${i}">
  <div class="node relative z-10 col-start-1 row-start-1 grid size-11 place-items-center self-start justify-self-center rounded-full border-4 border-shell font-display text-xl md:col-start-2 md:size-18 md:text-3xl" style="background:var(--c);box-shadow:0 5px 0 var(--d)"><span class="num">${i + 1}</span>
    <svg class="flag absolute bottom-[70%] left-1/2 hidden h-14 w-11 overflow-visible" viewBox="0 0 44 56" aria-hidden="true"><path d="M4 56V4" stroke="#4a3548" stroke-width="5" stroke-linecap="round"/><path d="M6 5q14-5 20 1t16 0v20q-10 6-18 0T6 27z" fill="#e4603f"/></svg></div>
  <div class="col-start-2 mb-4 md:row-start-1 md:mb-0 ${i % 2 ? 'md:col-start-3' : 'md:col-start-1 md:text-right'}">
    <div class="md:sticky md:top-40 md:pt-2"><h3 class="text-[26px] md:text-[32px]">${esc(s.title)}</h3>${s.desc ? `<p class="mt-2.5 text-soft">${esc(s.desc)}</p>` : ''}<p class="stat mt-1 font-extrabold"></p></div></div>
  <div class="col-start-2 md:row-start-1 ${i % 2 ? 'md:col-start-1' : 'md:col-start-3'}">
    <div class="chunk rounded-3xl bg-shell p-2 sm:p-3"><ul class="divide-y-2 divide-dotted divide-sand">${s.topics.map(topic).join('')}</ul>
      <div class="mt-2 rounded-2xl px-4 py-1" style="background:color-mix(in srgb, var(--c) 38%, #fffcf4)"><button class="more flex min-h-11 w-full items-center justify-between gap-2 text-left font-display" aria-expanded="false">${tr().quest}${chev}</button><div class="fold"><div><p class="pb-3">${esc(s.quest)}</p></div></div></div>
    </div></div></li>`

const tool = ([name, use, icon]) => `<li class="flex items-center gap-3 rounded-2xl bg-shell p-3 chunk" style="--h:4px">
  <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-sand">${icon ? `<svg viewBox="0 0 24 24" class="size-6" fill="currentColor" aria-hidden="true"><path d="${logos[icon].path}"/></svg>` : `<span class="font-display text-xl" aria-hidden="true">${name[0].toUpperCase()}</span>`}</span>
  <span><b class="block leading-tight font-extrabold">${esc(name)}</b><span class="block text-[15px] leading-snug text-soft">${esc(use)}</span></span></li>`

const filters = () => [['all', tr().any], ['min', `${star}Bare minimum`], ...['T', 'K', 'H'].map((k) => [k, tr()[k]])]

let filter = 'all' // tetap diingat waktu ganti bahasa

export default function roadmap(app, { go, motion, role, relang }) {
  const topics = topicsOf(role)
  const mins = topics.filter((t) => t.min)
  const $ = (s) => app.querySelector(s)
  const $$ = (s) => [...app.querySelectorAll(s)]

  app.innerHTML = `<div style="--c:${role.color};--d:${role.dark}">
    <header class="relative overflow-hidden" style="background:var(--c)">
      <svg class="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90c190-90 340-60 520-10s420 40 680-50v130H0z" fill="#fff" opacity=".28"/><path d="M0 120c260-60 480-50 700-10s360 20 500-20v70H0z" fill="#fff6e2"/></svg>
      <div class="wrap relative py-5"><a href="#class" class="chunk inline-flex min-h-11 items-center gap-1 rounded-full bg-cream py-2 pr-5 pl-3 font-extrabold" style="--h:4px;--edge:var(--d)">${back}${tr().all}</a>
        <div class="grid items-end gap-2 pt-6 pb-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:pb-14">
          <div class="pb-4 sm:pb-16"><h1 tabindex="-1" class="text-[clamp(36px,6vw,60px)]">${role.name}</h1><p class="mt-5 max-w-[34ch] text-xl font-semibold">${esc(role.hook)}</p></div>
          ${mascot(role.id, 'hero size-44 justify-self-end sm:size-64')}</div></div>
    </header>

    <section class="wrap pt-8 pb-20">
      <h2 class="mb-10 text-[clamp(26px,4vw,38px)]">${tr().start}</h2>
      <ol class="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">${role.start.map(step).join('')}</ol>
      <div class="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">${mascot(role.id, 'size-24 shrink-0 sm:size-32')}
        <div class="relative w-full rounded-3xl p-5 sm:p-6" style="background:color-mix(in srgb, var(--c) 45%, #fffcf4)"><span class="absolute -top-2 left-10 size-6 rotate-45 rounded-sm sm:top-1/2 sm:-left-2 sm:-mt-3" style="background:inherit"></span>
          <h3 class="relative text-xl">${tr().tips}</h3><ul class="relative mt-3.5 grid list-disc gap-1.5 pl-5">${role.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div>
    </section>

    <section class="bg-sand/45 pt-14" aria-labelledby="map-title">
      <h2 id="map-title" class="wrap text-center text-[clamp(28px,4.5vw,44px)]">Roadmap</h2>
      <div class="sticky top-0 z-30 mt-5 border-y-2 border-sand bg-cream">
        <div class="wrap flex flex-col gap-1 py-2 lg:flex-row lg:items-center lg:gap-5">
          <div class="-mx-4 flex gap-1 overflow-x-auto px-4 py-1 lg:mx-0 lg:px-1" role="group" aria-label="${tr().filter}">${filters().map(([k, l]) => `<button class="filter" data-f="${k}" aria-pressed="${k === 'all'}">${l}</button>`).join('')}</div>
          <div class="flex grow items-center gap-3 pb-1 lg:pb-0"><div class="h-4 grow overflow-hidden rounded-full bg-sand" role="progressbar" aria-label="${tr().progress}" aria-valuemin="0" aria-valuemax="${mins.length}"><div class="bar h-full w-full origin-left rounded-full" style="background:var(--d)"></div></div><span class="tally text-[15px] font-extrabold whitespace-nowrap"></span></div>
        </div></div>
      <p class="hint wrap mt-6 mb-10 text-center text-soft" aria-live="polite"></p>
      <div class="wrap"><div class="trail relative"><svg class="absolute inset-0 size-full overflow-visible" aria-hidden="true"></svg>
        <div class="walker pointer-events-none absolute top-0 left-0 z-20 size-12 motion-reduce:hidden md:size-20">${mascot(role.id, 'size-full')}</div>
        <ol>${role.stages.map(stage).join('')}</ol></div></div>
    </section>

    <section class="wrap py-16"><h2 class="mb-6 text-[clamp(26px,4vw,38px)]">${tr().tools}</h2>
      <ul class="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">${role.tools.map(tool).join('')}</ul></section>

    <section class="py-16" style="background:color-mix(in srgb, var(--c) 45%, #fff6e2)"><div class="wrap"><h2 class="mb-6 text-[clamp(26px,4vw,38px)]">${tr().split}</h2>
      <div class="grid gap-6 md:grid-cols-2">${[[tr().give, role.ai.give], [tr().keep, role.ai.keep]].map(([h, l]) => `<div class="chunk rounded-3xl bg-shell p-6" style="--edge:var(--d)"><h3 class="mb-3 text-xl">${h}</h3><ul class="grid list-disc gap-1.5 pl-5">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>

    <section class="relative overflow-hidden bg-ink py-16 text-cream"><div class="wrap grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
      <div><p class="font-bold text-[#f7cf82]">${tr().boss}</p><h2 class="mt-1 text-[clamp(28px,4.5vw,44px)]">${esc(role.boss.title)}</h2><p class="mt-3 max-w-[56ch] text-lg">${esc(role.boss.desc)}</p>
        <ul class="mt-6 grid gap-2">${role.boss.req.map((r) => `<li class="flex gap-3"><span class="mt-1 text-[#f7cf82]">${check}</span>${esc(r)}</li>`).join('')}</ul></div>
      <svg viewBox="0 0 240 220" class="boss mx-auto w-56 md:w-72" aria-hidden="true"><path d="M20 210V84h26v18h22V84h26v18h52V84h26v18h22V84h26v126z" fill="#7b5c78"/><path d="M20 210V84h26v18h22V84h26v18h24v108z" fill="#96738f"/><path d="M88 102V44h18v14h28V44h18v58z" fill="#a9859f"/><path d="M94 210v-40a26 26 0 0 1 52 0v40z" fill="#2f2030"/><g fill="#f2b134"><path d="M42 138l22 9q-4 11-13 9-9-3-9-18zM198 138l-22 9q4 11 13 9 9-3 9-18z"/></g><path d="M120 44V8" stroke="#f3e3c4" stroke-width="5" stroke-linecap="round"/><path class="pennant" d="M122 9q16-5 24 1t18 0v20q-12 6-20 0t-22 2z" fill="#e4603f"/><g fill="#f3e3c4"><path d="M100 176l7 13 6-13zM114 172l6 14 7-14zM128 176l6 13 7-13z"/></g></svg>
    </div></section>
    <footer class="bg-ink pb-8 text-cream"><div class="wrap flex flex-wrap items-center gap-4"><a href="#class" class="chunk inline-flex min-h-11 items-center rounded-full bg-cream px-5 font-extrabold text-ink" style="--h:4px;--edge:#a9859f">${tr().other}</a><button class="reset min-h-11 rounded-full px-3 font-bold underline underline-offset-4">${tr().reset}</button></div><div class="wrap mt-14">${credit('#a9859f')}</div></footer>
  </div>`

  const redraw = drawTrail($('.trail'), motion)
  if (!relang) filter = 'all'
  const shown = (t) => filter === 'all' || (filter === 'min' ? t.min : t.level === filter)

  function sync() {
    const n = count(mins)
    $('.tally').textContent = `Bare minimum ${n}/${mins.length}`
    $('[role=progressbar]').setAttribute('aria-valuenow', n)
    gsap.to($('.bar'), { scaleX: n / mins.length, duration: motion ? .5 : 0, ease: 'back.out(2)' })
    const next = mins.find((t) => !isDone(t.id))?.id
    $$('.topic').forEach((li) => li.querySelector('.next').classList.toggle('hidden', li.dataset.id !== next))
    if (next) $(`[data-id="${next}"] .next`).textContent = n ? tr().next : tr().here
    role.stages.forEach((s, i) => {
      const el = $(`.stage[data-i="${i}"]`)
      const c = count(s.topics)
      el.querySelector('.stat').textContent = c ? tr().done(c, s.topics.length) : ''
      el.querySelector('.flag').classList.toggle('hidden', c < s.topics.length)
    })
  }

  function applyFilter() {
    $$('.filter').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === filter))
    $('.hint').textContent = tr().hint[filter]
    role.stages.forEach((s, i) => {
      s.topics.forEach((t) => { $(`[data-id="${t.id}"]`).hidden = !shown(t) })
      $(`.stage[data-i="${i}"]`).hidden = !s.topics.some(shown)
    })
    redraw()
  }

  function burst(node) {
    const { width } = node.getBoundingClientRect()
    for (let k = 0; k < 14; k++) {
      const p = document.createElement('i')
      p.style.cssText = `position:absolute;left:50%;top:50%;width:11px;height:11px;border-radius:${k % 2 ? 50 : 3}%;background:${['#e4603f', '#f2b134', '#95c8ec', role.dark][k % 4]}`
      node.append(p)
      const a = (k / 14) * Math.PI * 2
      gsap.to(p, { x: Math.cos(a) * width * 1.3, y: Math.sin(a) * width * 1.3, rotation: 200, scale: 0, duration: .9, ease: 'power3.out', onComplete: () => p.remove() })
    }
  }

  $$('.more').forEach((b) => { b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true') })
  $$('.filter').forEach((b) => { b.onclick = () => { filter = b.dataset.f; applyFilter() } })
  $$('.topic input').forEach((box) => {
    box.onchange = () => {
      const li = box.closest('.topic')
      const el = box.closest('.stage')
      const s = role.stages[el.dataset.i]
      setDone(li.dataset.id, box.checked)
      sync()
      const full = box.checked && count(s.topics) === s.topics.length
      play(full ? 'stage' : box.checked ? 'check' : 'uncheck')
      if (!motion || !box.checked) return
      gsap.fromTo(box.nextElementSibling, { scale: .6 }, { scale: 1, duration: .5, ease: 'elastic.out(1.1,.45)' })
      if (full) {
        burst(el.querySelector('.node'))
        gsap.fromTo(el.querySelector('.flag'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .8, ease: 'elastic.out(1,.5)' })
      }
    }
  })
  $$('a[href="#class"]').forEach((a) => { a.onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go('class', a) } })

  // Reset minta klik kedua. Basecamp dipakai bersama class lain, jadi tidak ikut dihapus.
  const reset = $('.reset')
  reset.onclick = () => {
    if (!reset.dataset.sure) { reset.dataset.sure = 1; reset.textContent = tr().sure; return }
    delete reset.dataset.sure
    reset.textContent = tr().cleared
    clear(topics.filter((t) => !t.id.startsWith('base/')).map((t) => t.id))
    $$('.topic').forEach((li) => { li.querySelector('input').checked = isDone(li.dataset.id) })
    sync()
  }

  sync()
  applyFilter()

  if (motion) {
    if (!relang) gsap.from('.hero', { y: 160, scaleY: 1.2, transformOrigin: '50% 100%', duration: .8, ease: 'back.out(1.7)', delay: .35 })
    gsap.to('.hero', { y: -10, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.3 })
    if (!relang) gsap.from('.step', { y: 40, scale: .92, duration: .5, ease: 'back.out(1.6)', stagger: .06, delay: .5, clearProps: 'all' })
    gsap.to('.pennant', { skewY: 7, scaleX: .93, transformOrigin: '0% 50%', duration: .7, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  }
  return () => redraw.stop()
}
