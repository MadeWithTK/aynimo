import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import { burst } from '../components/Surprises';

export default function Care() {
  const { L } = useShop();
  const tips = [
    ['🧥', L('Пальто', 'Palto', 'Coats'), L('Храните на широких плечиках, чистите мягкой щёткой, стирку дома не устраивайте.', 'Keng ilgichda saqlang, yumshoq cho‘tka bilan tozalang, uyda yuvmang.', 'Use a wide hanger and a soft brush. Do not wash at home.')],
    ['❄️', L('Стёганые куртки', 'Qavilgan kurtkalar', 'Puffer jackets'), L('Перед стиркой снимите съёмный мех и проверьте ярлык. Сушите полностью.', 'Yuvishdan oldin yorliqni tekshiring, to‘liq quriting.', 'Check the label, remove detachable fur and dry thoroughly.')],
    ['🧶', L('Трикотаж', 'Trikotaj', 'Knitwear'), L('Стирайте деликатно, сушите горизонтально, храните сложенным.', 'Nozik rejimda yuving, yotqizib quriting, taxlab saqlang.', 'Wash gently, dry flat and store folded.')],
    ['👞', L('Кожа и замша', 'Charm va zamsh', 'Leather & suede'), L('Сушите вдали от батарей. Для кожи нужен крем, для замши — щётка и пропитка.', 'Batareyadan uzoqda quriting. Charmga krem, zamshga cho‘tka.', 'Dry away from heaters. Cream for leather, brush and protector for suede.')],
  ];
  return <Page title={L('Уход за вещами', 'Kiyim parvarishi', 'Care guide')}>
    <div className="grid gap-4 md:grid-cols-2">{tips.map(([e, n, t], i) => <motion.div key={n} initial={{ opacity: 0, x: i % 2 ? 80 : -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="panel"><p className="text-5xl">{e}</p><h2 className="my-2 text-3xl font-bold">{n}</h2><p className="text-slate-600">{t}</p></motion.div>)}</div>
    <p className="mt-5 text-sm text-slate-500">{L('Это общие советы. Главное — ярлык на самой вещи.', 'Bu umumiy maslahatlar. Asosiysi — kiyimdagi yorliq.', 'General advice only. Always follow the garment label.')}</p>
  </Page>;
}
