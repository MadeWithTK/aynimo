import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUp, Gift, X } from 'lucide-react';
import { LOGO, src } from '../data';
import { useShop } from '../store';

const once = key => { try { if (sessionStorage.getItem(key)) return false; sessionStorage.setItem(key, '1'); } catch {} return true; };

export function burst() { window.dispatchEvent(new Event('ay-burst')); }

function Confetti() {
  const [shot, setShot] = useState(0);
  useEffect(() => {
    let timer;
    const on = () => { setShot(s => s + 1); clearTimeout(timer); timer = setTimeout(() => setShot(0), 2000); };
    window.addEventListener('ay-burst', on);
    return () => { window.removeEventListener('ay-burst', on); clearTimeout(timer); };
  }, []);
  if (!shot) return null;
  return <div key={shot} aria-hidden className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">{Array.from({ length: 50 }, (_, i) => {
    const a = Math.random() * Math.PI * 2, r = 100 + Math.random() * 360;
    return <motion.span key={i} className="absolute left-1/2 top-1/2 text-xl" style={{ color: ['#c9a35b', '#7a2130', '#0b1a33', '#38bdf8'][i % 4] }}
      initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r + 180, rotate: 500, opacity: 0 }} transition={{ duration: 1.7, ease: 'easeOut' }}>{i % 3 ? '■' : '❄'}</motion.span>;
  })}</div>;
}

function Intro() {
  const [on, setOn] = useState(() => once('ay_intro'));
  useEffect(() => { if (!on) return; const t = setTimeout(() => setOn(false), 1700); return () => clearTimeout(t); }, [on]);
  return <AnimatePresence>{on && <motion.div key="intro" onClick={() => setOn(false)} exit={{ y: '-100%' }} transition={{ duration: .7, ease: 'easeInOut' }} className="fixed inset-0 z-[90] grid place-content-center justify-items-center gap-5 bg-navy text-white">
    <motion.img src={LOGO} alt="" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 14 }} className="h-32 w-32 rounded-full bg-white object-contain"/>
    <p className="flex font-serif text-5xl font-bold">{'AYNIMO'.split('').map((c, i) => <motion.span key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 + i * .1 }} className="mx-1">{c}</motion.span>)}</p>
  </motion.div>}</AnimatePresence>;
}

export default function Surprises() {
  const { L, tx, money, visible, settings, setPromo, route } = useShop();
  const calm = useReducedMotion();
  const enabled = settings.effects !== false;
  const quiet = ['admin', 'cart', 'checkout', 'order'].includes(route[0]);
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [top, setTop] = useState(false), [box, setBox] = useState(false), [modal, setModal] = useState(false);
  const [peek, setPeek] = useState(null), [muted, setMuted] = useState(false), [flight, setFlight] = useState(0);

  useEffect(() => scrollY.on('change', v => setTop(v > 700)), [scrollY]);
  // коробка с подарком спускается один раз за визит
  useEffect(() => {
    if (!enabled) return;
    const t = setTimeout(() => { if (once('ay_box')) setBox(true); }, 9000);
    return () => clearTimeout(t);
  }, [enabled]);
  // подсказки о настоящих товарах: не больше трёх за визит
  useEffect(() => {
    if (!enabled || muted) return;
    const list = visible.filter(p => p.stock);
    let shown = 0, hide;
    const t = setInterval(() => {
      if (shown >= 3 || !list.length) return;
      shown++; setPeek(list[Math.floor(Math.random() * list.length)]);
      hide = setTimeout(() => setPeek(null), 6000);
    }, 22000);
    return () => { clearInterval(t); clearTimeout(hide); };
  }, [enabled, muted]);
  // сани пролетают через экран
  useEffect(() => {
    if (!enabled || calm) return;
    let end;
    const fly = () => { setFlight(f => f + 1); clearTimeout(end); end = setTimeout(() => setFlight(0), 7000); };
    const first = setTimeout(fly, 15000), again = setInterval(fly, 60000);
    return () => { clearTimeout(first); clearTimeout(end); clearInterval(again); setFlight(0); };
  }, [enabled, calm]);

  const open = () => { setBox(false); setModal(true); burst(); };
  return <>
    <motion.div aria-hidden style={{ scaleX: bar }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gold"/>
    <Confetti/>
    {enabled && route[0] !== 'admin' && <Intro/>}
    {!quiet && flight > 0 && <motion.div key={flight} aria-hidden className="pointer-events-none fixed left-0 top-28 z-30 whitespace-nowrap text-5xl" initial={{ x: '110vw', y: 0 }} animate={{ x: '-30vw', y: [0, -40, 20, -30, 0] }} transition={{ duration: 6.5, ease: 'linear' }}>🦌🦌🛷🎁 <span className="text-2xl">✨✨✨</span></motion.div>}
    <AnimatePresence>{box && !quiet && <motion.div key="box" className="fixed right-4 z-40 md:right-10" initial={{ top: -140 }} animate={{ top: '32vh', rotate: [-9, 9, -9] }} exit={{ scale: 0 }} transition={{ top: { duration: 3, ease: 'easeOut' }, rotate: { repeat: Infinity, duration: 2.4 } }}>
      <button onClick={open} aria-label={L('Открыть подарок', 'Sovg‘ani ochish', 'Open gift')} className="flex flex-col items-center text-6xl drop-shadow-xl">🎈<span>🎁</span></button>
      <button onClick={() => setBox(false)} aria-label="close" className="absolute -right-2 -top-2 rounded-full bg-white p-1 shadow"><X size={13}/></button>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>{modal && <motion.div key="modal" role="dialog" aria-modal="true" onClick={() => setModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4">
      <motion.div onClick={e => e.stopPropagation()} initial={{ scale: .3, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring' }} className="relative w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 text-center">
        <button onClick={() => setModal(false)} aria-label="close" className="absolute right-4 top-4"><X/></button>
        <Gift size={48} className="mx-auto text-wine"/><h3 className="text-3xl font-bold">{L('Ваш подарок', 'Sovg‘angiz', 'Your gift')} −{settings.percent}%</h3>
        <p className="rounded-xl border-2 border-dashed border-gold py-3 text-2xl font-extrabold tracking-widest">{settings.code}</p>
        <button onClick={() => { setPromo(true); setModal(false); burst(); }} className="btn btn-dark w-full">{L('Применить', 'Qo‘llash', 'Apply')}</button>
      </motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{peek && !quiet && !modal && <motion.div key={peek.id} initial={{ x: '-110%', rotate: -8 }} animate={{ x: 0, rotate: 0 }} exit={{ x: '-110%' }} transition={{ type: 'spring', damping: 18 }} className="fixed bottom-20 left-3 z-40 flex w-72 items-center gap-3 rounded-2xl bg-white p-2 shadow-2xl lg:bottom-6">
      <a href={'#/product/' + peek.id} onClick={() => setPeek(null)} className="flex flex-1 items-center gap-3"><img src={src(peek.images[0])} alt="" className="h-20 w-16 rounded-xl object-cover"/><span className="text-xs"><span className="font-bold text-wine">{L('Присмотритесь', 'E’tibor bering', 'Take a look')}</span><br/>{tx(peek.name)}<br/><b>{money(peek.price)}</b></span></a>
      <button onClick={() => { setPeek(null); setMuted(true); }} aria-label={L('Больше не показывать', 'Boshqa ko‘rsatmaslik', 'Stop showing')} className="self-start p-1"><X size={14}/></button>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>{top && <motion.button key="up" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="up" className="fixed bottom-20 right-4 z-30 rounded-full bg-navy p-3 text-white shadow-lg lg:bottom-6"><ArrowUp size={20}/></motion.button>}</AnimatePresence>
  </>;
}
