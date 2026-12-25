/* ---------- FEEDBACK: now and then, ask how Test Studio / Science are working ----------
   Rules: only on the list or brief pages (never during a class view or show), only after the feature was opened
   on 3 different days, then at most once every 14 days per feature, never twice in one day. "Not now" waits 7 days.
   A "Give feedback" link on both pages opens it any time.
   Answers stay in localStorage 'nl.fb' and travel in the sync summary, which only the teacher and the school admin can read.
   Also has the CSS for the 1.40 What's new cards. */
(function () {
  const KEY = 'nl.fb', DAY = 864e5;
  const st = () => { try { return Object.assign({ days: {}, asked: {}, answers: [] }, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return { days: {}, asked: {}, answers: [] }; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const day = () => new Date().toISOString().slice(0, 10);
  const NAME = { ts: 'Test Studio', sci: 'Science', g3: '3rd Graders' };
  const which = h => { const m = /^#\/(ts|sci|g3)(\/([^/]*))?(\/(\w+))?$/.exec(h || ''); if (!m || m[5] === 'class' || m[5] === 'show') return null; return m[1]; };

  function due(f, s) {
    const n = Object.keys(s.days[f] || {}).length, now = Date.now(), last = Math.max(...Object.values(s.asked).map(Date.parse).concat(0));
    if (n < 3) return false;
    if (s.asked[f] && now - Date.parse(s.asked[f]) < 14 * DAY) return false;
    return now - last > DAY;
  }
  function open(f, force) {
    if (!force) { const s = st(); s.asked[f] = new Date().toISOString(); save(s); }
    const signed = window.SYNC && SYNC.user;
    sheet(`<div class="fbq"><span class="fbq-k">Quick question</span><h4>How is ${NAME[f]} working for you?</h4>
      <div class="fbq-r" role="radiogroup" aria-label="Rating">${['😣', '🙁', '😐', '🙂', '😍'].map((e, k) => `<button role="radio" aria-checked="false" data-r="${k + 1}" aria-label="${k + 1} of 5">${e}</button>`).join('')}</div>
      <textarea id="fbT" rows="3" placeholder="What would make it better? (optional)"></textarea>
      <p class="muted fbq-n">${signed ? 'Your answer goes to your school admin with your name.' : 'Saved on this phone. Sign in on the Account page so your school admin can read it.'}</p></div>
      <button class="btn" id="fbGo" disabled>Send</button><button class="btn ghost" id="fbNo">Not now</button>`, (el, close) => {
      let r = 0;
      el.querySelectorAll('.fbq-r button').forEach(b => b.onclick = () => { r = +b.dataset.r; el.querySelectorAll('.fbq-r button').forEach(x => x.setAttribute('aria-checked', x === b)); $('#fbGo', el).disabled = false; NL.haptic && NL.haptic(); });
      $('#fbNo', el).onclick = () => { if (!force) { const s2 = st(); s2.asked[f] = new Date(Date.now() - 7 * DAY).toISOString(); save(s2); } close(); };   // ask again in a week
      $('#fbGo', el).onclick = () => {
        const s2 = st(); s2.answers.push({ f, r, t: $('#fbT', el).value.trim().slice(0, 500), at: new Date().toISOString(), v: NL.version }); s2.answers = s2.answers.slice(-30); save(s2); close();
        try { window.SYNC && SYNC.user && SYNC.publishCard && SYNC.publishCard(); } catch (e) {}
        try { toast('Thank you! That really helps.'); } catch (e) {}
      };
    });
  }
  function tick() {
    const f = which(location.hash); if (!f) return;
    const s = st(); (s.days[f] = s.days[f] || {})[day()] = 1; save(s);
    setTimeout(() => { if (which(location.hash) !== f || document.querySelector('.scrim')) return; const s2 = st(); if (due(f, s2)) open(f); }, 2500);
  }
  addEventListener('hashchange', tick); setTimeout(tick, 1500);
  window.NLFB = { open, state: st };

  const css = `
.fbq{text-align:center}.fbq-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.55}.fbq h4{font-size:20px;margin:4px 0 14px}
.fbq-r{display:flex;justify-content:center;gap:8px;margin-bottom:14px}.fbq-r button{width:52px;height:52px;border-radius:16px;border:1.5px solid var(--line);background:var(--card);font-size:26px;cursor:pointer;transition:transform .15s}
.fbq-r button[aria-checked=true]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,var(--card));transform:scale(1.12)}
.fbq textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;padding:10px 12px;resize:vertical}
.fbq-n{font-size:12px;margin:8px 0 4px}
.wn-ab div{grid-template-columns:28px 1fr 24px!important;padding:8px 10px;border-radius:10px;border:1.5px solid var(--line);font-weight:700}.wn-ab div b{opacity:.5}
.wn-ab div.ok{border-color:var(--green);background:color-mix(in srgb,var(--green) 12%,transparent);animation:wnOk .5s .6s both}.wn-ab i{color:var(--green)}
.wn-ab svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
@keyframes wnOk{from{border-color:var(--line);background:transparent}}
.wn-home{background:linear-gradient(160deg,color-mix(in srgb,#5c7fd6 22%,var(--card)),var(--card2))}
.wn-sci{background:linear-gradient(160deg,color-mix(in srgb,#2a9d8f 26%,var(--card)),var(--card2))}
.wn-g3{background:linear-gradient(160deg,color-mix(in srgb,#e8772e 24%,var(--card)),var(--card2))}
.wn-eq{flex-direction:row!important;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px!important;font-weight:700;font-size:14px}
.wn-eq span{padding:6px 10px;border-radius:10px;background:color-mix(in srgb,#2a9d8f 14%,transparent)}.wn-eq span.o{background:color-mix(in srgb,var(--green) 20%,transparent)}.wn-eq b{opacity:.45}
@media (prefers-reduced-motion:reduce){.wn-ab div.ok{animation:none}}`;
  const el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
})();
