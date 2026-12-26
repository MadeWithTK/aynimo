import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import { burst } from '../components/Surprises';

export default function Advent() {
  const { L, tx, money, visible, settings, setPromo } = useShop();
  const [open, setOpen] = useState([]);
  const prizes = visible.filter(p => p.stock).slice(0, 11);
  const cells = [...prizes.slice(0, 5), 'promo', ...prizes.slice(5)];
  const reveal = i => { if (open.includes(i)) return; setOpen([...open, i]); if (cells[i] === 'promo') { setPromo(true); burst(); } };
  return <Page title={L('Новогодний календарь', 'Yangi yil taqvimi', 'Holiday calendar')}>
    <p className="mb-6 text-slate-600">{L('Открывайте окошки: за ними вещи из коллекции, а в одном спрятан промокод.', 'Darchalarni oching: ichida kiyimlar, bittasida esa promokod.', 'Open the doors: pieces from the collection, and one hides the promo code.')}</p>
    <div className="grid grid-cols-3 gap-3 md:grid-cols-4">{cells.map((c, i) => { const on = open.includes(i);
      return <motion.div key={i + (on ? 'o' : '')} initial={on ? { rotateY: 90 } : false} animate={{ rotateY: 0 }} className="aspect-[3/4] overflow-hidden rounded-2xl shadow">
        {!on ? <button onClick={() => reveal(i)} className={`grid h-full w-full place-content-center text-white ${i % 2 ? 'bg-wine' : 'bg-navy'}`}><span className="font-serif text-5xl font-bold text-gold">{i + 1}</span><span className="text-2xl">🎁</span></button>
          : c === 'promo' ? <a href="#/catalog" className="grid h-full place-content-center gap-2 bg-gold p-2 text-center"><b className="text-3xl">−{settings.percent}%</b><span className="break-all text-xs font-extrabold md:text-base">{settings.code}</span></a>
          : <a href={'#/product/' + c.id} className="relative block h-full"><img src={src(c.images[0])} alt={tx(c.name)} className="h-full w-full object-cover"/><span className="absolute inset-x-0 bottom-0 bg-white/90 p-2 text-xs"><b>{money(c.price)}</b><br/>{tx(c.name)}</span></a>}
      </motion.div>; })}</div>
    <button onClick={() => setOpen([])} className="btn btn-line mt-6"><RotateCcw size={15}/>{L('Закрыть все', 'Hammasini yopish', 'Close all')}</button>
  </Page>;
}
