import { siGithub } from '../tool-icons.js'
import { t } from '../i18n.js'
import { mascot } from '../art/mascots.js'

const REPO = 'https://github.com/SwanVods/dev-path-2027'
const emoji = (e) => `<span aria-hidden="true">${e}</span>`

export const credit = (edge = '#ecd3a4') => `<div class="mx-auto flex w-fit max-w-full items-center gap-3 rounded-[26px] bg-shell py-2 pr-2 pl-5 text-ink chunk" style="--h:4px;--edge:${edge}">
  <p class="text-sm leading-snug font-semibold sm:text-[15px]">Created by <b class="font-extrabold">Arief G</b> ${emoji('🧑‍💻')} <span class="inline-block">with help from <b class="font-extrabold">Claude AI</b> ${emoji('🤖')},</span> <b class="inline-block font-extrabold">feiralabs ${emoji('🧪')}</b></p>
  <a href="${REPO}" target="_blank" rel="noopener" aria-label="${t().repo}" class="chunk grid size-11 shrink-0 place-items-center rounded-2xl bg-ink text-cream" style="--h:4px;--edge:#241722"><svg viewBox="0 0 24 24" class="size-6" fill="currentColor" aria-hidden="true"><path d="${siGithub.path}"/></svg></a></div>`

// Footer dengan bukit kecil dan beberapa maskot yang lagi nongkrong.
export const meadow = () => `<footer class="relative mt-16 overflow-hidden pt-24 pb-8">
  <svg class="absolute inset-x-0 bottom-0 h-44 w-full" viewBox="0 0 1200 176" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52c300-56 900-56 1200 0v124H0z" fill="#d3dba4"/><path d="M0 104c260-60 480-46 700-14s360 14 500-20v106H0z" fill="#b6d093"/></svg>
  <div class="relative mb-5 flex items-end justify-center gap-6 sm:gap-10">${['qa', 'fullstack', 'sre', 'game'].map((id) => mascot(id, 'size-16 sm:size-20')).join('')}</div>
  <div class="wrap relative">${credit('#86ab66')}</div></footer>`
