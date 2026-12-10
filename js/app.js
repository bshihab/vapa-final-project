/*
 * app.js — page flow (Start → five stops → My answer), the "who you are" card,
 * the map caption and route, the close-reading passages, the source drawer,
 * and the Sources & Works Cited view.
 *
 * Every stop follows the same rhythm: arrive (map + caption), do one thing
 * (a button in the reading pane that also plays on the map), then read one
 * ancient passage closely and see what it shows.
 *
 * The URL hash keeps the place (#p=3&story=croesus) so any screen can be reopened.
 */
(function () {
  const D = window.DELPHI;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const STORY_KEYS = Object.keys(D.STORIES);
  const LAST = D.STATIONS.length;            // page index of "My answer"
  // page: -1 = Start, 0..4 = stops, 5 = My answer
  const state = { page: -1, story: null, done: {}, asked: {}, choice: {} };
  let lastFocus = null;

  const sceneStop = () => state.page < 0 ? -1 : state.page === LAST ? -2 : state.page;
  const roman = (n) => ['I', 'II', 'III', 'IV', 'V'][n - 1];
  const story = () => D.STORIES[state.story] || null;

  /* ───────── citations and glossary ───────── */
  function src(id) { const s = D.SOURCES[id]; if (!s) console.warn('Unknown source', id); return s; }
  function badge(id) {
    const s = src(id);
    if (!s) return '';
    return '<button type="button" class="badge" data-src="' + esc(id) + '" title="Read the passage: ' + esc(s.author + ', ' + s.work.split(' (')[0]) + '">' + esc(s.cite) + '</button>';
  }
  function term(word) {
    const tip = D.GLOSSARY[word];
    return tip ? '<dfn class="term" tabindex="0" data-tip="' + esc(tip) + '">' + esc(word) + '</dfn>' : esc(word);
  }
  const rich = (t) => String(t)
    .replace(/\[\[([^\]]+)\]\]/g, (_, id) => badge(id))
    .replace(/\{\{([^}]+)\}\}/g, (_, w) => term(w));
  function byline(s) {
    const b = D.BIBLIOGRAPHY[s.bib];
    return (s.speaker ? esc(s.speaker) + ' · ' : '') + esc(s.author) + ', <i>' + esc(s.work.split(' (')[0]) + '</i>' + (b && b.tr ? ' · trans. ' + esc(b.tr) : '');
  }

  /* A passage with numbered close-reading highlights, linked to the notes below it */
  function closeRead(id, notes, heading) {
    const s = src(id);
    if (!s) return '';
    let html = esc(s.quote);
    notes = (notes || []).slice().sort((a, b) => s.quote.indexOf(a.phrase) - s.quote.indexOf(b.phrase));
    notes.forEach((n, i) => {
      const p = esc(n.phrase);
      html = html.replace(p, '<mark class="cr" data-n="' + (i + 1) + '"><sup>' + (i + 1) + '</sup>' + p + '</mark>');
    });
    const out = ['<div class="cr-block">'];
    if (heading) out.push('<h3 class="read-head">' + heading + '</h3>');
    if (notes.length) out.push('<p class="read-hint">The highlighted words are explained in the numbered notes below.</p>');
    out.push('<figure class="passage"><blockquote class="quote">' + html + '</blockquote><figcaption>' + byline(s) + ' ' + badge(id) + '</figcaption></figure>');
    if (notes.length) out.push('<ol class="notes">' + notes.map((n, i) => '<li data-n="' + (i + 1) + '">' + rich(n.note) + '</li>').join('') + '</ol>');
    out.push('</div>');
    return out.join('');
  }
  function plainPassage(id) {
    const s = src(id);
    return s ? '<figure class="passage"><blockquote class="quote">' + esc(s.quote) + '</blockquote><figcaption>' + byline(s) + ' ' + badge(id) + '</figcaption></figure>' : '';
  }

  /* ───────── progress ───────── */
  function stopDone(i) {
    const st = D.STATIONS[i];
    if (!st) return false;
    if (st.passage === 'story') return !!state.asked[state.story];
    if (st.passage === 'interpret') return state.choice[state.story] !== undefined;
    return !!state.done[st.id];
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
    history.replaceState(null, '', '#p=' + p + (state.story ? '&story=' + state.story : ''));
  }

  /* ───────── left pane: who you are, caption, route ───────── */
  function renderWho() {
    const s = story();
    const onStart = state.page < 0;
    if (!s) {
      $('#who').innerHTML = '<div class="who-text"><span class="who-role">Who will you be?</span>' +
        '<span class="who-ask">Choose one of three real consultations in the reading pane on the right.</span></div>' +
        '<span class="who-pick">Choose on the right →</span>';
      return;
    }
    $('#who').innerHTML =
      '<canvas class="portrait" id="who-portrait" aria-hidden="true"></canvas>' +
      '<div class="who-text"><span class="who-role">' + esc(s.role) + ' · ' + esc(s.date) + '</span>' +
      '<span class="who-ask"><span class="who-label">Your question:</span> ' + esc(s.ask) + '</span></div>' +
      (onStart ? '<span class="who-pick">Ready: press Begin ↘</span>'
               : '<button type="button" class="who-change" id="who-change">Change story</button>');
    D.Scene.drawPortrait($('#who-portrait'), s.sprite, 2);
    const ch = $('#who-change');
    if (ch) ch.addEventListener('click', () => go(-1));
  }

  function renderCaption() {
    const P = D.PROJECT, s = story();
    let main, hint = '';
    if (state.page < 0) {
      main = '<strong>The Sanctuary of Apollo at Delphi</strong>, on the slopes of Mount Parnassus. The numerals I–V mark the stops of your visit; the dotted line is your route.';
      hint = esc(P.mapNote) + (s && s.mapNote ? ' ' + esc(s.mapNote) : '');
    } else if (state.page === LAST) {
      main = '<strong>Your whole route</strong>, from the spring to the inner shrine, and home to ' + esc(s.home.name) + '.';
      hint = 'Click a stop on the map or in the route below to go back to it.';
    } else {
      const st = D.STATIONS[state.page];
      main = '<strong>Stop ' + roman(st.num) + ':</strong> ' + esc(st.passage === 'interpret' ? s.home.where : st.where);
      hint = '<span class="spark" aria-hidden="true">✦</span> Sparkling objects on the picture can be clicked to read about them.';
    }
    $('#caption').innerHTML = '<p class="cap-main">' + main + '</p>' + (hint ? '<p class="cap-hint">' + hint + '</p>' : '');
  }

  function renderJourney() {
    const items = [{ page: -1, num: '', label: 'Start' }]
      .concat(D.STATIONS.map((st, i) => ({ page: i, num: roman(st.num), label: i === 4 && story() ? story().home.name : st.short })))
      .concat([{ page: LAST, num: '', label: 'My answer' }]);
    $('#journey').innerHTML = items.map((it) => {
      const cur = state.page === it.page;
      const done = it.page >= 0 && it.page < LAST && stopDone(it.page);
      const cls = ['j-item', it.num ? 'j-stop' : 'j-end', cur ? 'is-current' : '', done ? 'is-done' : ''].join(' ');
      const title = it.num ? 'Stop ' + it.num + ': ' + (D.STATIONS[it.page].name) + (done ? ' (done)' : '') : it.label;
      return '<li class="' + cls + '"><button type="button" data-page="' + it.page + '"' + (cur ? ' aria-current="step"' : '') + ' title="' + esc(title) + '">' +
        (it.num ? '<span class="j-dot">' + (done && !cur ? '✓' : it.num) + '</span>' : '') +
        '<span class="j-label">' + esc(it.label) + '</span></button></li>';
    }).join('');
    $$('#journey [data-page]').forEach((b) => b.addEventListener('click', () => go(parseInt(b.dataset.page, 10))));
  }

  function renderPager() {
    const p = state.page;
    const name = (i) => i < 0 ? 'Start' : i === LAST ? 'My answer' : D.STATIONS[i].name;
    let back = '', next = '';
    if (p >= 0) back = '<button type="button" class="pg-back" data-go="' + (p - 1) + '">← ' + esc(name(p - 1)) + '</button>';
    if (p < 0) next = story()
      ? '<button type="button" class="primary pg-next" data-go="0">Begin as ' + esc(story().role.replace(/^You are /, '')) + ' →</button>'
      : '<button type="button" class="primary pg-next" disabled title="Choose who you are first">Choose who you are first</button>';
    else if (p < LAST) next = '<button type="button" class="primary pg-next" data-go="' + (p + 1) + '">Next: ' + esc(name(p + 1)) + ' →</button>';
    else next = '<button type="button" class="primary pg-next" data-open="works">Sources &amp; Works Cited</button>';
    const where = p >= 0 && p < LAST ? '<span class="pg-where">Stop ' + (p + 1) + ' of 5</span>' : '<span class="pg-where"></span>';
    $('#pager').innerHTML = '<div>' + back + '</div>' + where + '<div>' + next + '</div>';
  }

  /* ───────── reading pane ───────── */
  function render(scrollTop) {
    const body = $('#reading-body');
    if (state.page < 0) body.innerHTML = startPage();
    else if (state.page === LAST) body.innerHTML = answerPage();
    else body.innerHTML = stationPage(D.STATIONS[state.page]);
    if (scrollTop) body.scrollTop = 0;
    $$('.story-portrait', body).forEach((c) => D.Scene.drawPortrait(c, c.dataset.sprite, 2));
    renderWho();
    renderCaption();
    renderJourney();
    renderPager();
    bindPane();
    syncScene();
  }

  function bindPane() {
    const root = $('.reading');
    $$('[data-story]', root).forEach((b) => b.addEventListener('click', () => chooseStory(b.dataset.story)));
    $$('[data-go]', root).forEach((b) => b.addEventListener('click', () => go(parseInt(b.dataset.go, 10))));
    $$('[data-act]', root).forEach((b) => b.addEventListener('click', () => act(b.dataset.act)));
    $$('[data-choice]', root).forEach((b) => b.addEventListener('click', () => choose(parseInt(b.dataset.choice, 10))));
    $$('[data-open]', root).forEach((b) => b.addEventListener('click', () => openWorks(b)));
    // close reading: hovering a note lights up its words in the passage, and the reverse
    $$('.cr-block', root).forEach((blk) => {
      const pair = (n, on) => $$('[data-n="' + n + '"]', blk).forEach((el) => el.classList.toggle('hot', on));
      $$('[data-n]', blk).forEach((el) => {
        el.addEventListener('mouseenter', () => pair(el.dataset.n, true));
        el.addEventListener('mouseleave', () => pair(el.dataset.n, false));
      });
    });
  }

  function syncScene() {
    if (!story()) { D.Scene.setState({ story: null, home: null, done: {}, asked: false, choice: undefined, overview: true }); return; }
    D.Scene.setState({
      story: state.story,
      home: story().home,
      done: Object.assign({}, state.done),
      asked: !!state.asked[state.story],
      choice: state.choice[state.story],
      overview: state.page < 0 || state.page === LAST
    });
  }

  function startPage() {
    const P = D.PROJECT;
    return '<p class="kicker">CC 303 final project · A close reading</p>' +
      '<h2 class="big-q">' + esc(P.question) + '</h2>' +
      '<div class="claim"><h3>My argument</h3><p>' + esc(P.claim) + '</p></div>' +
      '<h3 class="how-head" id="choose-head">Choose who you are</h3>' +
      '<div class="stories" role="group" aria-labelledby="choose-head">' + STORY_KEYS.map((k) => {
        const s = D.STORIES[k];
        return '<button type="button" class="story-card" data-story="' + k + '" aria-pressed="' + (state.story === k) + '" title="' + esc(s.blurb) + '">' +
          '<canvas class="story-portrait" data-sprite="' + s.sprite + '" aria-hidden="true"></canvas>' +
          '<strong>' + esc(s.label) + '</strong>' +
          '<span class="date">' + esc(s.who) + ' · ' + esc(s.date.replace(/ \(.*\)$/, '')) + '</span>' +
          '<span class="blurb">' + esc(s.blurb) + '</span>' +
          (state.story === k ? '<span class="sc-check">✓ Chosen</span>' : '') + '</button>';
      }).join('') + '</div>' +
      '<h3 class="how-head">How this works</h3>' +
      '<ol class="how">' + P.steps.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ol>' +
      '<p class="muted">Click any citation, like ' + badge('hdt-1.47') + ', to read the full passage, and any <dfn class="term" tabindex="0" data-tip="Greek terms are explained like this.">dotted word</dfn> for a definition. The ← → keys also move between stops.</p>';
  }

  function stationPage(st) {
    const s = story();
    const out = [];
    const done = stopDone(state.page);
    out.push('<p class="kicker">Stop ' + roman(st.num) + ' of V · ' + esc(st.phase) + '</p>');
    out.push('<h2 class="station-name">' + esc(st.passage === 'interpret' ? st.name + ': back in ' + s.home.name : st.name) + '</h2>');
    out.push('<p class="frame">' + rich(st.passage === 'interpret' && s.interpret.frame ? s.interpret.frame : st.frame) + '</p>');

    if (st.passage === 'story') {
      out.push('<div class="ask"><h3 class="mini-head">Your question</h3><p>' + rich(s.question) + '</p>');
      if (!done) out.push(actButton('ask', st.action));
      out.push('</div>');
      if (done) {
        const r = s.response;
        if (r.first) {
          out.push('<h3 class="read-head">The first answer</h3>' + plainPassage(r.first));
          out.push('<p>' + rich(r.firstNote) + '</p>');
        }
        out.push(closeRead(r.passage, r.notes, 'Read closely: the answer'));
      }
    } else if (st.passage === 'interpret') {
      const I = s.interpret, c = state.choice[state.story];
      out.push('<div class="ask"><h3 class="mini-head">Your decision</h3><p class="prompt">' + esc(I.prompt) + '</p><div class="options">' +
        I.options.map((o, i) => '<button type="button" class="option" data-choice="' + i + '" aria-pressed="' + (c === i) + '"><span class="opt-key">' + 'AB'[i] + '</span>' + esc(o.label) + '</button>').join('') + '</div>');
      if (c === undefined) out.push('<p class="act-hint">Pick one. Then see what Herodotus says happened.</p>');
      else out.push('<p class="result">' + esc(I.options[c].result) + '</p>');
      out.push('</div>');
      if (c !== undefined) out.push(closeRead(I.passage, I.notes, 'Read closely: what happened'));
    } else {
      if (st.storyKey && s[st.storyKey]) out.push('<p class="story-note"><strong>In your story:</strong> ' + rich(s[st.storyKey]) + '</p>');
      if (!done) out.push(actButton(st.id, st.action));
      else {
        out.push('<p class="did"><span aria-hidden="true">✓</span> ' + rich(st.did) + '</p>');
        if (st.lead) out.push('<p>' + rich(st.lead) + '</p>');
        out.push(closeRead(st.passage, st.notes, 'Read closely'));
      }
    }

    if (done && st.steps) {
      out.push('<h3 class="read-head">Before you could ask</h3><ol class="steps">' + st.steps.map((x) => '<li>' + rich(x) + '</li>').join('') + '</ol>');
      if (st.test) {
        out.push(state.done.test
          ? '<p class="did did-test"><span aria-hidden="true">✓</span> ' + esc(st.test.did) + '</p>'
          : '<p>' + '<button type="button" class="act-btn act-small" data-act="test">▶ ' + esc(st.test.action) + '</button></p>');
      }
    }

    if (done) {
      out.push('<div class="takeaway"><h3>What this shows</h3><p>' + rich(st.takeaway) + '</p></div>');
      if (st.more && st.more.length) out.push('<details class="more"><summary>More sources for this stop</summary><p>' + st.more.map(badge).join(' ') + '</p></details>');
    }
    return out.join('');
  }

  function actButton(kind, label) {
    return '<div class="act-box"><button type="button" class="act-btn" data-act="' + kind + '">▶ ' + esc(label) + '</button>' +
      '<p class="act-hint">Watch the picture on the left. The reading for this stop opens below.</p></div>';
  }

  function answerPage() {
    const A = D.ANSWER, P = D.PROJECT, R = D.REFLECTION;
    const out = ['<p class="kicker">Conclusion</p><h2 class="station-name">' + esc(A.title) + '</h2>'];
    out.push('<p class="frame"><em>' + esc(P.question) + '</em></p>');
    A.paragraphs.forEach((p) => out.push('<p>' + rich(p) + '</p>'));
    out.push('<ol class="stages">' + A.stages.map(([h, t, id], i) =>
      '<li><button type="button" class="stage-link" data-go="' + i + '"><span class="j-dot">' + roman(i + 1) + '</span>' + esc(h) + '</button> ' + esc(t) + ' ' + [].concat(id).map(badge).join(' ') + '</li>').join('') + '</ol>');
    out.push('<div class="takeaway"><h3>In short</h3><p>' + rich(A.conclusion) + '</p></div>');
    out.push('<h3>How I got there</h3><p>' + A.how + '</p>');
    out.push('<h3>What scholars say</h3><p>' + esc(A.scholars) + '</p>');
    out.push('<h3>Limits</h3><p>' + esc(A.limits) + '</p>');
    if (R.text && R.text.length) out.push('<h3>' + esc(R.title) + '</h3>' + R.text.map((p) => '<p>' + esc(p) + '</p>').join(''));
    return out.join('');
  }

  /* ───────── actions ───────── */
  function go(page) {
    if (page < -1) return;
    if (page > LAST) page = -1;
    if (page >= 0 && !story()) {
      if (state.page !== -1) { state.page = -1; render(true); writeHash(); }
      const cards = $('.stories');
      if (cards) { cards.scrollIntoView({ block: 'center', behavior: 'smooth' }); cards.classList.remove('nudge'); void cards.offsetWidth; cards.classList.add('nudge'); }
      return;
    }
    state.page = page;
    D.Scene.goToStation(sceneStop(), false);
    render(true);
    writeHash();
    $('#reading-body').focus({ preventScroll: true });
  }
  function chooseStory(k) {
    state.story = k;
    D.Scene.setPetitioner(D.STORIES[k].sprite);
    D.Scene.setHidden(false);
    render(false);
    writeHash();
  }
  function act(kind) {
    if (kind === 'ask') { state.asked[state.story] = true; D.Scene.trigger('adyton'); }
    else if (kind === 'test') { state.done.test = true; D.Scene.trigger('goat'); }
    else { state.done[kind] = true; D.Scene.trigger(kind); }
    render(false);
    revealScroll(kind === 'ask' ? '.read-head' : kind === 'test' ? '.did-test' : '.did');
  }
  function choose(i) {
    state.choice[state.story] = i;
    D.Scene.trigger('agora');
    render(false);
    revealScroll('.result');
  }
  /* after an action, bring the newly opened reading into view */
  function revealScroll(sel) {
    const body = $('#reading-body');
    const target = $(sel, body);
    if (!target) return;
    const top = target.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 24;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (top > body.scrollTop + 40) body.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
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

  /* ───────── canvas sizing: whole-number scales keep the pixels square ───────── */
  function fitCanvas() {
    const wrap = $('#canvas-wrap'), cv = $('#scene');
    const stacked = window.innerWidth <= 1100;
    const aw = wrap.clientWidth, ah = stacked ? Infinity : wrap.clientHeight - $('#caption').offsetHeight - 10;
    let s = Math.min(aw / D.Scene.W, ah / D.Scene.H);
    s = s >= 2 ? Math.floor(s * 2) / 2 : Math.max(1, Math.floor(s * 4) / 4);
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
        tip.textContent = h.label + (h.source ? ' · click to read' : h.kind === 'station' ? ' · click to go here' : '');
        tip.hidden = false;
        const r = tip.getBoundingClientRect();
        tip.style.left = Math.min(window.innerWidth - r.width - 8, x + 14) + 'px';
        tip.style.top = Math.max(8, y - r.height - 14) + 'px';
      }
    });
    D.Scene.setEra('archaic');
    if (story()) D.Scene.setPetitioner(story().sprite);
    D.Scene.setHidden(!story());
    D.Scene.setLabels(true);
    if (state.page >= 0 && !story()) state.page = -1;
    D.Scene.goToStation(sceneStop(), true);
    render(true);
    fitCanvas();
    window.addEventListener('resize', fitCanvas);
    if (window.ResizeObserver) new ResizeObserver(fitCanvas).observe($('#canvas-wrap'));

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
    window.addEventListener('hashchange', () => {
      if (!/(^|[#&])p=/.test(location.hash)) { writeHash(); return; }  // e.g. the skip link
      readHash();
      if (state.page >= 0 && !story()) state.page = -1;
      if (story()) D.Scene.setPetitioner(story().sprite);
      D.Scene.setHidden(!story());
      D.Scene.goToStation(sceneStop(), true);
      render(true);
    });
    writeHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
