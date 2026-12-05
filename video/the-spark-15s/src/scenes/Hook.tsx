import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, Rise, T, abs, fill, fit, ip, snap} from '../kit';
import {useT} from '../kit';

// 0.0–2.0s — three real planner questions slam in on the beat over the site's family-window loop.
const Q: {a: string; b: string; d: number; y: number}[] = [
  {a: 'באיזה', b: 'ערב?', d: -8, y: 520},
  {a: 'מה', b: 'מביאים?', d: 22, y: 735},
  {a: 'מי', b: 'מגיע?', d: 52, y: 950},
];

export const Hook: React.FC = () => {
  const f = useT();
  const push = ip(f, 0, 130, 1.2, 1.04, EASE.out);
  const sparkIn = snap(f, 78);
  const HS = Math.min(...Q.map((q) => fit(q.a + '  ' + q.b, 170, 900)));
  return (
    <AbsoluteFill style={{background: C.night}}>
      <div style={{...fill, transform: `scale(${push})`}}>
        <OffthreadVideo src={staticFile('video/family-loop.mp4')} muted
          style={{width: 1080, height: 1920, objectFit: 'cover', filter: 'brightness(.68) saturate(1.2) blur(1.5px)'}} />
      </div>
      <div style={{...fill, background: 'linear-gradient(180deg, rgba(7,22,34,.85) 0%, rgba(7,22,34,.35) 45%, rgba(7,22,34,.9) 100%)'}} />
      <div style={{...abs, top: 360, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(f, 4, 16)}}>
        <T s={38} w={600} c={C.cream} ls={10} style={{opacity: 0.85}}>תכנון מסיבת החנוכה</T>
      </div>
      {Q.map((q, i) => {
        const out = 98 + i * 3;
        const tilt = (1 - snap(f, q.d)) * (i % 2 ? -4 : 4);
        return (
          <div key={i} style={{...abs, top: 560 + i * HS * 1.75, width: 1080, display: 'flex', justifyContent: 'center', transform: `rotate(${tilt}deg)`}}>
            <Rise f={f} d={q.d} h={HS * 1.25} out={out}>
              <div style={{display: 'flex', gap: 34, direction: 'rtl', alignItems: 'baseline'}}>
                <T s={HS} c={C.cream}>{q.a}</T>
                <T s={HS} c={C.gold}>{q.b}</T>
              </div>
            </Rise>
          </div>
        );
      })}
      {/* underline swipes, one per beat */}
      {Q.map((q, i) => {
        const w = ip(f, q.d + 6, q.d + 20, 0, 1, EASE.out) * (1 - ip(f, 98 + i * 3, 110 + i * 3, 0, 1, EASE.in));
        return <div key={'u' + i} style={{...abs, top: 560 + i * HS * 1.75 + HS * 1.22, right: 540 - 220, width: 440 * w, height: 8, borderRadius: 4, background: C.flame, opacity: 0.9}} />;
      })}
      <Flame x={540} y={1330 - 30 * sparkIn} s={sparkIn * (1 + ip(f, 100, 118, 0, 0.6))} f={f} />
    </AbsoluteFill>
  );
};
