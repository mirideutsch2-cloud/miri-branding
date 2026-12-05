import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, T, abs, fill, fit, ip, snap} from '../kit';
import {useT} from '../kit';

// 11.83–13.5s — logo reveal over the lit city, site CTA + domain.
export const Logo: React.FC = () => {
  const l = useT();
  const z = ip(l, 0, 110, 1.0, 1.1, EASE.out);
  const dim = ip(l, 0, 20, 0, 0.62, EASE.inOut);
  const blur = ip(l, 0, 20, 0, 7);
  const letters = 'SPARK'.split('');
  const LS = fit('SPARK', 200, 840);
  const CS = fit('בואו נדליק ביחד', 100, 880);
  const fy = ip(l, 0, 16, 1500, 700, EASE.inOut);
  return (
    <AbsoluteFill style={{opacity: ip(l, 0, 8)}}>
      <div style={{...fill, transform: `scale(${z})`, filter: `blur(${blur}px)`}}>
        <Img src={staticFile('img/lit.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      </div>
      <div style={{...fill, background: `rgba(7,22,34,${dim})`}} />
      {l < 22 && <Flame x={540} y={fy} f={l} s={1 + ip(l, 14, 22, 0, 1.5)} o={1 - ip(l, 16, 22)} />}
      {/* satisfaction: closes the loop opened by the hook */}
      <div style={{...abs, top: 470, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(l, 6, 14), transform: `translateY(${(1 - snap(l, 6)) * 30}px)`}}>
        <T s={fit('בלי 47 הודעות בקבוצה.', 64, 880)} c={C.gold} style={{textShadow: '0 4px 24px rgba(7,22,34,.9)'}}>בלי 47 הודעות בקבוצה.</T>
      </div>
      <div style={{...abs, top: 640, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(l, 16, 26)}}>
        <T s={58} w={600} c={C.cream} ls={30} ltr>THE</T>
      </div>
      <div style={{...abs, top: 720, width: 1080, display: 'flex', justifyContent: 'center', direction: 'ltr', gap: 16}}>
        {letters.map((ch, i) => {
          const p = snap(l, 16 + i * 2.5);
          return (
            <div key={i} style={{overflow: 'hidden', height: LS * 1.15}}>
              <div style={{transform: `translateY(${(1 - p) * 110}%)`}}>
                <T s={LS} c={C.cream} ltr style={{textShadow: '0 0 40px rgba(255,170,60,.45)'}}>{ch}</T>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{...abs, top: 990, width: 1080, display: 'flex', justifyContent: 'center', gap: 26, direction: 'rtl'}}>
        {['בואו', 'נדליק', 'ביחד'].map((w, i) => {
          const p = snap(l, 36 + i * 5);
          return <div key={w} style={{opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.8 + 0.2 * p})`}}>
            <T s={CS} c={i === 1 ? C.gold : C.cream}>{w}</T></div>;
        })}
      </div>
      <div style={{...abs, top: 1170, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${snap(l, 52)})`, padding: '22px 52px', borderRadius: 60, background: C.cream}}>
          <T s={44} w={700} c={C.ink} ltr>the-spark-inky.vercel.app</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};
