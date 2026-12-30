// Stage pertama yang sama buat semua class. Progresnya ikut kebawa antar class.
export default {
  title: 'Basecamp',
  desc: 'Ini bekal yang kepake di semua class, jadi begitu beres di sini otomatis kecentang juga di class lain.',
  quest: 'Coba bikin repo publik, kerjain satu fitur di branch, lalu buka pull request dan baca ulang diff-nya sampai kamu yakin buat merge.',
  topics: [
    ['K*', 'Git & pull request', 'Selain clone, commit, dan push, kamu perlu bisa rebase, beresin conflict, dan balikin commit yang terlanjur salah.'],
    ['H*', 'Perintah terminal', 'Yang paling sering diketik itu cd, ls, cat, grep, find, chmod, ps, kill, curl, dan ssh, ditambah pipe | dan redirect >.'],
    ['K*', 'Satu bahasa sampai dalam', 'Pilih satu bahasa terus tekuni sampai kamu nyaman sama tipe data, error handling, async, dan module-nya.'],
    ['K*', 'Debugging sistematis', 'Mulai dari baca stack trace, ulangi bug-nya, lalu coba satu dugaan sekali jalan. Skill ini kepake banget waktu AI ikutan bingung.'],
    ['T*', 'Cara kerja web', 'Kamu harus bisa cerita apa yang terjadi dari ngetik URL sampai halamannya muncul, lewat DNS, TLS, HTTP, sampai dirender browser.'],
    ['K*', 'Kerja dengan AI agent', 'AI kerjanya jauh lebih bener kalau spec-nya jelas dan tugasnya kecil. Tetap jalanin test-nya dan baca diff-nya sebelum diterima.'],
    ['T*', 'Batas kemampuan LLM', 'LLM bisa ngarang nama API dan kedengeran yakin padahal salah. Secret dan data pelanggan juga jangan pernah kamu tempel ke sana.'],
    ['T', 'Struktur data & Big-O', 'Kenalan sama array, hash map, set, stack, queue, dan tree, sekalian paham kenapa O(n²) jadi lemot begitu datanya banyak.'],
  ],
}
