import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search, RotateCcw, X } from 'lucide-react';
import { src, CATS, LOOKS, BADGES, PHOTOS } from '../data';
import { useShop, go } from '../store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from '../components/ui';
import Hero from '../components/Hero';
import { Countdown, Marquee, Parallax } from '../components/sections';

export default function Home() {
  const { L, tx, visible, settings } = useShop();
  const fresh = visible.filter(p => p.badge === 'new' || p.badge === 'hit').slice(0, 8);
  const gifts = visible.filter(p => p.badge === 'gift').slice(0, 4);
  return <>
    <Hero/>

    <Marquee/>

    <section className="wrap py-10 md:py-14">
      <Head title={L('Категории', 'Toifalar', 'Categories')}/>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{Object.entries(CATS).map(([key, name]) => {
        const first = visible.find(p => p.cat === key);
        return first && <Fade key={key} kind={Object.keys(CATS).indexOf(key)}><a href={'#/catalog/' + key} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl">
          <img loading="lazy" src={src(first.images[0])} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
          <span className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/85 to-transparent p-3 font-serif text-xl font-bold text-white md:p-5 md:text-2xl">{tx(name)}</span>
        </a></Fade>;
      })}</div>
    </section>

    <section className="wrap grid gap-3 pb-14 sm:grid-cols-2 lg:grid-cols-4">{[['advent', '🎄', L('Новогодний календарь', 'Yangi yil taqvimi', 'Holiday calendar')], ['finder', '🎁', L('Подобрать подарок', 'Sovg‘a tanlash', 'Gift finder')], ['builder', '🧥', L('Собрать образ', 'Obraz yig‘ish', 'Build a look')], ['lookbook', '📸', L('Лукбук', 'Lukbuk', 'Lookbook')]].map(([k, e, n], i) => <Fade key={k} kind={i} delay={i * .1}><a href={'#/' + k} className="flex h-full flex-col items-center gap-3 rounded-3xl bg-navy p-8 text-center text-white transition hover:-translate-y-2 hover:bg-wine"><span className="text-6xl">{e}</span><span className="font-serif text-2xl font-bold">{n}</span></a></Fade>)}</section>

    <section className="wrap pb-12"><Head title={L('Новинки и хиты', 'Yangilar va xitlar', 'New & popular')} to="#/catalog" link={L('Все товары', 'Barchasi', 'View all')}/><Grid list={fresh}/></section>

    <Parallax photo="look1-1" to="#/looks" title={L('Образ целиком', 'To‘liq obraz', 'The whole look')} text={L('Пальто, костюм, обувь и шарф в одном стиле.', 'Palto, kostyum, poyabzal va sharf bir uslubda.', 'Coat, suit, shoes and scarf in one style.')} button={L('Смотреть образы', 'Obrazlarni ko‘rish', 'See looks')}/>

    <Countdown/>

    <section className="bg-wine py-10 text-white md:py-14">
      <div className="wrap flex flex-col items-center gap-4 text-center"><Gift size={34} className="text-gold"/>
        <h2 className="text-3xl font-bold md:text-5xl">{L('Скидка к Новому году', 'Yangi yil chegirmasi', 'New Year discount')} −{settings.percent}%</h2>
        <p className="rounded-xl border-2 border-dashed border-gold px-8 py-3 text-2xl font-extrabold tracking-[.2em]">{settings.code}</p>
        <p className="text-sm text-white/80">{L('Введите промокод в корзине', 'Promokodni savatda kiriting', 'Enter the code in your cart')}</p>
        <a href="#/gifts" className="btn btn-light">{L('Выбрать подарок', 'Sovg‘a tanlash', 'Pick a gift')}</a>
      </div>
    </section>

    <section className="wrap py-10 md:py-14"><Head title={L('Образы дня', 'Kun obrazlari', 'Looks of the day')} to="#/looks" link={L('Все образы', 'Barchasi', 'View all')}/>
      <div className="grid gap-4 md:grid-cols-2">{LOOKS.map(k => <Fade key={k.id}><a href="#/looks" className="grid grid-cols-2 gap-1 overflow-hidden rounded-2xl">{k.images.slice(0, 2).map(i => <img loading="lazy" key={i} src={src(i)} alt={tx(k.name)} className="aspect-[3/4] h-full w-full object-cover"/>)}</a></Fade>)}</div>
    </section>

    {!!gifts.length && <section className="wrap pb-14"><Head title={L('Идеи подарков', 'Sovg‘a g‘oyalari', 'Gift ideas')} to="#/gifts" link={L('Все', 'Barchasi', 'All')}/><Grid list={gifts}/></section>}
  </>;
}
