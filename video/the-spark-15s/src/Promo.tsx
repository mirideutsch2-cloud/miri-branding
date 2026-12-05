import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {C} from './theme';
import {Hook} from './scenes/Hook';
import {Answer} from './scenes/Answer';
import {Planner} from './scenes/Planner';
import {Game} from './scenes/Game';
import {Logo} from './scenes/Logo';
import {Credit} from './scenes/Credit';

// 15s @ 60fps, 120 BPM (one beat = 30 frames). Scenes overlap so each one transforms into the next.
export const Promo: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Sequence from={0} durationInFrames={140}><Hook /></Sequence>
    <Sequence from={108} durationInFrames={120}><Answer /></Sequence>
    <Sequence from={200} durationInFrames={340}><Planner /></Sequence>
    <Sequence from={515} durationInFrames={215}><Game /></Sequence>
    <Sequence from={710} durationInFrames={110}><Logo /></Sequence>
    <Sequence from={800} durationInFrames={100}><Credit /></Sequence>
    <Audio src={staticFile('audio/soundtrack.wav')} />
  </AbsoluteFill>
);
