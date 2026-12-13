// Mockup code for mockups/street-front-v1.png (Dec 13, 2026). Not game code: a reference for the Developer.
// These lines were added to src/sky.js's paint(), right after the two back streets and before the rowhouses, with
// three new colors in each PAL entry:
//   day:   walk: '#e6dcd6', walkLine: '#d5c8c1', line: '#ece6da'
//   dusk:  walk: '#d9c0c6', walkLine: '#c6abb6', line: '#d8c6cf'
//   night: walk: '#46404f', walkLine: '#3b3545', line: '#4a4556'
    // FRONT STREET (mockup street-front-v1): along the lot's front edge (y = L), flat ground only: a brick sidewalk
    // against the lot, a curb, the street with a faint dashed middle line, the far curb and a strip of sidewalk
    var F = L;
    quad(P(A, F), P(A, F + 1.2), P(B, F + 1.2), P(B, F), T.walk);
    c.strokeStyle = T.walkLine; c.lineWidth = 1;
    for (var sy = A; sy <= B; sy += 1) { var w1 = P(sy, F), w2 = P(sy, F + 1.2); c.beginPath(); c.moveTo(w1[0], w1[1]); c.lineTo(w2[0], w2[1]); c.stroke(); }
    var wm1 = P(A, F + .6), wm2 = P(B, F + .6); c.globalAlpha = .6; c.beginPath(); c.moveTo(wm1[0], wm1[1]); c.lineTo(wm2[0], wm2[1]); c.stroke(); c.globalAlpha = 1;
    quad(P(A, F + 1.2), P(A, F + 1.7), P(B, F + 1.7), P(B, F + 1.2), T.curb);
    quad(P(A, F + 1.7), P(A, F + 5.2), P(B, F + 5.2), P(B, F + 1.7), T.street);
    for (var dy = A + .5; dy < B; dy += 2) quad(P(dy, F + 3.4), P(dy, F + 3.5), P(dy + 1, F + 3.5), P(dy + 1, F + 3.4), T.line);
    quad(P(A, F + 5.2), P(A, F + 5.7), P(B, F + 5.7), P(B, F + 5.2), T.curb);
    quad(P(A, F + 5.7), P(A, F + 6.9), P(B, F + 6.9), P(B, F + 5.7), T.walk);
    for (var sy2 = A; sy2 <= B; sy2 += 1) { var v1 = P(sy2, F + 5.7), v2 = P(sy2, F + 6.9); c.strokeStyle = T.walkLine; c.beginPath(); c.moveTo(v1[0], v1[1]); c.lineTo(v2[0], v2[1]); c.stroke(); }
