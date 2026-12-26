import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Faq() {
  const { L } = useShop();
  const qa = [
    [L('Как заказать?', 'Qanday buyurtma beraman?', 'How do I order?'), L('Добавьте вещи в корзину, оформите заказ и отправьте готовый текст в Telegram.', 'Mahsulotni savatga qo‘shing, rasmiylashtiring va matnni Telegramga yuboring.', 'Add items to the cart, check out and send the order text in Telegram.')],
    [L('Как выбрать цвет?', 'Rangni qanday tanlayman?', 'How do I pick a colour?'), L('Напишите цвет в комментарии к заказу.', 'Rangni buyurtma izohida yozing.', 'Write the colour in the order note.')],
    [L('Можно примерить?', 'Kiyib ko‘rsa bo‘ladimi?', 'Can I try it on?'), L('Да, приходите в филиал. Перед визитом уточните наличие.', 'Ha, filialga keling. Avval mavjudligini aniqlang.', 'Yes, visit a store. Check availability first.')],
    [L('Как применить промокод?', 'Promokodni qanday ishlataman?', 'How do I use a promo code?'), L('Введите его в корзине перед оформлением.', 'Uni savatda kiriting.', 'Enter it in the cart before checkout.')],
  ];
  return <Page title={L('Частые вопросы', 'Ko‘p so‘raladigan savollar', 'FAQ')}>
    <div className="max-w-2xl space-y-2">{qa.map(([q, a]) => <details key={q} className="panel"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-slate-600">{a}</p></details>)}</div>
  </Page>;
}
