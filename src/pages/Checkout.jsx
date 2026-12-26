import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Checkout() {
  const { L, tx, money, rows, subtotal, discount, setOrders, setCart, settings } = useShop();
  const [f, setF] = useState({ name: '', phone: '', method: 'delivery', address: '', store: settings.stores[0] || '', note: '' });
  const bind = k => ({ className: 'field', value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const submit = e => {
    e.preventDefault();
    const order = { id: 'AY-' + Date.now().toString().slice(-7), date: new Date().toLocaleDateString('sv'), status: 'new', name: f.name, phone: f.phone, note: f.note,
      address: f.method === 'delivery' ? f.address : L('Самовывоз: ', 'Olib ketish: ', 'Pickup: ') + f.store,
      lines: rows.map(r => ({ id: r.id, qty: r.qty })),
      items: rows.map(r => `${tx(r.p.name)} (${r.id}), ${r.size} × ${r.qty}`).join('; '), total: subtotal - discount };
    setOrders(x => [order, ...x]); setCart([]); go('/order/' + order.id);
  };
  if (!rows.length) return <Page title={L('Оформление', 'Rasmiylashtirish', 'Checkout')}><Empty text={L('Корзина пуста', 'Savat bo‘sh', 'Your cart is empty')}/></Page>;
  return <Page title={L('Оформление заказа', 'Buyurtmani rasmiylashtirish', 'Checkout')}>
    <form onSubmit={submit} className="panel mx-auto max-w-xl space-y-3">
      <input required placeholder={L('Имя', 'Ism', 'Name')} {...bind('name')}/>
      <input required type="tel" pattern="\+?[0-9 \(\)\-]{9,20}" placeholder="+998 __ ___ __ __" {...bind('phone')}/>
      <div className="flex gap-2">{[['delivery', L('Доставка', 'Yetkazish', 'Delivery')], ['pickup', L('Самовывоз', 'Olib ketish', 'Pickup')]].map(([k, n]) => <button type="button" key={k} onClick={() => setF({ ...f, method: k })} className={`chip flex-1 ${f.method === k ? 'chip-on' : ''}`}>{n}</button>)}</div>
      {f.method === 'delivery' ? <textarea required rows={3} placeholder={L('Город и адрес', 'Shahar va manzil', 'City and address')} {...bind('address')}/> : <select {...bind('store')}>{settings.stores.map(s => <option key={s}>{s}</option>)}</select>}
      <textarea rows={2} placeholder={L('Комментарий (цвет и пожелания)', 'Izoh (rang va istaklar)', 'Note (colour, requests)')} {...bind('note')}/>
      <p className="flex justify-between text-lg font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(subtotal - discount)}</span></p>
      <button className="btn btn-dark w-full">{L('Подтвердить', 'Tasdiqlash', 'Confirm')}</button>
    </form>
  </Page>;
}
