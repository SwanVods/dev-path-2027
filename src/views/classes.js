import gsap from 'gsap'
import { roles, topicsOf } from '../data/index.js'
import { mascot } from '../art/mascots.js'
import { back } from '../art/icons.js'
import { count } from '../store.js'
import { getLang, t } from '../i18n.js'
import { meadow } from './credit.js'

const card = (r) => {
  const all = topicsOf(r)
  const n = count(all.filter((t) => t.id.startsWith(r.id)))
  return `<li class="flex"><a href="#${r.id}" class="card chunk flex w-full flex-col overflow-hidden rounded-3xl bg-shell" style="--edge:${r.dark}">
    <span class="grid place-items-center pt-5 pb-3" style="background:${r.color}">${mascot(r.id, 'size-24 sm:size-32')}</span>
    <span class="flex grow flex-col gap-1 p-4 sm:p-5"><span class="font-display text-[17px] leading-tight sm:text-xl">${r.name}</span>
    <span class="hidden text-[15px] leading-snug text-soft sm:block">${r.hook}</span>
    ${n ? `<span class="mt-auto pt-1 text-sm font-extrabold">${t().topics(count(all), all.length)}</span>` : ''}</span></a></li>`
}

export default function classes(app, { go, motion, relang }) {
  app.innerHTML = `<div class="flex min-h-dvh flex-col justify-between">
    <header class="wrap flex items-center justify-between py-5 pr-40 sm:pr-48"><a href="#" class="chunk flex min-h-11 items-center gap-1 rounded-full bg-sand py-2 pr-5 pl-3 font-extrabold" style="--h:4px">${back}${t().back}</a><span class="hidden font-display sm:block">Dev Path 2027</span></header>
    <div class="wrap">
      <h1 tabindex="-1" class="mt-4 mb-8 text-center text-[clamp(32px,5vw,50px)]">${t().pick}</h1>
      <ul class="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">${roles[getLang()].map(card).join('')}</ul>
    </div>
    ${meadow()}</div>`

  app.querySelectorAll('.card').forEach((a) => {
    a.onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(a.hash.slice(1), a) }
    if (!motion) return
    const m = a.querySelector('.mascot')
    a.onpointerenter = () => {
      gsap.killTweensOf(m)
      gsap.timeline()
        .to(m, { scaleY: .86, scaleX: 1.1, transformOrigin: '50% 100%', duration: .1 })
        .to(m, { y: -16, scaleY: 1.06, scaleX: .96, duration: .2, ease: 'power2.out' })
        .to(m, { y: 0, scaleY: 1, scaleX: 1, duration: .35, ease: 'bounce.out' })
    }
  })
  // clearProps supaya efek tekan milik CSS tetap jalan setelah animasi masuk.
  if (motion && !relang) gsap.from('li', { y: 50, scale: .85, opacity: 0, duration: .5, ease: 'back.out(1.6)', stagger: .04, delay: .25, clearProps: 'all' })
}
