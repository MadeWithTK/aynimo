import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Favorites() {
  const { L, visible, favs } = useShop();
  const list = visible.filter(p => favs.includes(p.id));
  return <Page title={L('Избранное', 'Sevimlilar', 'Favorites')}>{list.length ? <Grid list={list}/> : <Empty text={L('Нажмите на сердечко у товара, и он появится здесь.', 'Mahsulotdagi yurakchani bosing — u shu yerda chiqadi.', 'Tap the heart on a product to save it here.')}/>}</Page>;
}
