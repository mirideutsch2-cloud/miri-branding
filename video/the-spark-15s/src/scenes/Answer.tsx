import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {EASE, Rise, T, abs, fit, ip} from '../kit';
import {useT} from '../kit';

// Answer (units 108–228): the spark opens into the planner's paper world and names what it does.
export const Answer: React.FC = () => {
  const f = useT();
  const R = ip(f, 0, 34, 0, 2300, EASE.inOut);
  const lines = [
    {t: 'מתכננים', c: C.deep, d: 12},
    {t: 'את המסיבה', c: C.deep, d: 18},
  ];
  const AS = Math.min(...lines.map((l) => fit(l.t, 160, 920)));
  const CS = fit('תאריך. אוכל. אורחים.', 84, 900);
  const BS = fit('הכול במקום אחד.', 110, 900);
  const exit = ip(f, 80, 100, 0, 1, EASE.inOut);
  return (
    <AbsoluteFill style={{background: C.paper, clipPath: `circle(${R}px at 540px 1530px)`}}>
      <div style={{...abs, top: 380, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(f, 16, 28) * (1 - exit)}}>
        <T s={36} w={600} c={C.deep} ls={10}>מתכנן מסיבת החנוכה</T>
      </div>
      <div style={{...abs, top: 500, width: 1080, transform: `translateY(${-260 * exit}px) scale(${1 - 0.35 * exit})`, opacity: 1 - exit, transformOrigin: '50% 0%'}}>
        {lines.map((l, i) => (
          <div key={i} style={{display: 'flex', justifyContent: 'center', marginBottom: 8}}>
            <Rise f={f} d={l.d} h={AS * 1.2}>
              <T s={AS} c={l.c}>{l.t}</T>
            </Rise>
          </div>
        ))}
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 24}}>
          <Rise f={f} d={28} h={CS * 1.25}>
            <T s={CS} w={700} c="#3f5566">תאריך. אוכל. אורחים.</T>
          </Rise>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 30}}>
          <Rise f={f} d={40} h={BS * 1.2}>
            <T s={BS} c={C.flame}>הכול במקום אחד.</T>
          </Rise>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 10}}>
          <div style={{height: 10, borderRadius: 5, background: C.gold, width: 640 * ip(f, 48, 62, 0, 1, EASE.out)}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
