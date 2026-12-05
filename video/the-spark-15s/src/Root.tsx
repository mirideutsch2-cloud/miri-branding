import React from 'react';
import {Composition} from 'remotion';
import {Promo} from './Promo';
import {FPS, DURATION} from './theme';

export const Root: React.FC = () => (
  <Composition id="SparkPromo" component={Promo} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
);
