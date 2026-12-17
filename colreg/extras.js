/* NavTool COLREG – Erweiterungen: Lichter-Sektoren, Sektorenfeuer, Buchstabiertafel
   Nutzt state.lang aus app.js. Wird von app.js (applyLanguage) über window.renderExtras neu gezeichnet. */
(function () {
  'use strict';
  var R = Math.PI / 180;
  var COL = { white: '#f7f4fb', red: '#ff4d57', green: '#7cf2b6', yellow: '#ffd166', teal: '#7cf2b6', mute: '#9072c5', ink: '#08050d' };
  function L() { return (typeof state !== 'undefined' && state.lang === 'en') ? 'en' : 'de'; }
  function tr(de, en) { return L() === 'en' ? en : de; }
  function f(n) { return String(n).replace('.', L() === 'en' ? '.' : ','); }
  function P(cx, cy, r, a) { return [cx + Math.sin(a * R) * r, cy - Math.cos(a * R) * r]; }
  function pt(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  function ann(cx, cy, r1, r2, a1, a2) {
    var large = (a2 - a1) > 180 ? 1 : 0;
    return 'M' + pt(P(cx, cy, r2, a1)) + ' A' + r2 + ' ' + r2 + ' 0 ' + large + ' 1 ' + pt(P(cx, cy, r2, a2)) +
      ' L' + pt(P(cx, cy, r1, a2)) + ' A' + r1 + ' ' + r1 + ' 0 ' + large + ' 0 ' + pt(P(cx, cy, r1, a1)) + ' Z';
  }
  function wedge(cx, cy, r, a1, a2) {
    var large = (a2 - a1) > 180 ? 1 : 0;
    return 'M' + cx + ' ' + cy + ' L' + pt(P(cx, cy, r, a1)) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + pt(P(cx, cy, r, a2)) + ' Z';
  }
  function T(x, y, s, col, anc, size, w) {
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="' + (size || 12) + '" font-weight="' + (w || 800) + '" text-anchor="' + (anc || 'middle') +
      '" font-family="Inter,system-ui,sans-serif" paint-order="stroke" stroke="' + COL.ink + '" stroke-width="3.2" stroke-linejoin="round">' + s + '</text>';
  }
  function norm(a) { return ((a % 360) + 360) % 360; }
  function dot(c) { return '<i class="xdot" style="background:' + c + ';box-shadow:0 0 10px ' + c + '"></i>'; }

  /* =====================================================
     1) SICHTBARKEIT / LICHTER-SEKTOREN
  ===================================================== */
  var vis = { type: 'power', theta: 40 };

  var TYPES = {
    power: { de: 'Maschinenfahrzeug', en: 'Power-driven vessel' },
    sail: { de: 'Segelfahrzeug', en: 'Sailing vessel' },
    tow: { de: 'Schlepper', en: 'Tug (towing)' }
  };

  function visibleLights(theta, type) {
    var t = norm(theta), res = { mast: false, green: false, red: false, stern: false, tow: false };
    var starb = t <= 112.5, port = t >= 247.5, back = t >= 112.5 && t <= 247.5;
    res.green = starb; res.red = port; res.stern = back;
    res.mast = (starb || port) && type !== 'sail';
    res.tow = back && type === 'tow';
    return res;
  }

  function visSVG() {
    var cx = 230, cy = 230, th = norm(vis.theta), v = visibleLights(th, vis.type), g = '';
    function op(on) { return on ? 0.92 : 0.16; }
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="190" fill="rgba(124,242,182,.03)" stroke="#b7a3d9" stroke-opacity=".22"/>';
    for (var a = 0; a < 360; a += 10) {
      var big = a % 90 === 0, l = big ? 12 : (a % 30 === 0 ? 8 : 4), p1 = P(cx, cy, 190, a), p2 = P(cx, cy, 190 - l, a);
      g += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="#b7a3d9" stroke-opacity="' + (big ? .6 : .25) + '"/>';
    }
    // Ringe
    if (vis.type !== 'sail') g += '<path d="' + ann(cx, cy, 142, 164, -112.5, 112.5) + '" fill="' + COL.white + '" opacity="' + op(v.mast) + '" stroke="' + COL.white + '" stroke-opacity=".6"/>';
    g += '<path d="' + ann(cx, cy, 104, 134, 0, 112.5) + '" fill="' + COL.green + '" opacity="' + op(v.green) + '" stroke="' + COL.green + '" stroke-opacity=".7"/>';
    g += '<path d="' + ann(cx, cy, 104, 134, -112.5, 0) + '" fill="' + COL.red + '" opacity="' + op(v.red) + '" stroke="' + COL.red + '" stroke-opacity=".7"/>';
    g += '<path d="' + ann(cx, cy, 104, 134, 112.5, 247.5) + '" fill="' + COL.white + '" opacity="' + op(v.stern) + '" stroke="' + COL.white + '" stroke-opacity=".6"/>';
    if (vis.type === 'tow') g += '<path d="' + ann(cx, cy, 70, 98, 112.5, 247.5) + '" fill="' + COL.yellow + '" opacity="' + op(v.tow) + '" stroke="' + COL.yellow + '" stroke-opacity=".7"/>';
    // Grenzlinien 112,5° / 247,5° und querab
    [112.5, 247.5].forEach(function (a2) {
      var p1 = P(cx, cy, 52, a2), p2 = P(cx, cy, 176, a2);
      g += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="#ffd166" stroke-width="1.6" stroke-dasharray="5 4"/>';
    });
    [90, 270].forEach(function (a2) {
      var p1 = P(cx, cy, 52, a2), p2 = P(cx, cy, 176, a2);
      g += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="#b7a3d9" stroke-opacity=".35" stroke-dasharray="2 5"/>';
    });
    var lb = [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']];
    lb.forEach(function (x) { var p = P(cx, cy, 206, x[0]); g += T(p[0] + (x[0] === 90 ? 4 : x[0] === 270 ? -4 : 0), p[1] + 4, x[1], COL.mute, x[0] === 90 ? 'start' : x[0] === 270 ? 'end' : 'middle', 11); if (x[0] === 90 || x[0] === 270) g += T(p[0] + (x[0] === 90 ? 4 : -4), p[1] + 17, tr('querab', 'abeam'), COL.mute, x[0] === 90 ? 'start' : 'end', 9, 600); });
    var p112 = P(cx, cy, 178, 112.5), p247 = P(cx, cy, 178, 247.5);
    g += T(p112[0] + 6, p112[1] + 12, f('112.5') + '°', COL.yellow, 'start', 12);
    g += T(p247[0] - 6, p247[1] + 12, f('247.5') + '°', COL.yellow, 'end', 12);
    // Beschriftung der Sektorbreiten
    var m1 = P(cx, cy, 153, 0); if (vis.type !== 'sail') g += T(m1[0], m1[1] + 4, '225°', '#ffffff', 'middle', 12);
    var m2 = P(cx, cy, 119, 56); g += T(m2[0], m2[1] + 4, f('112.5') + '°', '#10071f', 'middle', 11);
    var m3 = P(cx, cy, 119, -56); g += T(m3[0], m3[1] + 4, f('112.5') + '°', '#ffffff', 'middle', 11);
    var m4 = P(cx, cy, 119, 180); g += T(m4[0], m4[1] + 4, '135°', '#ffffff', 'middle', 12);
    if (vis.type === 'tow') { var m5 = P(cx, cy, 84, 180); g += T(m5[0], m5[1] + 4, '135°', '#ffffff', 'middle', 11); }
    // Schiff
    g += '<path d="M230 196 C241 208 245 228 244 254 L216 254 C215 228 219 208 230 196Z" fill="#110c1b" stroke="#f1eef7" stroke-width="2"/>';
    var lights = '';
    if (vis.type !== 'sail') lights += '<circle cx="230" cy="222" r="4.2" fill="' + COL.white + '"/>';
    if (vis.type === 'tow') lights += '<circle cx="230" cy="212" r="4.2" fill="' + COL.white + '"/><circle cx="230" cy="249" r="3.4" fill="' + COL.yellow + '"/>';
    lights += '<circle cx="221" cy="228" r="3.6" fill="' + COL.red + '"/><circle cx="239" cy="228" r="3.6" fill="' + COL.green + '"/><circle cx="230" cy="' + (vis.type === 'tow' ? 253 : 251) + '" r="3.2" fill="' + COL.white + '"/>';
    g += lights;
    g += T(cx, cy + 6 + 40, tr('BUG ↑', 'BOW ↑'), COL.mute, 'middle', 9);
    // Beobachter
    var o = P(cx, cy, 190, th), ob = P(cx, cy, 176, th);
    g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ob[0].toFixed(1) + '" y2="' + ob[1].toFixed(1) + '" stroke="#7cf2b6" stroke-width="1.6" stroke-dasharray="4 4"/>';
    g += '<g transform="translate(' + o[0].toFixed(1) + ' ' + o[1].toFixed(1) + ')"><circle r="13" fill="#10071f" stroke="#7cf2b6" stroke-width="2.4"/><ellipse rx="6.5" ry="4" fill="none" stroke="#7cf2b6" stroke-width="1.8"/><circle r="1.9" fill="#7cf2b6"/></g>';
    var lp = P(cx, cy, 214 + (th > 90 && th < 270 ? 8 : 0), th);
    g += T(Math.max(30, Math.min(430, lp[0])), lp[1] + 4 + (th > 90 && th < 270 ? 6 : 0), f(Math.round(th * 10) / 10) + '°', COL.teal, 'middle', 13);
    return '<svg viewBox="-30 0 520 460" class="x-svg" role="img" aria-label="' + tr('Sichtbereiche der Lichter', 'Visibility sectors of vessel lights') + '">' + g + '</svg>';
  }

  function visInfo() {
    var th = norm(vis.theta), v = visibleLights(th, vis.type), items = [];
    if (v.mast) items.push([COL.white, tr('Topplicht (weiß)', 'Masthead light (white)')]);
    if (v.green) items.push([COL.green, tr('Seitenlicht Steuerbord (grün)', 'Starboard sidelight (green)')]);
    if (v.red) items.push([COL.red, tr('Seitenlicht Backbord (rot)', 'Port sidelight (red)')]);
    if (v.stern) items.push([COL.white, tr('Hecklicht (weiß)', 'Sternlight (white)')]);
    if (v.tow) items.push([COL.yellow, tr('Schlepplicht (gelb)', 'Towing light (yellow)')]);
    var head = (th <= 5 || th >= 355), msg, rule;
    if (head) {
      msg = tr('Du siehst beide Seitenlichter' + (vis.type === 'sail' ? '' : ' und das Topplicht') + ': Das Fahrzeug kommt dir (fast) genau entgegen.', 'You see both sidelights' + (vis.type === 'sail' ? '' : ' and the masthead light') + ': the vessel is approaching nearly head-on.');
      rule = tr('Regel 14 (Gegenkurs): Beide weichen früh nach Steuerbord aus und passieren Backbord an Backbord.', 'Rule 14 (head-on): both alter course to starboard early and pass port to port.');
    } else if (v.green) {
      msg = tr('Du siehst das grüne Licht: Du liegst an der Steuerbordseite des anderen Fahrzeugs. Es hat dich an seiner Steuerbordseite.', 'You see the green light: you are on the other vessel’s starboard side. It has you on its starboard side.');
      rule = tr('Regel 15 (kreuzende Kurse): Das andere Fahrzeug ist ausweichpflichtig, du bist Kurshalter.', 'Rule 15 (crossing): the other vessel gives way, you stand on.');
    } else if (v.red) {
      msg = tr('Du siehst das rote Licht: Du liegst an der Backbordseite des anderen Fahrzeugs. Du hast es an deiner Steuerbordseite.', 'You see the red light: you are on the other vessel’s port side. You have it on your starboard side.');
      rule = tr('Regel 15 (kreuzende Kurse): Du bist ausweichpflichtig. Weiche früh und deutlich aus, am besten hinter dem Heck des anderen.', 'Rule 15 (crossing): you give way. Act early and substantially, preferably passing astern.');
    } else {
      msg = tr('Du siehst nur das Hecklicht (135°-Sektor): Du siehst das Fahrzeug von hinten.', 'You see only the sternlight (135° sector): you are looking at the vessel from astern.');
      rule = tr('Regel 13 (Überholen): Kommst du mehr als 22,5° achterlicher als querab heran, bist du Überholer und ausweichpflichtig.', 'Rule 13 (overtaking): approaching from more than 22.5° abaft the beam, you are the overtaking vessel and keep clear.');
    }
    if (th > 90 && th < 112.5) msg += ' ' + tr('Achtung: Zwischen 90° und 112,5° siehst du noch das Seitenlicht, aber schon fast das Hecklicht.', 'Note: between 90° and 112.5° you still see the sidelight but are close to the sternlight sector.');
    var html = '<div class="x-lights">' + items.map(function (i) { return '<span class="x-chip">' + dot(i[0]) + i[1] + '</span>'; }).join('') + '</div>';
    html += '<p class="x-msg">' + msg + '</p><p class="x-rule">' + rule + '</p>';
    return html;
  }

  function visBar() {
    var W = 460, H = 96, x0 = 12, w = W - 24, g = '';
    function X(a) { return x0 + (a / 360) * w; }
    var segs = [[0, 112.5, COL.green, tr('Grün + Topplicht', 'Green + masthead')], [112.5, 247.5, COL.white, tr('Hecklicht', 'Sternlight')], [247.5, 360, COL.red, tr('Rot + Topplicht', 'Red + masthead')]];
    segs.forEach(function (s) {
      g += '<rect x="' + X(s[0]).toFixed(1) + '" y="26" width="' + (X(s[1]) - X(s[0])).toFixed(1) + '" height="30" rx="4" fill="' + s[2] + '" opacity=".88"/>';
      g += '<text x="' + ((X(s[0]) + X(s[1])) / 2).toFixed(1) + '" y="46" fill="#0f071d" font-size="11" font-weight="800" text-anchor="middle" font-family="Inter,system-ui,sans-serif">' + s[3] + '</text>';
    });
    [0, 90, 112.5, 180, 247.5, 270, 360].forEach(function (a) {
      var key = a === 112.5 || a === 247.5;
      g += '<line x1="' + X(a).toFixed(1) + '" y1="22" x2="' + X(a).toFixed(1) + '" y2="62" stroke="' + (key ? COL.yellow : '#b7a3d9') + '" stroke-opacity="' + (key ? 1 : .35) + '" stroke-dasharray="' + (key ? '' : '2 3') + '"/>';
      if (a !== 90 && a !== 270) g += T(X(a), 78, f(a) + '°', key ? COL.yellow : COL.mute, a === 0 ? 'start' : a === 360 ? 'end' : 'middle', 11);
    });
    var tp = X(norm(vis.theta));
    g += '<polygon points="' + (tp - 6).toFixed(1) + ',12 ' + (tp + 6).toFixed(1) + ',12 ' + tp.toFixed(1) + ',23" fill="' + COL.teal + '"/>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="x-svg x-bar" role="img" aria-label="' + tr('Gradleiste der Lichtsektoren', 'Degree strip of light sectors') + '">' + g + '</svg>';
  }

  function renderVisibility() {
    var root = document.getElementById('visRoot'); if (!root) return;
    var types = Object.keys(TYPES).map(function (k) { return '<button type="button" class="chip' + (vis.type === k ? ' active' : '') + '" data-vtype="' + k + '">' + TYPES[k][L()] + '</button>'; }).join('');
    root.innerHTML =
      '<div class="x-grid">' +
      '<div class="x-panel"><div class="chip-row" style="margin:0 0 10px">' + types + '</div><div id="visSvg">' + visSVG() + '</div>' +
      '<label class="x-slide"><span>' + tr('Du siehst das Schiff aus Richtung (ab Bug, im Uhrzeigersinn)', 'You view the vessel from (relative to its bow, clockwise)') + '</span><input id="visSlider" type="range" min="0" max="359" step="1" value="' + Math.round(vis.theta) + '"></label>' +
      '<div class="chip-row" style="margin:8px 0 0">' + [[0, tr('Voraus 0°', 'Ahead 0°')], [90, tr('Stb. querab 90°', 'Stbd abeam 90°')], [135, tr('Achterlich 135°', 'Abaft 135°')], [180, tr('Achteraus 180°', 'Astern 180°')], [270, tr('Bb. querab 270°', 'Port abeam 270°')]].map(function (b) { return '<button type="button" class="chip" data-vset="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="x-panel"><h3 class="x-h">' + tr('Was siehst du?', 'What do you see?') + '</h3><div id="visInfo">' + visInfo() + '</div>' +
      '<h3 class="x-h" style="margin-top:18px">' + tr('Gradleiste (ab Bug)', 'Degree strip (from bow)') + '</h3><div id="visBar">' + visBar() + '</div></div>' +
      '</div>' +
      '<div class="x-cards">' +
      xcard('225°', tr('Topplicht', 'Masthead light'), tr('Weißes Licht, sichtbar von recht voraus bis 22,5° achterlicher als querab, auf beiden Seiten (2 × 112,5° = 225°). Fehlt bei Seglern unter Segel.', 'White light shown from dead ahead to 22.5° abaft the beam on both sides (2 × 112.5° = 225°). Not shown by vessels under sail only.'), COL.white) +
      xcard(f('112.5') + '°', tr('Seitenlichter', 'Sidelights'), tr('Grün an Steuerbord, rot an Backbord, jeweils von recht voraus bis 22,5° achterlicher als querab (90° + 22,5° = 112,5°).', 'Green to starboard, red to port, each from dead ahead to 22.5° abaft the beam (90° + 22.5° = 112.5°).'), COL.green) +
      xcard('135°', tr('Hecklicht', 'Sternlight'), tr('Weiß, 67,5° nach jeder Seite von recht achteraus. 112,5° + 112,5° + 135° = 360°: Die drei Lichter schließen den Kreis lückenlos.', 'White, 67.5° each side of dead astern. 112.5° + 112.5° + 135° = 360°: the three lights close the circle.'), COL.white) +
      xcard('135°', tr('Schlepplicht', 'Towing light'), tr('Gelb, gleicher Sektor wie das Hecklicht, senkrecht darüber. Zeigt, dass ein Schleppverband vor dir liegt.', 'Yellow, same sector as the sternlight, directly above it. Shows a vessel is towing.'), COL.yellow) +
      xcard('360°', tr('Rundumlicht', 'All-round light'), tr('Sichtbar aus jeder Richtung (z. B. Ankerlicht, Rundumlichter für Manövrierunfähigkeit, Fischerei).', 'Visible from every direction (e.g. anchor light, all-round lights of vessels not under command or fishing).'), COL.teal) +
      xcard('<20 m', tr('Dreifarbenlaterne', 'Tricolour lantern'), tr('Kleine Segelfahrzeuge dürfen Rot, Grün und Weiß in einer Laterne im Masttopp zeigen. Die Sektoren sind dieselben.', 'Small sailing vessels may show red, green and white in one lantern at the masthead. The sectors are the same.'), COL.red) +
      '</div>';
    root.querySelectorAll('[data-vtype]').forEach(function (b) { b.onclick = function () { vis.type = b.dataset.vtype; renderVisibility(); }; });
    root.querySelectorAll('[data-vset]').forEach(function (b) { b.onclick = function () { vis.theta = Number(b.dataset.vset); renderVisibility(); }; });
    var sl = document.getElementById('visSlider');
    sl.oninput = function () { vis.theta = Number(sl.value); document.getElementById('visSvg').innerHTML = visSVG(); document.getElementById('visInfo').innerHTML = visInfo(); document.getElementById('visBar').innerHTML = visBar(); };
  }
  function xcard(big, title, text, col) {
    return '<div class="x-card"><div class="x-big" style="color:' + col + '">' + big + '</div><h4>' + title + '</h4><p>' + text + '</p></div>';
  }

  /* =====================================================
     2) SEKTORENFEUER
  ===================================================== */
  var sec = { beta: 168 };
  // Sektorgrenzen als Peilung vom Schiff zum Feuer (von See aus gesehen)
  var SECT = [
    { a: 145, b: 175, c: COL.green, k: 'green' },
    { a: 175, b: 185, c: COL.white, k: 'white' },
    { a: 185, b: 215, c: COL.red, k: 'red' }
  ];
  function sectorOf(beta) { for (var i = 0; i < SECT.length; i++) if (beta >= SECT[i].a && beta < SECT[i].b) return SECT[i]; return null; }

  function secSVG() {
    var W = 520, H = 400, Lx = 260, Ly = 330, Rmax = 270, beta = sec.beta, cur = sectorOf(beta), g = '';
    g += '<rect width="' + W + '" height="' + H + '" rx="14" fill="#0e0719"/>';
    // Meer-Raster
    for (var r = 60; r <= 240; r += 60) g += '<circle cx="' + Lx + '" cy="' + Ly + '" r="' + r + '" fill="none" stroke="#b7a3d9" stroke-opacity=".08"/>';
    // Sektoren (Azimut vom Feuer zum Schiff = Peilung − 180)
    SECT.forEach(function (s) {
      var on = cur === s;
      g += '<path d="' + wedge(Lx, Ly, Rmax, s.a - 180, s.b - 180) + '" fill="' + s.c + '" opacity="' + (on ? .34 : .13) + '"/>';
      [s.a, s.b].forEach(function (bb) {
        var e = P(Lx, Ly, Rmax, bb - 180);
        g += '<line x1="' + Lx + '" y1="' + Ly + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '" stroke="' + s.c + '" stroke-opacity=".55" stroke-dasharray="5 5"/>';
      });
    });
    // Beschriftung der Sektorgrenzen (Peilung zum Feuer)
    [[145, 'end'], [175, 'end'], [185, 'start'], [215, 'start']].forEach(function (x) {
      var e = P(Lx, Ly, Rmax + 12, x[0] - 180); g += T(e[0] + (x[1] === 'end' ? -2 : 2), e[1] + 4, x[0] + '°', COL.mute, x[1] === 'end' ? 'end' : 'start', 11);
    });
    // Gefahr (Untiefe) im roten Sektor
    var rx = 308, ry = 236;
    g += '<defs><pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#ff4d57" stroke-width="2" stroke-opacity=".55"/></pattern></defs>';
    g += '<path d="M' + (rx - 34) + ' ' + ry + ' q10 -26 38 -22 q30 4 26 30 q-6 24 -36 20 q-26 -4 -28 -28z" fill="url(#hz)" stroke="#ff4d57" stroke-opacity=".7"/>';
    g += T(rx + 8, ry + 52, tr('Untiefe', 'Shoal'), '#ff8f96', 'middle', 11);
    // Land
    g += '<path d="M0 ' + (Ly + 8) + ' Q120 ' + (Ly - 4) + ' ' + (Lx - 40) + ' ' + (Ly + 6) + ' L' + (Lx + 40) + ' ' + (Ly + 6) + ' Q400 ' + (Ly - 4) + ' ' + W + ' ' + (Ly + 14) + ' L' + W + ' ' + H + ' L0 ' + H + ' Z" fill="#26301f" stroke="#58704a" stroke-width="2"/>';
    g += T(80, Ly + 44, tr('LAND', 'LAND'), '#6f8a5f', 'middle', 11);
    // Leuchtturm
    var lc = cur ? cur.c : '#645d70';
    g += '<g transform="translate(' + Lx + ' ' + (Ly + 4) + ')"><circle r="' + (cur ? 26 : 0) + '" fill="' + lc + '" opacity=".22"/><path d="M-9 0 L-5 -38 L5 -38 L9 0 Z" fill="#f1eef7" stroke="#08050c"/><rect x="-6" y="-46" width="12" height="9" fill="' + lc + '" stroke="#08050c"/><path d="M-8 -46 L0 -54 L8 -46Z" fill="#c24b4b"/></g>';
    g += T(Lx, Ly + 30, tr('Sektorenfeuer', 'Sector light'), COL.mute, 'middle', 11);
    // Schiff
    var sx = Lx - 190 * Math.sin(beta * R), sy = Ly + 190 * Math.cos(beta * R);
    g += '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + Lx + '" y2="' + (Ly - 30) + '" stroke="' + lc + '" stroke-width="1.6" stroke-dasharray="3 5" stroke-opacity=".8"/>';
    g += '<g transform="translate(' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ') rotate(' + beta + ')"><path d="M0-17C7-8 9 4 8 13L0 10-8 13C-9 4-7-8 0-17Z" fill="#110c1b" stroke="#f1eef7" stroke-width="2"/><circle cx="0" cy="-3" r="3.4" fill="' + lc + '"/></g>';
    g += T(sx + (sx > Lx ? 20 : -20), sy - 8, tr('Peilung', 'Bearing') + ' ' + Math.round(beta) + '°', COL.teal, sx > Lx ? 'start' : 'end', 12);
    // Legende
    g += '<g>';
    [[COL.green, tr('Grün', 'Green'), 14], [COL.white, tr('Weiß', 'White'), 92], [COL.red, tr('Rot', 'Red'), 170]].forEach(function (l) { g += '<circle cx="' + (l[2] + 6) + '" cy="20" r="5" fill="' + l[0] + '"/>' + T(l[2] + 16, 24, l[1], '#baa6db', 'start', 11); });
    g += '</g>';
    g += T(W - 12, 24, tr('Peilungen vom Schiff zum Feuer (rwP)', 'Bearings from ship to light (true)'), COL.mute, 'end', 10, 700);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="x-svg" role="img" aria-label="' + tr('Sektorenfeuer mit weißem, rotem und grünem Sektor', 'Sector light with white, red and green sectors') + '">' + g + '</svg>';
  }
  function secInfo() {
    var cur = sectorOf(sec.beta), b = Math.round(sec.beta), col, name, msg, ds;
    if (!cur) { col = '#645d70'; name = tr('außerhalb der Sektoren', 'outside the sectors'); msg = tr('Das Feuer ist in diesem Beispiel außerhalb der drei Sektoren nicht sichtbar bzw. nicht als Leitsignal ausgelegt. Fahre zurück in den weißen Sektor.', 'In this example the light gives no guidance outside the three sectors. Return to the white sector.'); }
    else if (cur.k === 'white') { col = COL.white; name = tr('Weißer Sektor', 'White sector'); msg = tr('Du siehst weißes Licht: Du liegst im sicheren Fahrwasser. Kurs halten (hier Kurs ≈ ' + b + '°, direkt auf das Feuer zu).', 'You see white light: you are in the safe channel. Hold your course (here ≈ ' + b + '°, straight towards the light).'); }
    else if (cur.k === 'red') { col = COL.red; name = tr('Roter Sektor', 'Red sector'); msg = tr('Du siehst rotes Licht: Du liegst zu weit backbord der Fahrrinne, auf der Gefahrenseite (Untiefe). Steuere nach Steuerbord, bis das Licht weiß wird.', 'You see red light: you are too far to port of the fairway, on the danger side (shoal). Alter to starboard until the light turns white.'); }
    else { col = COL.green; name = tr('Grüner Sektor', 'Green sector'); msg = tr('Du siehst grünes Licht: Du liegst zu weit steuerbord der Fahrrinne. Steuere nach Backbord, bis das Licht weiß wird.', 'You see green light: you are too far to starboard of the fairway. Alter to port until the light turns white.'); }
    var edge = '';
    [175, 185, 145, 215].forEach(function (e) { if (Math.abs(sec.beta - e) <= 1.5) edge = tr('Farbwechsel: Du liegst auf der Sektorgrenze ' + e + '°. Diese Peilung ist eine Standlinie, die du in die Karte einträgst.', 'Colour change: you are on the sector limit ' + e + '°. This bearing is a position line to plot on the chart.'); });
    return '<div class="x-lights"><span class="x-chip">' + dot(col) + name + '</span><span class="x-chip">' + tr('Peilung zum Feuer', 'Bearing to light') + ' ' + b + '°</span></div><p class="x-msg">' + msg + '</p>' + (edge ? '<p class="x-rule">' + edge + '</p>' : '');
  }
  function renderSectorLights() {
    var root = document.getElementById('secRoot'); if (!root) return;
    root.innerHTML =
      '<div class="x-grid"><div class="x-panel"><div id="secSvg">' + secSVG() + '</div>' +
      '<label class="x-slide"><span>' + tr('Position des Schiffs: Peilung zum Feuer (°)', 'Ship position: bearing to the light (°)') + '</span><input id="secSlider" type="range" min="135" max="225" step="0.5" value="' + sec.beta + '"></label>' +
      '<div class="chip-row" style="margin:8px 0 0">' + [[160, tr('Grüner Sektor', 'Green sector')], [180, tr('Weißer Sektor', 'White sector')], [200, tr('Roter Sektor', 'Red sector')], [175, tr('Grenze 175°', 'Limit 175°')]].map(function (b) { return '<button type="button" class="chip" data-sset="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="x-panel"><h3 class="x-h">' + tr('Was zeigt das Feuer?', 'What does the light show?') + '</h3><div id="secInfo">' + secInfo() + '</div>' +
      '<h3 class="x-h" style="margin-top:18px">' + tr('Kennung lesen', 'Reading the characteristic') + '</h3>' +
      '<div class="x-code"><b>Oc WRG 10s 25m 15/12/12M</b><span>' + tr('Oc = unterbrochenes Feuer · WRG = weiß, rot, grün · 10 s = Periode · 25 m = Feuerhöhe · 15/12/12 M = Tragweite je Farbe in Seemeilen', 'Oc = occulting · WRG = white, red, green · 10 s = period · 25 m = elevation · 15/12/12 M = range per colour in nautical miles') + '</span></div></div></div>' +
      '<div class="x-cards">' +
      xcard('W R G', tr('Was ist ein Sektorenfeuer?', 'What is a sector light?'), tr('Ein Leuchtfeuer, das je nach Blickrichtung in verschiedenen Farben leuchtet. Weißer Sektor = sicheres Fahrwasser, roter und grüner Sektor = daneben liegende Bereiche, oft mit Untiefen.', 'A lighthouse that shows different colours depending on the viewing direction. White sector = safe channel, red and green sectors = adjacent areas, often with shoals.'), COL.teal) +
      xcard('145°–215°', tr('Wie liest man es?', 'How to read it'), tr('In der Seekarte zeigen farbige Bögen die Sektoren mit Gradzahlen. Die Grenzen sind rechtweisende Peilungen vom Schiff zum Feuer (von See aus gesehen).', 'On the chart, coloured arcs show the sectors with degrees. The limits are true bearings from the ship to the light (seen from seaward).'), COL.white) +
      xcard('⌖', tr('Farbwechsel = Standlinie', 'Colour change = position line'), tr('Wechselt die Farbe, steht das Schiff genau auf der Sektorgrenze. Die Grenzpeilung wird als Standlinie in die Karte eingetragen.', 'When the colour changes, the ship is exactly on the sector limit. Plot that bearing on the chart as a position line.'), COL.yellow) +
      xcard('±', tr('Grenzen sind nicht scharf', 'Limits are not sharp'), tr('Am Übergang liegt eine kleine Zone, in der Farben ineinander laufen. Verlasse dich bei engen Passagen nie nur auf den Farbwechsel.', 'A small transition zone blurs the colours at the limit. In narrow passages never rely on the colour change alone.'), COL.red) +
      xcard('IALA', tr('Farbzuordnung', 'Colour logic'), tr('Im Beispiel (Anflug von See, IALA-A): Rot an Backbord, Grün an Steuerbord. Maßgeblich sind immer Seekarte und Leuchtfeuerverzeichnis.', 'In the example (approach from seaward, IALA-A): red to port, green to starboard. The chart and light list are always decisive.'), COL.green) +
      xcard('⇉', tr('Abgrenzung: Richtfeuer', 'Not the same: leading lights'), tr('Richtfeuer sind zwei Feuer, die du zur Deckung bringst (Deckpeilung). Ein Sektorenfeuer ist ein einzelnes Feuer mit Farbsektoren.', 'Leading lights are two lights you line up (transit). A sector light is a single light with coloured sectors.'), COL.white) +
      '</div>';
    root.querySelectorAll('[data-sset]').forEach(function (b) { b.onclick = function () { sec.beta = Number(b.dataset.sset); renderSectorLights(); }; });
    var sl = document.getElementById('secSlider');
    sl.oninput = function () { sec.beta = Number(sl.value); document.getElementById('secSvg').innerHTML = secSVG(); document.getElementById('secInfo').innerHTML = secInfo(); };
  }

  /* =====================================================
     3) BUCHSTABIERTAFEL (NATO / ICAO / IMO)
  ===================================================== */
  var AL = [
    ['A', 'Alfa', 'AL-fah', '.-'], ['B', 'Bravo', 'BRAH-voh', '-...'], ['C', 'Charlie', 'CHAR-lee', '-.-.'], ['D', 'Delta', 'DELL-tah', '-..'],
    ['E', 'Echo', 'ECK-oh', '.'], ['F', 'Foxtrot', 'FOKS-trot', '..-.'], ['G', 'Golf', 'GOLF', '--.'], ['H', 'Hotel', 'hoh-TELL', '....'],
    ['I', 'India', 'IN-dee-ah', '..'], ['J', 'Juliett', 'JEW-lee-ett', '.---'], ['K', 'Kilo', 'KEY-loh', '-.-'], ['L', 'Lima', 'LEE-mah', '.-..'],
    ['M', 'Mike', 'MIKE', '--'], ['N', 'November', 'no-VEM-ber', '-.'], ['O', 'Oscar', 'OSS-cah', '---'], ['P', 'Papa', 'pah-PAH', '.--.'],
    ['Q', 'Quebec', 'keh-BECK', '--.-'], ['R', 'Romeo', 'ROW-me-oh', '.-.'], ['S', 'Sierra', 'see-AIR-rah', '...'], ['T', 'Tango', 'TANG-go', '-'],
    ['U', 'Uniform', 'YOU-nee-form', '..-'], ['V', 'Victor', 'VIK-tah', '...-'], ['W', 'Whiskey', 'WISS-key', '.--'], ['X', 'X-ray', 'ECKS-ray', '-..-'],
    ['Y', 'Yankee', 'YANG-key', '-.--'], ['Z', 'Zulu', 'ZOO-loo', '--..'],
    ['0', 'Zero', 'ZEE-roh', '-----'], ['1', 'One', 'WUN', '.----'], ['2', 'Two', 'TOO', '..---'], ['3', 'Three', 'TREE', '...--'], ['4', 'Four', 'FOW-er', '....-'],
    ['5', 'Five', 'FIFE', '.....'], ['6', 'Six', 'SIX', '-....'], ['7', 'Seven', 'SEV-en', '--...'], ['8', 'Eight', 'AIT', '---..'], ['9', 'Nine', 'NIN-er', '----.']
  ];
  var alText = 'NAVTOOL';
  function morseHtml(m) { return '<span class="x-morse">' + m.split('').map(function (c) { return '<i class="' + (c === '-' ? 'dash' : 'dit') + '"></i>'; }).join('') + '</span>'; }
  function say(txt) {
    try { if (!window.speechSynthesis) return; window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(txt); u.lang = 'en-US'; u.rate = 0.75; window.speechSynthesis.speak(u); } catch (e) { }
  }
  var ac = null;
  function playMorse(str) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var t = ac.currentTime + 0.05, unit = 0.08;
      str.toUpperCase().split('').forEach(function (ch) {
        if (ch === ' ') { t += unit * 4; return; }
        var e = AL.filter(function (a) { return a[0] === ch; })[0]; if (!e) return;
        e[3].split('').forEach(function (s) {
          var o = ac.createOscillator(), gn = ac.createGain(), d = s === '-' ? unit * 3 : unit;
          o.frequency.value = 650; o.connect(gn); gn.connect(ac.destination); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.25, t + 0.01); gn.gain.setValueAtTime(0.25, t + d - 0.01); gn.gain.exponentialRampToValueAtTime(0.0001, t + d);
          o.start(t); o.stop(t + d + 0.02); t += d + unit;
        });
        t += unit * 2;
      });
    } catch (e) { }
  }
  function spellHtml() {
    var chars = alText.toUpperCase().split('').filter(function (c) { return c === ' ' || AL.some(function (a) { return a[0] === c; }); });
    if (!chars.length) return '<p class="x-msg">' + tr('Tippe Buchstaben oder Zahlen ein.', 'Type letters or digits.') + '</p>';
    return '<div class="x-spell">' + chars.map(function (c) {
      if (c === ' ') return '<span class="x-gap"></span>';
      var a = AL.filter(function (x) { return x[0] === c; })[0];
      return '<div class="x-tile"><b>' + a[0] + '</b><span>' + a[1].toUpperCase() + '</span>' + morseHtml(a[3]) + '</div>';
    }).join('') + '</div>';
  }
  function renderAlphabet() {
    var root = document.getElementById('alphaRoot'); if (!root) return;
    var cards = AL.map(function (a, i) {
      return '<button type="button" class="x-letter' + (i >= 26 ? ' digit' : '') + '" data-al="' + i + '"><b>' + a[0] + '</b><strong>' + a[1] + '</strong><em>' + a[2] + '</em>' + morseHtml(a[3]) + '</button>';
    }).join('');
    root.innerHTML =
      '<div class="x-panel x-spellbox"><h3 class="x-h">' + tr('Text buchstabieren', 'Spell a text') + '</h3>' +
      '<div class="x-input"><input id="alInput" type="text" maxlength="40" value="' + alText + '" placeholder="' + tr('z. B. Schiffsname oder Rufzeichen', 'e.g. ship name or call sign') + '" aria-label="' + tr('Text', 'Text') + '"><button type="button" class="chip" id="alSay">' + tr('Vorlesen', 'Read aloud') + '</button><button type="button" class="chip" id="alMorse">' + tr('Morsen', 'Morse') + '</button></div>' +
      '<div id="alSpell">' + spellHtml() + '</div></div>' +
      '<div class="x-letters">' + cards + '</div>' +
      '<p class="x-note">' + tr('Tipp: Auf eine Karte tippen, um das Wort zu hören. Die Zahlen werden im Seefunk meist einzeln gesprochen (Aussprache hier: ICAO-Form „Tree“, „Fower“, „Fife“, „Niner“). Die lange ITU-Form lautet Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.', 'Tip: tap a card to hear the word. Digits are normally spoken one by one in radiotelephony (pronunciation here: ICAO style “Tree”, “Fower”, “Fife”, “Niner”). The long ITU form is Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.') + '</p>';
    var inp = document.getElementById('alInput');
    inp.oninput = function () { alText = inp.value; document.getElementById('alSpell').innerHTML = spellHtml(); };
    document.getElementById('alSay').onclick = function () {
      var words = alText.toUpperCase().split('').map(function (c) { var a = AL.filter(function (x) { return x[0] === c; })[0]; return a ? a[1] : (c === ' ' ? '.' : ''); }).filter(Boolean).join(', ');
      say(words);
    };
    document.getElementById('alMorse').onclick = function () { playMorse(alText); };
    root.querySelectorAll('[data-al]').forEach(function (b) { b.onclick = function () { say(AL[b.dataset.al][1]); }; });
  }

  /* ===================================================== */
  function renderExtras() {
    var map = { 'visibility': ['Lichter-Sektoren', 'Light sectors', 'Aus welchem Winkel siehst du welches Licht? Topplicht, Seitenlichter, Hecklicht und Schlepplicht grafisch erklärt.', 'From which angle do you see which light? Masthead, side, stern and towing lights explained graphically.'],
      'sectorlights': ['Sektorenfeuer', 'Sector lights', 'Leuchtfeuer mit weißen, roten und grünen Sektoren: so liest du sie und nutzt sie zur Peilung.', 'Lighthouses with white, red and green sectors: how to read them and use them for bearings.'],
      'alphabet': ['Buchstabiertafel', 'Phonetic alphabet', 'NATO-/IMO-Alphabet mit Aussprache, Morsezeichen und Textumwandler.', 'NATO/IMO alphabet with pronunciation, Morse code and a text converter.'] };
    Object.keys(map).forEach(function (id) {
      var sec2 = document.getElementById(id); if (!sec2) return;
      var h = sec2.querySelector('.cr-head'); if (h) h.innerHTML = '<h2>' + tr(map[id][0], map[id][1]) + '</h2><p>' + tr(map[id][2], map[id][3]) + '</p>';
    });
    var nav = { 'visibility': ['SICHTBARKEIT', 'VISIBILITY'], 'sectorlights': ['SEKTORENFEUER', 'SECTOR LIGHTS'], 'alphabet': ['ALPHABET', 'ALPHABET'] };
    document.querySelectorAll('.main-nav a[data-x]').forEach(function (a) { var n = nav[a.dataset.x]; if (n) a.textContent = L() === 'en' ? n[1] : n[0]; });
    renderVisibility(); renderSectorLights(); renderAlphabet();
  }
  window.renderExtras = renderExtras;
  renderExtras();
})();
