import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Order({ id }) {
  const { L, money, orders, settings, setToast } = useShop();
  const o = orders.find(x => x.id === id);
  if (!o) return <Page title="404"><Empty text={L('Заказ не найден', 'Buyurtma topilmadi', 'Order not found')}/></Page>;
  const text = [o.id, o.items, money(o.total), o.name, o.phone, o.address, o.note].filter(Boolean).join('\n');
  const send = async () => {
    window.open(settings.telegram, '_blank', 'noopener');
    try { await navigator.clipboard.writeText(text); setToast(L('Скопировано', 'Nusxalandi', 'Copied')); } catch { window.prompt('Ctrl+C', text); }
  };
  return <Page title={L('Остался один шаг', 'Bir qadam qoldi', 'One more step')}>
    <div className="panel mx-auto max-w-xl space-y-4 text-center"><p className="text-5xl">🎄</p><p className="font-bold">{L('Заказ', 'Buyurtma', 'Order')} {o.id}</p>
      <p>{L('Отправьте текст заказа нам в Telegram — без этого мы его не получим.', 'Buyurtma matnini Telegramda yuboring — aks holda u bizga yetib kelmaydi.', 'Send the order text to us in Telegram, otherwise we will not receive it.')}</p>
      <pre className="whitespace-pre-wrap rounded-xl bg-snow p-3 text-left font-sans text-sm">{text}</pre>
      <button onClick={send} className="btn btn-dark w-full"><Send size={16}/>{L('Скопировать и открыть Telegram', 'Nusxalash va Telegramni ochish', 'Copy and open Telegram')}</button>
    </div>
  </Page>;
}
