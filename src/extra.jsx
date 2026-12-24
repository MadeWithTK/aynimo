import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react';
import { PHOTOS, src } from './data';
import { useShop } from './store';
import { Fade, Grid, Page, Sizes } from './ui';
import { burst } from './surprises';

export function Marquee() {
  const { L, settings } = useShop();
  const words = [L('Новогодняя коллекция', 'Yangi yil kolleksiyasi', 'New Year collection'), `−${settings.percent}% ${settings.code}`, L('Тёплые пальто', 'Issiq paltolar', 'Warm coats'), L('Подарки', 'Sovg‘alar', 'Gifts')];
  return <div className="-rotate-1 overflow-hidden bg-gold py-4 font-serif text-2xl font-bold text-navy md:text-4xl">
    <div className="marquee flex w-max">{[0, 1].map(k => <div key={k} aria-hidden={k === 1} className="flex shrink-0">{[...words, ...words].map((w, i) => <span key={i} className="px-6">{w} ❄</span>)}</div>)}</div>
  </div>;
}

export function Countdown() {
  const { L } = useShop();
  const end = Date.parse('2027-01-01T00:00:00+05:00');
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((end - now) / 1000));
  if (!s) return <p className="py-10 text-center font-serif text-4xl font-bold">🎄 {L('С Новым годом!', 'Yangi yil muborak!', 'Happy New Year!')}</p>;
  const parts = [[Math.floor(s / 86400), L('дней', 'kun', 'days')], [Math.floor(s / 3600) % 24, L('часов', 'soat', 'hours')], [Math.floor(s / 60) % 60, L('минут', 'daqiqa', 'min')], [s % 60, L('секунд', 'soniya', 'sec')]];
  return <section className="wrap py-14 text-center"><h2 className="mb-6 text-4xl font-bold md:text-6xl">{L('До Нового года', 'Yangi yilgacha', 'Until New Year')}</h2>
    <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2 md:gap-5">{parts.map(([v, n]) => <div key={n} className="rounded-2xl bg-navy py-4 text-white md:py-8">
      <motion.p key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-3xl font-extrabold tabular-nums md:text-6xl">{String(v).padStart(2, '0')}</motion.p><p className="text-xs text-gold md:text-sm">{n}</p></div>)}</div></section>;
}

export function Parallax({ photo, title, text, to, button }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return <section ref={ref} className="relative grid min-h-[70vh] place-items-center overflow-hidden text-center text-white">
    <motion.img loading="lazy" src={src(photo)} alt="" style={{ y, scale: 1.3 }} className="absolute inset-0 h-full w-full object-cover"/>
    <div className="absolute inset-0 bg-navy/65"/>
    <Fade className="relative px-4"><h2 className="text-5xl font-bold md:text-8xl">{title}</h2><p className="mx-auto mt-3 max-w-lg text-lg">{text}</p><a href={to} className="btn btn-light mt-6">{button}</a></Fade>
  </section>;
}

export function Advent() {
  const { L, tx, money, visible, settings, setPromo } = useShop();
  const [open, setOpen] = useState([]);
  const prizes = visible.filter(p => p.stock).slice(0, 11);
  const cells = [...prizes.slice(0, 5), 'promo', ...prizes.slice(5)];
  const reveal = i => { if (open.includes(i)) return; setOpen([...open, i]); if (cells[i] === 'promo') { setPromo(true); burst(); } };
  return <Page title={L('Новогодний календарь', 'Yangi yil taqvimi', 'Holiday calendar')}>
    <p className="mb-6 text-slate-600">{L('Открывайте окошки: за ними вещи из коллекции, а в одном спрятан промокод.', 'Darchalarni oching: ichida kiyimlar, bittasida esa promokod.', 'Open the doors: pieces from the collection, and one hides the promo code.')}</p>
    <div className="grid grid-cols-3 gap-3 md:grid-cols-4">{cells.map((c, i) => { const on = open.includes(i);
      return <motion.div key={i + (on ? 'o' : '')} initial={on ? { rotateY: 90 } : false} animate={{ rotateY: 0 }} className="aspect-[3/4] overflow-hidden rounded-2xl shadow">
        {!on ? <button onClick={() => reveal(i)} className={`grid h-full w-full place-content-center text-white ${i % 2 ? 'bg-wine' : 'bg-navy'}`}><span className="font-serif text-5xl font-bold text-gold">{i + 1}</span><span className="text-2xl">🎁</span></button>
          : c === 'promo' ? <a href="#/catalog" className="grid h-full place-content-center gap-2 bg-gold p-2 text-center"><b className="text-3xl">−{settings.percent}%</b><span className="break-all text-xs font-extrabold md:text-base">{settings.code}</span></a>
          : <a href={'#/product/' + c.id} className="relative block h-full"><img src={src(c.images[0])} alt={tx(c.name)} className="h-full w-full object-cover"/><span className="absolute inset-x-0 bottom-0 bg-white/90 p-2 text-xs"><b>{money(c.price)}</b><br/>{tx(c.name)}</span></a>}
      </motion.div>; })}</div>
    <button onClick={() => setOpen([])} className="btn btn-line mt-6"><RotateCcw size={15}/>{L('Закрыть все', 'Hammasini yopish', 'Close all')}</button>
  </Page>;
}

export function Finder() {
  const { L, visible } = useShop();
  const [a, setA] = useState([]);
  const steps = [
    [L('Что ищете?', 'Nima qidiryapsiz?', 'What are you after?'), [[L('Согреться', 'Isinish', 'Warmth'), ['outer']], [L('Для офиса', 'Ofisga', 'Office'), ['suits', 'pants']], [L('На каждый день', 'Har kunga', 'Everyday'), ['knit', 'pants', 'shoes']], [L('Обувь и мелочи', 'Poyabzal va aksessuar', 'Shoes & extras'), ['shoes', 'acc']]]],
    [L('Какой бюджет?', 'Byudjet qancha?', 'Your budget?'), [['≤ 300 000', 300000], ['≤ 700 000', 700000], ['≤ 1 000 000', 1000000], [L('Без ограничений', 'Cheklovsiz', 'No limit'), Infinity]]],
  ];
  const done = a.length === steps.length;
  const result = done ? visible.filter(p => p.stock && a[0].includes(p.cat) && p.price <= a[1]) : [];
  return <Page title={L('Подберём подарок', 'Sovg‘a tanlaymiz', 'Gift finder')}>
    {!done ? <AnimatePresence mode="wait"><motion.div key={a.length} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }} className="panel mx-auto max-w-2xl text-center">
      <p className="text-sm text-slate-400">{a.length + 1} / {steps.length}</p><h2 className="mb-6 text-3xl font-bold">{steps[a.length][0]}</h2>
      <div className="grid gap-3 sm:grid-cols-2">{steps[a.length][1].map(([n, v]) => <button key={n} onClick={() => { setA([...a, v]); if (a.length === 1) burst(); }} className="rounded-2xl border border-black/10 p-6 text-lg font-bold transition hover:-translate-y-1 hover:bg-navy hover:text-white">{n}</button>)}</div>
    </motion.div></AnimatePresence> : <>
      <button onClick={() => setA([])} className="btn btn-line mb-6"><RotateCcw size={15}/>{L('Заново', 'Qaytadan', 'Start over')}</button>
      {result.length ? <Grid list={result}/> : <p className="panel">{L('В этот бюджет ничего не попало. Попробуйте другой.', 'Bu byudjetda hech narsa yo‘q.', 'Nothing in this budget. Try another.')}</p>}</>}
  </Page>;
}

export function Builder() {
  const { L, tx, money, visible, add, setToast } = useShop();
  const slots = [['outer', L('Верх', 'Ustki kiyim', 'Outerwear')], ['knit', L('Трикотаж', 'Trikotaj', 'Knitwear')], ['pants', L('Брюки', 'Shim', 'Trousers')], ['shoes', L('Обувь', 'Poyabzal', 'Shoes')], ['acc', L('Аксессуар', 'Aksessuar', 'Accessory')]];
  const [pick, setPick] = useState({}), [sizes, setSizes] = useState({});
  const chosen = slots.map(([k]) => visible.find(p => p.id === pick[k])).filter(Boolean);
  const sizeOf = p => p.sizes.length === 1 ? p.sizes[0] : sizes[p.id];
  const addAll = () => {
    if (chosen.some(p => !sizeOf(p))) return setToast(L('Выберите все размеры', 'Barcha o‘lchamlarni tanlang', 'Choose every size'));
    chosen.forEach(p => add(p, sizeOf(p))); burst();
  };
  return <Page title={L('Соберите свой образ', 'Obrazingizni yig‘ing', 'Build your look')}>
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
      <div className="min-w-0 space-y-6">{slots.map(([k, n]) => <div key={k}><h2 className="mb-2 text-2xl font-bold">{n}</h2>
        <div className="no-bar flex gap-3 overflow-x-auto p-1">{visible.filter(p => p.cat === k && p.stock).map(p => <button key={p.id} onClick={() => setPick({ ...pick, [k]: pick[k] === p.id ? '' : p.id })} aria-pressed={pick[k] === p.id} className={`w-32 shrink-0 rounded-2xl text-left text-xs md:w-40 ${pick[k] === p.id ? 'ring-4 ring-gold' : ''}`}>
          <img loading="lazy" src={src(p.images[0])} alt="" className="aspect-[3/4] w-full rounded-2xl object-cover"/><span className="block p-1">{tx(p.name)}<br/><b>{money(p.price)}</b></span></button>)}</div></div>)}</div>
      <aside className="panel h-fit space-y-4 lg:sticky lg:top-24"><h2 className="text-3xl font-bold">{L('Ваш образ', 'Obrazingiz', 'Your look')}</h2>
        {!chosen.length && <p className="text-sm text-slate-500">{L('Нажимайте на вещи, и они появятся здесь.', 'Kiyimni bosing — shu yerda chiqadi.', 'Tap items to see them here.')}</p>}
        <AnimatePresence>{chosen.map(p => <motion.div key={p.id} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-3"><img src={src(p.images[0])} alt="" className="h-20 w-16 rounded-lg object-cover"/><div className="space-y-1 text-sm"><b>{tx(p.name)}</b>{p.sizes.length > 1 && <Sizes list={p.sizes} value={sizes[p.id]} onChange={s => setSizes({ ...sizes, [p.id]: s })}/>}</div></motion.div>)}</AnimatePresence>
        <p className="flex justify-between text-xl font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(chosen.reduce((s, p) => s + p.price, 0))}</span></p>
        <button disabled={!chosen.length} onClick={addAll} className="btn btn-dark w-full disabled:opacity-40">{L('Всё в корзину', 'Hammasi savatga', 'Add all')}</button>
      </aside>
    </div>
  </Page>;
}

export function Lookbook() {
  const { L } = useShop();
  const keys = Object.keys(PHOTOS);
  const [i, setI] = useState(null);
  const step = d => setI(v => (v + d + keys.length) % keys.length);
  useEffect(() => {
    if (i === null) return;
    const on = e => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on);
  }, [i === null]);
  return <Page title={L('Лукбук', 'Lukbuk', 'Lookbook')}>
    <div className="columns-2 gap-3 md:columns-3 lg:columns-4">{keys.map((k, n) => <motion.button key={k} onClick={() => setI(n)} className="mb-3 block w-full overflow-hidden rounded-2xl" initial={{ opacity: 0, scale: .7, rotate: n % 2 ? 5 : -5 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.03 }}><img loading="lazy" src={PHOTOS[k]} alt="Aynimo Tashkent" className="w-full"/></motion.button>)}</div>
    {i !== null && <div role="dialog" aria-modal="true" onClick={() => setI(null)} className="fixed inset-0 z-[75] grid place-items-center bg-black/90 p-4">
      <motion.img key={i} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} src={PHOTOS[keys[i]]} alt="" onClick={e => e.stopPropagation()} className="max-h-[85vh] max-w-full rounded-xl"/>
      {[[-1, ChevronLeft, 'left-2 top-1/2'], [1, ChevronRight, 'right-2 top-1/2']].map(([d, Icon, pos]) => <button key={d} aria-label={d < 0 ? 'previous' : 'next'} onClick={e => { e.stopPropagation(); step(d); }} className={`absolute ${pos} rounded-full bg-white p-3`}><Icon/></button>)}
      <button aria-label="close" className="absolute right-3 top-3 rounded-full bg-white p-2"><X/></button>
    </div>}
  </Page>;
}

export function Care() {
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
