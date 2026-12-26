import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Gifts() {
  const { L, visible } = useShop();
  const [max, setMax] = useState(0);
  const list = visible.filter(p => p.badge === 'gift' || (max && p.price <= max)).filter(p => !max || p.price <= max);
  return <Page title={L('Новогодние подарки', 'Yangi yil sovg‘alari', 'New Year gifts')}>
    <div className="mb-6 flex flex-wrap gap-2">{[[0, L('Подборка', 'Tanlov', 'Our picks')], [300000, '≤ 300 000'], [500000, '≤ 500 000'], [700000, '≤ 700 000']].map(([v, n]) => <button key={v} onClick={() => setMax(v)} className={`chip ${max === v ? 'chip-on' : ''}`}>{n}</button>)}</div>
    {list.length ? <Grid list={list}/> : <Empty text={L('Пока нет подарков', 'Hozircha yo‘q', 'No gifts yet')}/>}
  </Page>;
}
