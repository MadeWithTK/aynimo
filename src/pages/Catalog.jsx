import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Catalog({ preset }) {
  const { L, tx, visible } = useShop();
  const [q, setQ] = useState(''), [sort, setSort] = useState('new'), [max, setMax] = useState(0), [stock, setStock] = useState(false);
  const cat = CATS[preset] ? preset : 'all';
  const list = visible
    .filter(p => (cat === 'all' || p.cat === cat) && (!max || p.price <= max) && (!stock || p.stock) && (Object.values(p.name).join(' ') + ' ' + p.id).toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => sort === 'cheap' ? a.price - b.price : sort === 'rich' ? b.price - a.price : (b.badge === 'new') - (a.badge === 'new'));
  return <Page title={cat === 'all' ? L('Каталог', 'Katalog', 'Catalog') : tx(CATS[cat])}>
    <div className="no-bar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
      <a href="#/catalog" className={`chip ${cat === 'all' ? 'chip-on' : ''}`}>{L('Все', 'Barchasi', 'All')}</a>
      {Object.entries(CATS).map(([k, n]) => <a key={k} href={'#/catalog/' + k} className={`chip ${cat === k ? 'chip-on' : ''}`}>{tx(n)}</a>)}
    </div>
    <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-4">
      <div className="relative col-span-2"><Search size={17} className="absolute left-3 top-3.5 text-slate-400"/><input className="field !pl-10" value={q} onChange={e => setQ(e.target.value)} placeholder={L('Название или артикул', 'Nomi yoki artikuli', 'Name or article')}/></div>
      <select className="field" aria-label="sort" value={sort} onChange={e => setSort(e.target.value)}><option value="new">{L('Сначала новинки', 'Avval yangilar', 'Newest first')}</option><option value="cheap">{L('Сначала дешевле', 'Arzonlari', 'Price: low to high')}</option><option value="rich">{L('Сначала дороже', 'Qimmatlari', 'Price: high to low')}</option></select>
      <select className="field" aria-label="price" value={max} onChange={e => setMax(Number(e.target.value))}><option value="0">{L('Любая цена', 'Istalgan narx', 'Any price')}</option>{[300000, 500000, 700000, 1000000].map(v => <option key={v} value={v}>≤ {v.toLocaleString('ru-RU')}</option>)}</select>
    </div>
    <label className="mb-6 flex items-center gap-2 text-sm"><input type="checkbox" checked={stock} onChange={e => setStock(e.target.checked)}/>{L('Только в наличии', 'Faqat mavjudlari', 'In stock only')} · {list.length}</label>
    {list.length ? <Grid list={list}/> : <Empty text={L('Ничего не найдено', 'Hech narsa topilmadi', 'Nothing found')}/>}
  </Page>;
}
