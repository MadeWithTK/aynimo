import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function About() {
  const { L, settings } = useShop();
  return <Page title={L('О нас', 'Biz haqimizda', 'About us')}>
    <div className="grid gap-6 md:grid-cols-2">
      <img src={src('look1-1')} alt="Aynimo" className="max-h-[70vh] w-full rounded-2xl object-cover"/>
      <div className="space-y-4 self-center text-lg">
        <p>{L('Aynimo Tashkent — магазин мужской одежды и обуви. В этом сезоне собрали тёплые пальто, куртки, трикотаж и подарки к Новому году.', 'Aynimo Tashkent — erkaklar kiyimi va poyabzali do‘koni. Bu mavsumda issiq palto, kurtka, trikotaj va Yangi yil sovg‘alarini jamladik.', 'Aynimo Tashkent is a menswear and footwear shop. This season: warm coats, jackets, knitwear and New Year gifts.')}</p>
        <p>{L('Филиалов', 'Filiallar soni', 'Stores')}: <b>{settings.stores.length}</b></p>
        <a href="#/stores" className="btn btn-dark">{L('Адреса', 'Manzillar', 'Locations')}</a>
      </div>
    </div>
  </Page>;
}
