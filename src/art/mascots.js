// Tiap class adalah benda kerjanya yang hidup. Cahaya datang dari kiri atas.
const INK = '#4a3548'
const face = (x, y, s = 1, ink = INK) => `<g transform="translate(${x} ${y}) scale(${s})" class="face">
  <g class="eyes" fill="${ink}"><ellipse cx="-11" rx="3.6" ry="5"/><ellipse cx="11" rx="3.6" ry="5"/><circle cx="-9.8" cy="-2" r="1.3" fill="#fff"/><circle cx="12.2" cy="-2" r="1.3" fill="#fff"/></g>
  <path d="M-4.5 6q4.5 5 9 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
  <g fill="#f0785a" opacity=".45"><ellipse cx="-19" cy="6" rx="4" ry="2.6"/><ellipse cx="19" cy="6" rx="4" ry="2.6"/></g></g>`
const legs = (a, b, y = 102) => `<g fill="${INK}"><rect x="${a - 5}" y="${y - 8}" width="10" height="14" rx="5"/><rect x="${b - 5}" y="${y - 8}" width="10" height="14" rx="5"/></g>`
const arm = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`

const art = {
  frontend: `${legs(46, 74)}${arm('M18 66q-9 2-11 11M102 62q9-3 10-13')}
    <rect x="16" y="22" width="88" height="76" rx="13" fill="#d9764a"/><rect x="16" y="22" width="88" height="70" rx="13" fill="#fffaf0"/>
    <path d="M16 42V35a13 13 0 0 1 13-13h62a13 13 0 0 1 13 13v7z" fill="#ee8a5b"/><g fill="#fff6e2"><circle cx="29" cy="32" r="3.6"/><circle cx="40" cy="32" r="3.6"/><circle cx="51" cy="32" r="3.6"/></g>
    ${face(60, 62)}<rect x="30" y="79" width="26" height="6" rx="3" fill="#f6cfae"/><rect x="62" y="79" width="28" height="6" rx="3" fill="#95c8ec"/>`,
  backend: `${legs(46, 74)}${arm('M22 70q-9 0-13-8M98 70q9 2 12 10')}
    <rect x="22" y="14" width="76" height="84" rx="12" fill="#3f8068"/><rect x="22" y="14" width="70" height="84" rx="12" fill="#57a386"/>
    <rect x="29" y="21" width="56" height="16" rx="6" fill="#dff3e6"/><circle cx="38" cy="29" r="3" fill="#e4603f"/><circle cx="48" cy="29" r="3" fill="#f2b134"/><rect x="58" y="27" width="20" height="4" rx="2" fill="#8fcbb0"/>
    <rect x="29" y="41" width="56" height="32" rx="8" fill="#eaf8ee"/>${face(57, 54, .92)}
    <rect x="29" y="77" width="56" height="14" rx="6" fill="#dff3e6"/><rect x="36" y="82" width="28" height="4" rx="2" fill="#8fcbb0"/><circle cx="76" cy="84" r="3" fill="#57a386"/>`,
  fullstack: `${legs(46, 74)}${arm('M16 72q-9-2-11-10M104 72q9-2 11-10')}
    <path d="M18 78h84v6a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14z" fill="#d99a45"/>
    <rect x="13" y="68" width="94" height="13" rx="6.5" fill="#7a4a3c"/><path d="M12 63q8-7 16 0t16 0 16 0 16 0 16 0 16 0v6H12z" fill="#8dbb62"/>
    <path d="M18 58h84l-14 11-10-9z" fill="#f7cf55"/><path d="M18 60C18 30 34 18 60 18s42 12 42 42z" fill="#d99a45"/><path d="M18 58C18 30 34 18 58 18s36 12 36 40z" fill="#eeb25e"/>
    <g fill="#fff3d3"><ellipse cx="42" cy="29" rx="3.6" ry="2.2" transform="rotate(-20 42 29)"/><ellipse cx="60" cy="25" rx="3.6" ry="2.2"/><ellipse cx="77" cy="31" rx="3.6" ry="2.2" transform="rotate(20 77 31)"/></g>${face(58, 45)}`,
  mobile: `${legs(48, 72, 106)}${arm('M31 66q-10 2-12 12M89 58q10-3 12-12')}
    <rect x="29" y="10" width="62" height="92" rx="14" fill="#3e6d92"/><rect x="29" y="10" width="57" height="92" rx="14" fill="#5b93bd"/>
    <rect x="35" y="18" width="46" height="74" rx="8" fill="#eef8ff"/><rect x="50" y="21" width="16" height="4" rx="2" fill="#5b93bd"/>${face(58, 48, .86)}
    <g><rect x="40" y="68" width="10" height="10" rx="3" fill="#f3a6b7"/><rect x="53" y="68" width="10" height="10" rx="3" fill="#f4c95d"/><rect x="66" y="68" width="10" height="10" rx="3" fill="#8fcbb0"/></g>`,
  qa: `${legs(40, 62, 100)}<path d="M78 74l22 24" stroke="#8a4b5e" stroke-width="13" stroke-linecap="round"/><path d="M77 72l20 22" stroke="#b0637a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="51" cy="50" r="42" fill="#b9607a"/><circle cx="50" cy="49" r="40" fill="#dd8399"/><circle cx="51" cy="50" r="31" fill="#fff4f3"/><path d="M27 42a26 26 0 0 1 14-15" stroke="#f6c4cf" stroke-width="5" stroke-linecap="round" fill="none"/>${face(51, 50)}
    <g transform="translate(97 26)"><path d="M-9-4l-5-4M9-4l5-4M-10 3h-6M10 3h6M-3-9l-3-5M3-9l3-5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><ellipse rx="9" ry="10" fill="#e4603f"/><path d="M0-9v19" stroke="${INK}" stroke-width="2"/><circle cx="-4" cy="1" r="1.8" fill="${INK}"/><circle cx="4" cy="1" r="1.8" fill="${INK}"/></g>`,
  devops: `${legs(46, 74, 104)}${arm('M20 62q-9 4-11 13M100 62q9 4 11 13')}
    <g fill="#6d5aa8">${[0, 45, 90, 135].map((a) => `<rect x="49" y="9" width="22" height="98" rx="7" transform="rotate(${a} 60 58)"/>`).join('')}</g>
    <circle cx="60" cy="58" r="39" fill="#8573c0"/><circle cx="58" cy="56" r="36" fill="#a494da"/><circle cx="60" cy="58" r="27" fill="#f5f0ff"/>${face(60, 57)}`,
  sre: `${legs(46, 74, 98)}${arm('M16 76q-10 1-12 12M104 78q11 0 12-13')}
    <path d="M32 94a22 22 0 0 1-5-43 30 30 0 0 1 57-8 25 25 0 0 1 6 51z" fill="#6f9fad"/><path d="M32 89a20 20 0 0 1-4-38 30 30 0 0 1 56-8 23 23 0 0 1 4 46z" fill="#f2fafb"/>${face(58, 65, 1.05)}
    <path d="M50 27a12 12 0 0 1 24 0v5H50z" fill="#e4603f"/><path d="M55 27a7 7 0 0 1 6-7" stroke="#ffc3ae" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="45" y="31" width="34" height="7" rx="3.5" fill="${INK}"/><path d="M62 9V4M44 14l-4-4M80 14l4-4" stroke="#f2b134" stroke-width="4" stroke-linecap="round"/>`,
  data: `${legs(46, 74, 104)}${arm('M24 66q-10 0-13 9M96 66q10-2 12-12')}
    <path d="M24 26v62c0 8 16 14 36 14s36-6 36-14V26z" fill="#3f8779"/><path d="M24 26v62c0 8 14 13 30 14 18 0 34-6 34-14V26z" fill="#66b0a0"/>
    <ellipse cx="60" cy="26" rx="36" ry="13" fill="#c5ebe1"/><ellipse cx="60" cy="26" rx="25" ry="7.5" fill="#8fd0c1"/><path d="M24 80c0 8 16 14 36 14s36-6 36-14" fill="none" stroke="#c5ebe1" stroke-width="4"/>${face(57, 60, 1.05)}`,
  ai: `${legs(46, 74)}${arm('M22 68q-10 3-11 13M97 75q15 0 17-15')}
    <path d="M60 24V11" stroke="${INK}" stroke-width="4"/><path d="M60 0l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#f2b134"/>
    <rect x="12" y="46" width="12" height="24" rx="5" fill="#7d62ab"/><rect x="96" y="46" width="12" height="24" rx="5" fill="#7d62ab"/>
    <rect x="20" y="22" width="80" height="76" rx="22" fill="#8a6fb9"/><rect x="20" y="22" width="75" height="72" rx="22" fill="#b096dc"/><rect x="29" y="34" width="60" height="42" rx="15" fill="#4a3548"/>
    <g fill="#ffe9ad"><rect x="42" y="46" width="8" height="13" rx="4"/><rect x="68" y="46" width="8" height="13" rx="4"/></g><path d="M53 64q6 5 12 0" stroke="#ffe9ad" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#e4d7f6"><circle cx="50" cy="85" r="3"/><circle cx="60" cy="85" r="3"/><circle cx="70" cy="85" r="3"/></g>`,
  security: `${legs(48, 72)}${arm('M22 58q-10 3-12 13M98 58q10 3 12 13')}
    <path d="M60 8c12 9 26 12 40 12 2 40-10 66-40 82C30 86 18 60 20 20 34 20 48 17 60 8z" fill="#a4503f"/><path d="M58 9c12 9 24 12 36 12 2 38-10 63-36 78C32 84 18 60 20 21 34 21 46 18 58 9z" fill="#d57a65"/>
    <path d="M58 21c9 6 18 8 26 9 0 28-8 45-26 57-18-12-26-29-26-57 8-1 17-3 26-9z" fill="#ffe9e0"/>${face(58, 48)}<rect x="50" y="64" width="16" height="12" rx="3" fill="#f2b134"/><path d="M53 64v-3a5 5 0 0 1 10 0v3" fill="none" stroke="#c98c1b" stroke-width="3"/>`,
  game: `${legs(48, 72, 96)}
    <path d="M36 30h48c18 0 28 16 30 40 1 14-4 22-13 22-10 0-13-10-20-14H39c-7 4-10 14-20 14-9 0-14-8-13-22 2-24 12-40 30-40z" fill="#5e8a35"/><path d="M36 30h46c16 0 25 16 27 38 1 12-3 19-10 19-9 0-12-10-19-13H38c-7 3-10 14-19 14-9 0-14-7-13-20 2-22 12-38 30-38z" fill="#93c05f"/>
    <path d="M25 44h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="#fbffe9"/><g><circle cx="93" cy="47" r="4.6" fill="#e4603f"/><circle cx="101" cy="56" r="4.6" fill="#f2b134"/><circle cx="85" cy="56" r="4.6" fill="#95c8ec"/><circle cx="93" cy="65" r="4.6" fill="#f3a6b7"/></g>${face(61, 53, .84)}<rect x="40" y="23" width="12" height="9" rx="4" fill="#5e8a35"/><rect x="70" y="23" width="12" height="9" rx="4" fill="#5e8a35"/>`,
  embedded: `${legs(46, 74, 106)}<g fill="#c9a56b">${[34, 50, 66, 82].map((y) => `<rect x="8" y="${y}" width="104" height="8" rx="4"/>`).join('')}</g><g fill="#c9a56b">${[36, 56, 76].map((x) => `<rect x="${x}" y="9" width="8" height="16" rx="4"/>`).join('')}</g>
    <rect x="20" y="18" width="80" height="84" rx="13" fill="#4f3f3a"/><rect x="20" y="18" width="75" height="80" rx="13" fill="#6e5a50"/><rect x="31" y="36" width="54" height="42" rx="10" fill="#fff2da"/>${face(58, 54, .95)}<circle cx="32" cy="28" r="3.6" fill="#e6c79c"/><rect x="42" y="84" width="32" height="5" rx="2.5" fill="#a48a78"/>`,
}

export const mascot = (id, cls = '', attrs = '') => `<svg viewBox="0 0 120 120" class="mascot overflow-visible ${cls}" aria-hidden="true" ${attrs}>${art[id]}</svg>`
