import { CategoryMeta, CsCommand } from '../types/commands';
import { CS16_COMMANDS_EXTRA } from './cs16CommandsExtra';

export const CS16_CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'physics', label: 'Fizika va uchish' },
  { id: 'economy', label: 'Pul va raund' },
  { id: 'bots', label: 'Botlar' },
  { id: 'fps', label: 'Grafika va FPS' },
  { id: 'crosshair', label: 'Nishon (Crosshair)' },
  { id: 'server', label: 'Server va admin' },
  { id: 'network', label: 'Tarmoq (Rate)' },
  { id: 'weapons', label: 'Qurol va chiqitlar' },
];

export const CS16_COMMANDS: CsCommand[] = [
  // Fizika va uchish
  {
    id: 'cs16-sv-gravity',
    game: 'cs16',
    command: 'sv_gravity 100',
    category: 'physics',
    shortUz: 'Uchish va baland sakrash (gravitatsiya)',
    descriptionUz:
      "Xaritadagi tortishish kuchini o'zgartiradi. Qiymat qancha kichik bo'lsa, o'yinchi shuncha yengil bo'ladi va havoda uzoqroq uchadi.",
    defaultValue: '800',
    access: 'admin',
    usageTipUz:
      "Lokal serverda yoki admin huquqi bo'lgan serverda darhol ishlaydi. Oddiy o'yinga qaytish uchun sv_gravity 800 yozing.",
    examples: [
      { value: 'sv_gravity 800', meaning: "Standart (oddiy) og'irlik kuchi" },
      { value: 'sv_gravity 400', meaning: 'Oy gravitatsiyasi — yengil baland sakrash' },
      { value: 'sv_gravity 100', meaning: 'Uchish rejimi — xarita bo‘ylab parvoz qilish' },
      { value: 'sv_gravity 1200', meaning: "Og'ir tortishish — sakrash qiyinlashadi" },
    ],
    counterpart: 'sv_gravity 100',
    tags: ['uchish', 'sakrash', 'gravitatsiya', 'parvoz', 'fly', 'gravity', 'havoda'],
  },
  {
    id: 'cs16-sv-airaccelerate',
    game: 'cs16',
    command: 'sv_airaccelerate 100',
    category: 'physics',
    shortUz: 'Havoda burilish va boshqaruv tezligi',
    descriptionUz:
      "Sakrash paytida havoda A va D tugmalari bilan tezlik olish (strafe, bunnyhop, surf) qobiliyatini kuchaytiradi.",
    defaultValue: '10',
    access: 'admin',
    usageTipUz:
      "Surf va Bunnyhop (Bhop) xaritalari uchun 100 qo'yiladi. Oddiy klassik o'yinda 10 turadi.",
    examples: [
      { value: 'sv_airaccelerate 10', meaning: 'Standart klassik fizika' },
      { value: 'sv_airaccelerate 100', meaning: 'Surf va bhop uchun silliq boshqaruv' },
    ],
    counterpart: 'sv_airaccelerate 100',
    tags: ['bhop', 'surf', 'strafe', 'havoda', 'tezlik', 'uchish'],
  },
  {
    id: 'cs16-sv-maxspeed',
    game: 'cs16',
    command: 'sv_maxspeed 600',
    category: 'physics',
    shortUz: 'O‘yinchining eng yuqori yugurish tezligi',
    descriptionUz:
      "Serverdagi barcha o'yinchilar erisha oladigan maksimal harakat tezligini belgilaydi.",
    defaultValue: '320',
    access: 'admin',
    usageTipUz:
      "Bu bilan birga cl_forwardspeed va cl_sidespeed qiymatlarini ham oshirsangiz, o'yinchi juda tez yuguradi.",
    examples: [
      { value: 'sv_maxspeed 320', meaning: 'Standart yugurish tezligi' },
      { value: 'sv_maxspeed 600', meaning: 'Ikki barobar tez yugurish' },
      { value: 'sv_maxspeed 1000', meaning: 'Juda tez yugurish rejimi' },
    ],
    counterpart: 'sv_maxspeed 320',
    tags: ['tez yugurish', 'speed', 'tezlik', 'yugurish'],
  },
  {
    id: 'cs16-noclip',
    game: 'cs16',
    command: 'noclip',
    category: 'physics',
    shortUz: 'Devorlardan o‘tib uchish',
    descriptionUz:
      "O'yinchini erkin uchish rejimiga o'tkazadi: devor, shift va yer ichidan bemalol o'tib ketish mumkin bo'ladi.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "Avval konsolga sv_cheats 1 yozib, keyin xaritani qayta yuklang (restart yoki changelevel). Yana noclip yozsangiz o'chadi.",
    examples: [
      { value: 'noclip', meaning: 'Devor ichidan uchishni yoqish yoki o‘chirish' },
    ],
    counterpart: 'noclip',
    tags: ['devordan otish', 'uchish', 'noclip', 'fly', 'chit'],
  },
  {
    id: 'cs16-sv-stepsize',
    game: 'cs16',
    command: 'sv_stepsize 100',
    category: 'physics',
    shortUz: 'Baland yashik va zinaga sakramasdan chiqish',
    descriptionUz:
      "O'yinchi sakramasdan ham yurib chiqa oladigan to'siq balandligini belgilaydi.",
    defaultValue: '18',
    access: 'admin',
    usageTipUz:
      "100 yoki 200 qo'ysangiz, baland qutilar ustiga shunchaki yurib chiqib ketasiz.",
    examples: [
      { value: 'sv_stepsize 18', meaning: 'Oddiy zina balandligi' },
      { value: 'sv_stepsize 100', meaning: 'Baland yashiklarga sakramasdan chiqish' },
    ],
    tags: ['yashik', 'zina', 'qadam', 'baland', 'fizika'],
  },
  {
    id: 'cs16-sv-friction',
    game: 'cs16',
    command: 'sv_friction 1',
    category: 'physics',
    shortUz: 'Yerdagi sirpanish (muz effekti)',
    descriptionUz:
      "O'yinchi bilan yer orasidagi ishqalanish kuchini boshqaradi. Kamaytirsangiz yer muzdek sirpanchiq bo'ladi.",
    defaultValue: '4',
    access: 'admin',
    usageTipUz:
      "Qiziqarli do'stlar o'yini uchun sv_friction 0.5 yozib ko'ring — to'xtash qiyinlashadi.",
    examples: [
      { value: 'sv_friction 4', meaning: 'Standart yer ishqalanishi' },
      { value: 'sv_friction 1', meaning: 'Muzdek sirpanish' },
    ],
    counterpart: 'sv_friction 5.2',
    tags: ['muz', 'sirpanish', 'ishqalanish', 'fizika'],
  },
  {
    id: 'cs16-cl-forwardspeed',
    game: 'cs16',
    command: 'cl_forwardspeed 999',
    category: 'physics',
    shortUz: 'Oldinga yurish tezligi (klient)',
    descriptionUz:
      "W tugmasi bosilgandagi oldinga harakatlanish chegarasini belgilaydi. Serverdagi sv_maxspeed bilan birga ishlaydi.",
    defaultValue: '400',
    access: 'normal',
    usageTipUz:
      "Oddiy serverda sv_maxspeed 320 dan oshmaydi, faqat tezlik oshirilgan serverlarda seziladi.",
    examples: [
      { value: 'cl_forwardspeed 400', meaning: 'Standart qiymat' },
      { value: 'cl_forwardspeed 999', meaning: 'Tez serverlar uchun maksimal' },
    ],
    tags: ['tez', 'oldinga', 'yugurish', 'speed'],
  },
  {
    id: 'cs16-cl-sidespeed',
    game: 'cs16',
    command: 'cl_sidespeed 999',
    category: 'physics',
    shortUz: 'Yonga yurish tezligi (A va D)',
    descriptionUz:
      "A va D tugmalari bilan yonga yurish tezligining yuqori chegarasini o'zgartiradi.",
    defaultValue: '400',
    access: 'normal',
    usageTipUz:
      "Yonga va oldinga bir xil qiymat (400) qo'yish qulay boshqaruv beradi.",
    examples: [
      { value: 'cl_sidespeed 400', meaning: 'Standart muvozanat' },
      { value: 'cl_sidespeed 999', meaning: 'Yuqori tezlikdagi serverlar uchun' },
    ],
    tags: ['yonga', 'strafe', 'tezlik'],
  },
  {
    id: 'cs16-sv-maxvelocity',
    game: 'cs16',
    command: 'sv_maxvelocity 3500',
    category: 'physics',
    shortUz: 'Maksimal uchish tezligi chegarasi',
    descriptionUz:
      "O'yinchi yoki granataning havodagi eng katta umumiy tezligini belgilaydi.",
    defaultValue: '2000',
    access: 'admin',
    usageTipUz:
      "Bhop va Deathrun serverlarida tezlik kesilib qolmasligi uchun 3500 ga ko'tariladi.",
    examples: [
      { value: 'sv_maxvelocity 2000', meaning: 'Standart chegara' },
      { value: 'sv_maxvelocity 3500', meaning: 'Tez surf va bhop xaritalari uchun' },
    ],
    tags: ['tezlik', 'bhop', 'surf', 'uchish'],
  },
  {
    id: 'cs16-sv-stopspeed',
    game: 'cs16',
    command: 'sv_stopspeed 100',
    category: 'physics',
    shortUz: 'To‘xtash sekinlashuvi tezligi',
    descriptionUz:
      "Harakat tugmalarini qo'yib yuborganda o'yinchi qancha tez to'xtashini belgilaydi.",
    defaultValue: '75',
    access: 'admin',
    usageTipUz:
      "Standart CS 1.6 uchun 75 yoki 100 ishlatiladi.",
    examples: [
      { value: 'sv_stopspeed 75', meaning: 'Klassik to‘xtash' },
      { value: 'sv_stopspeed 150', meaning: 'Keskinroq to‘xtash' },
    ],
    tags: ['toxtash', 'fizika', 'harakat'],
  },
  {
    id: 'cs16-edgefriction',
    game: 'cs16',
    command: 'edgefriction 2',
    category: 'physics',
    shortUz: 'Qirra va jarlik chetidagi tormoz',
    descriptionUz:
      "Yashik yoki devor chetiga kelganda o'yinchi tushib ketmasligi uchun sekinlashtirish darajasini belgilaydi.",
    defaultValue: '2',
    access: 'admin',
    usageTipUz:
      "Kreedz (KZ) va bhop o'yinlarida standart 2 holida qoldirish tavsiya etiladi.",
    examples: [
      { value: 'edgefriction 2', meaning: 'Standart qiymat' },
      { value: 'edgefriction 0', meaning: 'Qirrada sekinlashmaslik' },
    ],
    tags: ['qirra', 'kz', 'sakrash', 'fizika'],
  },

  // Pul va raund
  {
    id: 'cs16-mp-startmoney',
    game: 'cs16',
    command: 'mp_startmoney 16000',
    category: 'economy',
    shortUz: 'Boshlang‘ich pulni belgilash',
    descriptionUz:
      "Yangi o'yin boshlanganda yoki qayta boshlanganda har bir o'yinchiga beriladigan boshlang'ich pul miqdori.",
    defaultValue: '800',
    access: 'admin',
    usageTipUz:
      "CS 1.6 da eng ko'pi 16000 dollar. Yozgandan keyin sv_restart 1 qilsangiz hamma 16000 bilan boshlaydi.",
    examples: [
      { value: 'mp_startmoney 800', meaning: 'Standart pistolet raundi' },
      { value: 'mp_startmoney 16000', meaning: 'CS 1.6 dagi eng katta pul' },
    ],
    counterpart: 'mp_startmoney 60000',
    tags: ['pul', 'money', '16000', 'boshlangich', 'dollar'],
  },
  {
    id: 'cs16-mp-roundtime',
    game: 'cs16',
    command: 'mp_roundtime 5',
    category: 'economy',
    shortUz: 'Raund davomiyligi (daqiqa)',
    descriptionUz:
      "Har bir raund necha daqiqa davom etishini belgilaydi. 1 dan 9 daqiqagacha qiymat qabul qiladi.",
    defaultValue: '5',
    access: 'admin',
    usageTipUz:
      "Turnirlarda 1.75 (1 daqiqa 45 soniya), do'stlar bilan uzoq o'ynash uchun 9 qo'yiladi.",
    examples: [
      { value: 'mp_roundtime 1.75', meaning: 'Turnir standarti (1:45)' },
      { value: 'mp_roundtime 5', meaning: 'Standart 5 daqiqa' },
      { value: 'mp_roundtime 9', meaning: 'Eng uzun raund (9 daqiqa)' },
    ],
    counterpart: 'mp_roundtime_defuse 60',
    tags: ['vaqt', 'raund', 'time', 'daqiqa'],
  },
  {
    id: 'cs16-mp-freezetime',
    game: 'cs16',
    command: 'mp_freezetime 0',
    category: 'economy',
    shortUz: 'Raund boshidagi kutish vaqti',
    descriptionUz:
      "Raund boshlanganda o'yinchilar joyidan qimirlay olmaydigan soniyalar soni (qurol sotib olish vaqti).",
    defaultValue: '6',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz raund boshlanishi bilan darhol yugurasiz — 1v1 va mashq uchun juda qulay.",
    examples: [
      { value: 'mp_freezetime 0', meaning: 'Kutishsiz darhol boshlash' },
      { value: 'mp_freezetime 6', meaning: 'Standart 6 soniya' },
      { value: 'mp_freezetime 15', meaning: 'Turnir tayyorgarlik vaqti' },
    ],
    counterpart: 'mp_freezetime 0',
    tags: ['kutish', 'freezetime', 'qotish', 'boshlash', 'raund'],
  },
  {
    id: 'cs16-mp-buytime',
    game: 'cs16',
    command: 'mp_buytime 1.5',
    category: 'economy',
    shortUz: 'Qurol sotib olish vaqti (daqiqa)',
    descriptionUz:
      "Raund boshidan keyin bazada qancha daqiqa davomida qurol xarid qilish mumkinligini belgilaydi.",
    defaultValue: '1.5',
    access: 'admin',
    usageTipUz:
      "0.25 = 15 soniya, 99 = deyarli butun raund davomida sotib olish mumkin.",
    examples: [
      { value: 'mp_buytime 0.25', meaning: '15 soniya (klassik)' },
      { value: 'mp_buytime 1.5', meaning: '1 daqiqa 30 soniya' },
      { value: 'mp_buytime 99', meaning: 'Xarid vaqtini cheklamaslik' },
    ],
    counterpart: 'mp_buytime 9999',
    tags: ['sotib olish', 'buy', 'qurol', 'vaqt'],
  },
  {
    id: 'cs16-sv-restart',
    game: 'cs16',
    command: 'sv_restart 1',
    category: 'economy',
    shortUz: 'O‘yinni darhol qayta boshlash (Restart)',
    descriptionUz:
      "Hisob, pul va raundlarni 0 ga tushirib, 1 soniyada o'yinni yangidan boshlaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "sv_restartround 1 ham xuddi shunday ishlaydi. Yangi sozlamalar kuchga kirishi uchun ishlating.",
    examples: [
      { value: 'sv_restart 1', meaning: '1 soniyadan keyin restart' },
      { value: 'sv_restart 3', meaning: '3 soniyadan keyin restart' },
    ],
    counterpart: 'mp_restartgame 1',
    tags: ['restart', 'qayta boshlash', 'rr', 'yangilash'],
  },
  {
    id: 'cs16-mp-c4timer',
    game: 'cs16',
    command: 'mp_c4timer 35',
    category: 'economy',
    shortUz: 'Bomba portlash vaqti (soniya)',
    descriptionUz:
      "C4 bombasi o'rnatilgandan keyin necha soniyadan so'ng portlashini belgilaydi.",
    defaultValue: '45',
    access: 'admin',
    usageTipUz:
      "Turnirlarda 35 soniya, oddiy serverlarda 45 soniya ishlatiladi.",
    examples: [
      { value: 'mp_c4timer 35', meaning: 'Turnir standarti' },
      { value: 'mp_c4timer 45', meaning: 'Oddiy server standarti' },
    ],
    counterpart: 'mp_c4timer 40',
    tags: ['bomba', 'c4', 'portlash', 'vaqt'],
  },
  {
    id: 'cs16-mp-friendlyfire',
    game: 'cs16',
    command: 'mp_friendlyfire 0',
    category: 'economy',
    shortUz: 'O‘z jamoasiga zarar yetkazish',
    descriptionUz:
      "O'z jamoadoshiga o'q tekkanda jon kamayishini yoqadi yoki o'chiradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "1 — jamoadoshga o'q o'tadi (turnir rejimi), 0 — o'tmaydi.",
    examples: [
      { value: 'mp_friendlyfire 0', meaning: 'Jamoadoshga zarar yo‘q' },
      { value: 'mp_friendlyfire 1', meaning: 'Jamoadoshga zarar bor' },
    ],
    counterpart: 'mp_friendlyfire 0',
    tags: ['jamoadosh', 'friendlyfire', 'ff', 'zarar'],
  },
  {
    id: 'cs16-mp-autoteambalance',
    game: 'cs16',
    command: 'mp_autoteambalance 0',
    category: 'economy',
    shortUz: 'Jamoalarni avtomatik tenglashtirish',
    descriptionUz:
      "Raund tugagach o'yinchilar soni teng bo'lmagan taqdirda ularni boshqa jamoaga ko'chirishni boshqaradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Botlarga qarshi yolg'iz (1 vs 5) o'ynash uchun avval mp_autoteambalance 0 yozish shart.",
    examples: [
      { value: 'mp_autoteambalance 0', meaning: '1 ga 5 o‘ynash uchun o‘chirish' },
      { value: 'mp_autoteambalance 1', meaning: 'Jamoalarni avtomatik tenglash' },
    ],
    counterpart: 'mp_autoteambalance 0',
    tags: ['jamoa', 'balance', 'tenglashtirish', '1v5'],
  },
  {
    id: 'cs16-mp-limitteams',
    game: 'cs16',
    command: 'mp_limitteams 0',
    category: 'economy',
    shortUz: 'Jamoalar orasidagi farq chegarasi',
    descriptionUz:
      "Bir jamoadagi o'yinchilar soni ikkinchisidan ko'pi bilan nechtaga ortiq bo'lishi mumkinligini belgilaydi.",
    defaultValue: '2',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz cheklov yo'qoladi — bir jamoaga istagancha bot qo'shish mumkin.",
    examples: [
      { value: 'mp_limitteams 0', meaning: 'Cheklovsiz (1v10 uchun)' },
      { value: 'mp_limitteams 2', meaning: 'Ko‘pi bilan 2 kishi farq' },
    ],
    counterpart: 'mp_limitteams 0',
    tags: ['jamoa', 'limit', 'bot', '1v5'],
  },
  {
    id: 'cs16-mp-timelimit',
    game: 'cs16',
    command: 'mp_timelimit 0',
    category: 'economy',
    shortUz: 'Xarita umumiy vaqti (daqiqa)',
    descriptionUz:
      "Xarita keyingi xaritaga almashguncha necha daqiqa davom etishini belgilaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz xarita hech qachon o'zidan-o'zi almashmaydi.",
    examples: [
      { value: 'mp_timelimit 0', meaning: 'Vaqt cheklovisiz' },
      { value: 'mp_timelimit 30', meaning: '30 daqiqadan so‘ng xarita almashadi' },
    ],
    counterpart: 'mp_timelimit 0',
    tags: ['xarita', 'vaqt', 'timelimit'],
  },
  {
    id: 'cs16-mp-maxrounds',
    game: 'cs16',
    command: 'mp_maxrounds 30',
    category: 'economy',
    shortUz: 'Maksimal raundlar soni',
    descriptionUz:
      "Jami nechta raund o'ynalgandan keyin xarita tugashini belgilaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "0 — cheksiz raund, 30 — 30 ta raundlik klassik o'yin.",
    examples: [
      { value: 'mp_maxrounds 0', meaning: 'Cheksiz raund' },
      { value: 'mp_maxrounds 30', meaning: '30 raund' },
    ],
    counterpart: 'mp_maxrounds 24',
    tags: ['raund', 'maxrounds', 'chegara'],
  },
  {
    id: 'cs16-mp-winlimit',
    game: 'cs16',
    command: 'mp_winlimit 16',
    category: 'economy',
    shortUz: 'G‘alaba uchun kerakli raundlar',
    descriptionUz:
      "Qaysidir jamoa shu soncha raund yutsa o'yin tugaydi va xarita almashadi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "1v1 o'yinlarda 16 yoki 10 qo'yish qulay.",
    examples: [
      { value: 'mp_winlimit 0', meaning: 'Cheksiz' },
      { value: 'mp_winlimit 16', meaning: '16 g‘alabagacha' },
    ],
    tags: ['galaba', 'raund', 'yutish'],
  },
  {
    id: 'cs16-mp-fadetoblack',
    game: 'cs16',
    command: 'mp_fadetoblack 0',
    category: 'economy',
    shortUz: 'O‘lganda ekranni qoraytirish',
    descriptionUz:
      "O'yinchi o'lgandan keyin jamoadoshlarini kuzata olmasligi uchun ekranini qoraytirib qo'yadi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Internet-kafeda yonma-yon o'ynaganda bir-biriga aytib turmaslik uchun 1 qo'yiladi.",
    examples: [
      { value: 'mp_fadetoblack 0', meaning: 'O‘lganda kuzatish mumkin' },
      { value: 'mp_fadetoblack 1', meaning: 'O‘lganda ekran qorayadi' },
    ],
    tags: ['ekran', 'qora', 'olish', 'kuzatish'],
  },
  {
    id: 'cs16-mp-forcecamera',
    game: 'cs16',
    command: 'mp_forcecamera 2',
    category: 'economy',
    shortUz: 'O‘lganda kimni kuzatish mumkinligi',
    descriptionUz:
      "O'yinchi halok bo'lganda kamera faqat o'z jamoasini yoki hammani ko'rsatishini belgilaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "2 — faqat o'z jamoangizning ko'zidan kuzatish (raqibni ko'rib bo'lmaydi).",
    examples: [
      { value: 'mp_forcecamera 0', meaning: 'Hammani erkin kuzatish' },
      { value: 'mp_forcecamera 1', meaning: 'Faqat o‘z jamoasi (3-shaxs)' },
      { value: 'mp_forcecamera 2', meaning: 'Faqat o‘z jamoasi (1-shaxs)' },
    ],
    counterpart: 'mp_forcecamera 1',
    tags: ['kamera', 'kuzatish', 'spectator'],
  },

  // Botlar
  {
    id: 'cs16-bot-add',
    game: 'cs16',
    command: 'bot_add',
    category: 'bots',
    shortUz: 'Xaritaga 1 ta bot qo‘shish',
    descriptionUz:
      "O'yinchisi kamroq bo'lgan jamoaga tasodifiy bitta bot qo'shadi (ZBot mavjud bo'lgan CS 1.6 da).",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Terrorchi uchun bot_add_t, maxsus kuchlar (CT) uchun bot_add_ct yozing.",
    examples: [
      { value: 'bot_add', meaning: 'Kam jamoaga bot qo‘shish' },
      { value: 'bot_add_t', meaning: 'Terroristlar (T) ga bot qo‘shish' },
      { value: 'bot_add_ct', meaning: 'Counter-Terrorist (CT) ga bot qo‘shish' },
    ],
    counterpart: 'bot_add',
    tags: ['bot', 'qoshish', 'zbot', 't', 'ct'],
  },
  {
    id: 'cs16-bot-kick',
    game: 'cs16',
    command: 'bot_kick',
    category: 'bots',
    shortUz: 'Barcha botlarni haydash',
    descriptionUz:
      "Serverdagi hamma botlarni o'yindan chiqarib yuboradi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Aniq bitta botni chiqarish uchun uning ismini yozing, masalan: bot_kick Fred.",
    examples: [
      { value: 'bot_kick', meaning: 'Barcha botlarni o‘chirish' },
      { value: 'bot_kick t', meaning: 'Faqat T jamoasidagi botlarni chiqarish' },
    ],
    counterpart: 'bot_kick',
    tags: ['bot', 'kick', 'haydash', 'ochirish'],
  },
  {
    id: 'cs16-bot-kill',
    game: 'cs16',
    command: 'bot_kill',
    category: 'bots',
    shortUz: 'Barcha botlarni bir zumda o‘ldirish',
    descriptionUz:
      "Xaritadagi tirik botlarning barchasini o'ldiradi va raundni yakunlaydi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Raundda faqat botlar qolganida tezroq yangi raund boshlash uchun qulay.",
    examples: [
      { value: 'bot_kill', meaning: 'Hamma botni o‘ldirish' },
    ],
    counterpart: 'bot_kill',
    tags: ['bot', 'oldirish', 'kill'],
  },
  {
    id: 'cs16-bot-difficulty',
    game: 'cs16',
    command: 'bot_difficulty 3',
    category: 'bots',
    shortUz: 'Botlarning qiyinlik darajasi',
    descriptionUz:
      "Yangi qo'shiladigan botlarning o'yin mahoratini 0 (oson) dan 3 (ekspert) gacha sozlaydi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Qiymatni o'zgartirgach, bot_kick va qayta bot_add qilsangiz yangi darajada kiradi.",
    examples: [
      { value: 'bot_difficulty 0', meaning: 'Juda oson (Easy)' },
      { value: 'bot_difficulty 1', meaning: 'O‘rtacha (Normal)' },
      { value: 'bot_difficulty 2', meaning: 'Qiyin (Hard)' },
      { value: 'bot_difficulty 3', meaning: 'Ekspert (Expert)' },
    ],
    counterpart: 'bot_difficulty 3',
    tags: ['bot', 'qiyin', 'oson', 'daraja', 'expert'],
  },
  {
    id: 'cs16-bot-knives-only',
    game: 'cs16',
    command: 'bot_knives_only',
    category: 'bots',
    shortUz: 'Botlar faqat pichoq bilan yurishi',
    descriptionUz:
      "Botlarga qurol sotib olish va otishni taqiqlab, faqat pichoq bilan o'ynashga majbur qiladi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Qayta barcha qurollarga ruxsat berish uchun bot_all_weapons yozing.",
    examples: [
      { value: 'bot_knives_only', meaning: 'Faqat pichoq' },
      { value: 'bot_pistols_only', meaning: 'Faqat pistolet' },
      { value: 'bot_snipers_only', meaning: 'Faqat snayper (AWP)' },
      { value: 'bot_all_weapons', meaning: 'Hamma qurolga ruxsat' },
    ],
    counterpart: 'bot_knives_only 1',
    tags: ['bot', 'pichoq', 'pistolet', 'snayper', 'knife'],
  },
  {
    id: 'cs16-bot-stop',
    game: 'cs16',
    command: 'bot_stop 1',
    category: 'bots',
    shortUz: 'Botlarni joyida to‘xtatib qo‘yish',
    descriptionUz:
      "Botlar yurmaydi va otmaydi — nishon (aim) va otishni mashq qilish uchun qulay.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Qayta yurgizish uchun bot_stop 0 yozing.",
    examples: [
      { value: 'bot_stop 1', meaning: 'Botlar qimirlamaydi' },
      { value: 'bot_stop 0', meaning: 'Botlar yana o‘ynay boshlaydi' },
    ],
    counterpart: 'bot_stop 1',
    tags: ['bot', 'toxtatish', 'mashq', 'aim'],
  },
  {
    id: 'cs16-bot-quota',
    game: 'cs16',
    command: 'bot_quota 10',
    category: 'bots',
    shortUz: 'Xaritadagi botlar sonini belgilash',
    descriptionUz:
      "Serverda doimiy nechta bot turishi kerakligini avtomatik boshqaradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Masalan bot_quota 10 yozsangiz, darhol 10 ta bot qo'shiladi.",
    examples: [
      { value: 'bot_quota 0', meaning: 'Botlarni o‘chirish' },
      { value: 'bot_quota 10', meaning: '5v5 uchun 10 ta bot' },
    ],
    counterpart: 'bot_quota 10',
    tags: ['bot', 'soni', 'quota', '5v5'],
  },
  {
    id: 'cs16-bot-freeze',
    game: 'cs16',
    command: 'bot_freeze 1',
    category: 'bots',
    shortUz: 'Botlarni butunlay muzlatish',
    descriptionUz:
      "Botlarni aynan turgan joyida qotirib qo'yadi — ular hatto qaramaydi ham.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Sakrash yoki boshga otish (headshot) mashqlari uchun ideal.",
    examples: [
      { value: 'bot_freeze 1', meaning: 'Muzlatish' },
      { value: 'bot_freeze 0', meaning: 'Eritish' },
    ],
    counterpart: 'bot_stop 1',
    tags: ['bot', 'muzlatish', 'qotirish'],
  },
  {
    id: 'cs16-bot-chatter',
    game: 'cs16',
    command: 'bot_chatter off',
    category: 'bots',
    shortUz: 'Botlarning radio ovozini o‘chirish',
    descriptionUz:
      "Botlar tinimsiz radio xabar berib chalg'itmasligi uchun ularning ovozini o'chiradi.",
    defaultValue: 'normal',
    access: 'admin',
    usageTipUz:
      "off — umuman gapirmaydi, minimal — faqat muhim xabarlar.",
    examples: [
      { value: 'bot_chatter off', meaning: 'Jim rejim' },
      { value: 'bot_chatter normal', meaning: 'Standart radio' },
    ],
    counterpart: 'bot_chatter off',
    tags: ['bot', 'ovoz', 'radio', 'jim'],
  },

  // Grafika va FPS
  {
    id: 'cs16-fps-max',
    game: 'cs16',
    command: 'fps_max 101',
    category: 'fps',
    shortUz: 'Maksimal FPS chegarasini o‘rnatish',
    descriptionUz:
      "Ekrandagi soniyasiga kadrlar soni (FPS) chegarasini belgilaydi. CS 1.6 fizikasi uchun 101 eng ideal qiymat.",
    defaultValue: '72',
    access: 'normal',
    usageTipUz:
      "CS 1.6 da fps_max 101 qo'yish sakrash va otishni sezilarli silliqlashtiradi.",
    examples: [
      { value: 'fps_max 101', meaning: 'Klassik turnir FPS (eng yaxshi)' },
      { value: 'fps_max 99.5', meaning: 'Ba’zi serverlarda bhop uchun qulay' },
      { value: 'fps_max 60', meaning: 'Kuchsiz noutbuklar uchun' },
    ],
    counterpart: 'fps_max 400',
    tags: ['fps', 'qotish', 'optimallashtirish', '101', 'silliq'],
  },
  {
    id: 'cs16-net-graph',
    game: 'cs16',
    command: 'net_graph 3',
    category: 'fps',
    shortUz: 'FPS, Ping va Loss ko‘rsatkichi',
    descriptionUz:
      "Ekranning pastki burchagida FPS, ping, yo'qotilgan paketlar (loss) va choke qiymatlarini ko'rsatadi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "3-rejim grafik chiziqsiz ixcham raqamlarni ko'rsatadi va o'yinga xalaqit bermaydi.",
    examples: [
      { value: 'net_graph 0', meaning: 'Yashirish' },
      { value: 'net_graph 1', meaning: 'Grafik chizig‘i bilan' },
      { value: 'net_graph 3', meaning: 'Ixcham FPS va ping (tavsiya etiladi)' },
    ],
    counterpart: 'cl_hud_telemetry_frametime_show 2',
    tags: ['fps', 'ping', 'net_graph', 'lag', 'loss'],
  },
  {
    id: 'cs16-hud-fastswitch',
    game: 'cs16',
    command: 'hud_fastswitch 1',
    category: 'fps',
    shortUz: 'Qurolni tez almashtirish',
    descriptionUz:
      "1, 2, 3 tugmalarini bosganda sichqonchani bosib tasdiqlamasdan, qurolni darhol qo'lga oladi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Har bir CS 1.6 o'yinchisi birinchi bo'lib yoqishi kerak bo'lgan buyruq.",
    examples: [
      { value: 'hud_fastswitch 1', meaning: 'Darhol almashtirish' },
      { value: 'hud_fastswitch 0', meaning: 'Sichqoncha bilan tasdiqlash' },
    ],
    tags: ['qurol', 'tez', 'fastswitch', 'almashish'],
  },
  {
    id: 'cs16-cl-righthand',
    game: 'cs16',
    command: 'cl_righthand 1',
    category: 'fps',
    shortUz: 'Qurolni o‘ng yoki chap qo‘lda ushlash',
    descriptionUz:
      "Qurol modelini ekranning o'ng yoki chap tomoniga o'tkazadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "CS 1.6 da 0 chap qo'l, 1 o'ng qo'l. CS2 da buning o'rniga switchhands ishlaydi.",
    examples: [
      { value: 'cl_righthand 1', meaning: 'O‘ng qo‘l' },
      { value: 'cl_righthand 0', meaning: 'Chap qo‘l' },
    ],
    counterpart: 'switchhands',
    tags: ['qol', 'chap qol', 'ong qol', 'hand'],
  },
  {
    id: 'cs16-cl-shadows',
    game: 'cs16',
    command: 'cl_shadows 0',
    category: 'fps',
    shortUz: 'O‘yinchi soyalarini o‘chirish (FPS)',
    descriptionUz:
      "O'yinchilar ostidagi yumaloq soyalarni o'chiradi va eski kompyuterlarda FPSni oshiradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Dushmanni devor burchagida soyasidan payqash uchun 1 qoldirish ham foydali.",
    examples: [
      { value: 'cl_shadows 0', meaning: 'Soyalarsiz (biroz ko‘proq FPS)' },
      { value: 'cl_shadows 1', meaning: 'Soyalar yoqilgan' },
    ],
    tags: ['soya', 'fps', 'grafika'],
  },
  {
    id: 'cs16-cl-weather',
    game: 'cs16',
    command: 'cl_weather 0',
    category: 'fps',
    shortUz: 'Yomg‘ir va qorni o‘chirish (Aztec)',
    descriptionUz:
      "Aztec kabi xaritalardagi yomg'ir va qor effektlarini o'chirib, FPS va ko'rinishni yaxshilaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "O'yin ovozi ham tiniqlashadi, yomg'ir shovqini yo'qoladi.",
    examples: [
      { value: 'cl_weather 0', meaning: 'Yomg‘ir/qorni o‘chirish' },
      { value: 'cl_weather 1', meaning: 'Ob-havo effektini yoqish' },
    ],
    tags: ['yomgir', 'qor', 'fps', 'aztec', 'grafika'],
  },
  {
    id: 'cs16-r-decals',
    game: 'cs16',
    command: 'r_decals 0',
    category: 'fps',
    shortUz: 'O‘q izlari va qonni kamaytirish',
    descriptionUz:
      "Devordagi o'q teshiklari, qon va portlash izlari sonini cheklaydi. FPSni sezilarli ko'taradi.",
    defaultValue: '300',
    access: 'normal',
    usageTipUz:
      "mp_decals 0 bilan birga yozsangiz, devorlar toza qoladi.",
    examples: [
      { value: 'r_decals 0', meaning: 'Hech qanday iz yo‘q (maksimal FPS)' },
      { value: 'r_decals 300', meaning: 'Standart izlar' },
    ],
    tags: ['qon', 'iz', 'fps', 'devor', 'optimallashtirish'],
  },
  {
    id: 'cs16-brightness',
    game: 'cs16',
    command: 'brightness 3',
    category: 'fps',
    shortUz: 'Ekran yorug‘ligini oshirish',
    descriptionUz:
      "Qorong'u burchaklar va tunnellarni yorug'roq ko'rish uchun umumiy yorqinlikni oshiradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "gamma 3 bilan birga ishlatsangiz dushmanlar qorong'u joylarda aniqroq ko'rinadi.",
    examples: [
      { value: 'brightness 1', meaning: 'Standart' },
      { value: 'brightness 3', meaning: 'Yorug‘roq ko‘rinish' },
    ],
    tags: ['yoruglik', 'qorongu', 'gamma', 'ekran'],
  },
  {
    id: 'cs16-gl-fog',
    game: 'cs16',
    command: 'gl_fog 0',
    category: 'fps',
    shortUz: 'Xaritadagi tumanni o‘chirish',
    descriptionUz:
      "Ba'zi xaritalardagi (masalan, de_aztec yoki zombi serverlari) tumanni yo'qotadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Uzoq masofani aniq ko'rish va FPS oshirish uchun foydali.",
    examples: [
      { value: 'gl_fog 0', meaning: 'Tuman o‘chirilgan' },
      { value: 'gl_fog 1', meaning: 'Tuman yoqilgan' },
    ],
    tags: ['tuman', 'fps', 'korish'],
  },
  {
    id: 'cs16-cl-showfps',
    game: 'cs16',
    command: 'cl_showfps 1',
    category: 'fps',
    shortUz: 'Yuqori chap burchakda oddiy FPS',
    descriptionUz:
      "Ekranning tepa chap qismida faqat FPS raqamini yashil/oq rangda ko'rsatadi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "net_graph ga qaraganda sodda va kam joy egallaydi.",
    examples: [
      { value: 'cl_showfps 1', meaning: 'FPS ni yoqish' },
      { value: 'cl_showfps 0', meaning: 'FPS ni o‘chirish' },
    ],
    counterpart: 'cl_showfps 1',
    tags: ['fps', 'korsatkich'],
  },

  // Nishon (Crosshair)
  {
    id: 'cs16-cl-crosshair-size',
    game: 'cs16',
    command: 'cl_crosshair_size small',
    category: 'crosshair',
    shortUz: 'Nishon o‘lchamini o‘zgartirish',
    descriptionUz:
      "Ekrandagi nishon (pritsel) hajmini kichik, o'rtacha yoki katta qiladi.",
    defaultValue: 'auto',
    access: 'normal',
    usageTipUz:
      "Headshot (boshga) aniq otish uchun small (kichik) ko'pchilik pro-o'yinchilar tanlovidir.",
    examples: [
      { value: 'cl_crosshair_size small', meaning: 'Kichik (aniq otish)' },
      { value: 'cl_crosshair_size medium', meaning: 'O‘rtacha' },
      { value: 'cl_crosshair_size large', meaning: 'Katta' },
    ],
    counterpart: 'cl_crosshairsize 2',
    tags: ['nishon', 'pritsel', 'crosshair', 'kichik', 'headshot'],
  },
  {
    id: 'cs16-cl-crosshair-color',
    game: 'cs16',
    command: 'cl_crosshair_color "50 250 50"',
    category: 'crosshair',
    shortUz: 'Nishon rangini RGB bo‘yicha qo‘yish',
    descriptionUz:
      "Qizil, Yashil va Ko'k (RGB) qiymatlari orqali nishonga istalgan rang beradi.",
    defaultValue: '50 250 50',
    access: 'normal',
    usageTipUz:
      "Rangni qo'shtirnoq ichida yozing, aks holda faqat birinchi raqamni o'qiydi.",
    examples: [
      { value: 'cl_crosshair_color "50 250 50"', meaning: 'Yorqin yashil' },
      { value: 'cl_crosshair_color "0 255 255"', meaning: 'Moviy (Cyan)' },
      { value: 'cl_crosshair_color "255 255 255"', meaning: 'Sof oq' },
      { value: 'cl_crosshair_color "250 50 50"', meaning: 'Qizil' },
    ],
    counterpart: 'cl_crosshaircolor 1',
    tags: ['nishon', 'rang', 'crosshair', 'pritsel', 'yashil', 'oq'],
  },
  {
    id: 'cs16-cl-dynamiccrosshair',
    game: 'cs16',
    command: 'cl_dynamiccrosshair 0',
    category: 'crosshair',
    shortUz: 'Nishon kengaymasligini ta’minlash',
    descriptionUz:
      "Yugurganda yoki sakraganda nishon chiziqlari kengayib ketishini o'chiradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0 qo'ysangiz nishon qimirlamaydi va aniqroq ko'zlanadi.",
    examples: [
      { value: 'cl_dynamiccrosshair 0', meaning: 'Nishon qotib turadi (statik)' },
      { value: 'cl_dynamiccrosshair 1', meaning: 'Harakatda kengayadi' },
    ],
    counterpart: 'cl_crosshairstyle 4',
    tags: ['nishon', 'pritsel', 'qotirish', 'statik'],
  },
  {
    id: 'cs16-cl-crosshair-translucent',
    game: 'cs16',
    command: 'cl_crosshair_translucent 0',
    category: 'crosshair',
    shortUz: 'Nishon shaffofligini o‘chirish',
    descriptionUz:
      "Nishonni yarim shaffof holatdan to'liq yorqin, aniq ko'rinadigan holatga o'tkazadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Yorug' xaritalarda (masalan, de_dust2) 0 qo'ysangiz nishon yo'qolib qolmaydi.",
    examples: [
      { value: 'cl_crosshair_translucent 0', meaning: 'Aniq, shaffof emas' },
      { value: 'cl_crosshair_translucent 1', meaning: 'Yarim shaffof' },
    ],
    counterpart: 'cl_crosshairalpha 255',
    tags: ['nishon', 'shaffof', 'yorqin', 'dust2'],
  },
  {
    id: 'cs16-adjust-crosshair',
    game: 'cs16',
    command: 'adjust_crosshair',
    category: 'crosshair',
    shortUz: 'Nishon rangini keyingi rangga o‘tkazish',
    descriptionUz:
      "Har safar yozilganda nishon rangini oldindan belgilangan ranglar orasida almashtiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "bind \"q\" \"adjust_crosshair\" kabi tugmaga bog'lab qo'ysa ham bo'ladi.",
    examples: [
      { value: 'adjust_crosshair', meaning: 'Navbatdagi rangga o‘tish' },
    ],
    tags: ['nishon', 'rang', 'almashish'],
  },

  // Server va admin
  {
    id: 'cs16-sv-cheats',
    game: 'cs16',
    command: 'sv_cheats 1',
    category: 'server',
    shortUz: 'Chit va mashq kodlariga ruxsat berish',
    descriptionUz:
      "noclip, impulse 101, give weapon_* kabi maxsus kodlarni yoqish uchun asosiy ruxsat buyrug'i.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Yoqqandan so'ng ko'pincha xaritani qayta yuklash (changelevel de_dust2) kerak bo'ladi.",
    examples: [
      { value: 'sv_cheats 1', meaning: 'Ruxsat berish' },
      { value: 'sv_cheats 0', meaning: 'Oddiy rejimga qaytish' },
    ],
    counterpart: 'sv_cheats 1',
    tags: ['chit', 'cheats', 'ruxsat', 'noclip', 'mashq'],
  },
  {
    id: 'cs16-changelevel',
    game: 'cs16',
    command: 'changelevel de_dust2',
    category: 'server',
    shortUz: 'Xaritani (kartani) almashtirish',
    descriptionUz:
      "Serverdagi hamma o'yinchilarni uzmasdan turib boshqa xaritaga o'tkazadi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "map de_dust2 dan farqi: changelevel o'yinchilarni serverdan chiqarib yubormaydi.",
    examples: [
      { value: 'changelevel de_dust2', meaning: 'Dust2 ga o‘tish' },
      { value: 'changelevel de_inferno', meaning: 'Inferno ga o‘tish' },
      { value: 'changelevel de_nuke', meaning: 'Nuke ga o‘tish' },
      { value: 'changelevel fy_snow', meaning: 'Fy_snow ga o‘tish' },
    ],
    counterpart: 'changelevel de_mirage',
    tags: ['xarita', 'karta', 'map', 'dust2', 'inferno', 'almashish'],
  },
  {
    id: 'cs16-sv-alltalk',
    game: 'cs16',
    command: 'sv_alltalk 1',
    category: 'server',
    shortUz: 'Hamma jamoalar bir-birini eshitishi',
    descriptionUz:
      "Mikrofon yoqilganda T va CT jamoalari o'zaro gaplasha olishini ta'minlaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Do'stlar bilan o'ynaganda 1 qo'ysangiz quvnoq muloqot bo'ladi.",
    examples: [
      { value: 'sv_alltalk 1', meaning: 'Hamma bir-birini eshitadi' },
      { value: 'sv_alltalk 0', meaning: 'Faqat o‘z jamoasi eshitadi' },
    ],
    counterpart: 'sv_alltalk 1',
    tags: ['mikrofon', 'ovoz', 'gaplashish', 'alltalk'],
  },
  {
    id: 'cs16-status',
    game: 'cs16',
    command: 'status',
    category: 'server',
    shortUz: 'O‘yinchilar ID va SteamID ro‘yxati',
    descriptionUz:
      "Serverdagi barcha o'yinchilarning ismi, ID raqami, SteamID va pingini konsolga chiqaradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Kimgadir kick yoki ban berishdan oldin uning #ID raqamini shu yerdan olasiz.",
    examples: [
      { value: 'status', meaning: 'O‘yinchilar ro‘yxatini ko‘rish' },
    ],
    counterpart: 'status',
    tags: ['oyinchi', 'id', 'steamid', 'status', 'admin'],
  },
  {
    id: 'cs16-kick',
    game: 'cs16',
    command: 'kick "Ism"',
    category: 'server',
    shortUz: 'O‘yinchini serverdan chiqarish',
    descriptionUz:
      "Ko'rsatilgan ism yoki #ID ga ega o'yinchini serverdan haydaydi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Agar ismida bo'sh joy bo'lsa, qo'shtirnoq ichida yozing: kick \"Ali Vali\".",
    examples: [
      { value: 'kick "Player"', meaning: 'Ismi bo‘yicha chiqarish' },
      { value: 'kick #5', meaning: 'ID raqami bo‘yicha chiqarish' },
    ],
    counterpart: 'kick "Ism"',
    tags: ['kick', 'haydash', 'admin', 'server'],
  },
  {
    id: 'cs16-sv-password',
    game: 'cs16',
    command: 'sv_password "parol"',
    category: 'server',
    shortUz: 'Serverga parol qo‘yish',
    descriptionUz:
      "Begona o'yinchilar kirmasligi uchun lokal yoki shaxsiy serverga parol o'rnatadi.",
    defaultValue: '""',
    access: 'admin',
    usageTipUz:
      "Parolni olib tashlash uchun sv_password \"\" (bo'sh qo'shtirnoq) yozing.",
    examples: [
      { value: 'sv_password "1234"', meaning: 'Parol o‘rnatish' },
      { value: 'sv_password ""', meaning: 'Parolni olib tashlash' },
    ],
    counterpart: 'sv_password "parol"',
    tags: ['parol', 'password', 'server', 'yopish'],
  },
  {
    id: 'cs16-connect',
    game: 'cs16',
    command: 'connect IP:PORT',
    category: 'server',
    shortUz: 'IP manzil orqali serverga ulanish',
    descriptionUz:
      "To'g'ridan-to'g'ri IP manzil va port yordamida CS 1.6 serveriga kiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Misol: connect 192.168.1.10:27015 (lokal tarmoqda do'stingizga ulanish).",
    examples: [
      { value: 'connect 192.168.1.5:27015', meaning: 'Lokal Wi-Fi/LAN serverga kirish' },
    ],
    counterpart: 'connect IP:PORT',
    tags: ['ulanish', 'ip', 'server', 'lan', 'dostlar'],
  },
  {
    id: 'cs16-record',
    game: 'cs16',
    command: 'record mening_oyinim',
    category: 'server',
    shortUz: 'O‘yinni video (demo) qilib yozib olish',
    descriptionUz:
      "O'yin jarayonini kichik hajmdagi .dem fayli ko'rinishida yozib oladi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "To'xtatish uchun stop, tomosha qilish uchun viewdemo mening_oyinim yozing.",
    examples: [
      { value: 'record oyin1', meaning: 'Yozishni boshlash' },
      { value: 'stop', meaning: 'Yozishni to‘xtatish' },
      { value: 'viewdemo oyin1', meaning: 'Yozilgan demoni ko‘rish' },
    ],
    counterpart: 'record mening_oyinim',
    tags: ['demo', 'video', 'yozish', 'record'],
  },
  {
    id: 'cs16-volume',
    game: 'cs16',
    command: 'volume 0.5',
    category: 'server',
    shortUz: 'Umumiy o‘yin ovozi balandligi',
    descriptionUz:
      "O'yin ichidagi qadam, o'q va bomba tovushlarining umumiy balandligini sozlaydi.",
    defaultValue: '0.8',
    access: 'normal',
    usageTipUz:
      "Quloqchin (naushnik) da 0.3–0.6 oralig'i qulay va qadam tovushi aniq eshitiladi.",
    examples: [
      { value: 'volume 0.2', meaning: 'Past ovoz' },
      { value: 'volume 0.5', meaning: 'O‘rtacha qulay ovoz' },
      { value: 'volume 1', meaning: 'Maksimal balandlik' },
    ],
    counterpart: 'volume 0.5',
    tags: ['ovoz', 'balandlik', 'volume', 'quloqchin'],
  },
  {
    id: 'cs16-sensitivity',
    game: 'cs16',
    command: 'sensitivity 2.2',
    category: 'server',
    shortUz: 'Sichqoncha sezgirligi',
    descriptionUz:
      "Sichqonchani qimirlatganda ekran va nishon qanchalik tez aylanishini belgilaydi.",
    defaultValue: '3',
    access: 'normal',
    usageTipUz:
      "Pastroq qiymat (1.5–2.5) uzoq masofaga aniq otishni osonlashtiradi.",
    examples: [
      { value: 'sensitivity 1.5', meaning: 'Sekin va aniq (snayper/pro)' },
      { value: 'sensitivity 2.2', meaning: 'O‘rtacha muvozanat' },
      { value: 'sensitivity 3.5', meaning: 'Tez aylanish' },
    ],
    counterpart: 'sensitivity 1.2',
    tags: ['sichqoncha', 'mishka', 'sens', 'sezgirlik'],
  },

  // Tarmoq (Rate)
  {
    id: 'cs16-rate',
    game: 'cs16',
    command: 'rate 100000',
    category: 'network',
    shortUz: 'Serverdan qabul qilinadigan ma’lumot tezligi',
    descriptionUz:
      "Internet orqali serverdan sekundiga maksimal qancha bayt ma'lumot olishni belgilaydi.",
    defaultValue: '30000',
    access: 'normal',
    usageTipUz:
      "Hozirgi tez internetda rate 100000 (eski versiyalarda 25000) eng yaxshi natija beradi.",
    examples: [
      { value: 'rate 25000', meaning: 'Eski CS 1.6 serverlari uchun' },
      { value: 'rate 100000', meaning: 'Zamonaviy Steam / ReHLDS serverlar' },
    ],
    counterpart: 'rate 786432',
    tags: ['internet', 'rate', 'lag', 'ping', 'tarmoq'],
  },
  {
    id: 'cs16-cl-updaterate',
    game: 'cs16',
    command: 'cl_updaterate 101',
    category: 'network',
    shortUz: 'Serverdan yangilanish chastotasi',
    descriptionUz:
      "Server sekundiga necha marta o'yinchilar joylashuvi haqida ma'lumot yuborishini so'raydi.",
    defaultValue: '60',
    access: 'normal',
    usageTipUz:
      "cl_cmdrate 101 va fps_max 101 bilan birga yozilsa, o'qlar aniqroq ro'yxatdan o'tadi.",
    examples: [
      { value: 'cl_updaterate 60', meaning: 'Standart' },
      { value: 'cl_updaterate 101', meaning: 'Optimal (1000 FPS serverlar)' },
    ],
    tags: ['rate', 'lag', 'ping', 'oq', 'yangilanish'],
  },
  {
    id: 'cs16-cl-cmdrate',
    game: 'cs16',
    command: 'cl_cmdrate 101',
    category: 'network',
    shortUz: 'Serverga yuboriladigan paketlar soni',
    descriptionUz:
      "Sizning kompyuteringiz sekundiga serverga nechta buyruq (harakat va o'q) yuborishini belgilaydi.",
    defaultValue: '60',
    access: 'normal',
    usageTipUz:
      "Odatda FPS dan biroz yuqori (masalan, 101 yoki 105) qo'yiladi.",
    examples: [
      { value: 'cl_cmdrate 101', meaning: 'Klassik turnir qiymati' },
      { value: 'cl_cmdrate 105', meaning: 'Choke bo‘lmasligi uchun' },
    ],
    tags: ['rate', 'cmdrate', 'lag', 'paket'],
  },
  {
    id: 'cs16-ex-interp',
    game: 'cs16',
    command: 'ex_interp 0.01',
    category: 'network',
    shortUz: 'Model silliqligi va o‘q aniqligi',
    descriptionUz:
      "O'yinchilar harakatini taxmin qilish oralig'ini belgilaydi (1 / cl_updaterate formulasi bilan).",
    defaultValue: '0.1',
    access: 'normal',
    usageTipUz:
      "cl_updaterate 101 bo'lganda ex_interp 0.01 qo'yish o'qlarning aniq tegishini ta'minlaydi.",
    examples: [
      { value: 'ex_interp 0.01', meaning: 'Aniq hitreg (101 updaterate uchun)' },
      { value: 'ex_interp 0', meaning: 'Avtomatik hisoblash' },
    ],
    tags: ['interp', 'hitreg', 'oq', 'aniqlik', 'rate'],
  },

  // Qurol va chiqitlar
  {
    id: 'cs16-impulse-101',
    game: 'cs16',
    command: 'impulse 101',
    category: 'weapons',
    shortUz: 'Darhol $16,000 pul olish',
    descriptionUz:
      "Chit rejimi yoqilgan lokal serverda sizning hisobingizga bir zumda maksimal $16,000 pul qo'shadi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 yoqilgan bo'lishi shart. Istasangiz bind \"p\" \"impulse 101\" qilib bog'lab oling.",
    examples: [
      { value: 'impulse 101', meaning: 'Hisobga $16,000 qo‘shish' },
    ],
    counterpart: 'mp_maxmoney 60000; mp_startmoney 60000',
    tags: ['pul', '16000', 'impulse', 'chit', 'money'],
  },
  {
    id: 'cs16-give-ak47',
    game: 'cs16',
    command: 'give weapon_ak47',
    category: 'weapons',
    shortUz: 'AK-47 avtomatini olish',
    descriptionUz:
      "O'yinchi qo'liga bepul AK-47 avtomatini beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 yoqilgach xaritani qayta yuklang. Boshqa qurollar ham xuddi shunday yoziladi.",
    examples: [
      { value: 'give weapon_ak47', meaning: 'AK-47' },
      { value: 'give weapon_m4a1', meaning: 'M4A1' },
      { value: 'give weapon_awp', meaning: 'AWP snayper' },
      { value: 'give weapon_deagle', meaning: 'Desert Eagle' },
    ],
    counterpart: 'give weapon_ak47',
    tags: ['ak47', 'm4a1', 'awp', 'qurol', 'berish', 'give'],
  },
  {
    id: 'cs16-give-grenades',
    game: 'cs16',
    command: 'give weapon_hegrenade',
    category: 'weapons',
    shortUz: 'Granatalarni bepul olish',
    descriptionUz:
      "Portlovchi, ko'r qiluvchi yoki tutunli granata beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 kerak. Tutun uchun smokegrenade, yorug'lik uchun flashbang yozing.",
    examples: [
      { value: 'give weapon_hegrenade', meaning: 'Portlovchi granata (HE)' },
      { value: 'give weapon_flashbang', meaning: 'Flesh (Flash)' },
      { value: 'give weapon_smokegrenade', meaning: 'Tutun (Smoke)' },
    ],
    counterpart: 'give weapon_smokegrenade',
    tags: ['granata', 'smoke', 'flash', 'he', 'bomba'],
  },
  {
    id: 'cs16-god',
    game: 'cs16',
    command: 'god',
    category: 'weapons',
    shortUz: 'O‘lmaslik rejimi (God mode)',
    descriptionUz:
      "O'yinchiga o'q, granata va balandlikdan tushish zarari o'tmaydigan qiladi.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "Faqat sv_cheats 1 yoqilgan lokal serverda ishlaydi. Yana yozsangiz o'chadi.",
    examples: [
      { value: 'god', meaning: 'O‘lmaslikni yoqish yoki o‘chirish' },
    ],
    counterpart: 'god',
    tags: ['olmaslik', 'jon', 'god', 'chit', 'immortal'],
  },
  {
    id: 'cs16-notarget',
    game: 'cs16',
    command: 'notarget',
    category: 'weapons',
    shortUz: 'Botlar sizga otmasligi (ko‘rinmaslik)',
    descriptionUz:
      "Botlar sizni payqamaydi va sizga qarata o'q uzmaydi.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 bilan ishlaydi. O'yin ichidagi yashirin joylarni ko'rish uchun qulay.",
    examples: [
      { value: 'notarget', meaning: 'Ko‘rinmas nishon rejimini almashtirish' },
    ],
    tags: ['korinmas', 'bot', 'chit', 'notarget'],
  },
  {
    id: 'cs16-give-armor',
    game: 'cs16',
    command: 'give item_assaultsuit',
    category: 'weapons',
    shortUz: 'Bronjilet va kaska (100 armor)',
    descriptionUz:
      "To'liq himoya — 100 ta zirh va bosh uchun kaska beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "item_kevlar faqat bronjilet beradi (kaskasiz).",
    examples: [
      { value: 'give item_assaultsuit', meaning: 'Bronjilet + kaska' },
      { value: 'give item_kevlar', meaning: 'Faqat bronjilet' },
      { value: 'give item_thighpack', meaning: 'Bomba zararsizlantirish to‘plami' },
    ],
    counterpart: 'give item_assaultsuit',
    tags: ['bronjilet', 'kaska', 'armor', 'himoya'],
  },
  {
    id: 'cs16-give-c4',
    game: 'cs16',
    command: 'give weapon_c4',
    category: 'weapons',
    shortUz: 'C4 bombasini olish',
    descriptionUz:
      "O'yinchiga bomba o'rnatish uchun C4 beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 kerak. Faqat bomba xaritalarida (de_*) o'rnatish mumkin.",
    examples: [
      { value: 'give weapon_c4', meaning: 'C4 bomba' },
    ],
    counterpart: 'give weapon_c4',
    tags: ['bomba', 'c4', 'berish'],
  },
  {
    id: 'cs16-kill',
    game: 'cs16',
    command: 'kill',
    category: 'weapons',
    shortUz: 'O‘z-o‘zini o‘ldirish (tiqilib qolganda)',
    descriptionUz:
      "O'yinchi xaritada qisilib qolganda yoki tez yangi raund boshlash kerak bo'lganda o'zini o'ldiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Oddiy serverda ham ishlaydi, ammo $300 jarima yoki -1 frag yoziladi.",
    examples: [
      { value: 'kill', meaning: 'Tezda o‘z joniga qasd qilish' },
    ],
    counterpart: 'kill',
    tags: ['olish', 'kill', 'tiqilib qolish'],
  },
  {
    id: 'cs16-sv-infinite-ammo-note',
    game: 'cs16',
    command: 'give ammo_556nato',
    category: 'weapons',
    shortUz: 'O‘q-dori to‘ldirish (5.56 / 7.62 / AWP)',
    descriptionUz:
      "CS 1.6 da cheksiz o'q buyrug'i yo'q, ammo kerakli kalibrdagi o'qni alohida olish mumkin.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "M4A1 uchun 556nato, AK-47 uchun 762nato, AWP uchun 338magnum yozing.",
    examples: [
      { value: 'give ammo_762nato', meaning: 'AK-47 o‘qlari' },
      { value: 'give ammo_556nato', meaning: 'M4A1 o‘qlari' },
      { value: 'give ammo_338magnum', meaning: 'AWP o‘qlari' },
      { value: 'give ammo_50ae', meaning: 'Desert Eagle o‘qlari' },
    ],
    counterpart: 'sv_infinite_ammo 1',
    tags: ['oq', 'patron', 'ammo', 'ak47', 'awp', 'deagle'],
  },
  {
    id: 'cs16-sv-voiceenable',
    game: 'cs16',
    command: 'voice_enable 0',
    category: 'server',
    shortUz: 'O‘yinchilar mikrofonini o‘chirish',
    descriptionUz:
      "Serverda shovqin qilayotgan barcha o'yinchilarning ovozini bir zumda o'chirib qo'yadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Diqqatni jamlash (clutch) paytida juda foydali. Yoqish uchun voice_enable 1.",
    examples: [
      { value: 'voice_enable 0', meaning: 'Hamma ovozni o‘chirish' },
      { value: 'voice_enable 1', meaning: 'Ovozni qayta yoqish' },
    ],
    counterpart: 'voice_modenable 0',
    tags: ['mikrofon', 'ovoz', 'mute', 'shovqin'],
  },
  {
    id: 'cs16-hud-saytext-time',
    game: 'cs16',
    command: 'hud_saytext_time 5',
    category: 'fps',
    shortUz: 'Chat xabarlari ko‘rinish vaqti',
    descriptionUz:
      "Ekrandagi chat yozuvlari necha soniya turib yo'qolishini belgilaydi.",
    defaultValue: '5',
    access: 'normal',
    usageTipUz:
      "0 qo'ysangiz chat butunlay ko'rinmaydi — xalaqit bermaydi.",
    examples: [
      { value: 'hud_saytext_time 0', meaning: 'Chatni yashirish' },
      { value: 'hud_saytext_time 5', meaning: 'Standart 5 soniya' },
    ],
    tags: ['chat', 'xabar', 'ekran'],
  },
  {
    id: 'cs16-m-rawinput',
    game: 'cs16',
    command: 'm_rawinput 1',
    category: 'server',
    shortUz: 'Sichqoncha Windows tezlatishini o‘chirish',
    descriptionUz:
      "Sichqoncha signalini Windows sozlamalarini chetlab o'tib, to'g'ridan-to'g'ri o'yinga uzatadi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Bu yoqilsa sichqoncha harakati aniq va bir xil (professional) bo'ladi.",
    examples: [
      { value: 'm_rawinput 1', meaning: 'To‘g‘ridan-to‘g‘ri aniq signal' },
      { value: 'm_rawinput 0', meaning: 'Windows sozlamasi bilan' },
    ],
    tags: ['sichqoncha', 'aim', 'aniqlik', 'rawinput'],
  },
  {
    id: 'cs16-cl-corpsestay',
    game: 'cs16',
    command: 'cl_corpsestay 10',
    category: 'fps',
    shortUz: 'Yerdagi murdalarning yo‘qolish vaqti',
    descriptionUz:
      "O'lgan o'yinchilar jasadi yerda necha soniya qolishini belgilaydi.",
    defaultValue: '600',
    access: 'normal',
    usageTipUz:
      "Kichik qiymat (0–10) eski kompyuterlarda FPSni yaxshilaydi va ko'rinishni ochadi.",
    examples: [
      { value: 'cl_corpsestay 0', meaning: 'Darhol yo‘qoladi (maksimal FPS)' },
      { value: 'cl_corpsestay 600', meaning: 'Raund oxirigacha qoladi' },
    ],
    tags: ['fps', 'grafika', 'optimallashtirish'],
  },
  {
    id: 'cs16-bind-example',
    game: 'cs16',
    command: 'bind "f" "buy; menuselect 4; menuselect 2"',
    category: 'server',
    shortUz: 'Tugmaga buyruq bog‘lash (Bind)',
    descriptionUz:
      "Istalgan tugmani bosganda bitta yoki bir nechta konsol kodini avtomatik ishga tushiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Masalan: bind \"v\" \"cl_righthand 0\" yoki sakrashni sichqoncha g'ildiragiga: bind \"mwheeldown\" \"+jump\".",
    examples: [
      { value: 'bind "mwheeldown" "+jump"', meaning: 'G‘ildirak pastga — sakrash (bhop)' },
      { value: 'bind "v" "say salom"', meaning: 'V tugmasida chatga salom yozish' },
      { value: 'unbind "v"', meaning: 'Tugmadagi bog‘lanishni o‘chirish' },
    ],
    counterpart: 'bind "mwheeldown" "+jump"',
    tags: ['bind', 'tugma', 'boglash', 'sakrash', 'bhop'],
  },
  {
    id: 'cs16-rcon-password',
    game: 'cs16',
    command: 'rcon_password "parol"',
    category: 'server',
    shortUz: 'Serverni masofadan boshqarish (RCON)',
    descriptionUz:
      "Admin parolini kiritib, oddiy o'yinchi sifatida turib server buyruqlarini bajarish imkonini beradi.",
    defaultValue: '""',
    access: 'admin',
    usageTipUz:
      "Avval parolni kiriting, keyin har qanday server kodini rcon bilan boshlang: rcon sv_gravity 100.",
    examples: [
      { value: 'rcon_password "admin123"', meaning: 'RCON ga kirish' },
      { value: 'rcon sv_restart 1', meaning: 'Masofadan restart berish' },
    ],
    counterpart: 'rcon_password "parol"',
    tags: ['admin', 'rcon', 'server', 'boshqarish'],
  },
  ...CS16_COMMANDS_EXTRA,
];
