import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {EASE, Rise, T, abs, fit, ip} from '../kit';
import {useT} from '../kit';

// 1.8–3.75s — the spark opens into the planner's paper world. Site copy: "מתכננים את מסיבת החנוכה ... במקום אחד."
export const Answer: React.FC = () => {
  const f = useT();
  const R = ip(f, 0, 34, 0, 2300, EASE.inOut);
  const lines = [
    {t: 'מתכננים את', c: C.deep, d: 14},
    {t: 'מסיבת החנוכה', c: C.flame, d: 22},
    {t: 'במקום אחד.', c: C.deep, d: 30},
  ];
  const AS = Math.min(...lines.map((l) => fit(l.t, 150, 900)));
  const exit = ip(f, 80, 100, 0, 1, EASE.inOut);
  return (
    <AbsoluteFill style={{background: C.paper, clipPath: `circle(${R}px at 540px 1300px)`}}>
      <div style={{...abs, top: 430, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(f, 16, 28) * (1 - exit)}}>
        <T s={36} w={600} c={C.deep} ls={12} ltr>THE SPARK</T>
      </div>
      <div style={{...abs, top: 560, width: 1080, transform: `translateY(${-260 * exit}px) scale(${1 - 0.35 * exit})`, opacity: 1 - exit, transformOrigin: '50% 0%'}}>
        {lines.map((l, i) => (
          <div key={i} style={{display: 'flex', justifyContent: 'center', marginBottom: 20}}>
            <Rise f={f} d={l.d} h={AS * 1.2}>
              <T s={AS} c={l.c}>{l.t}</T>
            </Rise>
          </div>
        ))}
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{height: 10, borderRadius: 5, background: C.gold, width: 640 * ip(f, 40, 60, 0, 1, EASE.out)}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
