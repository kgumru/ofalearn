import type { Builders, Rng } from "../../utils/questions.ts";
import { FORMS, TUNES } from "./musiqi.ts";
import type { Set2 } from "./questions.ts";

// Listening exercises. They are used only in practice: a test must also work without sound.
const pick = <T,>(r: Rng, list: readonly T[]) => list[r.int(0, list.length - 1)];

const claps = ({ c }: Builders, r: Rng) => {
  const k = r.int(3, 6);
  return c("Dinlə və say: neçə zərb səsləndi?", k, [k - 1, k + 1, k + 2], `${k} zərb səsləndi. Bir də dinləyib barmaqla saya bilərsən.`, { v: "👂 🥁", tune: `90: ${Array(k).fill("k").join(" ")}` });
};
const way = ({ c }: Builders, r: Rng) => {
  const up = pick(r, [true, false]);
  return c("Dinlə: melodiya hansı tərəfə gedir?", up ? "Yuxarı qalxır" : "Aşağı enir", [up ? "Aşağı enir" : "Yuxarı qalxır", "Yerində qalır"], up ? "Səslər getdikcə yuxarı oldu." : "Səslər getdikcə aşağı oldu.", { v: "👂 ↗️ ➡️ ↘️", tune: up ? TUNES.up : TUNES.down });
};
const register = ({ c }: Builders, r: Rng) => {
  const low = pick(r, [true, false]);
  return c("Dinlə: bu səslər kimə yaraşır?", low ? "Ayıya" : "Sərçəyə", [low ? "Sərçəyə" : "Ayıya"], low ? "Səslər aşağı və ağırdır, iri ayını xatırladır." : "Səslər yuxarı və cəlddir, balaca sərçəni xatırladır.", { v: "👂 🐻 🐦", tune: low ? TUNES.low : TUNES.high });
};
const marchOrDance = ({ c }: Builders, r: Rng) => {
  const march = pick(r, [true, false]);
  return c("Dinlə: bu ritmdə nə etmək istəyirsən?", march ? "Addımlamaq" : "Rəqs etmək", [march ? "Rəqs etmək" : "Addımlamaq"], march ? "Zərblər “bir, iki, bir, iki” gedir, bu, marşdır." : "Hər güclü zərbdən sonra iki yüngül zərb gəlir, bu, oynaq rəqs ritmidir.", { v: "👂 🥾 💃", tune: march ? "100: k t k t k t k t k*2" : TUNES.dance });
};
const lad = ({ c }: Builders, r: Rng) => {
  const major = pick(r, [true, false]);
  return c("Dinlə: bu melodiya hansı laddadır?", major ? "Major" : "Minor", [major ? "Minor" : "Major"], major ? "Melodiya işıqlı və şəndir." : "Melodiya qəmli və fikirlidir.", { v: "👂 😊 😔", tune: major ? "metal 120: c e g c5 g e c*2" : "metal 100: c eb g c5 g eb c*2" });
};
const form = ({ c }: Builders, r: Rng) => {
  const right = pick(r, ["A-B", "A-B-A", "A-B-A-C-A"] as const);
  const tune = { "A-B": FORMS.AB, "A-B-A": FORMS.ABA, "A-B-A-C-A": FORMS.ABACA }[right];
  return c("Dinlə: bu hansı formadır?", right, ["A-B", "A-B-A", "A-B-A-C-A"].filter((x) => x !== right), "Hissələrin arasında qısa sükut var. Eyni melodiya qayıdanda yenə A deyirik.", { v: "👂 A B C", tune });
};
const whichRegister = ({ c }: Builders, r: Rng) => {
  const f = pick(r, [true, false]);
  return c("Dinlə: ikinci dəfə melodiya necə çalındı?", f ? "Yuxarı registrdə" : "Aşağı registrdə", [f ? "Aşağı registrdə" : "Yuxarı registrdə", "Eyni yerdə"], f ? "İkinci dəfə səslər zil oldu." : "İkinci dəfə səslər bəm oldu.", { v: "👂 1 → 2", tune: `nefes 110: c d e c - - ${f ? "c6 d6 e6 c6" : "c3 d3 e3 c3"}` });
};
const speed = ({ c }: Builders, r: Rng) => {
  const fast = pick(r, [true, false]);
  const m = "c e g e c e g e c", n = (x: string) => m.split(" ").map((w) => `${w}*${x}`).join(" ");
  return c("Dinlə: ikinci dəfə temp necə dəyişdi?", fast ? "Tezləşdi" : "Yavaşladı", [fast ? "Yavaşladı" : "Tezləşdi", "Dəyişmədi"], fast ? "Eyni melodiya daha cəld çalındı." : "Eyni melodiya daha asta çalındı.", { v: "👂 🐢 🐇", tune: `metal 160: ${n(fast ? "1.6" : ".7")} - - ${n(fast ? ".6" : "1.8")}` });
};
const interval = ({ c }: Builders, r: Rng) => {
  const i = r.int(0, 2), names = ["Prima", "Sekunda", "Tersiya"], notes = ["do", "re", "mi"];
  return c(`Metallofonda “do” və “${notes[i]}” çaldıq. Bu hansı intervaldır?`, names[i], names.filter((_, k) => k !== i), ["Eyni səs iki dəfə çalınıb.", "Do və re qonşu səslərdir.", "Do ilə mi arasında bir səs ötürülüb."][i], { v: `do → ${notes[i]}`, tune: `metal 80: c ${["c", "d", "e"][i]}*2` });
};

/** Exercises and tests of the Musiqi lessons in musiqi.ts */
export const MUSIC_QUESTIONS: Record<string, Set2> = {
  // ---------- Bayram musiqisi ----------
  "mus-3-sulh": {
    practice: ({ c, m, o, n }) => [
      n("Beynəlxalq Sülh Günü sentyabrın neçəsidir?", 21, "Hər il 21 sentyabr Sülh Günüdür.", { v: "🕊️" }),
      m("Sözü mənası ilə birləşdir.", [["sülh", "dinclik və dostluq"], ["carçı", "xəbər çatdıran"], ["bəstəkar", "musiqi yazan"]], "Sülhün carçıları sülh xəbərini hamıya çatdırır."),
      o("Mahnının təqdimatını sıraya düz.", ["mahnının adı", "müəllifləri", "əhvalı", "mənim fikrim"], "Əvvəlcə mahnını tanıdırıq, sonra fikrimizi deyirik."),
      c("Sülh haqqında mahnıya hansı şəkil uyğundur?", "🕊️", ["🧹", "🚜"], "Göyərçin sülhün simvoludur."),
    ],
    quiz: ({ c }) => [
      c("Sülhün simvolu hansı quşdur?", "Göyərçin", ["Qartal", "Bayquş"], "Ağ göyərçin sülh deməkdir."),
      c("“Qoy həmişə günəş olsun!” mahnısı nəyi arzulayır?", "Sülhü", ["Qarı", "Dondurmanı"], "Uşaq istəyir ki, hamı dinc yaşasın.", { v: "☀️" }),
      c("Carçı kimdir?", "Xəbəri hamıya çatdıran adam", ["Musiqi aləti düzəldən adam", "Bilet yoxlayan adam"], "Carçı xəbəri ucadan elan edərdi."),
      c("Mahnını təqdim edəndə birinci nə deyirik?", "Mahnının adını", ["Səsimizin gücünü", "Zalın rəngini"], "Dinləyici əvvəlcə hansı mahnıdan danışdığını bilməlidir."),
      c("Sülh Günü hansı aydadır?", "Sentyabrda", ["Fevralda", "İyulda"], "21 sentyabrda.", { v: "📅" }),
    ],
  },
  "mus-3-muellim": {
    practice: (b) => [
      b.n("Müəllimlər Günü oktyabrın neçəsidir?", 5, "5 oktyabr Beynəlxalq Müəllimlər Günüdür.", { v: "💐" }),
      b.c("Dinlə: ölçü “bir, iki, bir, iki” gedir. Neçə dəfə “bir” deyildi?", 4, [2, 3, 6], "Güclü zərb dörd dəfə səsləndi.", { v: "👂 ↓ ↑", tune: "80: k t k t k t k t" }),
      b.m("Xarakteri izahı ilə birləşdir.", [["şən", "gülmək istəyirsən"], ["lirik", "incə və mehriban"], ["təntənəli", "bayram kimi əzəmətli"]], "Mahnının xarakteri onun yaratdığı hissdir."),
      b.c("İki vuruşlu ölçüdə “iki” deyəndə dirijorun əli hara gedir?", "Yuxarı", ["Aşağı", "Arxaya"], "“Bir”də aşağı, “iki”də yuxarı.", { v: "↓ ↑" }),
    ],
    quiz: ({ c }) => [
      c("Dirijor nə edir?", "Musiqiçilərə əli ilə yol göstərir", ["Bilet satır", "Alətləri təmir edir"], "Dirijorun hərəkəti ilə hamı bir yerdə çalır."),
      c("“Bir” vuruşunda dirijorun əli necə hərəkət edir?", "Aşağı", ["Yuxarı", "Dairəvi"], "Birinci, güclü vuruş aşağı göstərilir.", { v: "bir və" }),
      c("Müəllimlər Günü nə vaxtdır?", "5 oktyabr", ["1 yanvar", "18 sentyabr"], "18 sentyabr Milli Musiqi Günüdür."),
      c("Müəllimə təşəkkür edən incə mahnı hansı xarakterdədir?", "Lirik", ["Qorxulu", "Döyüşkən"], "Lirik musiqi incə hisslərdən danışır.", { v: "💐" }),
      c("Tənəffüs haqqında mahnı necə səslənər?", "Şən və cəld", ["Qəmli və asta", "Yuxulu"], "Tənəffüsdə uşaqlar oynayır və gülür.", { v: "🏃‍♀️" }),
    ],
  },
  "mus-3-musteqil": {
    practice: ({ c, o, n, m }) => [
      n("Müstəqilliyin Bərpası Günü oktyabrın neçəsidir?", 18, "18 oktyabr Müstəqilliyin Bərpası Günüdür.", { v: "{flag}" }),
      o("Mahnını düzgün sırala.", ["1-ci bənd", "nəqərat", "2-ci bənd", "yenə nəqərat"], "Nəqərat hər bənddən sonra qayıdır."),
      c("Mahnıda hər dəfə eyni qayıdan hissə hansıdır?", "Nəqərat", ["Bənd", "Afişa"], "Nəqərat tez yadda qalır, çünki təkrarlanır."),
      m("Tarixi günlə birləşdir.", [["18 sentyabr", "Milli Musiqi Günü"], ["21 sentyabr", "Sülh Günü"], ["18 oktyabr", "Müstəqilliyin Bərpası Günü"]], "Bu bölmənin üç bayramını artıq tanıyırsan."),
    ],
    quiz: ({ c, n }) => [
      c("“Azərbaycanım” mahnısının musiqisini kim yazıb?", "Rauf Hacıyev", ["Volfqanq Motsart", "Səməd Vurğun"], "Mahnının sözlərini isə Ənvər Əlibəyli yazıb."),
      c("“Xarıbülbül” musiqi festivalı harada keçirilir?", "Şuşada", ["Parisdə", "Naxçıvanda"], "Xarıbülbül Şuşanın simvoludur.", { v: "🌺" }),
      c("Mahnının bəndlərində nə dəyişir?", "Sözlər", ["Mahnının adı", "Müəllif"], "Hər bənd yeni sözlərlə davam edir."),
      n("Mahnıda 3 bənd var, hər bənddən sonra nəqərat oxunur. Nəqərat neçə dəfə səslənər?", 3, "Hər bənddən sonra bir dəfə, yəni üç dəfə."),
      c("Vətən haqqında mahnını necə oxuyuruq?", "Qürurla", ["Tələsik", "Əsnəyə-əsnəyə"], "Belə mahnı hörmət və sevgi ilə oxunur.", { v: "{flag}" }),
    ],
  },
  // ---------- Mahnıların ritmik müşayiəti ----------
  "mus-3-elbilir": {
    practice: (b, r) => [
      claps(b, r),
      b.m("Hərəkəti işarə ilə birləşdir.", [["👏", "əl çalmaq"], ["💃", "rəqs etmək"], ["🥁", "zərb aləti çalmaq"]], "Ritmi müxtəlif yollarla göstərmək olar."),
      marchOrDance(b, r),
      b.c("Növbəti hərəkət hansıdır?", "👏", ["💃", "🤫"], "Hərəkətlər növbə ilə təkrarlanır: əl çal, rəqs et.", { v: "👏 💃 👏 💃 ❓" }),
    ],
    quiz: ({ c }) => [
      c("Mahnı oxunanda ritmi əl çalmaqla göstəririk. Bu necə adlanır?", "Ritmik müşayiət", ["Afişa", "Pauza"], "Müşayiət mahnıya “yoldaşlıq” edir.", { v: "👏" }),
      c("Aşıq hansı alətdə çalır?", "Sazda", ["Pianoda", "Arfada"], "Aşıq saz çala-çala oxuyur."),
      c("“Azərbaycan” şeirini kim yazıb?", "Səməd Vurğun", ["Tofiq Quliyev", "Arif Məlikov"], "“El bilir ki, sən mənimsən” həmin şeirdəndir."),
      c("Oynaq mahnıya hansı müşayiət yaraşır?", "Şən əl çalmaq", ["Asta laylay", "Tam sükut"], "Müşayiət mahnının xarakterinə uyğun olmalıdır.", { v: "💃" }),
      c("Hansı ritmik müşayiət deyil?", "Şəkil çəkmək", ["Ayaq döyəcləmək", "Nağara vurmaq"], "Ritmi səslə və hərəkətlə göstəririk."),
    ],
  },
  "mus-3-bayraq": {
    practice: (b, r) => [
      marchOrDance(b, r),
      b.m("Musiqini hərəkətlə birləşdir.", [["marş", "addımlamaq"], ["rəqs", "fırlanmaq"], ["layla", "yatmaq"]], "Hər musiqi başqa hərəkət istəyir."),
      b.c("Marşı necə sayırıq?", "Bir, iki, bir, iki", ["Bir, iki, üç, dörd, beş", "Saymırıq"], "Sol ayaq, sağ ayaq: iki vuruş.", { v: "🥾" }),
      claps(b, r),
    ],
    quiz: ({ c }) => [
      c("Mahnı-marş nədir?", "Marş ritmində oxunan mahnı", ["Sözsüz layla", "Çox asta rəqs"], "Onu oxuya-oxuya addımlamaq olar."),
      c("Bayraq haqqında mahnını oxuyanda necə dururuq?", "Qamətimizi düz tuturuq", ["Divana uzanırıq", "Arxamızı çeviririk"], "Bayraq dövlət rəmzidir, ona hörmət edirik.", { v: "{flag}" }),
      c("Marşın zərbləri necədir?", "Aydın və bərabər", ["Qarışıq və səssiz", "Hər dəfə başqa"], "Ona görə hamı bir yerdə addımlaya bilir."),
      c("“Azərbaycan bayrağı” mahnısının musiqisini kim yazıb?", "Nailə Mirməmmədli", ["Üzeyir Hacıbəyli", "Fransua Kuperen"], "Üzeyir Hacıbəyli himnimizin musiqisini yazıb."),
      c("Marş harada daha çox səslənir?", "Paradda", ["Yataq otağında", "Kitabxanada"], "Əsgərlər marşla addımlayır.", { v: "🎖️" }),
    ],
  },
  "mus-3-veten": {
    practice: (b, r) => [
      b.c("Dinlə: “bir, iki, üç”dən sonra nə gəldi?", "Pauza", ["Dördüncü zərb", "Mahnı"], "Dördüncü vuruşda sükut oldu, bu, pauzadır.", { v: "👂 👏 👏 👏 ❓", tune: "110: k k k - k k k -" }),
      b.n("Neçə dəfə əl çalmaq lazımdır?", 5, "🤫 pauzadır, orada əl çalmırıq.", { v: "👏 👏 🤫 👏 👏 👏 🤫" }),
      claps(b, r),
      b.n("Zəng yalnız “iki” və “dörd” vuruşunda səslənir. “Bir, iki, üç, dörd” iki dəfə sayılsa, zəng neçə dəfə səslənər?", 4, "Hər dörd vuruşda iki dəfə: 2 + 2 = 4.", { v: "🔔" }),
    ],
    quiz: ({ c }) => [
      c("Pauza nədir?", "Musiqidə sükut", ["Ən güclü səs", "Mahnının adı"], "Pauzada susuruq, amma saymağa davam edirik.", { v: "🤫" }),
      c("Əsgər mahnıları nədən danışır?", "İgidlərdən və Vətəndən", ["Şirniyyatdan", "Dəniz balıqlarından"], "Bu mahnılar bizi qürurlandırır.", { v: "🎖️" }),
      c("Zərb orkestrində hamı gözəl çalmaq üçün nə etməlidir?", "Öz növbəsini gözləməlidir", ["Ən bərk vurmalıdır", "Gözünü yummalıdır"], "Bir-birini dinləyəndə ritm pozulmur.", { v: "🥁" }),
      c("Pauzada nə edirik?", "İçimizdə sayırıq", ["Daha bərk oxuyuruq", "Zaldan çıxırıq"], "Saymasaq, növbəti zərbə gecikərik."),
      c("Əsgər marşı necə səslənir?", "Aydın ritmlə və güclü", ["Pıçıltı ilə", "Layla kimi"], "Belə ritmdə addımlamaq asandır."),
    ],
  },
  // ---------- Musiqi forması ----------
  "mus-3-forma": {
    practice: (b, r) => [
      form(b, r),
      lad(b, r),
      b.m("Formanı misalla birləşdir.", [["A", "🍎"], ["A-B", "🍎🍌"], ["A-B-A", "🍎🍌🍎"]], "Eyni meyvə eyni hissə deməkdir."),
      b.n("A-B-A forması neçə hissədən ibarətdir?", 3, "A, B və yenə A: üç hissə."),
    ],
    quiz: ({ c }) => [
      c("Musiqi əsərinin quruluşuna nə deyilir?", "Forma", ["Tembr", "Repertuar"], "Forma hissələrin necə düzüldüyünü göstərir."),
      c("A-B-A formasında hansı hissələr oxşardır?", "Birinci və üçüncü", ["Birinci və ikinci", "İkinci və üçüncü"], "Eyni hərf eyni musiqi deməkdir."),
      c("İki fərqli hissəli əsəri necə işarə edirik?", "A-B", ["A", "A-A"], "Fərqli hissələrə fərqli hərf qoyuruq."),
      c("Şən və işıqlı səslənən lad hansıdır?", "Major", ["Minor", "Pauza"], "Minor isə qəmli səslənir.", { v: "😊" }),
      c("Bu düzülüş hansı formaya oxşayır?", "A-B-A", ["A-B", "A"], "Ev, park və yenə ev.", { v: "🏠 🌳 🏠" }),
    ],
  },
  "mus-3-daire": {
    practice: (b, r) => [
      form(b, r),
      b.o("Rondonu düz: refrendən başla, epizodları sıra ilə qoy.", ["refren", "1-ci epizod", "yenə refren", "2-ci epizod", "sonda refren"], "Refren hər epizoddan sonra qayıdır: A-B-A-C-A."),
      b.n("Bu rondoda refren neçə dəfə səslənir?", 3, "🟡 refrendir, o, üç dəfə qayıdır.", { v: "🟡 🐰 🟡 🐺 🟡" }),
      b.c("Boş yerdə nə olmalıdır?", "A", ["B", "C"], "Epizoddan sonra refren qayıdır.", { v: "A-B-❓-C-A" }),
    ],
    quiz: ({ c, n }) => [
      c("Rondoda qayıdan əsas hissə necə adlanır?", "Refren", ["Epizod", "Pauza"], "Refren ən azı üç dəfə səslənir."),
      c("Refrenlərin arasında nə səslənir?", "Epizod", ["Afişa", "Alqış"], "Epizodlar bir-birindən fərqlənir."),
      c("Rondo sözü nə ilə bağlıdır?", "Dairə", ["Üçbucaq", "Pilləkən"], "Dairədə olduğu kimi, hər dəfə əvvələ qayıdırıq.", { v: "🔄" }),
      c("Hansı sxem rondodur?", "A-B-A-C-A", ["A-B", "A-B-C"], "A hər dəfə geri qayıdır."),
      n("A-B-A-C-A rondosunda neçə epizod var?", 2, "Epizodlar B və C hissələridir."),
    ],
  },
  "mus-3-variasiya": {
    practice: (b, r) => [
      speed(b, r),
      b.o("Variasiya formasını sırala.", ["əsas mövzu", "I variasiya", "II variasiya", "III variasiya"], "Əvvəlcə mövzunu eşidirik, sonra o dəyişir."),
      lad(b, r),
      b.m("Dəyişikliyi izahla birləşdir.", [["temp", "tez və ya asta"], ["lad", "major və ya minor"], ["dinamika", "güclü və ya zəif"]], "Variasiyada bunların hər biri dəyişə bilər."),
    ],
    quiz: ({ c }) => [
      c("“Variasiya” sözü nə deməkdir?", "Dəyişiklik", ["Sükut", "Dairə"], "Eyni mövzu dəyişə-dəyişə təkrarlanır."),
      c("Variasiya nə ilə başlayır?", "Əsas mövzu ilə", ["Alqışla", "Pauza ilə"], "Mövzunu tanımasaq, dəyişikliyi hiss etmərik."),
      c("Hansı sxem variasiyadır?", "A → A₁ → A₂", ["A → B → A", "A → B → C"], "Hərf eynidir, yəni mövzu eynidir, amma bir az dəyişir."),
      c("Fransız mahnısı mövzusuna 12 variasiyanı kim yazıb?", "Motsart", ["Tofiq Quliyev", "Arif Məlikov"], "Volfqanq Amadey Motsart dünyaca məşhur bəstəkardır.", { v: "🎼" }),
      c("Şən mövzunu asta və minorda çalsaq, nə olar?", "Əhvalı qəmli olar", ["Səsi tamam itər", "Rondoya çevrilər"], "Temp və lad melodiyanın əhvalını dəyişir."),
    ],
  },
  // ---------- Musiqi təəssüratları ----------
  "mus-3-obraz": {
    practice: (b, r) => [
      register(b, r),
      b.m("Obrazı səslə birləşdir.", [["🐻", "bəm və ağır"], ["🐦", "zil və cəld"], ["🐍", "sürüşən, uzun"]], "Bəstəkar obraza uyğun səs seçir."),
      speed(b, r),
      b.c("Yağış damlalarını necə səsləndirərsən?", "Qısa, yüngül səslərlə", ["Bir uzun bəm səslə", "Heç bir səslə"], "Damlalar qısa-qısa düşür.", { v: "🌧️" }),
    ],
    quiz: ({ c }) => [
      c("Musiqi obrazı nədir?", "Musiqinin gözümüzdə canlandırdığı şəkil", ["Alətin qiyməti", "Zalın divarındakı rəsm"], "Dinləyəndə təsəvvürümüz işləyir."),
      c("Bəstəkarın “boyaları” hansıdır?", "Melodiya, ritm və temp", ["Fırça və kağız", "Bilet və afişa"], "Bunlar musiqi ifadə vasitələridir.", { v: "🎼" }),
      c("İri ayını hansı səslər yaxşı təsvir edir?", "Aşağı və asta", ["Yuxarı və cəld", "Pıçıltılı və zil"], "Ayı ağır-ağır yeriyir.", { v: "🐻" }),
      c("Musiqinin sürəti necə adlanır?", "Temp", ["Tembr", "Lad"], "Tembr alətin öz səsi, lad isə major və ya minordur."),
      c("Mahnıda saçı qar kimi ağ olan qonaq kimdir?", "Şaxta baba", ["Koroğlu", "Dirijor"], "Şaxta baba qış obrazıdır.", { v: "❄️" }),
    ],
  },
  "mus-3-bayram": {
    practice: (b, r) => [
      lad(b, r),
      b.o("Metallofonun səslərini aşağıdan yuxarı düz.", ["do", "re", "mi", "fa", "sol"], "Do, re, mi, fa, sol, lya, si və yenə do."),
      way(b, r),
      b.c("Boş yerdə hansı səs olmalıdır?", "lya", ["re", "fa"], "Sol ilə si arasında lya var.", { v: "sol · ❓ · si" }),
    ],
    quiz: ({ c, n }) => [
      c("Bayramda insanlar daha çox hansı musiqini sevir?", "Şən və oynaq", ["Qəmli və asta", "Qorxulu"], "Şən musiqi bayram ovqatı yaradır.", { v: "🎉" }),
      c("Metallofonun lövhələri nədəndir?", "Metaldan", ["Kağızdan", "Şüşədən"], "Adı da buradandır: “metal”."),
      c("“Qəşəngi” nədir?", "Azərbaycan xalq rəqsi", ["Nəfəs aləti", "Kinofilm"], "Onu tempinə uyğun oynayırlar.", { v: "💃" }),
      n("Do, re, mi, fa, sol, lya, si. Neçə fərqli not adı var?", 7, "Səkkizinci lövhə yenə “do” adlanır."),
      c("Musiqi tezləşəndə rəqsimiz necə olmalıdır?", "Daha cəld", ["Daha asta", "Dayanmalıdır"], "Rəqs edən tempə qulaq asır."),
    ],
  },
  "mus-3-gozel": {
    practice: (b, r) => [
      way(b, r),
      interval(b, r),
      b.m("İntervalı səslərlə birləşdir.", [["prima (1)", "sol – sol"], ["sekunda (2)", "fa – sol"], ["tersiya (3)", "sol – si"]], "Eyni səs prima, qonşu səs sekunda, bir səs ötürsək, tersiyadır."),
      b.c("Bu melodik xətt necə gedir?", "Qalxır, sonra enir", ["Ancaq enir", "Yerində durur"], "Mi, sol, sonra yenə mi.", { v: "do ↗️ mi ↗️ sol ↘️ mi" }),
    ],
    quiz: ({ c }) => [
      c("İki səs arasındakı məsafə necə adlanır?", "İnterval", ["Temp", "Refren"], "Prima, sekunda və tersiya intervaldır."),
      c("“Re – re” hansı intervaldır?", "Prima", ["Sekunda", "Tersiya"], "Səs dəyişməyib.", { v: "re → re" }),
      c("“Mi – fa” hansı intervaldır?", "Sekunda", ["Prima", "Tersiya"], "Mi və fa qonşu səslərdir.", { v: "mi → fa" }),
      c("“Re – fa” hansı intervaldır?", "Tersiya", ["Sekunda", "Prima"], "Arada mi səsi ötürülüb.", { v: "re → fa" }),
      c("Do, re, mi, fa ardıcıllığında melodiya hara gedir?", "Yuxarı", ["Aşağı", "Yerində qalır"], "Hər səs əvvəlkindən yüksəkdir."),
    ],
  },
  "mus-3-igid": {
    practice: (b, r) => [
      way(b, r),
      b.m("Sözü izahla birləşdir.", [["aşıq", "saz çalıb-oxuyan"], ["dastan", "qəhrəman haqqında uzun nağıl"], ["Qırat", "Koroğlunun atı"]], "Aşıqlar dastanları nəsildən-nəslə çatdırıb."),
      b.c("Hansı söz qəhrəmani mahnıya uyğundur?", "cəsur", ["yuxulu", "tənbəl"], "Qəhrəmani mahnı igidlikdən danışır.", { v: "🛡️" }),
      marchOrDance(b, r),
    ],
    quiz: ({ c }) => [
      c("Qəhrəmani mahnı necə səslənir?", "Güclü və qürurlu", ["Yavaş və yuxulu", "Pıçıltı ilə"], "O, cəsarətdən danışır.", { v: "🛡️" }),
      c("Koroğlunun atının adı nədir?", "Qırat", ["Qarabala", "Boz dayça"], "Qırat dastanda Koroğlunun sədaqətli dostudur.", { v: "🐎" }),
      c("Dastanı el məclislərində kim danışır?", "Aşıq", ["Dirijor", "Suflyor"], "Aşıq həm danışır, həm çalıb-oxuyur."),
      c("“El igidləri ilə tanınar” nə deməkdir?", "Xalqı qəhrəmanları məşhur edir", ["Hər kəs mahnı oxumalıdır", "El çox böyükdür"], "İgidlərin adı xalqın adını ucaldır."),
      c("Notda “f” yazılıb. Mahnını necə oxuyuruq?", "Güclü", ["Zəif", "Çox asta"], "f “forte”, yəni güclü deməkdir.", { v: "f" }),
    ],
  },
  // ---------- Musiqi alətləri ----------
  "mus-3-zerb": {
    practice: (b, r) => [
      b.c("Dinlə: birinci dörd zərb necə səsləndi?", "Bəm", ["Zil", "Səssiz"], "Əvvəl iri, sonra kiçik nağara kimi səsləndi.", { v: "👂 🥁", tune: "120: k k k k - t t t t" }),
      claps(b, r),
      b.m("Alətin necə çalındığını tap.", [["nağara", "vururuq"], ["şaxşax", "silkələyirik"], ["tütək", "üfürürük"]], "Vurulan və silkələnən alətlər zərb alətləridir."),
      b.o("Dörd vuruşlu ölçüdə dirijorun əlini izlə.", ["aşağı", "içəri", "kənara", "yuxarı"], "Birinci vuruş aşağı, dördüncü yuxarıdır."),
    ],
    quiz: ({ c }) => [
      c("Hansı zərb alətidir?", "Dəf", ["Kamança", "Fleyta"], "Dəfi əllə vururlar."),
      c("Alətin özünəməxsus səsi necə adlanır?", "Tembr", ["Temp", "Pauza"], "Tembrinə görə aləti görmədən tanıyırıq."),
      c("Nağara ilə zəng niyə fərqli səslənir?", "Materialı və forması fərqlidir", ["Rəngi fərqlidir", "Adı fərqlidir"], "Biri dəri və ağacdan, biri metaldandır.", { v: "🥁 🔔" }),
      c("Dörd vuruşlu ölçüdə ən güclü vuruş hansıdır?", "Birinci", ["İkinci", "Dördüncü"], "Birinci vuruş həmişə seçilir.", { v: "1 2 3 4" }),
      c("Stolu barmaqla döyəcləyirsən. Bu hansı alətə oxşayır?", "Nağaraya", ["Tütəyə", "Arfaya"], "Hər ikisində səs zərbədən yaranır."),
    ],
  },
  "mus-3-nefes": {
    practice: (b, r) => [
      whichRegister(b, r),
      b.m("Səsi registrlə birləşdir.", [["🐻", "aşağı registr"], ["👧", "orta registr"], ["🐦", "yuxarı registr"]], "Ayının səsi bəm, quşun səsi zildir."),
      b.c("Hansı alət bu qrupa aid deyil?", "Nağara", ["Zurna", "Ney"], "Nağara zərb alətidir, o birilər nəfəs alətidir.", { v: "🌬️" }),
      register(b, r),
    ],
    quiz: ({ c }) => [
      c("Nəfəs alətlərini necə çalırıq?", "Üfürərək", ["Silkələyərək", "Kamanla"], "Səs alətin içindəki havadan yaranır.", { v: "🌬️" }),
      c("Hansı milli nəfəs alətimizdir?", "Balaban", ["Fleyta", "Tar"], "Tar milli alətdir, amma simlidir. Fleyta isə nəfəs alətidir, amma milli deyil."),
      c("Ən zil səslər hansı registrdədir?", "Yuxarı", ["Aşağı", "Orta"], "Bəm səslər isə aşağı registrdədir.", { v: "🐦" }),
      c("Tütəyin deşikləri nə üçündür?", "Səsin yüksəkliyini dəyişmək üçün", ["Aləti asmaq üçün", "Alət yüngül olsun deyə"], "Barmaqlar deşikləri açıb-bağlayır."),
      c("Üfürməyi dayandırsaq, hansı alət susar?", "Tütək", ["Nağara", "Saz"], "Tütək nəfəslə səslənir."),
    ],
  },
  "mus-3-simli": {
    practice: (b, r) => [
      b.m("Aləti çalınma üsulu ilə birləşdir.", [["kamança", "kaman"], ["tar", "mizrab"], ["balaban", "nəfəs"]], "Kamança və tar simli, balaban isə nəfəs alətidir."),
      register(b, r),
      b.c("Dinlə: hansı alətin səsi buna oxşayır?", "Mizrabla çalınan", ["Kamanla çalınan"], "Səslər qısa və cingiltilidir, mizrabla belə alınır.", { v: "👂 🎻 🎸", tune: "mizrab 140: c d eb f g f eb d c*2" }),
      b.c("Hansı kamanla çalınır?", "Skripka", ["Gitara", "Saz"], "Gitara və saz mizrabla çalınır."),
    ],
    quiz: ({ c }) => [
      c("Tar nə ilə çalınır?", "Mizrabla", ["Kamanla", "Çubuqla"], "Mizrab simə toxunan kiçik lövhəcikdir."),
      c("Kamança nə ilə çalınır?", "Kamanla", ["Mizrabla", "Nəfəslə"], "Skripka kimi kamança da kamanla çalınır."),
      c("Hansı alət ən bəm səslənir?", "Kontrabas", ["Skripka", "Kamança"], "Kontrabas ən irisidir, ona görə səsi aşağıdır.", { v: "🎻" }),
      c("Hansı Azərbaycan alətidir?", "Kamança", ["Gitara", "Kontrabas"], "Gitara və kontrabas Avropa alətləridir."),
      c("Uzun, oxuyan səs necə alınır?", "Kamanı sim üstündə çəkəndə", ["Mizrabla bir dəfə vuranda", "Aləti silkələyəndə"], "Kaman simi dayanmadan səsləndirir."),
    ],
  },
  "mus-3-dartim": {
    practice: (b, r) => [
      b.m("Aləti izahla birləşdir.", [["qanun", "dizin üstündə, mizrabla"], ["arfa", "çiyinə söykənən böyük alət"], ["çəng", "arfaya bənzəyən milli alət"]], "Üçünün də çoxlu simi var."),
      way(b, r),
      b.c("Hansı alət bu qrupa aid deyil?", "Zurna", ["Çəng", "Arfa"], "Zurna nəfəs alətidir, onun simi yoxdur."),
      b.c("Bulağın səsini hansı alətlə təsvir edərsən?", "Arfa ilə", ["Baraban ilə", "Zəng ilə"], "Arfanın səsləri su damlaları kimi axır.", { v: "💧" }),
    ],
    quiz: ({ c }) => [
      c("Çəngə bənzəyən Avropa aləti hansıdır?", "Arfa", ["Fleyta", "Baraban"], "Arfa çəngdən böyükdür."),
      c("Simli-dartımlı alətdə səs necə alınır?", "Simi dartanda", ["Üfürəndə", "Silkələyəndə"], "Dartılan sim titrəyir və səslənir."),
      c("Hansı qədim Azərbaycan alətidir?", "Qanun", ["Arfa", "Gitara"], "Qanun və çəng qədim milli alətlərimizdir."),
      c("Qanunu nə ilə çalırlar?", "Mizrabla", ["Kamanla", "Çubuqla"], "Çəngdə isə simləri barmaqla dartırlar."),
      c("Arfaçı aləti necə tutur?", "Çiyninə söykəyir", ["Başının üstündə tutur", "Cibinə qoyur"], "Arfa çox böyük alətdir."),
    ],
  },
  "mus-3-alet": {
    practice: ({ c, m, n }) => [
      m("İfaçıların sayını adla birləşdir.", [["2 nəfər", "duet"], ["3 nəfər", "trio"], ["4 nəfər", "kvartet"]], "Ansamblın adı ifaçıların sayından asılı ola bilər."),
      m("Aləti növü ilə birləşdir.", [["nağara", "zərb"], ["tütək", "nəfəs"], ["kamança", "simli"]], "Ansamblda müxtəlif növ alətlər birlikdə səslənir."),
      n("Duetə bir ifaçı da qoşuldu. İndi neçə nəfərdirlər?", 3, "2 + 1 = 3, artıq triodur.", { v: "🎤 🎤 + 🎻" }),
      c("Ansamblda bir dost tez, biri asta çalır. Nə etməliyik?", "Bir-birimizi dinləməliyik", ["Hamıdan bərk çalmalıyıq", "Çalmağı atmalıyıq"], "Ansambl birgə ifadır."),
    ],
    quiz: ({ c }) => [
      c("Birlikdə çıxış edən musiqiçilər dəstəsi nədir?", "Ansambl", ["Afişa", "Epizod"], "Ansambl “birgə” deməkdir."),
      c("Üç nəfərlik ansambl necə adlanır?", "Trio", ["Duet", "Kvartet"], "Duet iki, kvartet dörd nəfərdir.", { v: "🎤 🎻 🥁" }),
      c("Yallını necə oynayırlar?", "Əl-ələ tutub birlikdə", ["Hərə ayrı otaqda", "Oturaraq"], "Yallı kollektiv xalq rəqsidir."),
      c("Muğam üçlüyündə hansı alətlər var?", "Tar və kamança", ["Fleyta və arfa", "Gitara və truba"], "Üçüncü ifaçı xanəndədir."),
      c("Ansamblda ən vacib nədir?", "Birlikdə, bir ritmdə ifa etmək", ["Hamıdan əvvəl bitirmək", "Ən hündür olmaq"], "Hamı bir komandadır."),
    ],
  },
  // ---------- Kino musiqisi ----------
  "mus-3-ezabli": {
    practice: (b, r) => [
      b.m("Səhnəyə musiqi seç.", [["div gəlir", "gərgin, bəm"], ["toy məclisi", "şən, oynaq"], ["körpə yatır", "asta, piano"]], "Musiqi səhnəni daha təsirli edir."),
      way(b, r),
      b.o("Nağılın hadisələrini sırala.", ["Div almaları oğurlayır", "Qardaşlar yola çıxır", "Çətinlikləri keçirlər", "Xeyir qalib gəlir"], "Yol uzun olsa da, sonu yaxşıdır."),
      b.c("Qəhrəman uzaq yola çıxır. Hansı melodiya uyğundur?", "Yuxarı qalxan, güclü", ["Qırıq-qırıq, zəif", "Heç bir səs"], "Belə melodiya cəsarət verir.", { v: "🤴 ⛰️" }),
    ],
    quiz: ({ c }) => [
      c("“Əzablı yollar” filminin musiqisini kim yazıb?", "Tofiq Quliyev", ["Motsart", "Üzeyir Hacıbəyli"], "Tofiq Quliyev çoxlu kinofilmə musiqi bəstələyib.", { v: "🎬" }),
      c("Kinoda musiqi nə üçündür?", "Hadisəni daha təsirli etmək üçün", ["Film tez bitsin deyə", "Zal işıqlı olsun deyə"], "Musiqi hissləri gücləndirir."),
      c("Div nəyi oğurlayır?", "Sehrli almaları", ["Metallofonu", "Bayrağı"], "Qardaşlar almaları tapmağa gedirlər.", { v: "🐲" }),
      c("Qorxulu səhnədə hansı musiqi səslənər?", "Gərgin və bəm", ["Şən rəqs", "Doğum günü mahnısı"], "Biz səhnəni görmədən də təhlükəni hiss edirik."),
      c("Məlikməmməd və qardaşlarını hansı musiqi yaxşı təsvir edir?", "Forte, qalxan melodiya", ["Piano, enən layla", "Zil quş səsləri"], "Onlar güclü və cəsurdur."),
    ],
  },
  "mus-3-qerib": {
    practice: (b, r) => [
      b.o("Qəribin hekayəsini sırala.", ["Varlanmaq istəyir", "Cinlərin sarayına düşür", "Evi üçün darıxır", "Vətənə qayıdır"], "Qərib başa düşür ki, Vətən hər şeydən əzizdir."),
      b.m("İşarəni mənası ilə birləşdir.", [["p", "zəif"], ["f", "güclü"], ["🤫", "sükut"]], "p piano, f forte deməkdir."),
      whichRegister(b, r),
      b.c("Cin barmaqlarının ucunda gizlicə gəlir. Musiqi necə olar?", "Piano", ["Forte"], "Zəif səs sirli görünür.", { v: "👺 🤫" }),
    ],
    quiz: ({ c }) => [
      c("“Qərib cinlər diyarında” filminin musiqisini kim yazıb?", "Arif Məlikov", ["Rauf Hacıyev", "Səməd Vurğun"], "O, “Məhəbbət əfsanəsi” baletinin də müəllifidir.", { v: "🎬" }),
      c("Qərib axırda nəyi başa düşür?", "Vətəndən əziz yer yoxdur", ["Ən vacib şey qızıldır", "Evə qayıtmaq lazım deyil"], "Ona görə yaxınlarının yanına qayıdır.", { v: "🏠" }),
      c("“Piano” sözü səs haqqında nə deyir?", "Zəif", ["Güclü", "Tez"], "Piano həm də musiqi alətinin adıdır.", { v: "p" }),
      c("Səsin güclü və zəif olması necə adlanır?", "Dinamika", ["Forma", "Repertuar"], "Forte və piano dinamikanın sözləridir."),
      c("Musiqi getdikcə güclənir. Tamaşaçı nə hiss edir?", "Həyəcan artır", ["Heç nə dəyişmir", "Film bitib"], "Güclənən səs vacib bir hadisədən xəbər verir.", { v: "p → f" }),
    ],
  },
  "mus-3-xalat": {
    practice: (b, r) => [
      b.c("Dinlə: bu səslər nəyə oxşayır?", "Peykin siqnalına", ["Ayının yerişinə", "Dəniz dalğasına"], "Yuxarı, qısa və təkrarlanan səslər “bip-bip” kimidir.", { v: "👂 ⭐", tune: "metal 240: c6 c6 - c6 c6 - g5 g5 - g5 g5 - c6 c6*2" }),
      b.m("Yeri musiqi ilə birləşdir.", [["🚀 kosmos", "cingiltili, zil"], ["🏰 keçmiş", "qədim saz səsi"], ["🌊 dəniz", "axan, dalğalı"]], "Hər yerin öz musiqi rəngi var."),
      claps(b, r),
      b.c("Bu ritmdə neçə “bip” var?", 4, [2, 3, 6], "İki dəfə “bip-bip”: dörd.", { v: "bip-bip, bip-bip" }),
    ],
    quiz: ({ c }) => [
      c("Sehrli xalat uşaqlara nədə kömək edir?", "Keçmişə və gələcəyə getməkdə", ["Yemək bişirməkdə", "Üzməyi öyrənməkdə"], "Filmdə uşaqlar zamanda səyahət edirlər.", { v: "🧙" }),
      c("Xalatı uşaqlara kim verir?", "Sehrbaz", ["Dirijor", "Aşıq"], "Sehrbaz uşaqların bayramına gəlir."),
      c("“Bip-bipin nəğməsi” mahnısının musiqisi kimindir?", "Fikrət Əmirovun", ["Arif Məlikovun", "Əhməd Cavadın"], "Arif Məlikov “Sehrli xalat” filminin musiqisini yazıb."),
      c("Kosmosu təsvir etmək üçün hansı səslər uyğundur?", "Yuxarı və cingiltili", ["Bəm və xırıltılı", "At ayağı səsi"], "Belə səslər ulduzların parıltısını xatırladır.", { v: "⭐" }),
      c("Mahnının film musiqisindən fərqi nə ola bilər?", "Mahnının sözləri var", ["Mahnının ritmi yoxdur", "Mahnını dinləmək olmur"], "Mahnıda sözlər də hekayə danışır."),
    ],
  },
  "mus-3-qala": {
    practice: (b, r) => [
      speed(b, r),
      b.m("Vasitəni döyüş səhnəsinə uyğunlaşdır.", [["temp", "tez"], ["dinamika", "forte"], ["lad", "minor"]], "Bunlar birlikdə gərginlik yaradır."),
      b.m("Qəhrəmanı izahla birləşdir.", [["Simnar", "qəddar hökmdar"], ["Eldostu", "bilikli müəllim"], ["Elşən və Mətanət", "cəsur şagirdlər"]], "Birləşəndə onlar pisliyə qalib gəlirlər."),
      b.c("Döyüşdə hansı alət daha çox eşidilər?", "Baraban", ["Çəng", "Arfa"], "Zərb alətləri gərginlik yaradır.", { v: "🏰" }),
    ],
    quiz: ({ c }) => [
      c("“Bir qalanın sirri” filminin musiqisini kim yazıb?", "Rauf Hacıyev", ["Tofiq Quliyev", "Motsart"], "O, “Azərbaycanım” mahnısının da müəllifidir.", { v: "🎬" }),
      c("Döyüş səhnəsinin tempi necə olur?", "Tez", ["Çox asta", "Layla kimi"], "Tez temp həyəcanı artırır.", { v: "⚔️" }),
      c("Simnar xalqın nəyini əlindən almışdı?", "Torpağını və suyunu", ["Mahnılarını", "Kitablarını"], "Ona görə xalq mübarizə aparır.", { v: "💧" }),
      c("Qələbədən sonra hansı musiqi səslənər?", "Şən, majorda", ["Qorxulu, minorda", "Yalnız pauza"], "Major işıqlı və sevincli səslənir.", { v: "🎉" }),
      c("Qəhrəmanlar necə qalib gəldilər?", "Birləşərək", ["Gizlənərək", "Qaçaraq"], "Birlik və bilik onlara güc verdi."),
    ],
  },
  // ---------- Konsert zalında ----------
  "mus-3-sevimli": {
    practice: (b, r) => [
      b.c("Konsert başlayır, telefonun əlindədir. Nə edirsən?", "Səssiz edirəm", ["Mahnı qoyuram", "Zəng edirəm"], "Səs ifaçıya və dinləyicilərə mane olur.", { v: "📱" }),
      way(b, r),
      b.m("Çıxışı işarə ilə birləşdir.", [["🎤", "mahnı"], ["💃", "rəqs"], ["🎻", "çalğı"]], "Konsertdə müxtəlif nömrələr olur."),
      interval(b, r),
    ],
    quiz: ({ c }) => [
      c("Konsertdəki hər çıxış necə adlanır?", "Konsert nömrəsi", ["Bilet", "Bənd"], "Nömrələr bir-birinin ardınca gəlir."),
      c("Nə vaxt əl çalırıq?", "Nömrə bitəndə", ["Mahnının ortasında", "Heç vaxt"], "Alqış ifaçıya təşəkkürdür.", { v: "👏" }),
      c("Zalda dostuna söz demək istəyirsən. Nə edərsən?", "Fasiləni gözləyərəm", ["Ucadan deyərəm", "Ona zəng edərəm"], "Musiqi səslənəndə sakit dinləyirik.", { v: "🤫" }),
      c("Konsertə nə vaxt gəlmək yaxşıdır?", "Başlamazdan əvvəl", ["Yarısında", "Bitəndən sonra"], "Geciksən, başqalarına mane olarsan.", { v: "🕕" }),
      c("Niyə konsertdə müxtəlif nömrələr olur?", "Daha maraqlı olsun deyə", ["Zal boş qalsın deyə", "Hamı yatsın deyə"], "Mahnı, rəqs və çalğı növbələşir."),
    ],
  },
  "mus-3-afisa": {
    practice: ({ c, m, n }, r) => {
      const h = r.int(3, 5), songs = r.int(3, 5), dances = r.int(2, 4);
      return [
        m("Afişadakı yazını növü ilə birləşdir.", [["25 may", "gün"], ["16:00", "saat"], ["məktəbin akt zalı", "yer"], ["3-cü sinif xoru", "ifaçı"]], "Bu məlumatlar olmasa, konsertə gəlmək çətindir."),
        n(`Repertuarda ${songs} mahnı və ${dances} rəqs var. Cəmi neçə nömrə var?`, songs + dances, `${songs} + ${dances} = ${songs + dances}.`, { v: "🎤 💃" }),
        c("Afişada nə çatmır: “Bayram konserti, 25 may, akt zalı”?", "Saat", ["Yer", "Ad"], "Nə vaxt gələcəyimizi bilmək üçün saat da lazımdır.", { v: "🎫" }),
        n(`Konsert saat ${h}-də başlayır və 2 saat çəkir. Saat neçədə bitər?`, h + 2, `${h} + 2 = ${h + 2}.`, { v: "🕒" }),
      ];
    },
    quiz: ({ c }) => [
      c("Afişa nədir?", "Konsert haqqında elan", ["Musiqi aləti", "Xalq rəqsi"], "Afişadan konsertin vaxtını və yerini öyrənirik.", { v: "🎫" }),
      c("Repertuar nədir?", "İfa olunacaq əsərlərin siyahısı", ["Səhnənin pərdəsi", "Biletin qiyməti"], "Repertuarda mahnı və rəqslərin adları olur."),
      c("Afişanı nə vaxt asırlar?", "Konsertdən bir neçə gün əvvəl", ["Konsertdən sonra", "Konsertin ortasında"], "Hamı vaxtında xəbər tutmalıdır."),
      c("Afişanı nə maraqlı edir?", "Rəngli şəkil və iri yazı", ["Boş ağ kağız", "Çox xırda hərflər"], "Uzaqdan da görünməlidir.", { v: "🎨" }),
      c("İkisəsli oxuma nədir?", "İki dəstənin eyni vaxtda fərqli səslər oxuması", ["Bir mahnını iki gün oxumaq", "İki nəfərin susması"], "Səslər birləşəndə mahnı zənginləşir."),
    ],
  },
  "mus-3-hazirliq": {
    practice: (b, r) => [
      b.o("Konsertə hazırlığı sırala.", ["Mahnı seçirik", "Məşq edirik", "Geyimi hazırlayırıq", "Səhnəyə çıxırıq"], "Məşqsiz səhnəyə çıxmaq çətindir."),
      b.c("Dostun ritmi qarışdırdı. Nə deyərsən?", "Gəl birlikdə bir də sayaq", ["Sən bacarmırsan", "Get evə"], "Mehriban söz kömək edir.", { v: "🤝" }),
      claps(b, r),
      b.m("Oxuma qaydasını tamamla.", [["qamət", "düz"], ["nəfəs", "burunla alınır"], ["sözlər", "aydın deyilir"]], "Belə oxuyanda səs gözəl çıxır."),
    ],
    quiz: ({ c }) => [
      c("Konsertdən əvvəlki məşqə nə deyilir?", "Repetisiya", ["Afişa", "Rondo"], "Repetisiyada əsər dəfələrlə təkrar olunur.", { v: "🔁" }),
      c("Oxuyanda nəfəsi necə alırıq?", "Burunla", ["Qulaqla", "Heç almırıq"], "Burunla alıb ağızla yavaş-yavaş veririk.", { v: "👃" }),
      c("Məşqdə səhv etdin. Nə edirsən?", "Bir də təkrar edirəm", ["Mahnını atıram", "Başqasını günahlandırıram"], "Məşq elə bunun üçündür."),
      c("Oxuyanda necə durmaq yaxşıdır?", "Dik", ["Əyilərək", "Uzanaraq"], "Dik duranda nəfəs almaq asandır.", { v: "🧍" }),
      c("Dostunun çıxışı haqqında əvvəlcə nə deyirik?", "Nəyi yaxşı etdiyini", ["Bütün səhvlərini", "Heç nə"], "Xoş söz ona güc verir.", { v: "👍" }),
    ],
  },
  "mus-3-konsert": {
    practice: (b, r) => [
      b.m("Kim nə edir?", [["aparıcı", "nömrəni elan edir"], ["dirijor", "ifaçılara yol göstərir"], ["tamaşaçı", "dinləyib əl çalır"]], "Konsertdə hər kəsin öz işi var."),
      b.c("Proqramda növbəti nə olmalıdır?", "💃", ["🎤", "🎫"], "Mahnı və rəqs növbələşir.", { v: "🎤 💃 🎤 💃 🎤 ❓" }),
      form(b, r),
      b.o("Konserti sırala.", ["Zal dolur", "Aparıcı salamlayır", "Nömrələr səslənir", "Hamı alqışlayır"], "Alqış konsertin ən şirin anıdır."),
    ],
    quiz: ({ c }) => [
      c("Nömrələri kim elan edir?", "Aparıcı", ["Bəstəkar", "Rəssam"], "Aparıcı tamaşaçıları salamlayır və nömrələri təqdim edir.", { v: "🎤" }),
      c("Səhnədə bir sözü unutdun. Nə edirsən?", "Davam edirəm", ["Ağlayıb qaçıram", "Dostumu danlayıram"], "Kiçik səhvi heç kim hiss etməyə bilər."),
      c("Həyəcanlananda nə kömək edir?", "Dərin nəfəs almaq", ["Qışqırmaq", "Tələsmək"], "Sakit nəfəs ürəyi də sakitləşdirir.", { v: "😊" }),
      c("Bayram konsertində hansı musiqi çox olmalıdır?", "Şən və oynaq", ["Yuxulu", "Qorxulu"], "Şən musiqi bayram ovqatı yaradır.", { v: "🎉" }),
      c("Konserti uğurlu edən nədir?", "Birgə iş", ["Bir nəfərin səsi", "Zalın rəngi"], "Oxuyan, çalan, oynayan və hazırlayan bir komandadır."),
    ],
  },
};
