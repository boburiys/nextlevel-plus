// Science, Chapter 5: Building Blocks of Matter. Facts follow the Student Book, pages 46 to 55. Sentences here are for students.
import { rnd, rep, at, P, C, E, B, n, part, from, span, until, sky, sun, cloud, hills, lens, kid } from './art.js';
export const SCENES = {};
const L = (d, c, w, x) => P(d, 'none', c, w, x), card = (x, y, w, h, c = '#fff') => B(x, y + 5, w, h, 26, 'rgba(20,50,60,.12)') + B(x, y, w, h, 26, c);
export const txt = (x, y, s, z = 30, c = '#1f3346', o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Onest,system-ui,sans-serif" font-weight="700" font-size="${z}" fill="${c}" ${o}>${s}</text>`;
const table = (y = 450) => B(0, y, 800, 600 - y, 0, '#d8a978') + B(0, y, 800, 12, 0, '#eec79c') + rep(4, i => L(`M${i * 230 - 40} ${y + 50 + i % 2 * 34} h170`, '#c69263', 4));
/* atoms: one color for each element, the same in every picture */
const COL = { H: ['#ffffff', '#9fb0c0', '#33475b'], O: ['#ef6a5b', '#a8332a', '#fff'], C: ['#4b5866', '#232c36', '#fff'], Na: ['#c5ced8', '#74818e', '#24333f'], Cl: ['#a5d05a', '#64882a', '#24381a'], Ag: ['#d7dee6', '#8794a2', '#33475b'], N: ['#5b9be0', '#2a5f9e', '#fff'], Fe: ['#8f9aa6', '#525d69', '#fff'] };
export const atom = (k, x, y, r = 40, name = 1) => C(x, y, r, COL[k][0], COL[k][1], n(r * .1)) + E(x - r * .35, y - r * .42, r * .26, r * .16, '#fff', '', 0, 'opacity=".55"') + (name ? txt(x, y + r * .3, k, n(r * .85), COL[k][2]) : '');
export const mol = (k, x, y, s = 1, name = 1) => at(x, y, s, 0, k === 'O2' ? atom('O', -34, 0, 42, name) + atom('O', 34, 0, 42, name) : k === 'H2' ? atom('H', -22, 0, 27, name) + atom('H', 22, 0, 27, name) : atom('H', -46, 34, 27, name) + atom('H', 46, 34, 27, name) + atom('O', 0, 0, 44, name));
const pro = (x, y, r = 24) => C(x, y, r, '#ef7f45', '#a84a1c', 3) + L(`M${x - r * .45} ${y} h${r * .9} M${x} ${y - r * .45} v${r * .9}`, '#fff', 5), neu = (x, y, r = 24) => C(x, y, r, '#a9b6c4', '#66747f', 3), ele = (x, y, r = 13) => C(x, y, r, '#2f8fd6', '#17598c', 3) + L(`M${x - r * .45} ${y} h${r * .9}`, '#fff', 3.5);

/* 5.1 */
const balloon = (x, y, r, c = '#e8604c') => P(`M${x} ${y + r * 1.15} C${x - r * 1.3} ${y + r * .5} ${x - r} ${y - r} ${x} ${y - r} C${x + r} ${y - r} ${x + r * 1.3} ${y + r * .5} ${x} ${y + r * 1.15}Z`, c, '#a33526', 4) + P(`M${x - 9} ${y + r * 1.15 + 12} L${x} ${y + r * 1.15 - 2} L${x + 9} ${y + r * 1.15 + 12}Z`, '#a33526') + E(x - r * .4, y - r * .4, r * .16, r * .26, '#fff', '', 0, 'opacity=".5"');
const flat = (x, y) => P(`M${x - 13} ${y - 20} C${x - 20} ${y + 20} ${x - 14} ${y + 50} ${x} ${y + 54} C${x + 14} ${y + 50} ${x + 20} ${y + 20} ${x + 13} ${y - 20}Z`, '#e8604c', '#a33526', 4) + B(x - 15, y - 28, 30, 9, 4, '#a33526');
const beam = a => at(400, 190, 1, a, B(-250, -7, 500, 14, 7, '#3a5068'), C(0, 0, 16, '#f2b134', '#a3700f', 4));
SCENES.air = { t: 'Does air have mass?', art: sky() + table(470) + B(392, 190, 16, 290, 6, '#3a5068') + B(310, 470, 180, 22, 10, '#3a5068')
  + until(0, beam(0) + L('M160 190 v60 M640 190 v60', '#3a5068', 4) + part('two', flat(160, 270) + flat(640, 270)))
  + span(1, 1, beam(0) + L('M640 190 v60', '#3a5068', 4) + part('two', flat(640, 270)) + part('blow', balloon(160, 312, 78) + L('M160 190 v36', '#3a5068', 4)))
  + from(2, beam(-8) + L('M152 225 v40 M648 155 v60', '#3a5068', 4) + part('two', flat(648, 235)) + part('blow', balloon(152, 345, 78))),
  steps: [{ s: 'Two empty balloons hang on a balance. They have the same **mass**.', p: ['two'] }, { s: 'We blow air into one balloon. It **takes up more space**.', p: ['blow'] }, { s: 'This side goes down, so air has **mass** too. Air is **matter**!', p: ['blow'] }],
  tags: [{ t: 'empty', x: 80, y: 57, p: 'two', on: [0, 1] }, { t: 'full of air', x: 20, y: 79, p: 'blow', on: [1, 2] }] };

const micro = (x, y, s = 1) => at(x, y, s, 0, B(-70, 100, 150, 22, 10, '#33506e'), L('M44 100 C96 60 90 -30 30 -50', '#33506e', 22), B(-56, 58, 90, 12, 5, '#33506e'), at(-8, -20, 1, 20, B(-17, -90, 34, 120, 8, '#f0f4f7', '#33506e', 5), B(-12, -118, 24, 30, 6, '#33506e'), B(-10, 30, 20, 26, 5, '#f2b134', '#a3700f', 3)), B(-30, 50, 42, 7, 3, '#8fd0ea'));
const tele = (x, y, s = 1) => at(x, y, s, 0, L('M0 30 L-46 124 M0 30 L46 124 M0 30 V124', '#33506e', 10), at(0, 10, 1, -32, B(-90, -20, 110, 40, 8, '#f0f4f7', '#33506e', 5), B(16, -27, 74, 54, 8, '#4a86c6', '#33506e', 5), B(-112, -13, 26, 26, 6, '#33506e')));
SCENES.study = { t: 'How do scientists study matter?', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aMint)') + card(40, 50, 345, 235) + card(415, 50, 345, 235) + card(40, 310, 345, 240) + card(415, 310, 345, 240)
  + part('sense', P('M100 150 Q212 66 326 150 Q212 234 100 150Z', '#fff', '#3a5068', 6) + C(212, 150, 42, '#4a9ad0', '#265f8a', 5) + C(212, 150, 19, '#1f2937') + C(224, 138, 8, '#fff'))
  + part('micro', micro(590, 150, .72)) + part('tele', B(415, 310, 345, 240, 26, '#22385a') + rep(14, i => { const r = rnd(i + 5); return C(430 + r() * 310, 325 + r() * 110, 2 + r() * 2.5, '#ffe9a8'); }) + at(700, 360, 1, 0, P('M0 -20 L6 -6 L20 -5 L9 5 L13 19 L0 11 L-13 19 L-9 5 L-20 -5 L-6 -6Z', '#ffd34a')) + `<g>${tele(570, 415, .72)}</g>`)
  + part('clue', B(150, 372, 125, 96, 8, '#d79a5b', '#8d5a26', 5) + L('M212 372 v96 M150 400 h125', '#8d5a26', 4) + L('M120 392 q-14 26 0 52 M305 392 q14 26 0 52 M104 402 q-9 16 0 32 M321 402 q9 16 0 32', '#e8604c', 6)),
  steps: [{ s: 'They use their **senses**. They look, listen, smell and touch.', p: ['sense'] }, { s: 'With a **microscope** they see very small things.', p: ['micro'] }, { s: 'With a **telescope** they see things that are very far away.', p: ['tele'] }, { s: 'For things they can’t see, they use clues. This is **indirect evidence**.', p: ['clue'] }],
  tags: [{ t: 'senses', x: 26.5, y: 43, p: 'sense' }, { t: 'microscope', x: 73.5, y: 43, p: 'micro' }, { t: 'telescope', x: 73.5, y: 87, p: 'tele' }, { t: 'clues', x: 26.5, y: 87, p: 'clue' }] };

const pbox = (x, y, w, h, k) => B(x, y, w, h, 6, '#dca367', '#8d5a26', 5) + B(x + w / 2 - 13, y, 26, h, 0, '#edc795') + txt(x + w / 2, y + h * .62, k, 54, '#5d3814');
const umb = (x, y, s = 1) => at(x, y, s, 0, P('M0 -120 C-34 -60 -30 40 -8 74 L8 74 C30 40 34 -60 0 -120Z', '#e8604c', '#a33526', 4), L('M0 -112 V70 M-14 40 Q-20 -30 0 -112 M14 40 Q20 -30 0 -112', '#a33526', 3), L('M0 -140 V-118 M0 74 V112 q0 18 18 18 q16 0 16 -16', '#33475b', 7));
const bowl = (x, y, s = 1) => at(x, y, s, 0, P('M-52 -62 C-104 -20 -90 66 -40 70 H40 C90 66 104 -20 52 -62Z', '#e6f6fd', '#6aa8c8', 5), P('M-78 -22 C-92 26 -74 62 -40 66 H40 C74 62 92 26 78 -22 Q40 -32 0 -22 T-78 -22Z', '#8fd0ea'), E(0, -62, 54, 10, '#f4fbff', '#6aa8c8', 5), P('M-28 18 C-10 -4 22 0 34 16 C22 34 -10 38 -28 18Z M-24 18 L-48 2 L-46 34Z', '#f59d2e', '#b0641a', 3), C(20, 13, 3, '#1f2937'));
const twoBox = part('a', pbox(170, 170, 110, 290, 'A')) + part('b', pbox(450, 260, 220, 200, 'B'));
SCENES.boxes = { t: 'What is in the box?', art: sky('aWarm') + table(460) + until(3, twoBox) + span(1, 1, part('b', L('M700 330 v-70 m-18 20 l18 -20 l18 20 M420 330 v-70 m-18 20 l18 -20 l18 20', '#e8604c', 8))) + span(2, 2, part('b', L('M436 300 q-14 30 0 60 M684 300 q14 30 0 60 M416 286 q-22 44 0 88 M704 286 q22 44 0 88', '#e8604c', 7)) + part('a', L('M156 280 q-12 26 0 52 M294 280 q12 26 0 52', '#e8604c', 7)))
  + from(4, part('a', umb(225, 316, 1.05)) + part('b', bowl(560, 372, 1.3))),
  steps: [{ s: '**Look.** Box A is long and narrow. Box B is short and wide.', p: ['a', 'b'] }, { s: '**Lift.** Box B is much heavier.', p: ['b'] }, { s: '**Shake it gently.** Something hits the sides of box A. In box B we hear water!', p: ['a', 'b'] }, { s: '**Guess.** We can’t see inside, but we have three clues.', p: ['a', 'b'] }, { s: '**Open.** An umbrella and a fish bowl! The clues were right.', p: ['a', 'b'] }],
  tags: [{ t: 'long, narrow', x: 28, y: 82, p: 'a', on: [0, 1, 2, 3] }, { t: 'short, wide', x: 70, y: 82, p: 'b', on: [0, 1, 2, 3] }, { t: 'umbrella', x: 28, y: 85, p: 'a', on: [4] }, { t: 'fish bowl', x: 70, y: 85, p: 'b', on: [4] }] };

/* 5.2 */
const ring = (x, y, a, b, r = 0) => E(x, y, a, b, 'none', '#7fa9c8', 4, `stroke-dasharray="3 12" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"`);
SCENES.atom = { t: 'A model of an atom', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aMint)') + part('electron', C(400, 300, 235, 'none', '#7fa9c8', 4, 'stroke-dasharray="3 13" stroke-linecap="round"') + ele(234, 134, 22) + ele(566, 466, 22)) + part('nucleus', C(400, 300, 92, '#fff4d6', '#e9c46a', 5)) + part('neutron', neu(434, 268, 36) + neu(366, 332, 36)) + part('proton', pro(366, 268, 36) + pro(434, 332, 36)),
  steps: [{ s: 'The center of an atom is the **nucleus**.', p: ['nucleus', 'proton', 'neutron'] }, { s: 'In the nucleus there are **protons** …', p: ['proton'] }, { s: '… and **neutrons**.', p: ['neutron'] }, { s: 'Tiny **electrons** move around the nucleus.', p: ['electron'] }],
  tags: [{ t: 'nucleus', x: 24, y: 50, p: 'nucleus', at: [310, 300] }, { t: 'proton', x: 72, y: 66, p: 'proton', at: [456, 354] }, { t: 'neutron', x: 72, y: 37, p: 'neutron', at: [456, 246] }, { t: 'electron', x: 21, y: 13, p: 'electron', at: [226, 124] }] };

const orange = (x, y, r) => C(x, y, r, '#f59a2c', '#b9651a', Math.max(2, r * .07)) + E(x - r * .35, y - r * .4, r * .25, r * .16, '#fff', '', 0, 'opacity=".5"') + leafS(x, y - r, r);
const leafS = (x, y, r) => P(`M${x} ${y} q${r * .2} ${-r * .5} ${r * .8} ${-r * .4} q${-r * .2} ${r * .5} ${-r * .8} ${r * .4}Z`, '#3d9a4e', '#22692f', 2);
const field = (x, y, w, h) => B(x, y, w, h, 2, '#6cc06a', '#fff', 2) + L(`M${x + w / 2} ${y} v${h}`, '#fff', 1.6) + C(x + w / 2, y + h / 2, h * .2, 'none', '#fff', 1.6);
SCENES.empty = { t: 'An atom is mostly empty space', art: B(0, 0, 800, 600, 0, 'url(#aHill)')
  + until(0, part('nuc', orange(400, 310, 130)))
  + from(1, part('space', C(400, 300, 262, 'rgba(255,255,255,.32)', '#4a86c6', 5, 'stroke-dasharray="4 14" stroke-linecap="round"') + rep(22, i => field(142 + i * 23.5, 283, 21, 32))) + part('nuc', C(400, 298, 7, '#f0881a', '#fff', 2.5)))
  + from(2, part('el', C(588, 116, 5, '#2f8fd6', '#fff', 2) + L('M560 92 q40 12 60 60', '#2f8fd6', 4))),
  steps: [{ s: 'Make a big model. The nucleus is an **orange**.', p: ['nuc'] }, { s: 'Now the whole atom is about **22 football fields** wide!', p: ['space'] }, { s: 'The electron is smaller than the head of a pin. Between it and the nucleus there is **empty space**.', p: ['el', 'nuc'] }],
  tags: [{ t: 'nucleus', x: 50, y: 80, p: 'nuc', on: [0] }, { t: 'nucleus', x: 50, y: 62, p: 'nuc', on: [1, 2], at: [400, 306] }, { t: 'electron', x: 86, y: 12, p: 'el', on: [2], at: [594, 114] }] };

const jet = (x, y, s = 1) => at(x, y, s, -8, P('M-120 0 C-90 -26 90 -28 124 0 C90 18 -90 18 -120 0Z', '#f0f4f7', '#33506e', 5), P('M-100 -10 L-126 -58 L-94 -58 L-66 -16Z', '#e8604c', '#a33526', 4), P('M-10 2 L-60 66 L-28 66 L44 4Z', '#4a86c6', '#1e4470', 4), rep(5, i => C(-40 + i * 24, -8, 5, '#6aa8c8')));
SCENES.model = { t: 'What is a model?', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aWarm)') + card(40, 60, 345, 460) + card(415, 60, 345, 460) + part('plane', jet(212, 165, 1) + kid(180, 440, 1) + jet(268, 330, .4)) + part('at', atomMini(588, 330, 1.1) + txt(588, 140, '×', 1) + C(588, 128, 3, '#33475b') + L('M588 142 V170', '#9fb0c0', 4) + L('M578 160 L588 172 L598 160', '#9fb0c0', 4)),
  steps: [{ s: 'This model plane is much **smaller** than a real plane.', p: ['plane'] }, { s: 'A model of an atom is much **larger** than a real atom.', p: ['at'] }],
  tags: [{ t: 'real', x: 12, y: 40, p: 'plane' }, { t: 'model', x: 26.5, y: 78, p: 'plane' }, { t: 'real', x: 84, y: 21, p: 'at', at: [592, 128] }, { t: 'model', x: 73.5, y: 78, p: 'at' }] };
function atomMini(x, y, s) { return at(x, y, s, 0, C(0, 0, 96, 'none', '#7fa9c8', 4, 'stroke-dasharray="3 12" stroke-linecap="round"'), pro(0, 0, 26), ele(68, -68, 14)); }

/* 5.3 */
const nuc = (x, y, p, q, r = 13) => { const N = p + q; let o = ''; for (let i = N - 1; i >= 0; i--) { const a = i * 2.39996, d = r * 1.05 * Math.sqrt(i + (N > 1 ? .4 : 0)); o += (i % 2 === 0 && i / 2 < p) || i >= q * 2 ? pro(x + d * Math.cos(a), y + d * Math.sin(a), r) : neu(x + d * Math.cos(a), y + d * Math.sin(a), r); } return o; };
SCENES.kinds = { t: 'The number of protons makes the element', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aMint)') + rep(3, i => card(30 + i * 252, 90, 236, 400))
  + part('h', C(148, 270, 74, 'none', '#7fa9c8', 3.5, 'stroke-dasharray="3 11" stroke-linecap="round"') + pro(148, 270, 18) + ele(200, 218, 11)) + part('he', C(400, 270, 74, 'none', '#7fa9c8', 3.5, 'stroke-dasharray="3 11" stroke-linecap="round"') + neu(414, 256, 17) + neu(386, 284, 17) + pro(386, 256, 17) + pro(414, 284, 17) + ele(348, 218, 11) + ele(452, 322, 11))
  + part('c', C(652, 270, 62, 'none', '#7fa9c8', 3.5, 'stroke-dasharray="3 11" stroke-linecap="round"') + C(652, 270, 100, 'none', '#7fa9c8', 3.5, 'stroke-dasharray="3 11" stroke-linecap="round"') + rep(12, i => { const a = i * 2.39996, d = 10 * Math.sqrt(i + .4); return i % 2 ? neu(652 + d * Math.cos(a), 270 + d * Math.sin(a), 11) : pro(652 + d * Math.cos(a), 270 + d * Math.sin(a), 11); }) + ele(652, 208, 9) + ele(652, 332, 9) + ele(581, 199, 9) + ele(723, 199, 9) + ele(581, 341, 9) + ele(723, 341, 9)),
  steps: [{ s: 'One proton: it’s **hydrogen**.', p: ['h'] }, { s: 'Two protons: it’s **helium**, the gas in party balloons.', p: ['he'] }, { s: 'Six protons: it’s **carbon**. Silver has 47, and gold has 79!', p: ['c'] }],
  tags: [{ t: 'hydrogen, 1', x: 18.5, y: 71, p: 'h' }, { t: 'helium, 2', x: 50, y: 71, p: 'he' }, { t: 'carbon, 6', x: 81.5, y: 71, p: 'c' }] };

const bar = (x, y, w, h, g = 34) => P(`M${x} ${y} l${g} ${-g} h${w} l${-g} ${g}Z`, '#f3f7fa', '#8794a2', 4) + P(`M${x + w} ${y} l${g} ${-g} v${h} l${-g} ${g}Z`, '#a9b6c4', '#8794a2', 4) + B(x, y, w, h, 3, '#d3dbe3', '#8794a2', 4);
SCENES.silver = { t: 'Cut silver again and again', art: B(0, 0, 800, 600, 0, 'url(#aWarm)') + table(455)
  + until(0, part('bar', bar(190, 330, 390, 130))) + span(1, 1, part('bar', bar(120, 330, 190, 130) + bar(430, 330, 190, 130)) + L('M366 230 V470', '#e8604c', 6, 'stroke-dasharray="14 14"'))
  + span(2, 2, part('bar', rep(9, i => bar(130 + (i % 5) * 112 + Math.floor(i / 5) * 40, 424 + Math.floor(i / 5) * 68, 44, 36, 14))))
  + from(3, part('at', C(400, 270, 176, '#fff', '#8794a2', 5) + atom('Ag', 400, 270, 92))),
  steps: [{ s: 'This is a bar of **silver**.', p: ['bar'] }, { s: 'Cut it in two. Both pieces are still silver.', p: ['bar'] }, { s: 'Cut again and again. Every small piece is still silver.', p: ['bar'] }, { s: 'The smallest piece that is still silver is one **silver atom**.', p: ['at'] }],
  tags: [{ t: 'one silver atom', x: 50, y: 82, p: 'at', on: [3] }] };

const TILE = [['c', 'C', 'carbon', '#4b5866'], ['ca', 'Ca', 'calcium', '#7f8d9b'], ['co', 'Co', 'cobalt', '#3b74b0'], ['fe', 'Fe', 'iron', '#8d5a3a'], ['ag', 'Ag', 'silver', '#8794a2'], ['au', 'Au', 'gold', '#c78e12']];
SCENES.symbols = { t: 'Symbols for elements', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aMint)') + TILE.map(([p, s, , c], i) => { const x = 60 + (i % 3) * 235, y = 55 + Math.floor(i / 3) * 260; return part(p, card(x, y, 210, 225, '#fff') + B(x, y, 210, 150, 26, c) + B(x, y + 110, 210, 40, 0, c) + txt(x + 105, y + 105, s, 92, '#fff')); }).join(''),
  steps: [{ s: '**C** is carbon. One letter is enough.', p: ['c'] }, { s: '**Ca** is calcium. C was already taken, so it has two letters.', p: ['ca'] }, { s: '**Co** is cobalt. The second letter is small: Co, not CO.', p: ['co'] }, { s: '**Fe** is iron. It comes from the Latin word *ferrum*.', p: ['fe'] }, { s: '**Ag** is silver, from *argentum*.', p: ['ag'] }, { s: '**Au** is gold, from *aurum*.', p: ['au'] }],
  tags: TILE.map(([p, , t], i) => ({ t, x: (165 + (i % 3) * 235) / 8, y: (55 + Math.floor(i / 3) * 260 + 188) / 6, p })) };

const kettle = (x, y, s = 1) => at(x, y, s, 0, L('M-44 -58 C-40 -120 40 -120 44 -58', '#33475b', 13), P('M60 -20 L112 -62 L122 -50 L70 24Z', '#b9c5d0', '#66747f', 4), P('M-74 60 C-80 -30 -50 -64 0 -64 C50 -64 80 -30 74 60Z', '#d5dee6', '#66747f', 4), P('M-54 44 C-58 -20 -40 -44 -16 -48 C-34 -24 -36 10 -34 44Z', '#fff', '', 0, 'opacity=".8"'), C(0, -70, 10, '#33475b'));
SCENES.metals = { t: 'Metals and nonmetals', look: 1, art: B(0, 0, 800, 600, 0, 'url(#aMint)') + card(30, 60, 360, 470, '#eaf2f9') + card(410, 60, 360, 470, '#fff8e3')
  + part('metal', kettle(130, 190, .85) + rep(5, i => E(280 + i * 9, 190, 40, 50, 'none', '#c56a33', 7))) + part('cond', L('M90 400 H150 M250 400 H330 V460 H90 V400', '#c56a33', 7) + B(150, 386, 100, 28, 6, '#c5ced8', '#66747f', 4) + txt(200, 408, 'metal', 20, '#33475b') + C(210, 460, 22, '#ffe27a', '#c78e12', 4) + L('M210 425 v-6 M180 440 l-8 -6 M240 440 l8 -6', '#f2b134', 5))
  + part('non', P('M450 230 C456 150 480 140 520 140 C560 140 584 150 590 230 Q520 250 450 230Z', '#fff', '#8fb4c6', 4) + P('M462 226 C470 186 500 178 522 176 C552 178 572 190 578 226 Q520 240 462 226Z', '#f3d13a', '#b9980f', 3) + balloon(680, 170, 50, '#8fc7e8') + L('M680 240 q-14 20 0 40', '#66747f', 3)) + part('poor', L('M470 400 H530 M630 400 H710 V460 H470 V400', '#c56a33', 7) + B(530, 386, 100, 28, 6, '#f3d13a', '#b9980f', 4) + txt(580, 408, 'sulfur', 20, '#5d4c08') + C(590, 460, 22, '#dfe5ea', '#8794a2', 4)),
  steps: [{ s: 'Most **metals** are shiny: steel, copper, silver, gold.', p: ['metal'] }, { s: 'Electricity goes through metal easily. The lamp is on.', p: ['cond'] }, { s: 'Most **nonmetals** are not shiny. Many are gases.', p: ['non'] }, { s: 'Electricity doesn’t go through sulfur. The lamp is off.', p: ['poor'] }],
  tags: [{ t: 'metals', x: 35, y: 17, p: 'metal' }, { t: 'nonmetals', x: 74, y: 17, p: 'non' }, { t: 'sulfur', x: 65, y: 44, p: 'non' }, { t: 'helium', x: 85, y: 51, p: 'non' }] };

/* 5.4 */
SCENES.join = { t: 'Atoms join', art: B(0, 0, 800, 600, 0, 'url(#aMint)')
  + until(0, part('o', atom('O', 270, 200, 66) + atom('O', 530, 200, 66)) + part('h', atom('H', 300, 420, 42) + atom('H', 500, 420, 42)))
  + span(1, 1, part('o', mol('O2', 400, 180, 1.55)) + part('h', mol('H2', 400, 420, 1.6)))
  + from(2, part('w', mol('H2O', 400, 270, 2.1))),
  steps: [{ s: 'Here are four **atoms**: two of oxygen and two of hydrogen.', p: ['o', 'h'] }, { s: 'Two of the same kind join. Now we have a **molecule** of oxygen and a molecule of hydrogen.', p: ['o', 'h'] }, { s: 'Atoms of different elements join: a molecule of water. Water is a **compound**.', p: ['w'] }],
  tags: [{ t: 'oxygen', x: 50, y: 50, p: 'o', on: [1] }, { t: 'hydrogen', x: 50, y: 82, p: 'h', on: [1] }, { t: 'water', x: 50, y: 77, p: 'w', on: [2] }] };

const F = (x, y, s, z, c, p) => part(p, txt(x, y, s, z, c));
SCENES.formula = { t: 'How to read a formula', art: B(0, 0, 800, 600, 0, 'url(#aMint)') + card(60, 60, 680, 220) + F(250, 230, 'H', 170, '#33475b', 'h') + F(352, 258, '2', 90, '#e8604c', 'two') + F(480, 230, 'O', 170, '#c8463b', 'o') + part('h', atom('H', 300, 462, 48) + atom('H', 500, 462, 48)) + part('o', atom('O', 400, 420, 76)),
  steps: [{ s: '**H** stands for hydrogen.', p: ['h'] }, { s: 'The small **2** belongs to the H: there are two hydrogen atoms.', p: ['two', 'h'] }, { s: '**O** stands for oxygen. No number means only one atom.', p: ['o'] }, { s: 'So **H₂O** is one molecule of water: two hydrogen, one oxygen.', p: ['h', 'two', 'o'] }],
  tags: [] };

const crystals = (x, y, w, k, s = 4) => { const r = rnd(s); return rep(k, () => { const a = r() * w - w / 2, h = Math.max(0, 1 - Math.abs(a) / (w / 2)); return at(x + a, y - r() * h * w * .3, 1, Math.round(r() * 60), B(-7, -7, 14, 14, 2, '#fff', '#a9bccb', 2)); }); };
SCENES.salt = { t: 'Salt is different from its elements', art: B(0, 0, 800, 600, 0, 'url(#aWarm)') + table(450)
  + until(1, part('na', card(70, 120, 300, 330) + P('M130 330 L160 250 L260 236 L310 300 L286 366 L170 372Z', '#d3dbe3', '#74818e', 5) + P('M160 250 L200 300 L170 372 M200 300 L310 300', 'none', '#74818e', 3) + P('M164 256 L254 242 L206 294Z', '#fff', '', 0, 'opacity=".8"')))
  + span(1, 1, part('cl', card(430, 120, 300, 330) + P('M520 170 h120 v20 c34 20 40 50 40 100 v110 q0 26 -26 26 h-148 q-26 0 -26 -26 v-110 c0 -50 6 -80 40 -100Z', '#eaf6df', '#6aa8c8', 5) + rep(26, i => { const r = rnd(i + 40); return C(500 + r() * 160, 250 + r() * 150, 9 + r() * 9, '#b5d65c', '', 0, 'opacity=".55"'); }) + P('M580 222 l22 38 h-44Z', '#f2b134', '#8d5a26', 3) + L('M580 236 v11 M580 254 v1', '#3a2410', 4)))
  + from(2, part('salt', '<g transform="translate(0 52)">' + P('M300 160 h110 l22 250 h-154Z', '#eef7fb', '#6aa8c8', 5) + P('M288 290 h134 l10 120 h-154Z', '#fff') + B(296, 118, 118, 48, 12, '#c5ced8', '#74818e', 5) + rep(5, i => C(320 + i * 18, 140, 4, '#33475b')) + '</g>' + crystals(570, 440, 230, 60))),
  steps: [{ s: '**Sodium** is a soft, silvery metal. You can’t eat it.', p: ['na'] }, { s: '**Chlorine** is a green-yellow gas, and it’s poisonous!', p: ['cl'] }, { s: 'Together they form **table salt**: white crystals for your food. The compound is very different from its elements.', p: ['salt'] }],
  tags: [{ t: 'sodium, Na', x: 27, y: 25, p: 'na', on: [0, 1] }, { t: 'chlorine, Cl', x: 72.5, y: 70, p: 'cl', on: [1] }, { t: 'table salt', x: 72, y: 82, p: 'salt', on: [2] }] };

const tube = (x, lev, wool) => B(x - 34, 90, 68, 350, 32, 'rgba(255,255,255,.75)', '#5d93b0', 5) + B(x - 40, 400, 80, 55, 0, '#a8dcf0') + B(x - 31, lev, 62, 440 - lev, 0, '#7cc4e4') + (wool ? rep(26, i => { const r = rnd(i + 7); return L(`M${n(x - 24 + r() * 48)} ${n(112 + r() * 44)} q${n(r() * 24 - 12)} ${n(r() * 24 - 12)} ${n(r() * 26 - 13)} ${n(r() * 16)}`, wool, 5); }) : '') + L(`M${x - 34} 120 V440 M${x + 34} 120 V440`, '#5d93b0', 5);
SCENES.rust = { t: 'Iron and oxygen form a new compound', art: sky('aMint') + table(520) + B(150, 350, 500, 180, 16, '#a8dcf0', '#5d93b0', 5) + until(0, part('wool', tube(290, 350, '#7d8994')) + part('none', tube(510, 350, ''))) + from(1, part('wool', tube(290, 285, '#b0592a')) + part('none', tube(510, 350, ''))) + from(2, part('level', L('M196 285 h50 m-16 -12 l16 12 l-16 12', '#e8604c', 7))) + L('M150 368 V510 q0 20 16 20 H634 q16 0 16 -20 V368', '#5d93b0', 6),
  steps: [{ s: 'Day 1: gray, wet **steel wool** is in one tube. The other tube has only air.', p: ['wool', 'none'] }, { s: 'Day 5: the wool is red-brown. Iron and oxygen formed **iron oxide**. We call it rust.', p: ['wool'] }, { s: 'The iron used up **oxygen** from the air in the tube, so the water moved up.', p: ['wool', 'level'] }],
  tags: [{ t: 'steel wool', x: 19, y: 22, p: 'wool', on: [0], at: [276, 134] }, { t: 'rust', x: 19, y: 22, p: 'wool', on: [1, 2], at: [276, 134] }, { t: 'only air', x: 82, y: 22, p: 'none', at: [520, 134] }] };
