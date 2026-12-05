import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, Rise, T, abs, fill, fit, ip, snap} from '../kit';
import {useT} from '../kit';

// Hook (units 0–108): states the subject first — planning a family Hanukkah party —
// then the planner's three real questions pop in as UI chips, over the site's family-window loop.
const Q = [
  {t: 'באיזה ערב?', d: 30},
  {t: 'מה מביאים?', d: 46},
  {t: 'מי מגיע?', d: 62},
];

export const Hook: React.FC = () => {
  const f = useT();
  const push = ip(f, 0, 130, 1.2, 1.04, EASE.out);
  const sparkIn = snap(f, 80);
  const T1 = fit('מסיבת חנוכה', 150, 900);
  const T2 = fit('משפחתית?', 150, 900);
  const TS = Math.min(T1, T2);
  const QS = fit('מה מביאים?', 64, 620);
  return (
    <AbsoluteFill style={{background: C.night}}>
      <div style={{...fill, transform: `scale(${push})`}}>
        <OffthreadVideo src={staticFile('video/family-loop.mp4')} muted
          style={{width: 1080, height: 1920, objectFit: 'cover', filter: 'brightness(.68) saturate(1.2) blur(1.5px)'}} />
      </div>
      <div style={{...fill, background: 'linear-gradient(180deg, rgba(7,22,34,.85) 0%, rgba(7,22,34,.45) 40%, rgba(7,22,34,.92) 100%)'}} />
      <div style={{...abs, top: 330, width: 1080}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <Rise f={f} d={-8} h={TS * 1.25} out={98}><T s={TS} c={C.cream}>מתכננים</T></Rise>
        </div>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <Rise f={f} d={2} h={TS * 1.25} out={100}><T s={TS} c={C.gold}>מסיבת חנוכה</T></Rise>
        </div>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <Rise f={f} d={12} h={TS * 1.25} out={102}><T s={TS} c={C.cream}>משפחתית?</T></Rise>
        </div>
      </div>
      <div style={{...abs, top: 330 + TS * 3.75 + 70, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        {Q.map((q, i) => {
          const p = snap(f, q.d);
          const out = ip(f, 96 + i * 2, 108 + i * 2, 0, 1, EASE.in);
          return (
            <div key={q.t} style={{opacity: Math.min(1, p * 2) * (1 - out), transform: `translateX(${(1 - p) * (i % 2 ? -160 : 160)}px) scale(${0.85 + 0.15 * p})`}}>
              <div style={{padding: '16px 50px', borderRadius: 60, border: `3px solid rgba(249,230,187,.7)`, background: 'rgba(7,22,34,.55)',
                display: 'flex', alignItems: 'center', gap: 22, direction: 'rtl'}}>
                <div style={{width: 18, height: 18, borderRadius: 9, background: C.flame}} />
                <T s={QS} c={C.cream}>{q.t}</T>
              </div>
            </div>
          );
        })}
      </div>
      <Flame x={540} y={1560 - 30 * sparkIn} s={sparkIn * (1 + ip(f, 100, 118, 0, 0.6))} f={f} />
    </AbsoluteFill>
  );
};
