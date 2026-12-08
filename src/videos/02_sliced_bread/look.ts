// Light story: [start seconds, 'day' | 'golden' | 'workshop'] and the practical-lit interior (the bakery = the grocery shell).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.lost, 'golden']];
// interior shots: the shop interior is lit by its pendant lamps instead of the street sun
export const INTERIOR = {shots: ['hook', 'idea', 'fire', 'laugh', 'yes', 'phones', 'years', 'end'], centre: [0, -3.2] as [number, number], pool: [0, 0, -3.0] as [number, number, number],
  lamp: [0, 2.95, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, -6] as [number, number, number], warm: [0, 2.7, -3] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
