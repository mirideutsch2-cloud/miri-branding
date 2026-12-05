import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import {C, F, FPS, S} from './theme';

// current time in design units
export const useT = () => useCurrentFrame() / S;

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ip = (f: number, a: number, b: number, from = 0, to = 1, easing?: (t: number) => number) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing});
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.7, 0, 0.2, 1),
  in: Easing.bezier(0.6, 0, 0.9, 0.4),
};
// spring helpers: "snap" for UI, "soft" for big moves
export const snap = (f: number, d: number) => spring({frame: Math.round((f - d) * S), fps: FPS, config: {damping: 13, stiffness: 190, mass: 0.8}});
export const soft = (f: number, d: number) => spring({frame: Math.round((f - d) * S), fps: FPS, config: {damping: 20, stiffness: 110, mass: 1}});
export const pop = (f: number, d: number) => spring({frame: Math.round((f - d) * S), fps: FPS, config: {damping: 9, stiffness: 220, mass: 0.7}});

export const abs: React.CSSProperties = {position: 'absolute'};
export const fill: React.CSSProperties = {position: 'absolute', inset: 0};

// Masked line reveal: text rises out of an invisible slot.
export const Rise: React.FC<{f: number; d: number; children: React.ReactNode; h: number; out?: number; style?: React.CSSProperties}> = ({f, d, children, h, out, style}) => {
  const p = snap(f, d);
  const o = out === undefined ? 0 : ip(f, out, out + 14, 0, 1, EASE.in);
  return (
    <div style={{overflow: 'hidden', height: h, ...style}}>
      <div style={{transform: `translateY(${((1 - p) - o) * h * 1.1}px)`}}>{children}</div>
    </div>
  );
};

// THE SPARK flame: the narrative thread of the film.
export const Flame: React.FC<{x: number; y: number; s?: number; f: number; o?: number; halo?: number}> = ({x, y, s = 1, f, o = 1, halo = 1}) => {
  const fl = 1 + 0.07 * Math.sin(f * S * 0.85) + 0.04 * Math.sin(f * S * 2.1);
  return (
    <div style={{...abs, left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: o, pointerEvents: 'none'}}>
      <div style={{...abs, left: -80, top: -80, width: 160, height: 160, borderRadius: '50%', opacity: halo,
        background: 'radial-gradient(circle, rgba(255,186,72,.5) 0%, rgba(234,128,35,.16) 42%, rgba(234,128,35,0) 70%)'}} />
      <svg width="36" height="58" viewBox="0 0 36 58" style={{...abs, left: -18, top: -44, transform: `scaleY(${fl})`, transformOrigin: '50% 100%'}}>
        <defs>
          <radialGradient id="flg" cx="50%" cy="72%" r="62%">
            <stop offset="0" stopColor="#fff7dc" />
            <stop offset=".42" stopColor={C.gold} />
            <stop offset="1" stopColor={C.flame} />
          </radialGradient>
        </defs>
        <path d="M18 1 C25 15 35 27 35 40 C35 51 27 57 18 57 C9 57 1 51 1 40 C1 27 11 15 18 1Z" fill="url(#flg)" />
      </svg>
    </div>
  );
};

// Touch indicator for UI demos
export const Finger: React.FC<{x: number; y: number; press: number; o: number}> = ({x, y, press, o}) => (
  <div style={{...abs, left: x, top: y, opacity: o, transform: `translate(-50%,-50%) scale(${1 - 0.18 * press})`}}>
    <div style={{width: 74, height: 74, borderRadius: '50%', background: 'rgba(255,255,255,.92)', border: `5px solid ${C.deep}`,
      boxShadow: '0 14px 30px rgba(16,61,102,.35)'}} />
    <div style={{...abs, left: 37, top: 37, width: 74 + press * 110, height: 74 + press * 110, borderRadius: '50%',
      transform: 'translate(-50%,-50%)', border: `4px solid ${C.flame}`, opacity: press * 0.9}} />
  </div>
);

export const T: React.FC<{s: number; w?: number; c?: string; f?: string; ls?: number; ltr?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({s, w = 800, c = C.deep, f = F.spark, ls = 0, ltr, style, children}) => (
  <div style={{fontFamily: f, fontSize: s, fontWeight: w, color: c, letterSpacing: ls, direction: ltr ? 'ltr' : 'rtl',
    lineHeight: 1.08, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// Measure with the loaded web font and shrink to fit a max width (Nostela is very wide).
let ctx: CanvasRenderingContext2D | null = null;
export const textW = (text: string, s: number, w = 800, f: string = F.spark, ls = 0) => {
  if (typeof document === 'undefined') return 0;
  ctx = ctx || document.createElement('canvas').getContext('2d');
  if (!ctx) return 0;
  ctx.font = `${w} ${s}px "${f}"`;
  (ctx as any).letterSpacing = `${ls}px`;
  return ctx.measureText(text).width;
};
export const fit = (text: string, s: number, max: number, w = 800, f: string = F.spark, ls = 0) => {
  const tw = textW(text, s, w, f, ls);
  return tw > max ? (s * max) / tw : s;
};
