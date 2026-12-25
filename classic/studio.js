// Grammar Studio engine (#/studio, #/studio/<id>). Big visual grammar pages, one per unit chunk: light neighbouring
// lessons share a page, heavy ones get their own. Page data lives in studio1.js … studio4.js (studioAdd(level, [pages])).
// Sentence markup: {h:helper} {s:subject} {v:main verb} {w:wh- word} {f:key word} {p:phrase} {n:object/noun}
// {a:describing word} {t:time word} {x:wrong} · **bold**. Mistakes, checks, form tables, book pages and homework are
// read from the level's grammar guide (GRAMMAR*) and plans (SEED*), so a page only holds its visual ideas.
(() => {
  window.STUDIO = window.STUDIO || {};
  const GRADE = { '1': 'F1', '2': 'F2', '3': 'PT1', '4': 'PT2' }, BELOW = { '2': 'F1', '3': 'F2', '4': 'PT1' };
  window.studioAdd = (lv, pages) => pages.forEach(p => {
    p.level = lv; p.grade = GRADE[lv]; p.id = p.id || `${p.grade.toLowerCase()}-${p.codes.join('-')}`; window.STUDIO[p.id] = p; });
  // pages for one level, in book order
  const order = c => { const m = String(c).match(/^(\d+)\.(\d+)([ab]?)/); return m ? +m[1] * 100 + +m[2] * 2 + (m[3] === 'b' ? 1 : 0) : 9999; };
  window.studioFor = lv => Object.entries(window.STUDIO).filter(([, p]) => p.level === lv).sort((a, b) => order(a[1].codes[0]) - order(b[1].codes[0]));
  window.studioOf = (lv, code) => window.studioFor(lv).find(([, p]) => p.codes.includes(code));

  const CSS = `.sd{--sh:hsl(var(--uh) 60% 50%);--c-h:var(--accent);--c-s:var(--sky);--c-v:var(--text);--c-w:var(--amber);--c-f:var(--green);--c-p:var(--green);max-width:860px;margin:0 auto}
.sd .hz{position:relative;margin:-4px -4px 14px;padding:20px 18px 18px;border-radius:20px;color:#fff;background:hsl(var(--uh) 48% 36%);overflow:hidden}
.sd .hz .crumb{color:rgba(255,255,255,.8)}
.sd .hz h1{font-size:32px;line-height:1.05;margin:10px 0 6px;letter-spacing:-.6px}
.sd .hz p{margin:0;opacity:.9;font-size:15px;line-height:1.4;max-width:560px}
.sd .hz .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.sd .hz .chips span,.sd .hz .chips a{font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;text-decoration:none}
.sd .hz .draft{background:#fff!important;color:hsl(var(--uh) 48% 30%)!important}
.sd .hz .hrow{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.sd .hz .hrow button,.sd .hz .hrow a{border:0;font:inherit;font-weight:700;font-size:14px;padding:10px 14px;border-radius:12px;background:#fff;color:hsl(var(--uh) 48% 28%);display:inline-flex;gap:6px;align-items:center;text-decoration:none;cursor:pointer}
.sd .hz .hrow .gh{background:rgba(255,255,255,.16);color:#fff}
.sd .goal{margin:0 0 16px;padding:14px 16px;border-radius:14px;background:var(--card);border:1px solid var(--line);font-size:16px;font-weight:600;line-height:1.4}
.sd .goal small{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-bottom:4px}
.sd .brief{margin:-6px 0 16px;padding:14px 16px;border-radius:14px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent)}
.sd .brief .k{display:flex;gap:6px;align-items:center;color:var(--amber)}.sd .brief ol{margin:8px 0 0;padding-left:20px;font-size:15px;line-height:1.45}.sd .brief li+li{margin-top:4px}
.sd .toc{display:flex;gap:6px;overflow-x:auto;margin:0 -4px 16px;padding:2px 4px 6px;scrollbar-width:none;position:sticky;top:0;z-index:4;background:var(--bg)}
.sd .toc::-webkit-scrollbar{display:none}
.sd .toc a{flex:none;font-size:13px;font-weight:600;padding:7px 12px;border-radius:999px;background:var(--card2);color:var(--text);text-decoration:none;white-space:nowrap}
.sd .toc a.on{background:var(--text);color:var(--bg)}
.sd section{margin:0 0 26px;scroll-margin-top:52px}
.sd h2{font-size:22px;letter-spacing:-.3px;margin:0 0 4px;display:flex;align-items:center;gap:8px}
.sd h2 .n{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:hsl(var(--uh) 60% 50% / .16);color:hsl(var(--uh) 55% 45%);font-size:13px;font-weight:800}
.sd .lead{color:var(--muted);margin:0 0 12px;font-size:14.5px;line-height:1.45}
.sd .card2{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
.sd .k{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700}
/* role colours: meaning, not decoration */
.sd .r-h{color:var(--c-h);font-weight:800}.sd .r-s{color:var(--c-s);font-weight:700}.sd .r-v{font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.sd .r-w{color:var(--c-w);font-weight:800}.sd .r-f{color:var(--c-f);font-weight:800}.sd .r-p{color:var(--c-p);font-weight:700;background:color-mix(in srgb,var(--green) 12%,transparent);border-radius:6px;padding:0 4px}
.sd .r-x{text-decoration:line-through;color:var(--muted)}
.sd .legend{display:flex;flex-wrap:wrap;gap:10px 14px;font-size:13px;margin:8px 0 0}
.sd .legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:0}
/* the map */
.sd .map{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:stretch}
.sd .map .nd{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px}
.sd .map .nd b{display:block;font-size:22px;letter-spacing:-.3px}
.sd .map .nd .c{font-size:12px;font-weight:700;color:hsl(var(--uh) 55% 45%)}
.sd .map .nd p{margin:4px 0 8px;color:var(--muted);font-size:14px}
.sd .map .nd .ex{font-size:15px}
.sd .map .ar{display:grid;place-items:center;color:var(--muted);font-size:22px}
.sd .glue{margin-top:10px;padding:14px;border-radius:16px;border:2px dashed hsl(var(--uh) 55% 55% / .55);font-size:16px;text-align:center;line-height:1.6}
.sd .glue .k{display:block;margin-bottom:4px}
@media (max-width:560px){.sd .map{grid-template-columns:1fr}.sd .map .ar{transform:rotate(90deg);height:18px}}
/* the Jump machine */
.sd .jm{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.sd .jm .tabs2{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px}
.sd .jm .tabs2 button{flex:none;border:1px solid var(--line);background:var(--card2);color:var(--text);font:inherit;font-size:13px;font-weight:600;padding:7px 11px;border-radius:999px;cursor:pointer}
.sd .jm .tabs2 button.on{background:var(--text);color:var(--bg);border-color:var(--text)}
.sd .stage{min-height:120px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:8px;padding:18px 6px;border-radius:14px;background:var(--card2)}
.sd .tile{display:inline-block;font-size:clamp(19px,5.6vw,30px);font-weight:700;padding:6px 11px;border-radius:12px;background:var(--card);border:2px solid var(--line);will-change:transform}
.sd .tile.h{border-color:var(--c-h);color:var(--c-h)}.sd .tile.s{border-color:var(--c-s);color:var(--c-s)}
.sd .tile.v{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px}.sd .tile.w{border-color:var(--c-w);color:var(--c-w)}
.sd .tile.e{border-style:dashed;color:var(--muted)}.sd .tile.o{border-color:transparent;background:transparent;font-weight:500}
.sd-steal{position:fixed;left:0;top:0;z-index:50;pointer-events:none;font:800 15px/1 system-ui,sans-serif;padding:5px 8px;border-radius:999px;background:var(--accent);color:#fff;box-shadow:0 6px 16px -6px rgba(0,0,0,.4)}
.sd .say{margin:12px 2px 0;font-size:15px;min-height:42px;line-height:1.4}
.sd .say b{color:var(--c-h)}
.sd .ctl{display:flex;gap:8px;margin-top:10px}
.sd .ctl button{flex:1;border:0;font:inherit;font-weight:700;font-size:15px;padding:12px;border-radius:12px;background:var(--card2);color:var(--text);cursor:pointer}
.sd .ctl button.go{background:var(--accent);color:#fff}
.sd .steps3{display:flex;gap:4px;justify-content:center;margin-top:10px}
.sd .steps3 i{width:28px;height:4px;border-radius:2px;background:var(--line)}.sd .steps3 i.on{background:var(--accent)}
.sd .f1tag{font-size:11px;font-weight:700;color:var(--muted);margin-left:4px}
.sd .formula{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 12px}.sd .formula i{font-style:normal;font-weight:800;color:var(--muted)}
.sd .formula span{font-size:13px;font-weight:700;padding:6px 10px;border-radius:10px;border:2px solid var(--line);background:var(--card)}
.sd .formula .w{border-color:var(--c-w);color:var(--c-w)}.sd .formula .h{border-color:var(--c-h);color:var(--c-h)}.sd .formula .s{border-color:var(--c-s);color:var(--c-s)}.sd .formula .v{text-decoration:underline}
.sd .helpers{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.sd .helpers div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}
.sd .helpers b{display:block;color:var(--c-h);font-size:17px;margin-top:4px}
.sd .tricks{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px}
.sd .trick{border-radius:14px;padding:14px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent)}
.sd .trick b{display:flex;gap:6px;align-items:center;font-size:16px;margin-bottom:4px}
.sd .trick b .ic{color:var(--amber)}
.sd .trick p{margin:0;font-size:14px;line-height:1.45}
/* the meter */
.sd .meter{display:grid;gap:4px}
.sd .mrow{display:grid;grid-template-columns:128px 1fr 40px;gap:10px;align-items:center;padding:6px 8px;border-radius:10px;cursor:pointer;border:0;background:none;font:inherit;color:inherit;text-align:left}
.sd .mrow b{font-size:15px;white-space:nowrap}
.sd .mrow .mb{height:12px;border-radius:6px;background:var(--card2);overflow:hidden}
.sd .mrow .mb i{display:block;height:100%;border-radius:6px;background:color-mix(in srgb,var(--green) 55%,transparent);transform-origin:left;transition:background .2s}
.sd .mrow small{color:var(--muted);font-size:12px;text-align:right}
.sd .mrow.on{background:var(--card2)}.sd .mrow.on .mb i{background:var(--green)}
.sd .mrow.new b::after{content:'new';margin-left:6px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent)}
.sd .live{margin-top:10px;padding:14px;border-radius:14px;background:var(--card2);font-size:20px;line-height:1.6;text-align:center}
.sd .live div+div{font-size:17px;color:var(--muted)}
.sd .hand{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sd .hand span{font-size:13px;padding:6px 10px;border-radius:999px;background:var(--card2)}
.sd .rules3{display:grid;gap:8px;margin-top:12px}
.sd .rule{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .rule .k{color:var(--green)}
.sd .rule .ex{font-size:17px;margin:4px 0 2px;line-height:1.5}
.sd .rule .no{font-size:13px;color:var(--muted)}.sd .rule .no s{color:var(--red)}
.sd .mnemo{margin-top:10px;padding:14px;border-radius:14px;text-align:center;font-size:19px;font-weight:800;letter-spacing:-.2px;background:color-mix(in srgb,var(--green) 12%,var(--card));border:1px solid color-mix(in srgb,var(--green) 30%,transparent)}
.sd .phr{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sd .phr span{font-size:14px;padding:7px 11px;border-radius:10px;background:var(--card);border:1px solid var(--line)}
.sd .phr span b{color:var(--green)}
/* pairs */
.sd .qa{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}
.sd .qa div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;font-size:15.5px;line-height:1.5}
.sd .qa div p{margin:0}.sd .qa div p+p{margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);color:var(--muted)}
.sd .qa div p+p span{filter:saturate(.9)}
/* full screen */
.sd .fsable{position:relative}
.sd .fsb{position:absolute;top:10px;right:10px;z-index:2;width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--muted);display:grid;place-items:center;cursor:pointer}
.sd .jm .tabs2{margin-right:40px}.sd .bgtop{margin-right:44px}
.sd .fsable:fullscreen{background:var(--bg);padding:5vh 6vw;display:flex;flex-direction:column;justify-content:center;border-radius:0}
.sd .fsable:fullscreen .tile{font-size:clamp(28px,5vw,64px)!important;padding:.2em .45em}
.sd .fsable:fullscreen .stage,.sd .fsable:fullscreen .bgans{min-height:30vh}
.sd .fsable:fullscreen .say,.sd .fsable:fullscreen .bgmsg{font-size:clamp(18px,2.4vw,30px);text-align:center}
.sd .fsable:fullscreen .ctl button{font-size:clamp(16px,2vw,24px);padding:.8em}
/* Build it */
.sd .bg2{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.sd .bgtop{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:8px}
.sd .bgtop #bgS{color:var(--green)}
.sd .bgans{min-height:74px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:12px;border-radius:14px;border:2px dashed var(--line);background:var(--card2)}
.sd .bgph{color:var(--muted);font-size:14px}
.sd .bgend{font-size:28px;font-weight:800}
.sd .bgpool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px;min-height:56px}
.sd .bg2 button.tile{cursor:pointer;font-family:inherit;color:inherit;font-size:clamp(17px,4.8vw,24px)}
.sd .bg2 .tile.h{color:var(--c-h)}.sd .bg2 .tile.s{color:var(--c-s)}.sd .bg2 .tile.w{color:var(--c-w)}
.sd .bg2 .tile.f,.sd .bg2 .tile.p{border-color:var(--green);color:var(--green)}
.sd .bg2 .tile.o{border-color:var(--line);background:var(--card)}
.sd .bg2 .tile.ghost{opacity:.18;font-size:clamp(17px,4.8vw,24px)}
.sd .bgmsg{min-height:24px;text-align:center;font-weight:700;margin-top:10px;font-size:15px}
.sd .bgmsg.ok{color:var(--green)}.sd .bgmsg.no{color:var(--accent)}
/* F1 review */
.sd .f1{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .f1 div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .f1 .c{font-size:12px;font-weight:800;color:var(--muted)}
.sd .f1 b{display:block;font-size:16px;margin:2px 0 4px}
.sd .f1 .ex{font-size:15px}
.sd .f1 .q{margin-top:8px;font-size:13px;color:var(--muted)}
/* life */
.sd .life{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .life div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .life b{display:block;font-size:15px;margin-bottom:6px}
.sd .life p{margin:0 0 4px;font-size:14.5px;padding:6px 10px;border-radius:12px 12px 12px 4px;background:var(--card2);display:table}
/* magic */
.sd .magic{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .mg{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px}
.sd .mg b{display:block;font-size:17px}
.sd .mg .meta{display:flex;gap:6px;margin:6px 0 8px}
.sd .mg .meta span{font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:var(--card2);color:var(--muted)}
.sd .mg p{margin:0;font-size:14px;line-height:1.45}
/* traps */
.sd .traps2{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}
.sd .tp{position:relative;min-height:92px;border:0;padding:0;background:none;font:inherit;color:inherit;cursor:pointer;perspective:800px;text-align:left}
.sd .tp .in{position:relative;display:block;height:100%;min-height:92px;transition:transform .5s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.sd .tp.flip .in{transform:rotateY(180deg)}
.sd .tp .fa,.sd .tp .ba{position:absolute;inset:0;border-radius:14px;padding:12px 14px;backface-visibility:hidden;display:flex;flex-direction:column;justify-content:center}
.sd .tp .fa{background:color-mix(in srgb,var(--red) 9%,var(--card));border:1px solid color-mix(in srgb,var(--red) 28%,transparent)}
.sd .tp .fa span{font-size:15.5px;font-weight:600}.sd .tp .fa small{font-size:11px;color:var(--muted);margin-top:6px}
.sd .tp .ba{transform:rotateY(180deg);background:color-mix(in srgb,var(--green) 10%,var(--card));border:1px solid color-mix(in srgb,var(--green) 30%,transparent)}
.sd .tp .ba span{font-size:15.5px;font-weight:600}.sd .tp .ba small{font-size:12.5px;color:var(--muted);margin-top:4px}
/* checks */
.sd .ccq{display:grid;gap:6px}
.sd .ccq button{display:flex;justify-content:space-between;gap:10px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-size:15px;padding:11px 14px;border-radius:12px;cursor:pointer}
.sd .ccq button em{font-style:normal;font-weight:700;color:var(--green);opacity:0;transition:opacity .2s}
.sd .ccq button.on em{opacity:1}
.sd .exit{margin-top:10px;padding:14px;border-radius:14px;background:var(--text);color:var(--bg);font-size:16px;font-weight:600;line-height:1.4}
.sd .exit .k{color:inherit;opacity:.7}
/* plan timeline */
.sd .tline{display:grid;gap:4px}
.sd .tb{display:grid;grid-template-columns:54px 1fr;gap:12px;padding:10px 12px;border-radius:12px;background:hsl(var(--uh) 70% 55% / .12);border:1px solid hsl(var(--uh) 60% 55% / .22)}
.sd .tb.grammar{background:hsl(var(--uh) 70% 55% / .24)}
.sd .tb .m{font-size:12px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums}
.sd .tb .m b{display:block;font-size:20px;color:var(--text)}
.sd .tb .tsay{color:var(--text);font-style:italic;margin-top:4px}
.sd .tb strong{font-size:15.5px}.sd .tb p{margin:2px 0 0;font-size:14px;color:var(--muted);line-height:1.4}
.sd .five{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin-top:10px;counter-reset:f}
.sd .five div{counter-increment:f;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.35}
.sd .five div::before{content:counter(f);display:block;font-weight:800;font-size:18px;color:hsl(var(--uh) 55% 45%)}
/* board */
.sd .bd{border-radius:16px;padding:16px;background:#1f2a24;color:#eef3ee;display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:16px;line-height:1.7;border:8px solid #6b5641}
.sd .bd .r-h{color:#ff8f78}.sd .bd .r-s{color:#8fc6ff}.sd .bd .r-w{color:#ffcf73}.sd .bd .r-f,.sd .bd .r-p{color:#8fe0b0;background:none}
.sd .bd .ctr{grid-column:1/-1;text-align:center;font-size:20px;font-weight:800;border-top:1px dashed rgba(255,255,255,.3);padding-top:10px}
.sd .bd .k{color:rgba(255,255,255,.6)}
@media (max-width:560px){.sd .bd{grid-template-columns:1fr}}
/* book */
.sd .bk{display:grid;gap:6px}
.sd .bk div{display:grid;grid-template-columns:130px 1fr;gap:10px;padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:14.5px}
.sd .bk b{font-size:13px}
@media (max-width:460px){.sd .bk div{grid-template-columns:1fr;gap:2px}}
.sd .hwk{margin-top:8px;padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent);font-size:14.5px;line-height:1.45}
/* student view: hide teacher-only parts, make it bigger */
.sd.stu [data-t]{display:none!important}
.sd.stu{font-size:110%}.sd.stu .tile{font-size:30px}.sd.stu .rule .ex,.sd.stu .qa div{font-size:19px}
.sd{--c-n:hsl(275 52% 60%);--c-a:hsl(328 62% 56%);--c-t:hsl(178 55% 38%)}
:root[data-theme=light] .sd{--c-n:hsl(275 48% 48%);--c-a:hsl(328 58% 46%);--c-t:hsl(178 60% 30%)}
.sd .r-n{color:var(--c-n);font-weight:700}.sd .r-a{color:var(--c-a);font-weight:700}.sd .r-t{color:var(--c-t);font-weight:700}
.sd .tile.n{border-color:var(--c-n);color:var(--c-n)}.sd .tile.a{border-color:var(--c-a);color:var(--c-a)}.sd .tile.t{border-color:var(--c-t);color:var(--c-t)}
.sd .tile.f,.sd .tile.p{border-color:var(--green);color:var(--green)}
.sd .formula .n{border-color:var(--c-n);color:var(--c-n)}.sd .formula .a{border-color:var(--c-a);color:var(--c-a)}.sd .formula .t{border-color:var(--c-t);color:var(--c-t)}.sd .formula .f,.sd .formula .p{border-color:var(--green);color:var(--green)}
.sd .stage .pn{font-size:clamp(19px,5.6vw,30px);font-weight:700;color:var(--muted);align-self:center}
.sd .heavy{background:rgba(0,0,0,.22)!important}
.sd .map.one{grid-template-columns:1fr}
.sd .map.two3{grid-template-columns:1fr auto 1fr auto 1fr}
@media (max-width:560px){.sd .map.two3{grid-template-columns:1fr}}
/* pick game */
.sd .pk{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.sd .pkq{min-height:96px;display:flex;align-items:center;justify-content:center;text-align:center;padding:16px 10px;border-radius:14px;background:var(--card2);font-size:clamp(19px,5vw,28px);font-weight:600;line-height:1.35}
.sd .pkq .gap{display:inline-block;min-width:3.2em;border-bottom:3px solid var(--accent);margin:0 .15em;color:var(--accent)}
.sd .pkq .gap.ok{color:var(--green);border-color:var(--green)}
.sd .pko{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}
.sd .pko button{border:2px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-weight:700;font-size:clamp(16px,4.4vw,22px);padding:10px 16px;border-radius:14px;cursor:pointer}
.sd .pko button.ok{border-color:var(--green);background:color-mix(in srgb,var(--green) 14%,var(--card));color:var(--green)}
.sd .pko button.no{border-color:var(--accent);opacity:.55;text-decoration:line-through}
.sd .pkw{min-height:22px;text-align:center;margin-top:10px;font-size:15px;color:var(--muted)}
.sd .fsable:fullscreen .pkq{min-height:36vh;font-size:clamp(28px,4.4vw,60px)}
.sd .fsable:fullscreen .pko button{font-size:clamp(20px,2.6vw,36px)}
.sd .fsable:fullscreen .pkw{font-size:clamp(16px,2vw,26px)}
/* form tables */
.sd .ft{overflow-x:auto;border-radius:14px;border:1px solid var(--line);background:var(--card)}
.sd .ft+.ft{margin-top:10px}
.sd .ft table{border-collapse:collapse;width:100%;font-size:14.5px}
.sd .ft th{text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:9px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
.sd .ft td{padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top;line-height:1.4}
.sd .ft tr:last-child td{border-bottom:0}
.sd .ft mark{background:none;color:var(--accent);font-weight:700}
.sd .ft .cap{padding:10px 12px 0;font-weight:700;font-size:13px;color:hsl(var(--uh) 55% 45%)}
/* studio shelf */
.sdi{--uh:200}
.sdi .shero{position:relative;overflow:hidden;border-radius:22px;padding:22px 18px 18px;color:#fff;background:linear-gradient(135deg,hsl(var(--uh) 55% 34%),hsl(calc(var(--uh) + 60) 55% 38%));margin:0 0 16px}
.sdi .shero h2{font-size:30px;line-height:1.05;letter-spacing:-.6px;margin:8px 0 6px}
.sdi .shero p{margin:0;opacity:.9;font-size:15px;max-width:520px;line-height:1.4}
.sdi .shero .kk{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.8}
.sdi .sjm{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 2px;min-height:44px;align-items:center}
.sdi .sjm span{font-size:20px;font-weight:800;padding:5px 10px;border-radius:11px;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.28);will-change:transform}
.sdi .sjm .h{border-color:#ffb3a3;color:#ffd6cc}.sdi .sjm .s{border-color:#a9d4ff;color:#d8ecff}
.sdi .nxt{display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit;border-radius:16px;padding:14px;margin:0 0 18px;background:var(--card);border:1px solid var(--line)}
.sdi .nxt .bdg{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:#fff;background:hsl(var(--uh) 48% 40%)}
.sdi .nxt div{flex:1;min-width:0}.sdi .nxt b{display:block;font-size:16px}.sdi .nxt span{font-size:13px;color:var(--muted)}
.sdi .uh{display:flex;align-items:baseline;gap:8px;margin:18px 4px 8px}
.sdi .uh b{font-size:13px;font-weight:800;color:hsl(var(--uh) 55% 45%);letter-spacing:.04em;text-transform:uppercase}
.sdi .uh span{font-size:15px;font-weight:700}
.sdi .row{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.sdi .pc{position:relative;display:flex;flex-direction:column;gap:6px;text-decoration:none;color:#fff;border-radius:18px;padding:15px 15px 14px;min-height:128px;background:hsl(var(--uh) 48% 36%);overflow:hidden}
.sdi .pc::after{content:'';position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.08)}
.sdi .pc .cd{display:flex;gap:4px;flex-wrap:wrap}
.sdi .pc .cd i{font-style:normal;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.18)}
.sdi .pc .cd i.hv{background:#fff;color:hsl(var(--uh) 48% 30%)}
.sdi .pc b{font-size:19px;letter-spacing:-.3px;line-height:1.15}
.sdi .pc .ex{margin-top:auto;font-size:14px;line-height:1.4;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.18)}
.sdi .pc .ex .r-h{color:#ffc2b5;font-weight:800}.sdi .pc .ex .r-s{color:#b9dcff;font-weight:700}.sdi .pc .ex .r-w{color:#ffe08a;font-weight:800}
.sdi .pc .ex .r-f,.sdi .pc .ex .r-p{color:#b8f0cf;font-weight:800}.sdi .pc .ex .r-v{text-decoration:underline;text-underline-offset:3px}
.sdi .pc .ex .r-n{color:#e2c6ff;font-weight:700}.sdi .pc .ex .r-a{color:#ffc4e3;font-weight:700}.sdi .pc .ex .r-t{color:#b0f3ee;font-weight:700}.sdi .pc .ex .r-x{text-decoration:line-through;opacity:.7}
.sdi .pc.here{outline:3px solid var(--accent);outline-offset:2px}
.sdi .row:hover{background:none}
.sdi .pc{transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s,background .25s}.sdi .pc::after{transition:transform .55s cubic-bezier(.2,.8,.2,1),background .3s}.sdi .pc>*{position:relative;z-index:1}.sdi .pc .ex{transition:background .25s}
@media (hover:hover){.sdi .pc:hover{transform:translateY(-5px);background:hsl(var(--uh) 52% 41%);box-shadow:0 22px 38px -20px hsl(var(--uh) 60% 30%/.95)}.sdi .pc:hover::after{transform:scale(2.1);background:rgba(255,255,255,.1)}.sdi .pc:hover .ex{background:rgba(0,0,0,.26)}}.sdi .pc:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.sdi .pc:active{transform:scale(.98)}
@media (prefers-reduced-motion:reduce){.sdi .pc,.sdi .pc::after{transition:none}.sdi .pc:hover,.sdi .pc:hover::after{transform:none}}
.gstudio{display:flex;gap:12px;align-items:center;text-decoration:none;color:#fff;border-radius:16px;padding:14px;margin:0 0 12px;background:hsl(var(--uh) 48% 36%)}
.gstudio .ic{width:22px;height:22px}.gstudio div{flex:1}.gstudio b{display:block;font-size:16px}.gstudio span{font-size:13px;opacity:.88}
`;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => esc(s).replace(/\{(\w):([^}]+)\}/g, (_, r, t) => `<span class="r-${r}">${t}</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const gmark = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const plain = s => String(s || '').replace(/\{\w:([^}]+)\}/g, '$1').replace(/\*\*?/g, '');
  const hueOf = n => (200 + (n - 1) * 31) % 360;
  const ic = n => (window.NL && NL.ic) ? NL.ic(n) : '';
  const sfx = (...a) => window.NL && NL.sfx && NL.sfx(...a);
  const css = () => { if (document.getElementById('sdcss')) return; const s = document.createElement('style'); s.id = 'sdcss'; s.textContent = CSS; document.head.appendChild(s); };
  css();
  // the level's data (the active level's sets live on window.GRAMMAR etc.; others keep their _<n> name)
  const D = (lv, k) => (window.LEVEL && LEVEL.id === lv) ? window[k] : (window[k + '_' + lv] || (lv === '1' ? null : null));
  const lessonOf = (lv, c) => { const C = D(lv, 'CURRICULUM'); if (!C) return null; for (const u of C.units) { const l = u.lessons.find(x => x.c === c); if (l) return { ...l, unit: u }; } return null; };

  // a marked-up sentence → tiles [[role, text]]; end punctuation becomes its own '.' tile
  const toks = s => { const out = []; const re = /\{(\w):([^}]+)\}/g; let m, last = 0;
    const pl = t => { t = t.trim(); if (!t) return; const mm = t.match(/^(.*?)\s*([?.!]+)$/);
      if (mm) { if (mm[1].trim()) out.push(['o', mm[1].trim()]); out.push(['.', mm[2]]); } else out.push(['o', t]); };
    while ((m = re.exec(s))) { pl(s.slice(last, m.index)); out.push([m[1], m[2].replace(/\*\*/g, '')]); last = re.lastIndex; }
    pl(s.slice(last)); return out; };
  const ROLE = { w: 'question word', h: 'helper', s: 'subject', v: 'main verb', f: 'key word', p: 'phrase', n: 'object', a: 'describing word', t: 'time word' };
  const SW = { w: 'var(--c-w)', h: 'var(--c-h)', s: 'var(--c-s)', v: 'var(--text)', f: 'var(--green)', p: 'var(--green)', n: 'var(--c-n)', a: 'var(--c-a)', t: 'var(--c-t)' };

  /* ---------- the shelf (Studio tab) ---------- */
  window.studioIndexHTML = (lv, nextCode) => {
    css();
    const all = window.studioFor(lv), C = D(lv, 'CURRICULUM');
    const here = nextCode && window.studioOf(lv, nextCode);
    const units = {}; all.forEach(([id, p]) => (units[p.unit] = units[p.unit] || []).push([id, p]));
    const exOf = p => p.glue || (p.map && p.map[0] && p.map[0].ex) || '';
    return `<div class="sdi">
      <div class="shero" style="--uh:${hueOf(here ? here[1].unit : 1)}"><span class="kk">New · Grammar Studio</span><h2>Grammar you can see</h2>
        <p>${all.length} visual lessons for ${esc(GRADE[lv])}. Light lessons are taught together, so the big topics get their own page. Every page has a game for the board.</p>
        <div class="sjm" id="sjm"></div></div>
      ${here ? `<a class="nxt" href="#/studio/${here[0]}" style="--uh:${hueOf(here[1].unit)}"><span class="bdg">${ic('play')}</span><div><b>Next class · ${esc(here[1].t)}</b><span>${here[1].codes.join(' + ')} · ${esc(here[1].sub)}</span></div><span class="go">›</span></a>` : ''}
      ${Object.keys(units).sort((a, b) => a - b).map(n => { const u = C && C.units.find(x => x.n === +n);
        return `<div class="uh" style="--uh:${hueOf(+n)}"><b>Unit ${n}</b><span>${esc(u ? u.t : '')}</span></div>
        <div class="row">${units[n].map(([id, p]) => `<a class="pc${here && here[0] === id ? ' here' : ''}" href="#/studio/${id}" style="--uh:${hueOf(p.unit)}">
          <span class="cd">${p.codes.map(c => `<i>${c}</i>`).join('')}${p.heavy ? '<i class="hv">big topic</i>' : ''}</span><b>${esc(p.t)}</b><div class="ex">${fmt(exOf(p))}</div></a>`).join('')}</div>`; }).join('')}
      ${all.length ? '' : '<p class="sub" style="margin:14px 4px">Pages for this level are on the way.</p>'}</div>`;
  };
  // the hero's little Jump (statement ⇄ question), looping
  window.studioIndexMount = root => {
    const el = root.querySelector('#sjm'); if (!el) return () => {};
    const A = [['s', 'You'], ['h', 'are'], ['o', 'ready'], ['o', '.']], B = [['h', 'Are'], ['s', 'you'], ['o', 'ready'], ['o', '?']];
    let st = 0, t;
    const draw = anim => { const seq = st ? B : A, before = {};
      el.querySelectorAll('span').forEach(s => before[s.dataset.k] = s.getBoundingClientRect());
      el.innerHTML = seq.map(([r, x], i) => `<span class="${r}" data-k="${r === 'o' ? 'o' + i : r}">${x}</span>`).join('');
      if (!anim || still()) return;
      el.querySelectorAll('span').forEach(s => { const b = before[s.dataset.k], a = s.getBoundingClientRect(); if (!b) return;
        const dx = b.left - a.left; if (Math.abs(dx) < 1) return;
        s.animate(s.dataset.k === 'h' ? [{ transform: `translateX(${dx}px)` }, { transform: `translate(${dx / 2}px,-30px) rotate(-8deg)`, offset: .5 }, { transform: 'none' }] : [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' }); }); };
    draw(false); t = setInterval(() => { if (!document.contains(el)) return clearInterval(t); st = 1 - st; draw(true); }, 2200);
    return () => clearInterval(t);
  };
  window.studioCSS = css;
  // old entry point (Grammar tab link) still works
  window.renderStudioIndex = app => { app.innerHTML = `<div class="top"><h1>Grammar Studio<small>Visual lessons for the board</small></h1></div>${window.studioIndexHTML(window.LEVEL ? LEVEL.id : '1')}`; window.studioIndexMount(app); };

  /* ---------- auto parts from the grammar guide and plans ---------- */
  const gOf = (P, c) => (D(P.level, 'GRAMMAR') || {})[c];
  const autoTraps = P => P.traps || P.codes.flatMap(c => ((gOf(P, c) || {}).traps || []).map(([w, r, y]) => [w, r, y])).slice(0, 9);
  const autoCcq = P => P.ccq || P.codes.flatMap(c => ((gOf(P, c) || {}).ccq || []).map(q => { const m = q.match(/^(.*)\(([^()]+)\)\s*$/); return m ? [m[1].trim(), m[2].trim()] : [q, '']; })).slice(0, 6);
  const autoBook = P => {
    if (P.book) return P.book;
    const ls = P.codes.map(c => lessonOf(P.level, c)).filter(Boolean);
    const rows = [['Student’s Book', ls.map(l => `${l.c} ${l.t} p.${l.p}–${l.p + 1}`).join(' · ')], ['Grammar Hub', `${P.codes.join(' and ')}: rules and exercises`]];
    const v = [...new Set(ls.map(l => l.v).filter(Boolean))]; if (v.length) rows.push(['Vocabulary', v.join(' · ')]);
    rows.push(['Workbook', P.codes.join(' and ')]);
    if (P.skip) rows.push(['Short of time', P.skip]);
    return rows; };
  const autoHw = P => P.hw || P.codes.map(c => { const s = D(P.level, 'SEED'); const h = s && s.plans && s.plans[c] && s.plans[c].hw; return h ? `${c}: ${String(h).split('\n')[0]}` : ''; }).filter(Boolean).join(' ') || `Grammar Hub ${P.codes.join(' + ')} exercises, then write 6 true sentences with today’s grammar.`;
  const autoPlan = P => {
    if (P.plan) return P.plan;
    const ls = P.codes.map(c => lessonOf(P.level, c)), out = [], mg = P.magic || [];
    if (mg[0]) out.push({ m: mg[0].m || 5, t: mg[0].t, d: mg[0].d, p: 'speak', say: P.hook });
    const blocks = (P.blocks || []).filter(b => b.type !== 'pick');
    P.codes.forEach((c, i) => { const l = ls[i];
      if (l) out.push({ m: P.codes.length > 1 ? 8 : 12, t: `Book ${c} p.${l.p}`, d: `${l.t}: ${l.o}. Pre-teach 3–4 words, then the listening or reading with the 5 steps.`, p: 'read' });
      const b = blocks[i] || (i === P.codes.length - 1 ? blocks.slice(i) : [])[0];
      if (b) out.push({ m: P.codes.length > 1 ? 10 : 14, t: b.t, d: b.plan || b.lead || '', p: 'grammar', say: b.say }); });
    blocks.slice(P.codes.length).forEach(b => out.push({ m: 8, t: b.t, d: b.plan || b.lead || '', p: 'grammar', say: b.say }));
    if (P.blocks && P.blocks.some(b => b.type === 'pick')) out.push({ m: 6, t: 'Which one?', d: 'Put the choice game on the screen. Teams answer in turns; ask “why?” each time.', p: 'grammar' });
    if (P.build && P.build.length) out.push({ m: 7, t: 'Build it', d: 'Teams take turns on the screen. The team that builds the sentence says it out loud.', p: 'grammar' });
    if (P.life && P.life.length) out.push({ m: 8, t: 'Real-life role play', d: `Pairs choose a situation (${P.life.slice(0, 3).map(x => x.t.toLowerCase()).join(', ')}…) and act it with today’s grammar.`, p: 'speak' });
    out.push({ m: 4, t: 'Exit + homework', d: 'Exit ticket, then explain the homework and get a nod from everyone.', p: 'talk', say: P.exit });
    return out; };
  const autoBoard = P => {
    if (P.board) return P.board;
    const bl = (P.blocks || []).filter(b => b.type !== 'pick').slice(0, 2);
    const col = b => ({ k: b.t, l: (b.board || [...(b.rules || []).map(r => r.ex.split(' · ')[0]), ...(b.cases || []).map(c => c.st[c.st.length - 1])]).slice(0, 3) });
    return { cols: bl.length ? bl.map(col) : (P.map || []).map(m => ({ k: m.k, l: [m.ex] })), c: plain(P.mnemo || (bl[0] && bl[0].mnemo) || P.goal) }; };

  // shared with deck.js (the slide decks)
  window.SDX = { esc, fmt, gmark, plain, toks, hueOf, D, gOf, lessonOf, autoTraps, autoCcq, autoHw, autoPlan, ROLE, GRADE, BELOW };

  /* ---------- the page ---------- */
  window.renderStudio = (app, id) => {
    css();
    const P = window.STUDIO[id]; if (!P) { location.hash = '#/studio'; return; }
    const stu = sessionStorage.getItem('nl.sdStu') === '1';
    const here = window.LEVEL && LEVEL.id === P.level;
    const ls = P.codes.map(c => lessonOf(P.level, c));
    const u = ls[0] && ls[0].unit;
    const plan = autoPlan(P); P.mins = plan.reduce((a, b) => a + b.m, 0);
    const traps = autoTraps(P), ccq = autoCcq(P), board = autoBoard(P), book = autoBook(P);
    const forms = P.codes.map(c => [c, gOf(P, c)]).filter(([, g]) => g && g.form && g.form.rows && g.form.rows.length);
    const blocks = P.blocks || [];
    // which roles appear: the legend shows only those
    const used = new Set(); JSON.stringify(P).replace(/\{(\w):/g, (_, r) => used.add(r));
    const legend = Object.keys(ROLE).filter(r => used.has(r) && r !== 'x').map(r => `<span><i style="background:${SW[r]}"></i>${r === 'v' ? '<u>' : ''}${esc((P.legend || {})[r] || ROLE[r])}${r === 'v' ? '</u>' : ''}</span>`).join('');
    const S = [['map', 'Big idea'], ...blocks.map((b, i) => ['b' + i, b.nav || b.t, b.teacher]), ...(forms.length ? [['form', 'Form']] : []),
      ...(P.pairs && P.pairs.length ? [['pairs', P.codes.length > 1 ? 'Together' : 'Say it']] : []), ...(P.build && P.build.length ? [['build', 'Game']] : []),
      ...(P.review && P.review.length ? [['review', 'From ' + (BELOW[P.level] || 'before')]] : []), ...(P.life && P.life.length ? [['life', 'Real life']] : []),
      ...(P.magic && P.magic.length ? [['magic', 'Tricks & games', 1]] : []), ...(traps.length ? [['traps', 'Mistakes']] : []), ['check', 'Check', 1], ['plan', 'Lesson', 1], ['board', 'Board', 1], ['book', 'Book', 1]];
    let n = 0; const H = (k, t, lead, tch) => `<section id="sd-${k}"${tch ? ' data-t' : ''}><h2><span class="n">${++n}</span>${t}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}`;
    const fsb = `<button class="fsb" aria-label="Full screen">${ic('screens')}</button>`;

    const blockHTML = (b, i) => {
      if (b.type === 'machine') return `${H('b' + i, esc(b.t), b.lead ? fmt(b.lead) : '', b.teacher)}
        ${b.formula ? `<div class="formula">${b.formula.map(([r, t]) => `<span class="${r}">${esc(t)}</span>`).join('<i>+</i>')}</div>` : ''}
        <div class="jm fsable" data-b="${i}">${fsb}<div class="tabs2">${b.cases.map((c, k) => `<button data-c="${k}">${esc(c.l)}${c.tag ? `<span class="f1tag">${esc(c.tag)}</span>` : ''}</button>`).join('')}</div>
          <div class="stage" aria-live="polite"></div><div class="say"></div><div class="steps3"></div>
          <div class="ctl"><button class="mb">Back</button><button class="go mg2">Next</button></div></div>
        ${b.helpers ? `<div class="helpers">${b.helpers.map(([k, a]) => `<div><span class="k">${esc(k)}</span>${a.map(x => `<b>${esc(x)}</b>`).join('')}</div>`).join('')}</div>` : ''}
        ${b.tricks ? `<div class="tricks">${b.tricks.map(t => `<div class="trick"><b>${ic('star')} ${esc(t.t)}</b><p>${fmt(t.d)}</p></div>`).join('')}</div>` : ''}
        ${rulesHTML(b)}</section>`;
      if (b.type === 'scale') return `${H('b' + i, esc(b.t), b.lead ? fmt(b.lead) : '', b.teacher)}
        <div class="card2" data-b="${i}"><div class="meter">${b.items.map(([w, p], k) => `<button class="mrow${(b.neu || []).includes(w) ? ' new' : ''}" data-i="${k}"><b>${esc(w)}</b><span class="mb"><i style="width:${Math.max(p, 2)}%"></i></span><small>${b.unit === '' ? '' : p + (b.unit || '%')}</small></button>`).join('')}</div>
          <div class="live"></div>
          ${b.hand ? `<div class="hand"><span class="k" style="align-self:center">${esc(b.handT || 'Hand meter')}</span>${b.hand.map(([a, c]) => `<span>${esc(a)} ${esc(c)}</span>`).join('')}</div>` : ''}</div>
        ${rulesHTML(b)}</section>`;
      if (b.type === 'pick') return `${H('b' + i, esc(b.t), b.lead ? fmt(b.lead) : 'Read the sentence, choose, then ask “why?”.', b.teacher)}
        <div class="pk fsable" data-b="${i}">${fsb}<div class="bgtop"><span class="pkn"></span><span class="pks" style="color:var(--green)"></span></div>
          <div class="pkq"></div><div class="pko"></div><div class="pkw"></div>
          <div class="ctl"><button class="pkr">Again</button><button class="go pkx">Next</button></div></div></section>`;
      return `${H('b' + i, esc(b.t), b.lead ? fmt(b.lead) : '', b.teacher)}${rulesHTML(b)}</section>`;
    };
    const rulesHTML = b => `${b.rules ? `<div class="rules3">${b.rules.map(r => `<div class="rule"><span class="k">${esc(r.k)}</span><div class="ex">${fmt(r.ex)}</div>${r.no ? `<div class="no">Not: <s>${esc(r.no)}</s></div>` : ''}</div>`).join('')}</div>` : ''}
      ${b.mnemo ? `<div class="mnemo">${fmt(b.mnemo)}</div>` : ''}
      ${b.phr ? `<div class="phr">${b.phr.map(([a, c]) => `<span><b>${esc(a)}</b> ${esc(c || '')}</span>`).join('')}</div>` : ''}`;

    const mapCls = P.map.length === 1 ? ' one' : P.map.length === 3 ? ' two3' : '';
    app.innerHTML = `<div class="sd${stu ? ' stu' : ''}" style="--uh:${hueOf(P.unit)}">
      <div class="hz"><a class="crumb" href="#/studio">‹ Grammar Studio</a>
        <h1>${esc(P.t)}</h1><p>${esc(P.sub)}</p>
        <div class="chips">${P.heavy ? '<span class="draft">Big topic · its own page</span>' : P.codes.length > 1 ? `<span class="draft">${P.codes.length} lessons · one page</span>` : ''}<span>${P.grade} · Unit ${P.unit}${u ? ' ' + esc(u.t) : ''}</span>${ls[0] ? `<span>SB p.${ls[0].p}–${(ls[ls.length - 1] || ls[0]).p + 1}</span>` : ''}<span data-t>${P.mins} min</span>
          ${here ? P.codes.map(c => `<a data-t href="#/lesson/${c}">Plan ${c} ›</a>`).join('') : ''}</div>
        <div class="hrow"><a href="#/deck/${id}">${ic('screens')} Slides · ${window.deckFor ? window.deckFor(id).slides.length : ''}</a><button class="gh" id="sdStu">${ic(stu ? 'teach' : 'screens')} ${stu ? 'Back to teacher view' : 'Student view (for the screen)'}</button></div></div>
      <div class="goal"><small>Today’s goal</small>${esc(P.goal)}</div>
      ${P.brief ? `<div class="brief" data-t><span class="k">${ic('bulb')} If you read only this</span><ol>${P.brief.map(x => `<li>${fmt(x)}</li>`).join('')}</ol></div>` : ''}
      <nav class="toc">${S.map(([k, t, tch]) => `<a href="#sd-${k}" data-k="${k}"${tch ? ' data-t' : ''}>${esc(t)}</a>`).join('')}</nav>

      ${H('map', 'The big idea', P.idea ? fmt(P.idea) : '')}
        <div class="map${mapCls}">${P.map.map((m, i) => `${i ? '<div class="ar">→</div>' : ''}<div class="nd">${m.c ? `<span class="c">${esc(m.c)}${m.g ? ' · ' + esc(m.g) : ''}</span>` : ''}<b>${esc(m.k)}</b><p>${fmt(m.t)}</p><div class="ex">${fmt(m.ex)}</div></div>`).join('')}</div>
        ${P.glue ? `<div class="glue"><span class="k">${P.codes.length > 1 ? 'Put them together' : 'In one sentence'}</span>${fmt(P.glue)}</div>` : ''}
        ${legend ? `<div class="legend">${legend}</div>` : ''}
      </section>

      ${blocks.map(blockHTML).join('')}

      ${forms.length ? `${H('form', 'The form at a glance', 'The whole pattern in one table. Copy it, or point at it while they practise.')}
        ${forms.map(([c, g]) => `<div class="ft">${forms.length > 1 ? `<div class="cap">${c} · ${esc(g.t)}</div>` : ''}<table><tr>${g.form.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${g.form.rows.map(r => `<tr>${r.map(x => `<td>${gmark(x)}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}</section>` : ''}

      ${P.pairs && P.pairs.length ? `${H('pairs', P.codes.length > 1 ? 'Both together' : 'Say it', P.pairsLead || (P.codes.length > 1 ? `The real conversation: ${P.codes[0]} and ${P.codes[P.codes.length - 1]} in one exchange. Read them in pairs, then make your own.` : 'Read them in pairs, then change the words and make your own.'))}
        <div class="qa">${P.pairs.map(([q, a]) => `<div><p>${fmt(q)}</p>${a ? `<p>${fmt(a)}</p>` : ''}</div>`).join('')}</div></section>` : ''}

      ${P.build && P.build.length ? `${H('build', 'Build it', 'A game for the class: tap the pieces in the right order. Put it on the screen and let teams take turns.')}
        <div class="bg2 fsable">${fsb}<div class="bgtop"><span id="bgN"></span><span id="bgS"></span></div>
          <div class="bgans" id="bgA"></div><div class="bgpool" id="bgP"></div><div class="bgmsg" id="bgM"></div>
          <div class="ctl"><button id="bgR">Reset</button><button class="go" id="bgX">Skip</button></div></div></section>` : ''}

      ${P.review && P.review.length ? `${H('review', `Remember from ${BELOW[P.level] || 'earlier units'}`, 'Today grows from these. Ask the question on each card as a 30-second warm-up.')}
        <div class="f1">${P.review.map(f => `<div><span class="c">${esc(f.c)}</span><b>${esc(f.t)}</b><div class="ex">${fmt(f.ex)}</div>${f.q ? `<div class="q">Ask: “${esc(f.q)}”</div>` : ''}</div>`).join('')}</div></section>` : ''}

      ${P.life && P.life.length ? `${H('life', 'In real life', 'Where students will really use this, here in Uzbekistan and online.')}
        <div class="life">${P.life.map(l => `<div><b>${esc(l.t)}</b>${l.l.map(x => `<p>${fmt(x)}</p>`).join('')}</div>`).join('')}</div></section>` : ''}

      ${P.magic && P.magic.length ? `${H('magic', 'Tricks & games', 'Short, no-stress activities. Pick two or three.', 1)}
        <div class="magic">${P.magic.map(g => `<div class="mg"><b>${esc(g.t)}</b><div class="meta"><span>${g.m} min</span><span>prep: ${esc(g.prep || 'none')}</span></div><p>${fmt(g.d)}</p></div>`).join('')}</div></section>` : ''}

      ${traps.length ? `${H('traps', 'Mistakes to catch', 'Tap a card to see the fix.')}
        <div class="traps2">${traps.map(([w, r, y]) => `<button class="tp"><span class="in"><span class="fa"><span>✗ ${esc(plain(w))}</span><small>Tap to fix</small></span><span class="ba"><span>✓ ${gmark(r)}</span><small>${esc(plain(y))}</small></span></span></button>`).join('')}</div></section>` : ''}

      ${H('check', 'Check they got it', 'Ask, wait, then tap to see the answer you want to hear.', 1)}
        ${ccq.length ? `<div class="ccq">${ccq.map(([q, a]) => `<button>${esc(plain(q))}<em>${esc(a)}</em></button>`).join('')}</div>` : ''}
        <div class="exit"><span class="k">Exit ticket</span><br>${fmt(P.exit || 'Tell your partner one true sentence with today’s grammar. Your partner checks it.')}</div></section>

      ${H('plan', `Your ${P.mins}-minute lesson`, 'Follow it top to bottom. Short on time? Keep the game and the exit ticket.', 1)}
        <div class="tline">${(() => { let t = 0; return plan.map(b => { const s = t; t += b.m; return `<div class="tb ${b.p}"><span class="m"><b>${s}′</b>${b.m} min</span><div><strong>${esc(b.t)}</strong>${b.d ? `<p>${fmt(b.d)}</p>` : ''}${b.say ? `<p class="tsay">Say: “${fmt(b.say)}”</p>` : ''}</div></div>`; }).join(''); })()}</div>
        <p class="lead" style="margin-top:14px"><b>Every listening and reading, the same 5 steps:</b></p>
        <div class="five">${['Pre-teach 3–4 words.', 'Give the task BEFORE they listen or read.', 'Once for gist, once for detail.', 'Pairs check first.', 'Class check: “Why? Where did you hear it?”'].map(x => `<div>${x}</div>`).join('')}</div></section>

      ${H('board', 'On the board', 'Copy this before class. Keep the colours all lesson.', 1)}
        <div class="bd">${board.cols.map(c => `<div><span class="k">${esc(c.k)}</span>${c.l.map(x => `<div>${fmt(x)}</div>`).join('')}</div>`).join('')}${board.c ? `<div class="ctr">${fmt(board.c)}</div>` : ''}</div></section>

      ${H('book', 'In the book', 'Where everything is.', 1)}
        <div class="bk">${book.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
        <div class="hwk"><b>Homework</b><br>${esc(autoHw(P))}</div></section>
    </div>`;

    // ---------- machines: each case is a row of stages; tiles that stay keep their identity and glide ----------
    app.querySelectorAll('.jm[data-b]').forEach(box => {
      const b = blocks[+box.dataset.b]; let uid = 0;
      const chains = b.cases.map(c => { let prev = []; return c.st.map(s => { const used = new Set();
        const cur = toks(s).map(([r, t]) => { const p = prev.find(x => !used.has(x.k) && x.t.toLowerCase() === t.toLowerCase() && r !== '.') || prev.find(x => !used.has(x.k) && x.r === r && r !== 'o' && r !== '.') || (r === '.' && prev.find(x => x.r === '.'));
          const k = p ? p.k : 'k' + (++uid); used.add(k); return { r, t, k }; }); prev = cur; return cur; }); });
      let ci = 0, st = 0;
      const stage = box.querySelector('.stage'), say = box.querySelector('.say'), go = box.querySelector('.mg2'), dots = box.querySelector('.steps3');
      const draw = anim => { const c = b.cases[ci], seq = chains[ci][st], N = c.st.length;
        const before = {}; if (anim) stage.querySelectorAll('[data-k]').forEach(el => before[el.dataset.k] = el.getBoundingClientRect());
        const prevSeq = anim ? [...stage.querySelectorAll('[data-k]')].map(el => ({ k: el.dataset.k, r: el.dataset.r })) : [];
        stage.innerHTML = seq.map(t => t.r === '.' ? `<span class="pn" data-k="${t.k}" data-r=".">${esc(t.t)}</span>` : `<span class="tile ${t.r}" data-k="${t.k}" data-r="${t.r}">${esc(t.t)}</span>`).join(' ');
        say.innerHTML = c.say && c.say[st] ? fmt(c.say[st]).replace(/(“[^”]+”)/g, '<b>$1</b>') : '';
        dots.innerHTML = Array.from({ length: N }, (_, i) => `<i class="${i <= st ? 'on' : ''}"></i>`).join('');
        const lab = c.btn || b.btn || []; go.textContent = st === N - 1 ? 'Start again' : (lab[st] || 'Next');
        box.querySelectorAll('.tabs2 button').forEach((x, i) => x.classList.toggle('on', i === ci));
        const on = box.querySelector('.tabs2 button.on'); if (on) on.parentNode.scrollTo({ left: on.offsetLeft - 40, behavior: 'smooth' });
        if (!anim || still()) return;
        stage.querySelectorAll('[data-k]').forEach(el => { const bb = before[el.dataset.k], a = el.getBoundingClientRect();
          if (bb) { const dx = bb.left - a.left, dy = bb.top - a.top; if (Math.abs(dx) + Math.abs(dy) < 1) return;
            const jumpy = el.dataset.r !== 'o' && el.dataset.r !== '.' && dx > 30;
            el.animate(jumpy ? [{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - 46}px) rotate(-8deg)`, offset: .5 }, { transform: 'none' }]
              : [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: jumpy ? 620 : 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
          else el.animate([{ opacity: 0, transform: 'scale(.4) translateY(-20px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 160, easing: 'cubic-bezier(.2,.8,.2,1.3)', fill: 'backwards' }); });
        const sl = c.steal && (typeof c.steal === 'string' ? { t: c.steal, at: 1 } : c.steal);
        if (sl && st === sl.at) { const fromK = prevSeq.find(x => x.r === (sl.from || 'v')), to = stage.querySelector(`[data-r="${sl.to || 'h'}"]`);
          if (fromK && before[fromK.k] && to) { const f = before[fromK.k], h = to.getBoundingClientRect(), tk = document.createElement('span');
            tk.className = 'sd-steal'; tk.textContent = sl.t; document.body.appendChild(tk);
            const x0 = f.left + f.width - 20, y0 = f.top - 6, x1 = h.left + h.width - 24, y1 = h.top - 14;
            tk.animate([{ transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x0}px,${y0 - 18}px) scale(1.1)`, opacity: 1, offset: .2 },
              { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) scale(1.1)`, offset: .6 }, { transform: `translate(${x1}px,${y1}px) scale(.8)`, opacity: 1, offset: .92 }, { transform: `translate(${x1}px,${y1}px) scale(.5)`, opacity: 0 }],
              { duration: 1100, delay: 250, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).finished.then(() => tk.remove(), () => tk.remove()); } }
        sfx(st === 1 ? 'pop' : 'soft'); };
      box.querySelectorAll('.tabs2 button').forEach(x => x.onclick = () => { ci = +x.dataset.c; st = 0; draw(false); });
      go.onclick = () => { st = (st + 1) % b.cases[ci].st.length; draw(st !== 0); };
      box.querySelector('.mb').onclick = () => { st = Math.max(0, st - 1); draw(true); };
      draw(false);
    });

    // ---------- scales ----------
    app.querySelectorAll('.card2[data-b]').forEach(box => {
      const b = blocks[+box.dataset.b], live = box.querySelector('.live');
      const pick = i => { const [w] = b.items[i]; box.querySelectorAll('.mrow').forEach((r, k) => r.classList.toggle('on', k === i));
        live.innerHTML = (b.items[i][2] || b.frames || []).map(f => `<div>${fmt(f.replace(/\$/g, w))}</div>`).join(''); };
      box.querySelectorAll('.mrow').forEach(r => r.onclick = () => { pick(+r.dataset.i); sfx('soft'); });
      pick(Math.min(b.start ?? 3, b.items.length - 1));
    });

    // ---------- pick games: one sentence, two or three choices, a reason ----------
    app.querySelectorAll('.pk[data-b]').forEach(box => {
      const b = blocks[+box.dataset.b]; let Q = [], qi = 0, got = 0, done = false;
      const q = box.querySelector('.pkq'), o = box.querySelector('.pko'), w = box.querySelector('.pkw'), nx = box.querySelector('.pkx');
      const shuffle = () => { Q = b.items.map((_, i) => i).sort(() => Math.random() - .5); qi = 0; got = 0; };
      const draw = () => { const [s, opts, ans, why] = b.items[Q[qi]]; done = false;
        box.querySelector('.pkn').textContent = `${qi + 1} / ${Q.length}`; box.querySelector('.pks').textContent = got ? `${got} right` : '';
        q.innerHTML = fmt(s).replace('___', '<span class="gap">&nbsp;</span>'); w.textContent = ''; nx.textContent = 'Skip';
        o.innerHTML = opts.map((x, k) => `<button data-o="${k}">${esc(x)}</button>`).join('');
        o.querySelectorAll('button').forEach(x => x.onclick = () => { if (done) return; const k = +x.dataset.o;
          if (k === ans) { done = true; got++; x.classList.add('ok'); const g = q.querySelector('.gap'); if (g) { g.textContent = opts[ans]; g.classList.add('ok'); }
            w.innerHTML = why ? fmt(why) : 'Yes!'; nx.textContent = qi === Q.length - 1 ? 'Finish' : 'Next'; sfx('done');
            const r = q.getBoundingClientRect(); if (window.NL && NL.burst && !still()) NL.burst(r.left + r.width / 2, r.top + r.height / 2); box.querySelector('.pks').textContent = `${got} right`; }
          else { x.classList.add('no'); sfx('clunk'); w.textContent = 'Not this one. Look again.'; if (!still()) q.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 320 }); } }); };
      nx.onclick = () => { if (qi < Q.length - 1) { qi++; draw(); } else { q.innerHTML = `<span>${got} of ${Q.length} right. ${got >= Q.length * .8 ? 'Brilliant!' : 'Play again?'}</span>`; o.innerHTML = ''; w.textContent = ''; } };
      box.querySelector('.pkr').onclick = () => { shuffle(); draw(); };
      shuffle(); draw();
    });

    // ---------- Build it ----------
    if (P.build && P.build.length) {
      const split = tk => { let t = tk.flatMap(x => x[0] === 'o' ? x[1].split(/\s+/).filter(Boolean).map(w => ['o', w]) : [x]);
        const real = () => t.filter(x => x[0] !== '.').length;
        while (real() > 8) { let best = -1; for (let k = 0; k < t.length - 1; k++) if (t[k][0] === 'o' && t[k + 1][0] === 'o') { best = k; break; } if (best < 0) break; t.splice(best, 2, ['o', t[best][1] + ' ' + t[best + 1][1]]); }
        return t; };
      const SN = P.build.map(s => split(typeof s === 'string' ? toks(s) : s));
      const BQ = SN.map((x, i) => i).sort(() => Math.random() - .5); let bi = 0, got = 0, picked = [], done = false, pool = [];
      const bA = app.querySelector('#bgA'), bP = app.querySelector('#bgP'), bM = app.querySelector('#bgM'), bX = app.querySelector('#bgX');
      const sentence = () => SN[BQ[bi % BQ.length]];
      const end = () => { const l = sentence().slice(-1)[0]; return l[0] === '.' || l[1] === '?' || l[1] === '.' ? l[1] : ''; };
      const newRound = () => { pool = sentence().filter(t => t[0] !== '.' && t[1] !== '?' && t[1] !== '.').map((t, i) => ({ t, i }));
        for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
        const bad = () => pool.every((x, k) => x.i === k);
        for (let g = 0; g < 20 && pool.length > 1 && bad(); g++) pool.push(pool.shift());
        picked = []; done = false; bM.textContent = ''; bM.className = 'bgmsg'; bX.textContent = 'Skip'; drawB(); };
      const drawB = () => { app.querySelector('#bgN').textContent = `${(bi % BQ.length) + 1} / ${BQ.length}`; app.querySelector('#bgS').textContent = got ? `${got} right` : '';
        bA.innerHTML = picked.length ? picked.map((x, k) => `<button class="tile ${x.t[0]}" data-a="${k}">${esc(x.t[1])}</button>`).join('') + (picked.length === pool.length ? `<span class="bgend">${end()}</span>` : '') : '<span class="bgph">Tap the pieces below</span>';
        bP.innerHTML = pool.map((x, k) => picked.includes(x) ? `<span class="tile ghost">${esc(x.t[1])}</span>` : `<button class="tile ${x.t[0]}" data-p="${k}">${esc(x.t[1])}</button>`).join('');
        bP.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (done) return; picked.push(pool[+b.dataset.p]); sfx('tick', picked.length); drawB(); if (picked.length === pool.length) check(); });
        bA.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (done) return; picked.splice(+b.dataset.a, 1); sfx('untick', 1); bM.textContent = ''; bM.className = 'bgmsg'; drawB(); }); };
      const HINT = Object.assign({ h: 'Look again: where does the helper go?', w: 'Question word first!', s: 'Who does it? Find the subject.', f: 'Look again: where does that word sit?' }, P.hints || {});
      const check = () => { const want = pool.slice().sort((a, b) => a.i - b.i).map(x => x.t[1]).join(' ');
        const ok = picked.map(x => x.t[1]).join(' ') === want;
        if (ok) { done = true; got++; bM.textContent = ['Perfect!', 'Yes! That’s it.', 'Great!', 'Spot on.'][got % 4]; bM.className = 'bgmsg ok'; bX.textContent = 'Next';
          const r = bA.getBoundingClientRect(); sfx('done'); window.NL && NL.burst && !still() && NL.burst(r.left + r.width / 2, r.top + r.height / 2); drawB(); }
        else { const first = picked.findIndex((x, k) => pool.find(y => y.i === k).t[1] !== x.t[1]), w = pool.find(x => x.i === first);
          bM.textContent = (w && HINT[w.t[0]]) || 'Almost. Tap a piece to take it back.'; bM.className = 'bgmsg no'; sfx('clunk');
          if (!still()) bA.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 360 }); } };
      bX.onclick = () => { bi++; newRound(); };
      app.querySelector('#bgR').onclick = () => { picked = []; done = false; bM.textContent = ''; bM.className = 'bgmsg'; drawB(); };
      newRound();
    }

    // ---------- full screen, flips, checks, view toggle, toc ----------
    app.querySelectorAll('.fsb').forEach(b => { const box = b.parentNode;
      if (!box.requestFullscreen) { b.remove(); return; }
      b.onclick = () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen().catch(() => {}); });
    app.querySelectorAll('.tp').forEach(b => b.onclick = () => b.classList.toggle('flip'));
    app.querySelectorAll('.ccq button').forEach(b => b.onclick = () => b.classList.toggle('on'));
    app.querySelector('#sdStu').onclick = () => { sessionStorage.setItem('nl.sdStu', stu ? '0' : '1'); window.renderStudio(app, id); };
    if ('IntersectionObserver' in window) { const tl = [...app.querySelectorAll('.toc a')];
      const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.id.slice(3);
        tl.forEach(a => { const on = a.dataset.k === k; a.classList.toggle('on', on); if (on && a.offsetParent) a.parentNode.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); }); }), { rootMargin: '-45% 0px -50% 0px' });
      app.querySelectorAll('.sd section').forEach(x => io.observe(x)); }
    app.querySelectorAll('.toc a').forEach(a => a.onclick = e => { e.preventDefault(); const t = app.querySelector('#sd-' + a.dataset.k); if (t) t.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); });
  };
})();
