/*
 * app.js — page flow (Start → five stations → My answer), close-reading
 * passages, the source drawer, and the Sources & Works Cited view.
 * The URL hash keeps the place (#p=3&story=croesus) so any screen can be reopened.
 */
(function () {
  const D = window.DELPHI;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const STORY_KEYS = Object.keys(D.STORIES);
  const LAST = D.STATIONS.length;            // page index of "My answer"
  // page: -1 = Start, 0..4 = stations, 5 = My answer
  const state = { page: -1, story: 'athens', asked: {}, choice: {}, acted: {} };
  let lastFocus = null;

  const roman = (n) => ['I', 'II', 'III', 'IV', 'V'][n - 1];
  const story = () => D.STORIES[state.story];

  /* ───────── citations ───────── */
  function src(id) { const s = D.SOURCES[id]; if (!s) console.warn('Unknown source', id); return s; }
  function badge(id) {
    const s = src(id);
    if (!s) return '';
    return '<button type="button" class="badge" data-src="' + esc(id) + '" title="Read the passage: ' + esc(s.author + ', ' + s.work.split(' (')[0]) + '">' + esc(s.cite) + '</button>';
  }
  const rich = (t) => String(t).replace(/\[\[([^\]]+)\]\]/g, (_, id) => badge(id));
  function byline(s) {
    const b = D.BIBLIOGRAPHY[s.bib];
    return (s.speaker ? esc(s.speaker) + ' · ' : '') + esc(s.author) + ', <i>' + esc(s.work.split(' (')[0]) + '</i>' + (b && b.tr ? ' · trans. ' + esc(b.tr) : '');
  }

  /* A passage with numbered close-reading highlights */
  function closeRead(id, notes, heading) {
    const s = src(id);
    if (!s) return '';
    let html = esc(s.quote);
    // number the highlights in the order they appear in the passage
    notes = (notes || []).slice().sort((a, b) => s.quote.indexOf(a.phrase) - s.quote.indexOf(b.phrase));
    notes.forEach((n, i) => {
      const p = esc(n.phrase);
      html = html.replace(p, '<mark class="cr"><sup>' + (i + 1) + '</sup>' + p + '</mark>');
    });
    const out = [];
    if (heading) out.push('<h3 class="read-head">' + heading + '</h3>');
    out.push('<figure class="passage"><blockquote class="quote">' + html + '</blockquote><figcaption>' + byline(s) + ' ' + badge(id) + '</figcaption></figure>');
    if (notes && notes.length) {
      out.push('<ol class="notes">' + notes.map((n) => '<li>' + rich(n.note) + '</li>').join('') + '</ol>');
    }
    return out.join('');
  }
  function plainPassage(id) {
    const s = src(id);
    return s ? '<figure class="passage"><blockquote class="quote">' + esc(s.quote) + '</blockquote><figcaption>' + byline(s) + ' ' + badge(id) + '</figcaption></figure>' : '';
  }

  /* ───────── URL state ───────── */
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const p = h.get('p');
    if (p === 'start') state.page = -1;
    else if (p === 'answer') state.page = LAST;
    else if (/^[1-5]$/.test(p || '')) state.page = parseInt(p, 10) - 1;
    if (STORY_KEYS.includes(h.get('story'))) state.story = h.get('story');
  }
  function writeHash() {
    const p = state.page < 0 ? 'start' : state.page === LAST ? 'answer' : String(state.page + 1);
    history.replaceState(null, '', '#p=' + p + '&story=' + state.story);
  }

  /* ───────── left pane: stepper, nav, story line ───────── */
  function renderStepper() {
    const items = [{ label: 'Start', page: -1 }]
      .concat(D.STATIONS.map((st, i) => ({ label: roman(st.num), title: st.name, page: i })))
      .concat([{ label: 'My answer', page: LAST }]);
    $('#stepper').innerHTML = items.map((it) =>
      '<li><button type="button" data-page="' + it.page + '"' + (state.page === it.page ? ' aria-current="step"' : '') +
      ' title="' + esc(it.title || it.label) + '">' + esc(it.label) + '</button></li>').join('');
    $$('#stepper [data-page]').forEach((b) => b.addEventListener('click', () => go(parseInt(b.dataset.page, 10))));

    const st = D.STATIONS[state.page];
    $('#prev').disabled = state.page < 0;
    $('#next').textContent = state.page < 0 ? 'Begin →' : state.page === LAST - 1 ? 'My answer →' : state.page === LAST ? 'Back to start' : 'Next →';
    const act = $('#act');
    if (st && st.action) { act.hidden = false; act.textContent = '▶ ' + st.action; }
    else act.hidden = true;
    $('#story-line').innerHTML = 'Following: <strong>' + esc(story().label) + '</strong> (' + esc(story().date) + ') · <button type="button" class="linklike" data-page-btn="-1">change</button>';
    $('[data-page-btn]').addEventListener('click', () => go(-1));
  }

  /* ───────── reading pane ───────── */
  function render(scrollTop) {
    const pane = $('#reading');
    if (state.page < 0) pane.innerHTML = startPage();
    else if (state.page === LAST) pane.innerHTML = answerPage();
    else pane.innerHTML = stationPage(D.STATIONS[state.page]);
    const pix = $('#station-pixel');
    if (pix) D.PixelFont.renderHeading(pix, pix.dataset.text, '#B85D3B', 3, '#E2D5BA');
    if (scrollTop) pane.scrollTop = 0;
    $$('[data-story]', pane).forEach((b) => b.addEventListener('click', () => chooseStory(b.dataset.story)));
    $$('[data-go]', pane).forEach((b) => b.addEventListener('click', () => go(parseInt(b.dataset.go, 10))));
    $$('[data-ask]', pane).forEach((b) => b.addEventListener('click', ask));
    $$('[data-choice]', pane).forEach((b) => b.addEventListener('click', () => choose(parseInt(b.dataset.choice, 10))));
    $$('[data-open]', pane).forEach((b) => b.addEventListener('click', () => openWorks(b)));
    renderStepper();
  }

  function startPage() {
    const P = D.PROJECT;
    return '<p class="kicker">A close reading of the Delphic oracle</p>' +
      '<h2 class="big-q">' + esc(P.question) + '</h2>' +
      '<div class="claim"><h3>My argument</h3><p>' + esc(P.claim) + '</p></div>' +
      '<p>' + esc(P.intro) + '</p>' +
      '<div class="stories" role="group" aria-label="Choose a story">' + STORY_KEYS.map((k) => {
        const s = D.STORIES[k];
        return '<button type="button" class="story-card" data-story="' + k + '" aria-pressed="' + (state.story === k) + '">' +
          '<strong>' + esc(s.label) + '</strong><span class="date">' + esc(s.date) + ' · Herodotus</span><span>' + esc(s.blurb) + '</span></button>';
      }).join('') + '</div>' +
      '<p><button type="button" class="primary" data-go="0">Begin at the spring →</button></p>' +
      '<p class="muted">' + esc(P.how) + '</p>';
  }

  function stationPage(st) {
    const s = story();
    const out = [];
    out.push('<div class="station-head"><canvas class="pixel-heading" id="station-pixel" data-text="' + esc(st.pixel) + '"></canvas><span class="phase">' + esc(st.phase) + '</span></div>');
    out.push('<h2 class="station-name">' + esc(st.name) + '</h2>');
    out.push('<p class="frame">' + rich(st.frame) + '</p>');

    if (st.passage === 'story') {
      out.push('<div class="ask"><p><strong>The question.</strong> ' + rich(s.question) + '</p>');
      if (!state.asked[state.story]) {
        out.push('<p><button type="button" class="primary" data-ask="1">Put the question to the Pythia</button></p></div>');
      } else {
        out.push('</div>');
        const r = s.response;
        if (r.first) {
          out.push('<h3 class="read-head">The first answer</h3>' + plainPassage(r.first));
          out.push('<p>' + rich(r.firstNote) + '</p>');
        }
        out.push(closeRead(r.passage, r.notes, 'Read closely: the answer'));
      }
    } else if (st.passage === 'interpret') {
      const I = s.interpret, c = state.choice[state.story];
      out.push('<div class="ask"><p><strong>' + esc(I.prompt) + '</strong></p><div class="options">' +
        I.options.map((o, i) => '<button type="button" class="option" data-choice="' + i + '" aria-pressed="' + (c === i) + '">' + esc(o.label) + '</button>').join('') + '</div>');
      if (c !== undefined) out.push('<p class="result">' + esc(I.options[c].result) + '</p>');
      out.push('</div>');
      if (c !== undefined) out.push(closeRead(I.passage, I.notes, 'Read closely: what happened'));
    } else {
      if (st.storyKey && s[st.storyKey]) out.push('<p class="story-note"><strong>In your story:</strong> ' + rich(s[st.storyKey]) + '</p>');
      out.push(closeRead(st.passage, st.notes, 'Read closely'));
    }

    if (st.steps) out.push('<h3>Before you could ask</h3><ol class="steps">' + st.steps.map((x) => '<li>' + rich(x) + '</li>').join('') + '</ol>');

    const showTakeaway = st.passage === 'story' ? state.asked[state.story] : st.passage === 'interpret' ? state.choice[state.story] !== undefined : true;
    if (showTakeaway) out.push('<div class="takeaway"><h3>What this shows</h3><p>' + rich(st.takeaway) + '</p></div>');

    if (st.more && st.more.length) out.push('<details class="more"><summary>More sources for this station</summary><p>' + st.more.map(badge).join(' ') + '</p></details>');

    const prev = state.page - 1, next = state.page + 1;
    out.push('<nav class="pager"><button type="button" data-go="' + prev + '">← ' + (prev < 0 ? 'Start' : esc(D.STATIONS[prev].name)) + '</button>' +
      '<button type="button" class="primary" data-go="' + next + '">' + (next === LAST ? 'My answer' : esc(D.STATIONS[next].name)) + ' →</button></nav>');
    return out.join('');
  }

  function answerPage() {
    const A = D.ANSWER, P = D.PROJECT, R = D.REFLECTION;
    const out = ['<p class="kicker">Conclusion</p><h2 class="station-name">' + esc(A.title) + '</h2>'];
    out.push('<p class="frame"><em>' + esc(P.question) + '</em></p>');
    A.paragraphs.forEach((p) => out.push('<p>' + rich(p) + '</p>'));
    out.push('<ol class="stages">' + A.stages.map(([h, t, id], i) =>
      '<li><button type="button" class="stage-link" data-go="' + i + '">' + roman(i + 1) + '. ' + esc(h) + '</button> ' + esc(t) + ' ' + badge(id) + '</li>').join('') + '</ol>');
    out.push('<div class="takeaway"><p>' + rich(A.conclusion) + '</p></div>');
    out.push('<h3>How I got there</h3><p>' + A.how + '</p>');
    out.push('<h3>What scholars say</h3><p>' + esc(A.scholars) + '</p>');
    out.push('<h3>Limits</h3><p>' + esc(A.limits) + '</p>');
    if (R.text && R.text.length) out.push('<h3>' + esc(R.title) + '</h3>' + R.text.map((p) => '<p>' + esc(p) + '</p>').join(''));
    out.push('<p><button type="button" class="primary" data-open="works">Sources &amp; Works Cited</button></p>');
    return out.join('');
  }

  /* ───────── actions ───────── */
  function go(page) {
    if (page < -1) return;
    if (page > LAST) page = -1;
    state.page = page;
    D.Scene.goToStation(page < 0 ? 0 : page === LAST ? 4 : page, page < 0);
    render(true);
    writeHash();
  }
  function chooseStory(k) {
    state.story = k;
    D.Scene.setPetitioner(D.STORIES[k].sprite);
    render(false);
    writeHash();
  }
  function ask() {
    state.asked[state.story] = true;
    D.Scene.trigger('adyton');
    render(false);
  }
  function choose(i) {
    state.choice[state.story] = i;
    D.Scene.trigger('agora');
    render(false);
  }
  function act() {
    const st = D.STATIONS[state.page];
    if (!st) return;
    if (st.id === 'adyton') { if (!state.asked[state.story]) ask(); else D.Scene.trigger('adyton'); return; }
    D.Scene.trigger(st.id);
  }

  /* ───────── source drawer ───────── */
  function openSource(id) {
    const s = src(id);
    if (!s) return;
    const bib = D.BIBLIOGRAPHY[s.bib];
    $('#drawer-title').textContent = s.cite;
    $('#drawer-body').innerHTML =
      '<dl class="meta"><dt>Author</dt><dd>' + esc(s.author) + ' (' + esc(s.date) + ')</dd>' +
      '<dt>Work</dt><dd><i>' + esc(s.work) + '</i></dd>' +
      (s.speaker ? '<dt>Speaker</dt><dd>' + esc(s.speaker) + '</dd>' : '') + '</dl>' +
      '<blockquote class="quote">' + esc(s.quote) + '</blockquote>' +
      '<p>' + esc(s.context) + '</p>' +
      '<p class="bib"><strong>Translation:</strong> ' + (bib ? bib.html : '') + '</p>' +
      (s.url ? '<p><a class="ext-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">Read it in context online ↗</a></p>' : '');
    const dr = $('#drawer');
    if (!dr.classList.contains('open')) lastFocus = document.activeElement;
    dr.classList.add('open');
    dr.setAttribute('aria-hidden', 'false');
    $('.close', dr).focus();
  }
  function closeDrawer() {
    const dr = $('#drawer');
    if (!dr.classList.contains('open')) return false;
    dr.classList.remove('open');
    dr.setAttribute('aria-hidden', 'true');
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
    return true;
  }

  /* ───────── Sources & Works Cited ───────── */
  function openWorks(opener) {
    closeDrawer();
    const groups = { ancient: [], modern: [], digital: [] };
    Object.values(D.BIBLIOGRAPHY).forEach((b) => groups[b.group].push(b));
    const key = (b) => b.html.replace(/<[^>]+>/g, '').toLowerCase();
    Object.values(groups).forEach((g) => g.sort((a, b) => key(a).localeCompare(key(b))));
    const byAuthor = {};
    Object.keys(D.SOURCES).forEach((id) => { const s = D.SOURCES[id]; (byAuthor[s.author] = byAuthor[s.author] || []).push(id); });
    $('#works-body').innerHTML =
      '<p class="muted">Every quotation on this site is copied word for word from the translations below and was checked against the source texts. Click any passage to read it.</p>' +
      '<h3>Ancient sources</h3><ul class="works-list">' + groups.ancient.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Modern scholarship</h3><ul class="works-list">' + groups.modern.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Digital resources</h3><ul class="works-list">' + groups.digital.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Every passage quoted</h3><ul class="passage-index">' + Object.keys(byAuthor).sort().map((a) => '<li><strong>' + esc(a) + ':</strong> ' + byAuthor[a].map(badge).join(' ') + '</li>').join('') + '</ul>';
    const m = $('#modal-works');
    lastFocus = opener && opener.nodeType ? opener : document.activeElement;
    m.hidden = false;
    $('.close', m).focus();
  }
  function closeModal() {
    const m = $('#modal-works');
    if (m.hidden) return false;
    m.hidden = true;
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
    return true;
  }

  /* ───────── canvas sizing ───────── */
  function fitCanvas() {
    const wrap = $('#canvas-wrap'), cv = $('#scene');
    const stacked = window.innerWidth <= 1100;
    const aw = wrap.clientWidth - 8, ah = stacked ? Infinity : wrap.clientHeight - 8;
    let s = Math.min(aw / D.Scene.W, ah / D.Scene.H);
    if (s >= 2) s = Math.floor(s * 2) / 2;
    s = Math.max(1, s);
    cv.style.width = Math.floor(D.Scene.W * s) + 'px';
    cv.style.height = Math.floor(D.Scene.H * s) + 'px';
  }

  /* ───────── boot ───────── */
  function boot() {
    readHash();
    D.PixelFont.renderHeading($('#brand-title'), 'THE ORACLE AT DELPHI', '#D4A84B', 2, '#5A3A20');
    const tip = $('#tooltip');
    D.Scene.init($('#scene'), {
      onStation: (i) => go(i),
      onSource: (id) => openSource(id),
      onHover: (h, x, y) => {
        if (!h) { tip.hidden = true; return; }
        tip.textContent = h.label;
        tip.hidden = false;
        const r = tip.getBoundingClientRect();
        tip.style.left = Math.min(window.innerWidth - r.width - 8, x + 14) + 'px';
        tip.style.top = Math.max(8, y - r.height - 14) + 'px';
      }
    });
    D.Scene.setEra('archaic');
    D.Scene.setPetitioner(story().sprite);
    D.Scene.setLabels(true);
    D.Scene.goToStation(state.page < 0 ? 0 : state.page === LAST ? 4 : state.page, true);
    render(true);
    fitCanvas();
    window.addEventListener('resize', fitCanvas);
    if (window.ResizeObserver) new ResizeObserver(fitCanvas).observe($('#canvas-wrap'));

    $('#prev').addEventListener('click', () => go(state.page - 1));
    $('#next').addEventListener('click', () => go(state.page + 1));
    $('#act').addEventListener('click', act);
    $('#nav-start').addEventListener('click', () => go(-1));
    $('#nav-answer').addEventListener('click', () => go(LAST));
    $('#nav-works').addEventListener('click', (e) => openWorks(e.currentTarget));
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-src]');
      if (b) { e.preventDefault(); openSource(b.dataset.src); return; }
      const c = e.target.closest('[data-close]');
      if (c) { if (c.dataset.close === 'drawer') closeDrawer(); else closeModal(); return; }
      if (e.target.id === 'modal-works') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { if (!closeDrawer()) closeModal(); return; }
      if (!$('#modal-works').hidden || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowRight') { go(state.page + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(state.page - 1); e.preventDefault(); }
    });
    window.addEventListener('hashchange', () => { readHash(); D.Scene.setPetitioner(story().sprite); D.Scene.goToStation(state.page < 0 ? 0 : state.page === LAST ? 4 : state.page, true); render(true); });
    writeHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
