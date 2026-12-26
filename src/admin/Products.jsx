import React, { useState } from 'react';
import { Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload, Printer } from 'lucide-react';
import { CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from '../data';
import { useShop } from '../store';
import { STATUS, download, shrink } from './shared';
import ProductEditor from './ProductEditor';

export default function Products() {
  const { L, tx, money, products, setProducts } = useShop();
  const [edit, setEdit] = useState(undefined), [q, setQ] = useState(''), [cat, setCat] = useState('');
  const [picked, setPicked] = useState([]), [off, setOff] = useState(10);
  if (edit !== undefined) return <ProductEditor item={edit} close={() => setEdit(undefined)}/>;
  const list = products.filter(p => (!cat || p.cat === cat) && (p.id + Object.values(p.name).join(' ')).toLowerCase().includes(q.toLowerCase()));
  const toggle = id => setPicked(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const bulk = change => setProducts(products.map(p => picked.includes(p.id) ? { ...p, ...change(p) } : p));
  const sale = () => { const n = Number(off); if (!(n > 0 && n < 100)) return; bulk(p => { const base = p.oldPrice || p.price; return { oldPrice: base, price: Math.round(base * (1 - n / 100) / 100) * 100 }; }); };
  const allOn = list.length > 0 && list.every(p => picked.includes(p.id));
  const patch = (id, v) => setProducts(products.map(p => p.id === id ? { ...p, ...v } : p));
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_14rem_auto]"><input className="field" placeholder={L('Поиск', 'Qidirish', 'Search')} value={q} onChange={e => { setQ(e.target.value); setPicked([]); }}/>
      <select className="field" value={cat} onChange={e => { setCat(e.target.value); setPicked([]); }}><option value="">{L('Все категории', 'Barcha toifalar', 'All categories')}</option>{Object.entries(CATS).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select>
      <button onClick={() => setEdit(null)} className="btn btn-dark"><Plus size={16}/>{L('Новый товар', 'Yangi mahsulot', 'New product')}</button></div>
    <div className="panel flex flex-wrap items-center gap-2 !p-3 text-sm">
      <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={allOn} onChange={() => setPicked(allOn ? [] : list.map(p => p.id))}/>{L('Выбрать все', 'Hammasini tanlash', 'Select all')} ({picked.length})</label>
      {picked.length > 0 && <>
        <button className="chip" onClick={() => bulk(() => ({ stock: true }))}>{L('В наличии', 'Mavjud', 'In stock')}</button>
        <button className="chip" onClick={() => bulk(() => ({ stock: false }))}>{L('Нет в наличии', 'Mavjud emas', 'Out of stock')}</button>
        <button className="chip" onClick={() => bulk(() => ({ hidden: false }))}>{L('Показать', 'Ko‘rsatish', 'Show')}</button>
        <button className="chip" onClick={() => bulk(() => ({ hidden: true }))}>{L('Скрыть', 'Yashirish', 'Hide')}</button>
        <span className="flex items-center gap-1">−<input className="field !w-20 !py-1" type="number" min="1" max="99" value={off} onChange={e => setOff(e.target.value)} aria-label="%"/>%<button className="chip" onClick={sale}>{L('Сделать скидку', 'Chegirma', 'Apply sale')}</button></span>
        <button className="chip" onClick={() => bulk(p => p.oldPrice ? { price: p.oldPrice, oldPrice: 0 } : {})}>{L('Убрать скидку', 'Chegirmani olib tashlash', 'Remove sale')}</button></>}
    </div>
    {list.map(p => <div key={p.id} className={`panel flex flex-wrap items-center gap-3 !p-3 ${p.hidden ? 'opacity-60' : ''}`}>
      <input type="checkbox" aria-label={p.id} checked={picked.includes(p.id)} onChange={() => toggle(p.id)}/>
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
