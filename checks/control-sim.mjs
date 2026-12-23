// Control for sim-check.mjs: the same check on the page with the finale launching at the normal pace. It must fail.
import { check, pageSim } from './sim-check.mjs';

const broken = pageSim().replace('show.finale > 0 ? 0.08 + r() * 0.15 :', 'show.finale > 0 ? 0.5 + r() * 1.1 :');
if (broken === pageSim()) throw new Error('control could not find the finale pace to break');
check(broken);
console.log('control passed: sim-check cannot tell a finale at the normal pace');
