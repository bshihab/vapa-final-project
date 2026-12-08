/*
 * app.js — UI state, reading pane, source drawer, Works Cited, journey log.
 * State lives in the URL hash (#s=3&era=roman&pet=private&mode=prose), so any
 * screen can be reopened exactly for a screenshot or a video take.
 */
(function () {
  const D = window.DELPHI;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ERA_KEYS = Object.keys(D.ERAS), PET_KEYS = Object.keys(D.PETITIONERS), MODE_KEYS = Object.keys(D.MODES);
  const LIGHT_SOURCE = { archaic: 'eur-ion-82', roman: 'pyth-394e' };

  const state = {
    station: 0, era: 'archaic', pet: 'polis', mode: 'verse', labels: true, shot: false,
    done: {}, consulted: {}, second: {}, interp: {}
  };
  const LOG_KEY = 'delphi-journey-log-v1';
  let log = [];
  let lastFocus = null;

  /* ───────── helpers ───────── */
  function src(id) {
    const s = D.SOURCES[id];
    if (!s) { console.warn('Unknown source', id); }
    return s;
  }
  function badge(id) {
    const s = src(id);
    if (!s) return '';
    return '<button type="button" class="badge" data-src="' + esc(id) + '" title="Open the passage: ' + esc(s.author + ', ' + s.work) + '">' + esc(s.cite) + '</button>';
  }
  function rich(text) {
    return String(text).replace(/\[\[([^\]]+)\]\]/g, (_, id) => badge(id));
  }
  function scenarioKey() { return state.era + '.' + state.pet; }
  function scenario() { return D.SCENARIOS[state.era][state.pet]; }
  function translatorOf(s) {
    const b = D.BIBLIOGRAPHY[s.bib];
    return (b && b.tr) || '';
  }
  function quoteBlock(id) {
    const s = src(id);
    if (!s) return '';
    const who = (s.speaker ? s.speaker + ' · ' : '') + s.author + ', <i>' + esc(s.work.split(' (')[0]) + '</i> ' + esc(s.cite.replace(/^[^0-9]*?(?=\d)/, '')) + (translatorOf(s) ? ' · trans. ' + esc(translatorOf(s)) : '');
    return '<blockquote class="quote">' + esc(s.quote) + '<span class="who">' + who + ' ' + badge(id) + '</span></blockquote>';
  }

  /* ───────── persistence: URL hash ───────── */
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const s = parseInt(h.get('s'), 10);
    if (s >= 1 && s <= 5) state.station = s - 1;
    if (ERA_KEYS.includes(h.get('era'))) state.era = h.get('era');
    if (PET_KEYS.includes(h.get('pet'))) state.pet = h.get('pet');
    if (MODE_KEYS.includes(h.get('mode'))) state.mode = h.get('mode');
    if (h.get('shot') === '1') state.shot = true;
    if (h.get('labels') === '0') state.labels = false;
  }
  function writeHash() {
    const h = new URLSearchParams({ s: state.station + 1, era: state.era, pet: state.pet, mode: state.mode });
    if (state.shot) h.set('shot', '1');
    if (!state.labels) h.set('labels', '0');
    history.replaceState(null, '', '#' + h.toString());
  }

  /* ───────── journey log ───────── */
  function loadLog() {
    try { log = JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (e) { log = []; }
  }
  function saveLog() {
    try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch (e) { /* storage may be blocked; the log still works for this visit */ }
    $('#log-count').textContent = log.length;
  }
  function addLog(text, cites) {
    const st = D.STATIONS[state.station];
    log.push({
      time: new Date().toISOString(),
      station: 'Station ' + toRoman(st.num) + ' — ' + st.name,
      vars: D.ERAS[state.era].label + ' · ' + D.PETITIONERS[state.pet].label + ' · ' + D.MODES[state.mode].label,
      text: text,
      cites: (cites || []).map((id) => src(id) && src(id).cite).filter(Boolean)
    });
    saveLog();
  }
  function toRoman(n) { return ['I', 'II', 'III', 'IV', 'V'][n - 1]; }
  function logAsText() {
    const lines = ['The Oracle at Delphi — Journey Log', 'Exported ' + new Date().toLocaleString(), ''];
    log.forEach((e, i) => {
      lines.push((i + 1) + '. ' + new Date(e.time).toLocaleString());
      lines.push('   ' + e.station + '  [' + e.vars + ']');
      lines.push('   ' + e.text + (e.cites && e.cites.length ? '  (' + e.cites.join('; ') + ')' : ''));
      lines.push('');
    });
    return lines.join('\n');
  }

  /* ───────── controls & rail ───────── */
  function renderControls() {
    const seg = (id, keys, table, key, title) => {
      const fs = $(id);
      $$('button', fs).forEach((b) => b.remove());
      keys.forEach((k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = table[k].label;
        b.title = table[k].detail || table[k].range || '';
        b.setAttribute('aria-pressed', String(state[key] === k));
        b.addEventListener('click', () => setVar(key, k));
        fs.appendChild(b);
      });
    };
    seg('#ctl-era', ERA_KEYS, D.ERAS, 'era');
    seg('#ctl-pet', PET_KEYS, D.PETITIONERS, 'pet');
    seg('#ctl-mode', MODE_KEYS, D.MODES, 'mode');
    const era = D.ERAS[state.era];
    $('#era-note').innerHTML = '<strong>' + esc(era.label) + ' (' + esc(era.range) + '):</strong> ' + esc(era.blurb) + ' ' + era.sources.map(badge).join(' ') +
      ' <span class="hint">Lighting: ' + (state.era === 'archaic' ? 'dawn, as in' : 'evening, as in') + ' ' + badge(LIGHT_SOURCE[state.era]) + '</span>';
    $('#labels-toggle').checked = state.labels;
  }

  function renderRail() {
    const ol = $('#rail');
    ol.innerHTML = '';
    D.STATIONS.forEach((st, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span class="num">' + toRoman(st.num) + ' · ' + esc(st.phase) + '</span>' + esc(st.name);
      if (i === state.station) b.setAttribute('aria-current', 'step');
      if (state.done[st.id]) b.classList.add('done');
      b.addEventListener('click', () => goStation(i));
      li.appendChild(b);
      ol.appendChild(li);
    });
  }

  function setVar(key, value) {
    if (state[key] === value) return;
    state[key] = value;
    if (key === 'era') D.Scene.setEra(value);
    if (key === 'pet') D.Scene.setPetitioner(value);
    renderControls();
    renderReading(false);
    writeHash();
  }

  /* ───────── reading pane ───────── */
  function renderReading(scrollTop) {
    const st = D.STATIONS[state.station];
    const pane = $('#reading');
    const html = [];
    html.push('<div class="station-head"><canvas class="pixel-heading" id="station-pixel"></canvas><span class="phase">' + esc(st.phase) + '</span></div>');
    html.push('<h2 class="station-name">' + esc(st.name) + '</h2>');
    html.push('<div class="badges" aria-label="Primary sources for this station">' + st.badges.map(badge).join('') + '</div>');
    html.push('<p class="lead">' + rich(st.lead) + '</p>');

    html.push('<dl class="context-box"><dt>' + esc(D.ERAS[state.era].label) + ' · ' + esc(D.ERAS[state.era].range) + '</dt><dd>' + rich(st.era[state.era]) + '</dd>' +
      '<dt>As a ' + esc(D.PETITIONERS[state.pet].label.toLowerCase()) + '</dt><dd>' + rich(petNote(st)) + '</dd></dl>');

    // the station's action
    if (st.id !== 'adyton' && st.id !== 'agora') {
      const done = state.done[st.id];
      html.push('<p><button type="button" class="action-btn" id="action-btn"' + (done ? ' disabled' : '') + '>' + esc(st.action.label) + ' <kbd>Space</kbd></button>' +
        (st.id === 'spring' ? '<span class="inferred" title="A reconstruction, not a step any source here describes for petitioners">Inferred step</span>' : '') + '</p>');
      if (done) html.push('<p class="action-done">✓ ' + esc(st.action.done) + '</p>');
    }

    if (st.id === 'adyton') html.push(consultCard());
    if (st.id === 'agora') html.push(interpretCard());

    st.sections.forEach((sec) => {
      html.push('<h3>' + esc(sec.h) + '</h3><p>' + rich(sec.p) + '</p>');
    });
    if (st.omphalosNote) html.push('<h3>The omphalos: placed where?</h3><p>' + rich(st.omphalosNote) + '</p>');
    if (st.monuments) {
      html.push('<h3>Monuments on the map</h3><p class="muted">Click a building on the map, or a badge here. Monuments later than the scene\'s date are hidden in the Archaic view.</p><ul>');
      st.monuments.forEach((m) => {
        const visible = state.era === 'roman' || m.from <= -480;
        html.push('<li>' + esc(m.label) + ' ' + badge(m.source) + (visible ? '' : ' <span class="muted">(' + esc(m.note || 'not yet built in 480 BCE') + ')</span>') + '</li>');
      });
      html.push('</ul>');
    }

    // pager
    const prev = D.STATIONS[state.station - 1], next = D.STATIONS[state.station + 1];
    html.push('<nav class="pager" aria-label="Station navigation">' +
      (prev ? '<button type="button" data-go="' + (state.station - 1) + '">← ' + toRoman(prev.num) + '. ' + esc(prev.name) + '</button>' : '<span></span>') +
      (next ? '<button type="button" data-go="' + (state.station + 1) + '">' + toRoman(next.num) + '. ' + esc(next.name) + ' →</button>' : '<button type="button" data-open-modal="works">Sources &amp; Works Cited →</button>') +
      '</nav>');

    pane.innerHTML = html.join('');
    D.PixelFont.renderHeading($('#station-pixel'), st.pixel, '#B85D3B', 3, '#E2D5BA');
    if (scrollTop) pane.scrollTop = 0;

    const ab = $('#action-btn');
    if (ab) ab.addEventListener('click', doAction);
    $$('[data-go]', pane).forEach((b) => b.addEventListener('click', () => goStation(parseInt(b.dataset.go, 10))));
    $$('[data-open-modal]', pane).forEach((b) => b.addEventListener('click', () => openModal(b.dataset.openModal, b)));
    $$('[data-consult]', pane).forEach((b) => b.addEventListener('click', consult));
    $$('[data-second]', pane).forEach((b) => b.addEventListener('click', askAgain));
    $$('[data-interp]', pane).forEach((b) => b.addEventListener('click', () => interpret(parseInt(b.dataset.interp, 10))));
  }

  function petNote(st) {
    const n = st.pet[state.pet];
    return typeof n === 'string' ? n : n[state.era];
  }

  function deliveryNote() {
    if (state.era === 'roman' && state.mode === 'verse') return 'Verse was the exception by this period. Plutarch\'s Theon says some oracles “even to-day come out in metre” [[pyth-403f]], but treats plain prose as the norm [[pyth-406e]].';
    if (state.era === 'archaic' && state.mode === 'prose') return 'Herodotus\'s best-known responses are in verse. Fontenrose (1978) argued that the historically attested responses are mostly plain prose, and that the verse riddles cluster in legendary stories. Strabo says even prose answers could be versified by temple poets [[strabo-9.3.5]].';
    if (state.era === 'archaic') return 'Theon explains the old ambiguity: “powerful States and kings and despots” were asking, and the oracle\'s staff needed protection [[pyth-407d]].';
    return 'Theon says the questions of his day “call for a simple short answer” [[pyth-408b]].';
  }

  function responseBlock(r) {
    const label = { attested: 'Attested ancient text', paraphrase: 'Modern paraphrase · not an ancient text', silent: 'Not attested in these sources' }[r.status];
    const out = ['<span class="status status-' + r.status + '">' + label + '</span>'];
    if (r.intro) out.push('<p>' + rich(r.intro) + '</p>');
    if (r.note) out.push('<p>' + rich(r.note) + '</p>');
    if (r.paraphrase) out.push('<p class="paraphrase">' + esc(r.paraphrase) + '</p>');
    if (r.status !== 'silent') (r.sources || []).forEach((id) => out.push(quoteBlock(id)));
    else out.push('<p class="muted">Cited: ' + (r.sources || []).map(badge).join(' ') + '</p>');
    return out.join('');
  }

  function consultCard() {
    const sc = scenario(), key = scenarioKey();
    const r = sc[state.mode];
    const out = ['<section class="consult" aria-label="Your consultation">'];
    out.push('<div class="consult-head"><strong>' + esc(sc.title) + '</strong><span>' + esc(sc.date) + ' · ' + esc(sc.who) + '</span></div><div class="consult-body">');
    out.push('<p><strong>The question.</strong> ' + esc(sc.question) + ' ' + sc.questionSources.map(badge).join(' ') + '</p>');
    if (!state.consulted[key]) {
      out.push('<p><button type="button" class="action-btn" data-consult="1">Put the question to the Pythia <kbd>Space</kbd></button></p>');
      out.push('<p class="muted">Delivery mode: <strong>' + esc(D.MODES[state.mode].label) + '</strong>. Switch with the Delivery control or <kbd>M</kbd> to compare what the sources record.</p>');
    } else {
      out.push('<h3 style="margin-top:14px">The response · ' + esc(D.MODES[state.mode].label) + '</h3>');
      out.push(responseBlock(r));
      if (r.second) {
        if (!state.second[key]) out.push('<p><button type="button" class="action-btn" data-second="1">' + esc(r.second.label) + '</button></p>');
        else { out.push('<h3>Second consultation</h3><p>' + rich(r.second.intro) + '</p>'); r.second.sources.forEach((id) => out.push(quoteBlock(id))); }
      }
      out.push('<p class="muted"><strong>On the delivery mode:</strong> ' + rich(deliveryNote()) + '</p>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  function interpretCard() {
    const sc = scenario(), key = scenarioKey();
    const out = ['<section class="consult" aria-label="Interpretation">'];
    out.push('<div class="consult-head"><strong>' + esc(sc.title) + '</strong><span>' + esc(sc.date) + '</span></div><div class="consult-body">');
    if (!state.consulted[key]) {
      out.push('<p class="muted">You have not yet put this question in the adyton (Station IV). You can still read how it was interpreted.</p>');
    } else {
      const r = sc[state.mode];
      out.push('<p class="muted">Response received as <strong>' + esc(D.MODES[state.mode].label.toLowerCase()) + '</strong>: ' + { attested: 'attested ancient text', paraphrase: 'modern paraphrase of an attested response', silent: 'no response of this kind is attested in these sources' }[r.status] + '.</p>');
    }
    out.push('<p><strong>' + esc(sc.interpret.prompt) + '</strong></p><div class="options" role="group" aria-label="Interpretations">');
    sc.interpret.options.forEach((o, i) => {
      out.push('<button type="button" class="option" data-interp="' + i + '" aria-pressed="' + (state.interp[key] === i) + '">' + esc(o.label) + '</button>');
    });
    out.push('</div>');
    if (state.interp[key] !== undefined) {
      const o = sc.interpret.options[state.interp[key]];
      out.push('<div class="result"><p>' + esc(o.result) + '</p>' + o.sources.map(quoteBlock).join('') + '</div>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  /* ───────── actions ───────── */
  function goStation(i, instant) {
    if (i < 0 || i >= D.STATIONS.length) return;
    state.station = i;
    D.Scene.goToStation(i, instant);
    renderRail();
    renderReading(true);
    writeHash();
  }

  function doAction() {
    const st = D.STATIONS[state.station];
    if (st.id === 'adyton') { if (!state.consulted[scenarioKey()]) consult(); return; }
    if (st.id === 'agora') return;
    if (state.done[st.id]) return;
    state.done[st.id] = true;
    D.Scene.trigger(st.id);
    addLog(st.action.done, st.badges);
    renderRail();
    renderReading(false);
  }

  function consult() {
    const key = scenarioKey(), sc = scenario();
    state.consulted[key] = true;
    state.done.adyton = true;
    D.Scene.trigger('adyton');
    const r = sc[state.mode];
    addLog('Consulted: “' + sc.title + '”. Response (' + D.MODES[state.mode].label.toLowerCase() + '): ' + { attested: 'attested text', paraphrase: 'modern paraphrase', silent: 'not attested in these sources' }[r.status] + '.', r.sources);
    renderRail();
    renderReading(false);
  }

  function askAgain() {
    const key = scenarioKey(), r = scenario()[state.mode];
    state.second[key] = true;
    D.Scene.trigger('adyton');
    addLog('Returned as suppliants and received a second response.', r.second.sources);
    renderReading(false);
  }

  function interpret(i) {
    const key = scenarioKey(), sc = scenario(), o = sc.interpret.options[i];
    state.interp[key] = i;
    state.done.agora = true;
    D.Scene.trigger('agora');
    addLog('Interpretation chosen: “' + o.label + '”.', o.sources);
    renderRail();
    renderReading(false);
  }

  /* ───────── drawer & modals ───────── */
  function openSource(id) {
    const s = src(id);
    if (!s) return;
    const bib = D.BIBLIOGRAPHY[s.bib];
    const usedAt = [];
    D.STATIONS.forEach((st) => { if (JSON.stringify(st).includes('"' + id + '"') || JSON.stringify(st).includes('[[' + id + ']]')) usedAt.push(toRoman(st.num) + '. ' + st.name); });
    ERA_KEYS.forEach((e) => PET_KEYS.forEach((p) => {
      const sc = D.SCENARIOS[e][p];
      if (JSON.stringify(sc).includes(id)) usedAt.push('Scenario: ' + sc.title);
    }));
    $('#drawer-title').textContent = s.cite;
    $('#drawer-body').innerHTML =
      '<dl class="meta"><dt>Author</dt><dd>' + esc(s.author) + ' (' + esc(s.date) + ')</dd>' +
      '<dt>Work</dt><dd><i>' + esc(s.work) + '</i></dd>' +
      (s.speaker ? '<dt>Speaker</dt><dd>' + esc(s.speaker) + '</dd>' : '') +
      '<dt>Passage</dt><dd>' + esc(s.cite) + '</dd></dl>' +
      '<blockquote class="quote">' + esc(s.quote) + '</blockquote>' +
      '<p>' + esc(s.context) + '</p>' +
      '<p class="bib"><strong>Translation quoted:</strong> ' + (bib ? bib.html : '') + '</p>' +
      (usedAt.length ? '<p class="used-at"><strong>Used in:</strong> ' + usedAt.map(esc).join('; ') + '</p>' : '') +
      (s.url ? '<p><a class="ext-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">Read the passage in context online ↗</a> <span class="muted">(optional; the simulation never needs the network)</span></p>' : '');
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

  function openModal(name, opener) {
    closeDrawer();
    if (name === 'works') renderWorks();
    if (name === 'about') renderAbout();
    if (name === 'log') renderLog();
    const m = $('#modal-' + name);
    lastFocus = opener || document.activeElement;
    m.hidden = false;
    $('.close', m).focus();
  }
  function closeModal() {
    const open = $$('.modal').find((m) => !m.hidden);
    if (!open) return false;
    open.hidden = true;
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
    return true;
  }

  function renderWorks() {
    const groups = { ancient: [], modern: [], digital: [] };
    Object.keys(D.BIBLIOGRAPHY).forEach((k) => groups[D.BIBLIOGRAPHY[k].group].push(D.BIBLIOGRAPHY[k]));
    const sortKey = (b) => b.html.replace(/<[^>]+>/g, '').toLowerCase();
    Object.values(groups).forEach((g) => g.sort((a, b) => sortKey(a).localeCompare(sortKey(b))));
    const abbrs = groups.ancient.map((b) => '<tr><td>' + esc(b.abbr) + '</td><td>' + b.html.split('. ').slice(0, 2).join('. ') + '.</td></tr>');
    const byAuthor = {};
    Object.keys(D.SOURCES).forEach((id) => { const s = D.SOURCES[id]; (byAuthor[s.author] = byAuthor[s.author] || []).push(id); });
    const idx = Object.keys(byAuthor).sort().map((a) => '<li><strong>' + esc(a) + ':</strong> ' + byAuthor[a].map(badge).join(' ') + '</li>');
    $('#works-body').innerHTML =
      '<p class="muted">Every quotation in the simulation comes from the translations below and was checked word for word against the Perseus Digital Library texts or the LacusCurtius transcriptions. Click any passage to read it in full.</p>' +
      '<h3>Ancient sources (translations quoted)</h3><ul class="works-list">' + groups.ancient.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Modern scholarship</h3><ul class="works-list">' + groups.modern.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Digital resources</h3><ul class="works-list">' + groups.digital.map((b) => '<li>' + b.html + '</li>').join('') + '</ul>' +
      '<h3>Abbreviations</h3><table class="abbr-table"><tbody>' + abbrs.join('') + '</tbody></table>' +
      '<h3>Every passage cited</h3><ul class="passage-index">' + idx.join('') + '</ul>';
  }

  function renderAbout() {
    const A = D.ABOUT;
    $('#about-body').innerHTML =
      '<h3>Thesis</h3><p class="thesis">' + esc(A.thesis) + '</p>' +
      '<h3>How to use it</h3><p>Walk the five stations in order, or jump with the station buttons or the keys <kbd>1</kbd>–<kbd>5</kbd>. Three variables change what you read: the <strong>era</strong>, the <strong>petitioner</strong>, and the <strong>delivery</strong>. At Station IV you put a question; at Station V you choose an interpretation and see what the source says happened. Every badge (' + badge('hdt-1.47') + ') opens the full passage.</p>' +
      '<h3>Method</h3><ul class="method">' + A.method.map((m) => '<li>' + esc(m) + '</li>').join('') + '</ul>' +
      '<h3>Keyboard</h3><div class="keys">' + A.keys.map(([k, v]) => '<kbd>' + esc(k) + '</kbd><span>' + esc(v) + '</span>').join('') + '<kbd>S</kbd><span>Screenshot mode</span></div>' +
      '<h3>For screenshots and the video walkthrough</h3><p>The address bar keeps the current station and variables, so any screen can be reopened exactly. Screenshot mode (<kbd>S</kbd>) hides hints, shortcut keys and hover outlines. The Journey Log records each step with its citations and exports as a text file.</p>';
  }

  function renderLog() {
    const body = $('#log-body');
    if (!log.length) {
      body.innerHTML = '<p class="muted">Nothing logged yet. Perform a station\'s action, put a question in the adyton, or choose an interpretation, and each step is recorded here with its citations.</p>';
      return;
    }
    body.innerHTML = '<ol class="log-list">' + log.map((e) =>
      '<li><time datetime="' + esc(e.time) + '">' + esc(new Date(e.time).toLocaleString()) + ' · ' + esc(e.station) + ' · ' + esc(e.vars) + '</time>' + esc(e.text) +
      (e.cites && e.cites.length ? ' <span class="muted">(' + e.cites.map(esc).join('; ') + ')</span>' : '') + '</li>').join('') + '</ol>' +
      '<div class="log-actions"><button type="button" id="log-copy">Copy as text</button><button type="button" id="log-dl">Download .txt</button><button type="button" class="ghost" id="log-clear">Clear log</button></div>';
    $('#log-copy').addEventListener('click', (ev) => {
      const t = logAsText();
      const done = () => { ev.target.textContent = 'Copied'; setTimeout(() => { ev.target.textContent = 'Copy as text'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done));
      else fallbackCopy(t, done);
    });
    $('#log-dl').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([logAsText()], { type: 'text/plain' }));
      a.download = 'delphi-journey-log.txt';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#log-clear').addEventListener('click', () => { log = []; saveLog(); renderLog(); });
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
    ta.remove();
  }

  /* ───────── screenshot mode ───────── */
  function setShot(on) {
    state.shot = on;
    document.body.classList.toggle('shot', on);
    $('#shot-toggle').setAttribute('aria-pressed', String(on));
    writeHash();
  }

  /* ───────── canvas sizing ───────── */
  function fitCanvas() {
    const wrap = $('#canvas-wrap'), cv = $('#scene');
    const stacked = window.innerWidth <= 1100;
    const aw = wrap.clientWidth - 8;
    const ah = stacked ? Infinity : wrap.clientHeight - 8;
    let s = Math.min(aw / D.Scene.W, ah / D.Scene.H);
    if (s >= 2) s = Math.floor(s * 2) / 2; // whole or half steps keep pixels even
    s = Math.max(1, s);
    cv.style.width = Math.floor(D.Scene.W * s) + 'px';
    cv.style.height = Math.floor(D.Scene.H * s) + 'px';
  }

  /* ───────── keyboard ───────── */
  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    const modalOpen = $$('.modal').some((m) => !m.hidden);
    if (e.key === 'Escape') { if (!closeDrawer()) closeModal(); return; }
    if (modalOpen) return;
    const k = e.key.toLowerCase();
    if (/^[1-5]$/.test(e.key)) { goStation(parseInt(e.key, 10) - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { goStation(state.station + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { goStation(state.station - 1); e.preventDefault(); }
    else if (k === 'e') setVar('era', ERA_KEYS[(ERA_KEYS.indexOf(state.era) + 1) % ERA_KEYS.length]);
    else if (k === 'p') setVar('pet', PET_KEYS[(PET_KEYS.indexOf(state.pet) + 1) % PET_KEYS.length]);
    else if (k === 'm') setVar('mode', MODE_KEYS[(MODE_KEYS.indexOf(state.mode) + 1) % MODE_KEYS.length]);
    else if (k === 'w') openModal('works');
    else if (k === 'l') openModal('log');
    else if (k === 's') setShot(!state.shot);
    else if (e.key === ' ' && tag !== 'button') { doAction(); e.preventDefault(); }
  }

  /* ───────── boot ───────── */
  function boot() {
    readHash();
    loadLog();
    $('#log-count').textContent = log.length;
    D.PixelFont.renderHeading($('#brand-title'), 'THE ORACLE AT DELPHI', '#D4A84B', 2, '#5A3A20');

    const tip = $('#tooltip');
    D.Scene.init($('#scene'), {
      onStation: (i) => goStation(i),
      onSource: (id) => openSource(id),
      onHover: (h, x, y) => {
        if (!h) { tip.hidden = true; return; }
        tip.textContent = h.label + (h.kind === 'station' ? ' (go here)' : ' (click to read the source)');
        tip.hidden = false;
        const pad = 14, r = tip.getBoundingClientRect();
        tip.style.left = Math.min(window.innerWidth - r.width - 8, x + pad) + 'px';
        tip.style.top = Math.max(8, y - r.height - pad) + 'px';
      }
    });
    D.Scene.setEra(state.era);
    D.Scene.setPetitioner(state.pet);
    D.Scene.setLabels(state.labels);
    D.Scene.goToStation(state.station, true);

    renderControls();
    renderRail();
    renderReading(true);
    setShot(state.shot);
    fitCanvas();
    window.addEventListener('resize', fitCanvas);
    if (window.ResizeObserver) new ResizeObserver(fitCanvas).observe($('#canvas-wrap'));

    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-src]');
      if (b) { e.preventDefault(); openSource(b.dataset.src); return; }
      const o = e.target.closest('[data-open]');
      if (o) { openModal(o.dataset.open, o); return; }
      const c = e.target.closest('[data-close]');
      if (c) { if (c.dataset.close === 'drawer') closeDrawer(); else closeModal(); return; }
      const m = e.target.classList && e.target.classList.contains('modal') ? e.target : null;
      if (m) closeModal();
    });
    $('#shot-toggle').addEventListener('click', (e) => { e.stopPropagation(); setShot(!state.shot); });
    $('#labels-toggle').addEventListener('change', (e) => { state.labels = e.target.checked; D.Scene.setLabels(state.labels); writeHash(); });
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', () => {
      const before = JSON.stringify([state.station, state.era, state.pet, state.mode]);
      readHash();
      if (JSON.stringify([state.station, state.era, state.pet, state.mode]) !== before) {
        D.Scene.setEra(state.era); D.Scene.setPetitioner(state.pet); D.Scene.goToStation(state.station, true);
        renderControls(); renderRail(); renderReading(true);
      }
    });
    writeHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
