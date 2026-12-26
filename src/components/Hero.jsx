import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { src } from '../data';
import { useShop } from '../store';
import { SnowCanvas } from './Winter';

const pine = (x, y, s) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0-90L26-48H12L36-14H18L46 24H-46L-18-14H-36L-12-48H-26Z" fill="#0d2038"/><path d="M0-90L14-68Q0-74-14-68ZM-18-14Q0-26 18-14L22-10Q0-18-22-10Z" fill="#e8f2ff"/><rect x="-5" y="24" width="10" height="14" fill="#0a1626"/></g>;

function Shot({ photo, className, x, y, depth, rotate }) {
  const tx = useTransform(x, v => v * depth), ty = useTransform(y, v => v * depth);
  return <motion.div style={{ x: tx, y: ty }} className={`absolute ${className}`}>
    <motion.div initial={{ opacity: 0, y: 80, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate }} transition={{ type: 'spring', delay: depth / 60, damping: 16 }} className="rounded-2xl bg-[#fbfaf7] p-2 pb-6 shadow-[0_30px_60px_-12px_rgba(0,0,0,.65)]">
      <img src={src(photo)} alt="" className="aspect-[3/4] w-full rounded-lg object-cover"/>
    </motion.div>
  </motion.div>;
}

export default function Hero() {
  const { L, tx, settings } = useShop();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 18 }), y = useSpring(my, { stiffness: 60, damping: 18 });
  return <section onPointerMove={e => { if (e.pointerType !== 'mouse') return; mx.set((e.clientX / window.innerWidth - .5) * 2); my.set((e.clientY / window.innerHeight - .5) * 2); }}
    className="relative overflow-hidden bg-[linear-gradient(180deg,#050b18_0%,#0d2142_55%,#2d5183_100%)] text-white">
    <div aria-hidden className="absolute right-[8%] top-10 hidden md:block h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#dbe7f7_60%,#aac2e0)] shadow-[0_0_90px_30px_rgba(190,215,255,.35)]"/>
    <svg aria-hidden viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-44 w-full md:h-64">
      <path d="M0 130Q180 40 380 120T760 100T1200 90V220H0Z" fill="#6f93c4" opacity=".55"/>
      <path d="M0 170Q220 100 470 160T900 140T1200 150V220H0Z" fill="#b9cfea"/>
      {[[60, 150, .9], [130, 165, .6], [1090, 135, 1], [1160, 155, .65], [1010, 160, .5]].map(a => pine(...a))}
      <path d="M0 200Q300 160 600 195T1200 185V220H0Z" fill="var(--color-snow)"/>
    </svg>
    <SnowCanvas className="pointer-events-none absolute inset-0 z-10 h-full w-full"/>
    <div className="wrap relative grid items-center gap-6 pb-28 pt-10 md:min-h-[84vh] md:grid-cols-2 md:pb-36">
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8 }} className="relative z-20">
        <p className="mb-4 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.25em] text-gold backdrop-blur">{tx(settings.banner)}</p>
        <h1 className="text-6xl font-bold leading-[.98] drop-shadow-lg md:text-8xl">{L('Зима, в которой тепло', 'Issiq qish', 'A warmer winter')}</h1>
        <p className="mt-5 max-w-md text-lg text-slate-200">{L('Мужская зимняя одежда и обувь: пальто, куртки, трикотаж и подарки к Новому году.', 'Erkaklar qishki kiyimi va poyabzali: palto, kurtka, trikotaj va Yangi yil sovg‘alari.', 'Men’s winter clothing and shoes: coats, jackets, knitwear and New Year gifts.')}</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#/catalog" className="btn btn-light !px-8 !py-4">{L('Смотреть каталог', 'Katalogni ko‘rish', 'Shop catalog')}</a><a href="#/looks" className="btn btn-line !px-8 !py-4 backdrop-blur">{L('Готовые образы', 'Tayyor obrazlar', 'Shop the looks')}</a></div>
      </motion.div>
      <a href="#/looks" aria-label={L('Образы', 'Obrazlar', 'Looks')} className="relative mx-auto block h-[24rem] w-full max-w-lg md:h-[36rem]">
        <Shot photo="coat-5" x={x} y={y} depth={10} rotate={-9} className="left-0 top-10 w-[42%]"/>
        <Shot photo="puffer-1" x={x} y={y} depth={18} rotate={9} className="right-0 top-16 w-[42%]"/>
        <Shot photo="coat-2" x={x} y={y} depth={30} rotate={-1} className="left-[22%] top-0 w-[56%]"/>
      </a>
    </div>
  </section>;
}
