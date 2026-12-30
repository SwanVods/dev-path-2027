// Teks antarmuka. Teks konten ada di src/data.
const KEY = 'devpath:lang'

const ui = {
  id: {
    dev: 'DEV, pilih class', tagline: 'roadmap belajar buat developer',
    back: 'Kembali', pick: 'Pilih class-mu', all: 'Semua class', other: 'Pilih class lain',
    start: 'Enaknya mulai proyek dari mana?', tips: 'Biar nggak ribet di tengah jalan',
    tools: 'Tool yang sering kepake', split: 'Bagi tugas sama AI', give: 'Kasih ke AI', keep: 'Kerjain sendiri',
    boss: 'Boss terakhir', quest: 'Quest', here: 'Mulai di sini', next: 'Berikutnya',
    done: (a, b) => `${a}/${b} selesai`, topics: (a, b) => `${a}/${b} topik`, tick: (n) => `Udah bisa: ${n}`,
    filter: 'Saring topik', progress: 'Progres bare minimum',
    any: 'Semua', T: 'Tahu', K: 'Kuasai', H: 'Hafal',
    hint: {
      all: 'Klik topiknya buat lihat isinya, dan centang kalau kamu udah bisa.',
      min: 'Usahain yang ini beres dulu sebelum kamu ngelamar kerja pertama.',
      T: 'Cukup ngerti konsepnya dan tahu kapan dipakai.',
      K: 'Kamu harus bisa ngerjain ini walaupun AI-nya lagi mati.',
      H: 'Yang ini harus udah di luar kepala, tanpa buka Google.',
    },
    reset: 'Reset progres class ini', sure: 'Yakin? Klik sekali lagi, Basecamp nggak ikut kehapus kok', cleared: 'Udah direset',
    sound: 'Suara', lang: 'Ganti ke bahasa Inggris', repo: 'Lihat kodenya di GitHub',
  },
  en: {
    dev: 'DEV, choose a class', tagline: 'a learning roadmap for developers',
    back: 'Back', pick: 'Pick your class', all: 'All classes', other: 'Pick another class',
    start: 'Where do you even start?', tips: 'A few things that will save you trouble',
    tools: 'Tools you will run into', split: 'Splitting the work with AI', give: 'Let AI do it', keep: 'Do it yourself',
    boss: 'Final boss', quest: 'Quest', here: 'Start here', next: 'Up next',
    done: (a, b) => `${a}/${b} done`, topics: (a, b) => `${a}/${b} topics`, tick: (n) => `I can do this: ${n}`,
    filter: 'Filter topics', progress: 'Bare minimum progress',
    any: 'All', T: 'Know', K: 'Master', H: 'Memorize',
    hint: {
      all: 'Click a topic to see what it covers, and tick it once you can do it.',
      min: 'Try to get through these before you apply for your first job.',
      T: 'Understanding the idea and when to use it is enough.',
      K: 'You should manage this even when the AI is down.',
      H: 'These should come to you without opening Google.',
    },
    reset: 'Reset this class', sure: 'Sure? Click again, Basecamp will stay as it is', cleared: 'All reset',
    sound: 'Sound', lang: 'Switch to Indonesian', repo: 'See the code on GitHub',
  },
}

let lang = 'id'
try { if (localStorage.getItem(KEY) === 'en') lang = 'en' } catch { /* pakai Indonesia */ }

export const getLang = () => lang
export const t = () => ui[lang]
export function toggleLang() {
  lang = lang === 'id' ? 'en' : 'id'
  try { localStorage.setItem(KEY, lang) } catch { /* abaikan */ }
}
export { ui }
