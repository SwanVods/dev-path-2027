import '@fontsource/mochiy-pop-one/latin.css'
import '@fontsource-variable/nunito'
import './style.css'
import gsap from 'gsap'
import { roles } from './data/index.js'
import { initSound } from './sound.js'
import { getLang, t, toggleLang } from './i18n.js'
import home from './views/home.js'
import classes from './views/classes.js'
import roadmap from './views/roadmap.js'

const app = document.getElementById('app')
const iris = document.getElementById('iris')
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const langBtn = document.getElementById('lang')
const route = () => decodeURIComponent(location.hash.slice(1))

let cleanup, ctx, anim, origin

// how: undefined = pindah halaman, 'first' = baru dibuka, 'lang' = cuma ganti bahasa.
function render(how) {
  const relang = how === 'lang'
  const y = scrollY
  cleanup?.()
  ctx?.revert()
  const id = route()
  const role = roles[getLang()].find((r) => r.id === id)
  const view = role ? roadmap : id === 'class' ? classes : home
  document.title = role ? `${role.name} · Dev Path 2027` : 'Dev Path 2027'
  document.documentElement.lang = getLang()
  langBtn.setAttribute('aria-label', t().lang)
  langBtn.innerHTML = ['id', 'en'].map((l) => `<span class="rounded-full px-2 py-1 ${l === getLang() ? 'bg-ink text-cream' : ''}">${l.toUpperCase()}</span>`).join('')
  document.getElementById('sound').setAttribute('aria-label', t().sound)
  ctx = gsap.context(() => { cleanup = view(app, { go, motion, role, relang }) }, app)
  scrollTo(0, relang ? y : 0)
  // Pindahkan fokus supaya pembaca layar tahu halamannya ganti.
  if (!how) app.querySelector('h1')?.focus({ preventScroll: true })
}

// Transisi lingkaran menutup ke titik yang ditekan, lalu membuka halaman baru.
function change() {
  if (!motion) return render()
  anim?.kill()
  const box = origin?.isConnected && origin.getBoundingClientRect()
  origin = null
  const x = box ? box.x + box.width / 2 : innerWidth / 2
  const y = box ? Math.min(innerHeight, Math.max(0, box.y + box.height / 2)) : innerHeight / 2
  const max = Math.hypot(innerWidth, innerHeight)
  const color = roles.id.find((r) => r.id === route())?.color ?? '#fbe8c4'
  gsap.set(iris, { visibility: 'visible', pointerEvents: 'auto', background: color, '--x': `${x}px`, '--y': `${y}px`, '--r': `${max}px` })
  anim = gsap.timeline()
    .to(iris, { '--r': '0px', duration: .5, ease: 'power3.out' })
    .add(() => { render(); gsap.set(iris, { '--x': '50%', '--y': '45%' }) })
    .to(iris, { '--r': `${max}px`, duration: .65, ease: 'power2.in' }, '+=.08')
    .set(iris, { visibility: 'hidden', pointerEvents: 'none' })
}

function go(id, el) {
  if (id === route()) return
  origin = el
  location.hash = id
}

addEventListener('hashchange', change)
langBtn.onclick = () => { toggleLang(); render('lang') }
initSound()
render('first')
