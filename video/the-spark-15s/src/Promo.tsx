import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {C, S} from './theme';
import {Hook} from './scenes/Hook';
import {Answer} from './scenes/Answer';
import {Planner} from './scenes/Planner';
import {Game} from './scenes/Game';
import {Logo} from './scenes/Logo';
import {Credit} from './scenes/Credit';

// 30s @ 60fps, 120 BPM. Timeline in design units × S. Scenes overlap so each one transforms into the next.
export const Promo: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Sequence from={0} durationInFrames={140 * S}><Hook /></Sequence>
    <Sequence from={108 * S} durationInFrames={120 * S}><Answer /></Sequence>
    <Sequence from={200 * S} durationInFrames={340 * S}><Planner /></Sequence>
    <Sequence from={515 * S} durationInFrames={215 * S}><Game /></Sequence>
    <Sequence from={710 * S} durationInFrames={110 * S}><Logo /></Sequence>
    <Sequence from={800 * S} durationInFrames={100 * S}><Credit /></Sequence>
    <Audio src={staticFile('audio/soundtrack.wav')} />
  </AbsoluteFill>
);
