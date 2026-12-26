import React, { useState } from 'react';
import { Pencil, Trash2, Plus, Copy, Eye, EyeOff, X, ChevronLeft, Download, Upload, Printer } from 'lucide-react';
import { CATS, BADGES, SIZES, SEED, DEFAULTS, PHOTOS, src, n3 } from '../data';
import { useShop } from '../store';
import { STATUS, download, shrink } from './shared';

export default function Backup() {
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
