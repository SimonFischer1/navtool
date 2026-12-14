/* NavTool – Wind-Grafiken (gemeinsam für /weather/ und /calc/)
   Winkel relativ zum Bug, + = Steuerbord, − = Backbord. Alle Geschwindigkeiten in kn. */
(function () {
  var R = Math.PI / 180;
  var C = { tw: '#7cf2b6', ind: '#ffd166', aw: '#ff7c68', ship: '#f1eef7', mute: '#9072c5' };
  function f1(x) { return (Math.round(x * 10) / 10).toFixed(1).replace('.', ','); }
  function deg(x) { return Math.round(Math.abs(x)); }

  function arrow(x1, y1, x2, y2, col, w, gap) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 1) return '';
    var ux = dx / len, uy = dy / len;
    var ex = x2 - ux * (gap || 0), ey = y2 - uy * (gap || 0);
    var hs = Math.min(13, Math.max(8, len * 0.28));
    var bx = ex - ux * hs, by = ey - uy * hs;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) +
      '" stroke="' + col + '" stroke-width="' + (w || 3.2) + '" stroke-linecap="round"/>' +
      '<polygon points="' + ex.toFixed(1) + ',' + ey.toFixed(1) + ' ' + (bx - uy * hs * 0.5).toFixed(1) + ',' + (by + ux * hs * 0.5).toFixed(1) +
      ' ' + (bx + uy * hs * 0.5).toFixed(1) + ',' + (by - ux * hs * 0.5).toFixed(1) + '" fill="' + col + '"/>';
  }
  function boat(x, y, rot, col) {
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (rot || 0) + ')">' +
      '<path d="M0-19C7-9 9 4 8 14L0 11-8 14C-9 4-7-9 0-19Z" fill="#110c1b" stroke="' + (col || C.ship) + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<line x1="0" y1="-8" x2="0" y2="8" stroke="' + (col || C.ship) + '" stroke-opacity=".45" stroke-width="1.4"/></g>';
  }
  function arc(cx, cy, r, dirX, dirY) { // von "oben" zur Richtung (dirX,dirY) in Bildschirmkoordinaten
    var len = Math.hypot(dirX, dirY); if (len < 0.001) return '';
    var ex = cx + r * dirX / len, ey = cy + r * dirY / len;
    if (Math.abs(ex - cx) < 0.5) return '';
    return '<path d="M' + cx.toFixed(1) + ' ' + (cy - r).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 ' + (dirX > 0 ? 1 : 0) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" fill="none" stroke-width="2"/>';
  }
  function txt(x, y, s, col, anchor, size) {
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="' + (size || 12) + '" font-weight="800" text-anchor="' + (anchor || 'middle') +
      '" font-family="Inter,system-ui,sans-serif" paint-order="stroke" stroke="#08050d" stroke-width="3.5" stroke-linejoin="round">' + s + '</text>';
  }

  /* Wind-Dreieck: o = {tws, twa, vb, lang}; twa signiert (−180…180) */
  function triangle(o) {
    var de = o.lang !== 'en';
    var tws = Math.max(0, o.tws), vb = Math.max(0, o.vb), th = o.twa * R;
    var tx = tws * Math.sin(th), ty = tws * Math.cos(th);
    var P0 = [tx, ty + vb], P1 = [0, vb], B = [0, 0];
    var aws = Math.hypot(P0[0], P0[1]);
    var awaS = Math.atan2(P0[0], P0[1]) / R; // signiert
    var W = 460, H = 330, mx = 78, mt = 44, mb = 62;
    var xs = [P0[0], P1[0], B[0], 0], ys = [P0[1], P1[1], B[1], B[1] - 0.0];
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs);
    var miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var wx = Math.max(maxx - minx, 1), wy = Math.max(maxy - miny, 1);
    var s = Math.min((W - 2 * mx) / wx, (H - mt - mb) / wy, 14);
    var ox = (W - wx * s) / 2 - minx * s, oy = mt + ((H - mt - mb) - wy * s) / 2 + maxy * s;
    function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
    var bx = X(B[0]), by = Y(B[1]), p1x = X(P1[0]), p1y = Y(P1[1]), p0x = X(P0[0]), p0y = Y(P0[1]);
    var g = '';
    g += '<line x1="' + bx + '" y1="' + (by + 24) + '" x2="' + bx + '" y2="' + Math.max(14, Math.min(p1y, p0y) - 26) + '" stroke="' + C.mute + '" stroke-opacity=".5" stroke-dasharray="5 5"/>';
    g += txt(bx, Math.max(14, Math.min(p1y, p0y) - 30), de ? 'KURS / BUG' : 'HEADING / BOW', C.mute, 'middle', 10);
    // Winkelbögen
    if (vb > 0.05) g += '<g stroke="' + C.tw + '">' + arc(p1x, p1y, 34, p0x - p1x, p0y - p1y) + '</g>';
    g += '<g stroke="' + C.aw + '">' + arc(bx, by, 46, p0x - bx, p0y - by) + '</g>';
    // Vektoren
    if (tws > 0.05) g += arrow(p0x, p0y, p1x, p1y, C.tw, 3.4, 0);
    if (vb > 0.05) g += arrow(p1x, p1y, bx, by - 14, C.ind, 3.4, 0);
    if (aws > 0.05) g += arrow(p0x, p0y, bx, by, C.aw, 4.2, 20);
    g += boat(bx, by + 2, 0);
    // Beschriftung: Kanten-Normalen zeigen vom Schwerpunkt weg
    var gx = (p0x + p1x + bx) / 3, gy = (p0y + p1y + by) / 3;
    var area = Math.abs((p1x - p0x) * (by - p0y) - (bx - p0x) * (p1y - p0y)) / 2;
    function lab(ax, ay, cx2, cy2, str, col, fixedSide) {
      var dx = cx2 - ax, dy = cy2 - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
      var mxp = (ax + cx2) / 2, myp = (ay + cy2) / 2;
      var sgn = area < 3 ? fixedSide : (((mxp - gx) * nx + (myp - gy) * ny) >= 0 ? 1 : -1);
      var px = mxp + nx * sgn * 18, py = myp + ny * sgn * 18;
      var anchor = (px - mxp) > 4 ? 'start' : ((px - mxp) < -4 ? 'end' : 'middle');
      return txt(px + (anchor === 'start' ? -6 : anchor === 'end' ? 6 : 0), py + 4, str, col, anchor, 12);
    }
    if (tws > 0.05) g += lab(p0x, p0y, p1x, p1y, 'TWS ' + f1(tws) + ' kn', C.tw, 1);
    if (vb > 0.05) g += lab(p1x, p1y, bx, by, f1(vb) + ' kn', C.ind, 1);
    if (aws > 0.05) g += lab(p0x, p0y, bx, by, 'AWS ' + f1(aws) + ' kn', C.aw, -1);
    function angLab(cx2, cy2, tx2, ty2, r2, str, col) {
      var l = Math.hypot(tx2, ty2) || 1, ux = tx2 / l, uy = ty2 / l, bxn = ux, byn = uy - 1, bl = Math.hypot(bxn, byn) || 1;
      return txt(cx2 + bxn / bl * r2, cy2 + byn / bl * r2 + 4, str, col, 'middle', 11);
    }
    if (vb > 0.05 && Math.abs(o.twa) > 2 && Math.abs(o.twa) < 178 && tws > 0.05) g += angLab(p1x, p1y, p0x - p1x, p0y - p1y, 56, 'TWA ' + deg(o.twa) + '\u00b0', C.tw);
    if (Math.abs(awaS) > 2 && Math.abs(awaS) < 178 && aws > 0.05) g += angLab(bx, by, p0x - bx, p0y - by, 70, 'AWA ' + deg(awaS) + '\u00b0', C.aw);
    // Legende
    var ly = H - 20, items = [[C.tw, de ? 'Wahrer Wind' : 'True wind'], [C.ind, de ? 'Durch Fahrt induziert' : 'Induced by speed'], [C.aw, de ? 'Scheinbarer Wind' : 'Apparent wind']];
    var lx = [16, 128, 290];
    items.forEach(function (it, i) { g += '<circle cx="' + lx[i] + '" cy="' + ly + '" r="5" fill="' + it[0] + '"/>' + txt(lx[i] + 11, ly + 4, it[1], '#baa6db', 'start', 11); });
    return { svg: '<svg viewBox="0 0 ' + W + ' ' + H + '" class="nt-wind-svg" role="img" aria-label="' + (de ? 'Windvektor-Dreieck' : 'Wind vector triangle') + '" style="width:100%;height:auto;display:block">' + g + '</svg>', aws: aws, awa: awaS, tws: tws, twa: o.twa };
  }

  /* Windrose (absolut): o = {course, appFrom, trueFrom, lang} in °T */
  function rose(o) {
    var de = o.lang !== 'en', cx = 130, cy = 130, r = 104, g = '';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#b7a3d9" stroke-opacity=".28"/>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.5) + '" fill="none" stroke="#b7a3d9" stroke-opacity=".12" stroke-dasharray="3 5"/>';
    for (var a = 0; a < 360; a += 10) {
      var big = a % 90 === 0, mid = a % 30 === 0, l = big ? 12 : mid ? 8 : 4, rr = a * R;
      g += '<line x1="' + (cx + Math.sin(rr) * r).toFixed(1) + '" y1="' + (cy - Math.cos(rr) * r).toFixed(1) + '" x2="' + (cx + Math.sin(rr) * (r - l)).toFixed(1) + '" y2="' + (cy - Math.cos(rr) * (r - l)).toFixed(1) + '" stroke="#b7a3d9" stroke-opacity="' + (big ? .7 : .35) + '"/>';
    }
    [['N', 0], ['E', 90], ['S', 180], [de ? 'W' : 'W', 270]].forEach(function (d) {
      var rr = d[1] * R; g += txt(cx + Math.sin(rr) * (r + 15), cy - Math.cos(rr) * (r + 15) + 4, d[0], d[0] === 'N' ? C.aw : C.mute, 'middle', 12);
    });
    function inward(from, col, len2, w) {
      var rr = from * R, sx = cx + Math.sin(rr) * (r - 4), sy = cy - Math.cos(rr) * (r - 4), ex = cx + Math.sin(rr) * (r - len2), ey = cy - Math.cos(rr) * (r - len2);
      return arrow(sx, sy, ex, ey, col, w, 0);
    }
    g += inward(o.trueFrom, C.tw, 78, 3.6);
    g += inward(o.appFrom, C.aw, 62, 3.6);
    g += boat(cx, cy, o.course, C.ship);
    function pt(deg2, col, s2) { var rr = deg2 * R; return txt(cx + Math.sin(rr) * (r - 92 + 0), cy - Math.cos(rr) * (r - 92), s2, col, 'middle', 10); }
    return '<svg viewBox="0 0 260 260" class="nt-wind-svg" role="img" aria-label="' + (de ? 'Windrose' : 'Wind rose') + '" style="width:min(100%,260px);height:auto;display:block;margin:0 auto">' + g + '</svg>';
  }

  window.NTWind = { triangle: triangle, rose: rose, colors: C, f1: f1 };
})();
