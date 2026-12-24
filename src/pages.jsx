import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, Send, Trash2, Gift, Truck, Ruler, Store, Search } from 'lucide-react';
import { src, CATS, LOOKS, BADGES } from './data';
import { useShop, go } from './store';
import { Card, Empty, Fade, FavButton, Grid, Head, Page, Sizes } from './ui';
import { Countdown, Marquee, Parallax } from './extra';

function Snow() {
  const flakes = useMemo(() => Array.from({ length: 30 }, () => ({ x: Math.random() * 100, s: 8 + Math.random() * 12, d: 8 + Math.random() * 12, w: -Math.random() * 20, dx: (Math.random() - .5) * 120 })), []);
  return <div aria-hidden className="snow pointer-events-none absolute inset-0 overflow-hidden">{flakes.map((f, i) => <span key={i} className="absolute top-0 h-full text-white/50" style={{ left: f.x + '%', fontSize: f.s, '--dx': f.dx + 'px', animation: `fall ${f.d}s linear ${f.w}s infinite` }}>❄</span>)}</div>;
}

export function Home() {
  const { L, tx, visible, settings } = useShop();
  const [slide, setSlide] = useState(0);
  const slides = ['coat-2', 'puffer-1', 'look1-1'];
  React.useEffect(() => { const id = setInterval(() => setSlide(s => (s + 1) % slides.length), 4500); return () => clearInterval(id); }, []);
  const fresh = visible.filter(p => p.badge === 'new' || p.badge === 'hit').slice(0, 8);
  const gifts = visible.filter(p => p.badge === 'gift').slice(0, 4);
  return <>
    <section className="relative overflow-hidden bg-navy text-white">
      <Snow/>
      <div className="wrap relative grid items-center gap-8 py-10 md:min-h-[82vh] md:grid-cols-[1.1fr_.9fr] md:py-20">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-gold">{tx(settings.banner)}</p>
          <h1 className="text-6xl font-bold leading-[.98] md:text-8xl">{L('Мужская зимняя одежда Aynimo', 'Aynimo erkaklar qishki kiyimlari', 'Aynimo men’s winter wear')}</h1>
          <p className="mt-4 max-w-md text-slate-300">{L('Пальто, куртки, трикотаж и обувь для холодного сезона и новогодних подарков.', 'Sovuq mavsum va Yangi yil sovg‘alari uchun palto, kurtka, trikotaj va poyabzal.', 'Coats, jackets, knitwear and shoes for the cold season and New Year gifts.')}</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#/catalog" className="btn btn-light">{L('Смотреть каталог', 'Katalogni ko‘rish', 'Shop catalog')}</a><a href="#/looks" className="btn btn-line">{L('Готовые образы', 'Tayyor obrazlar', 'Shop the looks')}</a></div>
        </motion.div>
        <a href="#/catalog" className="relative mx-auto aspect-[3/4] w-full max-w-lg overflow-hidden rounded-t-full border border-gold/40">
          {slides.map((s, i) => <img key={s} src={src(s)} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}/>)}
        </a>
      </div>
    </section>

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

export function Catalog({ preset }) {
  const { L, tx, visible } = useShop();
  const [q, setQ] = useState(''), [sort, setSort] = useState('new'), [max, setMax] = useState(0), [stock, setStock] = useState(false);
  const cat = CATS[preset] ? preset : 'all';
  const list = visible
    .filter(p => (cat === 'all' || p.cat === cat) && (!max || p.price <= max) && (!stock || p.stock) && (Object.values(p.name).join(' ') + ' ' + p.id).toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => sort === 'cheap' ? a.price - b.price : sort === 'rich' ? b.price - a.price : (b.badge === 'new') - (a.badge === 'new'));
  return <Page title={cat === 'all' ? L('Каталог', 'Katalog', 'Catalog') : tx(CATS[cat])}>
    <div className="no-bar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
      <a href="#/catalog" className={`chip ${cat === 'all' ? 'chip-on' : ''}`}>{L('Все', 'Barchasi', 'All')}</a>
      {Object.entries(CATS).map(([k, n]) => <a key={k} href={'#/catalog/' + k} className={`chip ${cat === k ? 'chip-on' : ''}`}>{tx(n)}</a>)}
    </div>
    <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-4">
      <div className="relative col-span-2"><Search size={17} className="absolute left-3 top-3.5 text-slate-400"/><input className="field !pl-10" value={q} onChange={e => setQ(e.target.value)} placeholder={L('Название или артикул', 'Nomi yoki artikuli', 'Name or article')}/></div>
      <select className="field" aria-label="sort" value={sort} onChange={e => setSort(e.target.value)}><option value="new">{L('Сначала новинки', 'Avval yangilar', 'Newest first')}</option><option value="cheap">{L('Сначала дешевле', 'Arzonlari', 'Price: low to high')}</option><option value="rich">{L('Сначала дороже', 'Qimmatlari', 'Price: high to low')}</option></select>
      <select className="field" aria-label="price" value={max} onChange={e => setMax(Number(e.target.value))}><option value="0">{L('Любая цена', 'Istalgan narx', 'Any price')}</option>{[300000, 500000, 700000, 1000000].map(v => <option key={v} value={v}>≤ {v.toLocaleString('ru-RU')}</option>)}</select>
    </div>
    <label className="mb-6 flex items-center gap-2 text-sm"><input type="checkbox" checked={stock} onChange={e => setStock(e.target.checked)}/>{L('Только в наличии', 'Faqat mavjudlari', 'In stock only')} · {list.length}</label>
    {list.length ? <Grid list={list}/> : <Empty text={L('Ничего не найдено', 'Hech narsa topilmadi', 'Nothing found')}/>}
  </Page>;
}

export function Product({ id }) {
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

export function Looks() {
  const { L, tx, money, visible } = useShop();
  return <Page title={L('Образы', 'Obrazlar', 'Looks')}>
    <div className="space-y-12">{LOOKS.map(k => {
      const items = k.items.map(id => visible.find(p => p.id === id)).filter(Boolean);
      return <Fade key={k.id} className="grid gap-5 lg:grid-cols-2">
        <div className="grid grid-cols-3 gap-2"><img src={src(k.images[0])} alt={tx(k.name)} className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover"/>{k.images.slice(1).map(i => <img loading="lazy" key={i} src={src(i)} alt="" className="aspect-square w-full rounded-2xl object-cover"/>)}</div>
        <div className="panel self-start"><h2 className="mb-3 text-3xl font-bold">{tx(k.name)}</h2>
          {items.map(p => <a key={p.id} href={'#/product/' + p.id} className="flex items-center gap-3 border-b border-black/5 py-3"><img src={src(p.images[0])} alt="" className="h-16 w-14 rounded-lg object-cover"/><span className="flex-1 text-sm font-semibold">{tx(p.name)}<small className="block font-normal text-slate-400">{p.id}</small></span><b className="whitespace-nowrap text-sm">{money(p.price)}</b></a>)}
          <p className="mt-4 flex justify-between text-lg font-extrabold"><span>{L('Весь образ', 'Butun obraz', 'Whole look')}</span><span>{money(items.reduce((s, p) => s + p.price, 0))}</span></p>
          <p className="mt-1 text-xs text-slate-500">{L('Откройте вещь, чтобы выбрать размер.', 'O‘lcham tanlash uchun mahsulotni oching.', 'Open an item to choose its size.')}</p>
        </div>
      </Fade>;
    })}</div>
  </Page>;
}

export function Gifts() {
  const { L, visible } = useShop();
  const [max, setMax] = useState(0);
  const list = visible.filter(p => p.badge === 'gift' || (max && p.price <= max)).filter(p => !max || p.price <= max);
  return <Page title={L('Новогодние подарки', 'Yangi yil sovg‘alari', 'New Year gifts')}>
    <div className="mb-6 flex flex-wrap gap-2">{[[0, L('Подборка', 'Tanlov', 'Our picks')], [300000, '≤ 300 000'], [500000, '≤ 500 000'], [700000, '≤ 700 000']].map(([v, n]) => <button key={v} onClick={() => setMax(v)} className={`chip ${max === v ? 'chip-on' : ''}`}>{n}</button>)}</div>
    {list.length ? <Grid list={list}/> : <Empty text={L('Пока нет подарков', 'Hozircha yo‘q', 'No gifts yet')}/>}
  </Page>;
}

export function Favorites() {
  const { L, visible, favs } = useShop();
  const list = visible.filter(p => favs.includes(p.id));
  return <Page title={L('Избранное', 'Sevimlilar', 'Favorites')}>{list.length ? <Grid list={list}/> : <Empty text={L('Нажмите на сердечко у товара, и он появится здесь.', 'Mahsulotdagi yurakchani bosing — u shu yerda chiqadi.', 'Tap the heart on a product to save it here.')}/>}</Page>;
}

export function Cart() {
  const { L, tx, money, rows, subtotal, discount, setQty, promo, setPromo, settings } = useShop();
  const [code, setCode] = useState(''), [bad, setBad] = useState(false);
  const apply = e => { e.preventDefault(); code.trim().toUpperCase() === settings.code.toUpperCase() ? setPromo(true) : setBad(true); };
  return <Page title={L('Корзина', 'Savat', 'Cart')}>
    {!rows.length ? <Empty text={L('Корзина пуста', 'Savat bo‘sh', 'Your cart is empty')}/> : <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-3">{rows.map(r => <div key={r.id + r.size} className="panel flex gap-3 !p-3">
        <a href={'#/product/' + r.id}><img src={src(r.p.images[0])} alt="" className="h-28 w-20 rounded-xl object-cover"/></a>
        <div className="min-w-0 flex-1"><p className="text-sm font-bold">{tx(r.p.name)}</p><p className="text-xs text-slate-500">{L('Размер', 'O‘lcham', 'Size')}: {r.size}</p><p className="mt-1 font-extrabold">{money(r.p.price * r.qty)}</p>
          <div className="mt-2 inline-flex items-center gap-4 rounded-full border border-black/10 px-3 py-1"><button aria-label="-" disabled={r.qty < 2} className="disabled:opacity-30" onClick={() => setQty(r, r.qty - 1)}><Minus size={15}/></button>{r.qty}<button aria-label="+" onClick={() => setQty(r, r.qty + 1)}><Plus size={15}/></button></div></div>
        <button aria-label="delete" onClick={() => setQty(r, 0)} className="self-start p-1 text-slate-400"><Trash2 size={18}/></button>
      </div>)}</div>
      <aside className="panel h-fit space-y-3 lg:sticky lg:top-24">
        {!promo && <form onSubmit={apply} className="flex gap-2"><input className="field" placeholder={L('Промокод', 'Promokod', 'Promo code')} value={code} onChange={e => { setCode(e.target.value); setBad(false); }}/><button className="btn btn-dark">OK</button></form>}
        {bad && <p className="text-sm text-wine">{L('Неверный код', 'Kod noto‘g‘ri', 'Invalid code')}</p>}
        <p className="flex justify-between text-sm"><span>{L('Товары', 'Mahsulotlar', 'Subtotal')}</span><span>{money(subtotal)}</span></p>
        {!!discount && <p className="flex justify-between text-sm text-emerald-700"><span>{L('Скидка', 'Chegirma', 'Discount')} {settings.percent}%</span><span>−{money(discount)}</span></p>}
        <p className="flex justify-between text-xl font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(subtotal - discount)}</span></p>
        <a href="#/checkout" className="btn btn-dark w-full">{L('Оформить заказ', 'Buyurtma berish', 'Checkout')}</a>
      </aside>
    </div>}
  </Page>;
}

export function Checkout() {
  const { L, tx, money, rows, subtotal, discount, setOrders, setCart, settings } = useShop();
  const [f, setF] = useState({ name: '', phone: '', method: 'delivery', address: '', store: settings.stores[0] || '', note: '' });
  const bind = k => ({ className: 'field', value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const submit = e => {
    e.preventDefault();
    const order = { id: 'AY-' + Date.now().toString().slice(-7), date: new Date().toLocaleDateString('sv'), status: 'new', name: f.name, phone: f.phone, note: f.note,
      address: f.method === 'delivery' ? f.address : L('Самовывоз: ', 'Olib ketish: ', 'Pickup: ') + f.store,
      items: rows.map(r => `${tx(r.p.name)} (${r.id}), ${r.size} × ${r.qty}`).join('; '), total: subtotal - discount };
    setOrders(x => [order, ...x]); setCart([]); go('/order/' + order.id);
  };
  if (!rows.length) return <Page title={L('Оформление', 'Rasmiylashtirish', 'Checkout')}><Empty text={L('Корзина пуста', 'Savat bo‘sh', 'Your cart is empty')}/></Page>;
  return <Page title={L('Оформление заказа', 'Buyurtmani rasmiylashtirish', 'Checkout')}>
    <form onSubmit={submit} className="panel mx-auto max-w-xl space-y-3">
      <input required placeholder={L('Имя', 'Ism', 'Name')} {...bind('name')}/>
      <input required type="tel" pattern="\+?[0-9 \(\)\-]{9,20}" placeholder="+998 __ ___ __ __" {...bind('phone')}/>
      <div className="flex gap-2">{[['delivery', L('Доставка', 'Yetkazish', 'Delivery')], ['pickup', L('Самовывоз', 'Olib ketish', 'Pickup')]].map(([k, n]) => <button type="button" key={k} onClick={() => setF({ ...f, method: k })} className={`chip flex-1 ${f.method === k ? 'chip-on' : ''}`}>{n}</button>)}</div>
      {f.method === 'delivery' ? <textarea required rows={3} placeholder={L('Город и адрес', 'Shahar va manzil', 'City and address')} {...bind('address')}/> : <select {...bind('store')}>{settings.stores.map(s => <option key={s}>{s}</option>)}</select>}
      <textarea rows={2} placeholder={L('Комментарий (цвет и пожелания)', 'Izoh (rang va istaklar)', 'Note (colour, requests)')} {...bind('note')}/>
      <p className="flex justify-between text-lg font-extrabold"><span>{L('Итого', 'Jami', 'Total')}</span><span>{money(subtotal - discount)}</span></p>
      <button className="btn btn-dark w-full">{L('Подтвердить', 'Tasdiqlash', 'Confirm')}</button>
    </form>
  </Page>;
}

export function Order({ id }) {
  const { L, money, orders, settings, setToast } = useShop();
  const o = orders.find(x => x.id === id);
  if (!o) return <Page title="404"><Empty text={L('Заказ не найден', 'Buyurtma topilmadi', 'Order not found')}/></Page>;
  const text = [o.id, o.items, money(o.total), o.name, o.phone, o.address, o.note].filter(Boolean).join('\n');
  const send = async () => {
    window.open(settings.telegram, '_blank', 'noopener');
    try { await navigator.clipboard.writeText(text); setToast(L('Скопировано', 'Nusxalandi', 'Copied')); } catch { window.prompt('Ctrl+C', text); }
  };
  return <Page title={L('Остался один шаг', 'Bir qadam qoldi', 'One more step')}>
    <div className="panel mx-auto max-w-xl space-y-4 text-center"><p className="text-5xl">🎄</p><p className="font-bold">{L('Заказ', 'Buyurtma', 'Order')} {o.id}</p>
      <p>{L('Отправьте текст заказа нам в Telegram — без этого мы его не получим.', 'Buyurtma matnini Telegramda yuboring — aks holda u bizga yetib kelmaydi.', 'Send the order text to us in Telegram, otherwise we will not receive it.')}</p>
      <pre className="whitespace-pre-wrap rounded-xl bg-snow p-3 text-left font-sans text-sm">{text}</pre>
      <button onClick={send} className="btn btn-dark w-full"><Send size={16}/>{L('Скопировать и открыть Telegram', 'Nusxalash va Telegramni ochish', 'Copy and open Telegram')}</button>
    </div>
  </Page>;
}

export function Stores() {
  const { L, settings } = useShop();
  return <Page title={L('Наши филиалы', 'Filiallarimiz', 'Our stores')}>
    <p className="mb-5 flex items-center gap-2 font-semibold"><Clock size={17}/>{settings.hours}</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{settings.stores.map(s => <div key={s} className="panel"><p className="flex items-center gap-2 font-bold"><MapPin size={18} className="text-wine"/>{s}</p><a target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Aynimo ' + s)} className="mt-3 inline-block text-sm font-bold text-wine">{L('Найти на карте', 'Xaritadan topish', 'Find on map')} →</a></div>)}</div>
  </Page>;
}

export function Delivery() {
  const { L, settings } = useShop();
  return <Page title={L('Доставка и оплата', 'Yetkazish va to‘lov', 'Delivery & payment')}>
    <div className="panel max-w-2xl space-y-4">
      {settings.delivery ? <p className="whitespace-pre-wrap">{settings.delivery}</p> : <p>{L('Стоимость и сроки доставки, а также способы оплаты подтвердит менеджер в Telegram после получения заказа.', 'Yetkazish narxi, muddati va to‘lov usullarini menejer buyurtmadan so‘ng Telegramda tasdiqlaydi.', 'A manager confirms delivery cost, timing and payment options in Telegram after receiving your order.')}</p>}
      <p>{L('Вещи также можно забрать самовывозом из филиала.', 'Mahsulotni filialdan olib ketish ham mumkin.', 'You can also pick up your order from a store.')}</p>
      <a href={settings.telegram} target="_blank" rel="noreferrer" className="btn btn-dark"><Send size={16}/>Telegram</a>
    </div>
  </Page>;
}

export function SizeGuide() {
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

export function About() {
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

export function Contacts() {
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

export function Faq() {
  const { L } = useShop();
  const qa = [
    [L('Как заказать?', 'Qanday buyurtma beraman?', 'How do I order?'), L('Добавьте вещи в корзину, оформите заказ и отправьте готовый текст в Telegram.', 'Mahsulotni savatga qo‘shing, rasmiylashtiring va matnni Telegramga yuboring.', 'Add items to the cart, check out and send the order text in Telegram.')],
    [L('Как выбрать цвет?', 'Rangni qanday tanlayman?', 'How do I pick a colour?'), L('Напишите цвет в комментарии к заказу.', 'Rangni buyurtma izohida yozing.', 'Write the colour in the order note.')],
    [L('Можно примерить?', 'Kiyib ko‘rsa bo‘ladimi?', 'Can I try it on?'), L('Да, приходите в филиал. Перед визитом уточните наличие.', 'Ha, filialga keling. Avval mavjudligini aniqlang.', 'Yes, visit a store. Check availability first.')],
    [L('Как применить промокод?', 'Promokodni qanday ishlataman?', 'How do I use a promo code?'), L('Введите его в корзине перед оформлением.', 'Uni savatda kiriting.', 'Enter it in the cart before checkout.')],
  ];
  return <Page title={L('Частые вопросы', 'Ko‘p so‘raladigan savollar', 'FAQ')}>
    <div className="max-w-2xl space-y-2">{qa.map(([q, a]) => <details key={q} className="panel"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-slate-600">{a}</p></details>)}</div>
  </Page>;
}
