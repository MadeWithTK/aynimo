import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function SizeGuide() {
  const { L } = useShop();
  const table = [['S', '46', '92–96', '78–82'], ['M', '48', '96–100', '82–86'], ['L', '50', '100–104', '86–90'], ['XL', '52', '104–108', '90–94'], ['XXL', '54', '108–112', '94–98']];
  return <Page title={L('Размеры', 'O‘lchamlar', 'Size guide')}>
    <div className="panel max-w-2xl overflow-x-auto">
      <table className="w-full text-center text-sm"><thead><tr className="border-b">{['INT', 'RU', L('Грудь, см', 'Ko‘krak, sm', 'Chest, cm'), L('Талия, см', 'Bel, sm', 'Waist, cm')].map(h => <th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>{table.map(r => <tr key={r[0]} className="border-b border-black/5">{r.map((c, i) => <td key={i} className="p-2">{c}</td>)}</tr>)}</tbody></table>
      <p className="mt-4 text-sm text-slate-500">{L('Таблица ориентировочная: посадка у моделей разная. Уточняйте размер у продавца.', 'Jadval taxminiy: modellarning bichimi har xil. O‘lchamni sotuvchidan aniqlang.', 'This chart is approximate and fit varies by model. Please confirm with a sales assistant.')}</p>
    </div>
  </Page>;
}
