import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { src, BADGES } from '../data';
import { useShop } from '../store';

const FROM = [{ x: -90 }, { y: 90, rotate: 3 }, { scale: .7 }, { x: 90 }];
export function Fade({ children, className = '', delay = 0, kind = 1 }) {
  return <motion.div className={className} initial={{ opacity: 0, ...FROM[kind % 4] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }} viewport={{ once: true, amount: .05 }} transition={{ type: 'spring', damping: 18, stiffness: 90, delay }}>{children}</motion.div>;
}
export function Head({ title, sub, to, link }) {
  return <div className="mb-6 flex items-end justify-between gap-4">
    <div><h2 className="text-3xl font-bold md:text-4xl">{title}</h2>{sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}</div>
    {to && <a href={to} className="shrink-0 text-sm font-bold text-wine">{link} →</a>}
  </div>;
}
export function Page({ title, crumb, children }) {
  const { L } = useShop();
  return <div className="wrap py-6 md:py-10">
    <p className="mb-2 text-xs text-slate-500"><a href="#/">{L('Главная', 'Bosh sahifa', 'Home')}</a> / {crumb || title}</p>
    {title && <h1 className="mb-6 text-4xl font-bold md:text-5xl">{title}</h1>}
    {children}
  </div>;
}
export function Empty({ text }) {
  const { L } = useShop();
  return <div className="panel py-14 text-center"><p className="mb-5 text-slate-500">{text}</p><a href="#/catalog" className="btn btn-dark">{L('Перейти в каталог', 'Katalogga o‘tish', 'Browse catalog')}</a></div>;
}
export function Sizes({ list, value, onChange }) {
  return <div className="flex flex-wrap gap-2">{list.map(s => <button key={s} onClick={() => onChange(s)} className={`chip min-w-12 ${value === s ? 'chip-on' : ''}`}>{s}</button>)}</div>;
}
export function FavButton({ id, className = '' }) {
  const { favs, toggleFav, L } = useShop();
  const on = favs.includes(id);
  return <button onClick={() => toggleFav(id)} aria-pressed={on} aria-label={L('В избранное', 'Sevimlilarga', 'Favorite')} className={`rounded-full bg-white/90 p-2 text-ink shadow ${className}`}><Heart size={17} className={on ? 'fill-wine text-wine' : ''}/></button>;
}
export function Card({ p }) {
  const { tx, money, add, L } = useShop();
  const [hover, setHover] = useState(false);
  const href = '#/product/' + p.id;
  return <article className="group flex h-full flex-col" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white">
      <a href={href}><img loading="lazy" src={src(p.images[hover && p.images[1] ? 1 : 0])} alt={tx(p.name)} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></a>
      {(p.badge || !p.stock) && <span className="absolute left-2 top-2 rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-white">{p.stock ? tx(BADGES[p.badge]) : L('Нет в наличии', 'Mavjud emas', 'Sold out')}</span>}
      <FavButton id={p.id} className="absolute right-2 top-2"/>
      {p.stock && (p.sizes.length === 1
        ? <button onClick={() => add(p, p.sizes[0])} aria-label={L('В корзину', 'Savatga', 'Add to cart')} className="absolute bottom-2 right-2 rounded-full bg-navy p-2.5 text-white"><ShoppingBag size={16}/></button>
        : <a href={href} aria-label={L('Выбрать размер', 'O‘lcham tanlash', 'Choose size')} className="absolute bottom-2 right-2 rounded-full bg-navy p-2.5 text-white"><ShoppingBag size={16}/></a>)}
    </div>
    <a href={href} className="pt-3">
      <h3 className="!font-sans text-sm font-semibold leading-snug">{tx(p.name)}</h3>
      <p className="mt-1 font-extrabold">{money(p.price)} {p.oldPrice > p.price && <s className="text-xs font-normal text-slate-400">{money(p.oldPrice)}</s>}</p>
    </a>
  </article>;
}
export function Grid({ list }) {
  return <div className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">{list.map((p, i) => <Fade key={p.id} kind={i} delay={(i % 4) * .08}><Card p={p}/></Fade>)}</div>;
}
