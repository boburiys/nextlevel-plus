/* v1.37: Grammar Studio slide decks (#/deck/<studio page id>).
   Every Studio page becomes a 10–20 slide deck for the class screen, one visual idea per slide.
   Teacher view = the same deck plus what to say, the answers and timing. Print / PDF for sharing.
   Built only from the Studio page and the level's grammar guide (via window.SDX from studio.js). */
(() => {
  const CSS = `
.dk{--c-h:var(--accent);--c-s:var(--sky);--c-v:var(--text);--c-w:var(--amber);--c-f:var(--green);--c-p:var(--green);--c-n:hsl(275 52% 60%);--c-a:hsl(328 62% 56%);--c-t:hsl(178 55% 38%);--c-x:var(--red)}
:root[data-theme=light] .dk,.dk-pdf .dk{--c-n:hsl(275 48% 48%);--c-a:hsl(328 58% 46%);--c-t:hsl(178 60% 30%)}
.dk-main{flex:1;display:flex;flex-direction:column;min-height:0}
.dk-st{flex:1;position:relative;container-type:size;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none}
.dk-sl{position:absolute;inset:0;padding:6cqh 7cqw 9cqh;display:flex;flex-direction:column;justify-content:center}
.dk-in{display:flex;flex-direction:column;gap:2.6cqh;min-height:0}
.dk-k{font-size:calc(var(--z,1)*min(1.7cqw,3.4cqh));text-transform:uppercase;letter-spacing:.12em;font-weight:800;color:hsl(var(--uh) 55% 48%)}
.dk-t{font-size:calc(var(--z,1)*min(7cqw,13cqh));line-height:1.02;letter-spacing:-.03em;font-weight:800;margin:0}
.dk-h{font-size:calc(var(--z,1)*min(4.8cqw,9.4cqh));line-height:1.1;letter-spacing:-.02em;font-weight:800;margin:0}
.dk-p{font-size:calc(var(--z,1)*min(2.7cqw,5.2cqh));line-height:1.35;margin:0;font-weight:550}
.dk-m{font-size:calc(var(--z,1)*min(2cqw,3.8cqh));line-height:1.35;margin:0;color:var(--muted);font-weight:600}
.dk-pill{display:inline-block;font-size:calc(var(--z,1)*min(1.5cqw,3cqh));font-weight:800;text-transform:uppercase;letter-spacing:.1em;padding:.35em .8em;border-radius:999px;background:hsl(var(--uh) 62% 52% / .15);color:hsl(var(--uh) 55% 42%)}
/* sentence tiles: every word wears its role colour */
.dk-tl{font-size:calc(var(--z,1)*min(5cqw,9.4cqh));line-height:1.55;font-weight:650}
.dk-tl.sm{font-size:calc(var(--z,1)*min(3.8cqw,7.2cqh))}.dk-tl.xs{font-size:calc(var(--z,1)*min(2.5cqw,4.9cqh))}
.dk-tl b{display:inline-block;padding:.02em .28em;margin:.06em 0;border-radius:.28em;border:.07em solid currentColor;background:color-mix(in srgb,currentColor 9%,var(--card));line-height:1.3}
.dk-tl b.t-o{border-color:transparent;background:none;padding:.04em .08em;font-weight:600}
.dk-tl b.t-h{color:var(--c-h)}.dk-tl b.t-s{color:var(--c-s)}.dk-tl b.t-w{color:var(--c-w)}.dk-tl b.t-f,.dk-tl b.t-p{color:var(--c-f)}
.dk-tl b.t-n{color:var(--c-n)}.dk-tl b.t-a{color:var(--c-a)}.dk-tl b.t-t{color:var(--c-t)}.dk-tl b.t-x{color:var(--c-x);text-decoration:line-through}
.dk-tl b.t-v{color:var(--text);text-decoration:underline;text-decoration-thickness:.08em;text-underline-offset:.16em}
.dk-tl i.p{font-style:normal;font-weight:700;margin-left:-.02em}
.dk-r-h{color:var(--c-h);font-weight:800}.dk-r-s{color:var(--c-s);font-weight:700}.dk-r-w{color:var(--c-w);font-weight:800}.dk-r-f,.dk-r-p{color:var(--c-f);font-weight:800}
.dk-r-n{color:var(--c-n);font-weight:700}.dk-r-a{color:var(--c-a);font-weight:700}.dk-r-t{color:var(--c-t);font-weight:700}.dk-r-x{text-decoration:line-through;opacity:.7}.dk-r-v{text-decoration:underline;text-underline-offset:.15em}
.dk-leg{display:flex;flex-wrap:wrap;gap:.4em 1.2em;font-size:calc(var(--z,1)*min(1.5cqw,3cqh));font-weight:700;color:var(--muted)}
.dk-leg span{display:inline-flex;align-items:center;gap:.4em}.dk-leg i{width:.8em;height:.8em;border-radius:.2em;background:currentColor}
/* steps: hidden parts come in one tap at a time */
.dk [data-s]{opacity:0;transform:translateY(1.2cqh);transition:opacity .3s,transform .4s cubic-bezier(.2,.8,.2,1)}
.dk [data-s].on{opacity:1;transform:none}
.dk-tap{position:absolute;left:0;right:0;text-align:center;bottom:3.2cqh;font-size:calc(var(--z,1)*min(1.4cqw,2.8cqh));font-weight:700;color:var(--muted);opacity:.8}
.dk-sl.done .dk-tap{visibility:hidden}
/* cover */
.dk-cover{background:hsl(var(--uh) 46% 34%);color:#fff}
.dk-cover .dk-k{color:rgba(255,255,255,.8)}.dk-cover .dk-m{color:rgba(255,255,255,.82)}
.dk-goal{margin-top:2cqh;padding:1.6cqh 2cqw;border-radius:1.6cqh;background:rgba(255,255,255,.13);font-size:calc(var(--z,1)*min(2.3cqw,4.4cqh));font-weight:650;line-height:1.35;max-width:62cqw}
.dk-goal span{display:block;font-size:.62em;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.75;margin-bottom:.3em}
.dk-steps3{position:absolute;right:7cqw;top:8cqh;display:flex;align-items:flex-end;gap:1.2cqw}
.dk-steps3 i{width:3cqw;border-radius:.6cqh;background:rgba(255,255,255,.22)}
/* big idea flow */
.dk-flow{display:flex;align-items:stretch;gap:1.6cqw;margin-top:1cqh}
.dk-flow>div{flex:1;padding:2cqh 1.8cqw;border-radius:2cqh;background:var(--card);border:.2cqh solid var(--line)}
.dk-flow>b{align-self:center;font-size:calc(var(--z,1)*min(3cqw,6cqh));color:var(--muted)}
.dk-flow .dk-k{margin-bottom:.8cqh}
/* machine */
.dk-rows{display:flex;flex-direction:column;gap:1.2cqh}
.dk-arrow{font-size:calc(var(--z,1)*min(1.6cqw,3.2cqh));font-weight:800;color:hsl(var(--uh) 55% 48%);text-transform:uppercase;letter-spacing:.08em;padding-left:.4em}
.dk-say{font-size:calc(var(--z,1)*min(1.7cqw,3.3cqh));color:var(--muted);font-weight:650;margin-left:.6em}
/* helpers grid */
.dk-hg{display:grid;grid-template-columns:repeat(auto-fit,minmax(18cqw,1fr));gap:1.6cqw}
.dk-hg>div{padding:2.4cqh 1.6cqw;border-radius:2cqh;background:var(--card);border:.2cqh solid var(--line);text-align:center}
.dk-hg .who{font-size:calc(var(--z,1)*min(2.2cqw,4.3cqh));font-weight:700;color:var(--c-s)}
.dk-hg .be{font-size:calc(var(--z,1)*min(4cqw,7.6cqh));font-weight:800;color:var(--c-h);margin-top:.4em}
/* rule */
.dk-yes,.dk-no{display:flex;align-items:baseline;gap:.5em}
.dk-yes>em,.dk-no>em{font-style:normal;font-weight:900;font-size:calc(var(--z,1)*min(3.4cqw,6.6cqh));width:1em;flex:none}
.dk-yes>em{color:var(--green)}.dk-no>em{color:var(--red)}
.dk-no .dk-p{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--red) 70%,transparent);text-decoration-thickness:.08em;color:var(--muted)}
.dk-mn .dk-in{align-items:center;text-align:center}
.dk-mn .dk-t{font-size:calc(var(--z,1)*min(5.6cqw,11cqh));max-width:80cqw}
.dk-mn .dk-bar{width:10cqw;height:1cqh;border-radius:1cqh;background:hsl(var(--uh) 60% 52%)}
/* meter */
.dk-mt{display:flex;flex-direction:column;gap:1.3cqh}
.dk-mr{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:2cqw;font-size:calc(var(--z,1)*min(2.8cqw,5.4cqh))}
.dk-mr b{font-weight:800;text-align:right;min-width:8em}
.dk-mr span{height:.8em;border-radius:1.2cqh;background:var(--card2);overflow:hidden}
.dk-mr span i{display:block;height:100%;border-radius:inherit;background:hsl(var(--uh) 60% 52%)}
.dk-mr small{font-size:calc(var(--z,1)*min(1.7cqw,3.3cqh));color:var(--muted);font-weight:650;grid-column:2}
.dk-frame{margin-top:1cqh}
/* form table */
.dk-ft{border-collapse:collapse;width:100%;font-size:calc(var(--z,1)*min(2.5cqw,4.8cqh))}
.dk-ft th{text-align:left;font-size:.56em;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);padding:.3em .5em}
.dk-ft td{padding:.42em .5em;border-top:.18cqh solid var(--line);vertical-align:top;font-weight:600}
.dk-ft td:first-child{color:var(--muted);font-weight:750;white-space:nowrap}
.dk mark{background:color-mix(in srgb,hsl(var(--uh) 70% 55%) 26%,transparent);color:inherit;border-radius:.15em;padding:0 .08em;font-weight:800}
/* quiz */
.dk-q{font-size:calc(var(--z,1)*min(4.2cqw,8cqh));font-weight:700;line-height:1.3;margin:0}
.dk-gap{display:inline-grid;min-width:3.2em;border-bottom:.08em solid hsl(var(--uh) 55% 50%);text-align:center;margin:0 .1em}
.dk-gap>*{grid-area:1/1;transition:opacity .3s}
.dk-gap .a{opacity:0;color:var(--green);font-weight:800}
.dk-sl.done .dk-gap .q{opacity:0}.dk-sl.done .dk-gap .a{opacity:1}
.dk-opts{display:flex;flex-wrap:wrap;gap:1.6cqw}
.dk-opts div{display:flex;align-items:center;gap:.6em;font-size:calc(var(--z,1)*min(3cqw,5.8cqh));font-weight:750;padding:.4em .9em .4em .5em;border-radius:.6em;background:var(--card);border:.22cqh solid var(--line);transition:opacity .3s,border-color .3s,background .3s}
.dk-opts div span{display:grid;place-items:center;width:1.5em;height:1.5em;border-radius:.4em;background:var(--card2);font-size:.8em;font-weight:900}
.dk-sl.done .dk-opts .ok{border-color:var(--green);background:color-mix(in srgb,var(--green) 12%,var(--card))}
.dk-sl.done .dk-opts .ok span{background:var(--green);color:#fff}
.dk-sl.done .dk-opts .no{opacity:.35}
.dk-why{font-size:calc(var(--z,1)*min(2.2cqw,4.3cqh));font-weight:650;color:var(--green)}
/* mistake */
.dk-wr{font-size:calc(var(--z,1)*min(4.4cqw,8.4cqh));font-weight:750;line-height:1.2;margin:0;color:var(--accent);text-decoration:line-through;text-decoration-color:transparent;text-decoration-thickness:.06em;transition:text-decoration-color .3s,opacity .3s}
.dk-sl.done .dk-wr{text-decoration-color:currentColor;opacity:.5}
.dk-ri{font-size:calc(var(--z,1)*min(4.4cqw,8.4cqh));font-weight:800;line-height:1.2;margin:0;color:var(--green)}
.dk-ri mark{background:color-mix(in srgb,var(--green) 20%,transparent)}
/* build */
.dk-pool b{transform:rotate(var(--r,0deg))}.dk-pool b.t-o{border-color:var(--line);background:var(--card);font-weight:650}
.dk-pool{display:flex;flex-wrap:wrap;gap:.2em .35em;align-items:center}
/* talk */
.dk-chat{display:flex;flex-direction:column;gap:1.6cqh;max-width:78cqw}
.dk-bub{display:flex;gap:1cqw;align-items:flex-start}
.dk-bub>em{flex:none;font-style:normal;display:grid;place-items:center;width:5.4cqh;height:5.4cqh;border-radius:50%;font-size:calc(var(--z,1)*min(1.6cqw,3cqh));font-weight:900;background:var(--card2);color:var(--muted)}
.dk-bub>div{padding:1.4cqh 1.8cqw;border-radius:2.4cqh;border-top-left-radius:.6cqh;background:var(--card);border:.2cqh solid var(--line)}
.dk-bub.b{flex-direction:row-reverse;align-self:flex-end}
.dk-bub.b>div{border-radius:2.4cqh;border-top-right-radius:.6cqh;background:hsl(var(--uh) 60% 52% / .12);border-color:hsl(var(--uh) 60% 52% / .3)}
.dk-bub.b>em{background:hsl(var(--uh) 60% 52%);color:#fff}
.dk-life{display:grid;grid-template-columns:repeat(auto-fit,minmax(24cqw,1fr));gap:1.6cqw}
.dk-life>div{padding:2.4cqh 1.8cqw;border-radius:2cqh;background:var(--card);border:.2cqh solid var(--line);display:flex;flex-direction:column;gap:1.2cqh}
.dk-life b{font-size:calc(var(--z,1)*min(1.6cqw,3.1cqh));text-transform:uppercase;letter-spacing:.1em;color:hsl(var(--uh) 55% 45%)}
.dk-life p{margin:0;font-size:calc(var(--z,1)*min(2.3cqw,4.4cqh));font-weight:650;line-height:1.35}
.dk-ask{position:relative;align-self:flex-start;max-width:80cqw;padding:3cqh 3cqw;border-radius:3cqh;background:var(--card);border:.25cqh solid var(--line);box-shadow:var(--shadow)}
.dk-exit{background:var(--text);color:var(--bg)}
.dk-exit .dk-k{color:color-mix(in srgb,var(--bg) 70%,transparent)}.dk-exit .dk-m{color:color-mix(in srgb,var(--bg) 70%,transparent)}
.dk-num{display:inline-grid;place-items:center;width:1.6em;height:1.6em;border-radius:.45em;margin-right:.5em;background:hsl(var(--uh) 60% 52% / .16);color:hsl(var(--uh) 55% 45%);font-weight:900;font-size:.7em;vertical-align:.15em}
.dk-foot{position:absolute;left:7cqw;bottom:3.2cqh;font-size:calc(var(--z,1)*min(1.3cqw,2.6cqh));font-weight:700;color:var(--muted);opacity:.7;letter-spacing:.04em}
.dk-cover .dk-foot,.dk-exit .dk-foot{color:inherit;opacity:.55}
/* teacher notes */
.dk-nt{display:none;flex:none;overflow:auto;background:var(--card);border-top:1px solid var(--line);padding:14px 18px calc(var(--safe-b,0px) + 76px);font-size:15px;line-height:1.45}
.dk.tch .dk-nt{display:block;max-height:38vh}
@media (min-width:900px){.dk.tch .dk-main{flex-direction:row}.dk.tch .dk-nt{width:340px;max-height:none;border-top:0;border-left:1px solid var(--line)}}
.dk-nt .hd{display:flex;gap:8px;align-items:center;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.dk-nt .hd b{color:hsl(var(--uh) 55% 45%)}
.dk-nt p{margin:0 0 12px}.dk-nt p>i{font-style:normal;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;display:block;color:var(--muted);margin-bottom:1px}
.dk-nt p.say>i{color:var(--accent)}.dk-nt p.ans>i{color:var(--green)}
.dk-nt ul{margin:0 0 8px;padding-left:18px}.dk-nt li{margin:2px 0}
.dk .bd-x.on{background:var(--text);color:var(--bg)}
.dk .bd-nav{z-index:3}
/* PDF / print host */
.dk-pdf{position:fixed;left:-20000px;top:0;width:1280px;background:#fff}
.dk-pdf .pg{width:1280px;background:var(--bg);position:relative}
.dk-pdf .dk-st{height:720px;flex:none;cursor:default}
.dk-pdf .dk [data-s]{opacity:1;transform:none;transition:none}
.dk-pdf .dk-tap{display:none}
.dk-pdf .dk-nt{display:block;max-height:none;border-top:2px solid var(--line);padding:22px 40px 28px;font-size:19px}
.dk-pdf .dk-nt p>i{font-size:13px}
`;
  const css = () => { if (document.getElementById('dkcss')) return; const s = document.createElement('style'); s.id = 'dkcss'; s.textContent = CSS; document.head.appendChild(s); };
  const X = () => window.SDX;
  const esc = s => X().esc(s);
  // inline markup → coloured words (no tiles), for running text
  const rich = s => esc(s).replace(/\{(\w):([^}]+)\}/g, (_, r, t) => `<span class="dk-r-${r}">${t}</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // a marked-up sentence as tiles
  // (plain words stay as text, so spacing is the sentence's own: watch{f:es} stays one word)
  const tiles = (s, cls = '') => { let out = '', last = 0, m; const re = /\{(\w):([^}]+)\}/g; s = String(s || '');
    while ((m = re.exec(s))) { out += esc(s.slice(last, m.index)); out += `<b class="t-${m[1]}">${esc(m[2].replace(/\*\*/g, ''))}</b>`; last = re.lastIndex; }
    out += esc(s.slice(last)); return `<div class="dk-tl ${cls}">${out.replace(/\*\*/g, '')}</div>`; };
  const plain = s => X().plain(s);
  const up = s => { s = String(s || '').trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; };
  // a stable shuffle (same deck every time, so printed copies match the screen)
  const seeded = (a, seed) => { const r = a.slice(); let x = 0; for (const ch of String(seed)) x = (x * 31 + ch.charCodeAt(0)) >>> 0;
    for (let i = r.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  // teacher note: [['say', '…'], ['ask', '…'], ['do', '…'], ['ans', '…'], ['tip', '…'], ['know', [..]]]
  const LBL = { say: 'Say', ask: 'Ask', do: 'Do', ans: 'Answer', tip: 'Tip', game: 'Game', know: 'Know' };
  const noteHTML = n => (n || []).filter(([, v]) => v && (!Array.isArray(v) || v.length)).map(([k, v]) => Array.isArray(v)
    ? `<p class="${k}"><i>${LBL[k]}</i></p><ul>${v.map(x => `<li>${rich(x)}</li>`).join('')}</ul>`
    : `<p class="${k}"><i>${LBL[k]}</i> ${rich(v)}</p>`).join('');

  /* ---------- the deck for one Studio page ---------- */
  window.deckFor = id => {
    const P = (window.STUDIO || {})[id]; if (!P) return null;
    const { lessonOf, gOf, autoTraps, autoCcq, autoHw, ROLE, hueOf } = X();
    const ls = P.codes.map(c => lessonOf(P.level, c)).filter(Boolean), u = ls[0] && ls[0].unit;
    const where = `${P.grade} · Unit ${P.unit}${u ? ' · ' + u.t : ''}`;
    const S = []; const add = (k, pr, m, html, note, x = {}) => S.push({ k, pr, m, html, note, ...x });
    const brief = (P.brief || []).map(plain), magic = P.magic || [];
    const used = new Set(); JSON.stringify(P).replace(/\{(\w):/g, (_, r) => used.add(r));
    const SWC = { w: 'var(--c-w)', h: 'var(--c-h)', s: 'var(--c-s)', v: 'var(--text)', f: 'var(--c-f)', p: 'var(--c-f)', n: 'var(--c-n)', a: 'var(--c-a)', t: 'var(--c-t)' };
    const legend = `<div class="dk-leg">${Object.keys(ROLE).filter(r => used.has(r)).map(r => `<span style="color:${SWC[r]}"><i></i>${esc((P.legend || {})[r] || ROLE[r])}</span>`).join('')}</div>`;

    // 1 · cover
    add('cover', 0, 1, `<div class="dk-k">${esc(where)}</div><h1 class="dk-t">${esc(P.t)}</h1><p class="dk-m">${esc(P.sub)}</p>
      <div class="dk-goal"><span>Today’s goal</span>${esc(P.goal)}</div><div class="dk-steps3"><i style="height:4cqh"></i><i style="height:7cqh"></i><i style="height:10cqh;background:#fff"></i></div>`,
      [['say', `Today’s goal: ${P.goal}`], ['know', brief]], { cls: 'dk-cover' });
    // 2 · remember (the level below)
    (P.review || []).slice(0, 1).forEach(r => add('review', 2, 2, `<div class="dk-k">Remember? · ${esc(r.c)}</div><h2 class="dk-h">${esc(r.t)}</h2>${tiles(r.ex)}${r.q ? `<div class="dk-ask" data-s="1"><p class="dk-p">${esc(r.q)}</p></div>` : ''}`,
      [['do', 'Read the example together. Tap to show the question.'], ['ask', r.q ? `Ask 2–3 students: “${r.q}”` : ''], ['tip', 'Today’s grammar grows from this. Keep it under a minute.']], { steps: r.q ? 1 : 0 }));
    // 3 · warm-up question
    const q0 = (P.pairs || [])[0];
    if (q0) add('ask', 1, 3, `<div class="dk-k">Warm-up · talk to your partner</div><div class="dk-ask">${tiles(q0[0])}</div>${q0[1] ? `<div data-s="1"><p class="dk-m">For example:</p>${tiles(q0[1], 'sm')}</div>` : ''}`,
      [['do', 'Pairs ask and answer for one minute. Then ask two students. Don’t correct yet: just listen for today’s grammar.'], ['game', magic[0] ? `Or start with “${magic[0].t}” (${magic[0].m} min): ${magic[0].d}` : '']], { steps: q0[1] ? 1 : 0 });
    // 4 · big idea
    const map = P.map || [];
    add('idea', 0, 2, `<div class="dk-k">The big idea</div><h2 class="dk-h">${rich(P.idea || P.goal)}</h2>${map.length > 1
      ? `<div class="dk-flow">${map.map((m, i) => `${i ? '<b>→</b>' : ''}<div>${m.c ? `<div class="dk-k">${esc(m.c)}${m.g ? ' · ' + esc(m.g) : ''}</div>` : ''}<p class="dk-p"><b>${esc(m.k)}</b> · ${rich(m.t)}</p></div>`).join('')}</div>`
      : map[0] ? `<div>${tiles(map[0].ex, 'sm')}</div>` : ''}`,
      [['say', plain(P.idea || '')], ['know', brief.slice(0, 2)]]);
    // 5 · each part of the map, when the page joins lessons
    if (map.length > 1) map.forEach(m => add('node', 2, 1, `<div class="dk-k">${m.c ? esc(m.c) + ' · ' : ''}${esc(m.g || m.k)}</div><h2 class="dk-h">${esc(m.k)}</h2><p class="dk-p">${rich(m.t)}</p>${tiles(m.ex)}`,
      [['say', `${m.k}: ${plain(m.t)}.`], ['do', 'Read the example together, then ask a student to change one word.']]));

    // 6 · the blocks: machines, meters, rules, memory lines
    const ruleSlides = (b, base) => {
      (b.rules || []).forEach((r, i) => add('rule', i ? base + 1 : base, 1, `<div class="dk-k">${esc(b.t)} · rule</div><h2 class="dk-h">${esc(r.k)}</h2>
        <div class="dk-yes"><em>✓</em>${tiles(r.ex, 'sm')}</div>${r.no ? `<div class="dk-no" data-s="1"><em>✗</em><p class="dk-p">${esc(r.no)}</p></div>` : ''}`,
        [['say', r.k], ['ask', r.no ? `Tap to show the wrong one. Ask: “What’s wrong with ‘${r.no}’?”` : 'Ask a student to make one more example.'], ['ans', r.no ? plain(r.ex.split(' · ')[0]) : '']], { steps: r.no ? 1 : 0 }));
      if (b.mnemo) add('mnemo', 1, 1, `<div class="dk-k">Remember</div><div class="dk-bar"></div><h1 class="dk-t">${rich(b.mnemo)}</h1>`,
        [['do', 'Say it together twice: loud, then whispering. Write it in the corner of the board and leave it there all lesson.']], { cls: 'dk-mn' });
    };
    (P.blocks || []).filter(b => b.type !== 'pick').forEach((b, bi) => {
      if (b.type === 'machine') {
        (b.cases || []).forEach((c, ci) => {
          const rows = c.st.map((s, k) => `${k ? `<div class="dk-arrow" data-s="${k}">↓ ${esc((b.btn || [])[k - 1] || 'Change it')}</div>` : ''}<div${k ? ` data-s="${k}"` : ''}>${tiles(s, c.st.length > 2 ? 'sm' : '')}</div>`).join('');
          add('machine', ci < 2 ? (ci ? 1 : 0) : 3, 2, `<div class="dk-k">${esc(b.t)} · ${esc(c.l)}</div>${ci || bi ? '' : `<p class="dk-m">${rich(b.lead || '')}</p>`}<div class="dk-rows">${rows}</div>`,
            [['do', c.st.length > 1 ? 'Tap for each change. The class reads every line aloud before you go on.' : 'Read it together.'], ['say', (c.say || []).join(' → ')],
              ['tip', ci === 0 && b.tricks ? b.tricks.map(t => `${t.t}: ${plain(t.d)}`).join(' ') : '']], { steps: c.st.length - 1 });
        });
        if (b.helpers) add('helpers', 1, 1, `<div class="dk-k">${esc(b.t)} · who takes what</div><div class="dk-hg">${b.helpers.map(([k, a]) => `<div><div class="who">${esc(k)}</div><div class="be">${a.map(esc).join('<br>')}</div></div>`).join('')}</div>`,
          [['do', 'Point at each box. The class says the pair aloud.'], ['tip', b.tricks && b.tricks[0] ? `${b.tricks[0].t}: ${plain(b.tricks[0].d)}` : '']]);
        ruleSlides(b, 1);
      } else if (b.type === 'scale') {
        const items = b.items || [], ex = items.filter(x => x[2]);
        const fr = (b.frames || [])[0];
        add('meter', 0, 3, `<div class="dk-k">${esc(b.t)}</div>${b.lead ? `<p class="dk-m">${rich(b.lead)}</p>` : ''}<div class="dk-mt">${items.map(([w, p]) => `<div class="dk-mr"><b>${esc(w)}</b><span><i style="width:${Math.max(p, 2)}%"></i></span></div>`).join('')}</div>${fr ? `<div class="dk-frame">${tiles(fr.replace('$', '___'), 'xs')}</div>` : ''}`,
          [['do', fr ? `Point at a word. Students say the sentence with it: “${plain(fr).replace('$', '…')}”` : 'Point at a word; a student makes a sentence with it.'],
            ['game', b.hand ? `Hand meter: ${b.hand.map(([a, c]) => `${a} = ${c}`).join(', ')}. Say a habit, they show the hand, then say the sentence.` : '']]);
        if (ex.length) add('meterx', 1, 2, `<div class="dk-k">${esc(b.t)} · examples</div><div class="dk-rows">${ex.map((x, k) => `<div${k ? ` data-s="${k}"` : ''}>${tiles(x[2][0], 'sm')}<p class="dk-m">${esc(x[0])} · ${esc(x[2][1] || '')}</p></div>`).join('')}</div>`,
          [['do', 'Tap for each one. Students act it out: hold it, point at it, show it.']], { steps: ex.length - 1 });
        else if (fr && items.length > 2) { const pick3 = [items[0], items[Math.floor(items.length / 2)], items[items.length - 1]];
          add('meterx', 1, 2, `<div class="dk-k">${esc(b.t)} · say it</div><div class="dk-rows">${pick3.map(([w], k) => `<div${k ? ` data-s="${k}"` : ''}>${tiles(fr.replace('$', w), 'sm')}</div>`).join('')}</div>`,
            [['do', 'Tap for each line. Then students make their own with the other words.']], { steps: 2 }); }
        ruleSlides(b, 1);
      } else ruleSlides(b, 1);
    });
    if (P.mnemo && !(P.blocks || []).some(b => b.mnemo)) add('mnemo', 1, 1, `<div class="dk-k">Remember</div><div class="dk-bar"></div><h1 class="dk-t">${rich(P.mnemo)}</h1>`, [['do', 'Say it together twice.']], { cls: 'dk-mn' });

    // 7 · the form table(s) from the grammar guide
    P.codes.map(c => [c, gOf(P, c)]).filter(([, g]) => g && g.form && g.form.rows && g.form.rows.length).slice(0, 2).forEach(([c, g], i) =>
      add('form', i ? 1 : 0, 2, `<div class="dk-k">${esc(c)} · the form</div><h2 class="dk-h" style="font-size:calc(var(--z,1)*min(3.4cqw,6.6cqh))">${esc(g.t)}</h2><table class="dk-ft">${g.form.head.some(Boolean) ? `<tr>${g.form.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>` : ''}${g.form.rows.map(r => `<tr>${r.map(x => `<td>${X().gmark(x)}</td>`).join('')}</tr>`).join('')}</table>`,
        [['do', 'Students copy the table into their notebooks. Point at each row and read it together.'], ['know', (g.rules || []).slice(0, 2)]]));
    // 8 · together
    if (P.glue) add('glue', 1, 1, `<div class="dk-k">${P.codes.length > 1 ? 'Put them together' : 'In one sentence'}</div>${tiles(P.glue)}${legend}`,
      [['do', 'Read it together. Then students change two words and say their own version.'], ['ask', P.codes.length > 1 ? `Which part is ${P.codes[0]}? Which part is ${P.codes[P.codes.length - 1]}?` : 'Which word carries today’s grammar?']]);
    // 9 · concept checks
    autoCcq(P).slice(0, 2).forEach(([q, a], i) => add('ccq', i ? 3 : 1, 1, `<div class="dk-k">Check · think first</div><h2 class="dk-h">${esc(plain(q))}</h2>${a ? `<p class="dk-why dk-p" data-s="1" style="font-size:calc(var(--z,1)*min(3.4cqw,6.6cqh))">${esc(a)}</p>` : ''}`,
      [['ask', plain(q)], ['ans', a], ['do', 'Count to three before anyone answers. Then tap.']], { steps: a ? 1 : 0 }));
    // 10 · quiz from the Studio games
    const picks = (P.blocks || []).filter(b => b.type === 'pick').flatMap(b => b.items || []);
    picks.slice(0, 4).forEach(([q, opts, ok, why], i) => {
      const o = seeded(opts.map((t, k) => ({ t, ok: k === ok })), P.id + i);
      const blank = `<span class="dk-gap"><span class="q">?</span><span class="a">${esc(opts[ok])}</span></span>`;
      add('quiz', i < 2 ? 0 : i < 3 ? 2 : 3, 1, `<div class="dk-k">Quiz · ${i + 1}</div><p class="dk-q">${esc(q).replace('___', blank)}</p>
        <div class="dk-opts">${o.map((x, k) => `<div class="${x.ok ? 'ok' : 'no'}"><span>${'ABC'[k]}</span>${esc(x.t)}</div>`).join('')}</div><p class="dk-why" data-s="1">${esc(why || '')}</p>`,
        [['do', 'Teams show A or B with their fingers on three. Then tap.'], ['ans', `${'ABC'[o.findIndex(x => x.ok)]} · ${opts[ok]}`], ['say', why]], { steps: 1 });
    });
    // 11 · find the mistake
    autoTraps(P).slice(0, 3).forEach(([w, r, y], i) => add('trap', i ? (i > 1 ? 3 : 2) : 0, 1, `<div class="dk-k">Find the mistake · ${i + 1}</div><p class="dk-wr">${esc(plain(w))}</p><p class="dk-ri" data-s="1">${X().gmark(r)}</p>${y ? `<p class="dk-m" data-s="1">${esc(plain(y))}</p>` : ''}`,
      [['ask', 'What’s wrong? Who can fix it?'], ['ans', plain(r)], ['say', plain(y || '')]], { steps: 1 }));
    // 12 · build the sentence
    (P.build || []).slice(0, 2).forEach((s, i) => { const tk = X().toks(s).filter(([r]) => r !== '.'), end = (X().toks(s).find(([r]) => r === '.') || ['.', '.'])[1];
      const words = tk.flatMap(([r, t]) => r === 'o' ? t.split(/\s+/).filter(Boolean).map(w => [r, w]) : [[r, t]]);
      let mix = seeded(words, s); if (mix.map(x => x[1]).join() === words.map(x => x[1]).join()) mix = mix.slice().reverse();
      add('build', i ? 3 : 1, 2, `<div class="dk-k">Build the sentence · ${i + 1}</div><div class="dk-tl dk-pool">${mix.map(([r, t], k) => `<b class="t-${r}" style="--r:${(k % 3 - 1) * 3}deg">${esc(t)}</b>`).join('')}<i class="p">${esc(end)}</i></div><div data-s="1">${tiles(s)}</div>`,
        [['do', 'Pairs write it in the right order. First pair to say it correctly wins a point. Tap to check.'], ['ans', plain(s)]], { steps: 1 }); });
    // 13 · talk
    if ((P.pairs || []).length) add('pairs', 0, 6, `<div class="dk-k">${P.codes.length > 1 ? 'Both together' : 'Your turn'} · in pairs</div><div class="dk-chat">${P.pairs.slice(0, 3).map(([q, a], k) => `<div class="dk-bub"${k ? ` data-s="${k}"` : ''}><em>A</em><div>${tiles(q, 'xs')}</div></div>${a ? `<div class="dk-bub b"${k ? ` data-s="${k}"` : ''}><em>B</em><div>${tiles(a, 'xs')}</div></div>` : ''}`).join('')}</div>`,
      [['do', 'Model the first exchange with a strong student. Pairs read it, swap roles, then change the words to talk about themselves.'], ['game', magic[1] ? `${magic[1].t} (${magic[1].m} min): ${magic[1].d}` : ''], ['tip', magic[2] ? `Time left? ${magic[2].t}: ${magic[2].d}` : '']],
      { steps: Math.min(3, P.pairs.length) - 1 });
    // 14 · real life
    if ((P.life || []).length) add('life', 1, 5, `<div class="dk-k">In real life</div><h2 class="dk-h" style="font-size:calc(var(--z,1)*min(3.6cqw,7cqh))">Where will you use this?</h2><div class="dk-life">${P.life.slice(0, 3).map(l => `<div><b>${esc(l.t)}</b>${l.l.map(x => `<p>${rich(x)}</p>`).join('')}</div>`).join('')}</div>`,
      [['do', 'Pairs choose one situation and act it out in two minutes. One or two pairs perform.']]);
    // 15 · exit + homework
    add('exit', 0, 3, `<div class="dk-k">Before you go · exit ticket</div><h2 class="dk-h">${rich(P.exit || 'Tell your partner one true sentence with today’s grammar.')}</h2><p class="dk-m">${esc(P.goal)}</p>`,
      [['do', 'Every student says it to you (or a partner) before leaving. Note who still struggles.']], { cls: 'dk-exit' });
    add('hw', 1, 1, `<div class="dk-k">Homework</div><p class="dk-p">${esc(autoHw(P))}</p>`, [['do', 'Show it, then check everyone has written it down.']]);

    // trim to the page's weight: light 12–14, two lessons 17, big topic 20
    const max = P.heavy ? 20 : P.codes.length > 1 ? 17 : 14;
    while (S.length > max) { let w = -1; S.forEach((s, i) => { if (w < 0 || s.pr >= S[w].pr) w = i; }); if (S[w].pr === 0) break; S.splice(w, 1); }
    return { P, slides: S, hue: hueOf(P.unit), where };
  };

  /* ---------- one slide as HTML ---------- */
  // too much on one slide? shrink it until it fits (never below 55%)
  const fit = sl => { const inn = sl && sl.querySelector('.dk-in'); if (!inn) return; inn.style.setProperty('--z', 1);
    const cs = getComputedStyle(sl), room = sl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), wide = sl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let z = 1; while (z > .55 && (inn.scrollHeight > room || inn.scrollWidth > wide + 1)) { z -= .05; inn.style.setProperty('--z', z); } };
  window.deckFit = fit;
  window.deckSlideHTML = (...a) => slideHTML(...a);
  const slideHTML = (s, i, n, D, full) => `<div class="dk-sl ${s.cls || ''}${full || !s.steps ? ' done' : ''}"><div class="dk-in">${s.html}</div>${s.steps ? '<div class="dk-tap">Tap to continue</div>' : ''}<div class="dk-foot">${esc(D.P.grade)} · ${esc(D.P.t)} · ${i + 1}/${n}</div></div>`;
  const noteBox = (s, i, D) => { const t0 = D.slides.slice(0, i).reduce((a, b) => a + b.m, 0), T = D.slides.reduce((a, b) => a + b.m, 0);
    return `<div class="hd"><b>Slide ${i + 1}</b><span>· ${s.m} min</span><span>· from ${t0}′ of ~${T}′</span></div>${noteHTML(s.note)}`; };

  /* ---------- the presenter ---------- */
  window.renderDeck = (app, id) => {
    css();
    const D = window.deckFor(id); if (!D) { location.hash = '#/studio'; return; }
    const SL = D.slides; let i = Math.min(+(sessionStorage.getItem('nl.dk.' + id) || 0), SL.length - 1), st = 0;
    let tch = sessionStorage.getItem('nl.dkT') === '1';
    document.documentElement.classList.add('board-on');
    app.innerHTML = `<div class="board dk${tch ? ' tch' : ''}" style="--uh:${D.hue}"><div class="bd-bar"><a href="#/studio/${esc(id)}" class="bd-x" aria-label="Close">${NL.ic('x')}</a><div class="bd-dots">${SL.map(() => '<i></i>').join('')}</div>
      <button class="bd-x" id="dkPdf" aria-label="Download PDF">${NL.ic('down')}</button><button class="bd-x${tch ? ' on' : ''}" id="dkT" aria-label="Teacher notes">${NL.ic('teach')}</button><span class="bd-n"></span></div>
      <div class="dk-main"><div class="dk-st" id="dkS"></div><aside class="dk-nt" id="dkN"></aside></div>
      <div class="bd-nav"><button id="dkP" aria-label="Back">‹</button><button id="dkX" aria-label="Next">›</button></div></div>`;
    const box = app.querySelector('#dkS'), nt = app.querySelector('#dkN'), root = app.querySelector('.dk');
    const paint = () => { const s = SL[i]; box.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('on', +e.dataset.s <= st));
      const sl = box.firstElementChild; if (sl) sl.classList.toggle('done', st >= (s.steps || 0)); };
    const draw = (dir = 0, atEnd = false) => { const s = SL[i]; st = atEnd ? (s.steps || 0) : 0;
      box.innerHTML = slideHTML(s, i, SL.length, D, false); nt.innerHTML = noteBox(s, i, D); paint(); fit(box.firstElementChild);
      if (dir && !matchMedia('(prefers-reduced-motion: reduce)').matches) box.firstElementChild.animate([{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      app.querySelectorAll('.bd-dots i').forEach((d, k) => d.classList.toggle('on', k <= i)); app.querySelector('.bd-n').textContent = `${i + 1} / ${SL.length}`;
      sessionStorage.setItem('nl.dk.' + id, i); };
    const next = () => { const s = SL[i]; if (st < (s.steps || 0)) { st++; paint(); NL.sfx('pop'); return; } if (i < SL.length - 1) { i++; draw(1); NL.sfx('tap'); } };
    const prev = () => { if (st > 0) { st--; paint(); return; } if (i > 0) { i--; draw(-1, true); NL.sfx('soft'); } };
    const toggle = () => { tch = !tch; sessionStorage.setItem('nl.dkT', tch ? '1' : '0'); root.classList.toggle('tch', tch); app.querySelector('#dkT').classList.toggle('on', tch); fit(box.firstElementChild); };
    app.querySelector('#dkX').onclick = e => { e.stopPropagation(); next(); };
    app.querySelector('#dkP').onclick = e => { e.stopPropagation(); prev(); };
    app.querySelector('#dkT').onclick = toggle;
    app.querySelector('#dkPdf').onclick = e => deckPdf(e.currentTarget, D, tch);
    box.onclick = () => next();
    const key = ev => { if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(ev.key)) { ev.preventDefault(); next(); } else if (['ArrowLeft', 'PageUp'].includes(ev.key)) { ev.preventDefault(); prev(); }
      else if (ev.key === 'Escape') location.hash = '#/studio/' + id; else if (ev.key === 'n' || ev.key === 't') toggle(); };
    addEventListener('keydown', key);
    const rf = () => fit(box.firstElementChild); addEventListener('resize', rf);
    let sx = null; box.onpointerdown = ev => { sx = ev.clientX; }; box.onpointerup = ev => { if (sx == null) return; const dx = ev.clientX - sx; sx = null; if (Math.abs(dx) > 60) { ev.stopPropagation(); box.dataset.sw = '1'; dx < 0 ? next() : prev(); } };
    box.addEventListener('click', ev => { if (box.dataset.sw) { ev.stopImmediatePropagation(); delete box.dataset.sw; } }, true);
    draw();
    pageCleanup = () => { removeEventListener('keydown', key); removeEventListener('resize', rf); document.documentElement.classList.remove('board-on'); };
  };

  /* ---------- PDF: one landscape page per slide (with notes in teacher view) ---------- */
  async function deckPdf(btn, D, withNotes) {
    if (btn.disabled) return; btn.disabled = true; toast('Making the PDF…');
    const root = document.documentElement, th = root.dataset.theme; root.dataset.theme = 'light';
    const host = document.createElement('div'); host.className = 'dk-pdf';
    try {
      await Promise.all([loadScript('vendor/html2canvas.min.js'), loadScript('vendor/jspdf.umd.min.js')]); if (document.fonts) await document.fonts.ready;
      document.body.appendChild(host);
      let pdf = null;
      for (let k = 0; k < D.slides.length; k++) {
        const s = D.slides[k];
        host.innerHTML = `<div class="pg dk board" style="position:relative;inset:auto;z-index:auto;--uh:${D.hue}"><div class="dk-st">${slideHTML(s, k, D.slides.length, D, true)}</div>${withNotes ? `<div class="dk-nt">${noteBox(s, k, D)}</div>` : ''}</div>`;
        host.querySelectorAll('[data-s]').forEach(e => e.classList.add('on'));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        fit(host.querySelector('.dk-sl')); wrFixColors(host);
        const pg = host.firstElementChild, w = 1280, h = pg.offsetHeight;
        const cv = await html2canvas(pg, { scale: 1.5, backgroundColor: '#ffffff', logging: false, width: w, height: h });
        if (!pdf) pdf = new window.jspdf.jsPDF({ unit: 'px', format: [w, h], orientation: 'landscape', compress: true, hotfixes: ['px_scaling'] });
        else pdf.addPage([w, h], w > h ? 'landscape' : 'portrait');
        pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, w, h);
      }
      pdf.save(`${D.P.grade} ${D.P.t.replace(/[^\w .,'’-]+/g, '')}${withNotes ? ' (teacher)' : ''}.pdf`);
    } catch (err) { console.warn(err); toast('Could not make the PDF.'); }
    host.remove(); if (th) root.dataset.theme = th; else delete root.dataset.theme; btn.disabled = false;
  }
})();
