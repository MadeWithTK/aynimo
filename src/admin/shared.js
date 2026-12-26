import { n3 } from '../data';

export const STATUS = { new: n3('Новый', 'Yangi', 'New'), work: n3('В работе', 'Jarayonda', 'In progress'), done: n3('Выполнен', 'Bajarildi', 'Done'), cancel: n3('Отменён', 'Bekor', 'Cancelled') };

export function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}
// Уменьшаем фото с телефона, чтобы оно поместилось в память браузера

// Уменьшаем фото с телефона, чтобы оно поместилось в память браузера
export function shrink(file) {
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
