import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export function Marquee() {
  const { L, settings } = useShop();
  const words = [L('Новогодняя коллекция', 'Yangi yil kolleksiyasi', 'New Year collection'), `−${settings.percent}% ${settings.code}`, L('Тёплые пальто', 'Issiq paltolar', 'Warm coats'), L('Подарки', 'Sovg‘alar', 'Gifts')];
  return <div className="-rotate-1 overflow-hidden bg-gold py-4 font-serif text-2xl font-bold text-navy md:text-4xl">
    <div className="marquee flex w-max">{[0, 1].map(k => <div key={k} aria-hidden={k === 1} className="flex shrink-0">{[...words, ...words].map((w, i) => <span key={i} className="px-6">{w} ❄</span>)}</div>)}</div>
  </div>;
}
export function Countdown() {
  const { L } = useShop();
  const end = Date.parse('2027-01-01T00:00:00+05:00');
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((end - now) / 1000));
  if (!s) return <p className="py-10 text-center font-serif text-4xl font-bold">🎄 {L('С Новым годом!', 'Yangi yil muborak!', 'Happy New Year!')}</p>;
  const parts = [[Math.floor(s / 86400), L('дней', 'kun', 'days')], [Math.floor(s / 3600) % 24, L('часов', 'soat', 'hours')], [Math.floor(s / 60) % 60, L('минут', 'daqiqa', 'min')], [s % 60, L('секунд', 'soniya', 'sec')]];
  return <section className="wrap py-14 text-center"><h2 className="mb-6 text-4xl font-bold md:text-6xl">{L('До Нового года', 'Yangi yilgacha', 'Until New Year')}</h2>
    <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2 md:gap-5">{parts.map(([v, n]) => <div key={n} className="rounded-2xl bg-navy py-4 text-white md:py-8">
      <motion.p key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-3xl font-extrabold tabular-nums md:text-6xl">{String(v).padStart(2, '0')}</motion.p><p className="text-xs text-gold md:text-sm">{n}</p></div>)}</div></section>;
}
export function Parallax({ photo, title, text, to, button }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return <section ref={ref} className="relative grid min-h-[70vh] place-items-center overflow-hidden text-center text-white">
    <motion.img loading="lazy" src={src(photo)} alt="" style={{ y, scale: 1.3 }} className="absolute inset-0 h-full w-full object-cover"/>
    <div className="absolute inset-0 bg-navy/65"/>
    <Fade className="relative px-4"><h2 className="text-5xl font-bold md:text-8xl">{title}</h2><p className="mx-auto mt-3 max-w-lg text-lg">{text}</p><a href={to} className="btn btn-light mt-6">{button}</a></Fade>
  </section>;
}
