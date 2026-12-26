import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import { burst } from '../components/Surprises';

export default function Lookbook() {
  const { L } = useShop();
  const keys = Object.keys(PHOTOS);
  const [i, setI] = useState(null);
  const step = d => setI(v => (v + d + keys.length) % keys.length);
  useEffect(() => {
    if (i === null) return;
    const on = e => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on);
  }, [i === null]);
  return <Page title={L('Лукбук', 'Lukbuk', 'Lookbook')}>
    <div className="columns-2 gap-3 md:columns-3 lg:columns-4">{keys.map((k, n) => <motion.button key={k} onClick={() => setI(n)} className="mb-3 block w-full overflow-hidden rounded-2xl" initial={{ opacity: 0, scale: .7, rotate: n % 2 ? 5 : -5 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.03 }}><img loading="lazy" src={PHOTOS[k]} alt="Aynimo Tashkent" className="w-full"/></motion.button>)}</div>
    {i !== null && <div role="dialog" aria-modal="true" onClick={() => setI(null)} className="fixed inset-0 z-[75] grid place-items-center bg-black/90 p-4">
      <motion.img key={i} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} src={PHOTOS[keys[i]]} alt="" onClick={e => e.stopPropagation()} className="max-h-[85vh] max-w-full rounded-xl"/>
      {[[-1, ChevronLeft, 'left-2 top-1/2'], [1, ChevronRight, 'right-2 top-1/2']].map(([d, Icon, pos]) => <button key={d} aria-label={d < 0 ? 'previous' : 'next'} onClick={e => { e.stopPropagation(); step(d); }} className={`absolute ${pos} rounded-full bg-white p-3`}><Icon/></button>)}
      <button aria-label="close" className="absolute right-3 top-3 rounded-full bg-white p-2"><X/></button>
    </div>}
  </Page>;
}
