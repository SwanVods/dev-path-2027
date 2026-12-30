// Progres disimpan di browser. Kalau localStorage diblokir, tetap jalan di memori.
const KEY = 'devpath:v1'
let done = new Set()
try { done = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []) } catch { /* pakai set kosong */ }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])) } catch { /* abaikan */ } }

export const isDone = (id) => done.has(id)
export const setDone = (id, on) => { on ? done.add(id) : done.delete(id); save() }
export const clear = (ids) => { ids.forEach((id) => done.delete(id)); save() }
export const count = (topics) => topics.filter((t) => done.has(t.id)).length
