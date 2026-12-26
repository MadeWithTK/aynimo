import React, { useState } from 'react';
import { Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload, Printer } from 'lucide-react';
import { CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from '../data';
import { useShop } from '../store';
import { STATUS, download, shrink } from './shared';

export default function ProductEditor({ item, close }) {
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
