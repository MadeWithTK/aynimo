import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import { burst } from '../components/Surprises';

export default function Builder() {
  const { L, tx, money, visible, add, setToast } = useShop();
  const slots = [['outer', L('Верх', 'Ustki kiyim', 'Outerwear')], ['knit', L('Трикотаж', 'Trikotaj', 'Knitwear')], ['pants', L('Брюки', 'Shim', 'Trousers')], ['shoes', L('Обувь', 'Poyabzal', 'Shoes')], ['acc', L('Аксессуар', 'Aksessuar', 'Accessory')]];
  const [pick, setPick] = useState({}), [sizes, setSizes] = useState({});
  const chosen = slots.map(([k]) => visible.find(p => p.id === pick[k])).filter(Boolean);
  const sizeOf = p => p.sizes.length === 1 ? p.sizes[0] : sizes[p.id];
  const addAll = () => {
    if (chosen.some(p => !sizeOf(p))) return setToast(L('Выберите все размеры', 'Barcha o‘lchamlarni tanlang', 'Choose every size'));
    chosen.forEach(p => add(p, sizeOf(p))); burst();
  };
  return <Page title={L('Соберите свой образ', 'Obrazingizni yig‘ing', 'Build your look')}>
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
      <div className="min-w-0 space-y-6">{slots.map(([k, n]) => <div key={k}><h2 className="mb-2 text-2xl font-bold">{n}</h2>
        <div className="no-bar flex gap-3 overflow-x-auto p-1">{visible.filter(p => p.cat === k && p.stock).map(p => <button key={p.id} onClick={() => setPick({ ...pick, [k]: pick[k] === p.id ? '' : p.id })} aria-pressed={pick[k] === p.id} className={`w-32 shrink-0 rounded-2xl text-left text-xs md:w-40 ${pick[k] === p.id ? 'ring-4 ring-gold' : ''}`}>
          <img loading="lazy" src={src(p.images[0])} alt="" className="aspect-[3/4] w-full rounded-2xl object-cover"/><span className="block p-1">{tx(p.name)}<br/><b>{money(p.price)}</b></span></button>)}</div></div>)}</div>
      <aside className="panel h-fit space-y-4 lg:sticky lg:top-24"><h2 className="text-3xl font-bold">{L('Ваш образ', 'Obrazingiz', 'Your look')}</h2>
        {!chosen.length && <p className="text-sm text-slate-500">{L('Нажимайте на вещи, и они появятся здесь.', 'Kiyimni bosing — shu yerda chiqadi.', 'Tap items to see them here.')}</p>}
        <AnimatePresence>{chosen.map(p => <motion.div key={p.id} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-3"><img src={src(p.images[0])} alt="" className="h-20 w-16 rounded-lg object-cover"/><div className="space-y-1 text-sm"><b>{tx(p.name)}</b>{p.sizes.length > 1 && <Sizes list={p.sizes} value={sizes[p.id]} onChange={s => setSizes({ ...sizes, [p.id]: s })}/>}</div></motion.div>)}</AnimatePresence>
        <p className="flex justify-between text-xl font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(chosen.reduce((s, p) => s + p.price, 0))}</span></p>
        <button disabled={!chosen.length} onClick={addAll} className="btn btn-dark w-full disabled:opacity-40">{L('Всё в корзину', 'Hammasi savatga', 'Add all')}</button>
      </aside>
    </div>
  </Page>;
}
