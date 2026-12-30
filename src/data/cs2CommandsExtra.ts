import { CsCommand } from '../types/commands';

export const CS2_COMMANDS_EXTRA: CsCommand[] = [
  // Mashq, fizika va harakat (qo'shimcha)
  {
    id: 'cs2-sv-noclipspeed',
    game: 'cs2',
    command: 'sv_noclipspeed 1200',
    category: 'practice',
    shortUz: 'noclip bilan uchish tezligi',
    descriptionUz:
      "Devor ichidan uchayotgan paytda qanchalik tez harakatlanishni belgilaydi.",
    defaultValue: '1200',
    access: 'cheats',
    usageTipUz:
      "Sekinroq aniq ko'rish uchun 600, katta xaritani tez kesib o'tish uchun 2000 qo'ying.",
    examples: [
      { value: 'sv_noclipspeed 600', meaning: 'Sekin va aniq uchish' },
      { value: 'sv_noclipspeed 1200', meaning: 'Standart uchish tezligi' },
      { value: 'sv_noclipspeed 2500', meaning: 'Juda tez uchish' },
    ],
    tags: ['noclip', 'uchish', 'tezlik', 'mashq'],
  },
  {
    id: 'cs2-sv-falldamage',
    game: 'cs2',
    command: 'sv_falldamage_scale 0',
    category: 'practice',
    shortUz: 'Balandlikdan tushganda jon ketmasligi',
    descriptionUz:
      "Yuqoridan sakrab tushganda yetadigan zarar miqdorini boshqaradi.",
    defaultValue: '1',
    access: 'cheats',
    usageTipUz:
      "0 — tushishdan hech qanday zarar yo'q, 1 — oddiy, 2 — ikki barobar zarar.",
    examples: [
      { value: 'sv_falldamage_scale 0', meaning: 'Zararsiz tushish' },
      { value: 'sv_falldamage_scale 1', meaning: 'Standart' },
    ],
    counterpart: 'mp_falldamage 0',
    tags: ['balandlik', 'sakrash', 'jon', 'zarar'],
  },
  {
    id: 'cs2-sv-stamina',
    game: 'cs2',
    command: 'sv_staminamax 0',
    category: 'practice',
    shortUz: 'Sakrashdan charchamaslik (Bhop)',
    descriptionUz:
      "Ketma-ket sakraganda tezlik tushib qolishini (stamina) yo'qotadi.",
    defaultValue: '80',
    access: 'cheats',
    usageTipUz:
      "sv_staminajumpcost 0 va sv_staminalandcost 0 bilan birga yozilsa sakrash juda yengil bo'ladi.",
    examples: [
      { value: 'sv_staminamax 0', meaning: 'Charchamaslik' },
      { value: 'sv_staminajumpcost 0', meaning: 'Sakrashda tezlik yo‘qolmaydi' },
      { value: 'sv_staminalandcost 0', meaning: 'Qo‘nganda sekinlashmaydi' },
    ],
    tags: ['bhop', 'sakrash', 'tezlik', 'uchish'],
  },
  {
    id: 'cs2-host-timescale',
    game: 'cs2',
    command: 'host_timescale 0.5',
    category: 'practice',
    shortUz: 'Butun o‘yin tezligini sekinlashtirish (Slow-mo)',
    descriptionUz:
      "O'yindagi hamma narsani — o'q, granata, harakatni — sekinlashtiradi yoki tezlashtiradi.",
    defaultValue: '1',
    access: 'cheats',
    usageTipUz:
      "0.5 — 2x sekin, 2 — 2x tez. Qaytarish uchun host_timescale 1 yozing.",
    examples: [
      { value: 'host_timescale 0.25', meaning: 'Juda sekin (kino effekti)' },
      { value: 'host_timescale 0.5', meaning: '2x sekin' },
      { value: 'host_timescale 1', meaning: 'Normal tezlik' },
      { value: 'host_timescale 2', meaning: '2x tez' },
    ],
    tags: ['sekin', 'tez', 'slowmo', 'vaqt', 'mashq'],
  },
  {
    id: 'cs2-thirdperson',
    game: 'cs2',
    command: 'thirdperson',
    category: 'practice',
    shortUz: '3-shaxs ko‘rinishi (orqadan qarash)',
    descriptionUz:
      "Kamerani qahramon orqasiga olib chiqib, o'z modelingiz va skinlaringizni tashqaridan ko'rish imkonini beradi.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Oddiy ko'rinishga qaytish uchun firstperson yozing.",
    examples: [
      { value: 'thirdperson', meaning: 'Orqadan qarash' },
      { value: 'firstperson', meaning: 'Oddiy 1-shaxs ko‘rinish' },
      { value: 'cam_idealdist 150', meaning: 'Kamera masofasini sozlash' },
    ],
    tags: ['kamera', 'skin', '3shaxs', 'orqadan'],
  },
  {
    id: 'cs2-r-drawothermodels',
    game: 'cs2',
    command: 'r_drawothermodels 2',
    category: 'practice',
    shortUz: 'Devor ortidagi modellarni mashqda ko‘rish',
    descriptionUz:
      "Faqat sv_cheats 1 yoqilgan lokal mashq serverida o'yinchilar konturini devor ortidan ko'rsatadi (wallbang sinash uchun).",
    defaultValue: '1',
    access: 'cheats',
    usageTipUz:
      "Rasmiy serverlarda mutlaqo ishlamaydi. Qaytarish uchun r_drawothermodels 1 yozing.",
    examples: [
      { value: 'r_drawothermodels 2', meaning: 'Simli (wireframe) ko‘rinish' },
      { value: 'r_drawothermodels 1', meaning: 'Oddiy ko‘rinish' },
    ],
    tags: ['devor', 'mashq', 'wallbang', 'chit'],
  },
  {
    id: 'cs2-sv-showimpacts-penetration',
    game: 'cs2',
    command: 'sv_showimpacts_penetration 1',
    category: 'practice',
    shortUz: 'Devor orqali o‘tgan o‘q zararini ko‘rsatish',
    descriptionUz:
      "O'q devor yoki eshikdan o'tganda qancha HP zarar yetkazishini raqam bilan ekranda chiqaradi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Mirage, Nuke va Inferno dagi wallbang nuqtalarini o'rganish uchun zo'r.",
    examples: [
      { value: 'sv_showimpacts_penetration 1', meaning: 'Zararni ko‘rsatish' },
      { value: 'sv_showimpacts_time 4', meaning: 'Izlar 4 soniya turadi' },
    ],
    tags: ['wallbang', 'devor', 'zarar', 'oq', 'mashq'],
  },
  {
    id: 'cs2-mp-teammates-enemies',
    game: 'cs2',
    command: 'mp_teammates_are_enemies 1',
    category: 'practice',
    shortUz: 'Hamma hammaga qarshi (FFA rejimi)',
    descriptionUz:
      "O'z jamoangizdagilar ham dushman hisoblanadi — do'stlar bilan erkin otishma uchun zo'r.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "mp_respawn_on_death_ct 1 va mp_respawn_on_death_t 1 bilan DM server qilsa bo'ladi.",
    examples: [
      { value: 'mp_teammates_are_enemies 1', meaning: 'Hamma raqib (FFA)' },
      { value: 'mp_teammates_are_enemies 0', meaning: 'Oddiy jamoaviy' },
    ],
    tags: ['ffa', 'dm', 'dostlar', 'jamoa'],
  },
  {
    id: 'cs2-mp-radar-showall',
    game: 'cs2',
    command: 'mp_radar_showall 1',
    category: 'practice',
    shortUz: 'Radarda hamma o‘yinchini ko‘rsatish',
    descriptionUz:
      "Mashq paytida raqib va botlarning joyini radarda doim ko'rib turish imkonini beradi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Do'stlar bilan hide-and-seek emas, granata sinashda qulay.",
    examples: [
      { value: 'mp_radar_showall 1', meaning: 'Hamma radarda ko‘rinadi' },
      { value: 'mp_radar_showall 0', meaning: 'Oddiy radar' },
    ],
    tags: ['radar', 'mashq', 'bot', 'korish'],
  },
  {
    id: 'cs2-mp-free-armor',
    game: 'cs2',
    command: 'mp_free_armor 2',
    category: 'practice',
    shortUz: 'Har raundda bepul bronjilet va kaska',
    descriptionUz:
      "Har bir raund boshida barcha o'yinchilarga avtomatik zirh beriladi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "0 — yo'q, 1 — faqat bronjilet, 2 — bronjilet + kaska.",
    examples: [
      { value: 'mp_free_armor 2', meaning: 'Bronjilet va kaska bepul' },
      { value: 'mp_free_armor 1', meaning: 'Faqat bronjilet' },
      { value: 'mp_free_armor 0', meaning: 'Bepul zirhsiz' },
    ],
    tags: ['bronjilet', 'kaska', 'armor', 'bepul'],
  },
  {
    id: 'cs2-mp-default-weapons',
    game: 'cs2',
    command: 'mp_t_default_primary weapon_ak47',
    category: 'practice',
    shortUz: 'Raund boshida avtomatik qurol berish (1v1)',
    descriptionUz:
      "O'yinchi har raundni doim AK-47 yoki M4 bilan boshlashini belgilaydi.",
    defaultValue: '""',
    access: 'admin',
    usageTipUz:
      "CT uchun mp_ct_default_primary weapon_m4a1_silencer ishlating.",
    examples: [
      { value: 'mp_t_default_primary weapon_ak47', meaning: 'T doim AK-47 bilan' },
      { value: 'mp_ct_default_primary weapon_m4a1_silencer', meaning: 'CT doim M4A1-S bilan' },
      { value: 'mp_ct_default_primary weapon_awp', meaning: 'CT doim AWP bilan' },
    ],
    tags: ['ak47', 'm4a1', 'awp', '1v1', 'avto'],
  },
  {
    id: 'cs2-cl-drawhud',
    game: 'cs2',
    command: 'cl_drawhud 0',
    category: 'practice',
    shortUz: 'Butun interfeysni yashirish (video / fragmovie)',
    descriptionUz:
      "Jon, o'q, radar va barcha yozuvlarni yashiradi. Faqat o'yin manzarasi qoladi.",
    defaultValue: '1',
    access: 'cheats',
    usageTipUz:
      "Agar faqat o'ldirishlar ro'yxati qolsin desangiz: cl_draw_only_deathnotices 1.",
    examples: [
      { value: 'cl_drawhud 0', meaning: 'Hamma HUD ni yashirish' },
      { value: 'cl_draw_only_deathnotices 1', meaning: 'Faqat kill-feed qoldirish' },
      { value: 'cl_drawhud 1', meaning: 'Qayta ko‘rsatish' },
    ],
    counterpart: 'hud_draw 0',
    tags: ['hud', 'video', 'fragmovie', 'yashirish'],
  },
  {
    id: 'cs2-mp-solid-teammates',
    game: 'cs2',
    command: 'mp_solid_teammates 2',
    category: 'practice',
    shortUz: 'Jamoadosh ichidan o‘tib, boshiga chiqish (Boost)',
    descriptionUz:
      "2 qo'ysangiz jamoadoshingizga tiqilib qolmaysiz, lekin ustiga sakrab boost qilsangiz bo'ladi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "0 — to'liq ichidan o'tish, 1 — qattiq to'siq, 2 — aralash.",
    examples: [
      { value: 'mp_solid_teammates 0', meaning: 'Ichidan o‘tish' },
      { value: 'mp_solid_teammates 2', meaning: 'O‘tish va boost qilish' },
    ],
    tags: ['boost', 'jamoadosh', 'fizika'],
  },
  {
    id: 'cs2-sv-airaccelerate',
    game: 'cs2',
    command: 'sv_airaccelerate 100',
    category: 'practice',
    shortUz: 'Havoda boshqaruv va Surf/Bhop tezligi',
    descriptionUz:
      "Sakrash paytida A va D bilan tezlik yig'ish darajasini oshiradi.",
    defaultValue: '12',
    access: 'admin',
    usageTipUz:
      "Surf va bhop xaritalari uchun 100–150 qo'yiladi.",
    examples: [
      { value: 'sv_airaccelerate 12', meaning: 'Standart CS2' },
      { value: 'sv_airaccelerate 100', meaning: 'Surf va Bhop rejimi' },
    ],
    counterpart: 'sv_airaccelerate 100',
    tags: ['bhop', 'surf', 'strafe', 'uchish'],
  },

  // Pul va raund (qo'shimcha)
  {
    id: 'cs2-mp-maxrounds',
    game: 'cs2',
    command: 'mp_maxrounds 24',
    category: 'economy',
    shortUz: 'Matchdagi jami raundlar soni (MR12)',
    descriptionUz:
      "CS2 rasmiy MR12 tizimida 24 raund o'ynaladi (13 g'alabagacha).",
    defaultValue: '24',
    access: 'admin',
    usageTipUz:
      "Eski CS:GO kabi 30 raund o'ynash uchun mp_maxrounds 30 yozing.",
    examples: [
      { value: 'mp_maxrounds 24', meaning: 'CS2 rasmiy MR12' },
      { value: 'mp_maxrounds 30', meaning: 'Klassik MR15 (30 raund)' },
    ],
    counterpart: 'mp_maxrounds 30',
    tags: ['raund', 'mr12', 'match'],
  },
  {
    id: 'cs2-mp-overtime',
    game: 'cs2',
    command: 'mp_overtime_enable 1',
    category: 'economy',
    shortUz: 'Durang bo‘lsa qo‘shimcha vaqt (Overtime)',
    descriptionUz:
      "Hisob 12–12 bo'lganda g'olibni aniqlash uchun qo'shimcha raundlar beradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "mp_overtime_startmoney 10000 bilan har overtime boshi $10,000 beriladi.",
    examples: [
      { value: 'mp_overtime_enable 1', meaning: 'Overtime yoqish' },
      { value: 'mp_overtime_maxrounds 6', meaning: '6 raundlik qo‘shimcha' },
    ],
    tags: ['overtime', 'durang', 'raund', 'match'],
  },
  {
    id: 'cs2-mp-ignore-win',
    game: 'cs2',
    command: 'mp_ignore_round_win_conditions 1',
    category: 'economy',
    shortUz: 'Raund hech qachon tugamasligi',
    descriptionUz:
      "Hamma o'lsa yoki vaqt tugasa ham raund yangidan boshlanmaydi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Yolg'iz uzoq mashq qilishda juda foydali.",
    examples: [
      { value: 'mp_ignore_round_win_conditions 1', meaning: 'Raund tugamaydi' },
      { value: 'mp_ignore_round_win_conditions 0', meaning: 'Oddiy tartib' },
    ],
    tags: ['raund', 'cheksiz', 'mashq'],
  },
  {
    id: 'cs2-mp-c4timer',
    game: 'cs2',
    command: 'mp_c4timer 40',
    category: 'economy',
    shortUz: 'C4 bomba portlash vaqti (soniya)',
    descriptionUz:
      "Bomba qo'yilgandan necha soniya o'tib portlashini belgilaydi.",
    defaultValue: '40',
    access: 'admin',
    usageTipUz:
      "Rasmiy CS2 turnir standarti — 40 soniya.",
    examples: [
      { value: 'mp_c4timer 35', meaning: 'Tez portlash' },
      { value: 'mp_c4timer 40', meaning: 'Standart 40 soniya' },
    ],
    counterpart: 'mp_c4timer 35',
    tags: ['bomba', 'c4', 'vaqt'],
  },
  {
    id: 'cs2-mp-scramble-swap',
    game: 'cs2',
    command: 'mp_swapteams',
    category: 'economy',
    shortUz: 'Jamoalar o‘rnini almashtirish',
    descriptionUz:
      "T va CT jamoalarini bir zumda almashtiradi. Aralashtirish uchun mp_scrambleteams.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Do'stlar bilan 2-bo'limni darhol boshlash uchun qulay.",
    examples: [
      { value: 'mp_swapteams', meaning: 'T va CT almashadi' },
      { value: 'mp_scrambleteams', meaning: 'O‘yinchilarni aralashtirish' },
    ],
    tags: ['jamoa', 'almashish', 'swap'],
  },
  {
    id: 'cs2-mp-afterroundmoney',
    game: 'cs2',
    command: 'mp_afterroundmoney 16000',
    category: 'economy',
    shortUz: 'Har raund tugagach beriladigan pul',
    descriptionUz:
      "Raund yutish yoki yutqazishdan qat'i nazar barchaga ko'rsatilgan pul qo'shiladi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Pul tugamasdan o'ynash uchun 16000 qo'ying.",
    examples: [
      { value: 'mp_afterroundmoney 16000', meaning: 'Har raund $16,000' },
      { value: 'mp_afterroundmoney 0', meaning: 'Oddiy iqtisodiyot' },
    ],
    tags: ['pul', 'money', 'raund'],
  },
  {
    id: 'cs2-mp-weapons-zeus',
    game: 'cs2',
    command: 'mp_weapons_allow_zeus 1',
    category: 'economy',
    shortUz: 'Zeus (elektroshoker) ga ruxsat berish',
    descriptionUz:
      "Xarid menyusida Zeus x27 qurolini sotib olish mumkin yoki yo'qligini belgilaydi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Cheksiz zeus uchun mp_weapons_allow_zeus 2.",
    examples: [
      { value: 'mp_weapons_allow_zeus 1', meaning: 'Ruxsat' },
      { value: 'mp_weapons_allow_zeus 0', meaning: 'Taqiqlash' },
    ],
    tags: ['zeus', 'qurol', 'shoker'],
  },

  // Botlar (qo'shimcha)
  {
    id: 'cs2-bot-kill',
    game: 'cs2',
    command: 'bot_kill',
    category: 'bots',
    shortUz: 'Hamma botni o‘ldirish',
    descriptionUz:
      "Xaritadagi tirik botlarning barchasini darhol yo'q qiladi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "Faqat bir jamoani o'ldirish uchun bot_kill t yoki bot_kill ct yozing.",
    examples: [
      { value: 'bot_kill', meaning: 'Barcha botlar' },
      { value: 'bot_kill ct', meaning: 'Faqat CT botlar' },
    ],
    counterpart: 'bot_kill',
    tags: ['bot', 'oldirish', 'kill'],
  },
  {
    id: 'cs2-bot-dont-shoot',
    game: 'cs2',
    command: 'bot_dont_shoot 1',
    category: 'bots',
    shortUz: 'Botlar yuradi, lekin sizga otmaydi',
    descriptionUz:
      "Harakatlanayotgan nishon (bot) ga qarata aim mashq qilish uchun juda qulay.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "bot_stop 1 dan farqi: botlar yugurib yuradi, ammo o'q uzmaydi.",
    examples: [
      { value: 'bot_dont_shoot 1', meaning: 'Botlar otmaydi' },
      { value: 'bot_dont_shoot 0', meaning: 'Botlar ota boshlaydi' },
    ],
    tags: ['bot', 'aim', 'mashq', 'otmaslik'],
  },
  {
    id: 'cs2-bot-zombie',
    game: 'cs2',
    command: 'bot_zombie 1',
    category: 'bots',
    shortUz: 'Botlarni butunlay qotirib qo‘yish',
    descriptionUz:
      "Botlar turgan joyida hech narsa qilmay qoladi.",
    defaultValue: '0',
    access: 'cheats',
    usageTipUz:
      "Nishon va sprey mashqi uchun yaxshi.",
    examples: [
      { value: 'bot_zombie 1', meaning: 'Qotirish' },
      { value: 'bot_zombie 0', meaning: 'Qayta tiriltirish' },
    ],
    counterpart: 'bot_zombie 1',
    tags: ['bot', 'zombi', 'qotirish'],
  },
  {
    id: 'cs2-bot-walk',
    game: 'cs2',
    command: 'bot_walk 1',
    category: 'bots',
    shortUz: 'Botlar sekin yurishi',
    descriptionUz:
      "Botlar yugurmasdan Shift bosgandek sekin yuradi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Yugurishga qaytarish uchun bot_walk 0.",
    examples: [
      { value: 'bot_walk 1', meaning: 'Sekin yurish' },
      { value: 'bot_walk 0', meaning: 'Yugurish' },
    ],
    counterpart: 'bot_walk 1',
    tags: ['bot', 'sekin', 'yurish'],
  },
  {
    id: 'cs2-bot-all-weapons',
    game: 'cs2',
    command: 'bot_all_weapons',
    category: 'bots',
    shortUz: 'Botlarga barcha qurolni qaytarish',
    descriptionUz:
      "Pichoq yoki pistolet cheklovini bekor qilib, botlarga barcha quroldan foydalanishga ruxsat beradi.",
    defaultValue: '—',
    access: 'admin',
    usageTipUz:
      "CS2 da bot_knives_only 0 yozsangiz ham bo'ladi.",
    examples: [
      { value: 'bot_all_weapons', meaning: 'Hamma qurolga ruxsat' },
    ],
    counterpart: 'bot_all_weapons',
    tags: ['bot', 'qurol', 'qaytarish'],
  },
  {
    id: 'cs2-bot-join-team',
    game: 'cs2',
    command: 'bot_join_team ct',
    category: 'bots',
    shortUz: 'Botlar kiradigan jamoani tanlash',
    descriptionUz:
      "Yangi botlar faqat CT, T yoki istalgan jamoaga tushishini belgilaydi.",
    defaultValue: 'any',
    access: 'admin',
    usageTipUz:
      "1v5 uchun mp_autoteambalance 0 bilan birga yozing.",
    examples: [
      { value: 'bot_join_team t', meaning: 'Faqat T' },
      { value: 'bot_join_team ct', meaning: 'Faqat CT' },
      { value: 'bot_join_team any', meaning: 'Istalgan' },
    ],
    counterpart: 'bot_join_team t',
    tags: ['bot', 'jamoa', '1v5'],
  },
  {
    id: 'cs2-bot-allow-grenades',
    game: 'cs2',
    command: 'bot_allow_grenades 0',
    category: 'bots',
    shortUz: 'Botlarga granata ishlatishni taqiqlash',
    descriptionUz:
      "Botlar sizga flash yoki molotov otib xalaqit bermaydi.",
    defaultValue: '1',
    access: 'admin',
    usageTipUz:
      "Mashq serverlarida 0 qo'yish qulay.",
    examples: [
      { value: 'bot_allow_grenades 0', meaning: 'Granatasiz botlar' },
      { value: 'bot_allow_grenades 1', meaning: 'Granata mumkin' },
    ],
    counterpart: 'bot_allow_grenades 0',
    tags: ['bot', 'granata', 'flash'],
  },

  // Nishon (qo'shimcha)
  {
    id: 'cs2-crosshair-alpha',
    game: 'cs2',
    command: 'cl_crosshairalpha 255',
    category: 'crosshair',
    shortUz: 'Nishon shaffofligi (0–255)',
    descriptionUz:
      "255 — to'liq yorqin va tiniq, pastroq sonlar yarim shaffof qiladi.",
    defaultValue: '200',
    access: 'normal',
    usageTipUz:
      "cl_crosshairusealpha 1 bo'lsa ishlaydi.",
    examples: [
      { value: 'cl_crosshairalpha 255', meaning: 'To‘liq yorqin' },
      { value: 'cl_crosshairalpha 180', meaning: 'Biroz shaffof' },
    ],
    counterpart: 'cl_crosshair_translucent 0',
    tags: ['nishon', 'shaffof', 'yorqin'],
  },
  {
    id: 'cs2-crosshair-rgb',
    game: 'cs2',
    command: 'cl_crosshaircolor_r 255',
    category: 'crosshair',
    shortUz: 'Nishon uchun maxsus RGB rang',
    descriptionUz:
      "cl_crosshaircolor 5 tanlanganda qizil (r), yashil (g) va ko'k (b) qiymatlari bilan istagan rang yasash.",
    defaultValue: '50',
    access: 'normal',
    usageTipUz:
      "Oq nishon uchun: color 5, r 255, g 255, b 255.",
    examples: [
      { value: 'cl_crosshaircolor_r 255', meaning: 'Qizil darajasi (0–255)' },
      { value: 'cl_crosshaircolor_g 255', meaning: 'Yashil darajasi (0–255)' },
      { value: 'cl_crosshaircolor_b 255', meaning: 'Ko‘k darajasi (0–255)' },
    ],
    tags: ['nishon', 'rang', 'rgb', 'oq'],
  },
  {
    id: 'cs2-crosshair-t',
    game: 'cs2',
    command: 'cl_crosshair_t 1',
    category: 'crosshair',
    shortUz: 'T-shakl (tepa chizig‘isiz) nishon',
    descriptionUz:
      "Nishonning yuqori chizig'ini olib tashlab, T harfi ko'rinishiga keltiradi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Uzoq masofada dushman boshini to'sib qo'ymasligi uchun ba'zi o'yinchilar yoqtiradi.",
    examples: [
      { value: 'cl_crosshair_t 1', meaning: 'T-shakl nishon' },
      { value: 'cl_crosshair_t 0', meaning: 'Standart 4 chiziqli' },
    ],
    tags: ['nishon', 't', 'shakl', 'headshot'],
  },
  {
    id: 'cs2-crosshair-sniper-width',
    game: 'cs2',
    command: 'cl_crosshair_sniper_width 2',
    category: 'crosshair',
    shortUz: 'AWP / Scout durbin chizig‘i qalinligi',
    descriptionUz:
      "Snayper zumi ichidagi qora chiziqni qalinroq qilib, ko'rinishni yaxshilaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "2 qo'yish tezkor aim (flik) paytida chiziqni aniq ko'rsatadi.",
    examples: [
      { value: 'cl_crosshair_sniper_width 1', meaning: 'Ingichka standart' },
      { value: 'cl_crosshair_sniper_width 2', meaning: 'Qalinroq va aniq' },
    ],
    tags: ['awp', 'snayper', 'durbin', 'nishon'],
  },
  {
    id: 'cs2-apply-crosshair-code',
    game: 'cs2',
    command: 'apply_crosshair_code CSGO-...',
    category: 'crosshair',
    shortUz: 'Tayyor nishon kodini qo‘llash',
    descriptionUz:
      "Pro-o'yinchilarning tayyor CSGO-... ko'rinishidagi nishon kodini to'g'ridan-to'g'ri qo'yadi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Sozlamalar oynasiga kirmasdan turib bir zumda nishonni almashtirish mumkin.",
    examples: [
      { value: 'apply_crosshair_code CSGO-xxxxx-xxxxx', meaning: 'Kodni qo‘llash' },
    ],
    tags: ['nishon', 'kod', 'pro', 'crosshair'],
  },
  {
    id: 'cs2-crosshair-gap-weapon',
    game: 'cs2',
    command: 'cl_crosshairgap_useweaponvalue 0',
    category: 'crosshair',
    shortUz: 'Hamma qurolda bir xil nishon o‘lchami',
    descriptionUz:
      "Pistolet yoki pichoqqa o'tganda nishon o'zgarib ketishining oldini oladi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "0 — barcha qurolda bir xil aniq nishon.",
    examples: [
      { value: 'cl_crosshairgap_useweaponvalue 0', meaning: 'Bir xil o‘lcham' },
      { value: 'cl_crosshairgap_useweaponvalue 1', meaning: 'Qurolga qarab o‘zgaradi' },
    ],
    tags: ['nishon', 'qurol', 'gap'],
  },

  // Viewmodel, Radar va HUD (qo'shimcha)
  {
    id: 'cs2-viewmodel-presetpos',
    game: 'cs2',
    command: 'viewmodel_presetpos 3',
    category: 'viewmodel',
    shortUz: 'Tayyor qurol joylashuv uslubi',
    descriptionUz:
      "1 — Desktop, 2 — Couch, 3 — Classic (eng mashhur ixcham joylashuv).",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Classic (3) ko'pchilik CS 1.6 dan kelgan o'yinchilarga tanish va qulay.",
    examples: [
      { value: 'viewmodel_presetpos 1', meaning: 'Desktop' },
      { value: 'viewmodel_presetpos 3', meaning: 'Classic (tavsiya etiladi)' },
    ],
    tags: ['qol', 'viewmodel', 'classic'],
  },
  {
    id: 'cs2-cl-radar-rotate',
    game: 'cs2',
    command: 'cl_radar_rotate 1',
    category: 'viewmodel',
    shortUz: 'Radarning siz bilan birga aylanishi',
    descriptionUz:
      "Sichqonchani burganda radar ham burilishi yoki qotib turishini belgilaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "1 — aylanadi (ko'pchilik uchun qulay), 0 — shimol doim tepada.",
    examples: [
      { value: 'cl_radar_rotate 1', meaning: 'Aylanadigan radar' },
      { value: 'cl_radar_rotate 0', meaning: 'Qotib turadigan radar' },
    ],
    tags: ['radar', 'aylanish', 'xarita'],
  },
  {
    id: 'cs2-cl-radar-square',
    game: 'cs2',
    command: 'cl_radar_square_with_scoreboard 1',
    category: 'viewmodel',
    shortUz: 'Tab bosganda radar kvadrat bo‘lishi',
    descriptionUz:
      "Hisob jadvalini (Tab) ochganda radar kattalashib to'liq xaritani ko'rsatadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Raund boshida jamoadoshlar qayerga borayotganini bir qarashda ko'rasiz.",
    examples: [
      { value: 'cl_radar_square_with_scoreboard 1', meaning: 'Tab da kvadrat xarita' },
      { value: 'cl_radar_square_with_scoreboard 0', meaning: 'Doim aylana' },
    ],
    tags: ['radar', 'tab', 'xarita'],
  },
  {
    id: 'cs2-cl-teamid-overhead',
    game: 'cs2',
    command: 'cl_teamid_overhead_mode 2',
    category: 'viewmodel',
    shortUz: 'Jamoadosh quroli va granatasini devor ortidan ko‘rish',
    descriptionUz:
      "Jamoadoshlaringiz boshi ustida qaysi qurol va granatasi borligi doim ko'rinadi.",
    defaultValue: '2',
    access: 'normal',
    usageTipUz:
      "2 — eng foydali rejim: kimda smoke yoki flash borligini darhol bilasiz.",
    examples: [
      { value: 'cl_teamid_overhead_mode 2', meaning: 'Qurol va belgi ko‘rinadi' },
      { value: 'cl_teamid_overhead_mode 1', meaning: 'Faqat uchburchak belgi' },
    ],
    tags: ['jamoadosh', 'qurol', 'granata', 'hud'],
  },
  {
    id: 'cs2-cl-use-buy',
    game: 'cs2',
    command: 'cl_use_opens_buy_menu 0',
    category: 'viewmodel',
    shortUz: 'E tugmasi do‘konni ochib yubormasligi',
    descriptionUz:
      "Bazadagi qurolni E tugmasi bilan olmoqchi bo'lganda tasodifan xarid oynasi ochilishining oldini oladi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Do'konni faqat B tugmasi bilan ochish uchun 0 qo'ying.",
    examples: [
      { value: 'cl_use_opens_buy_menu 0', meaning: 'Faqat B tugmasi ochadi' },
      { value: 'cl_use_opens_buy_menu 1', meaning: 'E va B ochadi' },
    ],
    tags: ['buy', 'dokon', 'tugma', 'qulaylik'],
  },
  {
    id: 'cs2-cl-showloadout',
    game: 'cs2',
    command: 'cl_showloadout 1',
    category: 'viewmodel',
    shortUz: 'Qurol va granatalar ro‘yxatini doim ko‘rsatish',
    descriptionUz:
      "O'ng pastki burchakdagi inventar yo'qolib ketmasdan doim ko'rinib turadi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "Qancha granatangiz qolganini tez tekshirish uchun juda qulay.",
    examples: [
      { value: 'cl_showloadout 1', meaning: 'Doim ko‘rsatish' },
      { value: 'cl_showloadout 0', meaning: 'Tez yo‘qoladi' },
    ],
    tags: ['hud', 'inventar', 'granata', 'qurol'],
  },
  {
    id: 'cs2-r-fullscreen-gamma',
    game: 'cs2',
    command: 'r_fullscreen_gamma 2.2',
    category: 'viewmodel',
    shortUz: 'CS2 ekran yorug‘ligi (Gamma)',
    descriptionUz:
      "To'liq ekran rejimida yorqinlikni sozlaydi. Kichik raqam — yorug'roq ekran.",
    defaultValue: '2.2',
    access: 'normal',
    usageTipUz:
      "Qorong'u burchaklarni yaxshi ko'rish uchun 1.8–2.0 oralig'ini sinab ko'ring.",
    examples: [
      { value: 'r_fullscreen_gamma 1.8', meaning: 'Yorug‘roq' },
      { value: 'r_fullscreen_gamma 2.2', meaning: 'Standart' },
      { value: 'r_fullscreen_gamma 2.6', meaning: 'To‘qroq' },
    ],
    counterpart: 'gamma 3',
    tags: ['yoruglik', 'gamma', 'ekran', 'qorongu'],
  },
  {
    id: 'cs2-cl-hide-avatars',
    game: 'cs2',
    command: 'cl_hide_avatar_images 2',
    category: 'viewmodel',
    shortUz: 'O‘yinchi avatari va noo‘rin nomlarni yashirish',
    descriptionUz:
      "Rasmlar o'rniga oddiy son/rang ko'rsatadi — diqqat chalg'imaydi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "cl_sanitize_player_names true bilan nomlarni ham xavfsiz qiladi.",
    examples: [
      { value: 'cl_hide_avatar_images 2', meaning: 'Begona avatarni yashirish' },
      { value: 'cl_allow_animated_avatars false', meaning: 'GIF avatarni o‘chirish (FPS)' },
    ],
    tags: ['avatar', 'fps', 'ekran', 'chalgish'],
  },
  {
    id: 'cs2-fps-max-ui',
    game: 'cs2',
    command: 'fps_max_ui 144',
    category: 'viewmodel',
    shortUz: 'Asosiy menyudagi FPS chegarasi',
    descriptionUz:
      "Menyuda turganda videokarta qizib ketmasligi uchun FPS ni cheklaydi.",
    defaultValue: '200',
    access: 'normal',
    usageTipUz:
      "60 yoki 120 qo'yish noutbuk fanini jimroq qiladi.",
    examples: [
      { value: 'fps_max_ui 60', meaning: 'Jim va salqin menyu' },
      { value: 'fps_max_ui 144', meaning: '144Hz monitor uchun' },
    ],
    tags: ['fps', 'menu', 'qizish', 'noutbuk'],
  },

  // Ovoz, Tarmoq, Server va Demo (qo'shimcha)
  {
    id: 'cs2-snd-music',
    game: 'cs2',
    command: 'snd_menumusic_volume 0',
    category: 'server',
    shortUz: 'Barcha ortiqcha musiqalarni o‘chirish',
    descriptionUz:
      "Menyu, raund boshi va MVP musiqalarini pasaytirib, faqat 10 soniyalik bomba ogohlantirishini qoldiradi.",
    defaultValue: '0.1',
    access: 'normal',
    usageTipUz:
      "snd_tensecondwarning_volume 0.15 bomba ochishga ulgurish-ulgurmaslikni bildiradi.",
    examples: [
      { value: 'snd_menumusic_volume 0', meaning: 'Menyu musiqasini o‘chirish' },
      { value: 'snd_roundstart_volume 0', meaning: 'Raund boshi musiqasisiz' },
      { value: 'snd_tensecondwarning_volume 0.15', meaning: '10 soniya bomba signali' },
      { value: 'snd_mvp_volume 0.1', meaning: 'MVP musiqasini pasaytirish' },
    ],
    counterpart: 'MP3Volume 0.2',
    tags: ['musiqa', 'ovoz', 'bomba', '10 soniya'],
  },
  {
    id: 'cs2-snd-headphone-eq',
    game: 'cs2',
    command: 'snd_headphone_eq 1',
    category: 'server',
    shortUz: 'Quloqchin ekvalayzeri (qadam ovozi tiniqligi)',
    descriptionUz:
      "0 — Natural, 1 — Crisp (qadam tovushi aniqroq), 2 — Smooth.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Crisp (1) rejimida dushman qadamlari ko'proq ajralib turadi.",
    examples: [
      { value: 'snd_headphone_eq 1', meaning: 'Crisp — tiniq qadam ovozi' },
      { value: 'snd_headphone_eq 0', meaning: 'Tabiiy ovoz' },
    ],
    tags: ['ovoz', 'quloqchin', 'qadam', 'naushnik'],
  },
  {
    id: 'cs2-cl-mute-enemy',
    game: 'cs2',
    command: 'cl_mute_enemy_team 1',
    category: 'server',
    shortUz: 'Raqib jamoa chatini o‘chirish',
    descriptionUz:
      "Dushman jamoaning chat yozuvlarini yashiradi va diqqatni saqlaydi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Istasangiz istalgan payt 0 ga qaytarasiz.",
    examples: [
      { value: 'cl_mute_enemy_team 1', meaning: 'Raqib chatini yopish' },
      { value: 'cl_mute_enemy_team 0', meaning: 'Ochish' },
    ],
    tags: ['chat', 'mute', 'raqib', 'tinch'],
  },
  {
    id: 'cs2-zoom-sens',
    game: 'cs2',
    command: 'zoom_sensitivity_ratio 0.8189',
    category: 'server',
    shortUz: 'AWP / SSG 08 durbin sezgirligi',
    descriptionUz:
      "Snayper optikasida sichqoncha harakatini oddiy nishon bilan bir xil his qilish uchun sozlaydi.",
    defaultValue: '1',
    access: 'normal',
    usageTipUz:
      "0.8189 — ko'plab pro-snayperlar ishlatadigan matematik muvozanat.",
    examples: [
      { value: 'zoom_sensitivity_ratio 0.8189', meaning: 'Pro muvozanat' },
      { value: 'zoom_sensitivity_ratio 1', meaning: 'Standart' },
    ],
    counterpart: 'zoom_sensitivity_ratio 1.2',
    tags: ['awp', 'snayper', 'zum', 'sens'],
  },
  {
    id: 'cs2-maxping',
    game: 'cs2',
    command: 'mm_dedicated_search_maxping 70',
    category: 'server',
    shortUz: 'Matchmaking da maksimal ping chegarasi',
    descriptionUz:
      "Premier yoki Competitive o'yin qidirganda pingi yuqori uzoq serverlarga tushib qolmaslikni ta'minlaydi.",
    defaultValue: '150',
    access: 'normal',
    usageTipUz:
      "O'zbekistondan Yevropa/Markaziy Osiyo serverlari uchun 70–90 qo'yish yaxshi natija beradi.",
    examples: [
      { value: 'mm_dedicated_search_maxping 65', meaning: 'Faqat yaqin serverlar' },
      { value: 'mm_dedicated_search_maxping 90', meaning: 'O‘rtacha tanlov' },
    ],
    tags: ['ping', 'server', 'premier', 'lag'],
  },
  {
    id: 'cs2-cq-netgraph',
    game: 'cs2',
    command: 'cq_netgraph 1',
    category: 'fps',
    shortUz: 'Tarmoq kechikish grafigini ko‘rsatish',
    descriptionUz:
      "Ekranda server va internetdan kelayotgan paketlar barqarorligini nuqtalar bilan ko'rsatadi.",
    defaultValue: '0',
    access: 'normal',
    usageTipUz:
      "Qizil nuqtalar chiqsa internetda yo'qotish (packet loss) borligini bildiradi.",
    examples: [
      { value: 'cq_netgraph 1', meaning: 'Grafikni yoqish' },
      { value: 'cq_netgraph 0', meaning: 'O‘chirish' },
    ],
    tags: ['net_graph', 'lag', 'internet', 'ping', 'loss'],
  },
  {
    id: 'cs2-exec-clear',
    game: 'cs2',
    command: 'exec autoexec',
    category: 'server',
    shortUz: 'autoexec.cfg faylini yuklash va saqlash',
    descriptionUz:
      "cfg/ papkasidagi barcha shaxsiy kodlaringizni bir buyruq bilan ishga tushiradi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "O'zgarishlarni doimiy saqlash uchun host_writeconfig yozing.",
    examples: [
      { value: 'exec autoexec', meaning: 'Faylni ishga tushirish' },
      { value: 'host_writeconfig', meaning: 'Sozlamalarni saqlash' },
      { value: 'clear', meaning: 'Konsolni tozalash' },
    ],
    counterpart: 'exec userconfig.cfg',
    tags: ['cfg', 'autoexec', 'saqlash', 'clear'],
  },
  {
    id: 'cs2-sv-lan',
    game: 'cs2',
    command: 'sv_lan 1',
    category: 'server',
    shortUz: 'Lokal tarmoq (LAN) serveri',
    descriptionUz:
      "Bir tarmoqdagi do'stlar bilan o'ynash uchun lokal rejimni yoqadi.",
    defaultValue: '0',
    access: 'admin',
    usageTipUz:
      "Do'stingiz connect IP:PORT orqali ulanishi mumkin.",
    examples: [
      { value: 'sv_lan 1', meaning: 'LAN rejimi' },
      { value: 'sv_lan 0', meaning: 'Internet rejimi' },
    ],
    counterpart: 'sv_lan 1',
    tags: ['lan', 'wifi', 'server', 'dostlar'],
  },
  {
    id: 'cs2-demo-controls',
    game: 'cs2',
    command: 'demo_pause',
    category: 'server',
    shortUz: 'Demo ko‘rishni pauza / davom ettirish',
    descriptionUz:
      "Takror tomosha qilayotganda videoni to'xtatib turadi.",
    defaultValue: '—',
    access: 'normal',
    usageTipUz:
      "Davom ettirish uchun demo_resume, kerakli joyga sakrash uchun demo_gototick.",
    examples: [
      { value: 'demo_pause', meaning: 'Pauza qilish' },
      { value: 'demo_resume', meaning: 'Davom ettirish' },
      { value: 'record mening_demo', meaning: 'Yangi demo yozish' },
      { value: 'stop', meaning: 'Yozishni to‘xtatish' },
    ],
    counterpart: 'record mening_oyinim',
    tags: ['demo', 'pauza', 'video', 'takror'],
  },

  // Barcha CS2 qurollari va pichoqlari (qo'shimcha)
  {
    id: 'cs2-give-rifles-extra',
    game: 'cs2',
    command: 'give weapon_famas',
    category: 'weapons',
    shortUz: 'Boshqa avtomatlar (FAMAS, Galil, AUG, SG553)',
    descriptionUz:
      "sv_cheats 1 yoqilgan mashq serverida barcha qo'shimcha avtomatlarni olish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "SG 553 kodi CS2 da weapon_sg556 deb yoziladi.",
    examples: [
      { value: 'give weapon_famas', meaning: 'FAMAS' },
      { value: 'give weapon_galilar', meaning: 'Galil AR' },
      { value: 'give weapon_aug', meaning: 'AUG' },
      { value: 'give weapon_sg556', meaning: 'SG 553' },
    ],
    tags: ['famas', 'galil', 'aug', 'sg553', 'avtomat', 'give'],
  },
  {
    id: 'cs2-give-snipers',
    game: 'cs2',
    command: 'give weapon_ssg08',
    category: 'weapons',
    shortUz: 'Snayper miltiqlar (SSG 08, SCAR-20, G3SG1)',
    descriptionUz:
      "Yengil va avtomatik snayperlarni olish buyruqlari.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 bilan ishlaydi.",
    examples: [
      { value: 'give weapon_ssg08', meaning: 'SSG 08 (Scout)' },
      { value: 'give weapon_scar20', meaning: 'SCAR-20 (CT)' },
      { value: 'give weapon_g3sg1', meaning: 'G3SG1 (T)' },
    ],
    tags: ['snayper', 'scout', 'ssg08', 'scar', 'give'],
  },
  {
    id: 'cs2-give-smg-all',
    game: 'cs2',
    command: 'give weapon_mp9',
    category: 'weapons',
    shortUz: 'Barcha PP (MP9, MAC-10, MP7, P90, UMP, Bizon)',
    descriptionUz:
      "Tez otar kichik avtomatlarni bepul olish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 talab qilinadi.",
    examples: [
      { value: 'give weapon_mp9', meaning: 'MP9' },
      { value: 'give weapon_mac10', meaning: 'MAC-10' },
      { value: 'give weapon_mp7', meaning: 'MP7' },
      { value: 'give weapon_mp5sd', meaning: 'MP5-SD (ovozsiz)' },
      { value: 'give weapon_p90', meaning: 'P90' },
      { value: 'give weapon_ump45', meaning: 'UMP-45' },
      { value: 'give weapon_bizon', meaning: 'PP-Bizon' },
    ],
    tags: ['mp9', 'mac10', 'p90', 'mp5', 'pp', 'give'],
  },
  {
    id: 'cs2-give-heavy-pistols',
    game: 'cs2',
    command: 'give weapon_xm1014',
    category: 'weapons',
    shortUz: 'Drobovik, pulemyot, Zeus va R8 Revolver',
    descriptionUz:
      "Og'ir qurollar, droboviklar va boshqa maxsus qurollar ro'yxati.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Zeus elektroshoker kodi — weapon_taser.",
    examples: [
      { value: 'give weapon_nova', meaning: 'Nova drobovik' },
      { value: 'give weapon_xm1014', meaning: 'XM1014 avto drobovik' },
      { value: 'give weapon_mag7', meaning: 'MAG-7' },
      { value: 'give weapon_sawedoff', meaning: 'Sawed-Off' },
      { value: 'give weapon_negev', meaning: 'Negev pulemyot' },
      { value: 'give weapon_m249', meaning: 'M249 pulemyot' },
      { value: 'give weapon_revolver', meaning: 'R8 Revolver' },
      { value: 'give weapon_taser', meaning: 'Zeus x27' },
    ],
    tags: ['drobovik', 'negev', 'pulemyot', 'zeus', 'revolver', 'give'],
  },
  {
    id: 'cs2-give-pistols-extra',
    game: 'cs2',
    command: 'give weapon_tec9',
    category: 'weapons',
    shortUz: 'Qo‘shimcha pistoletlar (Tec-9, Five-SeveN, CZ75, Dual)',
    descriptionUz:
      "Pistolet raund va eko uchun barcha pistoletlarni olish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "sv_cheats 1 kerak.",
    examples: [
      { value: 'give weapon_tec9', meaning: 'Tec-9' },
      { value: 'give weapon_fiveseven', meaning: 'Five-SeveN' },
      { value: 'give weapon_cz75a', meaning: 'CZ75-Auto' },
      { value: 'give weapon_elite', meaning: 'Dual Berettas' },
    ],
    tags: ['tec9', 'cz75', 'fiveseven', 'dual', 'pistolet', 'give'],
  },
  {
    id: 'cs2-more-knives',
    game: 'cs2',
    command: 'subclass_create 523',
    category: 'weapons',
    shortUz: 'Qo‘shimcha pichoqlar (Talon, Skeleton, Stiletto, Falchion)',
    descriptionUz:
      "Lokal mashq serverida CS2 ning barcha mashhur pichoqlarini yaratib sinab ko'rish.",
    defaultValue: '—',
    access: 'cheats',
    usageTipUz:
      "Avval sv_cheats 1 va mp_drop_knife_enable 1 yozib, qo'ldagi pichoqni G bilan tashlang va yerga qarab yozing.",
    examples: [
      { value: 'subclass_create 523', meaning: 'Talon Knife' },
      { value: 'subclass_create 525', meaning: 'Skeleton Knife' },
      { value: 'subclass_create 522', meaning: 'Stiletto Knife' },
      { value: 'subclass_create 512', meaning: 'Falchion Knife' },
      { value: 'subclass_create 509', meaning: 'Huntsman Knife' },
      { value: 'subclass_create 520', meaning: 'Navaja Knife' },
      { value: 'subclass_create 505', meaning: 'Flip Knife' },
      { value: 'subclass_create 506', meaning: 'Gut Knife' },
    ],
    tags: ['pichoq', 'talon', 'skeleton', 'stiletto', 'flip', 'knife', 'skin'],
  },
];
