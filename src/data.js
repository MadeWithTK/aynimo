import LOGO from './assets/logo.jpg';
export { LOGO };

// Фото лежат в src/assets/p. В памяти браузера хранится только имя файла, а не сама картинка.
const files = import.meta.glob('./assets/p/*.jpg', { eager: true, import: 'default' });
export const PHOTOS = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.jpg', ''), url]));
export const src = ref => PHOTOS[ref] || ref || LOGO;
const pics = (name, n) => Array.from({ length: n }, (_, i) => `${name}-${i + 1}`);

export const ADMIN = { login: 'salom', pass: '0000' }; // только демо: пароль виден в коде сайта

export const n3 = (ru, uz, en) => ({ ru, uz, en });
export const CATS = {
  outer: n3('Куртки и пальто', 'Kurtka va palto', 'Coats & jackets'),
  suits: n3('Пиджаки', 'Pidjaklar', 'Blazers'),
  knit: n3('Трикотаж', 'Trikotaj', 'Knitwear'),
  pants: n3('Брюки и джинсы', 'Shim va jinsi', 'Trousers & jeans'),
  shoes: n3('Обувь', 'Poyabzal', 'Shoes'),
  acc: n3('Аксессуары', 'Aksessuarlar', 'Accessories'),
};
export const BADGES = { new: n3('Новинка', 'Yangi', 'New'), gift: n3('В подарок', 'Sovg‘aga', 'Gift idea'), hit: n3('Хит', 'Xit', 'Bestseller') };
export const SIZES = { outer: ['S', 'M', 'L', 'XL', 'XXL'], suits: ['46', '48', '50', '52', '54'], knit: ['S', 'M', 'L', 'XL', 'XXL'], pants: ['30', '31', '32', '33', '34', '36'], shoes: ['40', '41', '42', '43', '44'], acc: ['One size'] };

const P = (id, cat, price, badge, images, name, desc) => ({ id, cat, price, badge, images, name, desc, sizes: SIZES[cat], oldPrice: 0, stock: true, hidden: false });
export const SEED = [
  P('A26POW00922', 'outer', 999900, 'hit', pics('coat', 5), n3('Пальто премиум', 'Premium palto', 'Premium overcoat'), n3('Однобортное пальто Aynimo ниже колена со стёганой подкладкой. На фото 5 расцветок.', 'Aynimo brendidan premium palto, ichki qismi qavilgan astarli. Suratda 5 xil rang.', 'Aynimo single-breasted long coat with a quilted lining. 5 colours shown.')),
  P('A26POW00577', 'outer', 879900, 'new', pics('puffer', 4), n3('Куртка со стоячим воротником', 'Stoyka yoqali kurtka', 'Stand-collar puffer jacket'), n3('Стёганая куртка Aynimo с меховым воротником. На фото 4 цвета.', 'Aynimo brendidan mo‘ynali stoyka yoqali kurtka. Suratda 4 xil rang.', 'Quilted Aynimo jacket with a fur collar. 4 colours shown.')),
  P('A26POW00780', 'suits', 999900, 'new', pics('blazer', 4), n3('Пиджак со вставкой', 'Pidjak', 'Layered blazer'), n3('Пиджак Aynimo с воротником-вставкой на молнии. 3 цвета.', 'Aynimo brendidan molniyali ichki yoqali pidjak. 3 xil rang.', 'Aynimo blazer with a zip collar insert. 3 colours.')),
  P('A26POW00487', 'outer', 1499900, '', ['look2-2', 'look2-3', 'look2-1'], n3('Куртка с накладными карманами', 'Cho‘ntakli kurtka', 'Field jacket'), n3('Светлая куртка с тёмным меховым воротником и четырьмя карманами.', 'Mo‘ynali yoqali, to‘rt cho‘ntakli och rangli kurtka.', 'Light jacket with a dark fur collar and four pockets.')),
  P('A26UOW01328', 'outer', 779900, 'new', pics('parka', 3), n3('Куртка с капюшоном', 'Kapyushonli kurtka', 'Hooded winter jacket'), n3('Зимняя куртка с капюшоном из новой коллекции. 3 цвета.', 'Yangi kolleksiyadagi qishki mavsumga mos kurtka. 3 xil rang.', 'Hooded winter jacket from the new collection. 3 colours.')),
  P('A26UOW01313', 'outer', 679900, '', pics('leather', 3), n3('Куртка из кожи с меховым воротником', 'Mo‘ynali koja kurtka', 'Leather jacket with fur collar'), n3('Комбинированная куртка: кожаный перед, трикотажные рукава. 3 цвета.', 'Yangi kolleksiyadagi koja kurtka, yenglari trikotaj. 3 xil rang.', 'Leather front with knit sleeves. 3 colours.')),
  P('A26UOW00632', 'outer', 579900, '', pics('bomber', 4), n3('Ветровка-бомбер', 'Vetrovka', 'Bomber windbreaker'), n3('Лёгкая куртка на каждый день. 3 цвета.', 'Kundalik kiyib yurish uchun vetrovka. 3 xil rang.', 'Light everyday jacket. 3 colours.')),
  P('A26UOW00713', 'knit', 419900, 'gift', pics('cardigan', 4), n3('Кардиган на молнии', 'Molniyali kardigan', 'Zip cardigan'), n3('Фактурный кардиган на молнии на каждый день.', 'Kundalik kiyib yurish uchun kardigan.', 'Textured everyday zip cardigan.')),
  P('A26PCT00551', 'knit', 259900, 'gift', ['look2-3'], n3('Свитер-поло', 'Sviter', 'Zip polo sweater'), n3('Бордовый свитер с воротником и короткой молнией.', 'Yoqali va kalta molniyali to‘q qizil sviter.', 'Burgundy sweater with a collar and short zip.')),
  P('A26PCB00932', 'pants', 419900, '', pics('trousers', 5), n3('Брюки Aynimo', 'Aynimo shimi', 'Aynimo trousers'), n3('Классические брюки Aynimo. 4 цвета.', 'Aynimo brendidan shim. 4 xil rang.', 'Classic Aynimo trousers. 4 colours.')),
  P('A26UCB01269', 'pants', 479900, 'new', pics('jeans', 3), n3('Зимние джинсы', 'Qishki jinsi shim', 'Winter jeans'), n3('Тёмные джинсы на зимний сезон, сделано в Турции.', 'Turkiyada ishlab chiqarilgan qishki mavsumga mos jinsi shim.', 'Dark winter-season jeans made in Turkey.')),
  P('A26PCS00683', 'pants', 999900, '', ['look1-1', 'look1-4'], n3('Костюмные брюки', 'Kostyum-shim', 'Suit trousers'), n3('Брюки из образа дня с пальто.', 'Kun obrazidagi kostyum-shim.', 'Trousers from the look of the day.')),
  P('A26UCB01166', 'pants', 279900, '', ['look2-1', 'look2-4'], n3('Брюки тёмно-синие', 'To‘q ko‘k shim', 'Navy trousers'), n3('Прямые тёмно-синие брюки.', 'To‘q ko‘k rangli shim.', 'Straight navy trousers.')),
  P('A26UFW00913', 'shoes', 679900, 'new', pics('sneaker', 3), n3('Кроссовки на каждый день', 'Kundalik barsovka', 'Everyday sneakers'), n3('Кожа и замша, тёплая подкладка. 3 цвета.', 'Kundalik kiyib yurish uchun barsovka. 3 xil rang.', 'Leather and suede with a warm lining. 3 colours.')),
  P('A26PFW00879', 'shoes', 619900, 'gift', ['mocasin-1'], n3('Мокасины', 'Mokasin', 'Moccasins'), n3('Мокасины Aynimo тёмно-коричневого цвета.', 'Aynimo brendidan to‘q jigarrang mokasin.', 'Dark brown Aynimo moccasins.')),
  P('A26PFW00716', 'shoes', 819900, '', ['look1-4'], n3('Кожаные лоферы', 'Charm oyoq kiyim', 'Leather loafers'), n3('Тёмно-коричневые лоферы.', 'To‘q jigarrang charm oyoq kiyim.', 'Dark brown loafers.')),
  P('C00UFW03279', 'shoes', 679900, '', ['look2-4'], n3('Высокие кроссовки', 'Baland barsovka', 'High-top sneakers'), n3('Бордовые замшевые кроссовки на шнуровке.', 'To‘q qizil zamsh barsovka.', 'Burgundy suede lace-ups.')),
  P('A26UAC01203', 'acc', 99900, 'gift', ['look1-3', 'look1-2'], n3('Шарф тёмно-синий', 'Sharf', 'Navy scarf'), n3('Мягкий шарф, удачная идея для подарка.', 'Yumshoq sharf — sovg‘a uchun ajoyib.', 'A soft scarf that makes an easy gift.')),
];

export const LOOKS = [
  { id: 'classic', images: ['look1-1', 'look1-2', 'look1-3', 'look1-4'], name: n3('Зимняя классика', 'Qishki klassika', 'Winter classic'), items: ['A26POW00922', 'A26PCS00683', 'A26PFW00716', 'A26UAC01203'] },
  { id: 'city', images: ['look2-1', 'look2-2', 'look2-3', 'look2-4'], name: n3('Город', 'Shahar uslubi', 'City casual'), items: ['A26POW00487', 'A26UCB01166', 'A26PCT00551', 'C00UFW03279'] },
];

export const DEFAULTS = {
  banner: n3('Новогодняя коллекция 2026/2027', 'Yangi yil kolleksiyasi 2026/2027', 'New Year collection 2026/2027'),
  code: 'AYNIMO2027', percent: 10, // проверьте условия акции перед запуском
  telegram: 'https://t.me/aynimo_toshkent', hours: '10:00 – 23:00', phone: '',
  stores: ['Toshkent, Qoratosh', 'Toshkent, Park in Mall', 'Samarqand, Samyak', 'Qarshi, Yangi bozor', 'Qarshi, Yashil bozor', 'Buxoro, Kitoblar olami'],
  winter: true, // зимний режим по умолчанию
  delivery: '', // свой текст об условиях доставки и оплаты; пока пусто — покупателя отправляют в Telegram
};
