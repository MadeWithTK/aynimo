import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';

export default function Product({ id }) {
  const { L, tx, money, visible, add, settings } = useShop();
  const p = visible.find(x => x.id === id);
  const [img, setImg] = useState(0), [size, setSize] = useState('');
  const [warn, setWarn] = useState(false);
  if (!p) return <Page title="404"><Empty text={L('Товар не найден', 'Mahsulot topilmadi', 'Product not found')}/></Page>;
  const step = d => setImg((img + d + p.images.length) % p.images.length);
  const chosen = p.sizes.length === 1 ? p.sizes[0] : size;
  const buy = () => chosen ? add(p, chosen) : setWarn(true);
  const related = visible.filter(x => x.id !== p.id && x.cat === p.cat).slice(0, 4);
  return <Page crumb={tx(p.name)}>
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      <div>
        <div className="relative overflow-hidden rounded-2xl bg-white">
          <img src={src(p.images[img])} alt={tx(p.name)} className="aspect-[3/4] max-h-[75vh] w-full object-contain"/>
          {p.images.length > 1 && [[-1, ChevronLeft, 'left-2'], [1, ChevronRight, 'right-2']].map(([d, Icon, pos]) => <button key={d} aria-label={d < 0 ? 'previous' : 'next'} onClick={() => step(d)} className={`absolute top-1/2 ${pos} -translate-y-1/2 rounded-full bg-white/90 p-2 shadow`}><Icon size={20}/></button>)}
        </div>
        <div className="no-bar mt-2 flex gap-2 overflow-x-auto">{p.images.map((s, i) => <button key={i} onClick={() => setImg(i)} className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${i === img ? 'border-gold' : 'border-transparent'}`}><img src={src(s)} alt="" className="h-full w-full object-cover"/></button>)}</div>
      </div>
      <div className="space-y-5">
        {p.badge && <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-bold">{tx(BADGES[p.badge])}</span>}
        <h1 className="text-4xl font-bold">{tx(p.name)}</h1>
        <p className="text-xs text-slate-500">{L('Артикул', 'Artikul', 'Article')}: {p.id}</p>
        <p className="text-3xl font-extrabold">{money(p.price)} {p.oldPrice > p.price && <s className="text-base font-normal text-slate-400">{money(p.oldPrice)}</s>}</p>
        <p className="text-slate-600">{tx(p.desc)}</p>
        <div><div className="mb-2 flex justify-between text-sm"><b>{L('Размер', 'O‘lcham', 'Size')}</b><a href="#/sizes" className="flex items-center gap-1 text-wine"><Ruler size={14}/>{L('Как выбрать', 'Qanday tanlash', 'Size guide')}</a></div>
          <Sizes list={p.sizes} value={chosen} onChange={s => { setSize(s); setWarn(false); }}/>
          {warn && <p className="mt-2 text-sm font-semibold text-wine">{L('Выберите размер', 'O‘lchamni tanlang', 'Please choose a size')}</p>}</div>
        <div className="flex gap-2">
          <button disabled={!p.stock} onClick={buy} className="btn btn-dark flex-1 disabled:opacity-40">{p.stock ? L('Добавить в корзину', 'Savatga qo‘shish', 'Add to cart') : L('Нет в наличии', 'Mavjud emas', 'Sold out')}</button>
          <FavButton id={p.id} className="!p-3"/>
        </div>
        <a href={settings.telegram} target="_blank" rel="noreferrer" className="btn btn-line w-full"><Send size={16}/>{L('Спросить в Telegram', 'Telegramda so‘rash', 'Ask in Telegram')}</a>
        <ul className="space-y-2 border-t border-black/10 pt-4 text-sm text-slate-600">
          <li className="flex gap-2"><Store size={17}/><a href="#/stores">{L('Примерить в филиале', 'Filialda kiyib ko‘rish', 'Try it on in a store')}</a></li>
          <li className="flex gap-2"><Truck size={17}/><a href="#/delivery">{L('Доставка и оплата', 'Yetkazish va to‘lov', 'Delivery & payment')}</a></li>
        </ul>
      </div>
    </div>
    {!!related.length && <div className="mt-14"><Head title={L('Похожие товары', 'O‘xshash mahsulotlar', 'You may also like')}/><Grid list={related}/></div>}
  </Page>;
}
