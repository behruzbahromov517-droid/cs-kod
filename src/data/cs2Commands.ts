import { CategoryMeta, CsCommand } from '../types/commands';
import { CS2_COMMANDS_EXTRA } from './cs2CommandsExtra';

export const CS2_CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'practice', label: 'Mashq va uchish' },
  { id: 'economy', label: 'Pul va raund' },
  { id: 'bots', label: 'Botlar' },
  { id: 'fps', label: 'FPS va telemetriya' },
  { id: 'crosshair', label: 'Nishon (Crosshair)' },
  { id: 'viewmodel', label: 'Qo‘l va Radar' },
  { id: 'server', label: 'Server va demo' },
  { id: 'weapons', label: 'Qurol berish (Give)' },
];

export const CS2_COMMANDS: CsCommand[] = [
  // Mashq va uchish
  {
    id: 'cs2-sv-cheats',
    game: 'cs2',
    command: 'sv_cheats 1',
    category: 'practice',
    shortUz: 'Mashq va maxsus kodlarga ruxsat berish',
    descriptionUz:
      "CS2 da granata chizig'i, noclip, cheksiz o'q, devordan ko'rish (impacts) va qurol berish kodlarini yoqadi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Faqat lokal mashq (Practice) yoki shaxsiy serverda ishlaydi. Premier va rasmiy matchlarda ishlamaydi.",
    examples: [
      { value: 'sv_cheats 1', meaning: 'Mashq kodlarini yoqish' },
      { value: 'sv_cheats 0', meaning: 'Oddiy o‘yinga qaytish' },
    ],
    counterpart: 'sv_cheats 1',
    tags: ['chit', 'cheats', 'mashq', 'ruxsat', 'noclip'],
  },
  {
    id: 'cs2-noclip',
    game: 'cs2',
    command: 'noclip',
    category: 'practice',
    shortUz: 'Devorlardan o‘tib uchish rejimi',
    descriptionUz:
      "Xarita bo'ylab erkin uchish va devor ichidan o'tish imkonini beradi. Granata tushgan joyni tez ko'rish uchun juda qulay.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "Tugmaga bog'lab qo'yish tavsiya etiladi: bind \"alt\" \"noclip\".",
    examples: [
      { value: 'noclip', meaning: 'Uchishni yoqish yoki o‘chirish' },
      { value: 'bind "n" "noclip"', meaning: 'N tugmasi bilan uchish' },
    ],
    counterpart: 'noclip',
    tags: ['uchish', 'fly', 'devor', 'noclip', 'mashq'],
  },
  {
    id: 'cs2-sv-gravity',
    game: 'cs2',
    command: 'sv_gravity 100',
    category: 'practice',
    shortUz: 'Uchish va past gravitatsiya',
    descriptionUz:
      "CS2 da ham tortishish kuchini kamaytirib baland sakrash va havoda sekin tushish mumkin.",
    defaultValue: '800',
    access: 'cheats',
    usageTipUz:
      "CS 1.6 dan farqi: CS2 da avval sv_cheats 1 yozish shart.",
    examples: [
      { value: 'sv_gravity 800', meaning: 'Standart gravitatsiya' },
      { value: 'sv_gravity 400', meaning: 'Yengil oy gravitatsiyasi' },
      { value: 'sv_gravity 100', meaning: 'Havoda uchish effekti' },
    ],
    counterpart: 'sv_gravity 100',
    tags: ['uchish', 'gravitatsiya', 'gravity', 'sakrash', 'fly'],
  },
  {
    id: 'cs2-sv-infinite-ammo',
    game: 'cs2',
    command: 'sv_infinite_ammo 1',
    category: 'practice',
    shortUz: 'Cheksiz o‘q va granatalar',
    descriptionUz:
      "Qurol o'qlari va granatalar hech qachon tugamaydi — otish va tutun tashlashni tinimsiz mashq qilish mumkin.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "1 — umuman qayta zaryadlamaydi, 2 — magazin tugaydi, ammo zaxira o'q cheksiz.",
    examples: [
      { value: 'sv_infinite_ammo 0', meaning: 'O‘chirish' },
      { value: 'sv_infinite_ammo 1', meaning: 'Qayta zaryadlamasdan cheksiz' },
      { value: 'sv_infinite_ammo 2', meaning: 'Zaxira o‘q va granata cheksiz' },
    ],
    counterpart: 'give ammo_556nato',
    tags: ['cheksiz', 'oq', 'patron', 'granata', 'ammo', 'mashq'],
  },
  {
    id: 'cs2-grenade-trajectory',
    game: 'cs2',
    command: 'sv_grenade_trajectory_prac_pipreview 1',
    category: 'practice',
    shortUz: 'Granata tushish kamerasi (kichik oyna)',
    descriptionUz:
      "CS2 ning yangi imkoniyati: granatani otishdan oldin u qayerga borib tushishini ekran chetidagi kichik oynada ko'rsatadi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Bu smoke va flash lineuplarini o'rganishda eng zo'r CS2 buyrug'i.",
    examples: [
      { value: 'sv_grenade_trajectory_prac_pipreview 1', meaning: 'Tushish oynasini yoqish' },
      { value: 'sv_grenade_trajectory_prac_pipreview 0', meaning: 'O‘chirish' },
    ],
    tags: ['granata', 'smoke', 'kamera', 'oyna', 'lineup', 'mashq'],
  },
  {
    id: 'cs2-grenade-trail',
    game: 'cs2',
    command: 'sv_grenade_trajectory_prac_trailtime 8',
    category: 'practice',
    shortUz: 'Granata uchish izini ushlab turish',
    descriptionUz:
      "Otilgan granata havodan qanday o'tganini ko'rsatuvchi chiziq necha soniya saqlanishini belgilaydi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "8–10 soniya qo'ysangiz noclip bilan uchib borib xatoni ko'rish oson.",
    examples: [
      { value: 'sv_grenade_trajectory_prac_trailtime 8', meaning: 'Chiziq 8 soniya turadi' },
      { value: 'sv_grenade_trajectory_prac_trailtime 0', meaning: 'Chiziqni o‘chirish' },
    ],
    tags: ['granata', 'chiziq', 'iz', 'mashq'],
  },
  {
    id: 'cs2-rethrow-grenade',
    game: 'cs2',
    command: 'sv_rethrow_last_grenade',
    category: 'practice',
    shortUz: 'Oxirgi granatani qayta otish',
    descriptionUz:
      "Siz eng oxirgi marta otgan granatani xuddi o'sha nuqta va burchakdan avtomatik qaytadan otadi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Tugmaga bog'lang: bind \"p\" \"sv_rethrow_last_grenade\" — flash o'zingizga qanday tushishini tekshirish uchun zo'r.",
    examples: [
      { value: 'sv_rethrow_last_grenade', meaning: 'Oxirgi granatani takrorlash' },
    ],
    tags: ['granata', 'qayta otish', 'flash', 'smoke', 'mashq'],
  },
  {
    id: 'cs2-showimpacts',
    game: 'cs2',
    command: 'sv_showimpacts 1',
    category: 'practice',
    shortUz: 'O‘q tekkan joylarni rangli ko‘rsatish',
    descriptionUz:
      "Otilgan har bir o'q devor yoki dushman tanasining qayeriga tekkanini ko'k va qizil kvadrat bilan ko'rsatadi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Sprey (recoil) va devor orqali otish (wallbang) ni o'rganish uchun foydali.",
    examples: [
      { value: 'sv_showimpacts 1', meaning: 'O‘q nuqtalarini yoqish' },
      { value: 'sv_showimpacts 0', meaning: 'O‘chirish' },
    ],
    tags: ['oq', 'sprey', 'wallbang', 'mashq', 'impacts'],
  },
  {
    id: 'cs2-god',
    game: 'cs2',
    command: 'god',
    category: 'practice',
    shortUz: 'O‘lmaslik rejimi',
    descriptionUz:
      "Sizga hech qanday zarar (o'q, olov, granata) ta'sir qilmaydi.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 yoqilgan bo'lishi kerak. Hamma uchun birdek yoqish: gods.",
    examples: [
      { value: 'god', meaning: 'Faqat o‘zingiz uchun o‘lmaslik' },
      { value: 'gods', meaning: 'Serverdagi hamma uchun o‘lmaslik' },
    ],
    counterpart: 'god',
    tags: ['olmaslik', 'jon', 'god', 'mashq'],
  },
  {
    id: 'cs2-buddha',
    game: 'cs2',
    command: 'buddha',
    category: 'practice',
    shortUz: 'Jon 1 dan tushmaydi (sinov uchun)',
    descriptionUz:
      "Zarar yetganda joningiz kamayadi, ammo 1 HP dan pastga tushib o'lib qolmaysiz.",
    defaultValue: 'off',
    access: 'cheats',
    usageTipUz:
      "Molotov yoki HE granata qancha zarar berishini ko'rib turish uchun god dan qulayroq.",
    examples: [
      { value: 'buddha', meaning: '1 HP dan tushmaslikni yoqish' },
    ],
    tags: ['jon', 'hp', 'molotov', 'zarar', 'mashq'],
  },
  {
    id: 'cs2-ammo-grenade-limit',
    game: 'cs2',
    command: 'ammo_grenade_limit_total 5',
    category: 'practice',
    shortUz: 'Bir vaqtda barcha turdagi granatani olish',
    descriptionUz:
      "Odatda ko'pi bilan 4 ta granata olish mumkin, bu kod bilan 5 tasini birdan ko'tarish mumkin.",
    defaultValue: '4',
    access: 'cheats',
    usageTipUz:
      "Smoke, Flash, HE, Molotov va Decoy — barchasini birga olish uchun 5 qo'ying.",
    examples: [
      { value: 'ammo_grenade_limit_total 5', meaning: '5 ta granata olish' },
    ],
    tags: ['granata', 'limit', 'smoke', 'molotov', 'mashq'],
  },
  {
    id: 'cs2-mp-buy-anywhere',
    game: 'cs2',
    command: 'mp_buy_anywhere 1',
    category: 'practice',
    shortUz: 'Xaritaning istalgan joyida qurol olish',
    descriptionUz:
      "Bazaga qaytmasdan turib, xaritadagi har qanday nuqtada B tugmasi orqali xarid qilish imkonini beradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "mp_buytime 9999 bilan birga yozsangiz xarid hech qachon yopilmaydi.",
    examples: [
      { value: 'mp_buy_anywhere 1', meaning: 'Hamma joyda sotib olish' },
      { value: 'mp_buy_anywhere 0', meaning: 'Faqat bazada' },
    ],
    tags: ['sotib olish', 'buy', 'qurol', 'mashq'],
  },
  {
    id: 'cs2-cl-sim-grenade-hand',
    game: 'cs2',
    command: 'sv_enablebunnyhopping 1',
    category: 'practice',
    shortUz: 'Bunnyhop (tez sakrash) ga ruxsat',
    descriptionUz:
      "Sakrash paytidagi tezlik cheklovini olib tashlaydi va bhop qilishni osonlashtiradi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "sv_autobunnyhopping 1 qo'shsangiz Space tugmasini bosib turib sakray olasiz.",
    examples: [
      { value: 'sv_enablebunnyhopping 1', meaning: 'Tezlik cheklovini ochish' },
      { value: 'sv_autobunnyhopping 1', meaning: 'Avtomatik bhop (Space ushlab turish)' },
    ],
    counterpart: 'sv_airaccelerate 100',
    tags: ['bhop', 'sakrash', 'tezlik', 'uchish'],
  },
  {
    id: 'cs2-sv-regeneration-force-on',
    game: 'cs2',
    command: 'sv_regeneration_force_on 1',
    category: 'practice',
    shortUz: 'Jonning o‘zidan-o‘zi tiklanishi',
    descriptionUz:
      "Zarar yetgandan keyin o'yinchining joni avtomatik ravishda 100 HP gacha qaytib to'ladi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Do'stlar bilan 1v1 aim mashqida raund kutmasdan o'ynash uchun qulay.",
    examples: [
      { value: 'sv_regeneration_force_on 1', meaning: 'Avto-tiklanishni yoqish' },
      { value: 'sv_regeneration_force_on 0', meaning: 'O‘chirish' },
    ],
    tags: ['jon', 'hp', 'tiklanish', '1v1', 'mashq'],
  },

  // Pul va raund
  {
    id: 'cs2-mp-maxmoney',
    game: 'cs2',
    command: 'mp_maxmoney 60000',
    category: 'economy',
    shortUz: 'Maksimal pul chegarasini ko‘tarish',
    descriptionUz:
      "CS2 da pul chegarasini standart $16,000 dan $60,000 gacha (yoki undan ham ko'p) oshirish mumkin.",
    defaultValue: '16000',
    access: 'admin',
    usageTipUz:
      "Bu bilan birga mp_startmoney 60000 va mp_restartgame 1 yozing.",
    examples: [
      { value: 'mp_maxmoney 16000', meaning: 'Klassik chegara' },
      { value: 'mp_maxmoney 60000', meaning: 'Mashq uchun katta pul' },
    ],
    counterpart: 'mp_startmoney 16000',
    tags: ['pul', 'money', '60000', 'chegara'],
  },
  {
    id: 'cs2-mp-startmoney',
    game: 'cs2',
    command: 'mp_startmoney 60000',
    category: 'economy',
    shortUz: 'Boshlang‘ich pulni belgilash',
    descriptionUz:
      "O'yin boshida har bir o'yinchiga beriladigan dollar miqdori (avval mp_maxmoney ni ko'taring).",
    defaultValue: '800',
    access: 'admin',
    usageTipUz:
      "O'zgarish kuchga kirishi uchun mp_restartgame 1 buyrug'ini bering.",
    examples: [
      { value: 'mp_startmoney 800', meaning: 'Standart pistolet raundi' },
      { value: 'mp_startmoney 16000', meaning: 'Standart maksimal' },
      { value: 'mp_startmoney 60000', meaning: 'Cheksizdek katta pul' },
    ],
    counterpart: 'mp_startmoney 16000',
    tags: ['pul', 'money', 'boshlangich', 'dollar'],
  },
  {
    id: 'cs2-mp-roundtime-defuse',
    game: 'cs2',
    command: 'mp_roundtime_defuse 60',
    category: 'economy',
    shortUz: 'Bomba xaritalarida raund vaqti (60 daqiqa)',
    descriptionUz:
      "Mirage, Inferno, Dust2 kabi de_* xaritalarda bitta raundni 60 daqiqagacha uzaytiradi.",
    defaultValue: '1.92',
    access: 'admin',
    usageTipUz:
      "CS2 da faqat mp_roundtime yetarli emas — de_* xaritalar uchun mp_roundtime_defuse 60 yozish shart.",
    examples: [
      { value: 'mp_roundtime_defuse 1.92', meaning: 'Turnir standarti (1:55)' },
      { value: 'mp_roundtime_defuse 60', meaning: '1 soatlik mashq raundi' },
    ],
    counterpart: 'mp_roundtime 5',
    tags: ['vaqt', 'raund', '60', 'mashq', 'mirage'],
  },
  {
    id: 'cs2-mp-warmup-end',
    game: 'cs2',
    command: 'mp_warmup_end',
    category: 'economy',
    shortUz: 'Isinish (Warmup) ni darhol tugatish',
    descriptionUz:
      "Raund boshlanishidan oldingi isinish vaqtini kutmasdan tugatadi va o'yinni boshlaydi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Do'stlar bilan kirishingiz bilan shu kodni yozing. Aksincha boshlash uchun mp_warmup_start.",
    examples: [
      { value: 'mp_warmup_end', meaning: 'Warmup ni tugatish' },
      { value: 'mp_warmup_pausetimer 1', meaning: 'Warmup vaqtini to‘xtatib qo‘yish' },
    ],
    tags: ['warmup', 'isinish', 'tugatish', 'boshlash'],
  },
  {
    id: 'cs2-mp-restartgame',
    game: 'cs2',
    command: 'mp_restartgame 1',
    category: 'economy',
    shortUz: 'O‘yinni qayta boshlash (Restart)',
    descriptionUz:
      "Hisobni 0-0 qilib, belgilangan soniyadan keyin o'yinni yangidan boshlaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Diqqat: CS 1.6 dagi sv_restart 1 o'rniga CS2 da mp_restartgame 1 ishlaydi.",
    examples: [
      { value: 'mp_restartgame 1', meaning: '1 soniyada restart' },
      { value: 'mp_restartgame 3', meaning: '3 soniyada restart' },
    ],
    counterpart: 'sv_restart 1',
    tags: ['restart', 'qayta boshlash', 'rr'],
  },
  {
    id: 'cs2-mp-freezetime',
    game: 'cs2',
    command: 'mp_freezetime 0',
    category: 'economy',
    shortUz: 'Raund boshidagi kutish soniyasi',
    descriptionUz:
      "Raund boshlanishida joyida turib kutish vaqtini olib tashlaydi yoki o'zgartiradi.",
    defaultValue: '15',
    access: 'admin',
    usageTipUz:
      "Mashq va 1v1 o'yinlar uchun 0 qo'yish eng qulayi.",
    examples: [
      { value: 'mp_freezetime 0', meaning: 'Kutishsiz boshlash' },
      { value: 'mp_freezetime 15', meaning: 'Standart rasmiy vaqt' },
    ],
    counterpart: 'mp_freezetime 0',
    tags: ['kutish', 'freezetime', 'qotish'],
  },
  {
    id: 'cs2-mp-buytime',
    game: 'cs2',
    command: 'mp_buytime 9999',
    category: 'economy',
    shortUz: 'Qurol sotib olish vaqtini uzaytirish',
    descriptionUz:
      "CS2 da buytime soniyalarda o'lchanadi (CS 1.6 dagi kabi daqiqada emas!).",
    defaultValue: '20',
    access: 'admin',
    usageTipUz:
      "9999 yozsangiz butun raund davomida qurol va granata sotib olasiz.",
    examples: [
      { value: 'mp_buytime 20', meaning: 'Standart 20 soniya' },
      { value: 'mp_buytime 9999', meaning: 'Cheksiz xarid vaqti' },
    ],
    counterpart: 'mp_buytime 1.5',
    tags: ['sotib olish', 'buytime', 'soniya', 'qurol'],
  },
  {
    id: 'cs2-mp-drop-knife-enable',
    game: 'cs2',
    command: 'mp_drop_knife_enable 1',
    category: 'economy',
    shortUz: 'Pichoqni yerga tashlashga ruxsat (G)',
    descriptionUz:
      "G tugmasi bilan pichoqni tashlash va boshqa pichoqni olish imkonini beradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Pichoq sinab ko'rish (subclass_create) uchun albatta bu kodni 1 qo'ying.",
    examples: [
      { value: 'mp_drop_knife_enable 1', meaning: 'Pichoqni tashlash mumkin' },
      { value: 'mp_drop_knife_enable 0', meaning: 'Tashlab bo‘lmaydi' },
    ],
    tags: ['pichoq', 'knife', 'tashlash', 'drop', 'skin'],
  },
  {
    id: 'cs2-mp-autoteambalance',
    game: 'cs2',
    command: 'mp_autoteambalance 0',
    category: 'economy',
    shortUz: 'Avto-balansni o‘chirish',
    descriptionUz:
      "O'yinchi yoki botlar soni teng bo'lmasa ham avtomatik ko'chirib yubormaydi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "mp_limitteams 0 bilan birga yozilsa 1v5 yoki 1v10 o'ynash mumkin.",
    examples: [
      { value: 'mp_autoteambalance 0', meaning: 'O‘chirish' },
      { value: 'mp_autoteambalance 1', meaning: 'Yoqish' },
    ],
    counterpart: 'mp_autoteambalance 0',
    tags: ['jamoa', 'balans', '1v5', 'bot'],
  },
  {
    id: 'cs2-mp-limitteams',
    game: 'cs2',
    command: 'mp_limitteams 0',
    category: 'economy',
    shortUz: 'Jamoa soni farqini olib tashlash',
    descriptionUz:
      "Bir jamoaga xohlagancha o'yinchi yoki bot qo'shish imkonini beradi.",
    defaultValue: '2',
    access: 'admin',
    usageTipUz:
      "0 — cheklov yo'q.",
    examples: [
      { value: 'mp_limitteams 0', meaning: 'Cheklovsiz' },
      { value: 'mp_limitteams 2', meaning: 'Standart farq' },
    ],
    counterpart: 'mp_limitteams 0',
    tags: ['jamoa', 'limit', '1v5'],
  },
  {
    id: 'cs2-mp-respawn-on-death',
    game: 'cs2',
    command: 'mp_respawn_on_death_ct 1',
    category: 'economy',
    shortUz: 'O‘lgandan so‘ng darhol tirilish (DM)',
    descriptionUz:
      "Deathmatch kabi o'lgan o'yinchi darhol bazada qaytadan tiriladi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Terroristlar uchun mp_respawn_on_death_t 1 ham qo'shing.",
    examples: [
      { value: 'mp_respawn_on_death_ct 1', meaning: 'CT darhol tiriladi' },
      { value: 'mp_respawn_on_death_t 1', meaning: 'T darhol tiriladi' },
    ],
    tags: ['tirilish', 'respawn', 'dm', 'deathmatch'],
  },
  {
    id: 'cs2-mp-friendlyfire',
    game: 'cs2',
    command: 'mp_friendlyfire 0',
    category: 'economy',
    shortUz: 'O‘z jamoasiga zarar yetkazish',
    descriptionUz:
      "Jamoadoshga o'q tekkanda jon ketishini boshqaradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Do'stlar bilan erkin mashq uchun 0 qo'yish qulay.",
    examples: [
      { value: 'mp_friendlyfire 0', meaning: 'Zarar yo‘q' },
      { value: 'mp_friendlyfire 1', meaning: 'Zarar bor' },
    ],
    counterpart: 'mp_friendlyfire 0',
    tags: ['jamoadosh', 'ff', 'zarar'],
  },

  // Botlar
  {
    id: 'cs2-bot-add',
    game: 'cs2',
    command: 'bot_add',
    category: 'bots',
    shortUz: 'Bitta bot qo‘shish',
    descriptionUz:
      "O'yinga bitta yangi bot qo'shadi (avtomatik ravishda kamroq jamoaga).",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Aniq jamoaga qo'shish uchun bot_add_t yoki bot_add_ct ishlating.",
    examples: [
      { value: 'bot_add', meaning: 'Kam jamoaga qo‘shish' },
      { value: 'bot_add_t', meaning: 'T jamoaga qo‘shish' },
      { value: 'bot_add_ct', meaning: 'CT jamoaga qo‘shish' },
    ],
    counterpart: 'bot_add',
    tags: ['bot', 'qoshish', 't', 'ct'],
  },
  {
    id: 'cs2-bot-kick',
    game: 'cs2',
    command: 'bot_kick',
    category: 'bots',
    shortUz: 'Hamma botni chiqarib yuborish',
    descriptionUz:
      "Xaritadagi barcha botlarni serverdan olib tashlaydi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Qayta granata mashqini yolg'iz qilish uchun birinchi yoziladigan buyruq.",
    examples: [
      { value: 'bot_kick', meaning: 'Barchasini haydash' },
      { value: 'bot_kick ct', meaning: 'Faqat CT botlarni chiqarish' },
    ],
    counterpart: 'bot_kick',
    tags: ['bot', 'kick', 'ochirish', 'haydash'],
  },
  {
    id: 'cs2-bot-place',
    game: 'cs2',
    command: 'bot_place',
    category: 'bots',
    shortUz: 'Botni nishon qarab turgan joyga qo‘yish',
    descriptionUz:
      "Nishoningiz qarab turgan nuqtaga darhol bitta botni ko'chirib qo'yadi. CS2 dagi juda mashhur mashq kodi!",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Smoke yoki wallbang tekshirish uchun bot_stop 1 qilib, kerakli burchakda bot_place bosing.",
    examples: [
      { value: 'bot_place', meaning: 'Botni ko‘rsatilgan joyga qo‘yish' },
    ],
    tags: ['bot', 'qoyish', 'place', 'mashq', 'wallbang'],
  },
  {
    id: 'cs2-bot-stop',
    game: 'cs2',
    command: 'bot_stop 1',
    category: 'bots',
    shortUz: 'Botlarni joyida to‘xtatish',
    descriptionUz:
      "Botlar yurmaydi va sizga otmaydi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "bot_place bilan birga eng ko'p ishlatiladi.",
    examples: [
      { value: 'bot_stop 1', meaning: 'To‘xtatish' },
      { value: 'bot_stop 0', meaning: 'Yurgizish' },
    ],
    counterpart: 'bot_stop 1',
    tags: ['bot', 'toxtatish', 'stop'],
  },
  {
    id: 'cs2-bot-mimic',
    game: 'cs2',
    command: 'bot_mimic 1',
    category: 'bots',
    shortUz: 'Botlar sizning harakatingizni takrorlashi',
    descriptionUz:
      "Siz yursangiz, o'tirsangiz, sakrasangiz yoki otsangiz — bot ham xuddi shuni qaytaradi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Boshqa o'yinchi turgan joyga boost/stack yoki o'tishni sinash uchun juda qiziq.",
    examples: [
      { value: 'bot_mimic 1', meaning: 'Harakatni takrorlash' },
      { value: 'bot_mimic 0', meaning: 'O‘chirish' },
    ],
    tags: ['bot', 'takrorlash', 'mimic', 'harakat'],
  },
  {
    id: 'cs2-bot-crouch',
    game: 'cs2',
    command: 'bot_crouch 1',
    category: 'bots',
    shortUz: 'Botlarni o‘tirgan (prisyad) holga keltirish',
    descriptionUz:
      "Barcha botlarni cho'kkalab o'tirishga majbur qiladi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Yashik ortidagi dushmanga otishni mashq qilish uchun foydali.",
    examples: [
      { value: 'bot_crouch 1', meaning: 'Botlar o‘tiradi' },
      { value: 'bot_crouch 0', meaning: 'Botlar turadi' },
    ],
    tags: ['bot', 'otirish', 'crouch', 'mashq'],
  },
  {
    id: 'cs2-bot-difficulty',
    game: 'cs2',
    command: 'bot_difficulty 3',
    category: 'bots',
    shortUz: 'Bot qiyinlik darajasi',
    descriptionUz:
      "Botlarning mahorat darajasini 0 (oson) dan 5 (juda kuchli) gacha sozlaydi.",
    defaultValue: '2',
    access: 'admin',
    usageTipUz:
      "custom_bot_difficulty ham mavjud — qiyin botlar uchun 3–5 oralig'ini sinab ko'ring.",
    examples: [
      { value: 'bot_difficulty 0', meaning: 'Juda oson' },
      { value: 'bot_difficulty 2', meaning: 'O‘rtacha' },
      { value: 'bot_difficulty 3', meaning: 'Qiyin' },
      { value: 'bot_difficulty 5', meaning: 'Ekspert' },
    ],
    counterpart: 'bot_difficulty 3',
    tags: ['bot', 'daraja', 'qiyin', 'oson'],
  },
  {
    id: 'cs2-bot-knives-only',
    game: 'cs2',
    command: 'bot_knives_only 1',
    category: 'bots',
    shortUz: 'Botlar faqat pichoq bilan',
    descriptionUz:
      "CS2 da oxiriga 1 qo'yish kerak (CS 1.6 da raqamsiz yozilardi!).",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Qaytarish uchun bot_knives_only 0 yozing.",
    examples: [
      { value: 'bot_knives_only 1', meaning: 'Faqat pichoq' },
      { value: 'bot_pistols_only 1', meaning: 'Faqat pistolet' },
      { value: 'bot_snipers_only 1', meaning: 'Faqat snayper' },
    ],
    counterpart: 'bot_knives_only',
    tags: ['bot', 'pichoq', 'pistolet', 'snayper'],
  },
  {
    id: 'cs2-bot-quota',
    game: 'cs2',
    command: 'bot_quota 10',
    category: 'bots',
    shortUz: 'Botlar umumiy soni',
    descriptionUz:
      "Serverda nechta bot avtomatik bo'lishini belgilaydi.",
    defaultValue: '10',
    access: 'admin',
    usageTipUz:
      "bot_quota 0 yozib barcha botlarni doimiy o'chirish mumkin.",
    examples: [
      { value: 'bot_quota 0', meaning: 'Botlarsiz' },
      { value: 'bot_quota 10', meaning: '10 ta bot' },
    ],
    counterpart: 'bot_quota 10',
    tags: ['bot', 'soni', 'quota'],
  },

  // FPS va telemetriya
  {
    id: 'cs2-fps-max',
    game: 'cs2',
    command: 'fps_max 400',
    category: 'fps',
    shortUz: 'Maksimal FPS chegarasi',
    descriptionUz:
      "CS2 dagi FPS yuqori chegarasini belgilaydi. 0 qo'ysangiz cheklov butunlay olinadi.",
    defaultValue: '400',
    access: 'normal',
    usageTipUz:
      "Agar kompyuteringiz qizib ketsa yoki FPS sakrasa, monitor gersiga yaqin qilib cheklang (masalan 144 yoki 240).",
    examples: [
      { value: 'fps_max 0', meaning: 'Cheklovsiz (maksimal)' },
      { value: 'fps_max 144', meaning: '144Hz monitor uchun barqaror' },
      { value: 'fps_max 400', meaning: 'Standart qiymat' },
    ],
    counterpart: 'fps_max 101',
    tags: ['fps', 'qotish', 'optimallashtirish', 'barqaror'],
  },
  {
    id: 'cs2-telemetry-fps',
    game: 'cs2',
    command: 'cl_hud_telemetry_frametime_show 2',
    category: 'fps',
    shortUz: 'FPS va kadr vaqtini ko‘rsatish (yangi net_graph)',
    descriptionUz:
      "CS2 da eski net_graph 3 o'rniga kelgan rasmiy ko'rsatkich: ekran tepa burchagida FPS va ms ko'rinadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0 — hech qachon, 1 — faqat lag bo'lganda, 2 — doimo ko'rsatish.",
    examples: [
      { value: 'cl_hud_telemetry_frametime_show 2', meaning: 'Doim FPS ko‘rsatish' },
      { value: 'cl_hud_telemetry_frametime_show 1', meaning: 'Faqat muammoda ko‘rsatish' },
      { value: 'cl_hud_telemetry_frametime_show 0', meaning: 'O‘chirish' },
    ],
    counterpart: 'net_graph 3',
    tags: ['fps', 'net_graph', 'telemetriya', 'korsatkich', 'lag'],
  },
  {
    id: 'cs2-telemetry-ping',
    game: 'cs2',
    command: 'cl_hud_telemetry_ping_show 2',
    category: 'fps',
    shortUz: 'Ping ni ekranda doim ko‘rsatish',
    descriptionUz:
      "Tab tugmasini bosmasdan turib, tepa o'ng burchakda ping raqamini ko'rib turish imkonini beradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "2 qo'yish har doim pingni nazorat qilishga yordam beradi.",
    examples: [
      { value: 'cl_hud_telemetry_ping_show 2', meaning: 'Doim ko‘rsatish' },
      { value: 'cl_hud_telemetry_ping_show 0', meaning: 'Yashirish' },
    ],
    tags: ['ping', 'lag', 'internet', 'telemetriya'],
  },
  {
    id: 'cs2-telemetry-loss',
    game: 'cs2',
    command: 'cl_hud_telemetry_net_misdelivery_show 2',
    category: 'fps',
    shortUz: 'Paket yo‘qolishi (Loss/Jitter) ni ko‘rsatish',
    descriptionUz:
      "Internetda uzilish yoki paket yo'qolishi borligini foizlarda ko'rsatadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "O'yin qotib-qotib ishlasa ping emas, aynan shu raqam oshganini tekshiring.",
    examples: [
      { value: 'cl_hud_telemetry_net_misdelivery_show 2', meaning: 'Doim ko‘rsatish' },
      { value: 'cl_hud_telemetry_net_misdelivery_show 1', meaning: 'Faqat lag bo‘lganda' },
    ],
    tags: ['loss', 'packet', 'internet', 'lag', 'jitter'],
  },
  {
    id: 'cs2-cl-showfps',
    game: 'cs2',
    command: 'cl_showfps 1',
    category: 'fps',
    shortUz: 'Katta FPS hisoblagichi',
    descriptionUz:
      "Ekranda oddiy va yirik FPS raqamini chiqaradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Ko'proq ma'lumot kerak bo'lsa cl_hud_telemetry_frametime_show 2 ancha qulay.",
    examples: [
      { value: 'cl_showfps 1', meaning: 'Yoqish' },
      { value: 'cl_showfps 0', meaning: 'O‘chirish' },
    ],
    counterpart: 'cl_showfps 1',
    tags: ['fps', 'korsatkich'],
  },
  {
    id: 'cs2-r-show-build-info',
    game: 'cs2',
    command: 'r_show_build_info false',
    category: 'fps',
    shortUz: 'Pastki burchakdagi versiya yozuvini olib tashlash',
    descriptionUz:
      "CS2 ekranining pastki chap qismida turuvchi oq rangli sana va versiya raqamini yashiradi.",
    defaultValue: 'true',
    access: 'normal',
    usageTipUz:
      "Ekranni toza qiladi, autoexec.cfg fayliga qo'shib qo'yish tavsiya etiladi.",
    examples: [
      { value: 'r_show_build_info false', meaning: 'Yozuvni yashirish' },
      { value: 'r_show_build_info true', meaning: 'Qayta ko‘rsatish' },
    ],
    tags: ['versiya', 'yozuv', 'ekran', 'toza'],
  },
  {
    id: 'cs2-engine-low-latency',
    game: 'cs2',
    command: 'engine_low_latency_sleep_after_client_tick true',
    category: 'fps',
    shortUz: 'Kadr kechikishini kamaytirish (silliq FPS)',
    descriptionUz:
      "FPS o'ynab ketishini kamaytirib, kadrlar oralig'ini barqarorlashtirishga yordam beradi.",
    defaultValue: 'false',
    access: 'normal',
    usageTipUz:
      "Kuchli va o'rtacha videokartalarda silliqroq o'yin beradi; sinab ko'rib foydalaning.",
    examples: [
      { value: 'engine_low_latency_sleep_after_client_tick true', meaning: 'Yoqish' },
      { value: 'engine_low_latency_sleep_after_client_tick false', meaning: 'Standart' },
    ],
    tags: ['fps', 'kechikish', 'lag', 'silliq'],
  },
  {
    id: 'cs2-rate',
    game: 'cs2',
    command: 'rate 786432',
    category: 'fps',
    shortUz: 'Maksimal internet o‘tkazuvchanlik',
    descriptionUz:
      "CS2 da tez internet uchun serverdan olinadigan ma'lumot chegarasini oshiradi.",
    defaultValue: '786432',
    access: 'normal',
    usageTipUz:
      "Agar internet sekinroq bo'lsa 196608 ga tushirib ko'ring.",
    examples: [
      { value: 'rate 786432', meaning: 'Tez internet (Cheklovsiz)' },
      { value: 'rate 196608', meaning: 'O‘rtacha internet (1.5 Mbps)' },
    ],
    counterpart: 'rate 100000',
    tags: ['internet', 'rate', 'lag', 'ping'],
  },

  // Nishon (Crosshair)
  {
    id: 'cs2-crosshair-style',
    game: 'cs2',
    command: 'cl_crosshairstyle 4',
    category: 'crosshair',
    shortUz: 'Nishon uslubi (statik yoki dinamik)',
    descriptionUz:
      "Nishon yurgan va otgan paytda kengayishi yoki qotib turishini belgilaydi.",
    defaultValue: '2',
    access: 'normal',
    usageTipUz:
      "4 — klassik statik (eng mashhur). 5 — yurganda qotadi, faqat otganda biroz kengayadi.",
    examples: [
      { value: 'cl_crosshairstyle 4', meaning: 'To‘liq statik (qimirlamaydi)' },
      { value: 'cl_crosshairstyle 5', meaning: 'Faqat otganda kengayadi' },
      { value: 'cl_crosshairstyle 2', meaning: 'Klassik dinamik' },
    ],
    counterpart: 'cl_dynamiccrosshair 0',
    tags: ['nishon', 'pritsel', 'statik', 'crosshair'],
  },
  {
    id: 'cs2-crosshair-size',
    game: 'cs2',
    command: 'cl_crosshairsize 2',
    category: 'crosshair',
    shortUz: 'Nishon chiziqlarining uzunligi',
    descriptionUz:
      "Nishonning to'rtta chizig'i qancha uzun bo'lishini belgilaydi.",
    defaultValue: '3.9',
    access: 'normal',
    usageTipUz:
      "1.5–2.5 oralig'i pro-o'yinchilar orasida eng ommabop.",
    examples: [
      { value: 'cl_crosshairsize 1.5', meaning: 'Kichik nishon' },
      { value: 'cl_crosshairsize 2', meaning: 'O‘rtacha-kichik' },
      { value: 'cl_crosshairsize 0', meaning: 'Chiziqsiz (nuqta bilan ishlating)' },
    ],
    counterpart: 'cl_crosshair_size small',
    tags: ['nishon', 'uzunlik', 'kichik', 'pritsel'],
  },
  {
    id: 'cs2-crosshair-gap',
    game: 'cs2',
    command: 'cl_crosshairgap -3',
    category: 'crosshair',
    shortUz: 'Nishon o‘rtasidagi bo‘shliq',
    descriptionUz:
      "Chiziqlar orasidagi masofani manfiy yoki musbat qiymat bilan sozlaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "-3 yoki -2 qilsangiz dushman boshi o'rtadagi bo'shliqqa aniq tushadi.",
    examples: [
      { value: 'cl_crosshairgap -3', meaning: 'Tor bo‘shliq (headshot uchun)' },
      { value: 'cl_crosshairgap 0', meaning: 'O‘rtacha' },
      { value: 'cl_crosshairgap 2', meaning: 'Kengroq' },
    ],
    tags: ['nishon', 'gap', 'boshliq', 'pritsel'],
  },
  {
    id: 'cs2-crosshair-thickness',
    game: 'cs2',
    command: 'cl_crosshairthickness 0.5',
    category: 'crosshair',
    shortUz: 'Nishon chizig‘i qalinligi',
    descriptionUz:
      "Chiziqlarning ingichka yoki qalin bo'lishini boshqaradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0.5 — ingichka va tiniq, 1 — qalinroq va ko'zga tashlanadigan.",
    examples: [
      { value: 'cl_crosshairthickness 0.5', meaning: 'Ingichka' },
      { value: 'cl_crosshairthickness 1', meaning: 'Standart' },
    ],
    tags: ['nishon', 'qalinlik', 'ingichka'],
  },
  {
    id: 'cs2-crosshair-dot',
    game: 'cs2',
    command: 'cl_crosshairdot 0',
    category: 'crosshair',
    shortUz: 'Nishon markazidagi nuqta',
    descriptionUz:
      "Markazga kichik nuqta qo'shadi yoki olib tashlaydi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Faqat nuqta bilan o'ynash uchun: cl_crosshairsize 0 va cl_crosshairdot 1.",
    examples: [
      { value: 'cl_crosshairdot 0', meaning: 'Nuqtasiz' },
      { value: 'cl_crosshairdot 1', meaning: 'Markazda nuqta bor' },
    ],
    tags: ['nishon', 'nuqta', 'dot'],
  },
  {
    id: 'cs2-crosshair-color',
    game: 'cs2',
    command: 'cl_crosshaircolor 1',
    category: 'crosshair',
    shortUz: 'Nishon rangini tanlash',
    descriptionUz:
      "Tayyor ranglardan birini (0–5) tanlaydi. 5 — RGB ranglar bilan o'zingiz tanlaysiz.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "1 — yashil, 2 — sariq, 3 — ko'k, 4 — moviy (cyan), 5 — o'zingizniki.",
    examples: [
      { value: 'cl_crosshaircolor 1', meaning: 'Yashil' },
      { value: 'cl_crosshaircolor 4', meaning: 'Moviy (Cyan)' },
      { value: 'cl_crosshaircolor 5', meaning: 'Maxsus RGB rang' },
    ],
    counterpart: 'cl_crosshair_color "50 250 50"',
    tags: ['nishon', 'rang', 'yashil', 'moviy'],
  },
  {
    id: 'cs2-crosshair-outline',
    game: 'cs2',
    command: 'cl_crosshair_drawoutline 1',
    category: 'crosshair',
    shortUz: 'Nishon atrofida qora ramka (hamma joyda ko‘rinadi)',
    descriptionUz:
      "Yorug' devor yoki osmon fonida nishon yo'qolib ketmasligi uchun unga qora chekka chizadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Qalinligini cl_crosshair_outlinethickness 0.5 bilan noziklashtirish mumkin.",
    examples: [
      { value: 'cl_crosshair_drawoutline 1', meaning: 'Qora ramka yoqilgan' },
      { value: 'cl_crosshair_drawoutline 0', meaning: 'Ramkasiz' },
    ],
    tags: ['nishon', 'ramka', 'outline', 'yorug'],
  },
  {
    id: 'cs2-crosshair-recoil',
    game: 'cs2',
    command: 'cl_crosshair_recoil false',
    category: 'crosshair',
    shortUz: 'Nishonning tepish (otish) orqasidan yurishi',
    descriptionUz:
      "CS2 ning yangi funksiyasi: avtomatdan otganda nishon o'q qayerga uchayotganini ko'rsatib yuradi.",
    defaultValue: 'false',
    access: 'normal',
    usageTipUz:
      "Yangi o'yinchilar sprey o'rganishi uchun true qo'yib mashq qilishi mumkin.",
    examples: [
      { value: 'cl_crosshair_recoil true', meaning: 'Sprey orqasidan yuradi' },
      { value: 'cl_crosshair_recoil false', meaning: 'Markazda qoladi' },
    ],
    tags: ['nishon', 'sprey', 'recoil', 'otish'],
  },

  // Qo'l (Viewmodel) va Radar
  {
    id: 'cs2-switchhands',
    game: 'cs2',
    command: 'switchhands',
    category: 'viewmodel',
    shortUz: 'Qurolni chap yoki o‘ng qo‘lga o‘tkazish',
    descriptionUz:
      "CS2 da cl_righthand 0 o'rniga kelgan buyruq — o'yin paytida bir tugma bilan qo'lni almashtiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Standart tugmasi H. Istasangiz o'zingizga qulay tugmaga bog'lang: bind \"h\" \"switchhands\".",
    examples: [
      { value: 'switchhands', meaning: 'Qo‘lni almashtirish' },
      { value: 'switchhandsleft', meaning: 'Chap qo‘lga o‘tkazish' },
      { value: 'switchhandsright', meaning: 'O‘ng qo‘lga o‘tkazish' },
    ],
    counterpart: 'cl_righthand 1',
    tags: ['qol', 'chap qol', 'ong qol', 'hand', 'switchhands'],
  },
  {
    id: 'cs2-viewmodel-fov',
    game: 'cs2',
    command: 'viewmodel_fov 68',
    category: 'viewmodel',
    shortUz: 'Qurolni ekrandan uzoqlashtirish',
    descriptionUz:
      "Qurol ko'rinish burchagini 54 dan 68 gacha o'zgartiradi. 68 — ekran ko'proq ochiq ko'rinadi.",
    defaultValue: '60',
    access: 'normal',
    usageTipUz:
      "68 qo'ysangiz qurol kamroq joy egallaydi va o'ng tomondagi dushman yaxshi ko'rinadi.",
    examples: [
      { value: 'viewmodel_fov 60', meaning: 'Standart' },
      { value: 'viewmodel_fov 68', meaning: 'Eng uzoq va qulay' },
    ],
    tags: ['qol', 'qurol', 'viewmodel', 'ekran'],
  },
  {
    id: 'cs2-viewmodel-offsets',
    game: 'cs2',
    command: 'viewmodel_offset_x 2.5',
    category: 'viewmodel',
    shortUz: 'Qurol joylashuvini chap/o‘ng, tepa/pastga surish',
    descriptionUz:
      "Qurol modelining ekrandagi o'rnini X (yon), Y (oldinga/orqaga) va Z (balandlik) bo'yicha sozlaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Mashhur pro sozlama: x 2.5, y 0, z -1.5 — qurol ekran chetida turadi.",
    examples: [
      { value: 'viewmodel_offset_x 2.5', meaning: 'O‘ng chetga surish' },
      { value: 'viewmodel_offset_y 2', meaning: 'Oldinga cho‘zish' },
      { value: 'viewmodel_offset_z -1.5', meaning: 'Pastroq tushirish' },
    ],
    tags: ['qol', 'joy', 'viewmodel', 'surish'],
  },
  {
    id: 'cs2-cl-radar-scale',
    game: 'cs2',
    command: 'cl_radar_scale 0.4',
    category: 'viewmodel',
    shortUz: 'Radarni kichraytirib butun xaritani ko‘rish',
    descriptionUz:
      "Yuqori chap burchakdagi radar xaritasini kengaytirib, hamma joydagi harakatni ko'rish imkonini beradi.",
    defaultValue: '0.7',
    access: 'normal',
    usageTipUz:
      "cl_radar_always_centered 0 bilan birga yozsangiz butun Mirage yoki Inferno ko'rinib turadi.",
    examples: [
      { value: 'cl_radar_scale 0.35', meaning: 'Butun xarita ko‘rinadi' },
      { value: 'cl_radar_scale 0.7', meaning: 'Standart yaqinlashtirilgan' },
    ],
    tags: ['radar', 'xarita', 'karta', 'korish'],
  },
  {
    id: 'cs2-cl-radar-centered',
    game: 'cs2',
    command: 'cl_radar_always_centered 0',
    category: 'viewmodel',
    shortUz: 'Radarni o‘yinchiga markazlashtirmaslik',
    descriptionUz:
      "Xarita chetida turganingizda radar bo'sh qora joyni ko'rsatmasligi uchun 0 qo'yiladi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Foydali ekran maydoni sezilarli oshadi.",
    examples: [
      { value: 'cl_radar_always_centered 0', meaning: 'Butun xaritadan foydalanish' },
      { value: 'cl_radar_always_centered 1', meaning: 'Doim siz markazda' },
    ],
    tags: ['radar', 'markaz', 'xarita'],
  },
  {
    id: 'cs2-cl-hud-color',
    game: 'cs2',
    command: 'cl_hud_color 5',
    category: 'viewmodel',
    shortUz: 'HUD (jon, pul, o‘q) rangini o‘zgartirish',
    descriptionUz:
      "O'yin interfeysidagi yozuvlar rangini o'zgartiradi (0–11).",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Masalan: 1 — oq, 2 — och ko'k, 5 — binafsha, 9 — pushti, 11 — yashil.",
    examples: [
      { value: 'cl_hud_color 1', meaning: 'Oq rang' },
      { value: 'cl_hud_color 4', meaning: 'Ko‘k' },
      { value: 'cl_hud_color 11', meaning: 'Yashil' },
    ],
    tags: ['hud', 'rang', 'ekran', 'jon', 'pul'],
  },
  {
    id: 'cs2-hud-scaling',
    game: 'cs2',
    command: 'hud_scaling 0.85',
    category: 'viewmodel',
    shortUz: 'Ekran interfeysi hajmi',
    descriptionUz:
      "Jon, o'q, radar va hisob oynalarining umumiy o'lchamini kichraytiradi yoki kattalashtiradi.",
    defaultValue: '0.85',
    access: 'normal',
    usageTipUz:
      "0.85 dan 1.0 gacha qiymat qo'yiladi.",
    examples: [
      { value: 'hud_scaling 0.85', meaning: 'Ixchamroq' },
      { value: 'hud_scaling 1', meaning: 'Katta va aniq' },
    ],
    tags: ['hud', 'hajm', 'olcham', 'ekran'],
  },

  // Server va demo
  {
    id: 'cs2-changelevel',
    game: 'cs2',
    command: 'changelevel de_mirage',
    category: 'server',
    shortUz: 'Xaritani almashtirish',
    descriptionUz:
      "Lokal serverda boshqa CS2 xaritasiga o'tish.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Mashhur xaritalar: de_mirage, de_inferno, de_dust2, de_nuke, de_ancient, de_anubis, de_overpass.",
    examples: [
      { value: 'changelevel de_mirage', meaning: 'Mirage' },
      { value: 'changelevel de_dust2', meaning: 'Dust 2' },
      { value: 'changelevel de_inferno', meaning: 'Inferno' },
      { value: 'changelevel de_ancient', meaning: 'Ancient' },
    ],
    counterpart: 'changelevel de_dust2',
    tags: ['xarita', 'map', 'mirage', 'dust2', 'inferno'],
  },
  {
    id: 'cs2-demo-timescale',
    game: 'cs2',
    command: 'demo_timescale 4',
    category: 'server',
    shortUz: 'Demo (takror) tezligini oshirish',
    descriptionUz:
      "Yozib olingan o'yinni sekinlashtirish (0.25) yoki tezlashtirib o'tkazish (4–10).",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Shift + F2 bilan demo panelini ochish ham mumkin.",
    examples: [
      { value: 'demo_timescale 0.5', meaning: '2x sekin ko‘rish' },
      { value: 'demo_timescale 1', meaning: 'Oddiy tezlik' },
      { value: 'demo_timescale 5', meaning: '5x tez o‘tkazish' },
    ],
    tags: ['demo', 'tezlik', 'takror', 'video'],
  },
  {
    id: 'cs2-mp-pause',
    game: 'cs2',
    command: 'mp_pause_match',
    category: 'server',
    shortUz: 'O‘yinni pauza qilish',
    descriptionUz:
      "Turnir yoki do'stlar o'yinida raundni to'xtatib turadi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Davom ettirish uchun mp_unpause_match yozing.",
    examples: [
      { value: 'mp_pause_match', meaning: 'Pauza qo‘yish' },
      { value: 'mp_unpause_match', meaning: 'Pauzadan chiqarish' },
    ],
    tags: ['pauza', 'toxtatish', 'match'],
  },
  {
    id: 'cs2-sv-alltalk',
    game: 'cs2',
    command: 'sv_alltalk 1',
    category: 'server',
    shortUz: 'Barcha jamoalar o‘zaro gaplashishi',
    descriptionUz:
      "T va CT o'yinchilari bir-birining mikrofonini eshitadi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "O'lganlar gapini tiriklar eshitishi uchun sv_deadtalk 1 qo'shing.",
    examples: [
      { value: 'sv_alltalk 1', meaning: 'Hamma eshitadi' },
      { value: 'sv_deadtalk 1', meaning: 'O‘lganlar ham eshitiladi' },
    ],
    counterpart: 'sv_alltalk 1',
    tags: ['ovoz', 'mikrofon', 'gaplashish'],
  },
  {
    id: 'cs2-volume',
    game: 'cs2',
    command: 'volume 0.5',
    category: 'server',
    shortUz: 'O‘yin umumiy ovoz balandligi',
    descriptionUz:
      "Qadam, o'q va portlash ovozlarini 0 dan 1 gacha sozlaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Quloqchin uchun 0.4–0.6 oralig'i juda qulay.",
    examples: [
      { value: 'volume 0.3', meaning: 'Past ovoz' },
      { value: 'volume 0.6', meaning: 'Qulay o‘rtacha' },
      { value: 'volume 1', meaning: 'To‘liq baland' },
    ],
    counterpart: 'volume 0.5',
    tags: ['ovoz', 'balandlik', 'volume'],
  },
  {
    id: 'cs2-sensitivity',
    game: 'cs2',
    command: 'sensitivity 1.2',
    category: 'server',
    shortUz: 'Sichqoncha sezgirligi',
    descriptionUz:
      "CS2 da sichqoncha aylanish tezligi (800 DPI uchun ko'pchilik 0.8–1.4 ishlatadi).",
    defaultValue: '1.25',
    access: 'normal',
    usageTipUz:
      "Sichqoncha DPI × sensitivity = eDPI. Ko'pchilik pro-o'yinchilarda eDPI 700–1000 oralig'ida.",
    examples: [
      { value: 'sensitivity 0.9', meaning: 'Aniq va sekin (800 DPI)' },
      { value: 'sensitivity 1.2', meaning: 'O‘rtacha (800 DPI)' },
      { value: 'sensitivity 2.0', meaning: 'Tezroq (400 DPI)' },
    ],
    counterpart: 'sensitivity 2.2',
    tags: ['sichqoncha', 'sens', 'sezgirlik', 'dpi'],
  },
  {
    id: 'cs2-disconnect',
    game: 'cs2',
    command: 'disconnect',
    category: 'server',
    shortUz: 'Serverdan tez chiqish (menuga)',
    descriptionUz:
      "Esc bosib o'tirmasdan darhol asosiy menyuga qaytadi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "O'yinni butunlay yopish uchun quit yozing.",
    examples: [
      { value: 'disconnect', meaning: 'Menyuga qaytish' },
      { value: 'quit', meaning: 'O‘yinni yopish' },
    ],
    tags: ['chiqish', 'menu', 'yopish', 'quit'],
  },
  {
    id: 'cs2-status',
    game: 'cs2',
    command: 'status',
    category: 'server',
    shortUz: 'Server va o‘yinchilar holati',
    descriptionUz:
      "Xarita nomi, server IP, o'yinchilar ID va pinglarini chiqaradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Konsolda o'yinchilarni ko'rish va boshqarish uchun kerak.",
    examples: [
      { value: 'status', meaning: 'Server ma’lumotlari' },
    ],
    counterpart: 'status',
    tags: ['status', 'server', 'id', 'ip'],
  },
  {
    id: 'cs2-voice-modenable',
    game: 'cs2',
    command: 'voice_modenable_toggle',
    category: 'server',
    shortUz: 'Jamoadoshlar ovozini bitta tugmada o‘chirish',
    descriptionUz:
      "Yolg'iz qolganda (clutch) shovqinni o'chirish va raund tugagach qayta yoqish.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Tugmaga bog'lash: bind \"v\" \"voice_modenable_toggle\".",
    examples: [
      { value: 'voice_modenable_toggle', meaning: 'Ovozni o‘chirish/yoqish' },
    ],
    counterpart: 'voice_enable 0',
    tags: ['mikrofon', 'ovoz', 'mute', 'clutch'],
  },
  {
    id: 'cs2-bind-jump',
    game: 'cs2',
    command: 'bind "mwheeldown" "+jump"',
    category: 'server',
    shortUz: 'G‘ildirak bilan sakrash (Bind)',
    descriptionUz:
      "Sichqoncha g'ildiragini pastga aylantirganda sakrashni bog'laydi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Bhop va aniq sakrashlar uchun eng qulay bind. Space o'z joyida qolaveradi.",
    examples: [
      { value: 'bind "mwheeldown" "+jump"', meaning: 'G‘ildirak pastga — sakrash' },
      { value: 'bind "mwheelup" "+jump"', meaning: 'G‘ildirak tepaga — sakrash' },
      { value: 'unbind "mwheeldown"', meaning: 'Bog‘lanishni olib tashlash' },
    ],
    counterpart: 'bind "f" "buy; menuselect 4; menuselect 2"',
    tags: ['bind', 'sakrash', 'bhop', 'tugma', 'mwheel'],
  },

  // Qurol berish (Give)
  {
    id: 'cs2-give-rifles',
    game: 'cs2',
    command: 'give weapon_ak47',
    category: 'weapons',
    shortUz: 'Avtomat va snayper olish (AK-47, M4, AWP)',
    descriptionUz:
      "Mashq paytida istagan asosiy qurolni bepul qo'lingizga beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 yoqilgan bo'lishi shart. O'chirilgan ovozli M4 uchun weapon_m4a1_silencer yozing.",
    examples: [
      { value: 'give weapon_ak47', meaning: 'AK-47' },
      { value: 'give weapon_m4a1_silencer', meaning: 'M4A1-S (glushitel)' },
      { value: 'give weapon_m4a1', meaning: 'M4A4' },
      { value: 'give weapon_awp', meaning: 'AWP snayper' },
    ],
    counterpart: 'give weapon_ak47',
    tags: ['ak47', 'm4a1', 'm4a4', 'awp', 'qurol', 'give'],
  },
  {
    id: 'cs2-give-pistols',
    game: 'cs2',
    command: 'give weapon_deagle',
    category: 'weapons',
    shortUz: 'Pistolet olish (Deagle, USP, Glock)',
    descriptionUz:
      "Xohlagan pistoletni darhol olish buyrug'i.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 bilan ishlaydi.",
    examples: [
      { value: 'give weapon_deagle', meaning: 'Desert Eagle' },
      { value: 'give weapon_usp_silencer', meaning: 'USP-S' },
      { value: 'give weapon_glock', meaning: 'Glock-18' },
      { value: 'give weapon_p250', meaning: 'P250' },
    ],
    tags: ['deagle', 'usp', 'glock', 'pistolet', 'give'],
  },
  {
    id: 'cs2-give-nades',
    game: 'cs2',
    command: 'give weapon_smokegrenade',
    category: 'weapons',
    shortUz: 'Granatalarni olish (Smoke, Flash, Molotov)',
    descriptionUz:
      "Istalgan granatani qo'lga oladi — ammo_grenade_limit_total 5 va sv_infinite_ammo 1 bilan zo'r ishlaydi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "T uchun molotov, CT uchun incgrenade (yondiruvchi) yoziladi.",
    examples: [
      { value: 'give weapon_smokegrenade', meaning: 'Tutun (Smoke)' },
      { value: 'give weapon_flashbang', meaning: 'Flesh (Flash)' },
      { value: 'give weapon_hegrenade', meaning: 'Portlovchi (HE)' },
      { value: 'give weapon_molotov', meaning: 'Molotov (olov)' },
    ],
    counterpart: 'give weapon_hegrenade',
    tags: ['granata', 'smoke', 'flash', 'molotov', 'he'],
  },
  {
    id: 'cs2-give-armor',
    game: 'cs2',
    command: 'give item_assaultsuit',
    category: 'weapons',
    shortUz: 'Bronjilet va kaska olish',
    descriptionUz:
      "O'yinchiga 100 ta zirh va bosh kiyim beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 talab qiladi.",
    examples: [
      { value: 'give item_assaultsuit', meaning: 'Bronjilet + kaska' },
      { value: 'give item_kevlar', meaning: 'Faqat bronjilet' },
      { value: 'give item_defuser', meaning: 'Bomba ochish to‘plami' },
    ],
    counterpart: 'give item_assaultsuit',
    tags: ['bronjilet', 'kaska', 'armor', 'defuser'],
  },
  {
    id: 'cs2-knife-karambit',
    game: 'cs2',
    command: 'subclass_create 507',
    category: 'weapons',
    shortUz: 'Karambit, Butterfly va boshqa pichoqlar',
    descriptionUz:
      "Lokal mashq serverida pichoqni yerga tashlab (mp_drop_knife_enable 1), o'zingizga qimmat pichoq yaratib ko'rishingiz mumkin.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Avval sv_cheats 1 va mp_drop_knife_enable 1 yozing, eski pichoqni G bilan tashlang, keyin yerga qarab kodni yozing.",
    examples: [
      { value: 'subclass_create 507', meaning: 'Karambit pichoq' },
      { value: 'subclass_create 515', meaning: 'Butterfly (Kapalak) pichoq' },
      { value: 'subclass_create 508', meaning: 'M9 Bayonet' },
      { value: 'subclass_create 500', meaning: 'Bayonet' },
    ],
    tags: ['pichoq', 'karambit', 'butterfly', 'knife', 'skin'],
  },
  {
    id: 'cs2-give-c4',
    game: 'cs2',
    command: 'give weapon_c4',
    category: 'weapons',
    shortUz: 'C4 bombasini olish',
    descriptionUz:
      "Mashq paytida C4 o'rnatib tekshirish uchun bomba beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 kerak.",
    examples: [
      { value: 'give weapon_c4', meaning: 'C4 bomba' },
    ],
    counterpart: 'give weapon_c4',
    tags: ['bomba', 'c4', 'give'],
  },
  {
    id: 'cs2-give-healthshot',
    game: 'cs2',
    command: 'give weapon_healthshot',
    category: 'weapons',
    shortUz: 'Jon to‘ldiruvchi ukol (Healthshot)',
    descriptionUz:
      "O'zingizga 50 HP qo'shib beruvchi dori ukolini oladi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Qo'lga olib bosilsa jon tezda ko'payadi.",
    examples: [
      { value: 'give weapon_healthshot', meaning: 'Healthshot ukol' },
    ],
    tags: ['jon', 'hp', 'dori', 'ukol', 'healthshot'],
  },
  ...CS2_COMMANDS_EXTRA,
];
