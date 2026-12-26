import React, { createContext, useContext, useEffect, useState } from 'react';
import { SEED, DEFAULTS } from './data';

function useSaved(key, initial, fail) {
  const [v, set] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); fail(false); } catch { fail(true); } }, [key, v]);
  return [v, set];
}

const Ctx = createContext(null);
export const useShop = () => useContext(Ctx);
export const go = path => { window.location.hash = path; };

function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function ShopProvider({ children }) {
  const [saveFailed, setFailed] = useState(false);
  const [lang, setLang] = useSaved('ay_lang', 'ru', setFailed);
  const [products, setProducts] = useSaved('ay2_products', SEED, setFailed);
  const [cart, setCart] = useSaved('ay2_cart', [], setFailed);
  const [favs, setFavs] = useSaved('ay2_favs', [], setFailed);
  const [orders, setOrders] = useSaved('ay2_orders', [], setFailed);
  const [settings, setSettings] = useSaved('ay2_settings', DEFAULTS, setFailed);
  const [promo, setPromo] = useSaved('ay2_promo', false, setFailed);
  const [toast, setToast] = useState('');
  // выбор посетителя важнее настройки магазина
  const [winterChoice, setWinter] = useSaved('ay2_winter', null, setFailed);
  const winter = winterChoice ?? settings.winter !== false;
  useEffect(() => { document.documentElement.classList.toggle('winter', winter); }, [winter]);
  const route = useRoute();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2200); return () => clearTimeout(id); }, [toast]);

  const L = (ru, uz, en) => ({ ru, uz, en })[lang];
  const tx = o => o?.[lang] || o?.ru || '';
  const money = v => Math.round(v).toLocaleString('ru-RU') + ' ' + L('сум', 'so‘m', 'UZS');
  const visible = products.filter(p => !p.hidden);
  const rows = cart.map(c => ({ ...c, p: visible.find(p => p.id === c.id) })).filter(c => c.p && c.p.stock);
  const subtotal = rows.reduce((s, r) => s + r.p.price * r.qty, 0);
  const discount = promo ? Math.round(subtotal * settings.percent / 100) : 0;
  const same = (a, id, size) => a.id === id && a.size === size;

  const add = (p, size) => {
    setCart(c => c.some(x => same(x, p.id, size)) ? c.map(x => same(x, p.id, size) ? { ...x, qty: x.qty + 1 } : x) : [...c, { id: p.id, size, qty: 1 }]);
    setToast(L('Добавлено в корзину', 'Savatga qo‘shildi', 'Added to cart'));
  };
  const setQty = (r, qty) => setCart(c => qty < 1 ? c.filter(x => !same(x, r.id, r.size)) : c.map(x => same(x, r.id, r.size) ? { ...x, qty } : x));
  const toggleFav = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  return <Ctx.Provider value={{ lang, setLang, L, tx, money, products, setProducts, visible, cart, setCart, rows, subtotal, discount, add, setQty, favs, toggleFav, orders, setOrders, settings, setSettings, promo, setPromo, toast, setToast, route, saveFailed, winter, setWinter }}>{children}</Ctx.Provider>;
}
