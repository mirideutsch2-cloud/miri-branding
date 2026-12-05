import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {M} from '../theme';
import {EASE, T, abs, fit, ip, pop, snap} from '../kit';
import {useT} from '../kit';

// 13.33–15.0s — the only part in MIRI's own brand (Brand Book: ink, ivory, fuchsia, Nostela/Sprinter/Pompei).
export const Credit: React.FC = () => {
  const c = useT();
  const up = ip(c, 0, 18, 1, 0, EASE.inOut);
  const lw = 600, lh = (lw * 92) / 377;
  const reveal = ip(c, 12, 32, 0, 1, EASE.inOut);
  const services = ['אתרים', 'חנויות אונליין', 'מיתוג'];
  const stk = pop(c, 62);
  const SS = fit(services.join('  ·  '), 58, 860);
  return (
    <AbsoluteFill style={{transform: `translateY(${up * 1920}px)`, background: M.ink}}>
      <Img src={staticFile('miri/crowd.webp')} style={{...abs, left: -400, top: 200, height: 1700, opacity: 0.22}} />
      <div style={{...abs, inset: 0, background: 'linear-gradient(180deg, rgba(36,42,48,.92) 0%, rgba(36,42,48,.55) 60%, rgba(36,42,48,.9) 100%)'}} />
      <div style={{...abs, top: 520, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(c, 10, 20)}}>
        <T s={32} w={500} f="Pompei" c={M.muted} ls={10} ltr>WEBSITE BY</T>
      </div>
      <div style={{...abs, top: 580, left: 540 - lw / 2, width: lw, height: lh, clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`}}>
        <Img src={staticFile('miri/miri-logo-on-dark.svg')} style={{width: lw, height: lh}} />
      </div>
      <div style={{...abs, top: 830, width: 1080, display: 'flex', justifyContent: 'center', gap: 22, direction: 'rtl', alignItems: 'center'}}>
        {services.map((s, i) => {
          const p = snap(c, 28 + i * 7);
          return (
            <React.Fragment key={s}>
              {i > 0 && <div style={{width: 10, height: 10, borderRadius: 5, background: M.muted, opacity: p}} />}
              <div style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}><T s={SS} c={M.ivory}>{s}</T></div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{...abs, top: 925, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(c, 46, 56)}}>
        <T s={40} w={500} f="Sprinter" c={M.muted}>חנויות ואתרים שמוכרים בכמויות</T>
      </div>
      <div style={{...abs, top: 1040, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${snap(c, 52)})`, padding: '18px 50px', borderRadius: 60, background: M.ivory}}>
          <T s={52} w={600} f="Sprinter" c={M.ink} ltr>mirideutsch.com</T>
        </div>
      </div>
      <Img src={staticFile('miri/its-a-wrap.webp')} style={{...abs, left: 600, top: 1230, width: 360, opacity: Math.min(1, stk * 3),
        transform: `rotate(-8deg) scale(${1.8 - 0.8 * stk})`, filter: 'drop-shadow(0 14px 20px rgba(0,0,0,.35))'}} />
    </AbsoluteFill>
  );
};
