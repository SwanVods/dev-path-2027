import gsap from 'gsap'
import { scene } from '../art/scene.js'
import { t } from '../i18n.js'
import { credit } from './credit.js'

export default function home(app, { go, motion, relang }) {
  app.innerHTML = `<div class="relative h-dvh min-h-[560px] overflow-hidden">
    ${scene()}
    <p class="absolute inset-x-0 top-0 p-5 pt-7 font-display text-lg sm:p-7 sm:text-center">Dev Path 2027</p>
    <div class="absolute inset-x-0 top-[12%] bottom-[25%] grid place-items-center">
      <div class="grid justify-items-center gap-12">
        <h1 class="sr-only">Dev Path 2027, ${t().tagline}</h1>
        <button class="keycap" data-sound="key" aria-label="${t().dev}"><i class="well"></i><i class="side"></i><i class="cap"><i class="dish"></i><b aria-hidden="true">DEV</b></i></button>
      </div>
    </div>
    <footer class="absolute inset-x-0 bottom-3 px-3">${credit('#86ab66')}</footer>
  </div>`

  const key = app.querySelector('.keycap')
  const start = () => { key.classList.add('down'); go('class', key) }
  key.onclick = start
  const onKey = (e) => { if (e.key === 'Enter' && e.target === document.body) key.click() }
  addEventListener('keydown', onKey)

  if (motion) {
    if (!relang) gsap.from(key, { y: -innerHeight * .8, duration: .9, ease: 'bounce.out' })
    if (!relang) gsap.from('.buddy', { y: 220, duration: .7, ease: 'back.out(1.5)', stagger: { each: .07, from: 'center' }, delay: .45 })
    gsap.to('.bob', { y: -9, duration: .9, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .23, repeat: -1, yoyo: true }, delay: 1.5 })
    gsap.to('.cloud', { x: 50, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 1.6, repeat: -1, yoyo: true } })
    const layers = [['.sun', 10], ['.far', 16], ['.mid', 28], ['.near', 44]].map(([s, d]) => [gsap.quickTo(s, 'x', { duration: .8, ease: 'power2.out' }), d])
    app.firstElementChild.onpointermove = (e) => { if (e.pointerType === 'mouse') layers.forEach(([to, d]) => to((.5 - e.clientX / innerWidth) * d)) }
    gsap.set('.far, .mid, .near', { scaleX: 1.07, transformOrigin: '50% 100%' })
  }
  return () => removeEventListener('keydown', onKey)
}
