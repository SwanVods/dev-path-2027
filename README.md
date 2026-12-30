# Dev Path 2027

Roadmap belajar buat developer, tampilannya kayak game. Tekan **DEV**, pilih class, ikuti jalurnya.

## Menjalankan

```bash
npm install
npm run dev      # server lokal
npm test         # cek kelengkapan konten
npm run build    # hasil statis di dist/
```

Dibangun dengan Vite, Tailwind CSS v4, GSAP, dan Tone.js (efek suara, ada di `src/sound.js`). Tanpa backend. Progres tersimpan di `localStorage`.

## Mengubah konten

Satu class satu file di `src/data/roles/`. Basecamp (dipakai semua class) ada di `src/data/base.js`.

```js
start:  [[langkah, catatan?, perintah?]]     // 6 langkah memulai proyek
tips:   ['...']                              // 3 tips
stages: [{ title, desc?, quest, topics: [['K*', nama, penjelasan]] }]
tools:  [[nama, kegunaan, ikon | null]]      // ikon harus diekspor di src/tool-icons.js
```

Kode topik: `T` tahu, `K` kuasai, `H` hafal. Tanda `*` berarti bare minimum.

Gaya teks: santai dan nyambung, seperti ngobrol sama teman sekantor. Hindari potongan kalimat pendek beruntun.

Progres disimpan berdasarkan nama topik, jadi mengganti nama topik akan mengosongkan centangnya.

Versi Inggris ada di `src/data/en/` dengan nama file yang sama. Topiknya dicocokkan lewat nama Indonesia, dan `npm test` gagal kalau ada yang belum diterjemahkan. Teks tombol dan judul ada di `src/i18n.js`.

Class baru juga perlu didaftarkan di `src/data/index.js` dan diberi maskot di `src/art/mascots.js`.
