import React, { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Heart, Home as HomeIcon, LayoutGrid, Menu, Send, ShoppingBag, Snowflake, Sparkles, X, Lock } from 'lucide-react';
import { LOGO } from './data';
import { ShopProvider, useShop } from './store';
import Surprises, { burst } from './components/Surprises';
import { SnowCanvas, SnowEdge } from './components/Winter';
import Admin from './admin/Admin';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Looks from './pages/Looks';
import Gifts from './pages/Gifts';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Order from './pages/Order';
import Stores from './pages/Stores';
import Delivery from './pages/Delivery';
import SizeGuide from './pages/SizeGuide';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Faq from './pages/Faq';
import Advent from './pages/Advent';
import Finder from './pages/Finder';
import Builder from './pages/Builder';
import Lookbook from './pages/Lookbook';
import Care from './pages/Care';

function Toast() {
  const { toast } = useShop();
  return <div role="status" className="pointer-events-none fixed inset-x-0 top-24 z-[85] flex justify-center">{toast && <span className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-white/20">{toast}</span>}</div>;
}

function Shell() {
  const { L, tx, lang, setLang, route, rows, favs, settings, winter, setWinter } = useShop();
  const [menu, setMenu] = useState(false);
  const [page = '', arg] = route;
  const count = rows.reduce((s, r) => s + r.qty, 0);
  useEffect(() => setMenu(false), [route]);
  if (page === 'admin') return <><Admin tab={arg}/><Toast/></>;

  const links = [['catalog', L('Каталог', 'Katalog', 'Catalog')], ['looks', L('Образы', 'Obrazlar', 'Looks')], ['gifts', L('Подарки', 'Sovg‘alar', 'Gifts')], ['stores', L('Филиалы', 'Filiallar', 'Stores')], ['lookbook', L('Лукбук', 'Lukbuk', 'Lookbook')]];
  const fun = [['advent', L('Календарь', 'Taqvim', 'Calendar')], ['finder', L('Подобрать подарок', 'Sovg‘a tanlash', 'Gift finder')], ['builder', L('Собрать образ', 'Obraz yig‘ish', 'Build a look')], ['care', L('Уход', 'Parvarish', 'Care')], ['about', L('О нас', 'Biz haqimizda', 'About')]];
  const more = [['delivery', L('Доставка и оплата', 'Yetkazish va to‘lov', 'Delivery & payment')], ['sizes', L('Размеры', 'O‘lchamlar', 'Size guide')], ['faq', L('Вопросы', 'Savollar', 'FAQ')], ['contacts', L('Контакты', 'Aloqa', 'Contacts')]];
  const views = {
    '': <Home/>, catalog: <Catalog preset={arg}/>, product: <Product key={arg} id={arg}/>, looks: <Looks/>, gifts: <Gifts/>,
    favorites: <Favorites/>, cart: <Cart/>, checkout: <Checkout/>, order: <Order id={arg}/>, stores: <Stores/>,
    delivery: <Delivery/>, sizes: <SizeGuide/>, about: <About/>, contacts: <Contacts/>, faq: <Faq/>,
    advent: <Advent/>, finder: <Finder/>, builder: <Builder/>, lookbook: <Lookbook/>, care: <Care/>,
  };
  const badge = n => n > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[10px] font-bold text-white">{n}</span>;
  const langs = <div className="flex rounded-full border border-current/20 p-0.5 text-xs">{['uz', 'ru', 'en'].map(l => <button key={l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1 uppercase ${lang === l ? 'bg-navy text-white' : ''}`}>{l}</button>)}</div>;

  return <div className="flex min-h-screen flex-col overflow-x-clip pb-16 lg:pb-0">
    <a href="#/gifts" className="bg-wine px-3 py-2 text-center text-xs font-semibold text-white">✨ {tx(settings.banner)} · −{settings.percent}% {settings.code}</a>
    <header className="sticky top-0 z-40 border-b border-black/5 bg-snow/85 backdrop-blur-xl">
      <div className="wrap flex h-20 items-center gap-2 sm:gap-3">
        <button aria-label="menu" onClick={() => setMenu(true)}><Menu/></button>
        <a href="#/" className="flex items-center gap-2"><img onDoubleClick={burst} src={LOGO} alt="" className="h-11 w-11 rounded-full bg-white object-contain"/><span className="font-serif text-xl font-bold tracking-widest">AYNIMO</span></a>
        <nav className="ml-6 hidden gap-5 text-sm font-semibold xl:flex">{links.map(([k, n]) => <a key={k} href={'#/' + k} className={`border-b-2 py-1 ${page === k ? 'border-gold' : 'border-transparent'}`}>{n}</a>)}</nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">{langs}</div>
          <button onClick={() => setWinter(!winter)} aria-pressed={winter} aria-label={L('Зимний режим', 'Qishki rejim', 'Winter mode')} title={L('Зимний режим', 'Qishki rejim', 'Winter mode')} className={`rounded-full p-2 ${winter ? 'bg-sky-200 text-navy shadow-[0_0_18px_rgba(186,230,253,.8)]' : 'border border-current/20'}`}><Snowflake size={18}/></button>
          <a href="#/favorites" aria-label="favorites" className="relative hidden p-1 sm:block"><Heart size={21}/>{badge(favs.length)}</a>
          <a href="#/cart" aria-label="cart" className="relative p-1"><ShoppingBag size={21}/>{badge(count)}</a>
          <a href={settings.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="rounded-full bg-sky-600 p-2 text-white"><Send size={16}/></a>
        </div>
      </div>
      {winter && <SnowEdge className="absolute left-0 top-full h-6"/>}
    </header>

    <AnimatePresence>{menu && <motion.div key="menu" className="fixed inset-0 z-50 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)}>
      <motion.nav initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween' }} onClick={e => e.stopPropagation()} className="h-full w-4/5 max-w-xs overflow-y-auto bg-snow p-5">
        <div className="mb-5 flex justify-between">{langs}<button aria-label="close" onClick={() => setMenu(false)}><X/></button></div>
        {[...links, ['favorites', L('Избранное', 'Sevimlilar', 'Favorites')], ...fun, ...more].map(([k, n]) => <a key={k} href={'#/' + k} onClick={() => setMenu(false)} className="block border-b border-current/10 py-3 font-serif text-2xl font-bold">{n}</a>)}
      </motion.nav>
    </motion.div>}</AnimatePresence>

    <Surprises/>
    {winter && <SnowCanvas density={.35} className="pointer-events-none fixed inset-0 z-30 h-full w-full"/>}
    <main className="flex-1"><motion.div key={route.join('/')} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>{views[page] || <Home/>}</motion.div></main>

    <footer className="relative mt-10 bg-[#081427] text-slate-300">
      {winter && <SnowEdge className="h-7"/>}
      <div className="wrap grid gap-8 py-10 text-sm sm:grid-cols-3">
        <div><p className="font-serif text-2xl font-bold tracking-widest text-white">AYNIMO</p><p className="mt-2">{L('Мужская зимняя одежда', 'Erkaklar qishki kiyimlari', 'Men’s winter wear')}</p><p className="mt-1">{settings.hours}</p></div>
        <div className="grid grid-cols-2 gap-2 sm:col-span-2">{[...links, ...fun, ...more].map(([k, n]) => <a key={k} href={'#/' + k}>{n}</a>)}</div>
      </div>
      <div className="wrap flex justify-between border-t border-white/10 py-4 text-xs"><span>© 2026 Aynimo Tashkent</span><a href="#/admin" className="flex items-center gap-1 opacity-60"><Lock size={12}/>Admin</a></div>
    </footer>

    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      {[['', HomeIcon, L('Главная', 'Bosh', 'Home')], ['catalog', LayoutGrid, L('Каталог', 'Katalog', 'Catalog')], ['looks', Sparkles, L('Образы', 'Obraz', 'Looks')], ['favorites', Heart, L('Избранное', 'Sevimli', 'Saved'), favs.length], ['cart', ShoppingBag, L('Корзина', 'Savat', 'Cart'), count]].map(([k, Icon, n, c]) =>
        <a key={k} href={'#/' + k} className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${page === k ? 'text-wine' : 'opacity-60'}`}><span className="relative"><Icon size={21}/>{badge(c)}</span>{n}</a>)}
    </nav>
    <Toast/>
  </div>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><ShopProvider><Shell/></ShopProvider></MotionConfig>;
}
