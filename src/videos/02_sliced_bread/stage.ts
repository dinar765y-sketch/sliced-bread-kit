// Staging for "the sliced bread bet": who / what is where per frame. Interior shots happen inside the shop shell
// (x -4..4, z 4..-14, workbench at x 1.1 z -3.2); street shots on the near sidewalk (z 4.1..8.3), bakery door at x -7.35.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const DOOR: V3 = [-7.35, 1, 4.1];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, u = Math.min(1, Math.max(0, lf / Math.max(1, s.len))), P: PersonP[] = [], K: CarP[] = [];
  // Street cars sit at z 9.45 — between the street-shot cameras (z ~10) and the
  // sidewalk subjects — so they block the door/queue in rush+lost and the
  // tracking camera drives through car 1 in refuse (264 hard gate failures).
  // They are invisible in interior shots (behind the camera) and harmless in
  // july, so keep them everywhere EXCEPT the three street shots.
  if (!['refuse', 'rush', 'lost'].includes(s.name)) K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'hook':   // Rohwedder proudly beside his machine, talking to the viewer
      P.push({who: 'magee', p: [-0.6, 0, -2.6], ...seq(lf, [[0, 'present', 'proud']]), gaze: 'cam', talk: true}); break;
    case 'idea':   // thinks, then the idea lands
      P.push({who: 'magee', p: [-0.6, 0, -2.6], ...seq(lf, [[0, 'think', 'neutral'], [Math.round(s.len * 0.45), 'eureka', 'happy']]), gaze: [1.1, 1.1, -3.2]}); break;
    case 'fire':   // shock, slump, then fists up: he rebuilds
      P.push({who: 'magee', p: [-0.6, 0, -2.6], ...seq(lf, [[0, 'bounce', 'shock'], [Math.round(s.len * 0.3), 'slump', 'sad'], [Math.round(s.len * 0.62), 'flex', 'angry']]), gaze: [1.1, 1.1, -3.2]}); break;
    case 'laugh':  // three bakers laugh at him (arms crossed -> shrug)
      P.push({who: 'magee', p: [0, 0, -6.0], ...seq(lf, [[0, 'idle', 'worried']])});
      P.push({who: 'oldman', p: [-1.7, 0, -5.7], ...seq(lf, [[0, 'cross', 'smug'], [40, 'shrug', 'smug']])});
      P.push({who: 'banker', p: [1.7, 0, -5.7], ...seq(lf, [[0, 'cross', 'smirk'], [28, 'shrug', 'smug']])});
      P.push({who: 'man', p: [0, 0, -8.4], ...seq(lf, [[0, 'cross', 'smirk'], [52, 'shrug', 'smug']])}); break;
    case 'refuse': { // he walks the sidewalk; each baker shrugs him off as he passes
      const mx = -7 + 10 * u; P.push({who: 'magee', p: [mx, 0, 6.7], ...seq(lf, [[0, 'tiredWalk', 'sad']]), dir: 1});
      for (const [who, bx] of [['oldman', -4.5], ['banker', -1.0], ['man', 1.0]] as [PersonP['who'], number][]) {
        const at = Math.max(2, Math.round((bx + 7) / 10 * s.len) - 12);
        P.push({who, p: [bx, 0, 5.0], ...seq(lf, [[0, 'cross', 'smug'], [at, 'shrug', 'smug']]), gaze: [mx, 1, 6.7]}); }
      break; }
    case 'yes':    // the one baker who says yes
      P.push({who: 'magee', p: [-0.9, 0, -2.0], ...seq(lf, [[0, 'present', 'neutral'], [Math.round(s.len * 0.45), 'present', 'happy']])});
      P.push({who: 'goldman', p: [0.3, 0, -2.0], ...seq(lf, [[0, 'idle', 'worried'], [Math.round(s.len * 0.45), 'proud', 'proud']])}); break;
    case 'july':   // the paper boy beside the sandwich board
      P.push({who: 'paperboy', p: [-0.2, 0, 5.4], ...seq(lf, [[0, 'present', 'happy']]), gaze: 'cam', talk: true}); break;
    case 'rush': { // a queue forms at the bakery door, one after another turns to look
      const q: [PersonP['who'], number][] = [['shopper', -5.7], ['grandma', -4.6], ['woman', -3.5], ['kid', -2.4]];
      q.forEach(([who, x], i) => P.push({who, p: [x, 0, 5.4], ...seq(lf, [[0, 'idle', 'neutral'], [8 + i * 18, 'bounce', 'happy']]), gaze: DOOR})); break; }
    case 'phones': // bakers shouting orders
      P.push({who: 'oldman', p: [-1.6, 0, -1.8], ...seq(lf, [[0, 'point', 'surprised']]), talk: true});
      P.push({who: 'banker', p: [0, 0, -1.8], ...seq(lf, [[10, 'cheer', 'grin']]), talk: true, gaze: 'cam'});
      P.push({who: 'man', p: [1.6, 0, -1.8], ...seq(lf, [[20, 'point', 'shock']]), talk: true}); break;
    case 'years':  // the pile of sliced loaves grows, a shopper is proud
      P.push({who: 'woman', p: [-0.9, 0, -2.3], ...seq(lf, [[0, 'idle', 'happy'], [Math.round(s.len * 0.5), 'proud', 'proud']]), gaze: [1.1, 1.2, -3.2]}); break;
    case 'lost':   // Bench in front of his closed bakery
      P.push({who: 'goldman', p: [-5.5, 0, 5.6], ...seq(lf, [[0, 'idle', 'sad'], [Math.round(s.len * 0.4), 'slump', 'sad']]), gaze: DOOR}); break;
    case 'end':    // one sliced loaf, and two people who remember
      P.push({who: 'magee', p: [-2.2, 0, -2.4], ...seq(lf, [[0, 'idle', 'happy']]), gaze: [1.1, 1.1, -3.2]});
      P.push({who: 'goldman', p: [-1.0, 0, -2.4], ...seq(lf, [[0, 'idle', 'proud']]), gaze: [1.1, 1.1, -3.2]}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [] as MeterP[], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
