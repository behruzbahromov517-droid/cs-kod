import { CsCommand } from '../types/commands';

export const CS16_COMMANDS_EXTRA: CsCommand[] = [
  // Fizika va harakat (qo'shimcha)
  {
    id: 'cs16-sv-accelerate',
    game: 'cs16',
    command: 'sv_accelerate 10',
    category: 'physics',
    shortUz: 'Yerdan tezlanish kuchi',
    descriptionUz:
      "Joyidan qo'zg'alganda o'yinchi qancha tez maksimal yugurish tezligiga chiqishini belgilaydi.",
    defaultValue: '5',
    access: 'admin',
    usageTipUz:
      "Bhop va tez o'yin serverlarida 10 qo'yiladi, klassik CS 1.6 da esa 5.",
    examples: [
      { value: 'sv_accelerate 5', meaning: 'Standart klassik tezlanish' },
      { value: 'sv_accelerate 10', meaning: 'Tez qo‘zg‘alish (KZ / Bhop)' },
    ],
    tags: ['tezlik', 'fizika', 'bhop', 'tezlanish'],
  },
  {
    id: 'cs16-sv-wateraccelerate',
    game: 'cs16',
    command: 'sv_wateraccelerate 10',
    category: 'physics',
    shortUz: 'Suv ichida suzish tezligi',
    descriptionUz:
      "Suvli xaritalarda (masalan, de_aztec) suv ostida qanchalik tez harakatlanishni belgilaydi.",
    defaultValue: '10',
    access: 'admin',
    usageTipUz:
      "Qiymatni 50 ga oshirsangiz suvda juda tez suzasiz.",
    examples: [
      { value: 'sv_wateraccelerate 10', meaning: 'Standart suzish' },
      { value: 'sv_wateraccelerate 50', meaning: 'Tez suzish' },
    ],
    tags: ['suv', 'suzish', 'fizika', 'aztec'],
  },
  {
    id: 'cs16-sv-waterfriction',
    game: 'cs16',
    command: 'sv_waterfriction 1',
    category: 'physics',
    shortUz: 'Suv qarshiligi',
    descriptionUz:
      "Suv ichida yurishda sekinlashtirish kuchini o'zgartiradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz suvda deyarli qarshilik bo'lmaydi.",
    examples: [
      { value: 'sv_waterfriction 1', meaning: 'Standart' },
      { value: 'sv_waterfriction 0', meaning: 'Qarshiliksiz suzish' },
    ],
    tags: ['suv', 'qarshilik', 'fizika'],
  },
  {
    id: 'cs16-cl-backspeed',
    game: 'cs16',
    command: 'cl_backspeed 999',
    category: 'physics',
    shortUz: 'Orqaga yurish tezligi (S)',
    descriptionUz:
      "S tugmasi bilan orqaga yurishdagi klient tezlik chegarasini belgilaydi.",
    defaultValue: '400',
    access: 'normal',
    usageTipUz:
      "cl_forwardspeed va cl_sidespeed bilan bir xil qiymatda tuting.",
    examples: [
      { value: 'cl_backspeed 400', meaning: 'Standart' },
      { value: 'cl_backspeed 999', meaning: 'Tez serverlar uchun' },
    ],
    tags: ['orqaga', 'tezlik', 'harakat'],
  },
  {
    id: 'cs16-cl-upspeed',
    game: 'cs16',
    command: 'cl_upspeed 999',
    category: 'physics',
    shortUz: 'Narvon va suvda yuqoriga ko‘tarilish tezligi',
    descriptionUz:
      "Narvonga chiqish yoki suv yuzasiga suzib chiqish tezligi chegarasini o'zgartiradi.",
    defaultValue: '320',
    access: 'normal',
    usageTipUz:
      "Serverdagi sv_maxspeed ruxsat bergan chegaragacha ishlaydi.",
    examples: [
      { value: 'cl_upspeed 320', meaning: 'Standart' },
      { value: 'cl_upspeed 999', meaning: 'Tez ko‘tarilish' },
    ],
    tags: ['narvon', 'suv', 'tepaga', 'tezlik'],
  },
  {
    id: 'cs16-cl-bob',
    game: 'cs16',
    command: 'cl_bob 0',
    category: 'physics',
    shortUz: 'Yugurganda qurol silkinishini o‘chirish',
    descriptionUz:
      "O'yinchi yugurayotganda ekrandagi qurol oldinga-orqaga tebranib chalg'itishini to'xtatadi.",
    defaultValue: '0.01',
    access: 'normal',
    usageTipUz:
      "cl_bobcycle 0.8 va cl_bob 0 qo'yilsa qurol qimirlamaydi va otish qulaylashadi.",
    examples: [
      { value: 'cl_bob 0', meaning: 'Silkinishsiz (qulay)' },
      { value: 'cl_bob 0.01', meaning: 'Standart silkinish' },
    ],
    tags: ['qurol', 'silkinish', 'qotirish', 'yugurish'],
  },
  {
    id: 'cs16-cl-bobcycle',
    game: 'cs16',
    command: 'cl_bobcycle 0.8',
    category: 'physics',
    shortUz: 'Qurol tebranish chastotasi',
    descriptionUz:
      "Yurgan paytdagi qurol qimirlash ritmini boshqaradi.",
    defaultValue: '0.8',
    access: 'normal',
    usageTipUz:
      "0.8 — eng standart va silliq qiymat.",
    examples: [
      { value: 'cl_bobcycle 0.8', meaning: 'Standart ritm' },
      { value: 'cl_bobcycle 0', meaning: 'Tebranishni minimallashtirish' },
    ],
    tags: ['qurol', 'tebranish', 'bob'],
  },
  {
    id: 'cs16-sv-bounce',
    game: 'cs16',
    command: 'sv_bounce 1',
    category: 'physics',
    shortUz: 'Granata va jismlarning sakrash kuchi',
    descriptionUz:
      "Devor va yerga urilganda obyektlar qanchalik qattiq sakrab qaytishini belgilaydi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "2 yoki 3 qo'ysangiz granatalar devordan qattiq sapchiydi.",
    examples: [
      { value: 'sv_bounce 1', meaning: 'Oddiy fizika' },
      { value: 'sv_bounce 3', meaning: 'Kuchli sakrash' },
    ],
    tags: ['granata', 'sakrash', 'fizika'],
  },
  {
    id: 'cs16-zoom-sensitivity',
    game: 'cs16',
    command: 'zoom_sensitivity_ratio 1.2',
    category: 'physics',
    shortUz: 'AWP / Scout optika (zum) sezgirligi',
    descriptionUz:
      "Snayper durbinini ochganda sichqoncha tezligi oddiy holatga nisbatan qancha bo'lishini belgilaydi.",
    defaultValue: '1.2',
    access: 'normal',
    usageTipUz:
      "Aniq flik (flickshot) uchun 0.8–1.0 oralig'ini sinab ko'ring.",
    examples: [
      { value: 'zoom_sensitivity_ratio 0.82', meaning: 'Tabiiy aniq zum' },
      { value: 'zoom_sensitivity_ratio 1.0', meaning: '1 ga 1 muvozanat' },
      { value: 'zoom_sensitivity_ratio 1.2', meaning: 'Standart' },
    ],
    counterpart: 'zoom_sensitivity_ratio 0.8189',
    tags: ['awp', 'snayper', 'zum', 'durbin', 'sens'],
  },
  {
    id: 'cs16-m-filter',
    game: 'cs16',
    command: 'm_filter 0',
    category: 'physics',
    shortUz: 'Sichqoncha silliqlash (Mouse Filter)',
    descriptionUz:
      "Sichqoncha harakatini ikki kadr orasida tekislaydi. O'chirib qo'yish (0) tezroq reaksiya beradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Professional o'yinchilar kechikish bo'lmasligi uchun doim 0 qo'yadi.",
    examples: [
      { value: 'm_filter 0', meaning: 'Kechikishsiz (tavsiya etiladi)' },
      { value: 'm_filter 1', meaning: 'Silliqlash yoqilgan' },
    ],
    tags: ['sichqoncha', 'mishka', 'aim', 'kechikish'],
  },

  // Pul va qoidalar (qo'shimcha)
  {
    id: 'cs16-mp-falldamage',
    game: 'cs16',
    command: 'mp_falldamage 0',
    category: 'economy',
    shortUz: 'Balandlikdan tushganda jon ketishi',
    descriptionUz:
      "Yuqori qavat yoki yashikdan sakraganda zarar yetishini yoqadi yoki o'chiradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "sv_gravity 100 bilan o'ynaganda 0 qo'yilsa tushib o'lib qolmaysiz.",
    examples: [
      { value: 'mp_falldamage 0', meaning: 'Tushishdan zarar yo‘q' },
      { value: 'mp_falldamage 1', meaning: 'Tushganda jon ketadi' },
    ],
    counterpart: 'sv_falldamage_scale 0',
    tags: ['balandlik', 'sakrash', 'jon', 'zarar', 'uchish'],
  },
  {
    id: 'cs16-mp-flashlight',
    game: 'cs16',
    command: 'mp_flashlight 1',
    category: 'economy',
    shortUz: 'Fonar (F tugmasi) ga ruxsat berish',
    descriptionUz:
      "Qorong'u xonalarda F tugmasi bilan fonar yoqish imkonini beradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Zombi va qorong'u xaritalar uchun 1 qo'ying.",
    examples: [
      { value: 'mp_flashlight 1', meaning: 'Fonar yoqilgan' },
      { value: 'mp_flashlight 0', meaning: 'Fonar o‘chirilgan' },
    ],
    tags: ['fonar', 'chiroq', 'qorongu', 'zombi'],
  },
  {
    id: 'cs16-mp-footsteps',
    game: 'cs16',
    command: 'mp_footsteps 1',
    category: 'economy',
    shortUz: 'Qadam tovushlarini yoqish/o‘chirish',
    descriptionUz:
      "O'yinchilar yugurganda chiqadigan qadam ovozlarini boshqaradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz hamma jim yuradi (qiziqarli challenge uchun).",
    examples: [
      { value: 'mp_footsteps 1', meaning: 'Qadam ovozi bor (standart)' },
      { value: 'mp_footsteps 0', meaning: 'Hamma ovozsiz yuradi' },
    ],
    tags: ['qadam', 'ovoz', 'tovush', 'jim'],
  },
  {
    id: 'cs16-mp-hostagepenalty',
    game: 'cs16',
    command: 'mp_hostagepenalty 0',
    category: 'economy',
    shortUz: 'Garovdagilarni o‘ldirganda haydash chegarasi',
    descriptionUz:
      "cs_* xaritalarda (masalan, cs_assault, cs_italy) nechta garovdagini o'ldirsa serverdan haydashini belgilaydi.",
    defaultValue: '13',
    access: 'admin',
    usageTipUz:
      "0 qo'ysangiz tasodifan tegib ketganda serverdan chiqarib yubormaydi.",
    examples: [
      { value: 'mp_hostagepenalty 0', meaning: 'Jarima / haydash yo‘q' },
      { value: 'mp_hostagepenalty 5', meaning: '5 tadan keyin kick' },
    ],
    tags: ['garov', 'zalog', 'assault', 'italy', 'kick'],
  },
  {
    id: 'cs16-mp-tkpunish',
    game: 'cs16',
    command: 'mp_tkpunish 0',
    category: 'economy',
    shortUz: 'Jamoadoshni o‘ldirganda jazo',
    descriptionUz:
      "O'z jamoasidagi odamni o'ldirgan o'yinchi keyingi raundda o'lib boshlashini boshqaradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Do'stlar bilan o'ynaganda 0 qoldirish qulay.",
    examples: [
      { value: 'mp_tkpunish 0', meaning: 'Jazo yo‘q' },
      { value: 'mp_tkpunish 1', meaning: 'Keyingi raundda jazo' },
    ],
    tags: ['jazo', 'jamoadosh', 'tk'],
  },
  {
    id: 'cs16-mp-chattime',
    game: 'cs16',
    command: 'mp_chattime 5',
    category: 'economy',
    shortUz: 'Xarita tugagach chat vaqti',
    descriptionUz:
      "Xarita almashishidan oldin o'yinchilar hisobni ko'rib, yozishib olishi uchun beriladigan soniyalar.",
    defaultValue: '10',
    access: 'admin',
    usageTipUz:
      "Tezroq keyingi xaritaga o'tish uchun 3–5 soniya qo'ying.",
    examples: [
      { value: 'mp_chattime 3', meaning: '3 soniya kutish' },
      { value: 'mp_chattime 10', meaning: 'Standart 10 soniya' },
    ],
    tags: ['xarita', 'chat', 'vaqt'],
  },
  {
    id: 'cs16-mp-playerid',
    game: 'cs16',
    command: 'mp_playerid 1',
    category: 'economy',
    shortUz: 'Nishon o‘yinchiga tekkanda ismini ko‘rsatish',
    descriptionUz:
      "Nishonni dushman yoki jamoadoshga qaratganda uning ismi ekranda chiqishini boshqaradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "1 — faqat o'z jamoasi ismini ko'rsatadi (tutun ichidan dushmanni sezib bo'lmaydi).",
    examples: [
      { value: 'mp_playerid 0', meaning: 'Hamma ismini ko‘rsatish' },
      { value: 'mp_playerid 1', meaning: 'Faqat o‘z jamoasi' },
      { value: 'mp_playerid 2', meaning: 'Hech kimnikini ko‘rsatmaslik' },
    ],
    tags: ['ism', 'nishon', 'tutun', 'smoke'],
  },
  {
    id: 'cs16-pausable',
    game: 'cs16',
    command: 'pausable 1',
    category: 'economy',
    shortUz: 'Pause tugmasi bilan o‘yinni to‘xtatish',
    descriptionUz:
      "O'yinchilarga klaviaturadagi Pause/Break tugmasi orqali serverni pauza qilishga ruxsat beradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Turnir o'yinlarida vaqtincha tanaffus olish uchun ishlatiladi.",
    examples: [
      { value: 'pausable 1', meaning: 'Pauzaga ruxsat' },
      { value: 'pausable 0', meaning: 'Pauza taqiqlangan' },
    ],
    counterpart: 'mp_pause_match',
    tags: ['pauza', 'toxtatish', 'tanaffus'],
  },

  // Botlar (qo'shimcha)
  {
    id: 'cs16-bot-allow-rogues',
    game: 'cs16',
    command: 'bot_allow_rogues 0',
    category: 'bots',
    shortUz: 'Botlar buyruqqa bo‘ysunishi',
    descriptionUz:
      "0 qo'ysangiz botlar sizning radio buyruqlaringizga ('Follow me', 'Hold position') quloq soladi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Botlar bilan jamoaviy o'ynaganda 0 juda qulay.",
    examples: [
      { value: 'bot_allow_rogues 0', meaning: 'Buyruqlarga amal qiladi' },
      { value: 'bot_allow_rogues 1', meaning: 'O‘z bilganicha yuradi' },
    ],
    counterpart: 'bot_allow_rogues 0',
    tags: ['bot', 'buyruq', 'radio', 'jamoa'],
  },
  {
    id: 'cs16-bot-allow-grenades',
    game: 'cs16',
    command: 'bot_allow_grenades 0',
    category: 'bots',
    shortUz: 'Botlarga granata otishni taqiqlash',
    descriptionUz:
      "Botlar sizni tasodifan flesh bilan ko'r qilib qo'ymasligi uchun granatani o'chiradi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Mashq paytida 0 qo'ysangiz tinchgina otishasiz.",
    examples: [
      { value: 'bot_allow_grenades 0', meaning: 'Granatasiz botlar' },
      { value: 'bot_allow_grenades 1', meaning: 'Granata ishlata oladi' },
    ],
    counterpart: 'bot_allow_grenades 0',
    tags: ['bot', 'granata', 'flash', 'smoke'],
  },
  {
    id: 'cs16-bot-allow-shield',
    game: 'cs16',
    command: 'bot_allow_shield 0',
    category: 'bots',
    shortUz: 'Botlarga qalqon (shit) ni taqiqlash',
    descriptionUz:
      "CT botlar qalqon ko'tarib yurmasligi uchun o'chirib qo'yiladi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Klassik o'yinda qalqon o'ynash noqulay bo'lsa 0 qo'ying.",
    examples: [
      { value: 'bot_allow_shield 0', meaning: 'Qalqonsiz' },
      { value: 'bot_allow_shield 1', meaning: 'Qalqon mumkin' },
    ],
    tags: ['bot', 'qalqon', 'shit', 'shield'],
  },
  {
    id: 'cs16-bot-allow-weapons-list',
    game: 'cs16',
    command: 'bot_allow_rifles 1',
    category: 'bots',
    shortUz: 'Botlar uchun qurol turlarini ruxsatlash',
    descriptionUz:
      "Qaysi turdagi qurolni botlar sotib ola olishini alohida boshqarish mumkin.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Har bir tur uchun 1 (ruxsat) yoki 0 (taqiq) yoziladi.",
    examples: [
      { value: 'bot_allow_rifles 0', meaning: 'Avtomatlarni taqiqlash' },
      { value: 'bot_allow_shotguns 0', meaning: 'Droboviklarni taqiqlash' },
      { value: 'bot_allow_sub_machine_guns 0', meaning: 'PP (MP5/P90) ni taqiqlash' },
      { value: 'bot_allow_machine_guns 0', meaning: 'Pulemyotni taqiqlash' },
    ],
    tags: ['bot', 'qurol', 'avtomat', 'drobovik', 'pulemyot'],
  },
  {
    id: 'cs16-bot-walk',
    game: 'cs16',
    command: 'bot_walk 1',
    category: 'bots',
    shortUz: 'Botlar faqat sekin (Shift bilan) yurishi',
    descriptionUz:
      "Barcha botlarni yugurmasdan, sekin yurishga majbur qiladi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Jim o'yin (stealth) mashqlari uchun sinab ko'ring.",
    examples: [
      { value: 'bot_walk 1', meaning: 'Faqat sekin yurish' },
      { value: 'bot_walk 0', meaning: 'Oddiy yugurish' },
    ],
    counterpart: 'bot_walk 1',
    tags: ['bot', 'sekin', 'shift', 'yurish'],
  },
  {
    id: 'cs16-bot-zombie',
    game: 'cs16',
    command: 'bot_zombie 1',
    category: 'bots',
    shortUz: 'Botlar zombi kabi turib qolishi',
    descriptionUz:
      "Botlar umuman harakatlanmaydi va reaksiya bermaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Qurollar va boshga otishni tekshirish uchun ideal.",
    examples: [
      { value: 'bot_zombie 1', meaning: 'Zombi holati' },
      { value: 'bot_zombie 0', meaning: 'Oddiy holat' },
    ],
    counterpart: 'bot_zombie 1',
    tags: ['bot', 'zombi', 'qotirish', 'mashq'],
  },
  {
    id: 'cs16-bot-defer',
    game: 'cs16',
    command: 'bot_defer_to_human 1',
    category: 'bots',
    shortUz: 'Bomba va garovni o‘yinchiga qoldirish',
    descriptionUz:
      "Tirik haqiqiy o'yinchi bor bo'lsa, botlar bombaga tegmaydi va ishni sizga qoldiradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "1 qo'yish o'yinni ancha qiziqarli qiladi.",
    examples: [
      { value: 'bot_defer_to_human 1', meaning: 'Vazifa o‘yinchida' },
      { value: 'bot_defer_to_human 0', meaning: 'Botlar ham bajaradi' },
    ],
    tags: ['bot', 'bomba', 'c4', 'garov'],
  },
  {
    id: 'cs16-bot-join-team',
    game: 'cs16',
    command: 'bot_join_team t',
    category: 'bots',
    shortUz: 'Botlar qaysi jamoaga kirishini tanlash',
    descriptionUz:
      "Yangi qo'shiladigan botlar faqat T, faqat CT yoki ikkala jamoaga (any) kirishini belgilaydi.",
    defaultValue: 'any',
    access: 'admin',
    usageTipUz:
      "1v5 o'ynash uchun o'zingiz CT ga kirib bot_join_team t yozing.",
    examples: [
      { value: 'bot_join_team t', meaning: 'Faqat Terrorist (T)' },
      { value: 'bot_join_team ct', meaning: 'Faqat CT' },
      { value: 'bot_join_team any', meaning: 'Istalgan jamoa' },
    ],
    counterpart: 'bot_join_team ct',
    tags: ['bot', 'jamoa', '1v5', 't', 'ct'],
  },
  {
    id: 'cs16-bot-prefix',
    game: 'cs16',
    command: 'bot_prefix "PRO"',
    category: 'bots',
    shortUz: 'Botlar ismining oldiga so‘z qo‘shish',
    descriptionUz:
      "Har bir botning nomi oldidan ko'rsatilgan belgi yoki so'zni qo'yadi.",
    defaultValue: '""',
    access: 'admin',
    usageTipUz:
      "Olib tashlash uchun bot_prefix \"\" yozing.",
    examples: [
      { value: 'bot_prefix "[BOT]"', meaning: '[BOT] ism ko‘rinishi' },
      { value: 'bot_prefix ""', meaning: 'Prefikssiz' },
    ],
    tags: ['bot', 'ism', 'nom', 'prefiks'],
  },

  // Grafika, FPS va HUD (qo'shimcha)
  {
    id: 'cs16-fps-override',
    game: 'cs16',
    command: 'fps_override 1',
    category: 'fps',
    shortUz: '100 FPS dan yuqoriga chiqishga ruxsat (Steam)',
    descriptionUz:
      "Steam CS 1.6 da 100 FPS chegarasini ochib, 144, 240 yoki 500 FPS gacha chiqish imkonini beradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "fps_max 144 yoki fps_max 200 bilan birga ishlating (eski non-Steam da developer 1 ishlatiladi).",
    examples: [
      { value: 'fps_override 1', meaning: '100 FPS cheklovini ochish' },
      { value: 'fps_override 0', meaning: 'Standart 100 FPS' },
    ],
    tags: ['fps', '100', '200', 'steam', 'cheklov'],
  },
  {
    id: 'cs16-gl-vsync',
    game: 'cs16',
    command: 'gl_vsync 0',
    category: 'fps',
    shortUz: 'Vertikal sinxronizatsiyani o‘chirish (60 FPS qulf)',
    descriptionUz:
      "FPS 60 da qotib qolgan bo'lsa, VSync ni o'chirib 101 FPS ga ko'tarishning asosiy kodi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Agar ekraningizda FPS 60 dan oshmayotgan bo'lsa birinchi shu kodni yozing.",
    examples: [
      { value: 'gl_vsync 0', meaning: '60 FPS qulfini ochish' },
      { value: 'gl_vsync 1', meaning: 'VSync yoqish' },
    ],
    tags: ['fps', '60', 'qotish', 'vsync', '101'],
  },
  {
    id: 'cs16-cl-minmodels',
    game: 'cs16',
    command: 'cl_minmodels 1',
    category: 'fps',
    shortUz: 'Barcha o‘yinchi kiyimini bir xil qilish',
    descriptionUz:
      "Barcha T va CT larni bitta klassik kiyimda ko'rsatadi — dushmanni darhol ajratish va FPS uchun juda qulay.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Turnirlarda ko'p o'yinchilar shu kodni yoqib o'ynaydi.",
    examples: [
      { value: 'cl_minmodels 1', meaning: 'Bir xil aniq modellar' },
      { value: 'cl_minmodels 0', meaning: '4 xil standart kiyim' },
    ],
    tags: ['kiyim', 'model', 'fps', 'dushman', 'pro'],
  },
  {
    id: 'cs16-con-color',
    game: 'cs16',
    command: 'con_color "255 255 255"',
    category: 'fps',
    shortUz: 'Konsol va chat yozuvlari rangini o‘zgartirish',
    descriptionUz:
      "RGB kodlari yordamida ekran chat va konsoldagi harflar rangini o'zgartiradi.",
    defaultValue: '255 180 30',
    access: 'normal',
    usageTipUz:
      "Standart sariq-oltin o'rniga oq yoki yashil rang qo'yish o'qishni osonlashtiradi.",
    examples: [
      { value: 'con_color "255 255 255"', meaning: 'Sof oq' },
      { value: 'con_color "50 250 50"', meaning: 'Yorqin yashil' },
      { value: 'con_color "255 180 30"', meaning: 'Klassik sariq' },
    ],
    tags: ['konsol', 'chat', 'rang', 'yozuv'],
  },
  {
    id: 'cs16-net-graphpos',
    game: 'cs16',
    command: 'net_graphpos 2',
    category: 'fps',
    shortUz: 'net_graph joylashuvini o‘zgartirish',
    descriptionUz:
      "FPS va ping yozuvini ekranning o'ng, o'rta yoki chap burchagiga ko'chiradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "1 — o'ng, 2 — o'rta, 3 — chap burchak.",
    examples: [
      { value: 'net_graphpos 1', meaning: 'O‘ng pastki burchak' },
      { value: 'net_graphpos 2', meaning: 'Pastki markaz' },
      { value: 'net_graphpos 3', meaning: 'Chap pastki burchak' },
    ],
    tags: ['net_graph', 'fps', 'joy', 'ekran'],
  },
  {
    id: 'cs16-fastsprites',
    game: 'cs16',
    command: 'fastsprites 2',
    category: 'fps',
    shortUz: 'Tutun (Smoke) sifatini soddalashtirish',
    descriptionUz:
      "Tutun granatasi ochilganda eski kompyuterlarda FPS tushib ketmasligi uchun yengillashtiradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "0 — sifatli, 2 — eng yengil (ba'zi turnirlarda 0 talab qilinadi).",
    examples: [
      { value: 'fastsprites 0', meaning: 'Standart sifatli tutun' },
      { value: 'fastsprites 2', meaning: 'Yengil tutun (FPS)' },
    ],
    tags: ['smoke', 'tutun', 'fps', 'qotish'],
  },
  {
    id: 'cs16-max-shells',
    game: 'cs16',
    command: 'max_shells 0',
    category: 'fps',
    shortUz: 'Uchib chiquvchi gilzalarni o‘chirish',
    descriptionUz:
      "Otganda yerga tushadigan bo'sh patron gilzalarini ko'rsatmaydi — otishma payti FPS tushmaydi.",
    defaultValue: '120',
    access: 'normal',
    usageTipUz:
      "max_smokepuffs 0 bilan birga kuchsiz noutbuklarda yaxshi samara beradi.",
    examples: [
      { value: 'max_shells 0', meaning: 'Gilzalarsiz (ko‘proq FPS)' },
      { value: 'max_shells 120', meaning: 'Standart' },
    ],
    tags: ['fps', 'gilza', 'oq', 'optimallashtirish'],
  },
  {
    id: 'cs16-max-smokepuffs',
    game: 'cs16',
    command: 'max_smokepuffs 0',
    category: 'fps',
    shortUz: 'Devor changi va tutun bulutini o‘chirish',
    descriptionUz:
      "O'q devorga tekkanda chiqadigan kichik chang parchalarini olib tashlaydi.",
    defaultValue: '120',
    access: 'normal',
    usageTipUz:
      "Otishma vaqtida ko'rinish aniqroq bo'ladi.",
    examples: [
      { value: 'max_smokepuffs 0', meaning: 'Changlarsiz' },
      { value: 'max_smokepuffs 120', meaning: 'Standart' },
    ],
    tags: ['fps', 'chang', 'tutun', 'devor'],
  },
  {
    id: 'cs16-cl-radartype',
    game: 'cs16',
    command: 'cl_radartype 1',
    category: 'fps',
    shortUz: 'Radarni shaffof emas, aniq qilish',
    descriptionUz:
      "Tepa chap burchakdagi radarni yorug' fondagi ko'rinishi yaxshilanishi uchun to'qroq qiladi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "1 — to'liq fonli (aniq), 0 — shaffof.",
    examples: [
      { value: 'cl_radartype 1', meaning: 'Aniq qattiq radar' },
      { value: 'cl_radartype 0', meaning: 'Shaffof radar' },
    ],
    tags: ['radar', 'ekran', 'korish'],
  },
  {
    id: 'cs16-hud-centerid',
    game: 'cs16',
    command: 'hud_centerid 1',
    category: 'fps',
    shortUz: 'O‘yinchi ismini markazda ko‘rsatish',
    descriptionUz:
      "Nishon o'yinchiga qaratilganda uning ismi burchakda emas, aynan nishon ostida chiqadi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Ko'z qirini pastga olib tushmasdan dushman/jamoadoshni ajratish oson.",
    examples: [
      { value: 'hud_centerid 1', meaning: 'Markazda ko‘rsatish' },
      { value: 'hud_centerid 0', meaning: 'Pastki chapda' },
    ],
    tags: ['ism', 'hud', 'markaz'],
  },
  {
    id: 'cs16-setinfo-vgui',
    game: 'cs16',
    command: 'setinfo "_vgui_menus" 0',
    category: 'fps',
    shortUz: 'Eski (tezkor) sotib olish menyusi',
    descriptionUz:
      "Katta rasmli do'kon oynasi o'rniga oddiy tez ishlaydigan matnli menyuni yoqadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0 — yengil matnli (b42, b43 kabi tez xarid qilish uchun), 1 — rasmli menyu.",
    examples: [
      { value: 'setinfo "_vgui_menus" 0', meaning: 'Tezkor matnli menyu' },
      { value: 'setinfo "_vgui_menus" 1', meaning: 'Rasmli menyu' },
    ],
    tags: ['menyu', 'sotib olish', 'buy', 'tez'],
  },
  {
    id: 'cs16-gamma',
    game: 'cs16',
    command: 'gamma 3',
    category: 'fps',
    shortUz: 'Gamma (qorong‘u joylarni yoritish)',
    descriptionUz:
      "Xaritadagi soyali va qorong'u joylarni brightness bilan birga yanada ochadi.",
    defaultValue: '2.5',
    access: 'normal',
    usageTipUz:
      "3 — maksimal standart yorug'lik.",
    examples: [
      { value: 'gamma 2.5', meaning: 'Standart' },
      { value: 'gamma 3', meaning: 'Yorug‘roq' },
    ],
    tags: ['yoruglik', 'qorongu', 'gamma', 'ekran'],
  },
  {
    id: 'cs16-gl-ansio',
    game: 'cs16',
    command: 'gl_ansio 0',
    category: 'fps',
    shortUz: 'Anizotrop filtrlashni o‘chirish (FPS)',
    descriptionUz:
      "Devor va yer tekstura tiniqligini soddalashtirib, eski videokartalarda FPSni barqaror qiladi.",
    defaultValue: '16',
    access: 'normal',
    usageTipUz:
      "Yaxshi videokartada 16, kuchsiz noutbukda 0 qo'ying.",
    examples: [
      { value: 'gl_ansio 0', meaning: 'Maksimal FPS' },
      { value: 'gl_ansio 16', meaning: 'Tiniq tekstura' },
    ],
    tags: ['fps', 'grafika', 'tekstura'],
  },
  {
    id: 'cs16-hud-draw',
    game: 'cs16',
    command: 'hud_draw 0',
    category: 'fps',
    shortUz: 'Ekrandagi barcha yozuv va jonni yashirish',
    descriptionUz:
      "Jon, pul, radar va nishonni butunlay yashiradi — skrinshot va video olish uchun qulay.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Qayta yoqish uchun hud_draw 1 yozing.",
    examples: [
      { value: 'hud_draw 0', meaning: 'Toza ekran (video/skrinshot)' },
      { value: 'hud_draw 1', meaning: 'Standart interfeys' },
    ],
    counterpart: 'cl_drawhud 0',
    tags: ['hud', 'video', 'skrinshot', 'yashirish'],
  },
  {
    id: 'cs16-mp-decals',
    game: 'cs16',
    command: 'mp_decals 0',
    category: 'fps',
    shortUz: 'Serverdagi o‘q va portlash izlari soni',
    descriptionUz:
      "Devorda qoladigan qon, o'q izi va graffiti (spray) lar sonini cheklaydi.",
    defaultValue: '300',
    access: 'normal',
    usageTipUz:
      "r_decals 0 bilan birga yozilsa maksimal unumdorlik beradi.",
    examples: [
      { value: 'mp_decals 0', meaning: 'Izlarsiz' },
      { value: 'mp_decals 300', meaning: 'Standart' },
    ],
    tags: ['fps', 'qon', 'iz', 'graffiti'],
  },
  {
    id: 'cs16-violence-hblood',
    game: 'cs16',
    command: 'violence_hblood 0',
    category: 'fps',
    shortUz: 'Qon effektini kamaytirish',
    descriptionUz:
      "O'q tekkanda ko'p qon sachrashini o'chiradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Ko'rinish toza qoladi va eski kompyuterlarda yengilroq ishlaydi.",
    examples: [
      { value: 'violence_hblood 0', meaning: 'Qon kamaytirilgan' },
      { value: 'violence_hblood 1', meaning: 'Oddiy qon' },
    ],
    tags: ['qon', 'fps', 'ekran'],
  },
  {
    id: 'cs16-hideradar',
    game: 'cs16',
    command: 'hideradar',
    category: 'fps',
    shortUz: 'Radarni yashirish / ko‘rsatish',
    descriptionUz:
      "Ekrandagi radarni o'chirib qo'yadi. Qaytarish uchun drawradar yozing.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "O'yin maydonini kengaytirish yoki skrinshot uchun ishlatiladi.",
    examples: [
      { value: 'hideradar', meaning: 'Radarni yashirish' },
      { value: 'drawradar', meaning: 'Radarni qayta chiqarish' },
    ],
    tags: ['radar', 'yashirish', 'ekran'],
  },

  // Server, AMX Admin, Ovoz va Demo (qo'shimcha)
  {
    id: 'cs16-amxmodmenu',
    game: 'cs16',
    command: 'amxmodmenu',
    category: 'server',
    shortUz: 'Admin menyusini ochish (AMX Mod X)',
    descriptionUz:
      "O'zbekiston va MDH CS 1.6 serverlarida admin huquqiga ega o'yinchilar uchun kick, ban, map, slay menyusini ochadi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Tugmaga bog'lash: bind \"=\" \"amxmodmenu\" yoki bind \"p\" \"amxmodmenu\".",
    examples: [
      { value: 'amxmodmenu', meaning: 'Asosiy admin menyusi' },
      { value: 'amx_who', meaning: 'Kimda admin huquqi borligini ko‘rish' },
    ],
    tags: ['admin', 'amx', 'menyu', 'ban', 'kick', 'slay'],
  },
  {
    id: 'cs16-amx-actions',
    game: 'cs16',
    command: 'amx_slay "Ism"',
    category: 'server',
    shortUz: 'Admin buyruqlari: slay, slap, ban, gag',
    descriptionUz:
      "AMX Mod X o'rnatilgan serverlarda qoidabuzarni o'ldirish, silkitish, banlash yoki chatini yopish.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "O'yinchi ismining bir qismini yozish ham kifoya qiladi.",
    examples: [
      { value: 'amx_slay "Ism"', meaning: 'O‘yinchini o‘ldirish' },
      { value: 'amx_slap "Ism" 10', meaning: '10 jon olib silkitish' },
      { value: 'amx_ban 60 "Ism" "sabab"', meaning: '60 daqiqaga ban berish' },
      { value: 'amx_gag "Ism"', meaning: 'Chat va mikrofonni yopish' },
    ],
    tags: ['admin', 'amx', 'slay', 'slap', 'ban', 'gag'],
  },
  {
    id: 'cs16-map-list',
    game: 'cs16',
    command: 'maps *',
    category: 'server',
    shortUz: 'O‘yindagi barcha xaritalar ro‘yxati',
    descriptionUz:
      "Kompyuteringizdagi barcha o'rnatilgan xaritalar nomini konsolga chiqaradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Faqat de_ xaritalarini ko'rish uchun maps de_* yozing.",
    examples: [
      { value: 'maps *', meaning: 'Hamma xaritalar' },
      { value: 'maps de_*', meaning: 'Bomba xaritalari' },
      { value: 'maps fy_*', meaning: 'Kichik otishma xaritalari' },
    ],
    tags: ['xarita', 'karta', 'map', 'royxat'],
  },
  {
    id: 'cs16-sv-lan',
    game: 'cs16',
    command: 'sv_lan 1',
    category: 'server',
    shortUz: 'Lokal tarmoq (Wi-Fi / LAN) rejimi',
    descriptionUz:
      "Internetsiz bir xonadagi yoki Wi-Fi dagi do'stlar bilan ulanish uchun ishlatiladi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "0 — internet, 1 — lokal tarmoq.",
    examples: [
      { value: 'sv_lan 1', meaning: 'LAN / Wi-Fi rejimi' },
      { value: 'sv_lan 0', meaning: 'Internet rejimi' },
    ],
    counterpart: 'sv_lan 1',
    tags: ['lan', 'wifi', 'dostlar', 'lokal'],
  },
  {
    id: 'cs16-hostname',
    game: 'cs16',
    command: 'hostname "Mening Serverim"',
    category: 'server',
    shortUz: 'Server nomini o‘zgartirish',
    descriptionUz:
      "Qidiruv oynasida va Tab bosilganda ko'rinadigan server nomini belgilaydi.",
    defaultValue: '"Counter-Strike 1.6 Server"',
    access: 'admin',
    usageTipUz:
      "Nomni qo'shtirnoq ichida yozing.",
    examples: [
      { value: 'hostname "Uzbek 1v1 Server"', meaning: 'Server nomini o‘zgartirish' },
    ],
    tags: ['server', 'nom', 'hostname'],
  },
  {
    id: 'cs16-name',
    game: 'cs16',
    command: 'name "Yangi_Ism"',
    category: 'server',
    shortUz: 'O‘yinchi ismini (nik) o‘zgartirish',
    descriptionUz:
      "Sozlamalarga kirmasdan turib konsol orqali nikingizni almashtiradi.",
    defaultValue: '"Player"',
    access: 'normal',
    usageTipUz:
      "Ismida bo'sh joy bo'lsa qo'shtirnoq ishlating.",
    examples: [
      { value: 'name "Bekzod PRO"', meaning: 'Yangi nik qo‘yish' },
    ],
    tags: ['ism', 'nik', 'name'],
  },
  {
    id: 'cs16-mp3volume',
    game: 'cs16',
    command: 'MP3Volume 0.2',
    category: 'server',
    shortUz: 'Asosiy menyu musiqasi balandligi',
    descriptionUz:
      "O'yin ochilganda chalinadigan fon musiqasini pasaytiradi yoki o'chiradi.",
    defaultValue: '0.8',
    access: 'normal',
    usageTipUz:
      "0 qo'ysangiz menyuda musiqa umuman chalinmaydi.",
    examples: [
      { value: 'MP3Volume 0', meaning: 'Musiqani o‘chirish' },
      { value: 'MP3Volume 0.2', meaning: 'Past musiqa' },
    ],
    counterpart: 'snd_menumusic_volume 0',
    tags: ['musiqa', 'menu', 'ovoz'],
  },
  {
    id: 'cs16-room-off',
    game: 'cs16',
    command: 'room_off 1',
    category: 'server',
    shortUz: 'Xona aks-sadosini (exo) o‘chirish',
    descriptionUz:
      "Tunnel va yopiq xonalardagi aks-sado effektini o'chirib, qadam tovushini tiniqlashtiradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Quloqchinda dushman qayerdan kelayotganini aniqroq eshitishga yordam beradi.",
    examples: [
      { value: 'room_off 1', meaning: 'Exo o‘chirilgan (tiniq)' },
      { value: 'room_off 0', meaning: 'Standart aks-sado' },
    ],
    tags: ['ovoz', 'exo', 'qadam', 'quloqchin'],
  },
  {
    id: 'cs16-voice-loopback',
    game: 'cs16',
    command: 'voice_loopback 1',
    category: 'server',
    shortUz: 'O‘z mikrofoningizni eshitib tekshirish',
    descriptionUz:
      "Mikrofon tugmasini bosganda o'z ovozingizni quloqchinda eshitib ko'rasiz.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Tekshirib bo'lgach voice_loopback 0 yozib o'chirib qo'ying.",
    examples: [
      { value: 'voice_loopback 1', meaning: 'Mikrofonni tekshirish' },
      { value: 'voice_loopback 0', meaning: 'O‘chirish' },
    ],
    counterpart: 'voice_loopback 1',
    tags: ['mikrofon', 'ovoz', 'tekshirish'],
  },
  {
    id: 'cs16-ban-ip-id',
    game: 'cs16',
    command: 'banid 0 STEAM_ID kick',
    category: 'server',
    shortUz: 'SteamID yoki IP bo‘yicha ban berish',
    descriptionUz:
      "Serverda chiter yoki bezori o'yinchini umrbod (0) yoki ma'lum daqiqaga bloklaydi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "writeid va writeip buyruqlari bilan ro'yxatni saqlab qo'ying.",
    examples: [
      { value: 'banid 60 STEAM_0:1:12345 kick', meaning: '60 daqiqa ban' },
      { value: 'addip 0 192.168.1.25', meaning: 'IP ni umrbod bloklash' },
      { value: 'listip', meaning: 'Bloklangan IP lar' },
    ],
    tags: ['ban', 'admin', 'ip', 'steamid'],
  },
  {
    id: 'cs16-retry-clear',
    game: 'cs16',
    command: 'retry',
    category: 'server',
    shortUz: 'Oxirgi serverga qayta ulanish',
    descriptionUz:
      "Chiqib ketgan yoki uzilib qolgan oxirgi serverga bir so'z bilan qaytadan kiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Konsolni tozalash uchun clear, versiyani ko'rish uchun version yozing.",
    examples: [
      { value: 'retry', meaning: 'Qayta ulanish' },
      { value: 'clear', meaning: 'Konsol yozuvlarini tozalash' },
      { value: 'snapshot', meaning: 'Skrinshot olish' },
    ],
    tags: ['ulanish', 'retry', 'clear', 'skrinshot'],
  },
  {
    id: 'cs16-exec-cfg',
    game: 'cs16',
    command: 'exec userconfig.cfg',
    category: 'server',
    shortUz: 'CFG faylini ishga tushirish',
    descriptionUz:
      "cstrike/ papkasida saqlangan shaxsiy sozlama faylini yuklab oladi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "O'yin papkasidagi ixtiyoriy .cfg fayl nomini yozishingiz mumkin.",
    examples: [
      { value: 'exec userconfig.cfg', meaning: 'Shaxsiy sozlamani yuklash' },
      { value: 'exec config.cfg', meaning: 'Asosiy konfiguratsiya' },
    ],
    counterpart: 'exec autoexec',
    tags: ['cfg', 'exec', 'fayl', 'sozlama'],
  },
  {
    id: 'cs16-say-commands',
    game: 'cs16',
    command: 'say "Salom hammaga!"',
    category: 'server',
    shortUz: 'Konsoldan umumiy yoki jamoa chatiga yozish',
    descriptionUz:
      "Barchaga (say) yoki faqat o'z jamoangizga (say_team) xabar yuboradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Bind qilish uchun qulay: bind \"k\" \"say_team Bomb A!\".",
    examples: [
      { value: 'say "Salom!"', meaning: 'Hamma ko‘radigan xabar' },
      { value: 'say_team "A ga boring"', meaning: 'Faqat o‘z jamoasiga' },
    ],
    tags: ['chat', 'say', 'xabar', 'bind'],
  },

  // Tarmoq (qo'shimcha)
  {
    id: 'cs16-sv-maxrate',
    game: 'cs16',
    command: 'sv_maxrate 100000',
    category: 'network',
    shortUz: 'Server maksimal rate chegarasi',
    descriptionUz:
      "Serverdagi hamma o'yinchilar uchun maksimal internet oqimini belgilaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "sv_minrate 25000 va sv_maxupdaterate 101 bilan birga sozlanadi.",
    examples: [
      { value: 'sv_maxrate 100000', meaning: 'Tez serverlar uchun' },
      { value: 'sv_minrate 25000', meaning: 'Eng past chegara' },
      { value: 'sv_maxupdaterate 101', meaning: 'Maksimal yangilanish' },
    ],
    tags: ['rate', 'server', 'lag', 'internet'],
  },
  {
    id: 'cs16-cl-dlmax',
    game: 'cs16',
    command: 'cl_dlmax 512',
    category: 'network',
    shortUz: 'Xarita yuklab olish va spray tezligi',
    descriptionUz:
      "Serverdan kichik fayl va o'yinchi rasmlarini (decal/spray) yuklab olish tezligini oshiradi.",
    defaultValue: '128',
    access: 'normal',
    usageTipUz:
      "512 yoki 1024 qo'yish qulay.",
    examples: [
      { value: 'cl_dlmax 512', meaning: 'Tezroq yuklash' },
      { value: 'cl_dlmax 128', meaning: 'Standart' },
    ],
    tags: ['yuklash', 'tarmoq', 'internet', 'xarita'],
  },
  {
    id: 'cs16-cl-allowdownload',
    game: 'cs16',
    command: 'cl_allowdownload 1',
    category: 'network',
    shortUz: 'Serverdan yangi xarita va ovoz yuklash',
    descriptionUz:
      "Sizda yo'q xarita, model yoki musiqani serverdan avtomatik yuklab olishga ruxsat beradi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0 qo'ysangiz serverga tez kirasiz, ammo notanish xaritaga ulanib bo'lmaydi.",
    examples: [
      { value: 'cl_allowdownload 1', meaning: 'Yuklab olishga ruxsat' },
      { value: 'cl_allowdownload 0', meaning: 'Taqiqlash' },
    ],
    tags: ['yuklash', 'xarita', 'server'],
  },
  {
    id: 'cs16-cl-timeout',
    game: 'cs16',
    command: 'cl_timeout 60',
    category: 'network',
    shortUz: 'Internet uzilganda kutish vaqti (soniya)',
    descriptionUz:
      "Signal vaqtincha yo'qolsa, o'yin darhol serverdan chiqarib yubormay necha soniya kutishini belgilaydi.",
    defaultValue: '60',
    access: 'normal',
    usageTipUz:
      "Beqaror internetda 60–90 qo'yish foydali.",
    examples: [
      { value: 'cl_timeout 60', meaning: '60 soniya kutish' },
      { value: 'cl_timeout 300', meaning: '5 daqiqagacha kutish' },
    ],
    tags: ['internet', 'uzilish', 'ping', 'tarmoq'],
  },

  // Barcha CS 1.6 qurollari (qo'shimcha)
  {
    id: 'cs16-give-rifles-extra',
    game: 'cs16',
    command: 'give weapon_famas',
    category: 'weapons',
    shortUz: 'Boshqa avtomatlar (FAMAS, Galil, AUG, SG552)',
    descriptionUz:
      "sv_cheats 1 yoqilgan lokal serverda istagan avtomatni olish buyruqlari.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Qo'llash uchun avval sv_cheats 1 yozib, xaritani qayta yuklang.",
    examples: [
      { value: 'give weapon_famas', meaning: 'FAMAS (CT arzon avtomat)' },
      { value: 'give weapon_galil', meaning: 'Galil (T arzon avtomat)' },
      { value: 'give weapon_aug', meaning: 'AUG (zumli CT avtomat)' },
      { value: 'give weapon_sg552', meaning: 'SG552 (zumli T avtomat)' },
    ],
    tags: ['famas', 'galil', 'aug', 'sg552', 'avtomat', 'qurol'],
  },
  {
    id: 'cs16-give-snipers',
    game: 'cs16',
    command: 'give weapon_scout',
    category: 'weapons',
    shortUz: 'Snayper miltiqlar (Scout, G3SG1, SG550)',
    descriptionUz:
      "Yengil va avtomatik snayper qurollarini qo'lga olish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Scout bilan sakrab otish (sv_gravity 200) juda mashhur.",
    examples: [
      { value: 'give weapon_scout', meaning: 'Scout (yengil snayper)' },
      { value: 'give weapon_g3sg1', meaning: 'G3SG1 (T avto-snayper)' },
      { value: 'give weapon_sg550', meaning: 'SG550 (CT avto-snayper)' },
    ],
    tags: ['snayper', 'scout', 'awp', 'qurol'],
  },
  {
    id: 'cs16-give-pistols-all',
    game: 'cs16',
    command: 'give weapon_usp',
    category: 'weapons',
    shortUz: 'Barcha pistoletlar (USP, Glock, Elite, FiveSeven)',
    descriptionUz:
      "CS 1.6 dagi barcha pistoletlarni bepul berish buyruqlari.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 talab qilinadi.",
    examples: [
      { value: 'give weapon_usp', meaning: 'USP (glushitelli)' },
      { value: 'give weapon_glock18', meaning: 'Glock-18' },
      { value: 'give weapon_elite', meaning: 'Ikki pistolet (Dual)' },
      { value: 'give weapon_fiveseven', meaning: 'Five-SeveN' },
      { value: 'give weapon_p228', meaning: 'P228' },
    ],
    tags: ['usp', 'glock', 'pistolet', 'deagle', 'qurol'],
  },
  {
    id: 'cs16-give-smg-shotgun',
    game: 'cs16',
    command: 'give weapon_mp5navy',
    category: 'weapons',
    shortUz: 'PP, drobovik va pulemyot (MP5, P90, M249)',
    descriptionUz:
      "Yengil avtomatlar, droboviklar va og'ir M249 pulemyotini olish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Bitta ro'yxatdan kerakli qurolni bosib nusxa oling.",
    examples: [
      { value: 'give weapon_mp5navy', meaning: 'MP5' },
      { value: 'give weapon_p90', meaning: 'P90' },
      { value: 'give weapon_ump45', meaning: 'UMP-45' },
      { value: 'give weapon_mac10', meaning: 'MAC-10' },
      { value: 'give weapon_tmp', meaning: 'TMP (ovozsiz)' },
      { value: 'give weapon_m3', meaning: 'M3 (oddiy drobovik)' },
      { value: 'give weapon_xm1014', meaning: 'XM1014 (avto drobovik)' },
      { value: 'give weapon_m249', meaning: 'M249 pulemyot' },
    ],
    tags: ['mp5', 'p90', 'drobovik', 'pulemyot', 'm249', 'qurol'],
  },
  {
    id: 'cs16-give-shield',
    game: 'cs16',
    command: 'give weapon_shield',
    category: 'weapons',
    shortUz: 'Taktik qalqon (Shield) olish',
    descriptionUz:
      "CS 1.6 ning mashhur o'q o'tmaydigan qalqonini qo'lga oladi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 bilan ishlaydi. O'ng tugma bilan yopiladi.",
    examples: [
      { value: 'give weapon_shield', meaning: 'Qalqon olish' },
    ],
    tags: ['qalqon', 'shit', 'shield', 'qurol'],
  },
  {
    id: 'cs16-impulse-201',
    game: 'cs16',
    command: 'impulse 201',
    category: 'weapons',
    shortUz: 'Devorga graffiti (logo) bosish',
    descriptionUz:
      "O'zingizning o'yin logotipingizni (spray) devorga chizadi — odatda T tugmasiga bog'langan.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Agar T tugmasini boshqa narsaga o'zgartirgan bo'lsangiz, bind \"t\" \"impulse 201\" yozing.",
    examples: [
      { value: 'impulse 201', meaning: 'Logo / graffiti chizish' },
    ],
    tags: ['logo', 'graffiti', 'spray', 'devor', 'impulse'],
  },
  {
    id: 'cs16-drop-lastinv',
    game: 'cs16',
    command: 'lastinv',
    category: 'weapons',
    shortUz: 'Oldingi qurolga qaytish va qurolni tashlash',
    descriptionUz:
      "Oxirgi ushlagan qurolga tez qaytish (Q) yoki qo'ldagini yerga tashlash (G).",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "AWP dan otgandan keyin tez pichoqqa/pistoletga o'tish uchun lastinv ishlatiladi.",
    examples: [
      { value: 'lastinv', meaning: 'Oxirgi qurolga qaytish' },
      { value: 'drop', meaning: 'Qurolni yerga tashlash' },
    ],
    tags: ['qurol', 'tashlash', 'drop', 'awp', 'almashish'],
  },
  {
    id: 'cs16-cl-lw-lc',
    game: 'cs16',
    command: 'cl_lw 1',
    category: 'network',
    shortUz: 'Qurol animatsiyasi va o‘q kechikishini qoplash',
    descriptionUz:
      "Server javobini kutmasdan otish animatsiyasini darhol ko'rsatadi (lag compensation bilan).",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Ikkala qiymatni (cl_lw 1 va cl_lc 1) doim 1 holatda qoldirish tavsiya etiladi.",
    examples: [
      { value: 'cl_lw 1', meaning: 'Tezkor qurol animatsiyasi' },
      { value: 'cl_lc 1', meaning: 'Lag compensation yoqilgan' },
    ],
    tags: ['lag', 'tarmoq', 'otish', 'rate'],
  },
];
