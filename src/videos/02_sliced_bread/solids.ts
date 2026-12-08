// Solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
// [x0, x1, y0, y1, z0, z1, name]: the workbench (inside the shop) and the street sandwich board of the 'july' shot
const BENCH: Box = [0.2, 2.0, 0, 0.95, -3.6, -2.8, 'bench'];
const BOARD: Box = [1.95, 3.25, 0, 1.3, 5.1, 5.5, 'board'];
export const SOLIDS: Box[] = [...townSolids(), BENCH, BOARD];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), BENCH, BOARD];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
