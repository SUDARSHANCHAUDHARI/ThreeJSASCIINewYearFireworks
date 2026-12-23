// Run the show that ../index.html runs: the block between // SIM-START and // SIM-END is cut out of the page and
// evaluated here, so these checks exercise the page's own code.
// Usage: node sim-check.mjs
//        control: node control-sim.mjs (same check with the finale launching at the normal pace; must fail)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function pageSim() {
  const src = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');
  const m = src.match(/\/\/ SIM-START[\s\S]*?\/\/ SIM-END/);
  assert.ok(m, 'SIM-START ... SIM-END block not found in index.html');
  return m[0];
}

export function check(code) {
  const S = new Function(`${code}
    return { makeShow, launch, burst, stepShow, sparkColor, drawScene, HORIZON, FINALE_S, TYPES };`)();
  const A = 16 / 9, DT = 1 / 60;
  const run = (show, seconds) => { for (let i = 0; i < seconds * 60; i++) S.stepShow(show, DT, A); };
  const quiet = () => { const show = S.makeShow(); show.next = 1e9; return show; };

  const a = S.makeShow(), b = S.makeShow();
  run(a, 10); run(b, 10);
  assert.equal(JSON.stringify(a), JSON.stringify(b), 'same seed gave different shows');
  assert.equal(a.stars.length, 220);
  assert.ok(a.bursts > 3, `only ${a.bursts} bursts in 10 s`);
  const last = a.buildings.at(-1);
  assert.ok(a.buildings[0].x <= 0 && last.x + last.w >= 1 - 0.01, 'the skyline does not cross the screen');

  for (const ty of [0.1, 0.25, 0.4]) {
    const show = quiet();
    S.launch(show, 0.5, ty);
    let y = S.HORIZON;
    for (let i = 0; i < 600 && show.shells.length; i++) { y = show.shells[0].y; S.stepShow(show, DT, A); }
    assert.equal(show.bursts, 1, 'the shell did not burst');
    assert.ok(Math.abs(y - ty) < 0.03, `a shell aimed at ${ty} burst at ${y.toFixed(3)}`);
  }

  const sizes = { peony: 80, willow: 60, ring: 48, crackle: 60 };
  assert.deepEqual([...S.TYPES].sort(), Object.keys(sizes).sort());
  for (const [type, n] of Object.entries(sizes)) {
    const show = quiet();
    S.burst(show, { x: 0.5, y: 0.3, type, c: [1, 2, 3] });
    assert.equal(show.sparks.length, n, `${type} made ${show.sparks.length} sparks`);
    assert.equal(show.flash, 0.6);
    run(show, 5);
    assert.equal(show.sparks.length, 0, `${type} sparks never went out`);
    assert.equal(show.flash, 0);
  }
  const crackle = { life: 0.3, max: 1, c: [9, 9, 9], crackle: true, ph: 0 };
  const seen = new Set();
  for (let t = 0; t < 1; t += 0.01) seen.add(S.sparkColor(crackle, t) === null);
  assert.equal(seen.size, 2, 'a dying crackle spark did not flicker');

  const launched = (finale) => {
    const show = S.makeShow();
    show.finale = finale;
    let n = 0;
    for (let i = 0; i < S.FINALE_S * 60; i++) {
      const before = new Set(show.shells);
      S.stepShow(show, DT, A);
      n += show.shells.filter((s) => !before.has(s)).length;
    }
    assert.equal(show.finale > 0.05, false, 'the finale did not end');
    return n;
  };
  const normal = launched(0), finale = launched(S.FINALE_S);
  assert.ok(finale > normal * 3, `finale launched ${finale} shells, normal ${normal}`);

  const draw = (show, W, H) => {
    const rects = [];
    S.drawScene({ rect: (x, y, w, h, c) => {
      assert.ok(Number.isFinite(x + y + w + h + c[0] + c[1] + c[2]) && w >= 0 && h >= 0, `bad rect ${[x, y, w, h, c]}`);
      rects.push(c);
    } }, W, H, show, 2);
    return rects;
  };
  for (const [W, H] of [[320, 180], [90, 334]]) {
    const show = quiet();
    const dark = draw(show, W, H);
    S.burst(show, { x: 0.5, y: 0.3, type: 'peony', c: [255, 0, 0] });
    const lit = draw(show, W, H);
    assert.ok(lit[0][0] > dark[0][0] + 10, 'a burst did not light the sky');
    assert.ok(lit.length >= dark.length + 160, 'the sparks and their reflections were not drawn');
  }
  return { normal, finale };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = check(pageSim());
  console.log(`ok: shells, four burst shapes, drawing; shells in 8 s: normal ${r.normal}, finale ${r.finale}`);
}
