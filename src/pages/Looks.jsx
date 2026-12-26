import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Looks() {
  const { L, tx, money, visible } = useShop();
  return <Page title={L('Образы', 'Obrazlar', 'Looks')}>
    <div className="space-y-12">{LOOKS.map(k => {
      const items = k.items.map(id => visible.find(p => p.id === id)).filter(Boolean);
      return <Fade key={k.id} className="grid gap-5 lg:grid-cols-2">
        <div className="grid grid-cols-3 gap-2"><img src={src(k.images[0])} alt={tx(k.name)} className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover"/>{k.images.slice(1).map(i => <img loading="lazy" key={i} src={src(i)} alt="" className="aspect-square w-full rounded-2xl object-cover"/>)}</div>
        <div className="panel self-start"><h2 className="mb-3 text-3xl font-bold">{tx(k.name)}</h2>
          {items.map(p => <a key={p.id} href={'#/product/' + p.id} className="flex items-center gap-3 border-b border-black/5 py-3"><img src={src(p.images[0])} alt="" className="h-16 w-14 rounded-lg object-cover"/><span className="flex-1 text-sm font-semibold">{tx(p.name)}<small className="block font-normal text-slate-400">{p.id}</small></span><b className="whitespace-nowrap text-sm">{money(p.price)}</b></a>)}
          <p className="mt-4 flex justify-between text-lg font-extrabold"><span>{L('Весь образ', 'Butun obraz', 'Whole look')}</span><span>{money(items.reduce((s, p) => s + p.price, 0))}</span></p>
          <p className="mt-1 text-xs text-slate-500">{L('Откройте вещь, чтобы выбрать размер.', 'O‘lcham tanlash uchun mahsulotni oching.', 'Open an item to choose its size.')}</p>
        </div>
      </Fade>;
    })}</div>
  </Page>;
}
