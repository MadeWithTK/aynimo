import React, { useState } from 'react';
import { LayoutDashboard, Package, ClipboardList, Settings, Database, LogOut, Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload } from 'lucide-react';
import { ADMIN, CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from './data';
import { useShop } from './store';

const STATUS = { new: n3('Новый', 'Yangi', 'New'), work: n3('В работе', 'Jarayonda', 'In progress'), done: n3('Выполнен', 'Bajarildi', 'Done'), cancel: n3('Отменён', 'Bekor', 'Cancelled') };

function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}
// Уменьшаем фото с телефона, чтобы оно поместилось в память браузера
function shrink(file) {
  return new Promise((ok, fail) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = img.width * k; c.height = img.height * k;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .75));
    };
    img.onerror = () => { URL.revokeObjectURL(url); fail(); };
    img.src = url;
  });
}

function Editor({ item, close }) {
  const { L, tx, products, setProducts, setToast } = useShop();
  const [f, setF] = useState(() => item ? { ...item, sizes: item.sizes.join(', ') } : { id: '', cat: 'outer', price: '', oldPrice: '', badge: 'new', images: [], name: n3('', '', ''), desc: n3('', '', ''), sizes: SIZES.outer.join(', '), stock: true, hidden: false });
  const [link, setLink] = useState(''), [pick, setPick] = useState(false), [error, setError] = useState('');
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const addImages = list => setF(x => ({ ...x, images: [...x.images, ...list] }));
  const upload = async e => {
    const files = [...e.target.files]; e.target.value = '';
    try { addImages(await Promise.all(files.map(shrink))); } catch { setError(L('Не удалось прочитать фото (нужен JPG или PNG)', 'Rasm o‘qilmadi', 'Could not read that image')); }
  };
  const save = e => {
    e.preventDefault();
    const id = f.id.trim() || 'P' + Date.now();
    const sizes = f.sizes.split(',').map(s => s.trim()).filter(Boolean);
    if (!f.images.length) return setError(L('Добавьте хотя бы одно фото', 'Kamida bitta rasm qo‘shing', 'Add at least one photo'));
    if (!sizes.length) return setError(L('Укажите размеры', 'O‘lchamlarni kiriting', 'Add sizes'));
    if (products.some(p => p.id === id && p.id !== item?.id)) return setError(L('Такой артикул уже есть', 'Bunday artikul bor', 'That article already exists'));
    const next = { ...f, id, sizes, price: Number(f.price), oldPrice: Number(f.oldPrice) || 0 };
    setProducts(item ? products.map(p => p.id === item.id ? next : p) : [next, ...products]);
    setToast(L('Сохранено', 'Saqlandi', 'Saved')); close();
  };
  return <form onSubmit={save} className="space-y-4">
    <button type="button" onClick={close} className="flex items-center gap-1 text-sm font-bold"><ChevronLeft size={16}/>{L('К списку', 'Ro‘yxatga', 'Back')}</button>
    <div className="panel space-y-3"><h3 className="text-2xl font-bold">{L('Фото', 'Rasmlar', 'Photos')}</h3>
      <div className="flex flex-wrap gap-2">{f.images.map((s, i) => <div key={i} className="relative">
        <button type="button" title={L('Сделать главным', 'Asosiy qilish', 'Make main')} onClick={() => set('images', [s, ...f.images.filter((_, j) => j !== i)])}><img src={src(s)} alt="" className={`h-28 w-20 rounded-lg object-cover ${i === 0 ? 'ring-2 ring-gold' : ''}`}/></button>
        <button type="button" aria-label="remove" onClick={() => set('images', f.images.filter((_, j) => j !== i))} className="absolute -right-1 -top-1 rounded-full bg-wine p-1 text-white"><X size={12}/></button></div>)}</div>
      <p className="text-xs text-slate-500">{L('Нажмите на фото, чтобы сделать его главным.', 'Asosiy qilish uchun rasmni bosing.', 'Tap a photo to make it the main one.')}</p>
      <div className="flex flex-wrap gap-2"><label className="btn btn-dark cursor-pointer"><Upload size={15}/>{L('Загрузить', 'Yuklash', 'Upload')}<input hidden type="file" accept="image/*" multiple onChange={upload}/></label><button type="button" onClick={() => setPick(!pick)} className="btn btn-line">{L('Из галереи сайта', 'Galereyadan', 'From gallery')}</button></div>
      <div className="flex gap-2"><input className="field" type="url" placeholder="https://…" value={link} onChange={e => setLink(e.target.value)}/><button type="button" className="btn btn-line" onClick={() => { if (/^https?:\/\//.test(link)) { addImages([link]); setLink(''); } }}><Plus size={16}/></button></div>
      {pick && <div className="grid max-h-64 grid-cols-4 gap-1 overflow-y-auto sm:grid-cols-8">{Object.keys(PHOTOS).map(k => <button type="button" key={k} onClick={() => addImages([k])}><img loading="lazy" src={PHOTOS[k]} alt={k} className={`aspect-[3/4] w-full rounded object-cover ${f.images.includes(k) ? 'opacity-40' : ''}`}/></button>)}</div>}
    </div>
    <div className="panel grid gap-3 sm:grid-cols-2">
      {['ru', 'uz', 'en'].map(l => <div key={l} className="space-y-2 sm:col-span-2"><input className="field" required={l === 'ru'} placeholder={`${L('Название', 'Nomi', 'Name')} ${l.toUpperCase()}`} value={f.name[l]} onChange={e => set('name', { ...f.name, [l]: e.target.value })}/><textarea className="field" rows={2} placeholder={`${L('Описание', 'Tavsif', 'Description')} ${l.toUpperCase()}`} value={f.desc?.[l] || ''} onChange={e => set('desc', { ...f.desc, [l]: e.target.value })}/></div>)}
      <label className="text-sm">{L('Артикул', 'Artikul', 'Article')}<input className="field" disabled={!!item} value={f.id} onChange={e => set('id', e.target.value.replace(/[^\w-]/g, ''))}/></label>
      <label className="text-sm">{L('Категория', 'Toifa', 'Category')}<select className="field" value={f.cat} onChange={e => setF({ ...f, cat: e.target.value, sizes: SIZES[e.target.value].join(', ') })}>{Object.entries(CATS).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select></label>
      <label className="text-sm">{L('Цена, сум', 'Narx, so‘m', 'Price, UZS')}<input className="field" required type="number" min="1" value={f.price} onChange={e => set('price', e.target.value)}/></label>
      <label className="text-sm">{L('Старая цена (если скидка)', 'Eski narx (chegirma)', 'Old price (if on sale)')}<input className="field" type="number" min="0" value={f.oldPrice || ''} onChange={e => set('oldPrice', e.target.value)}/></label>
      <label className="text-sm">{L('Размеры через запятую', 'O‘lchamlar (vergul bilan)', 'Sizes, comma separated')}<input className="field" value={f.sizes} onChange={e => set('sizes', e.target.value)}/></label>
      <label className="text-sm">{L('Метка', 'Belgi', 'Badge')}<select className="field" value={f.badge} onChange={e => set('badge', e.target.value)}><option value="">—</option>{Object.entries(BADGES).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select></label>
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.stock} onChange={e => set('stock', e.target.checked)}/>{L('В наличии', 'Mavjud', 'In stock')}</label>
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.hidden} onChange={e => set('hidden', e.target.checked)}/>{L('Скрыть с сайта', 'Saytdan yashirish', 'Hide from site')}</label>
    </div>
    {error && <p className="font-semibold text-wine">{error}</p>}
    <button className="btn btn-dark w-full">{L('Сохранить', 'Saqlash', 'Save')}</button>
  </form>;
}

function Products() {
  const { L, tx, money, products, setProducts } = useShop();
  const [edit, setEdit] = useState(undefined), [q, setQ] = useState(''), [cat, setCat] = useState('');
  if (edit !== undefined) return <Editor item={edit} close={() => setEdit(undefined)}/>;
  const list = products.filter(p => (!cat || p.cat === cat) && (p.id + Object.values(p.name).join(' ')).toLowerCase().includes(q.toLowerCase()));
  const patch = (id, v) => setProducts(products.map(p => p.id === id ? { ...p, ...v } : p));
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_14rem_auto]"><input className="field" placeholder={L('Поиск', 'Qidirish', 'Search')} value={q} onChange={e => setQ(e.target.value)}/>
      <select className="field" value={cat} onChange={e => setCat(e.target.value)}><option value="">{L('Все категории', 'Barcha toifalar', 'All categories')}</option>{Object.entries(CATS).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select>
      <button onClick={() => setEdit(null)} className="btn btn-dark"><Plus size={16}/>{L('Новый товар', 'Yangi mahsulot', 'New product')}</button></div>
    {list.map(p => <div key={p.id} className={`panel flex flex-wrap items-center gap-3 !p-3 ${p.hidden ? 'opacity-60' : ''}`}>
      <img src={src(p.images[0])} alt="" className="h-16 w-12 rounded-lg object-cover"/>
      <div className="min-w-40 flex-1 text-sm"><b>{tx(p.name)}</b><br/><span className="text-slate-500">{p.id} · {money(p.price)}</span></div>
      <button onClick={() => patch(p.id, { stock: !p.stock })} className={`rounded-full px-3 py-1 text-xs font-bold ${p.stock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>{p.stock ? L('В наличии', 'Mavjud', 'In stock') : L('Нет', 'Yo‘q', 'Out')}</button>
      <button aria-label="visibility" onClick={() => patch(p.id, { hidden: !p.hidden })}>{p.hidden ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
      <button aria-label="edit" onClick={() => setEdit(p)}><Pencil size={18}/></button>
      <button aria-label="copy" onClick={() => setProducts([{ ...p, id: p.id + '-' + Date.now().toString().slice(-4), hidden: true }, ...products])}><Copy size={18}/></button>
      <button aria-label="delete" onClick={() => window.confirm(L('Удалить товар?', 'O‘chirilsinmi?', 'Delete product?')) && setProducts(products.filter(x => x.id !== p.id))}><Trash2 size={18}/></button>
    </div>)}
  </div>;
}

function Orders() {
  const { L, tx, money, orders, setOrders } = useShop();
  const [filter, setFilter] = useState('');
  const csv = () => {
    const cell = v => { let s = String(v ?? ''); if (/^[=@\t\r]|^[+-](?![\d ])/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const keys = ['id', 'date', 'status', 'name', 'phone', 'address', 'items', 'note', 'total'];
    download('orders.csv', '\ufeff' + [keys, ...orders.map(o => keys.map(k => o[k]))].map(r => r.map(cell).join(';')).join('\n'), 'text/csv;charset=utf-8');
  };
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-2"><button className={`chip ${!filter ? 'chip-on' : ''}`} onClick={() => setFilter('')}>{L('Все', 'Barchasi', 'All')}</button>{Object.entries(STATUS).map(([k, n]) => <button key={k} className={`chip ${filter === k ? 'chip-on' : ''}`} onClick={() => setFilter(k)}>{tx(n)}</button>)}
      <button onClick={csv} disabled={!orders.length} className="btn btn-line ml-auto !py-1.5 disabled:opacity-40"><Download size={15}/>Excel (CSV)</button></div>
    {!orders.length && <p className="panel text-slate-500">{L('Заказов пока нет', 'Buyurtmalar yo‘q', 'No orders yet')}</p>}
    {orders.filter(o => !filter || o.status === filter).map(o => <div key={o.id} className="panel space-y-1 text-sm">
      <div className="flex items-center gap-2"><b>{o.id}</b><span className="text-slate-500">{o.date}</span>
        <select className="ml-auto rounded-full border border-black/10 px-2 py-1" value={o.status} onChange={e => setOrders(orders.map(x => x.id === o.id ? { ...x, status: e.target.value } : x))}>{Object.entries(STATUS).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select>
        <button aria-label="delete" onClick={() => window.confirm(L('Удалить заказ?', 'O‘chirilsinmi?', 'Delete order?')) && setOrders(orders.filter(x => x.id !== o.id))}><Trash2 size={16}/></button></div>
      <p>{o.name} · <a className="font-bold text-wine" href={'tel:' + o.phone.replace(/[^+\d]/g, '')}>{o.phone}</a></p><p>{o.address}</p><p className="text-slate-600">{o.items}</p>{o.note && <p className="italic">{o.note}</p>}<p className="font-extrabold">{money(o.total)}</p>
    </div>)}
  </div>;
}

function Dashboard({ openTab }) {
  const { L, tx, money, products, orders } = useShop();
  const live = orders.filter(o => o.status !== 'cancel');
  const stats = [[L('Товаров', 'Mahsulotlar', 'Products'), products.length, 'products'], [L('Нет в наличии', 'Mavjud emas', 'Out of stock'), products.filter(p => !p.stock).length, 'products'], [L('Новых заказов', 'Yangi buyurtma', 'New orders'), orders.filter(o => o.status === 'new').length, 'orders'], [L('Сумма заказов', 'Buyurtmalar summasi', 'Order value'), money(live.reduce((s, o) => s + o.total, 0)), 'orders']];
  const max = Math.max(1, ...Object.keys(CATS).map(c => products.filter(p => p.cat === c).length));
  return <div className="space-y-4">
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([n, v, to]) => <button key={n} onClick={() => openTab(to)} className="panel text-left"><p className="text-xs text-slate-500">{n}</p><p className="mt-1 text-2xl font-extrabold">{v}</p></button>)}</div>
    <div className="panel"><h3 className="mb-3 text-2xl font-bold">{L('Товары по категориям', 'Toifalar bo‘yicha', 'Products by category')}</h3>{Object.entries(CATS).map(([k, n]) => { const c = products.filter(p => p.cat === k).length; return <div key={k} className="mb-2 flex items-center gap-3 text-sm"><span className="w-36">{tx(n)}</span><span className="h-2 flex-1 rounded bg-snow"><span className="block h-2 rounded bg-navy" style={{ width: c / max * 100 + '%' }}/></span><b className="w-6 text-right">{c}</b></div>; })}</div>
  </div>;
}

function Options() {
  const { L, settings, setSettings, setToast } = useShop();
  const [f, setF] = useState({ ...settings, stores: settings.stores.join('\n') });
  const input = (k, label, props = {}) => <label className="block text-sm">{label}<input className="field" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} {...props}/></label>;
  const save = e => {
    e.preventDefault();
    setSettings({ ...f, percent: Number(f.percent), stores: f.stores.split('\n').map(s => s.trim()).filter(Boolean) }); setToast(L('Сохранено', 'Saqlandi', 'Saved'));
  };
  return <form onSubmit={save} className="panel space-y-3">
    {['ru', 'uz', 'en'].map(l => <label key={l} className="block text-sm">{L('Баннер', 'Banner', 'Banner')} {l.toUpperCase()}<input className="field" value={f.banner[l]} onChange={e => setF({ ...f, banner: { ...f.banner, [l]: e.target.value } })}/></label>)}
    <div className="grid grid-cols-2 gap-3">{input('code', L('Промокод', 'Promokod', 'Promo code'), { required: true })}{input('percent', L('Скидка, %', 'Chegirma, %', 'Discount, %'), { type: 'number', min: 0, max: 90, required: true })}</div>
    {input('telegram', 'Telegram', { type: 'url', pattern: 'https://.*', required: true })}
    {input('phone', L('Телефон', 'Telefon', 'Phone'), { type: 'tel' })}
    {input('hours', L('Время работы', 'Ish vaqti', 'Opening hours'))}
    <label className="block text-sm">{L('Филиалы (каждый с новой строки)', 'Filiallar (har biri yangi qatorda)', 'Stores (one per line)')}<textarea className="field" rows={6} value={f.stores} onChange={e => setF({ ...f, stores: e.target.value })}/></label>
    <label className="block text-sm">{L('Условия доставки и оплаты', 'Yetkazish va to‘lov shartlari', 'Delivery & payment terms')}<textarea className="field" rows={4} value={f.delivery} onChange={e => setF({ ...f, delivery: e.target.value })}/></label>
    <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.effects !== false} onChange={e => setF({ ...f, effects: e.target.checked })}/>{L('Сюрпризы и анимации (заставка, подарок, сани, подсказки)', 'Syurprizlar va animatsiyalar', 'Surprises and animations')}</label>
    <button className="btn btn-dark w-full">{L('Сохранить', 'Saqlash', 'Save')}</button>
  </form>;
}

function Backup() {
  const { L, products, setProducts, settings, setSettings, orders, setOrders, setToast } = useShop();
  const load = async e => {
    const file = e.target.files[0]; e.target.value = '';
    try {
      const d = JSON.parse(await file.text());
      const good = p => p && typeof p.id === 'string' && p.name && Array.isArray(p.images) && Array.isArray(p.sizes) && typeof p.price === 'number';
      if (!Array.isArray(d.products) || !d.products.every(good)) throw new Error();
      if (!window.confirm(L('Заменить товары и настройки данными из файла?', 'Ma’lumotlar almashtirilsinmi?', 'Replace products and settings with the file?'))) return;
      setProducts(d.products); setSettings({ ...DEFAULTS, ...d.settings }); if (Array.isArray(d.orders)) setOrders(d.orders);
      setToast(L('Загружено', 'Yuklandi', 'Imported'));
    } catch { setToast(L('Файл не подходит', 'Fayl mos emas', 'Invalid file')); }
  };
  return <div className="panel space-y-3">
    <p className="text-sm text-slate-600">{L('Сохраните копию товаров, настроек и заказов в файл или перенесите её на другое устройство.', 'Mahsulot, sozlama va buyurtmalar nusxasini faylga saqlang yoki boshqa qurilmaga o‘tkazing.', 'Save products, settings and orders to a file, or move them to another device.')}</p>
    <button onClick={() => download('aynimo-backup.json', JSON.stringify({ products, settings, orders }), 'application/json')} className="btn btn-dark w-full"><Download size={16}/>{L('Скачать копию', 'Nusxani yuklab olish', 'Download backup')}</button>
    <label className="btn btn-line w-full cursor-pointer"><Upload size={16}/>{L('Загрузить из файла', 'Fayldan yuklash', 'Import from file')}<input hidden type="file" accept=".json,application/json" onChange={load}/></label>
    <button onClick={() => { if (window.confirm(L('Вернуть исходные товары и настройки?', 'Boshlang‘ich holatga qaytarilsinmi?', 'Restore original products and settings?'))) { setProducts(SEED); setSettings(DEFAULTS); } }} className="w-full py-2 text-sm text-wine">{L('Вернуть исходные товары', 'Boshlang‘ich holat', 'Restore defaults')}</button>
  </div>;
}

export default function Admin({ tab }) {
  const { L, saveFailed } = useShop();
  const [auth, setAuth] = useState(() => { try { return sessionStorage.getItem('ay_admin') === '1'; } catch { return false; } });
  const [c, setC] = useState({ login: '', pass: '' }), [bad, setBad] = useState(false);
  const sign = v => { setAuth(v); try { sessionStorage.setItem('ay_admin', v ? '1' : ''); } catch {} };
  const current = tab || 'dashboard';
  if (!auth) return <form className="panel mx-auto my-16 w-[calc(100%-2rem)] max-w-sm space-y-3" onSubmit={e => { e.preventDefault(); c.login === ADMIN.login && c.pass === ADMIN.pass ? sign(true) : setBad(true); }}>
    <h1 className="text-3xl font-bold">{L('Вход в админку', 'Admin kirish', 'Admin sign in')}</h1>
    <input className="field" autoCapitalize="none" placeholder={L('Логин', 'Login', 'Login')} value={c.login} onChange={e => setC({ ...c, login: e.target.value.trim() })}/>
    <input className="field" type="password" placeholder={L('Пароль', 'Parol', 'Password')} value={c.pass} onChange={e => setC({ ...c, pass: e.target.value })}/>
    {bad && <p className="text-sm text-wine">{L('Неверные данные', 'Ma’lumot noto‘g‘ri', 'Wrong credentials')}</p>}
    <button className="btn btn-dark w-full">{L('Войти', 'Kirish', 'Sign in')}</button></form>;
  const tabs = [['dashboard', LayoutDashboard, L('Обзор', 'Umumiy', 'Overview')], ['products', Package, L('Товары', 'Mahsulotlar', 'Products')], ['orders', ClipboardList, L('Заказы', 'Buyurtmalar', 'Orders')], ['settings', Settings, L('Настройки', 'Sozlamalar', 'Settings')], ['backup', Database, L('Копия', 'Nusxa', 'Backup')]];
  const View = { products: Products, orders: Orders, settings: Options, backup: Backup }[current];
  return <div className="wrap grid gap-5 py-6 md:grid-cols-[13rem_1fr]">
    <aside className="no-bar flex gap-2 overflow-x-auto md:flex-col">{tabs.map(([k, Icon, n]) => <a key={k} href={'#/admin/' + k} className={`chip flex items-center gap-2 ${current === k ? 'chip-on' : ''}`}><Icon size={16}/>{n}</a>)}<button onClick={() => sign(false)} className="chip flex items-center gap-2"><LogOut size={16}/>{L('Выйти', 'Chiqish', 'Sign out')}</button></aside>
    <section className="min-w-0">{saveFailed && <p className="mb-3 rounded-xl bg-red-100 p-3 text-sm text-red-800">{L('Не сохранено: память браузера заполнена. Удалите часть загруженных фото.', 'Saqlanmadi: brauzer xotirasi to‘lgan.', 'Not saved: browser storage is full.')}</p>}
      {View ? <View/> : <Dashboard openTab={t => { window.location.hash = '/admin/' + t; }}/>}</section>
  </div>;
}
