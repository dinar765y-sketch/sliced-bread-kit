// Camera for the sliced bread short. One continuous take per beat: it travels from subject to subject (push-ins, arcs,
// pull-backs) instead of cutting; only the fire is a hard cut. Times are fractions of each shot, so a real voice only moves them.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {shotEndReal} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const S = (n: string, u: number) => R[n] + u * (shotEndReal(n) - R[n]);
export const PROPS: Props = {
  slicer: [[1.1, 1.3, -3.2], [0.45, 0.45, 0.3]],
  loaf: [[1.1, 1.0, -3.2], [0.45, 0.14, 0.2]],
  pile: [[1.1, 1.15, -3.2], [0.5, 0.3, 0.2]],
  board: [[2.6, 0.8, 5.4], [0.65, 0.5, 0.1]],
  door: [[-7.35, 1.3, 4.2], [0.7, 0.9, 0.1]],
  queue: [[-4.05, 1.0, 5.4], [2.0, 0.9, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'push in on the inventor, then travel to his machine', keys: [
    K(R.hook, 'magee', 'MS', 15, 4, 42, {push: 1.06}),
    K(S('hook', 0.55), 'prop:slicer', 'CU', -12, 6, 38, {move: 'pullpush', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 'idea', why: 'blades come down on the loaf, then up to his face as the idea lands', keys: [
    K(R.idea, 'prop:loaf', 'CU', 10, 14, 38, {push: 1.07}),
    K(S('idea', 0.5), 'arms:magee', 'MCU', 18, 3, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'fire', why: 'the only hard cut: flash + shake on the burning prototype, then his shock', keys: [
    K(R.fire, 'prop:slicer', 'MS', 0, 4, 42, {push: 1.08}),
    K(S('fire', 0.35), 'magee', 'MCU', 12, 3, 40, {move: 'pullpush', lead: 0.25, dur: 0.7, push: 1.06})]},
  {name: 'laugh', why: 'pan across the three laughing bakers, settle on the inventor', keys: [
    K(R.laugh, ['oldman', 'banker', 'magee'], 'MS', 0, 4, 44, {push: 1.04}),
    K(S('laugh', 0.55), 'magee', 'MCU', -10, 3, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'refuse', why: 'track alongside him down the street, past one shrugging baker after another', keys: [
    K(R.refuse, 'magee', 'MS', 35, 4, 42, {push: 1.03}),
    K(S('refuse', 0.5), 'magee', 'MS', 20, 4, 42, {move: 'dolly', lead: 0.2, dur: 1.2, push: 1.05})]},
  {name: 'yes', why: 'two men face to face; push in on the handshake moment', keys: [
    K(R.yes, ['magee', 'goldman'], 'MS', 12, 4, 42, {push: 1.05}),
    K(S('yes', 0.6), 'goldman', 'MCU', -15, 3, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'july', why: 'the headline board, then the paper boy', keys: [
    K(R.july, 'prop:board', 'MS', 8, 5, 40, {push: 1.06}),
    K(S('july', 0.5), 'paperboy', 'MCU', 12, 3, 40, {move: 'pullpush', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'rush', why: 'start on the door, pull back to show the whole queue', keys: [
    K(R.rush, 'prop:door', 'MS', 0, 4, 42, {push: 1.03}),
    K(S('rush', 0.4), 'prop:queue', 'FS', 10, 5, 44, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.04})]},
  {name: 'phones', why: 'travel between the three shouting bakers', keys: [
    K(R.phones, 'oldman', 'MCU', 10, 3, 40, {push: 1.05}),
    K(S('phones', 0.4), 'banker', 'MCU', 0, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    K(S('phones', 0.75), 'man', 'MCU', -10, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'years', why: 'the pile grows; pull back to the proud shopper', keys: [
    K(R.years, 'prop:pile', 'MS', 8, 8, 40, {push: 1.07}),
    K(S('years', 0.55), ['woman', 'prop:pile'], 'MS', -12, 4, 42, {move: 'pullpush', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'lost', why: 'slow pull-back from the closed door to the lone baker', keys: [
    K(R.lost, 'prop:door', 'MS', 0, 4, 40, {push: 1.04}),
    K(S('lost', 0.4), 'goldman', 'MS', 15, 4, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.04})]},
  {name: 'end', why: 'last push on one sliced loaf', keys: [
    K(R.end, ['magee', 'goldman'], 'MS', 10, 4, 42, {push: 1.04}),
    K(S('end', 0.45), 'prop:loaf', 'CU', -8, 12, 36, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.1})]},
];
export const KICKS: Kick[] = [];
// hidden cuts: a fast whip-pan on every location change (shop <-> street), like the reference's whip edits (the engine has no dissolve)
export const WHIPS: Whip[] = [[R.refuse, 1], [R.yes, -1], [R.july, 1], [R.phones, -1], [R.lost, 1], [R.end, -1]].map(([t, s]) => ({t, s}));
export const FLASHES: Flash[] = [{t: R.fire + 0.05, a: 0.55}];
