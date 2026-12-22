// "How far did each ace fly?" -- a timed presentation on top of the globe (index.html?compare).
// Everything on screen is a pure function of the time t, so it can be scrubbed and exported
// frame by frame. bgm/mix.m4a (tools/make_bgm.js) follows the same timeline.
// ?short=ac04 (ac5, zero, ...) instead of ?compare shows that flight alone, for a 9:16 screen.
// ?compare&movie=zero: that ace's profile (PROF seconds) and then the flight, 16:9 (needs emblems/movie, not public).
// The parts of the full movie around those: movie=open (notice and title), movie=end (bar race, summary and the
// Strangereal routes) and movie=endreal (the real-world routes); tools/make_movie_full.js joins them all.
// URL options: &t=SECONDS starts there paused, &export hides the start button.
(async () => {
  "use strict";
  const { games, G, $, select, render, setMode, globeFrame, toScreen, ll2v, vToLL, planeD, legKm } = window.SR;
  const MOVIE = new URLSearchParams(location.search).get("movie"), PROF = 6; // seconds of the profile before a flight
  const EARLY = ["ac04", "ac5", "ac6", "ac8", "acah", "acinf"]; // songs that start with the profile, as in tools/make_movie_bgm.js
  const FULL = { ac3: "ACE COMBAT 3 electrosphere", acah: "ACE COMBAT ASSAULT HORIZON", acinf: "ACE COMBAT INFINITY" }; // full titles, where not title + sub
  const PART = ["open", "end", "endreal"].includes(MOVIE) ? MOVIE : null; // a part of the full movie, not one ace
  const ALL = ["ac3", "ac04", "ac5", "zero", "acx", "ac6", "acx2", "ac3d", "acah", "acinf", "ac7", "ac8"]; // the full movie, by release date
  const NOTICE = PART === "open" ? 7 : MOVIE ? 0 : 7, INTRO = PART === "open" ? 27 : PART ? 0 : MOVIE ? PROF : 27, // end times of the notice and the title
     RACE = 26, ENDING = 8, LAP = PART === "end" ? 24 : PART === "endreal" ? 12 : 36;
  const EARTH = 40030; // km around
  const opt = new URLSearchParams(location.search);
  // flights that exist only as a short, with a soundtrack of their own (bgm/short_ID.m4a): [seconds, of which after the last mission]
  const EXTRA = { acx: [31, 3], ac3d: [41, 3], ac3: [44, 3], acx2: [38, 3], acah: [29, 3], acinf: [43, 2.81] }[opt.get("short")];
  // one flight on its own (?compare&movie=ID): [seconds, of which after the last mission], as in the shorts and the main movie
  const ONE = { zero: [34, 8], ac04: [34, 3], ac5: [56, 3], ac6: [30, 3], ac7: [36, 3], ac8: [44, 3],
    acx: [31, 3], ac3d: [41, 3], ac3: [44, 3], acx2: [38, 3], acah: [29, 3], acinf: [43, 2.81] };
  const ORDER = EXTRA ? [opt.get("short")] : PART ? [] : MOVIE ? [MOVIE] : ["ac04", "ac5", "zero", "ac6", "ac7", "ac8"]; // by release date
  const LEN = EXTRA ? [EXTRA[0]] : PART ? [] : MOVIE ? [ONE[MOVIE][0]] : [34, 56, 34, 30, 36, 44]; // seconds per flight; the long routes get more time
  const TAIL = EXTRA ? [EXTRA[1]] : PART ? [] : MOVIE ? [ONE[MOVIE][1]] : [3, 3, 8, 3, 3, 3]; // of which after the last mission (Zero's song needs room after its climax)
  const LAND = LEN.map((x, i) => x - TAIL[i]);
  const START = LEN.map((_, i) => INTRO + LEN.slice(0, i).reduce((a, b) => a + b, 0));
  const RACE_AT = PART === "open" ? INTRO : PART === "end" ? 0 : PART ? -(RACE + ENDING) : START.at(-1) + LEN.at(-1);
  const LAP_AT = RACE_AT + RACE + ENDING, TOTAL = PART === "open" || (MOVIE && !PART) ? RACE_AT : LAP_AT + LAP;
  const LIGHT = document.body.classList.contains("es"); // Ace Combat 3's off-white look
  const SHORT = ORDER.indexOf(opt.get("short")); // which flight, or -1 for the whole presentation
  const SONG = {
    zero: "Zero", ac6: "The Liberation of Gracemeria", ac04: "Megalith -Agnus Dei-",
    ac7: "Daredevil", ac8: "Song of Wings -As One-", ac5: "The Unsung War",
    acx: "Operation X", ac3d: "Fighter's Honor (Flying Remix)", ac3: "Transparent Blue",
    acx2: "Linkage Remix 1", acah: "Dogfight", acinf: "Blue Skies (INFINITY Remix)",
  };
  const KANA = { zero: "サイファー", ac04: "メビウス1", ac5: "ブレイズ", ac6: "タリズマン", ac7: "トリガー", ac8: "レックス", acx: "グリフィス1", ac3d: "フェニックス", ac3: "ネモ", acx2: "アンタレス1", acah: "ビショップ", acinf: "リーパー" };
  const NOTE = { ac3: "5つの結末のうち、いちばん長いルート<br>(ウロボロス・ニューコム経由)", acah: "ビショップ本人が飛ぶ<br>ミッションだけの距離", acinf: "入隊前の訓練は<br>距離に含みません" }; // shown under the song
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const out3 = (x) => 1 - (1 - clamp(x)) ** 3;
  const ramp = (t, a, b) => smooth((t - a) / (b - a));
  const fmt = (n) => Math.round(n).toLocaleString("en-US").replace(/,/g, "<tt>,</tt>"); // HTML

  // ---------- route data ----------
  const R = {};
  games.forEach((g) => {
    const cum = [0];
    for (let i = 1; i < g.main.length; i++) cum.push(cum[i - 1] + legKm(g.main[i - 1], g.main[i]));
    R[g.id] = { g, cum, km: cum[cum.length - 1] };
  });
  // the full movie also needs the aces of the other map: their distances only, as they are not drawn on this globe
  if (PART) [...window.GAMES, ...window.REAL].forEach((g) => {
    if (R[g.id]) return;
    const m = g.missions.filter((x) => !x.alt), cum = [0];
    for (let i = 1; i < m.length; i++) cum.push(cum[i - 1] + legKm(m[i - 1], m[i]));
    R[g.id] = { g, cum, km: cum.at(-1) };
  });
  // the flights (and the exported video) are the six of the published movie; the web page also races Ace Combat 3, X and 3D
  const fly = ORDER.map((id) => R[id]);
  const RACERS = PART === "endreal" ? ["acx2", "acah", "acinf"] : PART ? ALL : opt.has("export") || SHORT >= 0 ? ORDER : ["ac3", "ac04", "ac5", "zero", "acx", "ac6", "ac3d", "ac7", "ac8"];
  const aces = RACERS.map((id) => R[id]);
  const longest = [...aces].sort((a, b) => a.km - b.km).at(-1);
  const onGlobe = aces.filter((r) => games.includes(r.g)); // the routes drawn on this map
  const TITLED = PART === "open" ? ALL : ORDER; // the aces on the title
  // distance flown -> mission position (index + fraction); skips missions at the same spot
  function posAt(r, km) {
    if (km >= r.km) return r.g.main.length - 1;
    let i = 0;
    while (r.cum[i + 1] <= km) i++;
    return i + Math.max((km - r.cum[i]) / (r.cum[i + 1] - r.cum[i]), 1e-4);
  }
  function vecAt(r, km) {
    const p = posAt(r, km), i = Math.floor(p), f = p - i, a = r.g.main[i].v, b = r.g.main[i + 1] && r.g.main[i + 1].v;
    if (!b || f === 0) return a.clone();
    const th = a.angleTo(b);
    if (th < 1e-5) return a.clone();
    return a.clone().multiplyScalar(Math.sin((1 - f) * th)).add(b.clone().multiplyScalar(Math.sin(f * th))).normalize();
  }

  // ---------- page ----------
  const css = document.createElement("style");
  css.textContent = `
    @font-face { font-family: "Barlow Condensed"; font-weight: 500; src: url(fonts/BarlowCondensed-Medium.ttf); }
    @font-face { font-family: "Barlow Condensed"; font-weight: 600; src: url(fonts/BarlowCondensed-SemiBold.ttf); }
    @font-face { font-family: "Barlow Condensed"; font-weight: 700; src: url(fonts/BarlowCondensed-Bold.ttf); }
    @font-face { font-family: "Share Tech Mono"; src: url(fonts/ShareTechMono-Regular.ttf); }
    #cmp, #c-go, .gn .lbl { font-family: "Barlow Condensed", "BIZ UDPGothic", "Yu Gothic UI", sans-serif; font-weight: 500; }
    #c-km .v span, #c-race .val, #c-end .one span, #c-board .r span, #c-mis .n, #c-mis .pos, #c-race .grid span { font-family: "Share Tech Mono", "BIZ UDPGothic", monospace !important; font-weight: 400 !important; }
    #cmp tt { font: inherit; margin: 0 -.17em; }
    #c-fx { left: 0; top: 0; width: 100%; height: 100%; }
    #c-line { left: 0; right: 0; height: calc(.22 * var(--u)); margin-top: calc(-.11 * var(--u)); z-index: 10; background: #eafaff; box-shadow: 0 0 calc(.8 * var(--u)) #7fd6ff, 0 0 calc(2.4 * var(--u)) #3aa8ff; }
    #c-mis .pos { font-size: calc(1.25 * var(--u)); color: #8fb9cc; letter-spacing: .06em; margin-bottom: calc(.5 * var(--u)); }
    #c-race .pl svg.lk { position: absolute; inset: 0; overflow: visible; }
    #c-race .pl svg.lk path { fill: none; stroke: var(--c); stroke-width: 5; }
    body { --u: min(1vw, 1.7778vh); }
    #left, #right, #bottom, #tip, .gn .halo { display: none !important; }
    .gn { animation: none !important; pointer-events: none; }
    .gn .dot { transform: scale(calc(1 + .35 * var(--big, 1))); }
    .gn .lbl { font-size: calc(.8 * var(--u)); }
    #globe { cursor: default; pointer-events: none; }
    #gplane svg { width: calc(4.6 * var(--u)); height: calc(4.6 * var(--u)); left: calc(-2.3 * var(--u)); top: calc(-2.3 * var(--u)); filter: drop-shadow(0 0 calc(.6 * var(--u)) var(--c)); }
    #cmp { position: fixed; inset: 0; z-index: 10; overflow: hidden; pointer-events: none; font-feature-settings: "tnum"; color: #fff; }
    #cmp > div { position: absolute; }
    #cmp .sc { inset: 0; }
    #c-black { inset: 0; background: #000; z-index: 9; }
    #c-intro { text-align: center; background: radial-gradient(ellipse at center, rgba(3,7,14,.55), rgba(3,7,14,.15)); }
    #c-intro .a { position: absolute; left: 0; right: 0; top: 27%; font-size: calc(1.8 * var(--u)); letter-spacing: .6em; color: #7fd6ff; }
    #c-intro .b { position: absolute; left: 0; right: 0; top: 33%; font-size: calc(6 * var(--u)); font-weight: 700; letter-spacing: .08em; text-shadow: 0 0 calc(2 * var(--u)) rgba(80,180,255,.7); }
    #c-intro .s { position: absolute; left: 0; right: 0; top: 49%; font-size: calc(2.1 * var(--u)); letter-spacing: .18em; color: #cfe6f2; }
    #c-intro .row { position: absolute; left: 0; right: 0; top: 61%; display: flex; justify-content: center; gap: calc(1.6 * var(--u)); }
    #c-intro .one { width: calc(13 * var(--u)); white-space: nowrap; }
    #c-intro .one svg { width: calc(6.6 * var(--u)); height: calc(6.6 * var(--u)); }
    #c-intro .one p { margin: calc(.5 * var(--u)) 0 0; font-size: calc(2 * var(--u)); letter-spacing: .12em; font-weight: 700; }
    #c-card { left: calc(3.2 * var(--u)); top: calc(3.2 * var(--u)); width: calc(38 * var(--u)); padding: calc(.2 * var(--u)) 0 calc(.4 * var(--u)) calc(1.6 * var(--u)); text-shadow: 0 0 calc(.6 * var(--u)) #000; }
    #c-card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: calc(.4 * var(--u)); background: var(--c); transform: scaleY(var(--k, 1)); transform-origin: 50% 0; }
    #c-card .g { font-size: calc(1.9 * var(--u)); letter-spacing: .22em; color: var(--c); font-weight: 700; }
    #c-card .n { font-size: calc(6 * var(--u)); line-height: 1.1; font-weight: 700; letter-spacing: .06em; white-space: nowrap; }
    #c-card .w { white-space: nowrap; font-size: calc(1.45 * var(--u)); color: #cfe6f2; letter-spacing: .06em; line-height: 1.6; }
    #c-song { left: calc(5.2 * var(--u)); top: calc(16.6 * var(--u)); font-size: calc(1.6 * var(--u)); letter-spacing: .1em; color: var(--c); text-shadow: 0 0 calc(.5 * var(--u)) #000; }
    #c-flight { background: linear-gradient(90deg, rgba(3,7,14,.8), rgba(3,7,14,.35) 24%, transparent 42%), linear-gradient(0deg, rgba(3,7,14,.6), transparent 26%); }
    #c-km { left: calc(3.2 * var(--u)); bottom: calc(3 * var(--u)); text-shadow: 0 0 calc(1 * var(--u)) #000; }
    #c-km .h { font-size: calc(1.3 * var(--u)); letter-spacing: .2em; color: #9fc4d8; }
    #c-km .v { font-size: calc(8.4 * var(--u)); line-height: 1; font-weight: 700; white-space: nowrap; }
    #c-km .v small { font-size: .38em; margin-left: .25em; color: var(--c); }
    #c-km .e { font-size: calc(2 * var(--u)); color: var(--c); letter-spacing: .08em; margin-top: calc(.6 * var(--u)); }
    #c-mis { right: calc(3.2 * var(--u)); bottom: calc(3 * var(--u)); width: calc(40 * var(--u)); text-align: right; text-shadow: 0 0 calc(.8 * var(--u)) #000, 0 0 calc(.3 * var(--u)) #000; }
    #c-mis .n { font-size: calc(1.6 * var(--u)); color: var(--c); letter-spacing: .18em; font-weight: 700; }
    #c-mis .t { font-size: calc(3.1 * var(--u)); font-weight: 600; line-height: 1.3; }
    #c-mis .l { font-size: calc(1.5 * var(--u)); color: #cfe6f2; }
    #c-more { display: none; left: calc(3.2 * var(--u)); top: calc(57 * var(--u)); padding: calc(.8 * var(--u)) calc(1.4 * var(--u)); background: rgba(6,14,26,.85); border-left: calc(.4 * var(--u)) solid var(--c); font-size: calc(2.6 * var(--u)); }
    #c-more b { color: var(--c); margin: 0 .15em; }
    #c-board { right: calc(3.2 * var(--u)); top: calc(3.2 * var(--u)); width: calc(24 * var(--u)); text-shadow: 0 0 calc(.5 * var(--u)) #000; }
    #c-board .r { display: grid; grid-template-columns: 1fr auto; padding: calc(.45 * var(--u)) calc(.8 * var(--u)); margin-bottom: calc(.4 * var(--u)); background: rgba(6,14,26,.7); border-right: calc(.3 * var(--u)) solid var(--c); font-size: calc(1.6 * var(--u)); }
    #c-board .r b { letter-spacing: .1em; }
    #c-race .h { position: absolute; left: calc(4 * var(--u)); top: calc(2.6 * var(--u)); font-size: calc(3.2 * var(--u)); font-weight: 700; letter-spacing: .1em; }
    #c-race .grid { position: absolute; top: 17%; bottom: 9%; width: 1px; background: rgba(140,200,230,.2); }
    #c-race .grid span { position: absolute; bottom: calc(-2.6 * var(--u)); left: 0; transform: translateX(-50%); font-size: calc(1.15 * var(--u)); color: #8fb9cc; white-space: nowrap; }
    #c-race .grid.lap { background: #ffe08a; width: 2px; opacity: .85; }
    #c-race .grid.lap span { bottom: auto; top: calc(-2.4 * var(--u)); color: #ffe08a; font-weight: 700; font-size: calc(1.5 * var(--u)); }
    #c-race .rw { position: absolute; left: 0; right: 0; height: 10.5%; }
    #c-race .rw > * { position: absolute; top: 50%; transform: translateY(-50%); }
    #c-race .nm { right: 84.5%; text-align: right; white-space: nowrap; }
    #c-race .nm b { display: block; font-size: calc(2.4 * var(--u)); letter-spacing: .05em; color: var(--c); line-height: 1.15; }
    #c-race .nm i { display: block; line-height: 1.25; font-style: normal; font-size: calc(1.35 * var(--u)); color: #9fc4d8; }
    #c-race .bar { left: 17%; height: 52%; background: linear-gradient(90deg, color-mix(in srgb, var(--c) 35%, transparent), var(--c)); box-shadow: 0 0 calc(1.4 * var(--u)) color-mix(in srgb, var(--c) 55%, transparent); }
    #c-race .pl { width: calc(5.4 * var(--u)); height: calc(5.4 * var(--u)); }
    #c-race .pl svg { width: 100%; height: 100%; transform: rotate(90deg); display: block; }
    #c-race .val { white-space: nowrap; font-size: calc(2.2 * var(--u)); font-weight: 700; text-shadow: 0 0 calc(.6 * var(--u)) #000, 0 0 calc(.3 * var(--u)) #000; }
    #c-race .val.in { text-shadow: 0 0 .15em #000, 0 0 .3em #000, 0 0 .5em #000; }
    #c-race .val.in em { color: #fff !important; }
    #c-race .val em { font-style: normal; color: #ffe08a; margin-left: .7em; font-size: .8em; }
    #c-end { left: 0; right: 0; top: 24%; text-align: center; }
    #c-end .a { font-size: calc(2.4 * var(--u)); letter-spacing: .3em; font-weight: 700; }
    #c-end .row { display: flex; justify-content: center; gap: calc(1.2 * var(--u)); margin-top: calc(4 * var(--u)); }
    #c-end .row:has(> :nth-child(7)) { gap: calc(.6 * var(--u)); }
    #c-end .row:has(> :nth-child(7)) .one { width: calc(12.2 * var(--u)); }
    #c-end .row:has(> :nth-child(7)) .one b { font-size: calc(1.9 * var(--u)); white-space: nowrap; }
    #c-end .one { width: calc(13.5 * var(--u)); display: grid; justify-items: center; }
    #c-end .one svg { width: calc(7.5 * var(--u)); height: calc(7.5 * var(--u)); }
    #c-end .one b { font-size: calc(2.1 * var(--u)); letter-spacing: .08em; margin-top: calc(.8 * var(--u)); }
    #c-end .one span { font-size: calc(2.6 * var(--u)); font-weight: 700; }
    #c-end .row:has(> :nth-child(8)) { gap: calc(.4 * var(--u)); }
    #c-end .row:has(> :nth-child(8)) .one { width: calc(11.6 * var(--u)); }
    #c-end .row:has(> :nth-child(8)) .one b { font-size: calc(1.75 * var(--u)); }
    #c-end .row:has(> :nth-child(8)) .one span { font-size: calc(2.3 * var(--u)); white-space: nowrap; }
    #c-end .row:has(> :nth-child(9)) { gap: calc(.3 * var(--u)); }
    #c-end .row:has(> :nth-child(9)) .one { width: calc(10.5 * var(--u)); }
    #c-end .row:has(> :nth-child(9)) .one b { font-size: calc(1.6 * var(--u)); }
    #c-end .row:has(> :nth-child(9)) .one span { font-size: calc(2.05 * var(--u)); }
    #c-end .row:has(> :nth-child(9)) .one b { margin-top: calc(1.6 * var(--u)); }
    ${aces.length > 8 ? `#c-race .nm b { font-size: calc(2.1 * var(--u)); } #c-race .nm i { font-size: calc(1.2 * var(--u)); }
    #c-race .pl { width: calc(4.7 * var(--u)); height: calc(4.7 * var(--u)); }` : ""}
    ${aces.length > 10 ? `#c-race .nm b { font-size: calc(1.95 * var(--u)); } #c-race .nm i { display: none; }
    #c-race .pl { width: calc(3.4 * var(--u)); height: calc(3.4 * var(--u)); } #c-race .val { font-size: calc(1.8 * var(--u)); }
    #c-end { top: 17%; } #c-end .row { flex-wrap: wrap; width: calc(86 * var(--u)); margin-left: auto; margin-right: auto; row-gap: calc(2.4 * var(--u)); margin-top: calc(2.6 * var(--u)); }
    #c-end .row .one { width: calc(13.4 * var(--u)) !important; } #c-end .row .one svg { width: calc(5.4 * var(--u)); height: calc(5.4 * var(--u)); }
    #c-end .row .one b { font-size: calc(1.9 * var(--u)) !important; margin-top: calc(.5 * var(--u)) !important; white-space: nowrap; } #c-end .row .one span { font-size: calc(2.3 * var(--u)) !important; }` : ""}
    ${TITLED.length > 6 ? `#c-intro .row { top: 56%; flex-wrap: wrap; width: calc(88 * var(--u)); margin: 0 auto; row-gap: calc(1.6 * var(--u)); }
    #c-intro .one { width: calc(12.6 * var(--u)); } #c-intro .one svg { width: calc(5 * var(--u)); height: calc(5 * var(--u)); } #c-intro .one p { font-size: calc(1.8 * var(--u)); }` : ""}
    #c-end .one small { font-size: .55em; }
    #c-end .one i { font-style: normal; font-size: calc(1.3 * var(--u)); color: #9fc4d8; }
    #c-end .d { font-size: calc(1.2 * var(--u)); color: #9fc4d8; margin-top: calc(3 * var(--u)); letter-spacing: .08em; line-height: 1.8; }
    #cmp u.no { text-decoration: none; display: inline-block; font-size: .72em; line-height: 1.15; padding: 0 .35em; margin-right: .45em; border: max(1px, .07em) solid; letter-spacing: .04em; vertical-align: .12em; }
    #c-lap .p { position: absolute; width: 27%; --c: #fff; color: var(--c); text-shadow: 0 0 calc(.8 * var(--u)) #000, 0 0 calc(1.6 * var(--u)) color-mix(in srgb, var(--c) 60%, transparent); }
    #c-lap .p b { display: block; font-size: calc(3.7 * var(--u)); letter-spacing: .06em; white-space: nowrap; line-height: 1.2; }
    #c-lap .p i { font-style: normal; font-size: calc(1.6 * var(--u)); color: #cfe6f2; letter-spacing: .06em; }
    /* the notice's background picture (bgm/title.jpg, optional: a screenshot of the game, so not in
       the repository), darkened and tinted, more so behind the text and at the edges */
    #c-shot { position: absolute; inset: 0; overflow: hidden; background: #03070e; }
    #c-shot i { position: absolute; inset: 0; background: url(bgm/title.jpg) 50% 50% / cover; filter: saturate(.8) contrast(1.15) brightness(.6); }
    #c-shot::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 22%, rgba(3,9,18,.6) 40%, rgba(3,9,18,.6) 52%, transparent 70%), radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(3,7,14,.75)), rgba(0,40,80,.18); }
    #c-notice div { text-shadow: 0 0 calc(.5 * var(--u)) #000, 0 0 calc(.2 * var(--u)) #000; position: absolute; left: 0; right: 0; top: 36%; text-align: center; line-height: 2; font-size: calc(2 * var(--u)); letter-spacing: .06em; color: #cfe6f2; }
    #c-notice b { display: block; font-size: calc(1.6 * var(--u)); letter-spacing: .6em; text-indent: .6em; color: #ffe08a; margin-bottom: calc(1 * var(--u)); }
    #c-note:empty { display: none; }
    #c-note { left: calc(5.2 * var(--u)); top: calc(19.4 * var(--u)); font-size: calc(1.5 * var(--u)); line-height: 1.5; color: #cfe6f2; text-shadow: 0 0 calc(.6 * var(--u)) #000; }
    #c-prof { --x: 47; text-shadow: 0 0 calc(.8 * var(--u)) #000, 0 0 calc(.3 * var(--u)) #000; }
    #c-prof > * { position: absolute; }
    #c-prof .em { left: calc(8.5 * var(--u)); top: calc(50% - 16 * var(--u)); width: calc(32 * var(--u)); height: calc(32 * var(--u)); object-fit: contain; }
    #c-prof .jet { left: calc(50 * var(--u)); top: calc(50% - 30 * var(--u)); width: calc(60 * var(--u)); height: calc(60 * var(--u)); }
    #c-prof .jet path { fill: var(--c); stroke: none; }
    #c-prof .tx { left: calc(var(--x) * var(--u)); top: 47%; width: calc(50 * var(--u)); transform: translateY(-50%); }
    #c-prof .g { font-size: calc(2.2 * var(--u)); letter-spacing: .2em; color: var(--c); font-weight: 700; }
    #c-prof .n { font-size: calc(9.6 * var(--u)); line-height: 1.05; font-weight: 700; letter-spacing: .05em; white-space: nowrap; }
    #c-prof .bd { left: calc(27.5 * var(--u)); top: calc(50% - 1 * var(--u)); width: calc(14 * var(--u)); height: calc(14 * var(--u)); object-fit: contain; filter: drop-shadow(0 0 calc(.6 * var(--u)) rgba(0,0,0,.8)); }
    #c-prof .n i { font-style: normal; display: inline-block; }
    #c-prof .ep { margin-top: calc(1.2 * var(--u)); font-size: calc(4.6 * var(--u)); font-weight: 700; line-height: 1.2; color: var(--c); transform-origin: 0 100%; white-space: nowrap; }
    #c-back { position: fixed; top: max(12px, env(safe-area-inset-top)); right: max(12px, env(safe-area-inset-right)); z-index: 30; padding: 8px 12px; border: 1px solid #2c5a78; background: rgba(3,7,14,.7); color: #9fd8ff; font: 14px "BIZ UDPGothic", "Yu Gothic UI", sans-serif; text-decoration: none; }
    #c-go { position: fixed; inset: 0; z-index: 20; display: grid; place-items: center; background: rgba(3,7,14,.6); cursor: pointer; text-align: center; letter-spacing: .2em; font-size: max(20px, calc(2 * var(--u))); color: #7fd6ff; }`;
  if (SHORT >= 0) {
    document.body.classList.add("short");
    // 56u wide, 100u high; the app's own buttons cover the bottom fifth and the lower right edge
    css.textContent += `
    body.short { --u: 1.7778vw; }
    .short #c-flight { background: linear-gradient(180deg, rgba(3,7,14,.85) 8%, transparent 32%, transparent 46%, rgba(3,7,14,.8) 66%); }
    .short #c-card { top: calc(9 * var(--u)); width: auto; right: calc(2 * var(--u)); }
    .short #c-song { top: calc(23 * var(--u)); }
    .short #c-board { display: none; }
    #c-note:empty { display: none; }
    #c-note { left: calc(4.4 * var(--u)); top: calc(26.2 * var(--u)); padding: calc(.4 * var(--u)) calc(.8 * var(--u)); background: rgba(6,14,26,.82); font-size: calc(1.5 * var(--u)); line-height: 1.5; color: #cfe6f2; text-shadow: 0 0 calc(.6 * var(--u)) #000; }
    .short #c-mis { left: calc(3.2 * var(--u)); right: auto; bottom: auto; top: calc(53.5 * var(--u)); width: calc(44 * var(--u)); text-align: left; }
    .short #c-km { bottom: calc(20.5 * var(--u)); }
    .short #c-km .v { font-size: calc(9.4 * var(--u)); }
    .es #c-flight { background: none; }
    .es #cmp, .es #cmp .w, .es #cmp .l, .es #c-note { color: #34312d; }
    .es #c-card .n, .es #c-mis .t, .es #c-km .v { color: #1f1d1a; }
    .es #c-mis .pos, .es #c-km .h { color: #85807a; }
    .es #c-card, .es #c-song, .es #c-note, .es #c-mis, .es #c-km { text-shadow: none; }
    .es #c-card, .es #c-mis, .es #c-km, .es #c-note, .es #c-more { background: rgba(236,233,227,.93); box-shadow: 0 calc(.2 * var(--u)) calc(1 * var(--u)) rgba(0,0,0,.14); }
    .es #c-song, .es #c-note { left: calc(3.2 * var(--u)); padding: calc(.5 * var(--u)) calc(1.6 * var(--u)); }
    .es #c-song, .es #c-note { width: calc(30 * var(--u)); box-sizing: border-box; box-shadow: none; background: rgba(236,233,227,.93); }
    .es #c-song { top: calc(21.8 * var(--u)); height: calc(2.82 * var(--u)); padding-bottom: 0; }
    .es #c-note { top: calc(24.6 * var(--u)); }
    .es #c-mis, .es #c-km { width: calc(44 * var(--u)); box-sizing: border-box; padding: calc(.7 * var(--u)) calc(1.6 * var(--u)); }
    .es #c-mis { top: calc(52.6 * var(--u)); }
    .es #c-km { bottom: calc(19.6 * var(--u)); }
    .es #gplane svg { filter: drop-shadow(0 0 calc(.3 * var(--u)) rgba(0,0,0,.5)); }`;
  }
  if (MOVIE && LIGHT) {
    // Ace Combat 3's off-white look, as in its short, laid out for 16:9
    css.textContent += `
    .es #c-flight { background: none; }
    .es #cmp, .es #cmp .w, .es #cmp .l, .es #c-note { color: #34312d; }
    .es #c-card .n, .es #c-mis .t, .es #c-km .v, .es #c-prof .n, .es #c-board .r b { color: #1f1d1a; }
    .es #c-mis .pos, .es #c-km .h { color: #85807a; }
    .es #cmp > div, .es #cmp .sc > div, .es #c-prof > * { text-shadow: none; }
    .es #c-card, .es #c-mis, .es #c-km, .es #c-song, .es #c-note, .es #c-board .r { background: rgba(236,233,227,.93); box-shadow: 0 calc(.2 * var(--u)) calc(1 * var(--u)) rgba(0,0,0,.14); }
    .es #c-card { padding: calc(.8 * var(--u)) calc(1.6 * var(--u)) calc(1 * var(--u)) calc(2 * var(--u)); width: auto; }
    .es #c-song, .es #c-note { left: calc(3.2 * var(--u)); width: calc(30 * var(--u)); box-sizing: border-box; padding: calc(.5 * var(--u)) calc(1.6 * var(--u)); box-shadow: none; }
    .es #c-song { top: calc(17.4 * var(--u)); }
    .es #c-note { top: calc(20.4 * var(--u)); }
    .es #c-mis, .es #c-km { box-sizing: border-box; padding: calc(.7 * var(--u)) calc(1.6 * var(--u)); }
    .es #c-mis { width: calc(36 * var(--u)); }
    .es #gplane svg { filter: drop-shadow(0 0 calc(.3 * var(--u)) rgba(0,0,0,.5)); }
    .es #c-prof .em, .es #c-prof .bd { filter: drop-shadow(0 0 calc(.12 * var(--u)) rgba(40,36,32,.75)) drop-shadow(0 calc(.3 * var(--u)) calc(.9 * var(--u)) rgba(0,0,0,.3)) !important; }
    .es #c-prof .jet path { opacity: .6; }`;
  }
  document.head.appendChild(css);
  const jet = (g) => `<svg viewBox="-57 -57 114 114"><path class="pl-edge" d="${planeD(g.shape)}"/><path class="pl-body" d="${planeD(g.shape)}" stroke="${g.color}"/></svg>`;
  const tag = (g) => `<u class="no">${g.no}</u>${g.ace}`; // series number and name
  function profHTML(g) {
    const p = window.PROFILES[g.id], ep = p.known ?? (p.names[0] || [""])[0];
    return `<div id="c-prof" class="sc" style="--c:${g.color}"><svg class="jet" viewBox="-57 -57 114 114"><path d="${planeD(g.shape)}"/></svg><img class="em" src="emblems/movie/${p.movie || p.emblems[0][0]}.webp">${p.badge ? `<img class="bd" src="emblems/movie/${p.badge}.webp">` : ""}
      <div class="tx"><div class="g">${FULL[g.id] || g.title + " " + g.sub}</div><div class="n">${[...(p.big || g.ace)].map((c) => `<i>${c === " " ? "&nbsp;" : c}</i>`).join("")}</div>
      ${ep ? `<div class="ep">${ep}</div>` : ""}</div></div>`;
  }
  const root = document.createElement("div");
  root.id = "cmp";
  root.innerHTML = `
    <div id="c-shot"><i></i></div>
    <canvas id="c-fx" style="position:absolute"></canvas>
    <div id="c-intro" class="sc"><div class="a">STRANGEREAL ACE FLIGHT RECORD</div><div class="b">ミッション間の移動距離</div><div class="s">${TITLED.length}人の主人公で比べてみた</div>
      <div class="row">${TITLED.map((id) => `<div class="one">${jet(R[id].g)}<p style="color:${R[id].g.color}">${tag(R[id].g)}</p></div>`).join("")}</div></div>
    ${MOVIE && !PART ? profHTML(R[MOVIE].g) : ""}
    <div id="c-flight" class="sc"><div id="c-card" style="position:absolute"><div class="g"></div><div class="n"></div><div class="w"></div></div>
      <div id="c-song" style="position:absolute"></div><div id="c-note" style="position:absolute">${NOTE[(EXTRA || MOVIE) && ORDER[0]] || ""}</div>
      <div id="c-km" style="position:absolute"><div class="h">ミッション間の移動距離</div><div class="v"><span></span><small>km</small></div><div class="e"></div></div>
      <div id="c-mis" style="position:absolute"><div class="pos"></div><div class="n"></div><div class="t"></div><div class="l"></div></div>
      <div id="c-more" style="position:absolute">${EXTRA ? "ほかのエースは" : "6人の比較は"}<b>本編の動画</b>で</div>
      <div id="c-board" style="position:absolute"></div></div>
    <div id="c-race" class="sc"><div class="h">ミッション間の移動距離 比較</div><div class="gl"></div>
      ${aces.map(({ g }) => `<div class="rw" data-id="${g.id}" style="--c:${g.color}"><div class="nm"><b>${tag(g)}</b><i>${g.title}</i></div><div class="bar"></div><div class="pl">${jet(g)}<svg class="lk" viewBox="-57 -57 114 114"><path d="M-50-34V-50H-34M34-50H50V-34M50 34V50H34M-34 50H-50V34"/></svg></div><div class="val"></div></div>`).join("")}</div>
    <div id="c-end"><div class="a">それぞれのミッション間の移動距離</div>
      <div class="row">${aces.map(({ g }) => `<div class="one">${jet(g)}<b style="color:${g.color}">${tag(g)}</b><span>${fmt(R[g.id].km)}<small> km</small></span><i>地球 ${(R[g.id].km / EARTH).toFixed(1)} 周</i></div>`).join("")}</div>
     <div class="d">ミッション地点を順番に最短距離で結んだ合計(基地への帰還や作戦中の移動は含まない)<br>ストレンジリアルの大きさは地球と同じと仮定${R.ac3 && aces.includes(R.ac3) ? "<br>3は5つの結末のうち、いちばん長くなったルート" : ""}</div></div>
    <div id="c-lap" class="sc">${onGlobe.map(({ g }, i, all) => { const h = Math.ceil(all.length / 2), span = h > 3 ? 58 : 42; return `<div class="p" style="--c:${g.color};top:${(h > 3 ? 17 : 22) + (i % h) * span / (h - 1)}%;${i < h ? "left:3.5%" : "right:3.5%;text-align:right"}"><b>${tag(g)}</b><i>${g.title} ${g.sub.split("<br>")[0]}</i></div>`; }).join("")}</div>
    <div id="c-notice" class="sc"><div><b>注意</b>距離はミッションの地点どうしを直接結んだもので、空母や基地の中継は含めていません<br>地図上の位置は、おおよそのものです</div></div>
    <div id="c-black"></div><div id="c-line"></div>`;
  document.body.appendChild(root);
  await Promise.all(['500 20px "Barlow Condensed"', '600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '20px "Share Tech Mono"'].map((f) => document.fonts.load(f)));
  if (MOVIE) await Promise.all([...root.querySelectorAll("#c-prof img")].map((i) => i.decode()));
  const q = (s) => root.querySelector(s), op = (e, v) => { e.style.opacity = v; e.style.display = v > 0 ? "" : "none"; };
  const set = (e, v) => { if (e.textContent !== v) e.textContent = v; };
  const el = { prof: q("#c-prof"), intro: q("#c-intro"), flight: q("#c-flight"), race: q("#c-race"), end: q("#c-end"), lap: q("#c-lap"), notice: q("#c-notice"), shot: q("#c-shot"), line: q("#c-line"), black: q("#c-black"), card: q("#c-card"), song: q("#c-song"), km: q("#c-km"), mis: q("#c-mis"), board: q("#c-board"), gl: q("#c-race .gl") };

  // ---------- globe ----------
  $("others").checked = false;
  $("follow").checked = false;
  setMode(true);
  while (!G.ready) await new Promise((r) => setTimeout(r, 50));
  $("follow").checked = false;
  G.spin = false;
  function look(lat, lon, dist) { G.lat = G.tLat = lat; G.lon = G.tLon = lon; G.dist = G.tDist = dist; }
  // framing of each flight
  onGlobe.forEach((r) => {
    const c = r.g.main[0].v.clone().set(0, 0, 0);
    r.g.main.forEach((m) => c.add(m.v));
    r.c = c.normalize();
    r.th = Math.max(...r.g.main.map((m) => c.angleTo(m.v)));
    r.near = clamp(1.16 + r.th * 1.5, 1.4, 2.9);
    r.far = clamp(1.3 + r.th * 3, 1.7, 5);
  });

  // ---------- effects ----------
  // share of the route flown at u seconds into a flight whose flying ends at second e
  const flown = (u, e) => { const s = clamp((u - 2.2) / (e - 2.2)); return s - Math.sin(2 * Math.PI * s) / (2 * Math.PI) * 0.35; };
  // opacity of something switched on x seconds ago: a short hard flicker, then steady
  const lit = (x) => x < 0 ? 0 : [1, 0.15, 0.8, 0.4][Math.floor(x / 0.045)] ?? 1;
  const cv = q("#c-fx"), fx = cv.getContext("2d");
  let U = 10; // 1% of the picture width
  function clearFx() {
    const w = innerWidth, h = innerHeight, d = devicePixelRatio || 1;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    fx.setTransform(d, 0, 0, d, 0, 0);
    fx.clearRect(0, 0, w, h);
    U = (SHORT < 0 ? Math.min(w, h * 16 / 9) : w * 16 / 9) / 100;
  }
  const rgba = (hex, a) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join()},${a})`;
  function ring(x, y, rad, w, col) { fx.strokeStyle = col; fx.lineWidth = w; fx.beginPath(); fx.arc(x, y, rad, 0, 7); fx.stroke(); }
  function brackets(x, y, rad, w, col) {
    const l = rad * 0.45;
    fx.strokeStyle = col; fx.lineWidth = w; fx.beginPath();
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      fx.moveTo(x + sx * rad, y + sy * (rad - l)); fx.lineTo(x + sx * rad, y + sy * rad); fx.lineTo(x + sx * (rad - l), y + sy * rad);
    }
    fx.stroke();
  }
  // where the aircraft is drawn: on the raised arc, not on the ground
  function arcAt(r, km) {
    const p = posAt(r, km), i = Math.floor(p), s = r.g.g3.segs[i];
    if (!s) return r.g.main[i].v;
    const t = s.n * (p - i), j = Math.min(Math.floor(t), s.n - 1);
    return s.pts[j].clone().lerp(s.pts[j + 1], t - j);
  }
  // seconds into a flight at which km has been flown
  function timeAt(r, km, e) {
    let a = 2.2, b = e;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (r.km * flown(m, e) < km) a = m; else b = m; }
    return (a + b) / 2;
  }
  fly.forEach((r, n) => {
    const e = LAND[n];
    r.hit = r.cum.map((km, i) => (i ? timeAt(r, km, e) : 2.2)); // arrival at each mission
    // when each mission's name comes up
    r.named = r.cum.map((km, i) => (!i ? 1.6 : km === r.cum[i - 1] ? r.hit[i] : timeAt(r, r.cum[i - 1] + 0.35 * (km - r.cum[i - 1]), e)));
  });
  // the moment of each flight that the music peaks (seconds into the flight)
  const PEAK = { ac04: 4, zero: 24, ac6: 2.2, ac7: 12, ac3d: 14.84, ac3: 14.65, acah: 7.5, acinf: 23.95 };
  // in the movie these songs start under the profile from where they start in the flight, so the music is PROF seconds ahead
  if (MOVIE && EARLY.includes(MOVIE) && PEAK[MOVIE] !== undefined) PEAK[MOVIE] -= PROF;

  function flightFx(r, u, e) {
    const eye = ll2v(G.lat, G.lon, G.dist), g = r.g, peak = u - PEAK[g.id];
    const at = (v) => { const s = toScreen(v, eye); return { x: s.x, y: s.y, ok: s.ok }; };
    // AC7, 3D, 3, AH, INFINITY: the globe's grid glows
    if (["ac7", "ac3d", "ac3", "acah", "acinf"].includes(g.id) && peak > -0.3 && peak < 2.2) {
      fx.strokeStyle = rgba(g.color, 0.5 * (peak < 0 ? 1 + peak / 0.3 : (1 - peak / 2.2) ** 1.5)); fx.lineWidth = U * 0.1;
      const poly = (f) => { fx.beginPath(); let on = false; for (let i = 0; i <= 72; i++) { const s = at(f(i)); if (s.ok) on ? fx.lineTo(s.x, s.y) : fx.moveTo(s.x, s.y); on = s.ok; } fx.stroke(); };
      for (let a = -75; a <= 75; a += 15) poly((i) => ll2v(a, i * 5, 1.002));
      for (let a = 0; a < 360; a += 15) poly((i) => ll2v(-90 + i * 2.5, a, 1.002));
    }
    // bright wake behind the aircraft
    fx.save();
    fx.globalCompositeOperation = LIGHT ? "source-over" : "lighter"; fx.lineCap = "round";
    const head = at(arcAt(r, r.km * flown(u, e)));
    let prev = null;
    for (let j = 0; j <= 44; j++) {
      const s = at(arcAt(r, r.km * flown(u - j * 0.04, e)));
      if (prev && prev.ok && s.ok && Math.hypot(s.x - head.x, s.y - head.y) > U * 1.6) {
        const k = 1 - j / 45;
        for (const [w, a] of [[0.32, 0.75], [1.1, 0.22]]) {
          fx.strokeStyle = w < 1 && !LIGHT ? `rgba(255,255,255,${a * k})` : rgba(g.color, a * k);
          fx.lineWidth = U * w * (0.4 + 0.6 * k);
          fx.beginPath(); fx.moveTo(prev.x, prev.y); fx.lineTo(s.x, s.y); fx.stroke();
        }
      }
      prev = s;
    }
    fx.restore();
    // a sight closes on every mission as the aircraft reaches it
    r.hit.forEach((h, i) => {
      const d = u - h, big = g.id === "ac6" && i === 0 ? 2.4 : g.id === "ac7" && Math.abs(h - PEAK.ac7) < 0.8 ? 1.7 : 1;
      if (d < -0.4 || d > 1.2 * big || (i && r.cum[i] === r.cum[i - 1])) return;
      const s = at(r.g.main[i].v.clone().multiplyScalar(1.004));
      if (!s.ok) return;
      const close = out3((d + 0.4) / 0.4), a = d < 0 ? close : 1 - smooth(d / 1);
      brackets(s.x, s.y, U * (4.2 - 2.6 * close), U * 0.16, LIGHT ? rgba(g.color, 0.9 * a) : `rgba(255,255,255,${0.9 * a})`);
      if (d >= 0) for (const lag of big > 1 ? [0, 0.18] : [0]) {
        const k = clamp((d - lag) / (0.8 * Math.sqrt(big)));
        if (k > 0 && k < 1) ring(s.x, s.y, U * (0.8 + 4.2 * big * out3(k)), U * 0.2 * (1 - k * 0.6), rgba(g.color, 0.9 * (1 - k)));
      }
    });
  }

  // ---------- scenes ----------
  let cur = null;
  function useGame(g) { if (cur !== g) { cur = g; select(g, false, true); G.spin = false; } }

  // Title: a radar sweep turns once every SWEEP seconds and reveals one ace per turn.
  const SWEEP = TITLED.length > 6 ? 1.15 : 1.8;
  // angle of each aircraft on the title as seen from the centre of the screen
  const jetAng = (i) => {
    const b = root.querySelectorAll("#c-intro .one svg")[i].getBoundingClientRect();
    return Math.atan2(b.top + b.height / 2 - innerHeight / 2, b.left + b.width / 2 - innerWidth / 2);
  };
  const shownAt = (i) => 5 + i * SWEEP - (jetAng(0) - jetAng(i)) / (2 * Math.PI) * SWEEP;
  function intro(t) {
    useGame(null);
    look(16, -75 + t * 12, 4.2);
    q("#c-intro .a").style.opacity = lit(t - 0.6);
    const b = q("#c-intro .b");
    b.style.opacity = lit(t - 1.1);
    b.style.transform = `scale(${1.12 - 0.12 * out3((t - 1.1) / 1.2)})`;
    q("#c-intro .s").style.opacity = lit(t - 3);
    root.querySelectorAll("#c-intro .one").forEach((e, i) => {
      const x = t - shownAt(i), hot = x > 0 ? Math.exp(-x * 3.5) : 0;
      e.style.opacity = lit(x);
      e.style.transform = `scale(${1 + 0.12 * hot})`;
      e.style.filter = `brightness(${1 + 0.9 * hot})`;
    });
    // the radar
    const cx = innerWidth / 2, cy = innerHeight / 2, rad = U * 48;
    const on = ramp(t, 2.6, 3.6) * (1 - ramp(t, shownAt(TITLED.length - 1) + 0.6, shownAt(TITLED.length - 1) + 2));
    fx.save();
    const still = 0.16 * ramp(t, 1.6, 2.8);
    for (let k = 1; k <= 4; k++) ring(cx, cy, rad * k / 4, U * 0.07, `rgba(127,214,255,${still})`);
    fx.strokeStyle = `rgba(127,214,255,${still * 0.7})`; fx.beginPath();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; fx.moveTo(cx - rad * Math.cos(a), cy - rad * Math.sin(a)); fx.lineTo(cx + rad * Math.cos(a), cy + rad * Math.sin(a)); }
    fx.stroke();
    if (on > 0) {
      const ang = jetAng(0) + (t - 5) / SWEEP * 2 * Math.PI, gr = fx.createConicGradient(ang, cx, cy);
      gr.addColorStop(0, "rgba(127,214,255,0)"); gr.addColorStop(0.82, "rgba(127,214,255,0)"); gr.addColorStop(1, `rgba(127,214,255,${0.3 * on})`);
      fx.fillStyle = gr; fx.beginPath(); fx.arc(cx, cy, rad, 0, 7); fx.fill();
      fx.strokeStyle = `rgba(220,245,255,${0.6 * on})`; fx.lineWidth = U * 0.12;
      fx.beginPath(); fx.moveTo(cx, cy); fx.lineTo(cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)); fx.stroke();
    }
    fx.restore();
  }

  const op2 = (x, v) => { x.style.display = v > 0 ? "block" : "none"; x.style.opacity = v; };
  // where the camera looks during a flight: a time-smoothed copy of the aircraft's path
  function lead(r, u, e) {
    const c = r.c.clone().set(0, 0, 0);
    for (let i = -30; i <= 30; i++) c.add(vecAt(r, r.km * flown(u + i * 0.1, e)).multiplyScalar(Math.exp(-i * i / 200)));
    return c.normalize();
  }

  // The profile before a flight: the series, the name (TAC name, or callsign when there is none) and the best-known epithet.
  // The globe turns to where the flight begins, and the emblem drops onto that spot.
  function prof(r, t, e) {
    // during a flight the globe sits off centre: find out by how much, and slide there with the emblem
    if (!r.view || r.view.w !== innerWidth || r.view.h !== innerHeight) { useGame(r.g); r.view = { x: G.camera.view.offsetX, y: G.camera.view.offsetY, w: innerWidth, h: innerHeight }; }
    useGame(null);
    games.forEach((g) => (g.g3.group.visible = false));
    const ll = vToLL(lead(r, 0, e)), left = PROF - t, k = ramp(t, PROF - 0.8, PROF - 0.08), gone = 1 - ramp(t, PROF - 0.95, PROF - 0.6);
    const slide = ramp(t, PROF - 1.4, PROF);
    G.camera.setViewOffset(innerWidth, innerHeight, r.view.x * slide, r.view.y * slide, innerWidth, innerHeight);
    look(ll.lat, ll.lon - left * 5, 4.4 + left * 0.12);
    $("globe").style.filter = LIGHT ? `opacity(${0.22 + 0.78 * ramp(t, PROF - 0.9, PROF)})` : `brightness(${0.3 + 0.7 * ramp(t, PROF - 0.9, PROF)})`;
    const em = q("#c-prof .em"), on = t - 0.45, hot = on > 0 ? Math.exp(-on * 4) : 0;
    em.style.opacity = lit(on) * (1 - ramp(k, 0.8, 1));
    em.style.transform = `translate(${(25.5 * U - r.view.x) * k}px,${-r.view.y * k}px) scale(${(1 + 0.12 * hot + 0.006 * t) * (1 - 0.96 * k)})`;
    if (!LIGHT) em.style.filter = `brightness(${1 + 0.5 * hot}) drop-shadow(0 0 ${U * 1.2}px rgba(0,0,0,.8))`;
    const jetE = q("#c-prof .jet");
    jetE.style.opacity = 0.13 * ramp(t, 0.6, 1.6) * gone;
    jetE.style.transform = `translate(${(3 - t) * 1.1 * U}px,0) rotate(-62deg)`;
    q("#c-prof .g").style.opacity = lit(t - 0.75) * gone;
    root.querySelectorAll("#c-prof .n i").forEach((x, i) => {
      const d = t - 0.95 - i * 0.055;
      x.style.opacity = lit(d) * gone; x.style.transform = `translate(0,${(1 - out3(d / 0.25)) * 1.4 * U}px)`;
    });
    const ep = q("#c-prof .ep"), d = t - 1.95;
    const bd = q("#c-prof .bd");
    if (bd) { const b = t - 1.0; bd.style.opacity = lit(b) * gone; bd.style.transform = `scale(${1 + 0.3 * (b > 0 ? Math.exp(-b * 9) : 1)})`; }
    if (ep) { ep.style.opacity = lit(d) * gone; ep.style.transform = `scale(${1 + 0.35 * (d > 0 ? Math.exp(-d * 9) : 1)})`; }
  }

  let boardKey = "", cardOf = null;
  function flight(r, u, n) {
    const g = r.g, e = LAND[n], km = r.km * flown(u, e);
    useGame(g);
    g.p = posAt(r, km);
    // camera: follows a time-smoothed copy of the aircraft's path, then pulls back to the whole route
    const c = lead(r, u, e);
    // (in Zero the camera pulls back on the song's climax instead)
    const b0 = g.id === "zero" ? PEAK.zero : e - 0.4, back = ramp(u, b0, b0 + 2.2);
    const ll = vToLL(c.lerp(r.c, back).normalize());
    const inn = out3(u / 2.6);
    look(ll.lat, ll.lon + Math.max(0, u - e) * 0.8, (4.4 + (r.near - 4.4) * inn) * (1 - back) + r.far * back);
    render();
    // the flown route is a little dim, so that the wake stands out; AC04's lights up with the music
    const hot = g.id === "ac04" && u >= PEAK.ac04 ? Math.exp(-(u - PEAK.ac04) * 0.5) : 0;
    g.g3.core.opacity = 0.68 + 0.3 * Math.max(hot, back);
    g.g3.glow.opacity = 0.16 + 0.4 * hot;

    root.style.setProperty("--c", g.color); $("gplane").style.setProperty("--c", g.color);
    el.card.style.setProperty("--k", out3((u - 0.35) / 0.35));
    q("#c-card .g").style.opacity = lit(u - 0.6); q("#c-card .n").style.opacity = lit(u - 0.75); q("#c-card .w").style.opacity = lit(u - 0.95);
    set(q("#c-card .g"), `${g.title}  ${g.sub.split("<br>")[0]}`); if (cardOf !== g) { cardOf = g; q("#c-card .n").innerHTML = tag(g); }
    set(q("#c-card .w"), `${KANA[g.id]} / ${g.war} ${g.span} / ${g.craft}`);
    el.song.style.opacity = q("#c-note").style.opacity = lit(u - 1.25);
    set(el.song, "♪ " + SONG[g.id]);
    const done = u >= e;
    el.km.style.opacity = lit(u - 1.4);
    const kmText = fmt(km), kmEl = q("#c-km .v span");
    if (kmEl.innerHTML !== kmText) kmEl.innerHTML = kmText;
    set(q("#c-km .e"), `地球 ${(km / EARTH).toFixed(2)} 周ぶん`);
    const pop = done ? 1 + 0.12 * Math.exp(-(u - e) * 4) : 1;
    q("#c-km .v").style.transform = `scale(${pop})`; q("#c-km .v").style.transformOrigin = "0 100%";
    const mi = Math.max(0, Math.min(Math.ceil(g.p - 0.35), g.main.length - 1)), m = g.main[mi];
    el.mis.style.opacity = ramp(u, 1.5, 1.6) * (1 - ramp(u, e, e + 0.6));
    q("#c-mis .n").style.opacity = q("#c-mis .t").style.opacity = lit(u - r.named[mi]);
    const here = vToLL(arcAt(r, km)), lon = ((here.lon + 540) % 360) - 180;
    set(q("#c-mis .pos"), `${here.lat < 0 ? "S" : "N"}${Math.abs(here.lat).toFixed(1).padStart(4, "0")}  ${lon < 0 ? "W" : "E"}${Math.abs(lon).toFixed(1).padStart(5, "0")}`);
    set(q("#c-mis .n"), "MISSION " + m.n); set(q("#c-mis .t"), m.t); set(q("#c-mis .l"), `${m.d}  ${m.loc}`);
    if (SHORT >= 0) op2(q("#c-more"), lit(u - e - 0.7));
    // aces already flown; the current one joins when it lands
    const list = fly.slice(0, n + (done ? 1 : 0));
    const key = list.map((x) => x.g.id).join();
    if (key !== boardKey) {
      boardKey = key;
      el.board.innerHTML = list.map((x) => `<div class="r" style="--c:${x.g.color}"><b style="color:${x.g.color}">${tag(x.g)}</b><span>${fmt(x.km)} km</span></div>`).join("");
    }
    if (done && el.board.lastChild) el.board.lastChild.style.opacity = lit(u - e);
    else if (el.board.lastChild) el.board.lastChild.style.opacity = 1;
  }

  // Turns the aircraft over a fraction of a second at each mission instead of snapping round.
  function heading(r, u, e) {
    if (!G.planeV || !G.planeAhead) return;
    const eye = ll2v(G.lat, G.lon, G.dist);
    const pt = (x) => { const s = toScreen(vecAt(r, r.km * flown(u + x, e)).multiplyScalar(1.02), eye); return [s.x, s.y]; };
    let dx = 0, dy = 0;
    for (let i = -4; i < 4; i++) {
      const a = pt(i * 0.06), b = pt((i + 1) * 0.06), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 1e-3) continue;
      const w = 1 - Math.abs(i + 0.5) / 4.5;
      dx += (b[0] - a[0]) / l * w; dy += (b[1] - a[1]) / l * w;
    }
    if (Math.hypot(dx, dy) < 1e-3) return;
    const s = toScreen(G.planeV, eye);
    $("gplane").style.transform = `translate(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px) rotate(${(Math.atan2(dy, dx) * 180 / Math.PI + 90).toFixed(2)}deg)`;
  }

  const T0 = 2.2, TR = 17.5; // race start and length within the scene
  const gridLines = [];
  for (let k = 1; k <= 15; k++) gridLines.push({ km: k * 10000, txt: k + "万km" });
  for (let k = 1; k <= 3; k++) gridLines.push({ km: k * EARTH, txt: `地球${k}周`, lap: true });
  gridLines.forEach((l) => {
    l.e = document.createElement("div"); l.e.className = "grid" + (l.lap ? " lap" : "");
    l.e.innerHTML = `<span>${l.txt}</span>`; el.gl.appendChild(l.e);
  });
  const rows = aces.map((r, i) => ({ r, i, e: q(`.rw[data-id="${r.g.id}"]`) }));
  function race(u) {
    useGame(null);
    look(14, 60 - u * 5, 4.4);
    const lead = longest.km * Math.pow(clamp((u - T0) / TR), 1.6);
    const axis = Math.max(16000, lead / 0.86) * (1 + 0.04 * ramp(u, T0 + TR, T0 + TR + 1.5));
    const X0 = 17, XW = 79; // % of the width
    gridLines.forEach((l) => {
      const x = l.km / axis;
      l.e.style.left = X0 + x * XW + "%";
      const crowd = !l.lap && axis > 80000 && (l.km / 10000) % 2 ? 1 - smooth((axis - 80000) / 15000) : 1;
      if (l.lap) {
        const x2 = u - (T0 + TR * Math.pow(l.km / longest.km, 1 / 1.6)), f = x2 > 0 ? Math.exp(-x2 * 3) : 0;
        l.e.style.transform = `scaleX(${1 + 2.5 * f})`; l.e.firstChild.style.transform = `translateX(-50%) scaleX(${1 / (1 + 2.5 * f)})`;
        l.e.style.boxShadow = f > 0.01 ? `0 0 calc(${2 * f} * var(--u)) #ffe08a` : "";
      }
      op(l.e, x <= 1.02 ? (l.lap ? 0.9 : crowd) : 0);
    });
    rows.forEach((w) => {
      const g = w.r.g, km = Math.min(lead, w.r.km), fin = lead >= w.r.km;
      const many = rows.length > 10, step = (many ? 66 : 60) / (rows.length - 1); // the six rows were 12% apart
      w.e.style.top = (many ? 15.5 : 18.5) + w.i * step + "%"; w.e.style.height = Math.min(10.5, step * 0.875) + "%";
      w.e.style.opacity = lit(u - 0.4 - w.i * 0.14);
      const x = km / axis * XW, e = w.e.children;
      e[1].style.width = x + "%";
      e[2].style.left = `calc(${X0 + x}% - 1.2 * var(--u))`;
      e[3].style.left = `calc(${X0 + x}% + 4.6 * var(--u))`;
      // seconds since this ace stopped, for the finishing pop
      const tf = T0 + TR * Math.pow(w.r.km / longest.km, 1 / 1.6), since = u - tf;
      const laps = fin ? `<em>地球${(w.r.km / EARTH).toFixed(1)}周</em>` : "";
      const html = fmt(km) + " km" + laps;
      if (w.html !== html) { w.html = html; e[3].innerHTML = html; }
      const p = fin && since >= 0 ? 1 + 0.35 * Math.exp(-since * 5) : 1;
      e[3].style.transform = `translateY(-50%) scale(${p})`; e[3].style.transformOrigin = "0 50%";
      e[1].style.filter = fin ? `brightness(${0.75 + 1.2 * Math.exp(-Math.max(since, 0) * 4)})` : "brightness(1.15)";
      const lk = e[2].querySelector(".lk"), lc = out3(since / 0.35);
      lk.style.opacity = since >= 0 ? 1 - ramp(since, 0.7, 1.6) : 0;
      lk.style.transform = `scale(${2 - lc})`;
      // the value would run off the right edge for the leader, so put it inside the bar
      const inside = x > XW * 0.7;
      e[3].classList.toggle("in", inside);
      if (inside) { e[3].style.left = "auto"; e[3].style.right = `calc(${100 - X0 - x}% + 2.4 * var(--u))`; e[3].style.transformOrigin = "100% 50%"; }
      else e[3].style.right = "auto";
      if (g.shape === "f14") {
        // the bars keep speeding up, so fold the wings as it gathers speed and open them once it stops
        const sw = ramp(u, T0 + TR * 0.2, T0 + TR * 0.55) * (1 - ramp(since, 0, 0.5));
        e[2].querySelectorAll(".pl-edge, .pl-body").forEach((pa) => pa.setAttribute("d", planeD("f14", sw)));
      }
    });
  }

  // every route at once, while the globe makes two full turns
  function lap(u) {
    useGame(null);
    // (the parts of the full movie turn at the same rate as the presentation: 20 degrees a second)
    look(12, (PART === "endreal" ? 20 : -60) + (PART ? 20 * u : 720 * clamp(u / LAP)), 3.9);
    root.querySelectorAll("#c-lap .p").forEach((e, i) => {
      e.style.opacity = lit(u - 0.8 - i * 0.7);
    });
  }

  function frame(t) {
    t = SHORT < 0 ? clamp(t, 0, TOTAL - 1e-4) : START[SHORT] + clamp(t, 0, LEN[SHORT] - 1e-4);
    const tr = t - RACE_AT;
    let n = 0;
    while (n < ORDER.length - 1 && t >= START[n + 1]) n++;
    const sc = t < NOTICE ? "notice" : t < INTRO ? (MOVIE && !PART ? "prof" : "intro") : tr < 0 ? "flight" : tr < RACE ? "race" : t < LAP_AT ? "end" : "lap";
    clearFx();
    op(el.notice, sc === "notice" ? 1 : 0);
    op(el.shot, sc === "notice" ? 1 : 0);
    op(el.intro, sc === "intro" ? 1 : 0);
    if (el.prof) op(el.prof, sc === "prof" ? 1 : 0);
    op(el.flight, sc === "flight" ? (MOVIE ? Math.max(ramp(t, START[n], START[n] + 0.4), 1e-3) : 1) : 0);
    op(el.race, sc === "race" || sc === "end" ? (sc === "race" ? 1 : 1 - ramp(tr, RACE, RACE + 0.8)) : 0);
    op(el.end, sc === "end" ? ramp(tr, RACE + 0.3, RACE + 1.2) : 0);
    op(el.lap, sc === "lap" ? 1 : 0);
    $("globe").style.filter = sc === "race" || sc === "end" ? "brightness(.15)" : "";
    $("gnodes").style.display = sc === "flight" ? "" : "none";
    if (sc === "notice") {
      useGame(null);
      q("#c-shot i").style.transform = `scale(${1.02 + 0.06 * t / NOTICE})`; // slowly closing in
    }
    else if (sc === "intro") intro(t - NOTICE);
    else if (sc === "prof") prof(fly[n], t, LAND[n]);
    else if (sc === "flight") flight(fly[n], t - START[n], n);
    else if (sc === "lap") lap(t - LAP_AT);
    else race(tr);
    // at every cut a line of light runs down the screen, drawing black over the old scene,
    // then runs down again to uncover the new one
    const W = 0.32, cut = SHORT >= 0 ? undefined : MOVIE ? undefined : [0, NOTICE, ...START, RACE_AT, LAP_AT].find((c) => Math.abs(t - c) < W);
    const fade = PART === "end" ? Math.max(1 - ramp(t, 0, 1), ramp(t, TOTAL - 0.6, TOTAL - 0.05)) : PART === "endreal" ? Math.max(1 - ramp(t, 0, 0.6), ramp(t, TOTAL - 2.2, TOTAL - 0.2)) :
      MOVIE ? Math.max(1 - ramp(t, 0, 1), ramp(t, TOTAL - 1.5, TOTAL - 0.05)) : ramp(t, TOTAL - 2.2, TOTAL - 0.2);
    op(el.black, cut !== undefined ? 1 : fade);
    let top = 0, bottom = 0, line = -1;
    if (cut !== undefined) {
      if (t < cut) bottom = 100 * (1 - (line = smooth((t - cut + W) / W)));
      else top = 100 * (line = smooth((t - cut) / W));
    }
    el.black.style.clipPath = `inset(${top}% 0 ${bottom}% 0)`;
    op(el.line, line >= 0 ? 1 : 0);
    el.line.style.top = line * 100 + "%";
    if (sc !== "flight" && sc !== "prof") onGlobe.forEach((r) => (r.g.g3.group.visible = sc !== "intro"));
    globeFrame(0);
    // these need the camera where this frame has put it
    if (sc === "flight") { heading(fly[n], t - START[n], LAND[n]); flightFx(fly[n], t - START[n], LAND[n]); }
  }

  // ---------- playback ----------
  const TIME = SHORT < 0 ? TOTAL : LEN[SHORT];
  window.CMP_FRAME = frame; window.CMP_TOTAL = TIME;
  window.CMP_AT = PART === "endreal" ? RACE + ENDING + 24 : SHORT < 0 || EXTRA ? 0 : START[SHORT]; // where in the soundtrack it starts
  window.CMP_SONG = PART === "endreal" ? "movie_end.m4a" : MOVIE ? `movie_${MOVIE}.m4a` : EXTRA ? `short_${ORDER[0]}.m4a` : "mix.m4a"; // and the soundtrack, in bgm/
  let t = +(opt.get("t") || 0), playing = false, last = 0, drift = 0;
  const audio = new Audio();
  let sound = false; // no soundtrack: run silent
  // Loaded whole, because a simple local web server can't seek inside a file.
  try {
    const res = SHORT < 0 && await fetch("bgm/" + window.CMP_SONG, { cache: "no-cache" });
    if (res && res.ok) { audio.src = URL.createObjectURL(await res.blob()); sound = true; }
  } catch (e) {}
  // On the web there is no soundtrack, and the flights can be watched on the map itself:
  // play only the bar race and the summary, starting by itself and stopping on the summary.
  const web = !sound && !opt.has("export"), touch = matchMedia("(pointer: coarse)").matches;
  let lo = 0, hi = TIME;
  if (web && SHORT < 0) { lo = RACE_AT + 0.35; hi = LAP_AT - 0.35; t = opt.has("t") ? clamp(t, lo, hi) : lo; }
  const go = document.createElement("div");
  go.id = "c-go"; go.innerHTML = "<div>&#9654; " + (touch ? "タップで再生<br><small style='font-size:.6em;color:#9fc4d8'>スマホは横向きがおすすめです" : "クリックで再生<br><small style='font-size:.6em;color:#9fc4d8'>Space・クリック: 再生と停止 / ← →: 5秒 / Home: 最初から / F11: 全画面") + "</small></div>";
  if (!opt.has("export")) document.body.appendChild(go);
  function play(on) {
    playing = on; go.style.display = on || (!web && t > 0) || (web && t >= hi) ? "none" : ""; // keep the summary clear
    if (!sound) return;
    if (on) { audio.currentTime = t; audio.play().catch(() => {}); } else audio.pause();
  }
  function jump(x) { t = clamp(x, lo, hi); if (sound) audio.currentTime = t; frame(t); }
  if (web) {
    el.song.style.visibility = "hidden"; // names the music, so it needs the music
    const back = document.createElement("a");
    back.id = "c-back"; back.href = location.pathname; back.textContent = "× 地図に戻る";
    back.onclick = (e) => e.stopPropagation();
    document.body.appendChild(back);
  }
  addEventListener("click", () => { if (t >= hi) jump(lo); play(!playing); });
  addEventListener("keydown", (e) => {
    if (e.code === "Space") { e.preventDefault(); if (t >= hi) jump(lo); play(!playing); }
    else if (e.code === "ArrowLeft") jump(t - 5);
    else if (e.code === "ArrowRight") jump(t + 5);
    else if (e.code === "Home") jump(lo);
  });
  addEventListener("resize", () => { frame(t); });
  frame(t);
  if (opt.has("export")) return;
  if (web) play(true);
  requestAnimationFrame(function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.1); last = now;
    if (playing) {
      t += dt;
      // Stay with the soundtrack by running very slightly fast or slow. audio.currentTime moves in
      // coarse steps, so following it directly would shake the picture.
      if (sound && !audio.paused && audio.currentTime > 0) {
        const d = audio.currentTime - t;
        if (Math.abs(d) > 0.4) { t += d; drift = 0; }
        else { drift += (d - drift) * Math.min(dt, 1); t += clamp(drift * 0.2, -0.02, 0.02) * dt; }
      }
      if (t >= hi) { t = hi; play(false); }
      frame(t);
    }
    requestAnimationFrame(loop);
  });
})();
