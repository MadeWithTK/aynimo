import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Cart() {
  const { L, tx, money, rows, subtotal, discount, setQty, promo, setPromo, settings } = useShop();
  const [code, setCode] = useState(''), [bad, setBad] = useState(false);
  const apply = e => { e.preventDefault(); code.trim().toUpperCase() === settings.code.toUpperCase() ? setPromo(true) : setBad(true); };
  return <Page title={L('Корзина', 'Savat', 'Cart')}>
    {!rows.length ? <Empty text={L('Корзина пуста', 'Savat bo‘sh', 'Your cart is empty')}/> : <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-3">{rows.map(r => <div key={r.id + r.size} className="panel flex gap-3 !p-3">
        <a href={'#/product/' + r.id}><img src={src(r.p.images[0])} alt="" className="h-28 w-20 rounded-xl object-cover"/></a>
        <div className="min-w-0 flex-1"><p className="text-sm font-bold">{tx(r.p.name)}</p><p className="text-xs text-slate-500">{L('Размер', 'O‘lcham', 'Size')}: {r.size}</p><p className="mt-1 font-extrabold">{money(r.p.price * r.qty)}</p>
          <div className="mt-2 inline-flex items-center gap-4 rounded-full border border-black/10 px-3 py-1"><button aria-label="-" disabled={r.qty < 2} className="disabled:opacity-30" onClick={() => setQty(r, r.qty - 1)}><Minus size={15}/></button>{r.qty}<button aria-label="+" onClick={() => setQty(r, r.qty + 1)}><Plus size={15}/></button></div></div>
        <button aria-label="delete" onClick={() => setQty(r, 0)} className="self-start p-1 text-slate-400"><Trash2 size={18}/></button>
      </div>)}</div>
      <aside className="panel h-fit space-y-3 lg:sticky lg:top-24">
        {!promo && <form onSubmit={apply} className="flex gap-2"><input className="field" placeholder={L('Промокод', 'Promokod', 'Promo code')} value={code} onChange={e => { setCode(e.target.value); setBad(false); }}/><button className="btn btn-dark">OK</button></form>}
        {bad && <p className="text-sm text-wine">{L('Неверный код', 'Kod noto‘g‘ri', 'Invalid code')}</p>}
        <p className="flex justify-between text-sm"><span>{L('Товары', 'Mahsulotlar', 'Subtotal')}</span><span>{money(subtotal)}</span></p>
        {!!discount && <p className="flex justify-between text-sm text-emerald-700"><span>{L('Скидка', 'Chegirma', 'Discount')} {settings.percent}%</span><span>−{money(discount)}</span></p>}
        <p className="flex justify-between text-xl font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(subtotal - discount)}</span></p>
        <a href="#/checkout" className="btn btn-dark w-full">{L('Оформить заказ', 'Buyurtma berish', 'Checkout')}</a>
      </aside>
    </div>}
  </Page>;
}
