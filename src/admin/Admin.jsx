import React, { useState } from 'react';
import { LayoutDashboard, Package, ClipboardList, Users, Settings as Gear, Database, LogOut, ExternalLink, Snowflake } from 'lucide-react';
import { ADMIN, LOGO } from '../data';
import { useShop } from '../store';
import Dashboard from './Dashboard';
import Products from './Products';
import Orders from './Orders';
import Customers from './Customers';
import Settings from './Settings';
import Backup from './Backup';

export default function Admin({ tab }) {
  const { L, lang, setLang, saveFailed, orders, winter, setWinter } = useShop();
  const [auth, setAuth] = useState(() => { try { return sessionStorage.getItem('ay_admin') === '1'; } catch { return false; } });
  const [c, setC] = useState({ login: '', pass: '' }), [bad, setBad] = useState(false);
  const sign = v => { setAuth(v); try { sessionStorage.setItem('ay_admin', v ? '1' : ''); } catch {} };

  if (!auth) return <div className="grid min-h-screen place-items-center bg-gradient-to-b from-navy to-[#1c3a66] p-4">
    <form className="panel w-full max-w-sm space-y-3 !p-8" onSubmit={e => { e.preventDefault(); c.login === ADMIN.login && c.pass === ADMIN.pass ? sign(true) : setBad(true); }}>
      <img src={LOGO} alt="" className="mx-auto h-20 w-20 rounded-full bg-white object-contain"/>
      <h1 className="text-center text-3xl font-bold">{L('Вход в админку', 'Admin kirish', 'Admin sign in')}</h1>
      <input className="field" autoCapitalize="none" placeholder={L('Логин', 'Login', 'Login')} value={c.login} onChange={e => setC({ ...c, login: e.target.value.trim() })}/>
      <input className="field" type="password" placeholder={L('Пароль', 'Parol', 'Password')} value={c.pass} onChange={e => setC({ ...c, pass: e.target.value })}/>
      {bad && <p className="text-sm text-wine">{L('Неверные данные', 'Ma’lumot noto‘g‘ri', 'Wrong credentials')}</p>}
      <button className="btn btn-dark w-full">{L('Войти', 'Kirish', 'Sign in')}</button>
      <a href="#/" className="block text-center text-sm opacity-60">← {L('На сайт', 'Saytga', 'Back to site')}</a>
    </form></div>;

  const fresh = orders.filter(o => o.status === 'new').length;
  const tabs = [['dashboard', LayoutDashboard, L('Обзор', 'Umumiy', 'Overview')], ['products', Package, L('Товары', 'Mahsulotlar', 'Products')], ['orders', ClipboardList, L('Заказы', 'Buyurtmalar', 'Orders')], ['customers', Users, L('Покупатели', 'Mijozlar', 'Customers')], ['settings', Gear, L('Настройки', 'Sozlamalar', 'Settings')], ['backup', Database, L('Копия', 'Nusxa', 'Backup')]];
  const current = tabs.some(t => t[0] === tab) ? tab : 'dashboard';
  const View = { dashboard: Dashboard, products: Products, orders: Orders, customers: Customers, settings: Settings, backup: Backup }[current];
  return <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
    <aside className="bg-navy p-3 text-white md:sticky md:top-0 md:h-screen md:p-5">
      <div className="mb-3 flex items-center gap-2 md:mb-8"><img src={LOGO} alt="" className="h-10 w-10 rounded-full bg-white object-contain"/><b className="tracking-widest">AYNIMO</b><span className="text-xs text-gold">admin</span></div>
      <nav className="no-bar flex gap-1 overflow-x-auto md:flex-col">{tabs.map(([k, Icon, n]) => <a key={k} href={'#/admin/' + k} className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold ${current === k ? 'bg-gold text-navy' : 'hover:bg-white/10'}`}><Icon size={18}/>{n}{k === 'orders' && fresh > 0 && <span className="ml-auto rounded-full bg-wine px-2 text-xs text-white">{fresh}</span>}</a>)}</nav>
    </aside>
    <section className="min-w-0 p-3 md:p-7">
      <header className="mb-5 flex flex-wrap items-center gap-3"><h1 className="mr-auto text-3xl font-bold md:text-4xl">{tabs.find(t => t[0] === current)[2]}</h1>
        <select aria-label="language" className="chip" value={lang} onChange={e => setLang(e.target.value)}><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option></select>
        <button className={`chip ${winter ? 'chip-on' : ''}`} onClick={() => setWinter(!winter)} aria-label="winter"><Snowflake size={16}/></button>
        <a href="#/" className="chip flex items-center gap-1"><ExternalLink size={15}/>{L('Сайт', 'Sayt', 'Site')}</a>
        <button onClick={() => sign(false)} className="chip flex items-center gap-1"><LogOut size={15}/>{L('Выйти', 'Chiqish', 'Sign out')}</button></header>
      {saveFailed && <p className="mb-3 rounded-xl bg-red-100 p-3 text-sm text-red-800">{L('Не сохранено: память браузера заполнена. Удалите часть загруженных фото.', 'Saqlanmadi: brauzer xotirasi to‘lgan.', 'Not saved: browser storage is full.')}</p>}
      <View/>
    </section>
  </div>;
}
