import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Delivery() {
  const { L, settings } = useShop();
  return <Page title={L('Доставка и оплата', 'Yetkazish va to‘lov', 'Delivery & payment')}>
    <div className="panel max-w-2xl space-y-4">
      {settings.delivery ? <p className="whitespace-pre-wrap">{settings.delivery}</p> : <p>{L('Стоимость и сроки доставки, а также способы оплаты подтвердит менеджер в Telegram после получения заказа.', 'Yetkazish narxi, muddati va to‘lov usullarini menejer buyurtmadan so‘ng Telegramda tasdiqlaydi.', 'A manager confirms delivery cost, timing and payment options in Telegram after receiving your order.')}</p>}
      <p>{L('Вещи также можно забрать самовывозом из филиала.', 'Mahsulotni filialdan olib ketish ham mumkin.', 'You can also pick up your order from a store.')}</p>
      <a href={settings.telegram} target="_blank" rel="noreferrer" className="btn btn-dark"><Send size={16}/>Telegram</a>
    </div>
  </Page>;
}
