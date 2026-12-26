import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Stores() {
  const { L, settings } = useShop();
  return <Page title={L('Наши филиалы', 'Filiallarimiz', 'Our stores')}>
    <p className="mb-5 flex items-center gap-2 font-semibold"><Clock size={17}/>{settings.hours}</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{settings.stores.map(s => <div key={s} className="panel"><p className="flex items-center gap-2 font-bold"><MapPin size={18} className="text-wine"/>{s}</p><a target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Aynimo ' + s)} className="mt-3 inline-block text-sm font-bold text-wine">{L('Найти на карте', 'Xaritadan topish', 'Find on map')} →</a></div>)}</div>
  </Page>;
}
