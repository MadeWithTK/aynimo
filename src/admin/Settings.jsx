import React, { useState } from 'react';
import { Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload, Printer } from 'lucide-react';
import { CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from '../data';
import { useShop } from '../store';
import { STATUS, download, shrink } from './shared';

export default function Settings() {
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
    <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.winter !== false} onChange={e => setF({ ...f, winter: e.target.checked })}/>{L('Зимний режим по умолчанию', 'Standart qishki rejim', 'Winter mode by default')}</label>
    <button className="btn btn-dark w-full">{L('Сохранить', 'Saqlash', 'Save')}</button>
  </form>;
}
