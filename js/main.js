/* SHVETSS — логіка сторінки: каталог, фільтри, обране, кошик, замовлення */
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => n.toLocaleString('uk-UA').replace(/[\xa0,]/g, ' ') + ' ₴';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- іконки ---------- */
const I = {
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  laptop:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M1 20h22"/>',
  head:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="1"/><rect x="17" y="14" width="5" height="7" rx="1"/>',
  drone:'<rect x="9" y="9" width="6" height="6"/><path d="M9 12H5M15 12h4M12 9V5M12 15v4"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="12" cy="20" r="2"/>',
  watch:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4"/>',
  tv:'<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M8 21h8M12 17v4"/>',
  bank:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M13 7l-3 5h4l-3 5"/>',
  speaker:'<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6" r="1"/>',
  gen:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V4h10v3M3 19v2M21 19v2"/><path d="M13 9l-3 5h4l-3 5"/>',
  station:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M9 5V3h6v2M8 10h3M8 14h3"/><path d="M15 9l-2 3h3l-2 3"/>',
  solar:'<path d="M4 4h16l-2 12H6z"/><path d="M4.7 8h14.6M5.3 12h13.4M10 4l-.7 12M14 4l.7 12M12 16v5M8 21h8"/>',
  battery:'<rect x="3" y="7" width="16" height="12" rx="2"/><path d="M19 11h2v4h-2M7 4v3M15 4v3M7 13h4M13 13h2"/>',
  ups:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="7" r="2"/><path d="M9 13h6M9 16h6M9 19h6"/>',
  solder:'<path d="M3 21l7-7"/><path d="M10 14l3-3 4 4-3 3z"/><path d="M15 9l4-4 2 2-4 4"/><path d="M3 16v5h5"/>',
  meter:'<rect x="5" y="2" width="14" height="20" rx="2"/><rect x="8" y="5" width="8" height="5" rx="1"/><circle cx="12" cy="15" r="3"/><path d="M12 15l1.5-1.5"/>',
  screw:'<path d="M14 4l6 6-3 3-6-6z"/><path d="M11 7L4 14l2 2 2 2 7-7"/><path d="M4 20l2-2"/>',
  psu:'<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="7" height="4"/><circle cx="16" cy="10" r="2"/><circle cx="7" cy="16" r="1"/><circle cx="11" cy="16" r="1"/>',
  micro:'<path d="M9 3h4l-1 8H10z"/><path d="M7 21h12M12 11v4M8 15h8a3 3 0 0 0 0-6"/>',
  kit:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
  bath:'<path d="M3 10h18l-2 10H5z"/><path d="M7 14c1-1 2 1 3 0s2 1 3 0 2 1 3 0"/><path d="M8 6c0-2 2-2 2-4M14 6c0-2 2-2 2-4"/>',
  vacuum:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/>',
  coffee:'<path d="M5 8h12v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 2v3M12 2v3"/><path d="M4 22h16"/>',
  heater:'<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M7 5v13M11 5v13M15 5v13M5 18v3M19 18v3"/>',
  air:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9 7h6M9 10h6M9 13h6"/><circle cx="12" cy="18" r="1.5"/>',
  kettle:'<path d="M6 9h11l-1 11H7z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2.5M8 9l1-4h5l1 4M5 22h14"/>',
  pot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M4 12h16M9 5h6M12 5v3"/><circle cx="16" cy="16" r="1"/>'
};
const svg = (k, c = '') => `<svg viewBox="0 0 24 24" class="${c}">${I[k] || I.kit}</svg>`;

/* ---------- категорії ---------- */
const CATS = [
  {id:'gen',     name:'Генератори і станції', icon:'gen'},
  {id:'repair',  name:'Ремонт техніки',       icon:'solder'},
  {id:'home',    name:'Техніка для дому',     icon:'coffee'},
  {id:'phones',  name:'Смартфони',            icon:'phone'},
  {id:'laptops', name:'Ноутбуки і монітори',  icon:'laptop'},
  {id:'audio',   name:'Аудіо',                icon:'head'},
  {id:'gadgets', name:'Гаджети і дрони',      icon:'drone'}
];
const catName = id => (CATS.find(c => c.id === id) || {}).name || '';

/* ---------- товари ----------
   [id, категорія, іконка, назва, ціна, стара ціна, бейдж, відгуків, гарантія (міс), наявність, [характеристики]]  */
const RAW = [
  ['g1','gen','station','Зарядна станція EcoFlow DELTA 2, 1024 Вт·год',38999,44999,'−13%',312,24,'є',['Ємність 1024 Вт·год (LiFePO4)','Вихід 1800 Вт, пік 2700 Вт','Заряд від мережі 0–80% за 50 хв','15 розеток і портів, у т.ч. USB-C 100 Вт']],
  ['g2','gen','station','Зарядна станція Bluetti AC180, 1152 Вт·год',35499,39999,'−11%',187,24,'є',['Ємність 1152 Вт·год (LiFePO4)','Вихід 1800 Вт, режим підсилення 2700 Вт','Функція ДБЖ, перемикання < 20 мс','Заряд від сонячних панелей до 500 Вт']],
  ['g3','gen','gen','Інверторний бензиновий генератор 3,5 кВт з електростартером',27999,31999,'−12%',146,12,'є',['Номінал 3,2 кВт, максимум 3,5 кВт','Чиста синусоїда — безпечно для котла й електроніки','Бак 7 л, до 9 год роботи при 50%','Рівень шуму 58 дБ']],
  ['g4','gen','gen','Бензиновий генератор 7 кВт з АВР і електростартером',33499,null,'ХІТ',98,12,'є',['Номінал 6,5 кВт, максимум 7 кВт','Підтримка блоку автозапуску (АВР)','Мідна обмотка альтернатора','Бак 25 л, колеса для транспортування']],
  ['g5','gen','gen','Дизельний генератор 10 кВт, трифазний, у шумозахисному кожусі',119999,129999,'−8%',34,24,'мало',['Номінал 9 кВт, максимум 10 кВт, 230/400 В','Кожух — 68 дБ на 7 м','Витрата 2,4 л/год при 75%','Контролер з АВР у комплекті']],
  ['g6','gen','solar','Складна сонячна панель 200 Вт для зарядних станцій',8499,9999,'−15%',121,12,'є',['Монокристалічні елементи, ККД до 23%','Роз\'єм MC4, сумісна з EcoFlow і Bluetti','Вага 7,2 кг, підставка-чохол','Захист IP67']],
  ['g7','gen','ups','ДБЖ для котла 1000 ВА з чистою синусоїдою',6299,null,'NEW',203,12,'є',['Потужність 1000 ВА / 800 Вт','Чиста синусоїда, підключення зовнішнього АКБ 12 В','Час перемикання < 10 мс','LCD-дисплей, тихий режим']],
  ['g8','gen','battery','Акумулятор LiFePO4 12 В 100 А·год з BMS',13999,15999,'−12%',88,36,'є',['Понад 4000 циклів заряду','Вбудована BMS з Bluetooth','Для ДБЖ, інверторів і сонячних систем','Вага 11 кг']],

  ['r1','repair','solder','Паяльна станція 2-в-1 з термофеном, 750 Вт',3299,3899,'−15%',264,12,'є',['Паяльник 60 Вт, 200–480 °C','Термофен 700 Вт, 100–500 °C','Цифрова індикація, калібрування','4 насадки і 5 жал у комплекті']],
  ['r2','repair','meter','Цифровий мультиметр True RMS з автодіапазоном',1899,null,'ХІТ',418,12,'є',['Напруга до 1000 В, струм до 10 А','Ємність, частота, температура, діоди','Категорія безпеки CAT III 1000 В','Підсвітка, автовимкнення']],
  ['r3','repair','screw','Прецизійний набір викруток 120 в 1 для ремонту електроніки',899,1199,'−25%',527,12,'є',['98 біт з S2-сталі, магнітна рукоятка','Подовжувач, пінцети, медіатори','Підходить для смартфонів, ноутбуків, консолей','Кейс з магнітною кришкою']],
  ['r4','repair','psu','Лабораторний блок живлення 30 В 10 А з USB',3599,null,null,142,12,'є',['Регулювання 0–30 В / 0–10 А','Точність 0,01 В / 0,001 А','Захист від КЗ і перегріву','Вихід USB 5 В 2 А']],
  ['r5','repair','micro','Цифровий мікроскоп для пайки з екраном 7", 1200x',4299,4999,'−14%',96,12,'мало',['Екран 7" IPS, запис фото і відео','Збільшення до 1200x','Металева стійка, LED-підсвітка','Підключення до ПК через USB']],
  ['r6','repair','kit','Набір для ремонту смартфонів: сепаратор, присоски, лопатки',2499,null,'NEW',73,12,'є',['Нагрівальний сепаратор для дисплеїв','Вакуумні присоски і медіатори','Термостійкий силіконовий килимок','Набір пластикових лопаток']],
  ['r7','repair','bath','Ультразвукова ванна 2 л з підігрівом',2799,3299,'−15%',109,12,'є',['Об\'єм 2 л, нержавіюча сталь','Частота 40 кГц, підігрів до 80 °C','Чищення плат, контактів, деталей','Таймер 1–30 хв']],

  ['h1','home','vacuum','Робот-пилосос з вологим прибиранням і лідаром',12999,15499,'−16%',231,24,'є',['Лідарна навігація, карта приміщень','Всмоктування 5000 Па','Сухе й вологе прибирання','Керування зі смартфона']],
  ['h2','home','coffee','Автоматична кавомашина з капучинатором',17999,19999,'−10%',154,24,'є',['Тиск 15 бар, керамічні жорна','Автоматичне приготування капучино','Регулювання помелу і міцності','Резервуар 1,8 л']],
  ['h3','home','heater','Масляний обігрівач 2 кВт, 9 секцій',2899,null,null,312,24,'є',['3 режими: 800 / 1200 / 2000 Вт','Площа обігріву до 20 м²','Термостат і захист від перекидання','Колеса для переміщення']],
  ['h4','home','air','Очищувач повітря з HEPA H13, до 40 м²',5499,6299,'−13%',87,24,'є',['Фільтр HEPA H13 + вугільний','Датчик якості повітря PM2.5','Нічний режим 24 дБ','Керування з Wi-Fi']],
  ['h5','home','kettle','Електрочайник 1,7 л з контролем температури',1499,1799,'−17%',402,12,'є',['Потужність 2200 Вт','5 режимів температури','Підтримання тепла 30 хв','Колба з нержавіючої сталі']],
  ['h6','home','pot','Мультиварка-скороварка 5 л, 12 програм',3499,null,'NEW',118,12,'є',['Потужність 1000 Вт','12 автоматичних програм','Відкладений старт до 24 год','Чаша з антипригарним покриттям']],

  ['p1','phones','phone','Смартфон Samsung Galaxy S25 Ultra 256 ГБ Titanium Black',52999,57999,'−8%',128,12,'є',['Екран 6,9" Dynamic AMOLED 120 Гц','Камера 200 Мп, зум 5x','Акумулятор 5000 мА·год','Стилус S Pen у комплекті']],
  ['p2','phones','phone','Смартфон Xiaomi Redmi Note 14 Pro 8/256 ГБ',13999,15499,'−10%',356,12,'є',['Екран 6,67" AMOLED 120 Гц','Камера 200 Мп з OIS','Акумулятор 5110 мА·год, 45 Вт','Захист IP68']],
  ['l1','laptops','laptop','Ноутбук Apple MacBook Air 13" M4 16/512 ГБ',58499,null,'NEW',64,12,'є',['Чип Apple M4','16 ГБ пам\'яті, SSD 512 ГБ','Екран Liquid Retina 13,6"','До 18 год роботи']],
  ['l2','laptops','tv','Монітор 27" QHD 165 Гц IPS',9799,11499,'−15%',156,36,'є',['Роздільність 2560×1440','IPS, 1 мс, 165 Гц','HDMI 2.0 + DisplayPort','Регулювання висоти']],
  ['a1','audio','head','Навушники Sony WH-1000XM6 Black',13499,17999,'−25%',211,12,'є',['Активне шумозаглушення','До 30 год роботи','Мультипідключення двох пристроїв','Швидкий заряд: 3 хв = 3 год']],
  ['a2','audio','speaker','Портативна колонка JBL Charge 6',6999,null,null,98,12,'є',['Потужність 45 Вт','Захист IP68','До 24 год роботи','Функція павербанка']],
  ['d1','gadgets','drone','Квадрокоптер DJI Mini 4 Pro Fly More Combo',41999,44999,'−7%',87,12,'мало',['Вага до 249 г','Відео 4K/60 HDR','Всенаправлене уникнення перешкод','3 акумулятори в комплекті']],
  ['d2','gadgets','watch','Смарт-годинник Apple Watch Series 11 45 мм',19999,null,'NEW',42,12,'є',['Always-On Retina дисплей','ЕКГ, пульс, кисень у крові','GPS, водозахист 50 м','До 24 год роботи']],
  ['d3','gadgets','bank','Павербанк 30000 мА·год 65 Вт PD',2199,2799,'−21%',340,12,'є',['Ємність 30000 мА·год','Швидкий заряд PD 65 Вт — живить ноутбук','3 виходи: 2×USB-C, USB-A','Цифровий індикатор заряду']]
];
const P = RAW.map(([id,cat,icon,title,price,old,badge,rev,war,stock,specs], i) => ({id,cat,icon,title,price,old,badge,rev,war,stock,specs,pop:i}));
const byId = id => P.find(p => p.id === id);

/* ---------- стан ---------- */
let cart = store.get('shv_cart', {});   // {id: qty}
let favs = store.get('shv_favs', []);
let state = {cat:'all', q:'', sort:'pop'};
const save = () => { store.set('shv_cart', cart); store.set('shv_favs', favs); counters(); };

/* ---------- каталог ---------- */
const cnt = id => P.filter(p => p.cat === id).length;
$('#cats').innerHTML = CATS.map(c => `<a href="#hits" class="cat" data-cat="${c.id}"><div class="ic">${svg(c.icon)}</div><span>${c.name}</span><small>${cnt(c.id)} товарів</small></a>`).join('');
$('#menuList').innerHTML = `<a href="#hits" data-cat="all">Усі товари</a>` + CATS.map(c => `<a href="#hits" data-cat="${c.id}">${c.name}</a>`).join('') + `<a href="#hits" data-cat="sale">Зі знижкою</a>`;
$('#footCats').innerHTML = CATS.map(c => `<li><a href="#hits" data-cat="${c.id}">${c.name}</a></li>`).join('');
$('#chips').innerHTML = [['all','Усі'],...CATS.map(c => [c.id,c.name]),['sale','Зі знижкою'],['fav','Обране ♥']].map(([id,n]) => `<button class="chip" data-cat="${id}">${n}</button>`).join('');

function card(p) {
  const fav = favs.includes(p.id);
  return `<div class="prod" data-id="${p.id}">
  ${p.badge ? `<div class="badge ${p.badge === 'NEW' ? 'new' : ''}">${p.badge}</div>` : ''}
  <button class="fav ${fav ? 'on' : ''}" data-fav="${p.id}" aria-label="В обране"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/></svg></button>
  <div class="pimg">${svg(p.icon)}</div>
  <h3>${esc(p.title)}</h3>
  <div class="spec">${esc(p.specs[0])}</div>
  <div class="stars">★★★★★ <span>(${p.rev})</span></div>
  <div class="stock ${p.stock === 'мало' ? 'low' : ''}">${p.stock === 'мало' ? '● Закінчується' : '● В наявності'}</div>
  <div class="price-row"><div>${p.old ? `<div class="old">${money(p.old)}</div>` : ''}<div class="price">${money(p.price)}</div></div>
  <button class="cart ${cart[p.id] ? 'added' : ''}" data-add="${p.id}" aria-label="В кошик"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/></svg></button></div>
</div>`;
}

function render() {
  const q = state.q.trim().toLowerCase();
  let list = P.filter(p =>
    state.cat === 'all' ? true :
    state.cat === 'sale' ? !!p.old :
    state.cat === 'fav' ? favs.includes(p.id) : p.cat === state.cat);
  if (q) list = P.filter(p => (p.title + ' ' + catName(p.cat) + ' ' + p.specs.join(' ')).toLowerCase().includes(q));
  const s = state.sort;
  list.sort((a, b) => s === 'cheap' ? a.price - b.price : s === 'exp' ? b.price - a.price : s === 'sale' ? (b.old ? (b.old - b.price) / b.old : 0) - (a.old ? (a.old - a.price) / a.old : 0) : a.pop - b.pop);
  $('#prods').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
  $('#hitsTitle').textContent = q ? `Пошук: «${state.q}» — ${list.length}` :
    state.cat === 'all' ? 'Усі товари' : state.cat === 'sale' ? 'Товари зі знижкою' : state.cat === 'fav' ? 'Обране' : catName(state.cat);
  $$('.chip,.cat').forEach(el => el.classList.toggle('on', !q && el.dataset.cat === state.cat));
}

function setCat(cat, scroll = true) {
  state.cat = cat; state.q = ''; $('#q').value = '';
  render(); $('#menu').classList.remove('open');
  if (scroll) $('#hits').scrollIntoView({behavior:'smooth'});
}

/* ---------- лічильники, тости ---------- */
function counters() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  $('#cartCount').textContent = n || ''; $('#favCount').textContent = favs.length || '';
}
let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); }

/* ---------- обране ---------- */
function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  save(); toast(favs.includes(id) ? '♥ Додано в обране' : 'Прибрано з обраного');
  if (state.cat === 'fav') render(); else $$(`[data-fav="${id}"]`).forEach(b => b.classList.toggle('on', favs.includes(id)));
}

/* ---------- кошик ---------- */
function add(id, open) {
  cart[id] = (cart[id] || 0) + 1; save();
  $$(`[data-add="${id}"]`).forEach(b => b.classList.add('added'));
  toast('✓ Додано в кошик: ' + byId(id).title.slice(0, 40) + '…');
  if (open) openCart();
}
const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);
function drawCart() {
  const ids = Object.keys(cart).filter(byId);
  $('#dTitle').textContent = `Кошик${ids.length ? ' (' + Object.values(cart).reduce((a, b) => a + b, 0) + ')' : ''}`;
  if (!ids.length) {
    $('#dBody').innerHTML = `<div class="dempty"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/></svg><p>Кошик порожній</p></div>`;
    $('#dFoot').innerHTML = `<a href="#hits" class="btn" data-cat="all">Перейти до товарів</a>`;
    return;
  }
  $('#dBody').innerHTML = ids.map(id => { const p = byId(id); return `<div class="ci"><div class="th">${svg(p.icon)}</div>
    <div><p>${esc(p.title)}</p><div class="pr">${money(p.price * cart[id])}</div><button class="rm" data-rm="${id}">Видалити</button></div>
    <div class="qty"><button data-dec="${id}" aria-label="Менше">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Більше">+</button></div></div>`; }).join('');
  const t = total();
  $('#dFoot').innerHTML = `<div class="total"><span>Разом</span><b>${money(t)}</b></div>
    <div class="note">${t >= 3000 ? '✓ Безкоштовна доставка' : 'До безкоштовної доставки ще ' + money(3000 - t)}</div>
    <button class="btn" id="checkout">Оформити замовлення</button>`;
}
function openCart() { drawCart(); $('#drawer').classList.add('on'); $('#overlay').classList.add('on'); document.body.classList.add('lock'); }
function closeAll() { $('#drawer').classList.remove('on'); $('#overlay').classList.remove('on'); $('#modal').classList.remove('on'); document.body.classList.remove('lock'); }

/* ---------- модальні вікна ---------- */
function modal(html) { $('#mBody').innerHTML = html; $('#modal').classList.add('on'); document.body.classList.add('lock'); }
function showProduct(id) {
  const p = byId(id);
  modal(`<div class="pv"><div class="pimg">${svg(p.icon)}</div><div>
    <div class="tag">${catName(p.cat)}</div><h3>${esc(p.title)}</h3>
    <div class="stars">★★★★★ <span>(${p.rev} відгуків)</span></div>
    <ul>${p.specs.map(s => `<li>${esc(s)}</li>`).join('')}<li>Гарантія: ${p.war} міс.</li></ul>
    ${p.old ? `<div class="old">${money(p.old)}</div>` : ''}<div class="price">${money(p.price)}</div>
    <div class="row"><button class="btn" data-add="${p.id}">У кошик</button><button class="btn ghost" data-buy="${p.id}">Купити зараз</button></div>
    <div class="row"><button class="btn ghost" data-fav="${p.id}">${favs.includes(p.id) ? '♥ В обраному' : '♡ В обране'}</button></div>
  </div></div>`);
}
function checkout() {
  const ids = Object.keys(cart).filter(byId); if (!ids.length) return;
  $('#drawer').classList.remove('on'); $('#overlay').classList.remove('on');
  modal(`<h3 class="t">Оформлення замовлення</h3>
  <div class="sum">${ids.map(id => `${esc(byId(id).title)} × ${cart[id]}`).join('<br>')}<br><br>Разом: <b>${money(total())}</b></div>
  <form id="orderForm">
    <input required name="name" placeholder="Прізвище та ім'я">
    <input required name="phone" type="tel" placeholder="Телефон" pattern="[0-9+()\\s-]{10,}">
    <input name="city" required placeholder="Місто та відділення Нової Пошти">
    <div class="radios"><label><input type="radio" name="pay" value="cod" checked>Оплата при отриманні</label><label><input type="radio" name="pay" value="card">Карткою онлайн</label><label><input type="radio" name="pay" value="inv">Рахунок для ФОП / юрособи</label></div>
    <textarea name="msg" rows="2" placeholder="Коментар до замовлення"></textarea>
    <button class="btn">Підтвердити замовлення</button>
  </form>`);
}

/* ---------- калькулятор потужності ---------- */
const APPL = [['Холодильник',300],['Газовий котел + насос',150],['Освітлення (LED)',100],['Роутер і зарядки',50],['Телевізор',120],['Ноутбук',90],['Мікрохвильовка',1200],['Електрочайник',2000],['Бойлер',2000],['Насос свердловини',1100]];
$('#calcList').innerHTML = APPL.map(([n, w], i) => `<label><span><input type="checkbox" data-w="${w}" id="ap${i}">${n}</span><span>${w} Вт</span></label>`).join('');
function calc() {
  const w = $$('#calcList input:checked').reduce((s, i) => s + +i.dataset.w, 0);
  const need = Math.ceil(w * 1.25 / 100) * 100;
  $('#calcW').textContent = (w ? need : 0).toLocaleString('uk-UA') + ' Вт';
  $('#calcHint').innerHTML = !w ? 'Оберіть прилади, що працюватимуть одночасно' :
    need <= 1800 ? 'Підійде зарядна станція на 1800 Вт або інверторний генератор. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    need <= 3200 ? 'Рекомендуємо інверторний генератор 3,5 кВт. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    need <= 6500 ? 'Рекомендуємо бензиновий генератор 7 кВт з АВР. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    'Потрібен дизельний генератор 10 кВт або більше. <a href="#contacts">Отримати консультацію →</a>';
}
$('#calcList').addEventListener('change', calc); calc();

/* ---------- FAQ ---------- */
const FAQ = [
  ['Як швидко ви відправляєте замовлення?','Замовлення, оформлені до 17:00, відправляємо того ж дня. Доставка Новою Поштою зазвичай займає 1–3 дні.'],
  ['Чи можна оглянути товар перед оплатою?','Так. При оплаті при отриманні ви можете оглянути товар у відділенні й відмовитися, якщо щось не так.'],
  ['Яка гарантія на генератори та зарядні станції?','Від 12 до 24 місяців офіційної гарантії залежно від моделі. Строк вказаний у картці кожного товару.'],
  ['Чи працюєте ви з ФОП і юридичними особами?','Так, виставляємо рахунок, надаємо видаткову накладну. Оберіть «Рахунок для ФОП / юрособи» під час оформлення.'],
  ['Що обрати: генератор чи зарядну станцію?','Для квартири й нетривалих відключень — зарядну станцію: вона тиха й працює в приміщенні. Для будинку й тривалих відключень — генератор. Скористайтеся калькулятором вище або напишіть нам.'],
  ['Чи можна повернути товар?','Так, протягом 14 днів, якщо він не був у використанні та збережено комплектацію й упаковку.']
];
$('#faqList').innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- події ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const c = t.closest('[data-cat]'); if (c) { e.preventDefault(); closeAll(); setCat(c.dataset.cat); return; }
  const f = t.closest('[data-fav]'); if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); if ($('#modal').classList.contains('on')) showProduct(f.dataset.fav); return; }
  const a = t.closest('[data-add]'); if (a) { e.stopPropagation(); add(a.dataset.add); return; }
  const b = t.closest('[data-buy]'); if (b) { if (!cart[b.dataset.buy]) cart[b.dataset.buy] = 1; save(); checkout(); return; }
  const inc = t.closest('[data-inc]'); if (inc) { cart[inc.dataset.inc]++; save(); drawCart(); return; }
  const dec = t.closest('[data-dec]'); if (dec) { const id = dec.dataset.dec; if (--cart[id] < 1) delete cart[id]; save(); drawCart(); render(); return; }
  const rm = t.closest('[data-rm]'); if (rm) { delete cart[rm.dataset.rm]; save(); drawCart(); render(); return; }
  if (t.closest('#checkout')) { checkout(); return; }
  const pr = t.closest('.prod'); if (pr) { showProduct(pr.dataset.id); return; }
});
$('#cartBtn').addEventListener('click', e => { e.preventDefault(); openCart(); });
$('#favBtn').addEventListener('click', e => { e.preventDefault(); if (!favs.length) { toast('Обране порожнє — натисніть ♡ на товарі'); return; } setCat('fav'); });
$('#catBtn').addEventListener('click', () => $('#menu').classList.toggle('open'));
$('#dClose').addEventListener('click', closeAll);
$('#mClose').addEventListener('click', closeAll);
$('#overlay').addEventListener('click', closeAll);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeAll(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
$('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); state.q = $('#q').value; render(); $('#hits').scrollIntoView({behavior:'smooth'}); });

document.addEventListener('submit', e => {
  if (e.target.id === 'orderForm') {
    e.preventDefault();
    const n = 'SH-' + String(Date.now()).slice(-6);
    cart = {}; save(); render();
    $('#mBody').innerHTML = `<div class="ok"><div class="big">✓</div><h3>Замовлення ${n} прийнято</h3><p>Менеджер зателефонує вам протягом 15 хвилин у робочий час, щоб підтвердити замовлення.</p><button class="btn" id="okClose">Продовжити покупки</button></div>`;
    $('#okClose').addEventListener('click', closeAll);
  }
  if (e.target.id === 'callForm') {
    e.preventDefault();
    e.target.innerHTML = '<p class="acc" style="font-weight:600">✓ Дякуємо! Ми зателефонуємо найближчим часом.</p>';
  }
});

$('#y').textContent = new Date().getFullYear();
counters(); render();
})();
