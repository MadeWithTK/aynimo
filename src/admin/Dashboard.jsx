import React from 'react';
import { CATS, src } from '../data';
import { useShop, go } from '../store';
import { STATUS } from './shared';

export default function Dashboard() {
  const { L, tx, money, products, orders } = useShop();
  const live = orders.filter(o => o.status !== 'cancel');
  const sum = live.reduce((s, o) => s + o.total, 0);
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const key = d.toLocaleDateString('sv'); return { key, total: live.filter(o => o.date === key).reduce((s, o) => s + o.total, 0) }; });
  const peak = Math.max(1, ...days.map(d => d.total));
  const sold = {};
  live.forEach(o => o.lines?.forEach(l => { sold[l.id] = (sold[l.id] || 0) + l.qty; }));
  const best = Object.entries(sold).sort((a, b) => b[1] - a[1]).map(([id, n]) => [products.find(p => p.id === id), n]).filter(x => x[0]).slice(0, 5);
  const stats = [[L('Сумма заказов', 'Buyurtmalar summasi', 'Order value'), money(sum), 'orders'], [L('Средний чек', 'O‘rtacha chek', 'Average order'), money(live.length ? sum / live.length : 0), 'orders'], [L('Новых заказов', 'Yangi buyurtma', 'New orders'), orders.filter(o => o.status === 'new').length, 'orders'], [L('Нет в наличии', 'Mavjud emas', 'Out of stock'), products.filter(p => !p.stock).length + ' / ' + products.length, 'products']];
  return <div className="space-y-4">
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{stats.map(([n, v, to]) => <button key={n} onClick={() => go('/admin/' + to)} className="panel text-left"><p className="text-xs opacity-60">{n}</p><p className="mt-1 text-xl font-extrabold md:text-2xl">{v}</p></button>)}</div>
    <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <div className="panel"><h3 className="mb-4 text-2xl font-bold">{L('Заказы за 7 дней', '7 kunlik buyurtmalar', 'Last 7 days')}</h3>
        <div className="flex h-48 items-end gap-2">{days.map(d => <div key={d.key} title={money(d.total)} className="flex h-full flex-1 flex-col justify-end gap-1 text-center"><span className="rounded-t-lg bg-gold" style={{ height: d.total ? Math.max(4, d.total / peak * 85) + '%' : '2px' }}/><span className="text-[10px] opacity-60">{d.key.slice(8)}.{d.key.slice(5, 7)}</span></div>)}</div></div>
      <div className="panel space-y-2 text-sm"><h3 className="text-2xl font-bold">{L('Статусы', 'Holatlar', 'Statuses')}</h3>{Object.entries(STATUS).map(([k, n]) => <p key={k} className="flex justify-between"><span>{tx(n)}</span><b>{orders.filter(o => o.status === k).length}</b></p>)}</div>
    </div>
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="panel"><h3 className="mb-3 text-2xl font-bold">{L('Чаще заказывают', 'Ko‘p buyurtma qilinadi', 'Most ordered')}</h3>
        {!best.length && <p className="text-sm opacity-60">{L('Появится после первых заказов', 'Birinchi buyurtmalardan so‘ng chiqadi', 'Appears after the first orders')}</p>}
        {best.map(([p, n]) => <p key={p.id} className="mb-2 flex items-center gap-3 text-sm"><img src={src(p.images[0])} alt="" className="h-12 w-10 rounded object-cover"/><span className="flex-1">{tx(p.name)}</span><b>× {n}</b></p>)}</div>
      <div className="panel"><h3 className="mb-3 text-2xl font-bold">{L('Категории', 'Toifalar', 'Categories')}</h3>{Object.entries(CATS).map(([k, n]) => { const c = products.filter(p => p.cat === k).length; return <div key={k} className="mb-2 flex items-center gap-3 text-sm"><span className="w-36">{tx(n)}</span><span className="h-2 flex-1 rounded bg-black/10"><span className="block h-2 rounded bg-gold" style={{ width: c / Math.max(1, products.length) * 100 + '%' }}/></span><b className="w-6 text-right">{c}</b></div>; })}</div>
    </div>
  </div>;
}
