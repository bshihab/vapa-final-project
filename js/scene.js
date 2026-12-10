/*
 * scene.js — the procedural pixel-art stage (HTML5 canvas, no image files).
 *
 * Logical resolution 320×200, scaled up with image-rendering: pixelated.
 * Two views:
 *   'ext'  the sanctuary on the slope of Parnassus (era-dependent monuments
 *          and lighting: dawn for the Archaic scene after Eur. Ion 82–89,
 *          evening for the Roman scene after Plut. De Pyth. or. 394e)
 *   'int'  a cross-section of the adyton, lit by flickering torches
 * The petitioner sprite is 16×24 and walks a path graph between stations.
 */
window.DELPHI = window.DELPHI || {};

DELPHI.Scene = (function () {
  const W = 320, H = 200;
  const PF = DELPHI.PixelFont;

  /* Palette from CLAUDE.md, plus derived shades */
  const C = {
    limestone: '#E6DEC8', limeShade: '#BFB394', limeDark: '#A99E80',
    slate: '#5A626A', slateDark: '#474E56', slateLight: '#6E7780', gorge: '#3A4048',
    cypress: '#2E4F3E', cypressLight: '#3F6B54', cypressDark: '#22392D',
    terracotta: '#B85D3B', terraDark: '#9A4A2D', terraLight: '#D07A52',
    gold: '#D4A84B', goldDark: '#A9822F', goldLight: '#EAC873',
    shadow: '#19161D', shadow2: '#221E28', shadow3: '#2C2732',
    bronze: '#C99A45', bronzeDark: '#9C7530', bronzeLight: '#E3BE6A',
    ink: '#1E1B18', parchment: '#F4EFE6',
    earth: '#B9A37A', earthDark: '#A88F66', scrub: '#6B7A4A', scrubDark: '#55613B',
    path: '#EDE4CC', pathEdge: '#CDBF9C', water: '#4F8FA8', waterLight: '#9CCBDB', waterDark: '#3A6E84',
    patina: '#3E6E7A', patinaLight: '#5B95A2',
    skin: '#D9A27A', skinShade: '#B9805C', hair: '#3B2A20', chiton: '#EDE6D6', chitonShade: '#C9C0AE',
    outline: '#2A2320', sandal: '#6B4A2E', bough: '#4F7A3A', boughLight: '#6E9A4E', silver: '#C8CCD0'
  };

  const ERA_LOOK = {
    archaic: {
      sky: ['#7FB2D6', '#8CBADB', '#9DC5E0', '#B3D3E5', '#CBE0E7', '#E2EAE2'],
      far: '#8E98A6', farShade: '#7A8494', cloud: '#F6F6F0', cloudShade: '#D6DEE4',
      tint: null, sceneLabel: 'DELPHI'
    },
    roman: {
      sky: ['#3E4A78', '#5A5486', '#85628A', '#B06F7E', '#D98B6E', '#F2B98A'],
      far: '#6A5C7A', farShade: '#58496A', cloud: '#F0C2A4', cloudShade: '#C98F86',
      tint: 'rgba(255,170,110,0.16)', sceneLabel: 'SCENE: C. 100 CE · EVENING'
    }
  };

  /* Station anchor points (feet of the sprite) in the exterior view */
  const NODES = {
    spring: [287, 160], s1: [287, 178], gate: [243, 186], agora: [272, 194], exit: [318, 194],
    low: [236, 180], treas: [80, 180], bend: [63, 180], sw: [63, 147], up: [100, 147],
    fore: [229, 147], pronaos: [229, 132], door: [213, 128]
  };
  const EDGES = [
    ['spring', 's1'], ['s1', 'gate'], ['gate', 'agora'], ['agora', 'exit'], ['gate', 'low'], ['low', 'treas'],
    ['treas', 'bend'], ['bend', 'sw'], ['sw', 'up'], ['up', 'fore'], ['fore', 'pronaos'], ['pronaos', 'door']
  ];
  // where the walker stands for each stop (stop V: leaving by the road, then the scene changes to home)
  const STATION_NODE = ['spring', 'treas', 'pronaos', 'door', 'exit'];
  // map markers: [x, y, label side]
  const MARKERS = [[287, 124, 'l'], [40, 128, 'r'], [214, 84, 'r'], [160, 80, 'l'], [296, 182, 'l']];
  const MARKER_NAMES = ['SPRING', 'SACRED WAY', 'TEMPLE', 'ADYTON (INSIDE)', 'HOME'];

  /* ───────────── helpers ───────────── */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function R(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function P(g, x, y, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
  function dither(g, x, y, w, h, a, b) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(g, x + i, y + j, ((i + j) & 1) ? a : b);
  }
  function line(g, x0, y0, x1, y1, col) {
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      P(g, x0, y0, col);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  function buffer(w, h) { const c = document.createElement('canvas'); c.width = w || W; c.height = h || H; return c; }

  /* ───────────── sprites ───────────── */
  const BODY = [
    '......kkkk......',
    '.....khhhhk.....',
    '....khhhhhhk....',
    '....khhssssk....',
    '....khsssksk....',
    '....khssssssk...',
    '.....kssssk.....',
    '......kssk......',
    '....kkmccmkk....',
    '...kmmmccmmmk...',
    '...kmmMccmmmsk..',
    '...kmmMcccmmsk..',
    '...kmmMcccmmk...',
    '...kmMMcccmmk...',
    '...kmMcccccmk...',
    '...kMMcccccmk...',
    '....kMcccccck...',
    '....kMcccccck...',
    '....kccccccck...',
    '....kccccccck...',
    '....kcccccck....'
  ];
  const LEGS = [
    ['.....ks..sk.....', '.....ks..sk.....', '....kff..ffk....'],
    ['....ks....sk....', '...ks......sk...', '..kff......ffk..'],
    ['.....kssk.......', '.....kssk.......', '.....kfffk......']
  ];
  const MANTLE = {
    polis: ['#3D5A80', '#2C4262'],
    royal: ['#6B3A6B', '#4E2850'],
    private: ['#7A5A3A', '#5C4229'],
    milesian: ['#4F6A4A', '#3A5036']
  };

  const spriteCache = {};
  function petitionerSprite(kind, frame, flip) {
    const key = kind + frame + (flip ? 'L' : 'R');
    if (spriteCache[key]) return spriteCache[key];
    const c = buffer(16, 24), g = c.getContext('2d');
    const rows = BODY.concat(LEGS[frame]);
    const [m, M] = MANTLE[kind];
    const map = { k: C.outline, h: C.hair, s: C.skin, c: C.chiton, m: m, M: M, f: C.sandal };
    rows.forEach((row, y) => {
      for (let x = 0; x < 16; x++) {
        const ch = row[x];
        if (ch && map[ch]) P(g, flip ? 15 - x : x, y, map[ch]);
      }
    });
    // props held in the forward hand (hand at x 13, y 10–11)
    const fx = (x) => flip ? 15 - x : x;
    if (kind === 'polis') {
      // suppliant bough (Hdt. 7.141): a short olive branch
      line(g, fx(13), 12, fx(15), 4, C.cypressDark);
      [[14, 5], [15, 7], [13, 7], [14, 9], [15, 4], [13, 5]].forEach(([x, y]) => P(g, fx(x), y, C.bough));
      P(g, fx(15), 6, C.boughLight);
    } else if (kind === 'royal') {
      // a gift casket for the god
      R(g, flip ? 0 : 13, 11, 3, 3, C.gold); P(g, fx(14), 11, C.goldLight); P(g, fx(14), 13, C.goldDark);
      // a gold border on the mantle
      for (let y = 9; y < 16; y++) P(g, fx(3), y, C.gold);
    } else if (kind === 'private') {
      // a small writing tablet tucked under the arm
      R(g, flip ? 1 : 12, 13, 3, 4, '#8B6B45'); P(g, fx(13), 14, '#C9B27F');
    }
    spriteCache[key] = c;
    return c;
  }

  function drawGoat(g, x, y, shake) {
    const dx = shake ? (Math.random() < 0.5 ? -1 : 1) : 0;
    x += dx;
    R(g, x + 1, y + 2, 8, 4, '#E7E1D4'); R(g, x + 1, y + 5, 8, 1, '#C6BDA9');
    R(g, x + 8, y, 3, 3, '#E7E1D4'); P(g, x + 10, y + 1, C.outline); P(g, x + 8, y - 1, '#8A7B66'); P(g, x + 9, y - 1, '#8A7B66');
    P(g, x + 9, y + 3, '#BFB4A0');
    [1, 3, 6, 8].forEach((lx) => R(g, x + lx, y + 6, 1, 2, '#6B5E4E'));
  }

  /* ───────────── exterior (static layer, cached per era) ───────────── */
  const extCache = {};
  function buildExterior(era) {
    if (extCache[era]) return extCache[era];
    const look = ERA_LOOK[era];
    const c = buffer(), g = c.getContext('2d');
    const rnd = rng(era === 'archaic' ? 7 : 11);

    // sky in bands with dithered seams
    const band = 11;
    look.sky.forEach((col, i) => R(g, 0, i * band, W, band, col));
    for (let i = 1; i < look.sky.length; i++) dither(g, 0, i * band - 1, W, 2, look.sky[i - 1], look.sky[i]);
    R(g, 0, look.sky.length * band, W, 40, look.sky[look.sky.length - 1]);

    // far range of Parnassus
    for (let x = 0; x < W; x++) {
      const top = Math.round(36 + 9 * Math.sin(x / 41) + 5 * Math.sin(x / 13 + 1.3) + 3 * Math.sin(x / 5.7));
      R(g, x, top, 1, 70 - top, look.far);
      if (x % 3 === 0) P(g, x, top + 2, look.farShade);
    }
    // the cliffs behind the sanctuary
    for (let x = 0; x < W; x++) {
      const top = Math.round(50 + 7 * Math.sin(x / 23) + 3 * Math.sin(x / 8.5 + 0.4) + (x > 262 && x < 300 ? 6 : 0));
      R(g, x, top, 1, 118 - top, C.slate);
      P(g, x, top, C.slateLight);
      if ((x * 7) % 5 === 0) P(g, x, top + 1, C.slateLight);
      for (let y = top + 3; y < 116; y++) if (rnd() < 0.035) P(g, x, y, C.slateDark);
    }
    // vertical cracks in the cliff face
    for (let i = 0; i < 26; i++) {
      const x = Math.floor(rnd() * W), y = 56 + Math.floor(rnd() * 20), len = 10 + Math.floor(rnd() * 34);
      for (let j = 0; j < len; j++) P(g, x + (rnd() < 0.2 ? 1 : 0), y + j, C.slateDark);
    }
    // the ravine where the Castalian water comes down
    for (let y = 66; y < 150; y++) {
      const half = 2 + Math.round((y - 66) * 0.05 + Math.sin(y / 4.3) * 1.2 + Math.sin(y / 11) * 1.5);
      const cx = 287 + Math.round(Math.sin(y / 9) * 1.5);
      R(g, cx - half, y, half * 2 + 1, 1, C.gorge);
      P(g, cx, y, '#2E333A');
      P(g, cx - half - 1, y, C.slateLight);
      P(g, cx + half + 1, y, C.slateDark);
    }

    // the slope
    for (let x = 0; x < W; x++) {
      const top = Math.round(112 + 3 * Math.sin(x / 17));
      R(g, x, top, 1, H - top, C.earth);
      for (let y = top; y < H; y++) if (((x + y) & 3) === 0 && rnd() < 0.5) P(g, x, y, C.earthDark);
    }
    // the Castalian water running down from the ravine to the basin
    for (let y = 108; y < 143; y++) {
      const cx = 287 + Math.round(Math.sin(y / 6) * 1.2);
      R(g, cx - 3, y, 7, 1, '#8E8068'); R(g, cx - 2, y, 5, 1, '#6F6352');
      P(g, cx, y, C.waterDark); if (y % 3) P(g, cx + (y % 2 ? 1 : -1), y, C.water);
    }
    // scrub
    for (let i = 0; i < 160; i++) {
      const x = Math.floor(rnd() * W), y = 112 + Math.floor(rnd() * 88);
      P(g, x, y, C.scrub); if (rnd() < 0.5) P(g, x + 1, y, C.scrubDark);
    }

    // sacred enclosure (peribolos): lighter ground and wall
    for (let y = 84; y <= 190; y++) {
      const x0 = 20 + Math.round((190 - y) * 0.05), x1 = 252 - Math.round((190 - y) * 0.04);
      R(g, x0, y, x1 - x0, 1, '#D5C8A8');
      if (y % 2 === 0) for (let x = x0; x < x1; x += 6) P(g, x + (y % 4 ? 3 : 0), y, '#CBBE9C');
      P(g, x0, y, C.limeShade); P(g, x0 + 1, y, C.limestone); P(g, x1, y, C.limeDark); P(g, x1 - 1, y, C.limestone);
    }
    R(g, 25, 84, 223, 2, C.limestone); R(g, 25, 86, 223, 1, C.limeShade);
    R(g, 20, 189, 233, 2, C.limestone); R(g, 20, 191, 233, 1, C.limeDark);
    // main gate gap
    R(g, 236, 186, 10, 6, C.path);

    // terraces
    R(g, 22, 151, 228, 2, C.limeShade); R(g, 22, 153, 228, 1, C.limeDark);
    // polygonal retaining wall under the temple terrace
    R(g, 96, 128, 150, 9, '#CFC3A2');
    for (let i = 0; i < 70; i++) {
      const x = 96 + Math.floor(rnd() * 148), y = 128 + Math.floor(rnd() * 8), l = 2 + Math.floor(rnd() * 4);
      line(g, x, y, x + l, y + (rnd() < 0.5 ? 1 : -1), '#A99B78');
    }
    R(g, 96, 137, 150, 1, C.limeDark);

    // Sacred Way
    const pathCol = C.path, edge = C.pathEdge;
    R(g, 66, 177, 176, 5, pathCol); R(g, 66, 182, 176, 1, edge);
    R(g, 60, 145, 6, 37, pathCol); R(g, 66, 145, 1, 32, edge);
    R(g, 60, 144, 172, 5, pathCol); R(g, 60, 149, 172, 1, edge);
    R(g, 226, 128, 6, 21, pathCol); R(g, 232, 128, 1, 20, edge);
    R(g, 240, 182, 6, 9, pathCol);
    // outside: road from the spring to the gate
    for (let x = 246; x < 292; x++) { const y = Math.round(178 + (292 - x) * 0.17); R(g, x, y, 1, 4, pathCol); P(g, x, y + 4, edge); }
    R(g, 284, 160, 6, 20, pathCol);

    // theatre (4th c. BCE and later; absent from the 480 BCE scene)
    if (era === 'roman') {
      for (let r = 0; r < 6; r++) {
        const y = 92 + r * 2, x0 = 36 + r * 3, x1 = 98 - r * 3;
        R(g, x0, y, x1 - x0, 1, r % 2 ? '#CDBF9C' : C.limestone);
        R(g, x0, y + 1, x1 - x0, 1, '#BCAE8A');
      }
      R(g, 54, 104, 26, 3, '#D9CEB2');
    }

    // treasuries along the lower Sacred Way
    function treasury(x, y, w, h, wall, roof, cols) {
      R(g, x - 1, y + h - 2, w + 2, 2, C.limeDark);
      R(g, x, y + 4, w, h - 6, wall);
      R(g, x + w - 1, y + 4, 1, h - 6, C.limeShade);
      for (let i = 0; i < cols; i++) R(g, x + 2 + i * 4, y + 5, 1, h - 8, C.limeShade);
      for (let i = 0; i <= Math.floor(w / 2); i++) R(g, x + i, y + 3 - Math.min(i, w - i) * 0.35, w - i * 2 > 0 ? 1 : 0, 1, roof);
      // pediment
      const peak = Math.round(w / 2);
      for (let i = 0; i < peak; i++) {
        const t = Math.round(i * 0.45);
        R(g, x + i, y + 3 - t, 1, t + 1, roof);
        R(g, x + w - 1 - i, y + 3 - t, 1, t + 1, roof);
      }
      R(g, x, y + 3, w, 1, C.ink === roof ? roof : C.limeShade);
    }
    treasury(56, 158, 20, 19, '#F2EDE0', '#F2EDE0', 4);             // Athenian (marble)
    treasury(196, 163, 15, 14, C.limestone, C.terracotta, 3);        // generic treasuries
    treasury(176, 165, 12, 12, '#DCD2B8', C.terraDark, 2);
    treasury(118, 165, 13, 12, C.limestone, C.terracotta, 2);
    treasury(150, 132, 17, 13, '#E0D6BC', C.terracotta, 3);          // Corinthian (upper way)
    treasury(96, 132, 12, 12, '#D8CDB2', C.terraDark, 2);

    // Sibyl's rock
    R(g, 102, 140, 8, 5, '#8D8A86'); R(g, 103, 139, 6, 1, '#A7A4A0'); R(g, 104, 141, 3, 1, '#B5B2AE'); R(g, 102, 145, 8, 1, '#6F6C68');

    // Athenian portico (later than 480 BCE)
    if (era === 'roman') {
      R(g, 112, 136, 34, 2, '#D9CFB2');
      for (let x = 113; x < 146; x += 3) R(g, x, 138, 1, 6, C.limestone);
      R(g, 112, 144, 34, 1, C.limeDark);
    }

    // Spartan admirals (after 405 BCE): bronze figures with blue patina (Plut. De Pyth. or. 395b)
    if (era === 'roman') {
      R(g, 210, 176, 26, 2, C.limeShade);
      for (let i = 0; i < 9; i++) {
        const x = 211 + i * 3;
        R(g, x, 170, 2, 6, i === 4 ? C.patinaLight : C.patina);
        P(g, x, 169, C.patinaLight);
      }
    }

    // temple of Apollo
    R(g, 114, 124, 112, 2, '#CFC4A6'); R(g, 112, 126, 116, 1, '#BFB394'); R(g, 110, 127, 120, 1, C.limeDark);
    R(g, 118, 105, 104, 19, '#A79C80');
    for (let x = 119; x <= 219; x += 9) { R(g, x, 104, 3, 20, C.limestone); P(g, x + 2, 110, C.limeShade); R(g, x + 2, 104, 1, 20, C.limeShade); }
    R(g, 114, 100, 112, 4, '#D9CFB2');
    for (let x = 116; x < 224; x += 4) R(g, x, 101, 1, 2, '#9E9478');
    R(g, 112, 99, 116, 1, C.limeShade);
    // roof
    for (let y = 91; y < 99; y++) {
      const inset = Math.round((y - 91) * -0.6 + 5);
      R(g, 112 + inset, y, 116 - inset * 2, 1, y % 2 ? C.terracotta : C.terraDark);
    }
    R(g, 117, 90, 106, 1, C.terraLight);
    // gable end (east front) and acroteria
    for (let i = 0; i < 9; i++) R(g, 222 + Math.floor(i / 2), 90 + i, 1, 1, C.limestone);
    P(g, 117, 88, C.gold); P(g, 117, 89, C.gold); P(g, 222, 88, C.gold); P(g, 222, 89, C.gold); P(g, 170, 88, C.gold); P(g, 170, 89, C.gold);
    // door of the pronaos (east end)
    R(g, 211, 112, 5, 12, '#3A3238');

    // altar in front of the temple
    R(g, 240, 121, 12, 6, '#3D3A40'); R(g, 240, 121, 12, 1, '#5E5A62'); R(g, 240, 126, 12, 1, '#2A272D');
    // Croesus's silver bowl at the forecourt corner (Hdt. 1.51.2), in the Archaic scene
    if (era === 'archaic') { R(g, 255, 122, 5, 3, C.silver); R(g, 256, 125, 3, 2, '#9EA3A8'); P(g, 255, 122, '#EEF0F2'); }

    // agora / approach outside the gate
    R(g, 246, 188, 74, 12, era === 'roman' ? '#D2C6A6' : C.earth);
    if (era === 'roman') {
      for (let x = 246; x < 320; x += 6) R(g, x, 188, 1, 12, '#BBAE8C');
      R(g, 246, 193, 74, 1, '#BBAE8C');
      for (let x = 296; x < 318; x += 4) R(g, x, 184, 1, 6, C.limestone);
      R(g, 294, 183, 25, 1, C.terracotta);
    }

    // Castalia: rock-cut basin under the ravine
    R(g, 276, 150, 24, 8, C.limeShade); R(g, 278, 151, 20, 5, C.waterDark); R(g, 276, 157, 24, 1, C.limeDark);
    R(g, 285, 142, 4, 3, '#8E8470'); P(g, 286, 145, C.waterLight);

    // cypress trees
    [[10, 148, 20], [17, 166, 16], [256, 120, 22], [264, 142, 14], [306, 120, 18], [312, 166, 20], [30, 116, 14], [244, 146, 12]].forEach(([x, y, h]) => {
      for (let j = 0; j < h; j++) {
        const half = Math.max(1, Math.round(Math.sin((j / h) * Math.PI) * 3));
        R(g, x - half, y - h + j, half * 2 + 1, 1, C.cypress);
        P(g, x - half, y - h + j, C.cypressLight);
        P(g, x + half, y - h + j, C.cypressDark);
      }
      R(g, x, y, 1, 2, '#5A4632');
    });

    if (look.tint) { g.fillStyle = look.tint; g.fillRect(0, 0, W, H); }
    extCache[era] = c;
    return c;
  }

  /* ───────────── interior (static layer) ───────────── */
  const intCache = {};
  function buildInterior(era) {
    if (intCache[era]) return intCache[era];
    const c = buffer(), g = c.getContext('2d');
    const rnd = rng(3);
    R(g, 0, 0, W, H, C.shadow);
    // masonry courses
    for (let y = 56; y < H; y += 8) {
      R(g, 0, y, W, 1, C.shadow2);
      for (let x = (y / 8) % 2 ? 0 : 10; x < W; x += 20) R(g, x, y, 1, 8, C.shadow2);
    }
    // the temple floor above, cut away
    R(g, 0, 50, W, 5, C.shadow3); R(g, 0, 50, W, 1, '#3A3442');
    for (let x = 14; x < W; x += 26) R(g, x, 8, 6, 42, '#1F1B25');
    R(g, 0, 4, W, 4, '#1F1B25');
    // adyton floor (sunken) and the consultants' room
    R(g, 0, 170, 198, 30, '#2A2430'); R(g, 0, 170, 198, 1, '#3B3442');
    R(g, 204, 150, 116, 50, '#2A2430'); R(g, 204, 150, 116, 1, '#3B3442');
    for (let i = 0; i < 5; i++) R(g, 196 + i * 2, 150 + i * 4, 2, 50 - i * 4, i % 2 ? '#2F2836' : '#352D3C');
    // partition with a curtained doorway
    R(g, 198, 55, 6, 60, '#2E2836'); R(g, 198, 55, 1, 60, '#3B3442');
    R(g, 199, 115, 4, 35, '#5E2626');
    for (let y = 116; y < 150; y += 3) P(g, 200, y, '#7A3330');
    // fissure under the tripod
    for (let x = 108; x < 134; x++) { const d = 1 + Math.round(Math.abs(Math.sin(x * 1.7)) * 2); R(g, x, 170, 1, d, '#0B090D'); }
    // omphalos (Strabo 9.3.6: in the temple, draped with fillets, two birds)
    const ox = 76, oy = 170;
    for (let j = 0; j < 20; j++) {
      const t = j / 19, half = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.62) / 0.62, 2))) * 9);
      R(g, ox - half, oy - 20 + j, half * 2 + 1, 1, '#E8E2D4');
      if (half > 1) { P(g, ox + half, oy - 20 + j, '#BDB6A6'); P(g, ox + half - 1, oy - 20 + j, '#CFC8B8'); }
    }
    for (let j = 2; j < 20; j += 3) for (let i = -8; i <= 8; i += 3) {
      const x = ox + i + (j % 2), y = oy - 20 + j;
      if (Math.abs(i) < 9 - Math.abs(j - 12) * 0.6) P(g, x, y, '#A8996F');
    }
    R(g, ox - 10, oy - 1, 21, 1, '#3B3442');
    [[-4, -23], [3, -23]].forEach(([dx, dy]) => { R(g, ox + dx, oy + dy, 3, 2, C.gold); P(g, ox + dx + (dx < 0 ? -1 : 3), oy + dy - 1, C.goldLight); });
    // golden image of Apollo in a niche (Paus. 10.24.5)
    R(g, 150, 92, 20, 78, '#120F15');
    R(g, 157, 100, 6, 6, C.gold); R(g, 156, 106, 8, 20, C.gold); R(g, 157, 126, 6, 30, C.goldDark);
    R(g, 154, 108, 2, 14, C.goldDark); R(g, 164, 108, 2, 14, C.goldDark); R(g, 158, 101, 2, 2, C.goldLight);
    R(g, 153, 156, 14, 4, '#3B3442'); R(g, 151, 160, 18, 10, '#2F2836');
    // tripod (bronze)
    const tx = 121;
    line(g, tx - 7, 133, tx - 12, 169, C.bronzeDark); line(g, tx - 6, 133, tx - 11, 169, C.bronze);
    line(g, tx + 7, 133, tx + 12, 169, C.bronzeDark); line(g, tx + 6, 133, tx + 11, 169, C.bronze);
    line(g, tx, 133, tx, 169, C.bronze);
    R(g, tx - 9, 150, 19, 1, C.bronzeDark);
    R(g, tx - 9, 128, 19, 5, C.bronze); R(g, tx - 9, 128, 19, 1, C.bronzeLight); R(g, tx - 8, 132, 17, 1, C.bronzeDark);
    // brazier for laurel and barley meal (Plut. De Pyth. or. 397a)
    R(g, 94, 164, 9, 2, C.bronze); R(g, 95, 166, 7, 4, C.bronzeDark); R(g, 98, 166, 1, 4, C.bronze);
    // wall torch brackets
    [[36, 96], [186, 92], [300, 98], [228, 98]].forEach(([x, y]) => { R(g, x - 1, y + 4, 3, 2, '#4A3B30'); R(g, x, y + 2, 1, 6, '#6B5440'); });
    // bench in the consultants' room
    R(g, 236, 142, 50, 3, '#4A3B30'); R(g, 238, 145, 2, 5, '#3A2E26'); R(g, 282, 145, 2, 5, '#3A2E26');
    intCache[era] = c;
    return c;
  }

  function drawPythia(g, t, speaking) {
    const x = 113, y = 104;
    const bob = speaking ? Math.round(Math.sin(t / 90)) : 0;
    // robe
    R(g, x + 2, y + 14 + bob, 12, 12, C.chiton); R(g, x + 11, y + 14 + bob, 3, 12, C.chitonShade);
    R(g, x + 1, y + 24, 14, 3, C.chiton); R(g, x + 1, y + 26, 14, 1, C.chitonShade);
    // head, hair, wreath
    R(g, x + 5, y + 5 + bob, 6, 7, C.skin); R(g, x + 9, y + 6 + bob, 2, 5, C.skinShade);
    R(g, x + 4, y + 3 + bob, 8, 3, C.hair); R(g, x + 4, y + 6 + bob, 2, 7, C.hair);
    for (let i = 0; i < 8; i += 2) P(g, x + 4 + i, y + 3 + bob, C.bough);
    P(g, x + 6, y + 8 + bob, C.outline);
    R(g, x + 6, y + 12 + bob, 4, 2, C.skin);
    // arm holding a laurel branch
    R(g, x, y + 15 + bob, 4, 2, C.skin);
    line(g, x - 1, y + 17 + bob, x - 5, y + 6 + bob, '#5A4632');
    [[-3, 8], [-5, 7], [-4, 10], [-2, 11], [-6, 9], [-4, 5]].forEach(([dx, dy]) => P(g, x + dx, y + dy + bob, C.bough));
    P(g, x - 5, y + 5 + bob, C.boughLight);
  }

  function drawAttendant(g, era) {
    // Archaic: a Delphian noble chosen by lot (Eur. Ion 414–416); Roman: a prophetes (Plut. De def. or. 438b)
    const x = 178, y = 146;
    const robe = era === 'archaic' ? '#8C6A9C' : '#D9D2C2', shade = era === 'archaic' ? '#6A4E78' : '#B5AD9C';
    R(g, x, y + 8, 8, 16, robe); R(g, x + 6, y + 8, 2, 16, shade);
    R(g, x + 2, y + 2, 5, 6, C.skin); R(g, x + 2, y + 1, 5, 2, '#5A5A5A');
    if (era === 'roman') for (let i = 0; i < 5; i += 2) P(g, x + 2 + i, y + 1, C.bough);
    R(g, x - 1, y + 10, 2, 6, C.skin);
  }

  /* ───────────── stop V: back home (one scene per story) ───────────── */
  function fig(g, x, y, mantle, shade, hair) {
    // a 5×10 townsperson, feet at (x+2, y+10)
    R(g, x + 1, y, 3, 1, hair || C.hair);
    R(g, x + 1, y + 1, 3, 2, C.skin);
    R(g, x, y + 3, 5, 5, mantle); R(g, x + 4, y + 3, 1, 5, shade);
    R(g, x + 1, y + 8, 1, 2, C.skinShade); R(g, x + 3, y + 8, 1, 2, C.skinShade);
  }
  function homeSky(g, look) {
    const band = 11;
    look.sky.forEach((col, i) => R(g, 0, i * band, W, band, col));
    for (let i = 1; i < look.sky.length; i++) dither(g, 0, i * band - 1, W, 2, look.sky[i - 1], look.sky[i]);
    R(g, 0, look.sky.length * band, W, H, look.sky[look.sky.length - 1]);
  }
  function hills(g, base, amp, col, seed) {
    for (let x = 0; x < W; x++) {
      const top = Math.round(base + amp * Math.sin(x / 37 + seed) + amp * 0.5 * Math.sin(x / 11 + seed * 2));
      R(g, x, top, 1, H - top, col);
    }
  }
  function trireme(g, x, y) {
    R(g, x, y, 34, 3, '#5A3E2A'); R(g, x + 2, y + 3, 30, 1, '#3E2A1C'); R(g, x - 3, y + 2, 4, 1, '#9C7530'); // hull and ram
    R(g, x + 31, y - 3, 2, 3, '#5A3E2A'); R(g, x + 30, y - 4, 3, 1, '#5A3E2A');                           // curved stern
    P(g, x + 3, y + 1, C.parchment); P(g, x + 4, y + 1, C.outline);                                        // painted eye
    for (let i = 0; i < 9; i++) line(g, x + 4 + i * 3, y + 3, x + 2 + i * 3, y + 7, '#2A2320');             // oars
    R(g, x + 15, y - 12, 1, 12, '#5A3E2A');                                                                 // mast
  }
  const HOME_ART = {
    athens: function (g, look) {
      homeSky(g, look);
      hills(g, 92, 4, look.far, 1);
      // the sea and the bay
      R(g, 0, 118, W, H - 118, '#4F8FA8');
      for (let y = 120; y < H; y += 3) for (let x = (y * 7) % 9; x < W; x += 14) R(g, x, y, 4, 1, '#6FA9BE');
      // the acropolis rock, with a temple and the old thorn hedge round its top (Hdt. 7.142)
      const rk = rng(5);
      for (let y = 86; y < 152; y++) {
        const k = (y - 86) / 66, x0 = Math.round(198 - k * 30 + (rk() < 0.3 ? 1 : 0)), x1 = Math.round(292 + k * 26);
        for (let x = x0; x < x1; x++) {
          const d = y - 86, rightSide = x > x1 - (x1 - x0) * 0.22;
          let col = rightSide ? '#857560' : '#A08F72';
          if (d < 2) col = '#BCAC8C';
          else if (y % 11 === 0 && rk() < 0.75) col = '#76684F';
          else if (rk() < 0.07) col = '#8C7C62';
          else if (x - x0 < 2) col = '#B5A485';
          P(g, x, y, col);
        }
      }
      for (let i = 0; i < 22; i++) { const y = 92 + Math.floor(rk() * 54), x = 200 + Math.floor(rk() * 90); line(g, x, y, x + (rk() < 0.5 ? -1 : 1), y + 3 + Math.floor(rk() * 5), '#6E614D'); }
      for (let i = 0; i < 30; i++) { const y = 110 + Math.floor(rk() * 40), side = rk() < 0.5, x = side ? 174 + Math.floor(rk() * 24) : 296 + Math.floor(rk() * 18); P(g, x, y, C.scrub); P(g, x + 1, y, C.scrubDark); }
      // the temple on top
      R(g, 222, 74, 44, 11, '#E6DEC8'); for (let x = 224; x < 264; x += 5) R(g, x, 75, 2, 10, '#CFC4A6');
      R(g, 220, 70, 48, 4, C.terracotta); R(g, 224, 67, 40, 3, C.terraDark);
      // the hedge along the rim
      for (let x = 198; x < 292; x += 2) { const y = 84 + (x % 4 ? 0 : -1); R(g, x, y, 2, 3, (x % 6) ? '#4E5A30' : '#6B7A4A'); if (x % 8 === 0) P(g, x, y - 1, '#7A6A3A'); }
      // the Pnyx: the hill where the citizens' assembly met
      for (let x = 70; x < W; x++) { const top = Math.round(150 + Math.sin(x / 30) * 3); R(g, x, top, 1, H - top, C.earth); if (x % 3 === 0) P(g, x, top, C.scrub); }
      // speaker's platform
      R(g, 112, 150, 22, 10, '#BFB394'); R(g, 112, 150, 22, 1, C.limestone); R(g, 112, 159, 22, 1, C.limeDark);
    },
    croesus: function (g, look) {
      homeSky(g, look);
      hills(g, 84, 6, look.far, 3);
      R(g, 0, 120, W, H - 120, C.earth);
      for (let i = 0; i < 200; i++) P(g, (i * 53) % W, 120 + (i * 29) % 80, i % 2 ? C.earthDark : C.scrub);
      // the river, running between Lydia and Persian territory
      for (let y = 112; y < H; y++) { const cx = Math.round(214 + (y - 112) * 0.35 + Math.sin(y / 9) * 3); R(g, cx - 6, y, 13, 1, '#4F8FA8'); P(g, cx - 2 + (y % 5), y, '#9CCBDB'); }
      // Sardis: Croesus's palace, with a golden roof
      R(g, 28, 104, 104, 40, '#D8CDB2'); for (let x = 32; x < 130; x += 8) R(g, x, 110, 3, 34, C.limestone);
      R(g, 24, 98, 112, 6, C.gold); R(g, 30, 94, 100, 4, C.goldDark); R(g, 24, 104, 112, 2, C.goldLight);
      R(g, 72, 124, 14, 20, '#3A3238');
      // Persian tents on the far bank
      [[258, 128], [280, 120], [300, 132], [272, 140], [298, 112]].forEach(([x, y], i) => {
        for (let j = 0; j < 9; j++) R(g, x - j, y + j, j * 2 + 1, 1, i % 2 ? '#C7B28A' : '#B79E72');
        R(g, x, y - 5, 1, 5, '#5A4632'); R(g, x + 1, y - 5, 4, 2, '#7A2E2E');
      });
    },
    glaucus: function (g, look) {
      homeSky(g, look);
      // Mount Taygetus behind Sparta
      for (let x = 0; x < W; x++) {
        const top = Math.round(60 + 20 * Math.abs(Math.sin(x / 47 + 0.6)) + 4 * Math.sin(x / 9));
        R(g, x, top, 1, H - top, (Math.floor(x / 47 + 0.6) % 2) ? '#6E7888' : '#7E8898');
        if (top < 70) R(g, x, top, 1, Math.max(1, 70 - top), '#DDE4EA');
      }
      for (let x = 0; x < W; x++) { const top = Math.round(96 + 6 * Math.sin(x / 23 + 1)); R(g, x, top, 1, H - top, '#8E98A6'); }
      R(g, 0, 128, W, H - 128, C.earth);
      for (let i = 0; i < 160; i++) P(g, (i * 61) % W, 128 + (i * 23) % 72, i % 2 ? C.earthDark : C.scrub);
      // the house of Glaucus
      R(g, 48, 112, 96, 52, '#D8CDB2'); R(g, 48, 112, 96, 2, '#E6DEC8'); R(g, 143, 112, 1, 52, C.limeDark);
      for (let i = 0; i < 52; i++) R(g, 44 + i, 112 - Math.round(i * 0.36), 1, Math.round(i * 0.36) + 1, i % 2 ? C.terracotta : C.terraDark);
      for (let i = 0; i < 52; i++) R(g, 148 - i, 112 - Math.round(i * 0.36), 1, Math.round(i * 0.36) + 1, i % 2 ? C.terracotta : C.terraDark);
      R(g, 88, 136, 16, 28, '#3A3238'); R(g, 62, 126, 10, 8, '#3A3238'); R(g, 120, 126, 10, 8, '#3A3238');
      R(g, 40, 164, 112, 2, C.limeDark);
    }
  };
  const homeCache = {};
  function buildHome(storyKey) {
    if (homeCache[storyKey]) return homeCache[storyKey];
    const c = buffer(), g = c.getContext('2d');
    (HOME_ART[storyKey] || HOME_ART.athens)(g, ERA_LOOK.archaic);
    homeCache[storyKey] = c;
    return c;
  }

  /* ───────────── runtime state ───────────── */
  let canvas, ctx, lightBuf, lightCtx, worldBuf, worldCtx, cb = {};
  const views = {};
  const S = {
    era: 'archaic', pet: 'polis', station: -1, view: 'ext', labels: true, hidden: false,
    cam: { z: 1, cx: W / 2, cy: H / 2 }, camSnap: true,
    story: 'athens', home: null, done: {}, asked: false, choice: undefined, overview: true,
    fade: 1, fadeFrom: null, fadeTo: 'ext', fadeStart: 0, choiceAt: -1e9,
    av: { x: NODES.spring[0], y: NODES.spring[1], path: [], dir: 1, walking: false, speed: 60 },
    fx: { splash: -1e9, goat: -1e9, speak: -1e9, tablet: -1e9, way: -1e9, plaque: -1e9 },
    particles: [], hover: null, hits: [], last: 0
  };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

  /* path finding on the node graph */
  function route(from, to) {
    const adj = {};
    EDGES.forEach(([a, b]) => { (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); });
    const prev = { [from]: null }, q = [from];
    while (q.length) { const n = q.shift(); if (n === to) break; (adj[n] || []).forEach((m) => { if (!(m in prev)) { prev[m] = n; q.push(m); } }); }
    const out = []; let n = to;
    while (n) { out.unshift(n); n = prev[n]; }
    return out;
  }
  function nearestNode(x, y) {
    let best = null, bd = 1e9;
    Object.keys(NODES).forEach((k) => { const [nx, ny] = NODES[k]; const d = (nx - x) ** 2 + (ny - y) ** 2; if (d < bd) { bd = d; best = k; } });
    return best;
  }
  // the dotted route between consecutive stops, as point lists
  const ROUTE = [];
  function buildLegs() {
    for (let i = 0; i < STATION_NODE.length - 1; i++) {
      const pts = route(STATION_NODE[i], STATION_NODE[i + 1]).map((n) => NODES[n]);
      const dots = [];
      for (let k = 0; k < pts.length - 1; k++) {
        const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], len = Math.hypot(x1 - x0, y1 - y0);
        for (let d = 0; d < len; d += 4) dots.push([x0 + (x1 - x0) * d / len, y0 + (y1 - y0) * d / len]);
      }
      ROUTE.push(dots);
    }
  }

  /* ───────────── public API ───────────── */
  function init(el, callbacks) {
    canvas = el; ctx = canvas.getContext('2d');
    canvas.width = W; canvas.height = H;
    ctx.imageSmoothingEnabled = false;
    ['ext', 'int', 'home'].forEach((v) => { const b = buffer(); views[v] = { buf: b, g: b.getContext('2d', { willReadFrequently: true }) }; });
    lightBuf = buffer(W / 4, H / 4); lightCtx = lightBuf.getContext('2d');
    worldBuf = buffer(); worldCtx = worldBuf.getContext('2d');
    buildLegs();
    cb = callbacks || {};
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', () => { S.hover = null; canvas.style.cursor = 'default'; cb.onHover && cb.onHover(null); });
    canvas.addEventListener('click', onClick);
    requestAnimationFrame(frame);
  }

  function setEra(era) { S.era = era; }
  function setPetitioner(p) { S.pet = p; }
  function setLabels(on) { S.labels = on; }
  function setHidden(on) { S.hidden = !!on; }
  function setState(o) {
    if (o.choice !== S.choice && o.choice !== undefined) S.choiceAt = performance.now();
    if (o.story !== S.story) S.choiceAt = -1e9;
    Object.assign(S, o);
  }

  /* i: 0–4 a stop; -1 the start overview; -2 the closing overview */
  function goToStation(i, instant) {
    const prevStation = S.station;
    S.station = i;
    const wantView = i === 3 ? 'int' : i === 4 ? 'home' : 'ext';
    const node = i >= 0 ? STATION_NODE[i] : i === -1 ? 'spring' : 'exit';
    if (instant) {
      const [x, y] = NODES[i === 4 ? 'agora' : node];
      S.av.x = x; S.av.y = y; S.av.path = []; S.av.walking = false; S.av.dir = i === 4 ? 1 : -1;
      S.view = wantView; S.fade = 1; S.fadeFrom = null; S.pendingView = null; S.camSnap = true;
      return;
    }
    if (S.view !== 'ext' && wantView !== S.view) {
      // leaving the adyton or home: cut back to the map at the right place, then walk
      fadeTo('ext');
      const d = NODES[S.view === 'int' ? 'door' : 'agora']; S.av.x = d[0]; S.av.y = d[1];
    }
    const start = nearestNode(S.av.x, S.av.y);
    const nodes = route(start, node).map((n) => NODES[n]);
    S.av.path = nodes;
    let len = 0, px = S.av.x, py = S.av.y;
    nodes.forEach(([x, y]) => { len += Math.hypot(x - px, y - py); px = x; py = y; });
    S.av.speed = Math.max(70, len / 2.0);
    S.av.walking = nodes.length > 0;
    S.pendingView = wantView;
    if (prevStation === i && wantView === S.view) S.pendingView = null;
    if (!S.av.walking && wantView !== S.view) fadeTo(wantView);
  }

  function fadeTo(view) {
    if (S.view === view && !S.fadeFrom) return;
    S.fadeFrom = S.view; S.fadeTo = view; S.view = view; S.fadeStart = performance.now(); S.fade = 0;
  }

  function trigger(kind) {
    const now = performance.now();
    if (kind === 'spring') { S.fx.splash = now; for (let i = 0; i < 24; i++) S.particles.push({ x: 287 + (Math.random() * 12 - 6), y: 153, vx: Math.random() * 30 - 15, vy: -20 - Math.random() * 30, life: 0.9, col: C.waterLight, g: 80, view: 'ext' }); }
    if (kind === 'way') { S.fx.way = now; }
    if (kind === 'pronaos') { S.fx.plaque = now; }
    if (kind === 'goat') { S.fx.goat = now; for (let i = 0; i < 14; i++) S.particles.push({ x: 242 + Math.random() * 6, y: 110, vx: Math.random() * 10 - 5, vy: 10 + Math.random() * 20, life: 0.6, col: C.waterLight, g: 60, view: 'ext' }); }
    if (kind === 'adyton') { S.fx.speak = now; }
    if (kind === 'agora') { S.fx.tablet = now; }
  }

  /* a still portrait of the petitioner for the page (not the canvas) */
  function drawPortrait(el, kind, scale) {
    if (!el) return;
    scale = scale || 2;
    el.width = 16 * scale; el.height = 24 * scale;
    el.style.width = el.width + 'px'; el.style.height = el.height + 'px';
    const g = el.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, el.width, el.height);
    g.drawImage(petitionerSprite(kind, 0, false), 0, 0, el.width, el.height);
  }

  /* ───────────── input ───────────── */
  function toLogical(e) {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
  }
  function hitAt(x, y) {
    for (let i = S.hits.length - 1; i >= 0; i--) { const h = S.hits[i]; if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) return h; }
    return null;
  }
  function onMove(e) {
    const [x, y] = toLogical(e);
    const h = hitAt(x, y);
    S.hover = h;
    canvas.style.cursor = h ? 'pointer' : 'default';
    cb.onHover && cb.onHover(h, e.clientX, e.clientY);
  }
  function onClick(e) {
    const [x, y] = toLogical(e);
    const h = hitAt(x, y);
    if (!h) return;
    if (h.kind === 'station') cb.onStation && cb.onStation(h.station);
    else if (h.source) cb.onSource && cb.onSource(h.source);
  }

  /* ───────────── frame ───────────── */
  function frame(now) {
    const dt = Math.min(0.05, S.last ? (now - S.last) / 1000 : 0);
    S.last = now;
    update(dt, now);
    S.hits = [];
    if (S.fadeFrom !== null) {
      S.fade = Math.min(1, (now - S.fadeStart) / 750);
      const A = views[S.fadeFrom], B = views[S.fadeTo];
      renderView(S.fadeFrom, now, A.g, false);
      renderView(S.fadeTo, now, B.g, true);
      const a = A.g.getImageData(0, 0, W, H), b = B.g.getImageData(0, 0, W, H);
      const ad = a.data, bd = b.data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (BAYER[(y & 3) * 4 + (x & 3)] < S.fade) { const i = (y * W + x) * 4; ad[i] = bd[i]; ad[i + 1] = bd[i + 1]; ad[i + 2] = bd[i + 2]; }
      }
      ctx.putImageData(a, 0, 0);
      if (S.fade >= 1) S.fadeFrom = null;
    } else {
      const V = views[S.view];
      renderView(S.view, now, V.g, true);
      ctx.drawImage(V.buf, 0, 0);
    }
    requestAnimationFrame(frame);
  }

  function update(dt, now) {
    const av = S.av;
    // ease the camera toward where it should be
    const ct = camTarget(), cam = S.cam, k = S.camSnap ? 1 : Math.min(1, dt * 3.2);
    cam.z += (ct.z - cam.z) * k; cam.cx += (ct.cx - cam.cx) * k; cam.cy += (ct.cy - cam.cy) * k;
    if (Math.abs(ct.z - cam.z) < 0.004) { cam.z = ct.z; }
    if (Math.abs(ct.cx - cam.cx) < 0.05) cam.cx = ct.cx;
    if (Math.abs(ct.cy - cam.cy) < 0.05) cam.cy = ct.cy;
    S.camSnap = false;
    if (av.walking && av.path.length) {
      const [tx, ty] = av.path[0];
      const dx = tx - av.x, dy = ty - av.y, d = Math.hypot(dx, dy), step = av.speed * dt;
      if (Math.abs(dx) > 0.5) av.dir = dx > 0 ? 1 : -1;
      if (d <= step) { av.x = tx; av.y = ty; av.path.shift(); }
      else { av.x += dx / d * step; av.y += dy / d * step; }
      if (!av.path.length) {
        av.walking = false;
        if (S.pendingView && S.pendingView !== S.view) fadeTo(S.pendingView);
        S.pendingView = null;
      }
    }
    // ambient particles
    if (S.view === 'ext' || S.fadeFrom) {
      if (Math.random() < 0.5) S.particles.push({ x: 244 + Math.random() * 4, y: 120, vx: Math.random() * 4 - 2 + 3, vy: -8 - Math.random() * 6, life: 2.2, col: 'smoke', g: 0, view: 'ext' });
    }
    if (S.view === 'int' || S.fadeFrom) {
      const speaking = now - S.fx.speak < 4000;
      const rate = speaking ? 0.9 : 0.35;
      if (Math.random() < rate) S.particles.push({ x: 110 + Math.random() * 22, y: 169, vx: Math.random() * 6 - 3, vy: -10 - Math.random() * (speaking ? 22 : 10), life: 2.6, col: 'vapor', g: 0, view: 'int' });
      if (Math.random() < 0.3) S.particles.push({ x: 97 + Math.random() * 4, y: 163, vx: Math.random() * 4 - 2, vy: -9 - Math.random() * 6, life: 2.0, col: 'smoke', g: 0, view: 'int' });
    }
    if ((S.view === 'home' || S.fadeFrom) && S.story === 'croesus' && S.choice === 0 && now - S.choiceAt > 4500) {
      if (Math.random() < 0.6) S.particles.push({ x: 40 + Math.random() * 80, y: 96, vx: Math.random() * 4 - 2 + 2, vy: -8 - Math.random() * 8, life: 3, col: 'darksmoke', g: 0, view: 'home' });
    }
    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.vy += (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.col === 'vapor' || p.col === 'smoke' || p.col === 'darksmoke') p.vx += Math.sin((now / 400) + p.y / 9) * 3 * dt;
      if (p.life <= 0) S.particles.splice(i, 1);
    }
    if (S.particles.length > 500) S.particles.splice(0, S.particles.length - 500);
  }

  function particleColor(p) {
    if (p.col === 'smoke') return p.life > 1.2 ? 'rgba(200,196,190,0.55)' : 'rgba(170,166,162,0.35)';
    if (p.col === 'darksmoke') return p.life > 1.5 ? 'rgba(60,52,56,0.75)' : 'rgba(90,84,86,0.45)';
    if (p.col === 'vapor') return p.life > 1.6 ? 'rgba(214,226,214,0.45)' : 'rgba(190,206,196,0.25)';
    return p.col;
  }

  function renderView(view, now, g, interactive) {
    if (view === 'ext') renderExterior(g, now, interactive);
    else if (view === 'int') renderInterior(g, now, interactive);
    else renderHome(g, now, interactive);
  }

  /* ───────────── shared drawing aids ───────────── */
  function label(g, text, x, y, opts) {
    opts = opts || {};
    const w = PF.measure(text, 1);
    let lx = opts.align === 'left' ? Math.round(x) : opts.align === 'right' ? Math.round(x - w) : Math.round(x - w / 2);
    let ly = Math.round(y);
    lx = Math.max(3, Math.min(W - w - 3, lx));
    if (opts.box) R(g, lx - 2, ly - 2, w + 4, 11, opts.bg || 'rgba(25,22,29,0.84)');
    PF.draw(g, text, lx, ly, opts.color || C.parchment, 1, opts.box ? null : 'rgba(25,22,29,0.85)');
    return [lx - 2, ly - 2, w + 4, 11];
  }
  function outline(g, h, col) { R(g, h.x, h.y, h.w, 1, col); R(g, h.x, h.y + h.h - 1, h.w, 1, col); R(g, h.x, h.y, 1, h.h, col); R(g, h.x + h.w - 1, h.y, 1, h.h, col); }
  // a small four-point twinkle that marks something clickable
  function sparkle(g, x, y, now, seed) {
    const ph = ((now / 1000) * 1.4 + seed * 0.37) % 1.6;
    if (ph > 1) return;
    const k = ph < 0.5 ? ph * 2 : (1 - ph) * 2, r = k > 0.66 ? 2 : k > 0.33 ? 1 : 0;
    P(g, x, y, '#FFF6D6');
    for (let i = 1; i <= r; i++) { P(g, x - i, y, C.goldLight); P(g, x + i, y, C.goldLight); P(g, x, y - i, C.goldLight); P(g, x, y + i, C.goldLight); }
  }
  // hotspots: hover shows a label; the ones for the current stop sparkle
  function hotspots(g, list, now, interactive) {
    list.forEach((m, i) => {
      if (interactive) S.hits.unshift(Object.assign({ kind: 'monument' }, m));
      if (m.spark) sparkle(g, m.x + m.w - 2, m.y + 1, now, i);
    });
    if (S.hover && S.hover.kind === 'monument' && list.some((m) => m.label === S.hover.label)) outline(g, S.hover, C.gold);
  }
  function youArrow(g, x, y, now, z) {
    if (S.av.walking || x > W - 4) return;
    z = z || 1;
    const b = Math.round(Math.sin(now / 200)), left = x > 160, yy = Math.round(y - 20 * z);
    if (left) {
      const ax = x - 9 + b; P(g, ax, yy + 3, C.gold); R(g, ax - 1, yy + 2, 1, 3, C.gold); R(g, ax - 2, yy + 1, 1, 5, C.gold);
      label(g, 'YOU', ax - 4, yy, { align: 'right', color: C.goldLight });
    } else {
      const ax = x + 9 - b; P(g, ax, yy + 3, C.gold); R(g, ax + 1, yy + 2, 1, 3, C.gold); R(g, ax + 2, yy + 1, 1, 5, C.gold);
      label(g, 'YOU', ax + 5, yy, { align: 'left', color: C.goldLight });
    }
  }
  // the title of the current picture, top left
  function title(g, text) { label(g, text, 4, 5, { box: true, align: 'left', color: C.goldLight, bg: 'rgba(25,22,29,0.78)' }); }

  /* the camera: pulled back while walking, 2× on a stop once you arrive (stops I–III) */
  const CAM = [[262, 142], [108, 152], [222, 96]];
  function camTarget() {
    const st = S.station;
    if (S.view === 'ext' && st >= 0 && st <= 2 && !S.av.walking && !S.pendingView) return { z: 2, cx: CAM[st][0], cy: CAM[st][1] };
    return { z: 1, cx: W / 2, cy: H / 2 };
  }
  function camRegion() {
    const z = S.cam.z, sw = W / z, sh = H / z;
    let sx = Math.max(0, Math.min(W - sw, S.cam.cx - sw / 2)), sy = Math.max(0, Math.min(H - sh, S.cam.cy - sh / 2));
    sx = Math.round(sx * z) / z; sy = Math.round(sy * z) / z;
    return { z, sx, sy, sw, sh };
  }

  function renderExterior(g, now, interactive) {
    const look = ERA_LOOK[S.era];
    const wg = worldCtx;                       // the world, drawn at 1:1 …
    wg.drawImage(buildExterior(S.era), 0, 0);
    const t = now / 1000, st = S.station;
    // clouds
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 97 + t * (3 + i)) % (W + 60)) - 30, cy = 10 + i * 7;
      R(wg, cx, cy, 22, 3, look.cloud); R(wg, cx + 4, cy - 2, 12, 2, look.cloud); R(wg, cx + 2, cy + 3, 18, 1, look.cloudShade);
    }
    // the two eagles of the omphalos myth (Strabo 9.3.6), approaching from west and east
    const phase = (t / 9) % 1;
    const e1 = 20 + phase * 130, e2 = 300 - phase * 130, ey = 26 + Math.sin(t * 2) * 2;
    [[e1, ey], [e2, ey + 3]].forEach(([x, y]) => { const f = Math.floor(t * 4) % 2; P(wg, x, y, '#2B2A30'); P(wg, x - 1, y - f, '#2B2A30'); P(wg, x + 1, y - f, '#2B2A30'); P(wg, x - 2, y - 1 + f, '#2B2A30'); P(wg, x + 2, y - 1 + f, '#2B2A30'); });
    // Castalia water: falling drops and ripples
    for (let i = 0; i < 3; i++) { const fy = 145 + ((t * 30 + i * 3) % 7); P(wg, 286, fy, C.waterLight); }
    for (let i = 0; i < 6; i++) {
      const rx = 279 + ((Math.floor(t * 6) + i * 5) % 18);
      P(wg, rx, 152 + (i % 3), C.waterLight);
      P(wg, 279 + ((i * 7 + Math.floor(t * 3)) % 18), 153 + (i % 2), C.water);
    }
    // the route: walked legs solid, the next leg marching, later legs faint
    ROUTE.forEach((dots, i) => {
      const walked = st > i || st === -2, next = st === i || (st === -1 && i === 0);
      dots.forEach(([x, y], k) => {
        if (walked) { if (k % 2 === 0) P(wg, x, y, C.gold); }
        else if (next) { if ((k + Math.floor(t * 6)) % 3 === 0) { P(wg, x, y, C.goldLight); P(wg, x + 1, y, C.gold); } }
        else if (k % 3 === 0) P(wg, x, y, 'rgba(212,168,75,0.55)');
      });
    });
    S.particles.forEach((p) => { if (p.view === 'ext') P(wg, p.x, p.y, particleColor(p)); });
    // the sacrificial animal at the altar
    if (st === 2) drawGoat(wg, 241, 113, now - S.fx.goat < 2200);
    // monuments (all hoverable; the current stop's ones sparkle)
    const mons = [
      { x: 272, y: 140, w: 30, h: 19, label: 'Castalia, the spring (Paus. 10.8.9)', source: 'paus-10.8.9', st: 0 },
      { x: 54, y: 154, w: 24, h: 24, label: 'Athenian treasury (Paus. 10.11.5)', source: 'paus-10.11.5', st: 1 },
      { x: 116, y: 160, w: 17, h: 18, label: 'Theban treasury, built after 371 BCE (Paus. 10.11.5)', source: 'paus-10.11.5', st: 1 },
      { x: 148, y: 128, w: 21, h: 18, label: 'Corinthian treasury, where Croesus\'s gold was later kept (Paus. 10.13.5)', source: 'paus-10.13.5', st: 1 },
      { x: 100, y: 137, w: 12, h: 9, label: 'The Sibyl\'s rock (Paus. 10.12.1)', source: 'paus-10.12.1', st: 1 },
      { x: 112, y: 88, w: 116, h: 40, label: 'Temple of Apollo (Paus. 10.5.9–13)', source: 'paus-10.5.9', st: 2 },
      { x: 239, y: 110, w: 14, h: 18, label: 'Altar: the test of the sacrificial animal (Plut. De def. or. 435b–c)', source: 'def-435c', st: 2 },
      { x: 254, y: 121, w: 7, h: 7, label: 'Croesus\'s silver bowl (Hdt. 1.51.2)', source: 'hdt-1.51', st: 2 }
    ];
    mons.forEach((m, i) => { if (m.st === st) sparkle(wg, m.x + m.w - 2, m.y + 1, now, i); });
    // stop II: the treasuries in the story, picked out once you look
    const picks = [];
    if (st === 1 && S.done.way) {
      picks.push([mons[1], 'ATHENIAN TREASURY', 66, 145], [mons[2], 'THEBAN TREASURY (LATER)', 140, 186]);
      if (S.story === 'croesus') picks.push([mons[3], 'CORINTHIAN TREASURY', 158, 120]);
      const blink = now - S.fx.way < 2400 && Math.floor(now / 250) % 2 === 0;
      if (!blink) picks.forEach(([m]) => outline(wg, m, C.goldLight));
    }
    if (!S.hidden && st !== -2) drawAvatar(wg, now);

    // … then framed by the camera, and the labels drawn on top at a readable size
    const cam = camRegion(), z = cam.z;
    const T = (x, y) => [(x - cam.sx) * z, (y - cam.sy) * z];
    const TR = (m) => { const [x, y] = T(m.x, m.y); return { x, y, w: m.w * z, h: m.h * z }; };
    g.imageSmoothingEnabled = false;
    g.drawImage(worldBuf, cam.sx, cam.sy, cam.sw, cam.sh, 0, 0, W, H);

    if (interactive) mons.forEach((m) => S.hits.unshift(Object.assign({ kind: 'monument' }, m, TR(m))));
    if (S.hover && S.hover.kind === 'monument') outline(g, S.hover, C.gold);
    picks.forEach(([, txt, lx, ly]) => { const [x, y] = T(lx, ly); label(g, txt, x, y, { box: true, color: C.goldLight }); });
    if (st === 2) { const [x, y] = T(256, 112); label(g, 'ALTAR', x, y, { box: true, align: 'left', color: C.goldLight }); }
    // the maxims in the porch, once you look up at them
    if (st === 2 && S.done.pronaos && now - S.fx.plaque > 80) {
      const txt = 'ΓΝΩΘΙ ΣΕΑΥΤΟΝ · ΜΗΔΕΝ ΑΓΑΝ', w = PF.measure(txt, 1), px = 176;
      R(g, px - w / 2 - 4, 22, w + 8, 12, '#E9E1CB'); R(g, px - w / 2 - 4, 33, w + 8, 1, C.limeDark); R(g, px - w / 2 - 4, 22, w + 8, 1, '#F7F2E4');
      PF.draw(g, txt, px - w / 2, 25, C.ink);
      label(g, 'KNOW THYSELF · NOTHING IN EXCESS', px, 38, { box: true, color: C.goldLight });
    }
    if (!S.hidden && st >= -1 && st <= 1) { const [x, y] = T(S.av.x, S.av.y); youArrow(g, Math.round(x), Math.round(y), now, z); }
    // stop markers with their names
    MARKERS.forEach(([mx, my, side], i) => {
      const active = st === i, done = st === -2 || st > i;
      const num = ['I', 'II', 'III', 'IV', 'V'][i];
      const [sx0, sy0] = T(mx, my);
      if (sx0 < -10 || sx0 > W + 10 || sy0 < -10 || sy0 > H + 10) return;
      const bob = active ? Math.round(Math.sin(t * 4)) : 0, y = Math.round(sy0) + bob;
      const nw = PF.measure(num, 1) + 6, x0 = Math.round(sx0 - nw / 2);
      R(g, x0, y - 5, nw, 11, active ? C.gold : done ? '#3E3526' : C.shadow);
      R(g, x0 + 1, y - 6, nw - 2, 1, active ? C.goldLight : C.shadow3); R(g, x0 + 1, y + 6, nw - 2, 1, active ? C.goldDark : '#0E0C11');
      PF.draw(g, num, x0 + 3, y - 3, active ? C.ink : done ? C.goldLight : C.parchment);
      const name = i === 4 && S.home ? 'TO ' + S.home.marker : MARKER_NAMES[i];
      if (st < 0 || active) {
        const nx = side === 'l' ? x0 - 3 : x0 + nw + 3;
        label(g, name, nx, y - 3, { box: true, align: side === 'l' ? 'right' : 'left', color: active ? C.goldLight : C.parchment });
      }
      if (S.hover && S.hover.kind === 'station' && S.hover.station === i && !active) { R(g, x0 - 1, y - 7, nw + 2, 1, C.gold); R(g, x0 - 1, y + 7, nw + 2, 1, C.gold); }
      if (interactive) S.hits.push({ kind: 'station', station: i, x: x0 - 2, y: y - 8, w: nw + 4, h: 16, label: 'Stop ' + num + ': ' + DELPHI.STATIONS[i].name });
    });
    if (S.labels) title(g, st >= 0 ? DELPHI.STATIONS[st].pixel : st === -1 ? 'DELPHI · THE SANCTUARY OF APOLLO' : 'DELPHI · YOUR WHOLE ROUTE');
  }

  function drawAvatar(g, now) {
    const av = S.av;
    const frameIdx = av.walking ? 1 + (Math.floor(now / 160) % 2) : 0;
    const spr = petitionerSprite(S.pet, frameIdx, av.dir < 0);
    R(g, av.x - 5, av.y - 1, 10, 2, 'rgba(25,22,29,0.35)');
    g.drawImage(spr, Math.round(av.x - 8), Math.round(av.y - 24));
  }

  function renderInterior(g, now, interactive) {
    g.drawImage(buildInterior(S.era), 0, 0);
    const t = now / 1000;
    const speaking = now - S.fx.speak < 4000;
    drawAttendant(g, S.era);
    drawPythia(g, now, speaking);
    // you, seated in the consultants' room, facing the adyton
    g.drawImage(petitionerSprite(S.pet, 0, true), 252, 126);
    S.particles.forEach((p) => { if (p.view === 'int') P(g, p.x, p.y, particleColor(p)); });
    // speech: small pulses travelling from the Pythia toward you
    if (speaking) {
      const k = (now - S.fx.speak) / 4000;
      for (let i = 0; i < 4; i++) {
        const u = ((k * 3 + i * 0.25) % 1);
        const x = 130 + u * 120, y = 116 - Math.sin(u * Math.PI) * 14;
        if (x < 198 || x > 205) { P(g, x, y, C.goldLight); P(g, x + 1, y, C.gold); }
      }
    }
    // lighting: a low-resolution light map, multiplied over the scene
    const L = lightCtx, lw = W / 4, lh = H / 4;
    L.globalCompositeOperation = 'source-over';
    L.fillStyle = '#6a5a72'; L.fillRect(0, 0, lw, lh);
    L.globalCompositeOperation = 'lighter';
    const lights = [[36, 96, 17], [186, 92, 16], [300, 98, 15], [228, 98, 14], [99, 162, 9], [121, 122, speaking ? 15 : 11], [160, 120, 8], [262, 138, 8]];
    lights.forEach(([x, y, r], i) => {
      const flick = r + Math.sin(t * (7 + i) + i * 2) * 0.9 + (Math.random() - 0.5) * 0.6;
      const gr = L.createRadialGradient(x / 4, y / 4, 0, x / 4, y / 4, flick);
      gr.addColorStop(0, 'rgba(255,190,120,0.95)');
      gr.addColorStop(0.45, 'rgba(200,120,70,0.55)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      L.fillStyle = gr; L.fillRect(0, 0, lw, lh);
    });
    g.save();
    g.imageSmoothingEnabled = false;
    g.globalCompositeOperation = 'multiply';
    g.drawImage(lightBuf, 0, 0, W, H);
    g.restore();
    // flames drawn after lighting so they stay bright
    [[36, 96], [186, 92], [300, 98], [228, 98]].forEach(([x, y], i) => {
      const f = Math.floor(t * 10 + i) % 3;
      P(g, x, y - 1 - f, '#FFE9A8'); P(g, x, y, '#FFC85A'); P(g, x - 1, y + 1, '#F08A3A'); P(g, x + 1, y + 1, '#F08A3A'); P(g, x, y + 1, '#FFD77A');
      if (f === 1) P(g, x + 1, y - 1, '#F08A3A');
    });
    [[96, 163], [98, 163], [100, 163]].forEach(([x, y], i) => P(g, x, y, (Math.floor(t * 8) + i) % 2 ? '#F08A3A' : '#FFC85A'));
    const spots = [
      { x: 104, y: 100, w: 20, h: 26, label: 'The Pythia: “all these are the woman\'s” (Plut. De Pyth. or. 397c)', source: 'pyth-397c', spark: true },
      { x: 108, y: 126, w: 27, h: 44, label: 'The tripod over the opening (Strabo 9.3.5)', source: 'strabo-9.3.5', spark: true },
      { x: 64, y: 146, w: 24, h: 26, label: 'Omphalos, the “navel” stone (Strabo 9.3.6)', source: 'strabo-9.3.6', spark: true },
      { x: 106, y: 166, w: 30, h: 8, label: 'Breath from a cave? (Plut. De def. or. 432d–e)', source: 'def-432d' },
      { x: 92, y: 160, w: 12, h: 10, label: 'Laurel and barley meal burnt (Plut. De Pyth. or. 397a)', source: 'pyth-397a' },
      { x: 148, y: 90, w: 24, h: 70, label: 'Golden statue of Apollo (Paus. 10.24.5)', source: 'paus-10.24.5', spark: true },
      { x: 174, y: 144, w: 14, h: 26, label: S.era === 'archaic' ? 'Delphian noble chosen by lot (Eur. Ion 414–416)' : 'Prophetes, “oracle-interpreter” (Plut. De def. or. 438a–c)', source: S.era === 'archaic' ? 'eur-ion-414' : 'def-438a', spark: true },
      { x: 240, y: 122, w: 30, h: 30, label: 'The room where those consulting the god wait (Plut. De def. or. 437c)', source: 'def-437c', spark: true }
    ];
    hotspots(g, spots, now, interactive);
    if (S.labels) {
      title(g, 'IV. THE ADYTON · INSIDE THE TEMPLE');
      label(g, 'THE ADYTON', 100, 60, { color: C.goldLight });
      label(g, 'WAITING ROOM', 262, 60, { color: C.goldLight });
      label(g, 'PYTHIA', 118, 94, {});
      label(g, 'OMPHALOS', 70, 176, {});
      label(g, 'TRIPOD', 126, 176, {});
      label(g, 'APOLLO', 160, 82, {});
      label(g, S.era === 'archaic' ? 'DELPHIAN' : 'PROPHETES', 190, 138, {});
      label(g, 'YOU', 260, 116, { color: C.goldLight });
    }
  }

  function renderHome(g, now, interactive) {
    g.drawImage(buildHome(S.story), 0, 0);
    const t = now / 1000, ch = S.choice, since = (now - S.choiceAt) / 1000;
    const pulse = Math.floor(now / 300) % 2 === 0;
    let spots = [];
    if (S.story === 'athens') {
      // the fleet in the bay
      [[16, 140], [58, 152], [24, 170]].forEach(([x, y], i) => trireme(g, x, y + Math.round(Math.sin(t * 1.5 + i))));
      // the assembly listening to the speaker
      const cols = [['#3D5A80', '#2C4262'], ['#7A5A3A', '#5C4229'], ['#6B3A6B', '#4E2850'], ['#5A6A4A', '#44513A'], ['#8C6A5C', '#6E5246']];
      for (let i = 0; i < 18; i++) { const [m, sh] = cols[i % 5]; fig(g, 140 + (i % 9) * 10 + (i > 8 ? 5 : 0), 141 + (i > 8 ? 9 : 0), m, sh, i % 3 ? C.hair : '#8A8A8A'); }
      fig(g, 120, 140, '#E6DEC8', '#BFB394', '#8A8A8A');           // the speaker on the platform
      if (ch === 1) { R(g, 115, 144, 5, 1, C.skin); P(g, 114, 143, C.skin); }  // pointing to the ships
      g.drawImage(petitionerSprite(S.pet, 0, true), 100, 164);
      label(g, 'THE ASSEMBLY', 184, 166, { box: true });
      label(g, 'YOU', 108, 190, { color: C.goldLight });
      const hedge = { x: 194, y: 80, w: 100, h: 10, label: '“Fenced by a thorn hedge” (Hdt. 7.142)', source: 'hdt-7.142' };
      const ships = { x: 10, y: 126, w: 82, h: 56, label: 'The fleet (Hdt. 7.143)', source: 'hdt-7.143' };
      const ask = ch === undefined;
      if (ask || ch === 0) { if (ch === 0 && pulse) outline(g, hedge, C.goldLight); label(g, ask ? 'A HEDGE?' : 'THE WALL: A HEDGE', 243, 106, { box: true, color: C.goldLight }); }
      if (ask || ch === 1) { if (ch === 1 && pulse) outline(g, ships, C.goldLight); label(g, ask ? 'SHIPS?' : 'THE WALL: SHIPS', 52, 116, { box: true, color: C.goldLight }); }
      spots = [hedge, ships,
        { x: 116, y: 136, w: 16, h: 24, label: 'Themistocles reads the oracle closely (Hdt. 7.143)', source: 'hdt-7.143' },
        { x: 138, y: 138, w: 96, h: 22, label: 'The people debate the answer (Hdt. 7.142)', source: 'hdt-7.142' }];
    } else if (S.story === 'croesus') {
      g.drawImage(petitionerSprite(S.pet, 0, true), 104, 140);   // you, the envoy, back with the answer
      label(g, 'YOU', 112, 168, { box: true, color: C.goldLight });
      g.drawImage(petitionerSprite('royal', 0, false), 58, 140); // Croesus, crowned
      R(g, 63, 138, 6, 2, C.gold); P(g, 63, 137, C.gold); P(g, 66, 137, C.goldLight); P(g, 68, 137, C.gold);
      label(g, 'KING CROESUS', 64, 168, { box: true });
      label(g, 'THE PALACE', 80, 84, { box: true, color: C.goldLight });
      label(g, 'PERSIANS', 280, 98, { box: true, color: C.goldLight });
      if (ch === 0) {
        // the army marches east across the river
        const n = 10, go = Math.min(1, since / 4);
        for (let i = 0; i < n; i++) {
          const k = Math.max(0, go * 1.4 - i * 0.04), x = 110 + k * 140 - i * 7, y = 160 + (i % 3) * 5;
          if (x < 260) { fig(g, x, y, '#8C3A2E', '#6E2C22', '#5A5A5A'); R(g, x + 5, y - 3, 1, 8, '#8A8A8A'); }
        }
        if (since > 4.5) label(g, 'SARDIS FALLS TO CYRUS', 80, 70, { box: true, color: '#F08A3A' });
      } else if (ch === 1) {
        const x = 92 - Math.min(80, since * 25);
        fig(g, x, 176, '#3D5A80', '#2C4262');
        label(g, 'ASKING DELPHI AGAIN', 8, 190, { box: true, color: C.goldLight, align: 'left' });
      } else {
        label(g, 'INVADE?', 214, 150, { box: true, color: C.goldLight });
      }
      spots = [
        { x: 24, y: 92, w: 112, h: 52, label: 'Sardis, where the answer was carried (Hdt. 1.91)', source: 'hdt-1.91' },
        { x: 248, y: 104, w: 70, h: 46, label: 'Persian territory: “a great empire” (Hdt. 1.53)', source: 'hdt-1.53' }];
      S.particles.forEach((p) => { if (p.view === 'home') P(g, p.x, p.y, particleColor(p)); });
    } else {
      // Glaucus at his door, the money, and the Milesian's sons
      g.drawImage(petitionerSprite('private', 0, false), 72, 140);
      label(g, 'GLAUCUS', 80, 168, { box: true });
      const back = ch !== undefined, k = back ? Math.min(1, since / 2.5) : 0;
      const cx = Math.round(112 + k * 104), cy = 174;
      R(g, cx, cy, 12, 8, '#7A5A3A'); R(g, cx, cy, 12, 2, '#9C7530'); R(g, cx + 5, cy + 3, 2, 2, C.gold);
      if (pulse || ch === undefined) { P(g, cx + 2, cy - 1, C.goldLight); P(g, cx + 8, cy - 1, C.goldLight); }
      g.drawImage(petitionerSprite('milesian', 0, true), 226, 142);
      g.drawImage(petitionerSprite('milesian', 0, true), 244, 144);
      label(g, 'THE MONEY', cx + 6, 186, { box: true, color: C.goldLight });
      label(g, 'THE MILESIANS', 244, 132, { box: true });
      if (ch !== undefined && since > 3) {
        const a = Math.min(0.6, (since - 3) / 4);
        g.fillStyle = 'rgba(25,22,29,' + a + ')';
        g.fillRect(48, 112, 96, 52);
        for (let i = 0; i < 52; i++) { const h = Math.round(i * 0.36) + 1; g.fillRect(44 + i, 112 - h + 1, 1, h); g.fillRect(148 - i, 112 - h + 1, 1, h); }
        if (since > 5) label(g, 'NO DESCENDANT LEFT', 96, 96, { box: true, color: '#F08A3A' });
      }
      spots = [
        { x: cx - 2, y: cy - 2, w: 16, h: 12, label: 'The money left in his care (Hdt. 6.86γ)', source: 'hdt-6.86c' },
        { x: 224, y: 140, w: 38, h: 28, label: 'The Milesian\'s sons, come to reclaim it (Hdt. 6.86δ)', source: 'hdt-6.86d' },
        { x: 44, y: 92, w: 106, h: 74, label: 'The house of Glaucus: “no descendant” (Hdt. 6.86δ)', source: 'hdt-6.86d' }];
    }
    spots.forEach((m) => { m.spark = true; });
    hotspots(g, spots, now, interactive);
    if (S.labels) {
      title(g, 'V. ' + (S.home ? S.home.scene : 'HOME'));
    }
  }

  return { init, setEra, setPetitioner, setLabels, setHidden, setState, goToStation, trigger, drawPortrait, W, H, _route: route };
})();
