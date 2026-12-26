import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Contacts() {
  const { L, settings } = useShop();
  return <Page title={L('Контакты', 'Aloqa', 'Contacts')}>
    <div className="panel max-w-xl space-y-4">
      <a href={settings.telegram} target="_blank" rel="noreferrer" className="btn btn-dark w-full"><Send size={16}/>Telegram</a>
      {settings.phone && <a href={'tel:' + settings.phone.replace(/[^+\d]/g, '')} className="btn btn-line w-full">{settings.phone}</a>}
      <p className="flex items-center gap-2"><Clock size={17}/>{settings.hours}</p>
      <a href="#/stores" className="flex items-center gap-2"><MapPin size={17}/>{L('Адреса филиалов', 'Filial manzillari', 'Store addresses')}</a>
    </div>
  </Page>;
}
