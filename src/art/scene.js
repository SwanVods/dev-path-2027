import { mascot } from './mascots.js'

export const tree = (x, y, s = 1, c = '#9dc48a', d = '#7fa96e') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="1" rx="26" ry="5" fill="#4a3548" opacity=".12"/><rect x="-4" y="-26" width="8" height="28" rx="3" fill="#a87b5c"/><path d="M0-86c22 0 32 18 30 36S16-22 0-22s-28-10-30-28 8-36 30-36z" fill="${d}"/><path d="M-3-86c19 0 27 17 25 32S10-27-4-27s-24-9-26-23 6-36 27-36z" fill="${c}"/></g>`

const cloud = (x, y, s, o = 1) => `<g class="cloud"><path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M20 60a24 24 0 0 1 2-48A38 38 0 0 1 94 4a29 29 0 0 1 50 14 21 21 0 0 1 0 42z" fill="#fffdf6"/></g>`

const stand = (id, x, y, w) => `<g class="buddy"><ellipse cx="${x + w / 2}" cy="${y + w * .9}" rx="${w * .36}" ry="${w * .06}" fill="#4a3548" opacity=".16"/>${mascot(id, 'bob', `x="${x}" y="${y}" width="${w}" height="${w}"`)}</g>`

export const scene = () => `<svg class="absolute inset-0 size-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6e2"/><stop offset=".75" stop-color="#ffe2bd"/></linearGradient>
    <linearGradient id="lake" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#bfe0e6"/><stop offset="1" stop-color="#a5d2df"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  <circle class="sun" cx="800" cy="400" r="330" fill="#ffe9b4"/><circle class="sun" cx="800" cy="400" r="250" fill="#ffdf95"/>
  ${cloud(180, 130, 1.3)}${cloud(1230, 90, 1.5)}${cloud(980, 60, .7, .8)}${cloud(480, 70, .8, .8)}${cloud(30, 330, .8, .7)}${cloud(1420, 320, .9, .7)}
  <g class="far"><path d="M0 590c150-110 270-130 420-40 110 66 200 30 330-20 190-73 300-40 430 30 140 76 270-60 420-40v380H0z" fill="#f1dcae"/></g>
  <g class="mid"><path d="M0 680c200-120 380-90 560-20 200 78 420 40 600-20 170-57 320-30 440 30v230H0z" fill="#d3dba4"/>
    <path d="M1110 676c70-26 190-26 250-6 40 14 20 34-60 40-90 7-250-8-190-34z" fill="url(#lake)"/>
    ${tree(250, 640, .75)}${tree(310, 632, .95, '#b4cf8c', '#93b26c')}${tree(1470, 648, .9)}${tree(1530, 662, .7, '#b4cf8c', '#93b26c')}${tree(500, 652, .55)}${tree(1040, 672, .6, '#b4cf8c', '#93b26c')}</g>
  <g class="near"><path d="M0 790c260-90 520-90 800-70s560-10 800 50v130H0z" fill="#b6d093"/>
    <path d="M735 726c10 34-70 48-90 80-20 34 40 60 20 94h270c30-44-50-62-30-96 18-30 60-40 50-78z" fill="#fbe8c4"/>
    ${tree(120, 806, 1.3)}${tree(1500, 800, 1.35, '#a9cc86', '#86ab66')}${tree(40, 850, 1, '#a9cc86', '#86ab66')}
    <g fill="#fff6e2"><circle cx="330" cy="850" r="5"/><circle cx="350" cy="866" r="4"/><circle cx="1290" cy="860" r="5"/><circle cx="560" cy="870" r="4"/><circle cx="1080" cy="872" r="5"/></g>
    ${stand('data', 215, 680, 130)}${stand('frontend', 415, 700, 136)}${stand('backend', 610, 698, 122)}${stand('ai', 868, 698, 122)}${stand('qa', 1050, 700, 136)}${stand('devops', 1240, 684, 130)}</g>
</svg>`
