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
  pot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M4 12h16M9 5h6M12 5v3"/><circle cx="16" cy="16" r="1"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="1"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  antenna:'<path d="M12 10v12M8 22h8"/><circle cx="12" cy="8" r="2"/><path d="M7.8 3.8a6 6 0 0 0 0 8.4M16.2 3.8a6 6 0 0 1 0 8.4"/>',
  cam:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10l5-3v10l-5-3"/><circle cx="9.5" cy="12" r="2.5"/>',
  wire:'<path d="M3 17c4 0 4-10 9-10s5 10 9 10"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="17" r="1.5"/>',
  plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
  flame:'<path d="M12 22c4 0 7-3 7-7 0-5-5-8-5-13-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 8 0 5 3 9 7 9z"/>',
  cyl:'<rect x="7" y="6" width="10" height="16" rx="4"/><path d="M10 6V3h4v3M9 2h6"/>',
  router:'<rect x="2" y="13" width="20" height="7" rx="2"/><path d="M6 17h1M10 17h1M7 13l-2-8M17 13l2-8"/>',
  dish:'<path d="M4 10a8 8 0 0 0 10 10z"/><path d="M9 15l6-6M15 9l2-2"/><circle cx="18" cy="6" r="1.5"/><path d="M8 20l-2 2"/>',
  gauge:'<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M8 21h8"/>',
  fuse:'<rect x="3" y="9" width="18" height="6" rx="2"/><path d="M7 9v6M17 9v6M7 12h10"/>',
  cap:'<rect x="8" y="3" width="8" height="14" rx="3"/><path d="M10 17v4M14 17v4M8 7h8"/>'
};
const svg = (k, c = '') => `<svg viewBox="0 0 24 24" class="${c}">${I[k] || I.kit}</svg>`;

/* ---------- категорії ---------- */
const CATS = [
  {id:'gen',     name:'Генератори і живлення', icon:'gen'},
  {id:'fpv',     name:'FPV і робототехніка',   icon:'chip'},
  {id:'comms',   name:'Зв\'язок і Starlink',   icon:'dish'},
  {id:'cable',   name:'Кабелі і роз\'єми',     icon:'plug'},
  {id:'repair',  name:'Ремонт і пайка',        icon:'solder'},
  {id:'weld',    name:'Зварювання',            icon:'flame'},
  {id:'home',    name:'Техніка для дому',      icon:'coffee'},
  {id:'phones',  name:'Смартфони',             icon:'phone'},
  {id:'laptops', name:'Ноутбуки і монітори',   icon:'laptop'},
  {id:'audio',   name:'Аудіо',                 icon:'head'},
  {id:'gadgets', name:'Гаджети і дрони',       icon:'drone'}
];
const catName = id => (CATS.find(c => c.id === id) || {}).name || '';

/* ---------- товари ----------
   [id, категорія, іконка, назва, ціна, стара ціна, бейдж, відгуків, гарантія (міс), наявність, [характеристики]]  */
const RAW = [
  ['g3','gen','gen','Інверторний бензиновий генератор 3,5 кВт з електростартером',27999,31999,'−12%',146,12,'є',['Номінал 3,2 кВт, максимум 3,5 кВт','Чиста синусоїда — безпечно для котла й електроніки','Бак 7 л, до 9 год роботи при 50%','Рівень шуму 58 дБ']],
  ['g4','gen','gen','Бензиновий генератор 7 кВт з АВР і електростартером',33499,null,'ХІТ',98,12,'є',['Номінал 6,5 кВт, максимум 7 кВт','Підтримка блоку автозапуску (АВР)','Мідна обмотка альтернатора','Бак 25 л, колеса для транспортування']],
  ['g5','gen','gen','Дизельний генератор 10 кВт, трифазний, у шумозахисному кожусі',119999,129999,'−8%',34,24,'мало',['Номінал 9 кВт, максимум 10 кВт, 230/400 В','Кожух — 68 дБ на 7 м','Витрата 2,4 л/год при 75%','Контролер з АВР у комплекті']],
  ['g6','gen','solar','Складна сонячна панель 200 Вт',8499,9999,'−15%',121,12,'є',['Монокристалічні елементи, ККД до 23%','Роз\'єм MC4','Вага 7,2 кг, підставка-чохол','Захист IP67']],
  ['g7','gen','ups','ДБЖ для котла 1000 ВА з чистою синусоїдою',6299,null,'NEW',203,12,'є',['Потужність 1000 ВА / 800 Вт','Чиста синусоїда, підключення зовнішнього АКБ 12 В','Час перемикання < 10 мс','LCD-дисплей, тихий режим']],
  ['g8','gen','battery','Акумулятор LiFePO4 12 В 100 А·год з BMS',13999,15999,'−12%',88,36,'є',['Понад 4000 циклів заряду','Вбудована BMS з Bluetooth','Для ДБЖ, інверторів і сонячних систем','Вага 11 кг']],

  ['pix','fpv','chip','Польотний контролер Pixhawk 2.4.8',5619,null,'ХІТ',57,6,'є',['Процесор STM32F427, 32 біти','Прошивки ArduPilot і PX4','Для дронів, наземних роботів і човнів','Порти UART, I2C, CAN, PWM-виходи']],
  ['vesc','fpv','chip','Контролер двигуна VESC Flipsky 75100 SC, 75 В 100 А',4579,null,'NEW',41,6,'є',['Напруга до 75 В (до 16S)','Тривалий струм 100 А','Прошивка VESC, налаштування через VESC Tool','Для електроприводів роботів і транспорту']],
  ['rx','fpv','antenna','FPV приймач Happymodel ES900 Dual RX ELRS 868/915 МГц',1339,null,null,63,6,'є',['Протокол ExpressLRS','Діапазон 868/915 МГц','Dual RX — дві антени для надійного зв\'язку','Мала вага, вихід CRSF']],
  ['etx','fpv','antenna','Модуль передавача Emax Aeris Link TX 915 МГц 2 Вт',3499,null,null,29,6,'є',['Протокол ExpressLRS 915 МГц','Потужність до 2 Вт','Для пультів з відсіком JR/Nano','Дальній зв\'язок для FPV і наземних платформ']],
  ['tx12','fpv','antenna','Пульт RadioMaster TX12 MK II EdgeTX ELRS',7939,null,'ХІТ',88,6,'є',['Прошивка EdgeTX','Вбудований модуль ExpressLRS','16 каналів, холлівські стіки','Живлення від акумуляторів 18650']],
  ['vtx','fpv','antenna','FPV відеопередавач Foxeer Reaper Infinity 4.9/6G 10 Вт, 80 каналів',8299,null,'NEW',17,6,'мало',['Діапазон 4,9–6 ГГц, 80 каналів','Потужність до 10 Вт','Активне охолодження','Для далекобійних FPV і наземних роботів']],
  ['fpvcam','fpv','cam','FPV камера Caddx Ratel PRO 1500TVL',2119,null,null,72,6,'є',['Роздільність 1500TVL','Добре бачить при слабкому освітленні','Формат 19 мм','Аналоговий відеовихід']],
  ['ipcam','fpv','cam','Модуль IP-камери GK7205V300 + Sony IMX335, Ethernet, 12 В',3439,null,null,24,6,'є',['Сенсор Sony IMX335, 5 Мп','Процесор Goke GK7205V300','Вихід Ethernet, живлення 12 В','Для вбудовування в корпуси і роботів']],
  ['bms','fpv','chip','Smart BMS JK-B1A20S15P, 7–20S 150 А, активний балансир 1 А',3719,null,null,46,12,'є',['Для збірок Li-ion і LiFePO4 від 7S до 20S','Тривалий струм 150 А','Активне балансування 1 А','Моніторинг зі смартфона через Bluetooth']],
  ['pm','fpv','chip','Модуль живлення Power Module PRO 2S–12S, BEC 5,2 В, XT60, для Pixhawk',799,null,null,38,6,'є',['Вхід 2S–12S','BEC 5,2 В для польотного контролера','Датчик струму й напруги','Роз\'єми XT60']],
  ['dcdc','fpv','chip','Понижувальний DC-DC перетворювач 36–72 В → 12 В 10 А',609,null,null,52,6,'є',['Вхід 36–72 В','Вихід 12 В, до 10 А','Для живлення авіоніки від тягової батареї','Захист від перегріву і КЗ']],
  ['sw','fpv','chip','Керований вимикач Remote Control Electronic Switch 30 А, 3,7–27 В',549,null,null,19,6,'є',['Напруга 3,7–27 В','Струм до 30 А','Вмикання з пульта через PWM-канал','Для фар, насосів і периферії']],
  ['relay','fpv','chip','Реле Smart Systems COM-01, 12 В 6 А',289,null,null,33,6,'є',['Котушка 12 В','Комутований струм до 6 А','Для керування фарами й навантаженням','Компактний корпус']],
  ['volt','fpv','gauge','Вольтметр CVM-22mm-60VDC, 5–60 В, круглий, зелений',159,null,null,27,6,'є',['Діапазон 5–60 В','Монтаж в отвір 22 мм','Зелена індикація','Для щитків і корпусів роботів']],
  ['ir','fpv','cam','ІЧ-прожектор ESCAM 460, 4 LED, 60°, до 50 м',1119,null,null,21,6,'є',['4 інфрачервоні світлодіоди','Кут освітлення 60°','Дальність до 50 м','Підсвітка для нічних камер']],
  ['anl','fpv','fuse','Запобіжник ANL 130 А під болт M8',119,null,null,44,6,'є',['Номінал 130 А','Кріплення під болт M8','Для АКБ, сонячних систем і силових ліній','Захист від короткого замикання']],
  ['cap63','fpv','cap','Конденсатор Panasonic FC 1000 мкФ 63 В Low ESR',100,null,null,15,6,'є',['Ємність 1000 мкФ, 63 В','Низький ESR','Серія FC (EEUFC1J102)','Для фільтрації живлення контролерів']],
  ['cap35','fpv','cap','Конденсатор Panasonic FM 1000 мкФ 35 В Low ESR',35,null,null,12,6,'є',['Ємність 1000 мкФ, 35 В','Низький ESR','Серія FM','Для ESC і DC-DC перетворювачів']],

  ['star','comms','dish','Starlink Standard — комплект супутникового інтернету',31879,null,'ХІТ',63,12,'мало',['Антена з автоматичним наведенням','Роутер Wi-Fi у комплекті','Кабель і підставка','Для дому, офісу й польових умов']],
  ['starmini','comms','dish','Starlink Mini — компактний супутниковий термінал',25999,null,'NEW',48,12,'є',['Вбудований Wi-Fi роутер','Живлення 12–48 В, працює від павербанка','Вага близько 1,1 кг','Для авто, походів і мобільних платформ']],
  ['rut','comms','router','Промисловий LTE-роутер Teltonika RUT951',12879,null,null,22,24,'є',['LTE Cat 4, дві SIM-картки','Wi-Fi, 4 порти Ethernet','Віддалене керування через RMS','Металевий корпус, живлення 9–30 В']],
  ['sma','comms','antenna','Перехідник pigtail SMA-KF – MMCX-JW, RG316, 10 см, кутовий',109,null,null,31,6,'є',['Кабель RG316','Роз\'єми SMA-KF і MMCX-JW (кутовий)','Довжина 10 см','Для VTX і антен']],

  ['w12','cable','wire','Силіконовий провід 12AWG (3,5 мм²), 30 А, 1 м',119,null,null,94,6,'є',['Переріз 3,5 мм², струм до 30 А','Силіконова ізоляція, гнучкий','Кольори: червоний, чорний','Ціна за 1 метр']],
  ['w16','cable','wire','Силіконовий провід 16AWG (1,3 мм²), 1 м',50,null,null,36,6,'є',['Переріз 1,3 мм²','Силіконова ізоляція','Червоний','Ціна за 1 метр']],
  ['w18','cable','wire','Силіконовий провід 18AWG (0,82 мм²), багатожильний, 1 м',35,null,null,41,6,'є',['Переріз 0,82 мм²','Багатожильний, гнучкий','Чорний','Ціна за 1 метр']],
  ['w8','cable','wire','Мідний провід 8AWG (8,37 мм²), 80 А, силіконова ізоляція, 1 м',249,null,null,18,6,'є',['Переріз 8,37 мм², до 80 А','Мідь, силіконова ізоляція','Червоний','Для силових ліній АКБ']],
  ['w4','cable','wire','Мідний провід 4AWG (25 мм²), 180 А, силіконова ізоляція, 1 м',739,null,null,11,6,'є',['Переріз 25 мм², до 180 А','Мідь, силіконова ізоляція','Чорний','Для тягових батарей і інверторів']],
  ['liyy','cable','wire','Кабель LiYY 6×0,25 мм², 300 В, 1 м',109,null,null,14,6,'є',['6 жил по 0,25 мм²','Мідний тросик, неекранований','Напруга до 300 В','Для сигнальних ліній і датчиків']],
  ['xt90m','cable','plug','Роз\'єм XT90E-M (тато) на корпус, Amass, до 90 А',95,null,null,26,6,'є',['Струм до 90 А','Монтаж на корпус','Оригінал Amass','Для силового підключення АКБ']],
  ['xt90s','cable','plug','Роз\'єм XT90S-F (мама) анти-іскра, з заглушкою, Amass',159,null,null,32,6,'є',['Струм до 90 А','Захист від іскріння при підключенні','Заглушка в комплекті','Оригінал Amass']],
  ['xt60be','cable','plug','Роз\'єм XT60BE-M (тато) на панель, з заглушкою, Amass',100,null,null,23,6,'є',['Струм до 60 А','Монтаж на панель','Заглушка в комплекті','Оригінал Amass']],
  ['xt60h','cable','plug','Роз\'єм XT60H-F (мама) з заглушкою, Amass, 65 А',40,null,null,57,6,'є',['Струм до 65 А','Жовтий корпус із заглушкою','Оригінал Amass','Для батарей і регуляторів']],
  ['mr30','cable','plug','Роз\'єм MR30 3 pin, пара тато-мама, Amass, до 15 А',85,null,null,19,6,'є',['3 контакти','Струм 15 А (до 30 А пікового)','Пара тато-мама із заглушками','Для моторів і периферії']],
  ['hs','cable','wire','Термоусадка з клеєм W-1SB 30/10 мм, чорна, 20 шт по 1 м',169,null,null,28,6,'є',['Діаметр 30 мм → 10 мм (3:1)','З клейовим шаром','20 відрізків по 1 м','Для герметизації з\'єднань']],
  ['hs64','cable','wire','Термоусадка з клеєм W-1SB 6,4 мм, 1 м',55,null,null,47,6,'є',['Діаметр 6,4 мм','З клейовим шаром','Прозора або червона','Ціна за 1 метр']],
  ['ties','cable','wire','Стяжки нейлонові 400×8 мм, чорні, 100 шт',279,null,null,39,6,'є',['Розмір 400×8 мм','Нейлон, чорні','Упаковка 100 шт','Для джгутів і кріплення']],
  ['tiemount','cable','wire','Площадки під стяжку 25×25 мм на липучці, 50 шт',189,null,null,22,6,'є',['Розмір 25×25 мм','Клейова основа','Упаковка 50 шт','Для акуратного укладання проводів']],

  ['r1','repair','solder','Паяльна станція 2-в-1 з термофеном, 750 Вт',3299,3899,'−15%',264,12,'є',['Паяльник 60 Вт, 200–480 °C','Термофен 700 Вт, 100–500 °C','Цифрова індикація, калібрування','4 насадки і 5 жал у комплекті']],
  ['r2','repair','meter','Цифровий мультиметр True RMS з автодіапазоном',1899,null,'ХІТ',418,12,'є',['Напруга до 1000 В, струм до 10 А','Ємність, частота, температура, діоди','Категорія безпеки CAT III 1000 В','Підсвітка, автовимкнення']],
  ['solder','repair','solder','Припій Sn60Pb40, 1 мм, 100 г, з флюсом 2,5%',649,null,null,73,6,'є',['Сплав Sn60Pb40, плавлення 183 °C','Діаметр 1 мм','Флюс Cynel 2,5% усередині','Котушка 100 г']],
  ['paste','repair','solder','Паяльна паста JTX-183, 50 г, 183 °C',459,null,'NEW',29,6,'є',['Температура плавлення 183 °C','Об\'єм 50 г','Для SMD-монтажу й ремонту плат','Наноситься шприцом або трафаретом']],
  ['hh','repair','micro','«Третя рука» з лупою ZD-11M-2 Zhongdi',1079,null,null,34,12,'є',['Лупа з підсвіткою','Два затискачі-крокодили','Важка стійка','Для пайки дрібних деталей']],
  ['hhflex','repair','screw','Гнучкі магнітні тримачі «третя рука» 12,5 см',100,null,null,61,6,'є',['Довжина 12,5 см','Магнітна основа','Гнучка сегментна ніжка','Ціна за 1 шт']],
  ['r3','repair','screw','Прецизійний набір викруток 120 в 1 для ремонту електроніки',899,1199,'−25%',527,12,'є',['98 біт з S2-сталі, магнітна рукоятка','Подовжувач, пінцети, медіатори','Підходить для смартфонів, ноутбуків, консолей','Кейс з магнітною кришкою']],
  ['r4','repair','psu','Лабораторний блок живлення 30 В 10 А з USB',3599,null,null,142,12,'є',['Регулювання 0–30 В / 0–10 А','Точність 0,01 В / 0,001 А','Захист від КЗ і перегріву','Вихід USB 5 В 2 А']],
  ['r5','repair','micro','Цифровий мікроскоп для пайки з екраном 7", 1200x',4299,4999,'−14%',96,12,'мало',['Екран 7" IPS, запис фото і відео','Збільшення до 1200x','Металева стійка, LED-підсвітка','Підключення до ПК через USB']],
  ['r6','repair','kit','Набір для ремонту смартфонів: сепаратор, присоски, лопатки',2499,null,'NEW',73,12,'є',['Нагрівальний сепаратор для дисплеїв','Вакуумні присоски і медіатори','Термостійкий силіконовий килимок','Набір пластикових лопаток']],
  ['r7','repair','bath','Ультразвукова ванна 2 л з підігрівом',2799,3299,'−15%',109,12,'є',['Об\'єм 2 л, нержавіюча сталь','Частота 40 кГц, підігрів до 80 °C','Чищення плат, контактів, деталей','Таймер 1–30 хв']],

  ['mig','weld','flame','Зварювальний напівавтомат Edon KW TEX MIG 277G',4249,null,'ХІТ',58,12,'є',['Інверторний напівавтомат MIG/MAG','Зварювання дротом у захисному газі та без газу','Режим MMA (електродом)','Для гаража, майстерні й виготовлення рам']],
  ['co2','weld','cyl','Балон вуглекислотний 10 л з вентилем',4999,null,null,23,12,'є',['Об\'єм 10 л','Вентиль G 3/4 (Донмет)','Для зварювання в середовищі CO₂','Постачається без газу']],
  ['reg','weld','gauge','Редуктор вуглекислотний УР-6',1199,null,null,31,12,'є',['Для балонів з CO₂','Регулювання витрати газу','Манометр тиску','Під зварювальні напівавтомати']],
  ['torch','weld','flame','Пальник MIG знімний із клапаном газу, 2 м',1189,null,null,19,6,'є',['Довжина рукава 2 м','Клапан подачі газу','Знімне з\'єднання','Сумісний з побутовими напівавтоматами']],
  ['spatter','weld','flame','Спрей антипригарний ABICOR BINZEL, 400 мл',159,null,null,42,6,'є',['Об\'єм 400 мл','Захищає сопло й деталь від бризок','Не містить силікону','Для MIG/MAG зварювання']],
  ['hose','weld','flame','Рукав газовий кисневий клас III, 6,3 мм, 20 бар, 10 м',589,null,null,14,12,'є',['Внутрішній діаметр 6,3 мм','Робочий тиск 20 бар','Довжина 10 м','Клас III (кисень)']],

  ['h1','home','vacuum','Робот-пилосос з вологим прибиранням і лідаром',12999,15499,'−16%',231,24,'є',['Лідарна навігація, карта приміщень','Всмоктування 5000 Па','Сухе й вологе прибирання','Керування зі смартфона']],
  ['h2','home','coffee','Автоматична кавомашина з капучинатором',17999,19999,'−10%',154,24,'є',['Тиск 15 бар, керамічні жорна','Автоматичне приготування капучино','Регулювання помелу і міцності','Резервуар 1,8 л']],
  ['h3','home','heater','Масляний обігрівач 2 кВт, 9 секцій',2899,null,null,312,24,'є',['3 режими: 800 / 1200 / 2000 Вт','Площа обігріву до 20 м²','Термостат і захист від перекидання','Колеса для переміщення']],
  ['h4','home','air','Очищувач повітря з HEPA H13, до 40 м²',5499,6299,'−13%',87,24,'є',['Фільтр HEPA H13 + вугільний','Датчик якості повітря PM2.5','Нічний режим 24 дБ','Керування з Wi-Fi']],
  ['h5','home','kettle','Електрочайник 1,7 л з контролем температури',1499,1799,'−17%',402,12,'є',['Потужність 2200 Вт','5 режимів температури','Підтримання тепла 30 хв','Колба з нержавіючої сталі']],
  ['h6','home','pot','Мультиварка-скороварка 5 л, 12 програм',3499,null,'NEW',118,12,'є',['Потужність 1000 Вт','12 автоматичних програм','Відкладений старт до 24 год','Чаша з антипригарним покриттям']],

  ['p1','phones','phone','Смартфон Samsung Galaxy S25 Ultra 256 ГБ',52999,57999,'−8%',128,12,'є',['Екран 6,9" Dynamic AMOLED 120 Гц','Камера 200 Мп, зум 5x','Акумулятор 5000 мА·год','Стилус S Pen у комплекті']],
  ['p2','phones','phone','Смартфон Xiaomi Redmi Note 14 Pro 8/256 ГБ',13999,15499,'−10%',356,12,'є',['Екран 6,67" AMOLED 120 Гц','Камера 200 Мп з OIS','Акумулятор 5110 мА·год, 45 Вт','Захист IP68']],
  ['l1','laptops','laptop','Ноутбук Apple MacBook Air 13" M4 16/512 ГБ',58499,null,'NEW',64,12,'є',['Чип Apple M4','16 ГБ пам\'яті, SSD 512 ГБ','Екран Liquid Retina 13,6"','До 18 год роботи']],
  ['l2','laptops','tv','Монітор 27" QHD 165 Гц IPS',9799,11499,'−15%',156,36,'є',['Роздільність 2560×1440','IPS, 1 мс, 165 Гц','HDMI 2.0 + DisplayPort','Регулювання висоти']],
  ['a1','audio','head','Навушники Sony WH-1000XM6 Black',13499,17999,'−25%',211,12,'є',['Активне шумозаглушення','До 30 год роботи','Мультипідключення двох пристроїв','Швидкий заряд: 3 хв = 3 год']],
  ['a2','audio','speaker','Портативна колонка JBL Charge 6',6999,null,null,98,12,'є',['Потужність 45 Вт','Захист IP68','До 24 год роботи','Функція павербанка']],
  ['d1','gadgets','drone','Квадрокоптер DJI Mini 4 Pro Fly More Combo',41999,44999,'−7%',87,12,'мало',['Вага до 249 г','Відео 4K/60 HDR','Всенаправлене уникнення перешкод','3 акумулятори в комплекті']],
  ['d2','gadgets','watch','Смарт-годинник Apple Watch Series 11 45 мм',19999,null,'NEW',42,12,'є',['Always-On Retina дисплей','ЕКГ, пульс, кисень у крові','GPS, водозахист 50 м','До 24 год роботи']],
  ['d3','gadgets','bank','Павербанк 30000 мА·год 65 Вт PD',2199,2799,'−21%',340,12,'є',['Ємність 30000 мА·год','Швидкий заряд PD 65 Вт — живить ноутбук','3 виходи: 2×USB-C, USB-A','Цифровий індикатор заряду']]
];

/* ---------- фото товарів (Wikimedia Commons, вільні ліцензії) ----------
   id товару: [посилання на фото, сторінка файлу, автор, ліцензія]
   Щоб поставити своє фото — покладіть файл у img/products/ і вкажіть шлях, напр. 'img/products/g3.jpg' */
const WM = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const CP = 'https://commons.wikimedia.org/wiki/File:';
const PHOTOS = {
  g3:[WM+'3/3a/Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_03.jpg/500px-Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_03.jpg',CP+'Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_03.jpg','P1898','CC BY 4.0'],
  g4:[WM+'4/4c/Side_of_Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_02.jpg/500px-Side_of_Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_02.jpg',CP+'Side_of_Gasoline_Generator_2026-08-12_ROYU_Electrical_Inverter_Type_02.jpg','P1898','CC BY 4.0'],
  g5:[WM+'f/f6/Caterpillar_%28Olympian%29_Generator_Set.jpg/500px-Caterpillar_%28Olympian%29_Generator_Set.jpg',CP+'Caterpillar_(Olympian)_Generator_Set.jpg','Gregsedits','CC BY-SA 3.0'],
  g6:[WM+'6/61/Portable_solar_panel.jpg/500px-Portable_solar_panel.jpg',CP+'Portable_solar_panel.jpg','Tiia Monto','CC BY-SA 3.0'],
  g7:[WM+'0/0f/Uninterruptible_power_supply.jpg/500px-Uninterruptible_power_supply.jpg',CP+'Uninterruptible_power_supply.jpg','Tahir mq','CC BY-SA 4.0'],
  g8:[WM+'0/08/Lithium_Iron_Phosphate_LiFePO4_Cells_700Ah_in_Parallel_and_Series_and_Busbar_-_1.jpg/500px-Lithium_Iron_Phosphate_LiFePO4_Cells_700Ah_in_Parallel_and_Series_and_Busbar_-_1.jpg',CP+'Lithium_Iron_Phosphate_LiFePO4_Cells_700Ah_in_Parallel_and_Series_and_Busbar_-_1.jpg','Yo-Co-Man','CC BY-SA 4.0'],
  pix:['https://upload.wikimedia.org/wikipedia/commons/b/b8/Pixhawk.png',CP+'Pixhawk.png','Pixhawk project authors','CC BY 4.0'],
  rx:[WM+'e/e9/Rc-receiver-servo-battery.jpg/500px-Rc-receiver-servo-battery.jpg',CP+'Rc-receiver-servo-battery.jpg','Michael32710','CC BY-SA 3.0'],
  etx:[WM+'5/5c/OrangeRX_Open_LRS_433Mhz_Module.jpg/500px-OrangeRX_Open_LRS_433Mhz_Module.jpg',CP+'OrangeRX_Open_LRS_433Mhz_Module.jpg','Rcfan86','CC BY-SA 3.0'],
  vtx:[WM+'2/2b/TeamBlacksheep_%28TBS%29_Unify_Pro_5.8_GHz_HV_RF_video_transmitter_with_RP_SMA_pigtail_back.png/500px-TeamBlacksheep_%28TBS%29_Unify_Pro_5.8_GHz_HV_RF_video_transmitter_with_RP_SMA_pigtail_back.png',CP+'TeamBlacksheep_(TBS)_Unify_Pro_5.8_GHz_HV_RF_video_transmitter_with_RP_SMA_pigtail_back.png','Lucasbosch','CC BY-SA 3.0'],
  fpvcam:[WM+'8/81/Runcam_Eagle_black_FPV_camera_with_bracket.jpg/500px-Runcam_Eagle_black_FPV_camera_with_bracket.jpg',CP+'Runcam_Eagle_black_FPV_camera_with_bracket.jpg','Lucasbosch','CC BY-SA 3.0'],
  bms:[WM+'7/73/Generic_Chinese_3S_BMS_boards_for_lithium_batteries_02.jpg/500px-Generic_Chinese_3S_BMS_boards_for_lithium_batteries_02.jpg',CP+'Generic_Chinese_3S_BMS_boards_for_lithium_batteries_02.jpg','Retired electrician','CC0'],
  dcdc:[WM+'2/20/XL4015-based_CC-CV_buck_converter_modules_01.jpg/500px-XL4015-based_CC-CV_buck_converter_modules_01.jpg',CP+'XL4015-based_CC-CV_buck_converter_modules_01.jpg','Retired electrician','CC0'],
  relay:['https://upload.wikimedia.org/wikipedia/commons/8/8f/AutomotiveRelay.jpg',CP+'AutomotiveRelay.jpg','Leonard G.','CC SA 1.0'],
  cap63:[WM+'f/f6/Electrolytic_capacitors-P1090328.JPG/500px-Electrolytic_capacitors-P1090328.JPG',CP+'Electrolytic_capacitors-P1090328.JPG','Elcap','CC0'],
  star:[WM+'2/25/Starlink_dish_01.webp/500px-Starlink_dish_01.webp',CP+'Starlink_dish_01.webp','Wikideas1','CC0'],
  rut:[WM+'1/12/Rut240_4G_router.png/500px-Rut240_4G_router.png',CP+'Rut240_4G_router.png','Sandra','CC BY-SA 4.0'],
  sma:[WM+'0/00/SMA_connector.jpg/500px-SMA_connector.jpg',CP+'SMA_connector.jpg','Meggar','CC BY-SA 3.0'],
  hs:[WM+'f/f5/Heat-shrink_tubing.jpg/500px-Heat-shrink_tubing.jpg',CP+'Heat-shrink_tubing.jpg','oomlout','CC BY-SA 2.0'],
  ties:[WM+'2/2f/Cable_ties.jpg/500px-Cable_ties.jpg',CP+'Cable_ties.jpg','Silverxxx','CC BY-SA 3.0'],
  r1:[WM+'3/36/8_%C5%9Al%C4%85ski_Festiwal_Nauki%2C_MCK%2C_Katowice%2C%2C_09.12.2024%2C_1234.jpg/500px-8_%C5%9Al%C4%85ski_Festiwal_Nauki%2C_MCK%2C_Katowice%2C%2C_09.12.2024%2C_1234.jpg',CP+'8_%C5%9Al%C4%85ski_Festiwal_Nauki,_MCK,_Katowice,,_09.12.2024,_1234.jpg','Krzysztof Popławski','CC BY-SA 4.0'],
  r2:[WM+'2/24/Multimeter_Gossen_Metra_Hit.jpg/500px-Multimeter_Gossen_Metra_Hit.jpg',CP+'Multimeter_Gossen_Metra_Hit.jpg','Harke','CC BY-SA 3.0'],
  solder:[WM+'7/7b/Solder_on_spool.jpeg/500px-Solder_on_spool.jpeg',CP+'Solder_on_spool.jpeg','Wikideas1','CC0'],
  paste:[WM+'5/5b/Solder_Paste.jpg/500px-Solder_Paste.jpg',CP+'Solder_Paste.jpg','Shir Hizak','CC BY-SA 4.0'],
  hh:[WM+'e/e4/DKHelpingHand.jpg/500px-DKHelpingHand.jpg',CP+'DKHelpingHand.jpg','Dro Kulix','Public domain'],
  hhflex:[WM+'4/49/Two_third-hand_tweezers.jpg/500px-Two_third-hand_tweezers.jpg',CP+'Two_third-hand_tweezers.jpg','Mauro Cateb','CC BY-SA 4.0'],
  r3:[WM+'9/92/Precision_Screwdriver_Set_1.jpg/500px-Precision_Screwdriver_Set_1.jpg',CP+'Precision_Screwdriver_Set_1.jpg','oomlout','CC BY-SA 2.0'],
  r4:[WM+'9/90/Bench_power_supply.jpg/500px-Bench_power_supply.jpg',CP+'Bench_power_supply.jpg','Derrick Parker','CC0'],
  r5:[WM+'d/d5/Digital_USB_microscope.jpg/500px-Digital_USB_microscope.jpg',CP+'Digital_USB_microscope.jpg','Ravi312','CC BY-SA 4.0'],
  r6:[WM+'7/76/Tamper-resistent-tools.jpg/500px-Tamper-resistent-tools.jpg',CP+'Tamper-resistent-tools.jpg','DiversionForARainyDay','CC BY-SA 4.0'],
  r7:[WM+'f/fa/Bandelin-sonorex_hg.jpg/500px-Bandelin-sonorex_hg.jpg',CP+'Bandelin-sonorex_hg.jpg','Hannes Grobe','CC BY 3.0'],
  mig:[WM+'8/85/100th_Maintenance_Squadron_metals_technicians_bring_the_heat_%2810151795%29.jpg/500px-100th_Maintenance_Squadron_metals_technicians_bring_the_heat_%2810151795%29.jpg',CP+'100th_Maintenance_Squadron_metals_technicians_bring_the_heat_(10151795).jpg','U.S. Air Force, A1C Tasi Calip','Public domain'],
  co2:[WM+'3/38/Gas_cylinders_used_in_arc_welding.jpg/500px-Gas_cylinders_used_in_arc_welding.jpg',CP+'Gas_cylinders_used_in_arc_welding.jpg','Cjp24','CC BY-SA 4.0'],
  reg:[WM+'3/31/Gas_regulator_GMAW_MIG_MAG.jpg/500px-Gas_regulator_GMAW_MIG_MAG.jpg',CP+'Gas_regulator_GMAW_MIG_MAG.jpg','Mimzy','CC0'],
  hose:[WM+'d/d8/Propane_torch_with_handle_and_hose_in_Tuntorp_1.jpg/500px-Propane_torch_with_handle_and_hose_in_Tuntorp_1.jpg',CP+'Propane_torch_with_handle_and_hose_in_Tuntorp_1.jpg','W.carter','CC BY-SA 4.0'],
  h1:[WM+'a/a5/Robot_vacuum_cleaner_concept_study_1994.jpg/500px-Robot_vacuum_cleaner_concept_study_1994.jpg',CP+'Robot_vacuum_cleaner_concept_study_1994.jpg','TiHa','CC BY-SA 4.0'],
  h2:[WM+'3/38/Automatic_espresso_machine_02.JPG/500px-Automatic_espresso_machine_02.JPG',CP+'Automatic_espresso_machine_02.JPG','Feťour','Public domain'],
  h3:[WM+'2/2e/Oil_heater_135940.jpg/500px-Oil_heater_135940.jpg',CP+'Oil_heater_135940.jpg','لا روسا','CC BY-SA 4.0'],
  h4:[WM+'d/db/Air_Purifier_%28Levoit_LV-H133%29_%2849317867758%29.jpg/500px-Air_Purifier_%28Levoit_LV-H133%29_%2849317867758%29.jpg',CP+'Air_Purifier_(Levoit_LV-H133)_(49317867758).jpg','Home Air Quality Guides','CC BY-SA 2.0'],
  h5:[WM+'6/67/Breville.jpg/500px-Breville.jpg',CP+'Breville.jpg','Smoth 007','CC BY-SA 2.0'],
  h6:[WM+'7/72/Instant_Pot_%2849907000991%29.jpg/500px-Instant_Pot_%2849907000991%29.jpg',CP+'Instant_Pot_(49907000991).jpg','Ajay Suresh','CC BY 2.0'],
  p1:[WM+'2/25/Samsung_Galaxy_S25_Ultra_Titanium_Silverblue.jpg/500px-Samsung_Galaxy_S25_Ultra_Titanium_Silverblue.jpg',CP+'Samsung_Galaxy_S25_Ultra_Titanium_Silverblue.jpg','Alvis Jean','CC BY-SA 4.0'],
  p2:[WM+'d/d4/Xiaomi_Redmi_Note_10_Pro.jpg/500px-Xiaomi_Redmi_Note_10_Pro.jpg',CP+'Xiaomi_Redmi_Note_10_Pro.jpg','Petar Milošević','CC BY-SA 4.0'],
  l1:[WM+'9/9f/M2_Macbook_Air_Starlight_model.jpg/500px-M2_Macbook_Air_Starlight_model.jpg',CP+'M2_Macbook_Air_Starlight_model.jpg','KKPCW (Kyu3)','CC BY-SA 4.0'],
  a1:[WM+'b/b2/Sony_Headphones_%2840476165073%29.jpg/500px-Sony_Headphones_%2840476165073%29.jpg',CP+'Sony_Headphones_(40476165073).jpg','Wutthichai Charoenburi','CC BY 2.0'],
  a2:[WM+'e/ef/JBL_Charge_4_2v2.jpg/500px-JBL_Charge_4_2v2.jpg',CP+'JBL_Charge_4_2v2.jpg','Singlespeedfahrer','CC0'],
  d1:[WM+'9/94/2024_Dron_DJI_Mini_4_Pro_%2801%29.jpg/500px-2024_Dron_DJI_Mini_4_Pro_%2801%29.jpg',CP+'2024_Dron_DJI_Mini_4_Pro_(01).jpg','Jacek Halicki','CC BY-SA 4.0'],
  d2:[WM+'9/9b/AppleWatch_Series_4_Nike_40mm.jpg/500px-AppleWatch_Series_4_Nike_40mm.jpg',CP+'AppleWatch_Series_4_Nike_40mm.jpg','Dnkography','CC BY-SA 4.0'],
  d3:[WM+'8/83/2023_Powerbank_Green_Cell_PowerPlay_20_%283%29.jpg/500px-2023_Powerbank_Green_Cell_PowerPlay_20_%283%29.jpg',CP+'2023_Powerbank_Green_Cell_PowerPlay_20_(3).jpg','Jacek Halicki','CC BY-SA 4.0']
};
PHOTOS.cap35 = PHOTOS.cap63; PHOTOS.hs64 = PHOTOS.hs;
const P = RAW.map(([id,cat,icon,title,price,old,badge,rev,war,stock,specs], i) => ({id,cat,icon,title,price,old,badge,rev,war,stock,specs,pop:i}));
const byId = id => P.find(p => p.id === id);
/* фото товару або іконка, якщо фото немає чи воно не завантажилось */
const pic = p => PHOTOS[p.id]
  ? `<img src="${PHOTOS[p.id][0]}" alt="${esc(p.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{innerHTML:this.dataset.ic}))" data-ic='${svg(p.icon)}'>`
  : svg(p.icon);

/* ---------- стан ---------- */
let cart = store.get('shv_cart', {});   // {id: qty}
for (const id in cart) if (!byId(id)) delete cart[id];
let favs = store.get('shv_favs', []).filter(byId);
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
  <div class="pimg">${pic(p)}</div>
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
  $('#dBody').innerHTML = ids.map(id => { const p = byId(id); return `<div class="ci"><div class="th">${pic(p)}</div>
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
  modal(`<div class="pv"><div class="pimg">${pic(p)}</div><div>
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
    need <= 800 ? 'Вистачить ДБЖ 1000 ВА з акумулятором LiFePO4. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    need <= 3200 ? 'Рекомендуємо інверторний генератор 3,5 кВт. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    need <= 6500 ? 'Рекомендуємо бензиновий генератор 7 кВт з АВР. <a href="#hits" data-cat="gen">Дивитись →</a>' :
    'Потрібен дизельний генератор 10 кВт або більше. <a href="#contacts">Отримати консультацію →</a>';
}
$('#calcList').addEventListener('change', calc); calc();

/* ---------- FAQ ---------- */
const FAQ = [
  ['Як швидко ви відправляєте замовлення?','Замовлення, оформлені до 17:00, відправляємо того ж дня. Доставка Новою Поштою зазвичай займає 1–3 дні.'],
  ['Чи можна оглянути товар перед оплатою?','Так. При оплаті при отриманні ви можете оглянути товар у відділенні й відмовитися, якщо щось не так.'],
  ['Яка гарантія на товари?','Від 6 до 36 місяців залежно від товару: генератори й техніка — 12–24 місяці, електронні комплектуючі — 6 місяців. Строк вказаний у картці кожного товару.'],
  ['Чи працюєте ви з ФОП і юридичними особами?','Так, виставляємо рахунок, надаємо видаткову накладну. Оберіть «Рахунок для ФОП / юрособи» під час оформлення.'],
  ['Інверторний чи звичайний генератор?','Інверторний дає чисту синусоїду — його обирають для котла, холодильника й електроніки. Звичайний бензиновий або дизельний — для будинку з великим навантаженням і автозапуском. Скористайтеся калькулятором вище або напишіть нам.'],
  ['Чи підберете комплектуючі для робота або FPV-проєкту?','Так. Напишіть, що збираєте: платформу, напругу батареї, тип зв\'язку — і ми складемо список сумісних контролерів, BMS, перетворювачів, роз\'ємів і кабелів.'],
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

/* ---------- автори фото ---------- */
$('#credits').innerHTML = P.filter(p => PHOTOS[p.id]).map(p => { const [, page, a, l] = PHOTOS[p.id]; return `<li>${esc(p.title.split(',')[0])} — <a href="${page}" target="_blank" rel="noopener">${esc(a)}</a>, ${esc(l)}</li>`; }).join('');

$('#y').textContent = new Date().getFullYear();
counters(); render();
})();
