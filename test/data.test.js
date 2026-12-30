import test from 'node:test'
import assert from 'node:assert/strict'
import * as icons from '../src/tool-icons.js'
import { roles as byLang, topicsOf } from '../src/data/index.js'
import { ui } from '../src/i18n.js'

const roles = byLang.id
const LEVELS = { T: 1, K: 1, H: 1 }

test('id role unik dan aman dipakai sebagai hash URL', () => {
  const ids = roles.map((r) => r.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.match(id, /^[a-z][a-z0-9-]*$/)
})

for (const role of roles) {
  test(`${role.id}: konten lengkap`, () => {
    const topics = topicsOf(role)
    assert.equal(new Set(topics.map((t) => t.id)).size, topics.length, 'id topik bentrok')
    for (const t of topics) {
      assert.ok(LEVELS[t.level], `level tidak dikenal: ${t.name}`)
      assert.ok(t.name && t.desc, `topik kosong: ${t.id}`)
    }
    for (const l of Object.keys(LEVELS)) assert.ok(topics.some((t) => t.level === l && !t.id.startsWith('base/')), `tidak ada topik level ${l}`)
    for (const s of role.stages) assert.ok(s.title && s.quest)
    for (const [name, use, icon] of role.tools) {
      assert.ok(name && use)
      if (icon) assert.ok(icons[icon], `ikon belum diekspor di tool-icons.js: ${icon} (${name})`)
    }
    assert.equal(role.start.length, 6)
    assert.equal(role.tips.length, 3)
    assert.ok(role.ai.give.length && role.ai.keep.length && role.boss.req.length)
  })
}

test('teks antarmuka lengkap di dua bahasa', () => {
  assert.deepEqual(Object.keys(ui.en), Object.keys(ui.id))
  assert.deepEqual(Object.keys(ui.en.hint), Object.keys(ui.id.hint))
})

byLang.en.forEach((en, i) => {
  test(`${en.id}: versi Inggris sepadan`, () => {
    const id = roles[i]
    assert.deepEqual(topicsOf(en).map((t) => t.id), topicsOf(id).map((t) => t.id), 'id topik harus sama biar progres nyambung')
    for (const t of topicsOf(en)) assert.ok(t.name && t.desc, `belum diterjemahkan: ${t.id}`)
    for (const [name, use] of en.tools) assert.ok(use, `kegunaan tool belum diterjemahkan: ${name}`)
    assert.equal(en.start.length, id.start.length)
    en.start.forEach(([a, b, c], k) => { assert.ok(a && b); assert.equal(c, id.start[k][2]) })
    en.stages.forEach((s, k) => { assert.ok(s.title && s.quest); assert.equal(!!s.desc, !!id.stages[k].desc) })
    for (const [a, b] of [[en.tips, id.tips], [en.ai.give, id.ai.give], [en.ai.keep, id.ai.keep], [en.boss.req, id.boss.req]]) assert.equal(a.length, b.length)
    assert.ok(en.hook && en.hook !== id.hook && en.boss.title && en.boss.desc)
  })
})
