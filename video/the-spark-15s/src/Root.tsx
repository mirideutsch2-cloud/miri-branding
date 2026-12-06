import React from 'react';
import {Composition} from 'remotion';
import {Promo} from './Promo';
import {SiteReel, REEL_FRAMES} from './reel/SiteReel';
import {FPS, DURATION} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition id="SparkPromo" component={Promo} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="SiteReel" component={SiteReel} durationInFrames={REEL_FRAMES} fps={FPS} width={1080} height={1920} />
  </>
);
