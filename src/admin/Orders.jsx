import React, { useState } from 'react';
import { Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload, Printer } from 'lucide-react';
import { CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from '../data';
import { useShop } from '../store';
import { STATUS, download, shrink } from './shared';

export default function Orders() {
  const { L, tx, money, orders, setOrders } = useShop();
  const [filter, setFilter] = useState(''), [q, setQ] = useState(''), [print, setPrint] = useState(null);
  React.useEffect(() => { if (!print) return; window.print(); setPrint(null); }, [print]);
  const csv = () => {
    const cell = v => { let s = String(v ?? ''); if (/^[=@\t\r]|^[+-](?![\d ])/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const keys = ['id', 'date', 'status', 'name', 'phone', 'address', 'items', 'note', 'total'];
    download('orders.csv', '\ufeff' + [keys, ...orders.map(o => keys.map(k => o[k]))].map(r => r.map(cell).join(';')).join('\n'), 'text/csv;charset=utf-8');
  };
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-2"><button className={`chip ${!filter ? 'chip-on' : ''}`} onClick={() => setFilter('')}>{L('Все', 'Barchasi', 'All')}</button>{Object.entries(STATUS).map(([k, n]) => <button key={k} className={`chip ${filter === k ? 'chip-on' : ''}`} onClick={() => setFilter(k)}>{tx(n)}</button>)}
      <button onClick={csv} disabled={!orders.length} className="btn btn-line ml-auto !py-1.5 disabled:opacity-40"><Download size={15}/>Excel (CSV)</button></div>
    <input className="field" placeholder={L('Поиск: имя, телефон, номер', 'Qidirish: ism, telefon, raqam', 'Search: name, phone, number')} value={q} onChange={e => setQ(e.target.value)}/>
    {print && <div className="print-area"><h2>AYNIMO · {print.id}</h2><p>{print.date}</p><p>{print.name} · {print.phone}</p><p>{print.address}</p><p>{print.items}</p><p>{print.note}</p><h3>{money(print.total)}</h3></div>}
    {!orders.length && <p className="panel text-slate-500">{L('Заказов пока нет', 'Buyurtmalar yo‘q', 'No orders yet')}</p>}
    {orders.filter(o => (!filter || o.status === filter) && `${o.id} ${o.name} ${o.phone}`.toLowerCase().includes(q.trim().toLowerCase())).map(o => <div key={o.id} className="panel space-y-1 text-sm">
      <div className="flex items-center gap-2"><b>{o.id}</b><span className="text-slate-500">{o.date}</span>
        <select className="ml-auto rounded-full border border-black/10 px-2 py-1" value={o.status} onChange={e => setOrders(orders.map(x => x.id === o.id ? { ...x, status: e.target.value } : x))}>{Object.entries(STATUS).map(([k, n]) => <option key={k} value={k}>{tx(n)}</option>)}</select>
        <button aria-label="print" onClick={() => setPrint(o)}><Printer size={16}/></button>
        <button aria-label="delete" onClick={() => window.confirm(L('Удалить заказ?', 'O‘chirilsinmi?', 'Delete order?')) && setOrders(orders.filter(x => x.id !== o.id))}><Trash2 size={16}/></button></div>
      <p>{o.name} · <a className="font-bold text-wine" href={'tel:' + o.phone.replace(/[^+\d]/g, '')}>{o.phone}</a></p><p>{o.address}</p><p className="text-slate-600">{o.items}</p>{o.note && <p className="italic">{o.note}</p>}<p className="font-extrabold">{money(o.total)}</p>
    </div>)}
  </div>;
}
