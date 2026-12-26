import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import { burst } from '../components/Surprises';

export default function Finder() {
  const { L, visible } = useShop();
  const [a, setA] = useState([]);
  const steps = [
    [L('Что ищете?', 'Nima qidiryapsiz?', 'What are you after?'), [[L('Согреться', 'Isinish', 'Warmth'), ['outer']], [L('Для офиса', 'Ofisga', 'Office'), ['suits', 'pants']], [L('На каждый день', 'Har kunga', 'Everyday'), ['knit', 'pants', 'shoes']], [L('Обувь и мелочи', 'Poyabzal va aksessuar', 'Shoes & extras'), ['shoes', 'acc']]]],
    [L('Какой бюджет?', 'Byudjet qancha?', 'Your budget?'), [['≤ 300 000', 300000], ['≤ 700 000', 700000], ['≤ 1 000 000', 1000000], [L('Без ограничений', 'Cheklovsiz', 'No limit'), Infinity]]],
  ];
  const done = a.length === steps.length;
  const result = done ? visible.filter(p => p.stock && a[0].includes(p.cat) && p.price <= a[1]) : [];
  return <Page title={L('Подберём подарок', 'Sovg‘a tanlaymiz', 'Gift finder')}>
    {!done ? <AnimatePresence mode="wait"><motion.div key={a.length} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }} className="panel mx-auto max-w-2xl text-center">
      <p className="text-sm text-slate-400">{a.length + 1} / {steps.length}</p><h2 className="mb-6 text-3xl font-bold">{steps[a.length][0]}</h2>
      <div className="grid gap-3 sm:grid-cols-2">{steps[a.length][1].map(([n, v]) => <button key={n} onClick={() => { setA([...a, v]); if (a.length === 1) burst(); }} className="rounded-2xl border border-black/10 p-6 text-lg font-bold transition hover:-translate-y-1 hover:bg-navy hover:text-white">{n}</button>)}</div>
    </motion.div></AnimatePresence> : <>
      <button onClick={() => setA([])} className="btn btn-line mb-6"><RotateCcw size={15}/>{L('Заново', 'Qaytadan', 'Start over')}</button>
      {result.length ? <Grid list={result}/> : <p className="panel">{L('В этот бюджет ничего не попало. Попробуйте другой.', 'Bu byudjetda hech narsa yo‘q.', 'Nothing in this budget. Try another.')}</p>}</>}
  </Page>;
}
