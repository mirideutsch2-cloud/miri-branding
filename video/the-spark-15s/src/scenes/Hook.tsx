import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, T, abs, fill, fit, ip, pop, snap} from '../kit';
import {useT} from '../kit';

// Hook (units 0–180) — Haim's canon: a specific pain, in text + picture, inside the first 3 seconds.
// A family group chat floods with questions while the unread counter climbs to 47,
// then the pain line lands: "ועדיין אף אחד לא יודע מי מביא את הסופגניות?"
const MSGS: {who: string; t: string; me?: boolean}[] = [
  {who: 'דודה רותי', t: 'מי מביא סופגניות?'},
  {who: 'יוסי', t: 'רגע, באיזה ערב בסוף?'},
  {who: 'אני', t: 'אני מביאה סלט!', me: true},
  {who: 'נועה', t: 'גם אני מביאה סלט...'},
  {who: 'סבתא', t: 'מי מגיע בכלל?'},
  {who: 'אני', t: 'מישהו עונה??', me: true},
];
const STEP = 16; // units between bubbles (one beat ≈ 0.53 s)
const FIRST = 10;
const at = (i: number) => FIRST + i * STEP;
const BH = 156; // bubble pitch

export const Hook: React.FC = () => {
  const f = useT();
  const push = ip(f, 0, 180, 1.12, 1.02, EASE.out);
  const shown = MSGS.filter((_, i) => f >= at(i)).length;
  const unread = Math.round(ip(f, 0, 96, 3, 47, EASE.out));
  const freeze = ip(f, 100, 112, 0, 1, EASE.inOut); // chat dims when the pain line lands
  const suck = ip(f, 160, 176, 0, 1, EASE.in); // bubbles collapse into the spark
  const H1 = fit('47 הודעות', 150, 900);
  const H2 = fit('בקבוצה של המשפחה', 64, 900);
  const P1 = fit('ועדיין אף אחד לא יודע', 100, 920);
  const P2 = fit('מי מביא את הסופגניות?', 120, 940);
  const sparkIn = snap(f, 140);
  // chat scroll: smooth, newest bubble sits at the bottom of the chat window
  const scroll = MSGS.reduce((a, _, i) => a + (i >= 4 ? snap(f, at(i) - 2) * BH : 0), 0);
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
        <T s={H1} c={C.gold} style={{textShadow: '0 6px 30px rgba(7,22,34,.8)'}}>47 הודעות</T>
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
            padding: '0 16px', transform: `scale(${1 + 0.15 * (1 - snap(f, at(Math.max(0, shown - 1))))})`}}>
            <T s={32} c="#fff" ltr>{unread}</T>
          </div>
        </div>
        <div style={{position: 'relative', height: 756, overflow: 'hidden'}}>
          <div style={{...abs, left: 0, top: 0, width: 900, transform: `translateY(${-scroll}px)`}}>
            {MSGS.slice(0, shown).map((m, i) => {
              const p = pop(f, at(i));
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
        <div style={{opacity: ip(f, 106, 112), transform: `translateY(${(1 - snap(f, 106)) * 50}px)`}}>
          <T s={P1} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.95)'}}>ועדיין אף אחד לא יודע</T>
        </div>
        <div style={{opacity: ip(f, 118, 124), transform: `translateY(${(1 - snap(f, 118)) * 50}px) scale(${0.9 + 0.1 * snap(f, 118)})`}}>
          <T s={P2} c={C.gold} style={{textShadow: '0 6px 30px rgba(7,22,34,.95)'}}>מי מביא את הסופגניות?</T>
        </div>
      </div>
      <Flame x={540} y={1530 - 30 * sparkIn} s={sparkIn * (1 + ip(f, 166, 182, 0, 0.6))} f={f} />
    </AbsoluteFill>
  );
};
