import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, T, abs, fill, fit, ip, pop, snap} from '../kit';
import {useT} from '../kit';

// Hook (units 0–120) — Haim's canon: a specific pain, in text + picture, inside the first 3 seconds.
// A family group chat floods with questions while the unread counter climbs to 47,
// then the pain line lands: "ועדיין אף אחד לא יודע מי מביא את הסופגניות?"
const MSGS: {who: string; t: string; me?: boolean}[] = [
  {who: 'דודה רותי', t: 'מי מביא סופגניות?'},
  {who: 'יוסי', t: 'רגע, באיזה ערב בסוף?'},
  {who: 'אני', t: 'אני מביאה סלט!', me: true},
  {who: 'נועה', t: 'גם אני מביאה סלט...'},
  {who: 'סבתא', t: 'מי מגיע בכלל?'},
  {who: 'אבי', t: 'ביום שלישי אנחנו לא יכולים'},
  {who: 'דודה רותי', t: 'אז מי עושה לביבות?'},
  {who: 'אני', t: 'מישהו עונה??', me: true},
];
const STEP = 5; // units between bubbles (≈ every 1/3 s)
const BH = 156; // bubble pitch

export const Hook: React.FC = () => {
  const f = useT();
  const push = ip(f, 0, 120, 1.15, 1.03, EASE.out);
  const shown = Math.min(MSGS.length, Math.max(0, Math.floor(f / STEP) + 1));
  const unread = Math.round(ip(f, 0, 44, 3, 47, EASE.out));
  const freeze = ip(f, 46, 56, 0, 1, EASE.inOut); // chat dims when the pain line lands
  const suck = ip(f, 96, 112, 0, 1, EASE.in); // bubbles collapse into the spark
  const H1 = fit('47 הודעות', 150, 900);
  const H2 = fit('בקבוצה של המשפחה', 64, 900);
  const P1 = fit('ועדיין אף אחד לא יודע', 100, 920);
  const P2 = fit('מי מביא את הסופגניות?', 120, 940);
  const sparkIn = snap(f, 84);
  // chat scroll: newest bubble sits at the bottom of the chat window
  const scroll = Math.max(0, shown - 5) * BH;
  return (
    <AbsoluteFill style={{background: C.night}}>
      <div style={{...fill, transform: `scale(${push})`}}>
        <OffthreadVideo src={staticFile('video/family-loop.mp4')} muted
          style={{width: 1080, height: 1920, objectFit: 'cover', filter: 'brightness(.5) saturate(1.1) blur(4px)'}} />
      </div>
      <div style={{...fill, background: 'linear-gradient(180deg, rgba(7,22,34,.9) 0%, rgba(7,22,34,.55) 45%, rgba(7,22,34,.92) 100%)'}} />

      {/* text hook — on screen from frame 0 */}
      <div style={{...abs, top: 215, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center',
        opacity: 1 - suck, transform: `scale(${1 + 0.04 * (1 - snap(f, -4))})`}}>
        <T s={H1} c={C.gold} ltr={false} style={{textShadow: '0 6px 30px rgba(7,22,34,.8)'}}>{`${unread} הודעות`}</T>
        <T s={H2} w={700} c={C.cream} style={{marginTop: 6}}>בקבוצה של המשפחה</T>
      </div>

      {/* chat window */}
      <div style={{...abs, left: 90, top: 520, width: 900, height: 860, borderRadius: 44, overflow: 'hidden',
        background: 'rgba(7,22,34,.62)', border: '2px solid rgba(249,230,187,.22)',
        opacity: (1 - 0.8 * freeze) * (1 - suck), transform: `scale(${1 - 0.06 * freeze - 0.9 * suck})`, transformOrigin: '50% 100%',
        filter: `blur(${freeze * 6}px)`}}>
        <div style={{height: 104, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px',
          borderBottom: '2px solid rgba(249,230,187,.15)', direction: 'rtl'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 60, height: 60, borderRadius: 30, background: C.deep, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 22, height: 30, borderRadius: '50% 50% 45% 45%', background: C.gold, boxShadow: `0 0 18px ${C.gold}`}} />
            </div>
            <T s={38} c={C.cream}>המשפחה</T>
          </div>
          <div style={{minWidth: 76, height: 56, borderRadius: 28, background: C.flame, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '0 16px', transform: `scale(${1 + 0.15 * (1 - snap(f, Math.floor(f / STEP) * STEP))})`}}>
            <T s={32} c="#fff" ltr>{unread}</T>
          </div>
        </div>
        <div style={{position: 'relative', height: 756, overflow: 'hidden'}}>
          <div style={{...abs, left: 0, top: 0, width: 900, transform: `translateY(${-scroll}px)`}}>
            {MSGS.slice(0, shown).map((m, i) => {
              const p = pop(f, i * STEP);
              return (
                <div key={i} style={{...abs, top: 24 + i * BH, width: 900, display: 'flex', justifyContent: m.me ? 'flex-start' : 'flex-end', padding: '0 30px', boxSizing: 'border-box'}}>
                  <div style={{transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2), transformOrigin: m.me ? '0% 100%' : '100% 100%',
                    background: m.me ? C.gold : C.paper, borderRadius: 30, padding: '12px 30px 14px', maxWidth: 760, direction: 'rtl'}}>
                    {!m.me && <T s={28} w={700} c={C.flame}>{m.who}</T>}
                    <T s={44} w={700} c={C.ink}>{m.t}</T>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* the pain line */}
      <div style={{...abs, top: 760, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: 1 - suck}}>
        <div style={{opacity: ip(f, 48, 54), transform: `translateY(${(1 - snap(f, 48)) * 50}px)`}}>
          <T s={P1} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.95)'}}>ועדיין אף אחד לא יודע</T>
        </div>
        <div style={{opacity: ip(f, 56, 62), transform: `translateY(${(1 - snap(f, 56)) * 50}px) scale(${0.9 + 0.1 * snap(f, 56)})`}}>
          <T s={P2} c={C.gold} style={{textShadow: '0 6px 30px rgba(7,22,34,.95)'}}>מי מביא את הסופגניות?</T>
        </div>
      </div>
      <Flame x={540} y={1530 - 30 * sparkIn} s={sparkIn * (1 + ip(f, 108, 124, 0, 0.6))} f={f} />
    </AbsoluteFill>
  );
};
