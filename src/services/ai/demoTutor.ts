/**
 * Demo tutor: conversations written in advance, with no AI behind them.
 * The page labels them as prepared. Real AI arrives in Phase 5 as a separate service.
 */
export type TalkOption = { text: string; right?: boolean; reply: string };
export type TalkStep = { ask: string; hint: string; options: TalkOption[] };
export type Talk = { id: string; title: string; lesson: string; intro: string; steps: TalkStep[]; end: string };

export const TALKS: Talk[] = [
  {
    id: "vurma", title: "6 × 7 misalını necə tapım?", lesson: "riy-3-cedvel",
    intro: "Gəl cavabı əzbərləməyək, birlikdə tapaq. 7-ni 5 və 2 kimi iki hissəyə ayıraq.",
    steps: [
      { ask: "Əvvəlcə asan hissə: 6 × 5 neçə edir?", hint: "Beş-beş say: 5, 10, 15, 20, 25 və daha bir addım.", options: [
        { text: "30", right: true, reply: "Bəli! Altı dənə 5 otuz edir." },
        { text: "11", reply: "Sən 6 ilə 5-i toplamısan. Vurma isə 5-i altı dəfə götürməkdir." },
        { text: "25", reply: "Çox yaxındır! Bu, beş dənə 5-dir. Bizə altı dənə lazımdır." } ] },
      { ask: "İndi qalan hissə: 6 × 2 = 12. Bəs indi nə etməliyik?", hint: "7-ni iki hissəyə ayırmışdıq. Hissələrdən bütövü necə düzəldirik?", options: [
        { text: "30 ilə 12-ni toplayaq", right: true, reply: "Əla fikir! 30 + 12 = 42." },
        { text: "30-dan 12-ni çıxaq", reply: "Çıxsaq, ədəd kiçilər. Biz isə hissələri birləşdiririk. Yenidən düşün." } ] },
      { ask: "Bu üsulla özün yoxla: 6 × 8 neçədir?", hint: "8 = 5 + 3. Deməli, 6 × 5 və 6 × 3.", options: [
        { text: "48", right: true, reply: "Afərin! 30 + 18 = 48." },
        { text: "42", reply: "42 cavabı 6 × 7 üçün idi. Bir dənə də 6 əlavə et." },
        { text: "46", reply: "Az qalıb! 6 × 3 neçə edir? Onu 30-a yenidən əlavə et." } ] },
    ],
    end: "Çətin misalı asan hissələrə ayırmağı öyrəndin. Bu fənd bütün vurma cədvəlində işləyir!",
  },
  {
    id: "isim", title: "İsmi necə tanıyım?", lesson: "az-3-isim",
    intro: "İsimlər ad bildirir. Onları tapmağın sirri düzgün sual verməkdir.",
    steps: [
      { ask: "\"Quş budağa qondu.\" cümləsində \"quş\" sözünə hansı sualı verərik?", hint: "Quş canlıdır, amma insan deyil.", options: [
        { text: "Nə?", right: true, reply: "Düzdür! Nə qondu? Quş. Deməli, bu isimdir." },
        { text: "Necə?", reply: "Necə? sualı əlaməti soruşur, məsələn: balaca. Quş isə canlının adıdır." },
        { text: "Nə etdi?", reply: "Bu sual hərəkəti soruşur: qondu. Biz isə qonanın adını axtarırıq." } ] },
      { ask: "Hansı söz isimdir?", hint: "Hər sözə \"bu nədir?\" sualını verib yoxla.", options: [
        { text: "dəniz", right: true, reply: "Bəli, dəniz bir yerin adıdır." },
        { text: "mavi", reply: "Mavi rəngi bildirir və necə? sualına cavab verir. O, sifətdir." },
        { text: "üzür", reply: "Üzür hərəkətdir və nə edir? sualına cavab verir. O, feildir." } ] },
      { ask: "\"Gül\" sözünün cəmi necə yazılır?", hint: "Ü incə saitdir. İncə saitdən sonra hansı şəkilçi gəlir?", options: [
        { text: "güllər", right: true, reply: "Əla! Ü incə saitdir, ona görə -lər yazılır." },
        { text: "güllar", reply: "-lar qalın saitlərdən sonra gəlir: quşlar. Ü isə incə saitdir." } ] },
    ],
    end: "İndi isimləri sualla tapa bilirsən: kim?, nə?, hara? Evdə gördüyün beş əşyanın adını de, hamısı isim olacaq!",
  },
  {
    id: "yagis", title: "Yağış haradan gəlir?", lesson: "teb-3-dovran",
    intro: "Bu, bir damlanın uzun səyahətidir. Gəl onu izləyək!",
    steps: [
      { ask: "Günəş gölməçəni qızdıranda su hara gedir?", hint: "Çaydan qaynayanda üstündə nə görürsən?", options: [
        { text: "Buxar olub havaya qalxır", right: true, reply: "Bəli! Buna buxarlanma deyilir." },
        { text: "Yox olur", reply: "Belə görünür, amma su itmir. O, gözəgörünməz hala keçir." } ] },
      { ask: "Yuxarıda hava soyuqdur. Buxar orada nəyə çevrilir?", hint: "Soyuq pəncərəyə nəfəs versən, üstündə nə yaranır?", options: [
        { text: "Kiçik damlalara, yəni buluda", right: true, reply: "Düzdür! Bulud çoxlu kiçik damlalardan ibarətdir." },
        { text: "Pambığa", reply: "Bulud pambığa oxşayır, amma sudan yaranıb. Buxar soyuyanda nə olur?" } ] },
      { ask: "Damlalar birləşib ağırlaşanda nə baş verir?", hint: "Ağır şey havada qala bilərmi?", options: [
        { text: "Yağış yağır", right: true, reply: "Afərin! Su yerə qayıdır və səyahət yenidən başlayır." },
        { text: "Bulud Günəşə uçur", reply: "Günəş çox uzaqdır. Ağır damlalar isə aşağı düşür." } ] },
    ],
    end: "Buxarlanma, bulud, yağış, çay, dəniz və yenidən əvvəldən. Buna suyun dövranı deyilir.",
  },
  {
    id: "yer", title: "in, on, under: fərqi nədir?", lesson: "ing-3-yer",
    intro: "Bu üç balaca söz əşyanın harada olduğunu deyir. In: içində, on: üstündə, under: altında.",
    steps: [
      { ask: "Kitab stolun üstündədir. The book is ... the table.", hint: "Üstündə sözünün ingiliscəsini yuxarıda yazmışam.", options: [
        { text: "on", right: true, reply: "Yes! The book is on the table." },
        { text: "in", reply: "In içində deməkdir. Kitab stolun içində deyil, üstündədir." },
        { text: "under", reply: "Under altında deməkdir. Kitab isə yuxarıdadır." } ] },
      { ask: "\"The ball is under the chair.\" Top haradadır?", hint: "Chair stul deməkdir. Under isə...", options: [
        { text: "Stulun altında", right: true, reply: "Very good! Under: altında." },
        { text: "Stulun üstündə", reply: "Üstündə \"on\" olardı. Burada isə \"under\" yazılıb." } ] },
    ],
    end: "Otağına bax və üç cümlə qur: nə nəyin içində, üstündə, altındadır? İngiliscə deməyə çalış!",
  },
];
