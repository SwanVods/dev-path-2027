import base from './base.js'
import frontend from './roles/frontend.js'
import backend from './roles/backend.js'
import fullstack from './roles/fullstack.js'
import mobile from './roles/mobile.js'
import qa from './roles/qa.js'
import devops from './roles/devops.js'
import sre from './roles/sre.js'
import data from './roles/data.js'
import ai from './roles/ai.js'
import security from './roles/security.js'
import game from './roles/game.js'
import embedded from './roles/embedded.js'
import baseEn from './en/base.js'
import toolsEn from './en/tools.js'
import frontendEn from './en/frontend.js'
import backendEn from './en/backend.js'
import fullstackEn from './en/fullstack.js'
import mobileEn from './en/mobile.js'
import qaEn from './en/qa.js'
import devopsEn from './en/devops.js'
import sreEn from './en/sre.js'
import dataEn from './en/data.js'
import aiEn from './en/ai.js'
import securityEn from './en/security.js'
import gameEn from './en/game.js'
import embeddedEn from './en/embedded.js'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Topik ditulis ringkas sebagai ['K*', nama, penjelasan]. Tanda * berarti bare minimum.
// Id selalu dari nama Indonesia, jadi centang tetap sama waktu bahasanya diganti.
const stage = (owner, s, en) => ({
  title: en?.title ?? s.title,
  desc: en ? en.desc : s.desc,
  quest: en?.quest ?? s.quest,
  topics: s.topics.map(([flag, name, desc]) => {
    const [n, d] = en ? en.topics[name] : [name, desc]
    return { id: `${owner}/${slug(name)}`, level: flag[0], min: flag.includes('*'), name: n, desc: d }
  }),
})

const build = (r, en) => ({
  ...r,
  ...(en && {
    ...en,
    start: r.start.map(([, , cmd], i) => [...en.start[i], cmd]),
    tools: r.tools.map(([name, use, icon]) => [name, toolsEn[use], icon]),
  }),
  stages: [stage('base', base, en && baseEn), ...r.stages.map((s, i) => stage(r.id, s, en?.stages[i]))],
})

const all = [
  [frontend, frontendEn],
  [backend, backendEn],
  [fullstack, fullstackEn],
  [mobile, mobileEn],
  [qa, qaEn],
  [devops, devopsEn],
  [sre, sreEn],
  [data, dataEn],
  [ai, aiEn],
  [security, securityEn],
  [game, gameEn],
  [embedded, embeddedEn],
]

export const roles = { id: all.map(([r]) => build(r)), en: all.map(([r, en]) => build(r, en)) }
export const topicsOf = (role) => role.stages.flatMap((s) => s.topics)
