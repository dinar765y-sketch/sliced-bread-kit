// Set: the grocery shell stands in for the bakery (counter, shelves, bread), the downtown block is the street; the bakery kit adds
// the slicer, loaves, fire and the boards. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {useBakery, Bench, Slicer, Loaf, Pile, Flames, Board} from '../../engine/kits/bakery/bakery';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '02_sliced_bread/vo_track.mp3', bed: null};   // e.g. {voice: '02_sliced_bread/voice.wav', bed: '02_sliced_bread/bed.mp3'} (files in public/)
export const useSetData = () => ({grocery: useMats(), bakery: useBakery()});
type P = {d: ReturnType<typeof useSetData>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const BENCH_P: [number, number, number] = [1.1, 0, -3.2], TOP: [number, number, number] = [1.1, 0.94, -3.2];
export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const s = shotAt(f), m = d.bakery, u = s.t, n = s.name;
  const stroke = n === 'idea' ? Math.abs(Math.sin(s.lf * 0.09)) : n === 'hook' ? Math.abs(Math.sin(s.lf * 0.05)) : 0;
  const burning = n === 'fire' && u < 0.62, showMachine = ['hook', 'idea', 'fire', 'yes', 'end'].includes(n);
  return (<>
    <Set m={d.grocery as Mats} f={f} /><Town tod={'day'} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <Bench m={m} p={BENCH_P} />
    {showMachine && <Slicer m={m} p={TOP} stroke={stroke} burn={burning} spin={s.lf * 0.12} />}
    {burning && <Flames m={m} p={[1.1, 1.0, -3.2]} f={s.lf} k={Math.min(1, s.lf / 14) * (1 - Math.max(0, (u - 0.5) / 0.12))} />}
    {n === 'idea' && <Loaf m={m} p={[0.6, 0.94, -3.1]} sliced={Math.max(0, stroke > 0.9 ? 1 : 0)} />}
    {n === 'end' && <Loaf m={m} p={[1.3, 0.94, -2.95]} sliced={Math.min(1, u * 2.2)} />}
    {n === 'years' && <Pile m={m} p={[1.1, 0.94, -3.2]} n={u * 11} />}
    {n === 'july' && <Board m={m} p={[2.6, 0, 5.4]} text={'JULY 1928|SLICED BREAD|IS MADE HERE'} w={1.3} h={0.95} />}
    {n === 'lost' && <Board m={m} p={[-7.35, 1.5, 4.17]} stand={false} w={0.9} h={0.6} text={'CLOSED'} bg={'#c8432a'} fg={'#f4ead6'} />}
    {n === 'rush' && <Board m={m} p={[-7.35, 1.9, 4.17]} stand={false} w={1.0} h={0.45} text={'SLICED!'} bg={'#e0a828'} fg={'#241726'} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
