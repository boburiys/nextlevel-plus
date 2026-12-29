// Course levels. 1 = Hub 1 (Foundation 1), 2 = Hub 2 (Foundation 2), 3 = Hub 3 (Pre-TOEFL 1), 4 = Hub 4 (Pre-TOEFL 2).
// Each level keeps its own plans, progress, tests and words (its own localStorage key); groups carry g.level.
// Loaded after the data files: points window.CURRICULUM / SEED / GRAMMAR / WORDS at the active level's data.
(() => {
  const LV = {
    '1': { key: 'nextLevel', book: 'American Language Hub 1', short: 'Hub 1', grade: 'F1', name: 'Foundation 1' },
    '2': { key: 'nextLevel.2', book: 'American Language Hub 2', short: 'Hub 2', grade: 'F2', name: 'Foundation 2' },
    '3': { key: 'nextLevel.3', book: 'American Language Hub 3', short: 'Hub 3', grade: 'PT1', name: 'Pre-TOEFL 1' },
    '4': { key: 'nextLevel.4', book: 'American Language Hub 4', short: 'Hub 4', grade: 'PT2', name: 'Pre-TOEFL 2' },
    '5': { key: 'nextLevel.5', book: 'Groups and scores, no lessons yet', short: 'Kids 2', grade: 'K2', name: 'Kids 2' },
  };
  let cur = '1';
  try { const q = new URLSearchParams(location.search).get('level'); cur = (q && LV[q]) ? q : (localStorage.getItem('nl.level') || '1'); } catch (e) {}
  if (!LV[cur]) cur = '1';
  window.LEVEL = { id: cur, all: LV, info: LV[cur], key: LV[cur].key,
    set(id) { try { localStorage.setItem('nl.level', id); } catch (e) {} },
    of: g => String((g && g.level) || '1'),
    // use a given level's data (hw.html uses the level from the link, not the phone's setting)
    // swap in level <id>'s data (*_2, *_3, *_4). A data file that hasn't loaded gives an empty set, never another level's data.
    use(id) { if (id === '1') return; const w = window;
      const E = { CURRICULUM: { book: LV[id].book, level: LV[id].grade, units: [] }, SEED: { plans: {}, routine: [], bank: '' }, GRAMMAR: {}, GRAMMAR_RULES: {}, GRAMMAR_NOTE: '', WORDS: {}, GRAMMAR_BOOK: {} };
      Object.keys(E).forEach(k => { w[k] = w[k + '_' + id] || E[k]; }); } };
  window.LEVEL.use(cur);
  /* Two levels have a second book: it takes the Grammar tab's place (Grammar then opens from Home). F1 and PT2 keep the Grammar tab. */
  const BOOK = { '2': ['#/sci', 'Science', '<ellipse cx="12" cy="12" rx="10" ry="3.3" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.3" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>'],
    '3': ['#/g3', 'Reading', '<path d="M3.5 5h5.5a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5h-6z"/><path d="M20.5 5H15a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5h6z"/>'] }[cur];
  window.LEVEL.book = BOOK ? BOOK[0] : '';
  const tab = BOOK && document.querySelector('#tabs a[data-t="grammar"]');
  if (tab) { tab.dataset.t = 'book'; tab.setAttribute('href', tab.getAttribute('href').replace('#/grammar', BOOK[0])); tab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${BOOK[2]}</svg>${BOOK[1]}`; }
})();
