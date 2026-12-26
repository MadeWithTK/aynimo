import React from 'react';
import { useShop } from '../store';

export default function Customers() {
  const { L, money, orders } = useShop();
  const map = {};
  orders.forEach(o => {
    const key = o.phone.replace(/\D/g, '');
    const c = map[key] ||= { name: o.name, phone: o.phone, count: 0, sum: 0, last: o.date };
    c.count++; if (o.status !== 'cancel') c.sum += o.total; if (o.date > c.last) c.last = o.date;
  });
  const list = Object.values(map).sort((a, b) => b.sum - a.sum);
  if (!list.length) return <p className="panel opacity-60">{L('Покупатели появятся после первых заказов', 'Mijozlar birinchi buyurtmadan so‘ng chiqadi', 'Customers appear after the first orders')}</p>;
  return <div className="space-y-2">{list.map(c => <div key={c.phone} className="panel flex flex-wrap items-center gap-3 !p-4 text-sm">
    <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-extrabold text-navy">{c.name[0]?.toUpperCase()}</span>
    <div className="min-w-40 flex-1"><b>{c.name}</b><br/><a href={'tel:' + c.phone.replace(/[^+\d]/g, '')}>{c.phone}</a></div>
    <span>{L('Заказов', 'Buyurtma', 'Orders')}: <b>{c.count}</b></span><b>{money(c.sum)}</b><span className="opacity-60">{c.last}</span>
  </div>)}</div>;
}
