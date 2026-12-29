// Reads and writes the same storage keys as the live app, in the same format. Only nl.prep is new.
export const LV = {
  1: { key: 'nextLevel', book: 'American Language Hub 1', grade: 'F1', name: 'Foundation 1' },
  2: { key: 'nextLevel.2', book: 'American Language Hub 2', grade: 'F2', name: 'Foundation 2', second: 'science' },
  3: { key: 'nextLevel.3', book: 'American Language Hub 3', grade: 'PT1', name: 'Pre-TOEFL 1', second: 'reading' },
  4: { key: 'nextLevel.4', book: 'American Language Hub 4', grade: 'PT2', name: 'Pre-TOEFL 2' },
  5: { key: 'nextLevel.5', book: 'Groups and scores, no lessons yet', grade: 'K2', name: 'Kids 2', bare: true },   // bare: a level without a book. Give it data/l5 and drop `bare` when the materials are here
};
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { dispatchEvent(new CustomEvent('nl:full')); return false; } };
export const CLASS_MIN = 120;
export const ds = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

/* the science book, Foundation 2. A chapter with `done` has its lessons here; the others still open in the earlier pages */
export const SCI = [{ n: 1, s: 'living', t: 'Activities of Green Plants', p: 6, done: [['1.1', 'Living things are alike', 7, 'Cells and the five life processes'], ['1.2', 'Transporting materials', 8, 'Three things a plant needs, and how roots take in water'], ['1.3', 'Stems and leaves', 10, 'How water, food and air move through a plant'], ['1.4', 'Food making in a leaf', 11, 'Photosynthesis, step by step'], ['1.5', 'Using the energy in food', 13, 'Respiration, and how it is the opposite of photosynthesis'], ['1.6', 'Producing new plants', 14, 'From flower to seed to new plant'], ['1R', 'Chapter 1 review', 16, 'Bring the chapter together']] },
  { n: 2, s: 'living', t: 'Animals Without a Backbone', p: 18, done: [['2.1', 'Classifying living things', 19, 'Why scientists make groups, and what a backbone is'], ['2.2', 'Sponges', 20, 'An animal that never moves, and how water feeds it'], ['2.3', 'Animals with stinging cells', 21, 'Hydra, jellyfish and sea anemone, and how they catch food'], ['2.4', 'Worms', 22, 'Flat, round and segmented worms, parasites and hosts'], ['2.5', 'Animals with spiny skin', 25, 'How a starfish walks, eats and grows back its arms'], ['2.6', 'Animals with a soft body', 26, 'Two shells, one shell or none, and how a pearl forms'], ['2.7', 'Animals with jointed legs', 28, 'Four groups of arthropods, the parts of an insect, and molting'], ['2R', 'Chapter 2 review', 31, 'Bring the seven lessons together']] },
  { n: 3, s: 'living', t: 'Animals With a Backbone', p: 33, done: [['3.1', 'Fish', 34, 'Cold-blooded, with scales, fins and gills'], ['3.2', 'Amphibians', 35, 'The life of a frog, and three ways to get oxygen'], ['3.3', 'Reptiles', 37, 'Four groups with dry skin, and how a snake eats'], ['3.4', 'Birds', 39, 'Warm-blooded, with feathers and hollow bones'], ['3.5', 'Mammals', 41, 'Hair and milk, and how the babies grow'], ['3R', 'Chapter 3 review', 43, 'Compare the five groups']] },
  { n: 5, s: 'matter', t: 'Building Blocks of Matter', p: 46, done: [['5.1', 'Studying matter', 47, 'Mass, space, and clues about things we can’t see'], ['5.2', 'The atom', 49, 'A tiny center and a lot of empty space'], ['5.3', 'Elements', 50, 'One kind of atom, one symbol, metal or nonmetal'], ['5.4', 'Molecules and compounds', 52, 'Atoms join, and a formula shows how'], ['5R', 'Chapter 5 review', 54, 'From matter to a formula']] },
  { n: 6, s: 'matter', t: 'Physical Changes in Matter', p: 56, done: [['6.1', 'Physical properties', 57, 'Color, odor, shape, hardness and density'], ['6.2', 'Physical changes', 58, 'Solid, liquid, gas, and why heat changes them'], ['6.3', 'Mixtures', 61, 'Mix things and get them apart again'], ['6.4', 'Two kinds of mixtures', 63, 'Solution or suspension, clear or cloudy'], ['6.5', 'Another kind of change', 65, 'Burning, rusting, and new matter'], ['6R', 'Chapter 6 review', 66, 'Find the science at breakfast']] },
  { n: 7, s: 'matter', t: 'Understanding Electricity', p: 68, done: [['7.1', 'Electricity', 69, 'Neutral, positive, negative'], ['7.2', 'Kinds of electricity', 70, 'Small shocks, lightning, conductors and insulators'], ['7.3', 'Electric circuits', 73, 'Open and closed, one path or two'], ['7.4', 'Producing electricity', 74, 'A moving magnet, a power plant, a dry cell'], ['7.5', 'Using electricity', 77, 'Light, heat, motion and sound'], ['7.6', 'Measuring electricity', 78, 'Watts, kilowatt-hours and the bill'], ['7.7', 'Using electricity safely', 80, 'Fuses, breakers and five dangers'], ['7R', 'Chapter 7 review', 81, 'From the power plant to the lamp']] },
  { n: 8, s: 'matter', t: 'Sources of Energy', p: 83, done: [['8.1', 'Energy from fossil fuels', 84, 'Coal, oil and gas, and how they burn'], ['8.2', 'Energy from atoms', 86, 'Splitting and joining a nucleus'], ['8.3', 'Energy from the sun', 88, 'Trapped heat, warm houses, solar cells'], ['8.4', 'Energy from water', 91, 'Dams and tides'], ['8.5', 'Energy from heat in the earth', 92, 'Magma, geysers and steam'], ['8.6', 'Energy from the wind', 93, 'From the old mill to the turbine'], ['8.7', 'Energy from living things', 94, 'Wood, trash, corn and bacteria'], ['8R', 'Chapter 8 review', 95, 'Seven sources, good and bad sides']] },
  { n: 10, s: 'earth', t: 'Cleaning Up the Earth', p: 101, done: [['10.1', 'Natural resources', 102, 'What the earth gives us, and what comes back'], ['10.2', 'Air pollution', 103, 'Clean air, acid rain and smog'], ['10.3', 'Water pollution', 106, 'Sewage, algae, hot water and oil'], ['10.4', 'Land pollution', 109, 'Erosion, toxic wastes and litter'], ['10R', 'Chapter 10 review', 111, 'Six kinds of pollution, cause and effect']] },
  { n: 12, s: 'earth', t: 'Beyond the Solar System', p: 113, done: [['12.1', 'Distances in space', 114, 'Planets, travel times and light-years'], ['12.2', 'Characteristics of stars', 116, 'Near or far, big or small, hot or cool'], ['12.3', 'The life of a star', 119, 'From a nebula to a black dwarf'], ['12.4', 'Families of stars', 121, 'The Milky Way, shapes of galaxies'], ['12.5', 'Star patterns', 123, 'Constellations and the turning sky'], ['12R', 'Chapter 12 review', 124, 'Space words, a weather map and a quiz show']] },
  { n: 13, s: 'body', t: 'Support and Movement', p: 130, done: [['13.1', 'Your body’s framework', 131, 'Bones, marrow and cartilage'], ['13.2', 'Where bones meet', 133, 'Four kinds of joints'], ['13.3', 'Muscles move bones', 135, 'Pairs of muscles, tendons, tired muscles'], ['13.4', 'Two groups of muscles', 137, 'Voluntary, involuntary and three kinds'], ['13.5', 'Bone and muscle injuries', 139, 'Fracture, sprain, strain and cramp'], ['13.6', 'Care of bones and muscles', 140, 'Food, exercise and rest'], ['13R', 'Chapter 13 review', 142, 'Joints, muscles and a call for help']] },
  ...[[14, 'body', 'Transport Systems', 144]].map(([n, s, t, p]) => ({ n, s, t, p }))];
const sciItems = SCI.flatMap(u => (u.done || []).map(([no, t, p, o]) => ({ c: 's' + no, no: /R$/.test(no) ? 'Review' : no, t, p, o, review: /R$/.test(no), unit: u, sci: true })));

export const S = { level: String(read('nl.level', 2) || 2), C: null, items: [], sci: [], G: {}, W: {}, SEED: {}, db: null };
if (!LV[S.level]) S.level = '2';

/* one level at a time: only the active level's files are fetched */
const got = {};
const script = src => got[src] || (got[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete got[src]; no(new Error(src)); }; document.head.append(s); }));
export async function loadLevel(id = S.level) {
  S.level = String(id); const suf = id == 1 ? '' : '_' + id, b = `./data/l${id}/`;
  const bare = LV[id].bare; if (!bare) await Promise.all([script(b + 'curriculum.js'), script(b + 'seed.js')]);
  S.C = bare ? { book: '', level: LV[id].grade, units: [] } : window['CURRICULUM' + suf]; S.SEED = bare ? {} : window['SEED' + suf]; S.items = []; S.sci = LV[S.level].second === 'science' ? sciItems : [];
  S.C.units.forEach(u => { u.lessons.forEach(l => S.items.push({ ...l, unit: u })); S.items.push({ c: u.n + 'R', t: `Unit ${u.n} review`, p: u.review, review: true, unit: u, o: 'Revise the unit and take a short test' }); });
  const old = read(LV[id].key, null); S.db = old && old.version ? old : { version: 2, settings: { grade: LV[id].grade, subject: 'English' }, plans: {}, seeded: [], progress: {} };
}
export const loadWords = async () => { const suf = S.level == 1 ? '' : '_' + S.level; await Promise.all([script(`./data/l${S.level}/words.js`), script(`./data/l${S.level}/grammar.js`)]); S.W = window['WORDS' + suf] || {}; S.G = window['GRAMMAR' + suf] || {}; };
export async function setLevel(id) { const was = S.level; try { await loadLevel(id); } catch (e) { await loadLevel(was); throw e; } try { localStorage.setItem('nl.level', String(id)); } catch {} }
export const save = () => write(LV[S.level].key, S.db);
export const item = c => S.items.find(i => i.c === c) || S.sci.find(i => i.c === c);
export const plan = c => (S.db.plans && S.db.plans[c]) || (S.SEED.plans || {})[c] || null;
export const HUES = [200, 160, 32, 214, 340, 95, 186, 45, 206, 140, 25, 216]; // one per unit, no purple (tests/colors.mjs)
export const hue = n => HUES[(n - 1) % HUES.length];

export const groups = () => (read('classScore', { groups: [] }).groups || []).filter(g => g.id !== 'demo-group' && String(g.level || '1') === S.level);
export const groupColor = i => ['#d6452b', '#2f7fc4', '#1f9d55', '#c98306', '#7a5a3a', '#b0427a'][i % 6];
export const taught = g => (S.db.progress || (S.db.progress = {}))[g] || (S.db.progress[g] = {});
export function nextFor(g) { const t = taught(g), cur = (S.db.cursor || {})[g]; if (cur && item(cur)) { if (!t[cur]) return item(cur); const k = S.items.findIndex(i => i.c === cur), a = S.items.slice(k + 1).find(i => !t[i.c]); if (a) return a; } return S.items.find(i => !t[i.c]) || null; }
function named(name) { const n = ' ' + String(name || '').replace(/[_–—]/g, ' ').replace(/\s+/g, ' ') + ' ', d = n.match(/\s(MWF|TTS|M|T)\s/i) || n.match(/\s(Mon(?:days?)?|Tue(?:s|sdays?)?)\s/i), t = n.match(/(\d{1,2})(?::(\d{2}))?\s*-\s*(\d{1,2})(?::\d{2})?\s/); if (!d || !t) return null; let h = +t[1]; if (h >= 1 && h <= 7) h += 12; return h > 23 ? null : { days: /^M/i.test(d[1]) ? [1, 3, 5] : [2, 4, 6], time: String(h).padStart(2, '0') + ':' + (t[2] || '00') }; }
const sched = g => (S.db.schedule || {})[g.id] || named(g.name);
export function nextSlot(g, now = new Date()) { const sc = sched(g); if (!sc || !sc.days || !sc.days.length) return null; const doneToday = Object.values(taught(g.id)).some(v => v && v.date === ds(now)); const [h, m] = (sc.time || '14:00').split(':').map(Number);
  for (let i = 0; i < 60; i++) { const d = plus(new Date(now.getFullYear(), now.getMonth(), now.getDate()), i), k = ds(d); if (!sc.days.includes(d.getDay()) || ((S.db.off || {})[g.id] || {})[k]) continue; const at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m || 0); if (i === 0 && (doneToday || now - at > CLASS_MIN * 6e4)) continue; return at; } return null; }
/* the class that comes first, across all groups */
export function agenda(now = new Date()) { return groups().map((g, i) => ({ g, color: groupColor(i), it: nextFor(g.id), at: nextSlot(g, now) })).sort((a, b) => (a.at || 9e15) - (b.at || 9e15)); }
export const markTaught = (g, c) => { taught(g)[c] = { date: ds(new Date()) }; save(); };

/* nl.prep: what the teacher has prepared, and what happened in class */
export const prep = { all: () => read('nl.prep', { v: 1, ready: {}, notes: [], at: {} }),
  ready(c, lv = S.level) { return prep.all().ready[lv + ':' + c] || {}; },
  set(c, st, on) { const p = prep.all(), k = S.level + ':' + c, r = p.ready[k] || (p.ready[k] = {}); on ? r[st] = Date.now() : delete r[st]; write('nl.prep', p); dispatchEvent(new CustomEvent('nl:prep', { detail: { c, st, on } })); },
  at(c, v) { const p = prep.all(); p.at = p.at || {}; if (v === undefined) return p.at[S.level + ':' + c]; p.at[S.level + ':' + c] = v; write('nl.prep', p); },
  note(n) { const p = prep.all(); p.notes = [...(p.notes || []), { ...n, lv: S.level, d: ds(new Date()) }].slice(-400); write('nl.prep', p); },
  sci() { return prep.all().sci || {}; },
  notes(g) { return (prep.all().notes || []).filter(n => n.lv === S.level && n.g === g); } };
/* science taught in class lives in nl.prep; the ticks on the old science timetable stay the teacher's own */
export const sciTaught = g => prep.sci()[g] || {};
export const sciNext = g => { const t = sciTaught(g); return S.sci.find(i => !t[i.c]) || null; };
export const markSci = (g, c) => { const p = prep.all(); p.sci = p.sci || {}; (p.sci[g] = p.sci[g] || {})[c] = { date: ds(new Date()) }; write('nl.prep', p); };
/* topics marked prepared in Test Studio count for the grammar station only */
export const tsPrepared = c => !!((read('nl.ts', {}) || {}).seen || {})[c];

const tot = r => r && !r.absent ? ['H', 'HA', 'P', 'NT', 'M'].reduce((a, k) => a + (+r[k] || 0), 0) : null;
/* students whose last three classes dropped, or who score low or keep missing */
export function attention(max = 4) { const out = []; groups().forEach(g => { const v = read('classScore', {}).version || 2, k = v >= 3 ? 1 : 10, ss = (g.sessions || []).slice(-6); if (ss.length < 3) return; (g.students || []).filter(s => s.active !== false).forEach(s => { const rs = ss.map(x => (x.records || {})[s.id]); const abs = rs.slice(-3).filter(r => r && r.absent).length, p = rs.map(tot).filter(x => x != null).map(x => x * k); if (p.length < 3) return; const last = p.slice(-2).reduce((a, b) => a + b, 0) / 2, before = p.slice(0, -2).reduce((a, b) => a + b, 0) / (p.length - 2);
    if (abs >= 2) out.push({ s: s.name, g: g.name, w: 'missed 2 of the last 3 classes', k: 90 }); else if (before - last >= 20) out.push({ s: s.name, g: g.name, w: `down from ${Math.round(before)} to ${Math.round(last)}`, k: before - last }); else if (last < 45) out.push({ s: s.name, g: g.name, w: `scoring ${Math.round(last)} out of 100`, k: 45 - last }); }); }); return out.sort((a, b) => b.k - a.k).slice(0, max); }
/* the last scored class of a group: date and class average out of 100 */
export function lastScore(g) { const k = (read('classScore', {}).version || 2) >= 3 ? 1 : 10, s = (g.sessions || []).slice().sort((a, b) => a.date.localeCompare(b.date)).pop(); if (!s) return null; const t = Object.values(s.records || {}).map(tot).filter(x => x != null); return t.length ? { date: s.date, avg: Math.round(t.reduce((a, b) => a + b, 0) / t.length * k) } : null; }
export { read, write, day, plus };
