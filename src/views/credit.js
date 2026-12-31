import { siGithub } from '../tool-icons.js'
import { t } from '../i18n.js'
import { mascot } from '../art/mascots.js'

const REPO = 'https://github.com/SwanVods/dev-path-2027'
const emoji = (e) => `<span aria-hidden="true">${e}</span>`

export const credit = (edge = '#ecd3a4') => `<div class="chunk mx-auto flex w-fit max-w-full items-center gap-2 rounded-full bg-shell py-1 pr-1 pl-3.5 text-ink" style="--h:3px;--edge:${edge}">
  <p class="text-xs font-semibold text-soft">Made by <b class="font-extrabold text-ink">Arief G</b> ${emoji('🧑‍💻')} <span aria-hidden="true">·</span> <span class="inline-block">Built with <b class="font-extrabold text-ink">Claude AI</b> ${emoji('🤖')}</span></p>
  <a href="${REPO}" target="_blank" rel="noopener" aria-label="${t().repo}" class="relative grid size-7 shrink-0 place-items-center rounded-full bg-ink text-cream transition-transform before:absolute before:-inset-2 hover:scale-110"><svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true"><path d="${siGithub.path}"/></svg></a></div>`

// Footer dengan bukit kecil dan beberapa maskot yang lagi nongkrong.
export const meadow = () => `<footer class="relative mt-16 overflow-hidden pt-24 pb-8">
  <svg class="absolute inset-x-0 bottom-0 h-44 w-full" viewBox="0 0 1200 176" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52c300-56 900-56 1200 0v124H0z" fill="#d3dba4"/><path d="M0 104c260-60 480-46 700-14s360 14 500-20v106H0z" fill="#b6d093"/></svg>
  <div class="relative mb-5 flex items-end justify-center gap-6 sm:gap-10">${['qa', 'fullstack', 'sre', 'game'].map((id) => mascot(id, 'size-16 sm:size-20')).join('')}</div>
  <div class="wrap relative">${credit('#86ab66')}</div></footer>`
