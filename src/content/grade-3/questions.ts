import { builders, rng, type Builders, type Question, type Rng } from "../../utils/questions.ts";
import { ARTS } from "./questions-arts.ts";
import { LIFE_QUESTIONS } from "./questions-heyat.ts";
import { TECH_QUESTIONS } from "./questions-informatika.ts";

/** Four exercises and five test questions for every lesson. Sums get new numbers each time. */
export type Maker = (b: Builders, r: Rng) => Question[];
export type Set2 = { practice: Maker; quiz: Maker };

/** Three plausible wrong numbers around the answer */
const near = (r: Rng, a: number, step = 1) =>
  r.shuffle([a - 2 * step, a - step, a + step, a + 2 * step, a + 3 * step].filter((x) => x >= 0 && x !== a)).slice(0, 3);

const QUESTIONS: Record<string, Set2> = {
  ...ARTS,
  ...LIFE_QUESTIONS,
  ...TECH_QUESTIONS,
  // ---------- Riyaziyyat ----------
  "riy-3-cedvel": {
    practice: ({ c, n, m }, r) => {
      const k = r.int(3, 9), [a, b] = [r.int(6, 9), r.int(3, 9)], [d, e] = [r.int(3, 6), r.int(6, 9)];
      const pairs = r.shuffle([["6 × 4", "24"], ["7 × 5", "35"], ["8 × 6", "48"], ["9 × 3", "27"], ["7 × 8", "56"], ["9 × 7", "63"]] as [string, string][]).slice(0, 4);
      return [
        n(`9 × ${k} = ?`, 9 * k, `Fəndi xatırla: ${k * 10} − ${k} = ${9 * k}.`),
        c(`${a} × ${b} neçədir?`, a * b, near(r, a * b, a), `${a} × ${b} = ${a * b}.`),
        m("Misalları cavabları ilə birləşdir.", pairs, "Vurma cədvəlini tez-tez təkrarla, tezliklə əzbər biləcəksən."),
        n(`${d} qutunun hər birində ${e} karandaş var. Cəmi neçə karandaş var?`, d * e, `${d} × ${e} = ${d * e}.`, { v: "✏️" }),
      ];
    },
    quiz: ({ c, n }, r) => {
      const [a, b] = [r.int(6, 9), r.int(6, 9)], [d, e] = [r.int(6, 9), r.int(3, 9)], [f, g] = [r.int(3, 9), r.int(3, 9)], [h, i] = [r.int(3, 8), r.int(6, 9)];
      return [
        n(`${a} × ${b} = ?`, a * b, `${a} × ${b} = ${a * b}.`),
        c(`${d} × ${e} neçədir?`, d * e, near(r, d * e, d), `${d} × ${e} = ${d * e}.`),
        n(`▢ × ${g} = ${f * g}. Boş xanada hansı ədəd olmalıdır?`, f, `${f * g} : ${g} = ${f}.`),
        n(`${h} vazanın hər birində ${i} gül var. Cəmi neçə gül var?`, h * i, `${h} × ${i} = ${h * i}.`, { v: "🌷" }),
        c("8 × 7 misalını necə hissələrə ayırmaq olar?", "8 × 5 və 8 × 2", ["8 × 5 və 8 × 3", "4 × 7 və 2 × 7"], "7 = 5 + 2, ona görə 40 + 16 = 56."),
      ];
    },
  },
  "riy-3-bolme": {
    practice: ({ c, n }, r) => {
      const [a, b] = [r.int(2, 9), r.int(2, 9)], [d, e] = [r.int(2, 9), r.int(3, 9)], [f, g] = [r.int(3, 6), r.int(4, 9)], s = r.int(3, 6), t = r.int(3, 8), rem = r.int(1, s - 1);
      return [
        n(`${a * b} : ${a} = ?`, b, `Yoxla: ${a} × ${b} = ${a * b}.`),
        c(`${d * e} : ${e} neçədir?`, d, near(r, d), `${d} × ${e} = ${d * e}, deməli cavab ${d}.`),
        n(`${f * g} konfeti ${f} uşağa bərabər payladılar. Hər uşağa neçə konfet düşdü?`, g, `${f * g} : ${f} = ${g}.`, { v: "🍬" }),
        n(`${s * t + rem} : ${s} bölməsində qalıq neçədir?`, rem, `${s} × ${t} = ${s * t}, üstəlik ${rem} qalır.`),
      ];
    },
    quiz: ({ c, n }, r) => {
      const [a, b] = [r.int(3, 9), r.int(4, 9)], [h, i] = [r.int(3, 6), r.int(7, 9)], g = r.int(3, 9), [f, k] = [r.int(3, 8), r.int(3, 9)], s = r.int(4, 7), t = r.int(3, 8), rem = r.int(1, s - 1);
      return [
        n(`${a * b} : ${b} = ?`, a, `Yoxla: ${a} × ${b} = ${a * b}.`),
        c(`${h * i} : ${h} = ${i} misalını necə yoxlayarıq?`, `${h} × ${i}`, [`${h * i} + ${h}`, `${h * i} − ${i}`, `${i} + ${h}`], "Bölməni vurma ilə yoxlayırıq."),
        n(`${g} : 1 = ?`, g, "1-ə böləndə ədəd dəyişmir."),
        n(`${f * k} kitabı ${f} rəfə bərabər düzdülər. Hər rəfdə neçə kitab var?`, k, `${f * k} : ${f} = ${k}.`, { v: "📚" }),
        n(`${s * t + rem} alma ${s} səbətə bərabər bölündü. Neçə alma artıq qaldı?`, rem, `${s} × ${t} = ${s * t}. ${s * t + rem} − ${s * t} = ${rem}.`, { v: "🍎" }),
      ];
    },
  },
  "riy-3-perimetr": {
    practice: ({ c, n }, r) => {
      const a = r.int(3, 9), w = r.int(5, 9), h = r.int(2, 4), t = [r.int(3, 5), r.int(4, 6), r.int(5, 7)];
      return [
        n(`Kvadratın tərəfi ${a} sm-dir. Perimetri neçə santimetrdir?`, 4 * a, `4 × ${a} = ${4 * a} sm.`, { v: "🟦" }),
        c("Perimetr nəyi göstərir?", "Bütün tərəflərin cəmini", ["Ən uzun tərəfi", "Künclərin sayını"], "Perimetr fiqurun ətrafının uzunluğudur."),
        n(`Üçbucağın tərəfləri ${t.join(" sm, ")} sm-dir. Perimetri neçə santimetrdir?`, t[0] + t[1] + t[2], `${t.join(" + ")} = ${t[0] + t[1] + t[2]} sm.`, { v: "🔺" }),
        n(`Düzbucaqlının tərəfləri ${w} sm və ${h} sm-dir. Perimetri neçə santimetrdir?`, 2 * (w + h), `2 × (${w} + ${h}) = ${2 * (w + h)} sm.`),
      ];
    },
    quiz: ({ c, n }, r) => {
      const a = r.int(4, 9), k = r.int(2, 9), w = r.int(6, 9), h = r.int(2, 5);
      return [
        n(`Kvadratın perimetri ${4 * k} sm-dir. Bir tərəfi neçə santimetrdir?`, k, `${4 * k} : 4 = ${k} sm.`),
        n(`Kvadratın tərəfi ${a} sm-dir. Perimetri neçə santimetrdir?`, 4 * a, `4 × ${a} = ${4 * a} sm.`),
        n(`Bağın uzunluğu ${w} m, eni ${h} m-dir. Ətrafına neçə metr hasar lazımdır?`, 2 * (w + h), `2 × (${w} + ${h}) = ${2 * (w + h)} m.`, { v: "🏡" }),
        c("Hansı fiqurun bütün tərəfləri həmişə bərabərdir?", "Kvadrat", ["Düzbucaqlı", "Üçbucaq"], "Kvadratın dörd tərəfi də eyni uzunluqdadır."),
        n("Bir metrdə neçə santimetr var?", 100, "1 m = 100 sm."),
      ];
    },
  },

  // ---------- Azərbaycan dili ----------
  "az-3-isim": {
    practice: ({ c, m }) => [
      c("Hansı söz isimdir?", "dəniz", ["mavi", "üzmək"], "Dəniz nə? sualına cavab verir.", { v: "🌊" }),
      m("Sözləri sualları ilə birləşdir.", [["həkim", "kim?"], ["stol", "nə?"], ["Bakıya", "haraya?"]], "İnsan: kim? Əşya: nə? Yer: haraya?"),
      c("\"Çiçək\" sözünün cəmi hansıdır?", "çiçəklər", ["çiçəklar", "çiçəkler"], "Son hecadakı ə incə saitdir: -lər.", { v: "🌸" }),
      c("Hansı söz xüsusi isimdir?", "Kür", ["çay", "dağ", "şəhər"], "Kür bir çayın öz adıdır və böyük hərflə yazılır."),
    ],
    quiz: ({ c, n }) => [
      c("Hansı söz isim deyil?", "gözəl", ["bağça", "müəllim", "qələm"], "Gözəl necə? sualına cavab verir, o, sifətdir."),
      c("\"Kitab\" sözünün cəmi hansıdır?", "kitablar", ["kitablər", "kitabler"], "Son hecadakı a qalın saitdir: -lar.", { v: "📚" }),
      n("Cümlədə neçə isim var? \"Quş budağa qondu.\"", 2, "Quş və budaq isimdir, \"qondu\" isə hərəkətdir.", { v: "🐦" }),
      c("Hansı söz böyük hərflə yazılmalıdır?", "gəncə", ["küçə", "məktəb", "park"], "Gəncə şəhərin adıdır, yəni xüsusi isimdir."),
      c("\"Müəllim\" sözünə hansı sualı veririk?", "Kim?", ["Nə?", "Necə?"], "İnsan bildirən isimlərə kim? sualı verilir."),
    ],
  },
  "az-3-sifet": {
    practice: ({ c, m }) => [
      c("Hansı söz sifətdir?", "şirin", ["şirə", "içmək", "bal"], "Şirin necə? sualına cavab verir."),
      m("Sifətləri uyğun isimlərlə birləşdir.", [["turş", "limon"], ["iti", "bıçaq"], ["tüklü", "dovşan"], ["ulduzlu", "səma"]], "Hər sifət öz ismini təsvir edir."),
      c("Sifəti tap: \"Qırmızı şar göyə uçdu.\"", "qırmızı", ["şar", "göyə", "uçdu"], "Necə şar? Qırmızı şar.", { v: "🎈" }),
      c("Uyğun sifəti seç: \"Qışda ... qar yağır.\"", "ağ", ["isti", "turş"], "Qar ağ olur.", { v: "❄️" }),
    ],
    quiz: ({ c, n }) => [
      c("Sifət hansı suala cavab verir?", "necə?", ["kim?", "nə etdi?", "nə vaxt?"], "Sifət necə? və hansı? suallarına cavab verir."),
      c("Hansı sözlərin hər ikisi rəng bildirir?", "yaşıl, sarı", ["yaşıl, uzun", "sarı, şirin"], "Yaşıl və sarı rəng bildirən sifətlərdir.", { v: "🎨" }),
      c("\"Hündür\" sözünün əksi hansıdır?", "alçaq", ["uca", "geniş"], "Hündür və alçaq əks mənalı sifətlərdir."),
      n("Cümlədə neçə sifət var? \"Balaca pişik isti süd içdi.\"", 2, "Necə pişik? Balaca. Necə süd? İsti.", { v: "🐱" }),
      c("Sifəti tap: \"Nənəm dadlı plov bişirdi.\"", "dadlı", ["nənəm", "plov", "bişirdi"], "Necə plov? Dadlı plov.", { v: "🍚" }),
    ],
  },
  "az-3-feil": {
    practice: ({ c, m }) => [
      c("Hansı söz feildir?", "tullanır", ["tez", "top", "hündür"], "Tullanır nə edir? sualına cavab verir.", { v: "🐸" }),
      m("Feilləri zamanları ilə birləşdir.", [["yazdı", "keçmiş"], ["yazır", "indiki"], ["yazacaq", "gələcək"]], "Dünən yazdı, indi yazır, sabah yazacaq."),
      c("Cümləni tamamla: \"Sabah biz muzeyə ...\"", "gedəcəyik", ["getdik", "gedirdik"], "Sabah sözü gələcək zamanı göstərir.", { v: "🏛️" }),
      c("Feili tap: \"Uşaqlar həyətdə oynayır.\"", "oynayır", ["uşaqlar", "həyətdə"], "Uşaqlar nə edir? Oynayır.", { v: "⚽" }),
    ],
    quiz: ({ c }) => [
      c("Cümləni tamamla: \"Dünən yağış ...\"", "yağdı", ["yağacaq", "yağır"], "Dünən sözü keçmiş zamanı göstərir.", { v: "🌧️" }),
      c("\"Gəldi\" feilinin inkarı hansıdır?", "gəlmədi", ["gəlir", "gələcək"], "-mə şəkilçisi inkar yaradır: gəl-mə-di."),
      c("\"Oxuyacaq\" hansı zamandır?", "gələcək", ["keçmiş", "indiki"], "-acaq, -əcək gələcək zamanı bildirir."),
      c("Hansı söz feil deyil?", "qaçış", ["qaçır", "güldü", "yatacaq"], "Qaçış nə? sualına cavab verir, o, isimdir."),
      c("Feili tap: \"Bağban ağacları suladı.\"", "suladı", ["bağban", "ağacları"], "Bağban nə etdi? Suladı.", { v: "🌳" }),
    ],
  },

  // ---------- İngilis dili ----------
  "ing-3-tobe": {
    practice: ({ c, o, m }) => [
      c("I ... a student.", "am", ["is", "are"], "I ilə həmişə am işlənir.", { v: "🎒" }),
      m("Uyğun olanları birləşdir.", [["I", "am"], ["he", "is"], ["we", "are"]], "I am, he is, we are."),
      c("They ... happy.", "are", ["is", "am"], "You, we, they ilə are işlənir.", { v: "😀😀" }),
      o("Cümlə qur: Biz dostuq.", ["We", "are", "friends"], "We are friends.", { say: "We are friends." }),
    ],
    quiz: ({ c, o }) => [
      c("She ... my friend.", "is", ["am", "are"], "He, she, it ilə is işlənir.", { v: "👧" }),
      c("\"He is not a doctor\" nə deməkdir?", "O, həkim deyil", ["O, həkimdir", "O, müəllimdir"], "Is not: deyil."),
      c("You ... my teacher.", "are", ["am", "is"], "You ilə həmişə are işlənir."),
      o("Cümlə qur: Mən yorğun deyiləm.", ["I", "am", "not", "tired"], "I am not tired.", { say: "I am not tired." }),
      c("It ... a cat.", "is", ["are", "am"], "It ilə is işlənir.", { v: "🐱" }),
    ],
  },
  "ing-3-yer": {
    practice: ({ c, m, o }) => [
      m("Sözləri birləşdir.", [["in", "içində"], ["on", "üstündə"], ["under", "altında"]], "Artıq hər şeyi tapa bilərsən!"),
      c("Balıq suyun içindədir: The fish is ... the water.", "in", ["on", "under"], "İçində: in.", { v: "🐟" }),
      c("Kitab stolun üstündədir: The book is ... the table.", "on", ["in", "under"], "Üstündə: on.", { v: "📖" }),
      o("Cümlə qur: Top stulun altındadır.", ["The", "ball", "is", "under", "the", "chair"], "The ball is under the chair.", { say: "The ball is under the chair." }),
    ],
    quiz: ({ c, o }) => [
      c("Pişik stolun altındadır: The cat is ... the table.", "under", ["on", "in"], "Altında: under.", { v: "🐱" }),
      c("\"The pen is in the bag\" nə deməkdir?", "Qələm çantanın içindədir", ["Qələm çantanın üstündədir", "Çanta qələmin altındadır"], "In: içində."),
      c("\"Where is my bag?\" nə deməkdir?", "Çantam haradadır?", ["Çantam nədir?", "Çantam kimindir?"], "Where: harada.", { say: "Where is my bag?" }),
      o("Cümlə qur: Papaq stulun üstündədir.", ["The", "hat", "is", "on", "the", "chair"], "The hat is on the chair.", { say: "The hat is on the chair." }),
      c("\"On\" nə deməkdir?", "üstündə", ["altında", "içində"], "On: üstündə.", { say: "on" }),
    ],
  },
  "ing-3-geyim": {
    practice: ({ c, m, o }) => [
      c("\"Hand\" nədir?", "Əl", ["Baş", "Ayaq", "Göz"], "Hand: əl.", { say: "hand" }),
      m("Geyimləri birləşdir.", [["shoes", "👟"], ["hat", "🎩"], ["shirt", "👕"], ["jacket", "🧥"]], "Əla geyindik!"),
      c("Nə ilə görürük?", "eyes", ["nose", "hands"], "Eyes: gözlər.", { v: "👀" }),
      o("Cümlə qur: Mənim papağım qırmızıdır.", ["My", "hat", "is", "red"], "My hat is red.", { say: "My hat is red." }),
    ],
    quiz: ({ c }) => [
      c("\"Head\" nədir?", "Baş", ["Əl", "Burun", "Ayaq"], "Head: baş.", { say: "head" }),
      c("Ayağımıza nə geyinirik?", "shoes", ["hat", "shirt"], "Shoes: ayaqqabı.", { v: "🦶" }),
      c("\"Burun\" ingiliscə necədir?", "nose", ["eye", "hand"], "Nose: burun.", { v: "👃" }),
      c("Soyuq havada nə geyinirik?", "jacket", ["T-shirt", "shorts"], "Jacket isti saxlayır.", { v: "❄️" }),
      c("\"Shirt\" nədir?", "Köynək", ["Papaq", "Ayaqqabı"], "Shirt: köynək.", { say: "shirt" }),
    ],
  },

  // ---------- Həyat bilgisi ----------
  "hey-3-beden": {
    practice: ({ c, m, n }) => [
      c("Qanı bədənə hansı orqan vurur?", "Ürək", ["Mədə", "Beyin", "Ağciyər"], "Ürək gecə-gündüz dayanmadan işləyir."),
      m("Orqanları işi ilə birləşdir.", [["göz", "görür"], ["qulaq", "eşidir"], ["burun", "qoxu alır"], ["dil", "dad bilir"]], "Duyğu orqanları dünyanı tanıdır."),
      n("Əsas duyğularımız neçədir?", 5, "Görmə, eşitmə, qoxu, dad, toxunma."),
      c("Yemək harada həzm olunur?", "Mədədə", ["Ürəkdə", "Ağciyərdə"], "Mədə yeməyi xırda hissələrə ayırır."),
    ],
    quiz: ({ c }) => [
      c("Bədəni hansı orqan idarə edir?", "Beyin", ["Böyrək", "Mədə", "Ürək"], "Beyin bədənin idarə mərkəzidir."),
      c("Nə ilə nəfəs alırıq?", "Ağciyərlərlə", ["Mədə ilə", "Beyinlə"], "Ağciyərlər havadan oksigen alır."),
      c("Bədənimizə dayaq verən nədir?", "Skelet", ["Dəri", "Saç", "Qan"], "Skelet sümüklərdən ibarətdir."),
      c("Sağlam vərdiş hansıdır?", "Vaxtında yatmaq", ["Səhər yeməyini buraxmaq", "Bütün günü oturmaq"], "Yuxu bədənə və beyinə güc verir.", { v: "😴" }),
      c("Buzun soyuq olduğunu hansı duyğu ilə bilirik?", "Toxunma", ["Eşitmə", "Qoxu"], "Dərimiz istini və soyuğu hiss edir.", { v: "🧊" }),
    ],
  },
  "hey-3-komek": {
    practice: ({ c, m, o }) => [
      m("Nömrəni düzgün xidmətlə birləşdir.", [["101", "Yanğınsöndürən"], ["102", "Polis"], ["103", "Təcili tibbi yardım"]], "101 yanğınsöndürən, 102 polis, 103 təcili tibbi yardımdır."),
      m("Operatorun sualına nə cavab verək?", [["Kim?", "Adım Aysel"], ["Harada?", "Nizami küçəsi 5"], ["Nə olub?", "Mətbəxdə yanğın var"]], "Kim, harada və nə baş verib: üç vacib məlumat."),
      c("Evdə tüstü varsa, necə hərəkət etməliyik?", "Aşağı əyilərək", ["Dik dayanaraq", "Çarpayının altında gizlənərək"], "Tüstü yuxarı qalxır, aşağıda hava daha təmizdir."),
      o("Düzgün sıra ilə düz.", ["Çölə çıx", "101-ə zəng et", "Köməyi gözlə"], "Əvvəlcə özünü təhlükəsiz yerə çatdır."),
    ],
    quiz: ({ c, n }) => [
      c("103 nömrəsinə nə vaxt zəng edirik?", "Kimsə ağır xəstələnəndə", ["Darıxanda", "Zarafat etmək üçün"], "103 təcili tibbi yardımdır. Boş zənglər köməyə ehtiyacı olan insanlara mane olur.", { v: "🚑" }),
      c("Yanğın zamanı nədən istifadə etmək olmaz?", "Liftdən", ["Pilləkəndən", "Çıxış qapısından"], "Lift dayana bilər, ona görə pilləkənlə düşürük."),
      c("Yanğın olanda oyuncaqlarını yığmalısan?", "Xeyr, dərhal çıxmalıyam", ["Bəli, hamısını", "Yalnız ən sevimlisini"], "Heç bir əşya sənin həyatından qiymətli deyil."),
      n("Yanğın olanda hansı nömrəyə zəng edirik?", 101, "101 yanğınsöndürənlərin nömrəsidir.", { v: "🚒" }),
      c("Telefonu nə vaxt qapatmaq olar?", "Operator icazə verəndə", ["Adımı deyən kimi", "Dərhal"], "Operatorun əlavə sualı ola bilər.", { v: "📞" }),
    ],
  },
  "hey-3-veten": {
    practice: ({ c, m, o, n }) => [
      o("Bayrağın rənglərini yuxarıdan aşağı düz.", ["mavi", "qırmızı", "yaşıl"], "Mavi, qırmızı, yaşıl."),
      c("Azərbaycanın paytaxtı hansı şəhərdir?", "Bakı", ["Gəncə", "Şəki", "Sumqayıt"], "Bakı Xəzər sahilində yerləşir."),
      m("Yerləri birləşdir.", [["Bakı", "Qız qalası"], ["Şəki", "Xan sarayı"], ["Naxçıvan", "Möminə xatun türbəsi"]], "Tarixi abidələrimizi qoruyuruq."),
      n("Bayraqdakı ulduzun neçə guşəsi var?", 8, "Ulduz səkkizguşəlidir."),
    ],
    quiz: ({ c, n }) => [
      c("Müstəqillik Günü nə vaxt qeyd olunur?", "28 may", ["1 sentyabr", "31 dekabr"], "1918-ci il mayın 28-də Azərbaycan Xalq Cümhuriyyəti qurulub."),
      c("Bakı hansı dənizin sahilindədir?", "Xəzər", ["Qara dəniz", "Aralıq dənizi"], "Bakı Xəzər dənizinin sahilində yerləşir.", { v: "🌊" }),
      c("Bayrağın ortasındakı zolaq hansı rəngdədir?", "qırmızı", ["mavi", "yaşıl"], "Mavi yuxarıda, qırmızı ortada, yaşıl aşağıdadır."),
      c("Qız qalası hansı şəhərdədir?", "Bakıda", ["Şəkidə", "Naxçıvanda"], "Qız qalası Bakının İçərişəhərindədir.", { v: "🏰" }),
      n("Bayrağımız neçə rəngli zolaqdan ibarətdir?", 3, "Buna görə ona üçrəngli bayraq deyirik."),
    ],
  },

  "teb-3-bitki": {
    practice: ({ c, m, o }) => [
      m("Bitkinin hissəsini işi ilə birləşdir.", [["kök", "su alır"], ["gövdə", "suyu yuxarı aparır"], ["yarpaq", "qida hazırlayır"]], "Hər hissənin öz işi var."),
      c("Yarpağa qida hazırlamaq üçün nə lazımdır?", "İşıq, su və karbon qazı", ["Yalnız torpaq", "Qaranlıq"], "Yarpaq günəş işığından güc alır.", { v: "🍃" }),
      o("Böyümə sırasını düz.", ["toxum", "cücərti", "çiçək", "meyvə"], "Toxumdan başlayır, meyvədə yeni toxum yaranır."),
      c("Kök harada olur?", "Torpağın altında", ["Budaqda", "Çiçəyin içində"], "Kök bitkini torpaqda saxlayır və su alır."),
    ],
    quiz: ({ c }) => [
      c("Meyvə bitkinin hansı hissəsindən yaranır?", "Çiçəkdən", ["Kökdən", "Yarpaqdan"], "Çiçəkdən meyvə və toxum əmələ gəlir.", { v: "🌸" }),
      c("Yarpaqlar qida hazırlayanda hansı qaz ayrılır?", "Oksigen", ["Tüstü", "Karbon qazı"], "Oksigen insan və heyvanların nəfəs alması üçün lazımdır."),
      c("Suyu kökdən yarpağa hansı hissə aparır?", "Gövdə", ["Çiçək", "Meyvə"], "Gövdə bitkinin su yoludur."),
      c("Yaşıl bitkini uzun müddət qaranlıqda saxlasaq, nə olar?", "Zəifləyər", ["Daha tez böyüyər", "Heç nə dəyişməz"], "İşıqsız yarpaq qida hazırlaya bilmir."),
      c("Yediyimiz kök (yerkökü) bitkinin hansı hissəsidir?", "Kökü", ["Meyvəsi", "Yarpağı"], "Yerkökü bitkinin torpaq altında böyüyən hissəsidir.", { v: "🥕" }),
    ],
  },
  "teb-3-qida": {
    practice: ({ c, m, o }) => [
      o("Qida zəncirini qur.", ["ot", "dovşan", "tülkü"], "Dovşan otu yeyir, tülkü dovşanı ovlayır."),
      m("Heyvanı yediyi ilə birləşdir.", [["inək", "ot"], ["qartal", "siçan"], ["arı", "çiçək şirəsi"]], "Hər canlının öz qidası var."),
      c("Qida zənciri adətən nədən başlayır?", "Bitkidən", ["Yırtıcıdan", "Daşdan"], "Bitki qidanı günəş işığı ilə özü hazırlayır.", { v: "🌿" }),
      c("Hansı heyvan yalnız bitki yeyir?", "Dovşan", ["Canavar", "Şir"], "Belə heyvanlara otyeyən deyilir.", { v: "🐇" }),
    ],
    quiz: ({ c, o }) => [
      c("Tülkülər yox olsa, dovşanların sayı əvvəlcə necə dəyişər?", "Artar", ["Azalar", "Dəyişməz"], "Onları ovlayan azaldığı üçün dovşanlar çoxalar.", { v: "🦊" }),
      c("Hansı heyvan yırtıcıdır?", "Canavar", ["Qoyun", "At"], "Canavar başqa heyvanları ovlayır."),
      o("Göldəki qida zəncirini qur.", ["yosun", "kiçik balıq", "böyük balıq"], "Kiçik balıq yosunu, böyük balıq kiçik balığı yeyir."),
      c("Dovşanlar çox artsa, otlara nə olar?", "Azalar", ["Çoxalar", "Rəngi dəyişər"], "Çox dovşan çox ot yeyər."),
      c("Niyə bütün canlıları qorumalıyıq?", "Çünki onlar bir-birinə bağlıdır", ["Çünki hamısı evdə yaşayır", "Çünki hamısı otyeyəndir"], "Bir halqa itsə, bütün zəncir zəifləyər."),
    ],
  },
  "teb-3-dovran": {
    practice: ({ c, o, m }) => [
      o("Damlanın səyahətini sıra ilə düz.", ["buxarlanma", "bulud", "yağış", "çay"], "Buxarlanma, bulud, yağış, çay və yenidən dəniz.", { v: "💧" }),
      c("Suyu buxarlandıran nədir?", "Günəşin istiliyi", ["Ayın işığı", "Qar"], "İstilik suyu buxara çevirir.", { v: "☀️" }),
      m("Yağıntıları birləşdir.", [["qar", "ağ lopalar"], ["yağış", "su damlaları"], ["dolu", "buz dənələri"]], "Hamısı buluddan düşən sudur."),
      c("Yağış suyu çaylarla haraya axır?", "Dənizə", ["Buluda", "Günəşə"], "Çaylar suyu dənizlərə aparır.", { v: "🏞️" }),
    ],
    quiz: ({ c }) => [
      c("Buludlar nədən yaranır?", "Kiçik su damlalarından", ["Pambıqdan", "Tüstüdən"], "Buxar soyuyanda kiçik damlalara çevrilir.", { v: "☁️" }),
      c("Paltar hansı havada daha tez quruyar?", "İsti və küləkli", ["Soyuq və rütubətli", "Yağışlı"], "İsti və külək buxarlanmanı sürətləndirir.", { v: "👕" }),
      c("Kür çayı haraya tökülür?", "Xəzər dənizinə", ["Qara dənizə", "Göygölə"], "Kür Xəzər dənizinə tökülür."),
      c("Gölməçə quruyanda su hara gedir?", "Buxarlanıb havaya qalxır", ["Yox olur", "Daşa çevrilir"], "Su itmir, yalnız halını dəyişir."),
      c("Buxar yuxarıda niyə damlaya çevrilir?", "Çünki orada soyuqdur", ["Çünki orada qaranlıqdır", "Çünki külək yoxdur"], "Buxar soyuyanda yenidən suya çevrilir."),
    ],
  },
  "teb-3-gunes": {
    practice: ({ c, m, n }) => [
      m("Uyğun olanları birləşdir.", [["Günəş", "ulduz"], ["Yer", "planet"], ["Ay", "peyk"]], "Günəş ulduz, Yer planet, Ay isə Yerin peykidir."),
      n("Yer öz oxu ətrafında neçə saata bir dəfə fırlanır?", 24, "24 saat bir gecə-gündüzdür."),
      c("Gecə nə üçün olur?", "Yerin həmin tərəfi Günəşə baxmır", ["Günəş sönür", "Ay Günəşi örtür"], "Yer fırlandıqca gecə və gündüz növbələşir.", { v: "🌙" }),
      c("Ayın işığı haradan gəlir?", "Günəşdən", ["Ayın özündən", "Yerdən"], "Ay Günəşin işığını əks etdirir."),
    ],
    quiz: ({ c, n }) => [
      c("Yer nəyin ətrafında dolanır?", "Günəşin", ["Ayın", "Marsın"], "Yer Günəş ətrafında dolanır.", { v: "☀️" }),
      n("Bir ildə təxminən neçə gün var?", 365, "Yer Günəşin ətrafına təxminən 365 günə dolanır."),
      c("Günəş nədir?", "Ulduz", ["Planet", "Peyk"], "Günəş bizə ən yaxın ulduzdur."),
      c("Fəsillər nə üçün dəyişir?", "Yerin oxu əyridir", ["Günəş hərdən sönür", "Ay yaxınlaşır"], "Əyri ox səbəbindən il boyu isti müxtəlif paylanır."),
      c("Yerin təbii peyki hansıdır?", "Ay", ["Mars", "Günəş"], "Ay Yerin ətrafında fırlanır.", { v: "🌍" }),
    ],
  },

  // ---------- İnformatika ----------
  "inf-3-hisseler": {
    practice: ({ c, m }) => [
      m("Qurğunu işi ilə birləşdir.", [["klaviatura", "yazırıq"], ["printer", "çap edir"], ["dinamik", "səs çıxarır"]], "Hər qurğunun öz işi var."),
      c("Hansı daxiletmə qurğusudur?", "Siçan", ["Ekran", "Printer"], "Siçan ilə kompüterə əmr veririk.", { v: "🖱️" }),
      c("Şəkli bizə nə göstərir?", "Ekran", ["Klaviatura", "Mikrofon"], "Ekran xaricetmə qurğusudur.", { v: "🖥️" }),
      c("Kompüterin \"beyni\" nədir?", "Prosessor", ["Siçan", "Dinamik"], "Prosessor bütün əmrləri yerinə yetirir."),
    ],
    quiz: ({ c }) => [
      c("Hansı xaricetmə qurğusudur?", "Printer", ["Klaviatura", "Mikrofon"], "Printer nəticəni kağızda verir.", { v: "🖨️" }),
      c("Səsimizi yazmaq üçün nə lazımdır?", "Mikrofon", ["Dinamik", "Ekran"], "Mikrofon səsi kompüterə daxil edir.", { v: "🎤" }),
      c("Şəkillər və oyunlar harada saxlanılır?", "Yaddaşda", ["Ekranda", "Siçanda"], "Yaddaş məlumatı saxlayır."),
      c("Musiqini nədən eşidirik?", "Dinamikdən", ["Klaviaturadan", "Printerdən"], "Dinamik səsi xaric edir.", { v: "🔊" }),
      c("Mətn yazmaq üçün ən rahat qurğu hansıdır?", "Klaviatura", ["Printer", "Dinamik"], "Klaviaturada hərflər və rəqəmlər var.", { v: "⌨️" }),
    ],
  },
  "inf-3-alqoritm": {
    practice: ({ c, o, n }) => [
      o("Çay dəmləmək alqoritmini düz.", ["suyu qaynat", "çayı dəmlə", "stəkana süz"], "Addımların sırası vacibdir."),
      c("Alqoritm nədir?", "Sıra ilə yazılmış addımlar", ["Kompüter oyunu", "Şəkil növü"], "Alqoritm bir işi görməyin dəqiq yoludur."),
      n("\"3 dəfə təkrar et: 2 addım irəli get.\" Cəmi neçə addım gedəcəksən?", 6, "3 × 2 = 6 addım.", { v: "👣" }),
      c("Əvvəlcə nə etmək lazımdır: corab, yoxsa ayaqqabı geyinmək?", "Corab", ["Ayaqqabı", "Fərqi yoxdur"], "Sıranı dəyişsək, alqoritm düzgün işləməz.", { v: "🧦" }),
    ],
    quiz: ({ c, o, n }) => [
      o("Diş fırçalamaq alqoritmini düz.", ["məcun qoy", "dişləri fırçala", "ağzını yaxala"], "Hər addım öz yerində olmalıdır.", { v: "🦷" }),
      n("Robot \"4 dəfə təkrar et: 1 dəfə tullan\" əmrini aldı. O, neçə dəfə tullanacaq?", 4, "4 × 1 = 4.", { v: "🤖" }),
      c("Hansı alqoritmə oxşayır?", "Yemək resepti", ["Rəngli karandaş", "Bulud"], "Resept yeməyi addım-addım hazırlamağı öyrədir."),
      n("Kvadrat çəkmək üçün \"irəli get, sağa dön\" neçə dəfə təkrarlanır?", 4, "Kvadratın 4 tərəfi var.", { v: "🟦" }),
      c("Addımların yerini dəyişsək, nə ola bilər?", "Nəticə səhv ola bilər", ["Həmişə daha yaxşı olar", "Alqoritm rəngini dəyişər"], "Ona görə sıraya diqqət edirik."),
    ],
  },
  "inf-3-tehlukesiz": {
    practice: ({ c }) => [
      c("İnternetdə kimə parolunu demək olar?", "Yalnız valideynimə", ["Oyun yoldaşıma", "Hamıya"], "Parol evin açarı kimidir.", { v: "🔒" }),
      c("Tanımadığın adam ünvanını soruşur. Nə edərsən?", "Cavab vermərəm, valideynimə deyərəm", ["Ünvanımı yazaram", "Yalnız küçənin adını yazaram"], "Ünvan şəxsi məlumatdır."),
      c("Hansı şəxsi məlumatdır?", "Telefon nömrəsi", ["Sevimli rəng", "Ən hündür dağ"], "Telefon nömrəsi ilə səni tapmaq olar.", { v: "📱" }),
      c("İnternetdə qorxulu bir şey gördün. İlk olaraq nə edərsən?", "Böyüklərə göstərərəm", ["Heç kimə demərəm", "Dostlarıma göndərərəm"], "Bu, sənin günahın deyil. Böyüklər kömək edəcək."),
    ],
    quiz: ({ c }) => [
      c("Ən güclü parol hansıdır?", "Gunes7!Pisik", ["12345", "ad günüm"], "Güclü parolda hərf, rəqəm və işarə qarışıq olur."),
      c("İnternetdə yazılan hər şey doğrudurmu?", "Xeyr, yoxlamaq lazımdır", ["Bəli, həmişə", "Yalnız şəkilli olanlar doğrudur"], "Şübhələnəndə böyüklərdən soruş."),
      c("\"Telefon udmusan! Bura bas!\" yazısı çıxdı. Nə edərsən?", "Basmaram, valideynimə deyərəm", ["Dərhal basaram", "Ünvanımı yazaram"], "Belə yazılar çox vaxt aldadıcı olur.", { v: "🎁" }),
      c("Dostunun şəklini paylaşmazdan əvvəl nə etməlisən?", "Ondan icazə almalıyam", ["Heç nə", "Şəkli gözəlləşdirməliyəm"], "Başqasının şəkli onun şəxsi məlumatıdır."),
      c("İnternetdə tanış olduğun adam görüşmək istəyir. Nə edərsən?", "Dərhal valideynimə deyərəm", ["Tək gedərəm", "Gizli saxlayaram"], "Belə görüşə heç vaxt tək getmə."),
    ],
  },

  // ---------- Məntiq ----------
  "men-3-qanun": {
    practice: ({ c, n }, r) => {
      const a = r.int(2, 6), d = r.int(2, 5), s = r.int(30, 40), k = r.int(2, 4);
      return [
        c("Növbəti hansıdır?", "🌙", ["⭐", "☀️"], "Ulduz və ay növbə ilə gəlir.", { v: "⭐ 🌙 ⭐ 🌙 ⭐ ❓" }),
        n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır.`, { v: `${[0, 1, 2, 3].map((i) => a + i * d).join(", ")}, ❓` }),
        n("Növbəti ədədi tap.", s - 4 * k, `Hər ədəd ${k} azalır.`, { v: `${[0, 1, 2, 3].map((i) => s - i * k).join(", ")}, ❓` }),
        c("Növbəti hansıdır?", "🟡", ["🔴", "🔵"], "Qırmızı, sarı, mavi: üç rəng təkrarlanır.", { v: "🔴 🟡 🔵 🔴 ❓" }),
      ];
    },
    quiz: ({ c, n }, r) => {
      const a = r.int(3, 9), d = r.int(3, 6), b = r.int(1, 3), s = r.int(1, 5);
      return [
        n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır.`, { v: `${[0, 1, 2, 3].map((i) => a + i * d).join(", ")}, ❓` }),
        n("Növbəti ədədi tap.", b * 16, "Hər ədəd əvvəlkindən iki dəfə böyükdür.", { v: `${b}, ${b * 2}, ${b * 4}, ${b * 8}, ❓` }),
        c("Növbəti hansıdır?", "🍎", ["🍐", "🍌"], "İki alma, bir armud: sıra belə təkrarlanır.", { v: "🍎 🍎 🍐 🍎 🍎 🍐 🍎 ❓" }),
        n("Addım hər dəfə 1 böyüyür. Növbəti ədədi tap.", s + 10, `Fərqlər 1, 2, 3, sonra 4: ${s + 6} + 4 = ${s + 10}.`, { v: `${s}, ${s + 1}, ${s + 3}, ${s + 6}, ❓` }),
        c("Bu gün çərşənbədir. Üç gündən sonra hansı gün olacaq?", "Şənbə", ["Cümə", "Bazar"], "Cümə axşamı, cümə, şənbə."),
      ];
    },
  },
  "men-3-artiq": {
    practice: ({ c, m }) => [
      c("Artıq olanı tap.", "🥕", ["🍎", "🍐", "🍌"], "Kök tərəvəz, qalanları meyvədir."),
      c("Artıq olanı tap.", "stol", ["pişik", "it", "at"], "Pişik, it və at heyvandır, stol isə əşyadır."),
      m("Hər şeyi qrupu ilə birləşdir.", [["qızılgül", "çiçək"], ["avtobus", "nəqliyyat"], ["alma", "meyvə"]], "Qrup oxşar cəhətləri birləşdirir."),
      c("Artıq ədədi tap: 2, 4, 7, 8", "7", ["2", "4", "8"], "7 tək ədəddir, qalanları cütdür."),
    ],
    quiz: ({ c }) => [
      c("Artıq olanı tap.", "🚗", ["🐦", "🦋", "🐝"], "Quş, kəpənək və arı canlıdır və uçur."),
      c("Artıq ədədi tap: 5, 10, 15, 18", "18", ["5", "10", "15"], "5, 10 və 15 ədədləri 5-ə bölünür."),
      c("Alma, armud və gilası nə birləşdirir?", "Meyvədirlər", ["Qırmızıdırlar", "Böyükdürlər"], "Rəng və ölçüləri fərqli olsa da, hamısı meyvədir."),
      c("Artıq olanı tap.", "yay", ["bazar", "cümə", "şənbə"], "Yay fəsildir, qalanları həftənin günləridir."),
      c("Artıq olanı tap.", "çəkic", ["fırça", "boya", "karandaş"], "Fırça, boya və karandaşla şəkil çəkirik.", { v: "🎨" }),
    ],
  },
  "men-3-dogru": {
    practice: ({ c }) => [
      c("\"Balıq suda yaşayır.\" Bu fikir doğrudur?", "Doğru", ["Yalan"], "Balıqlar suda yaşayır və nəfəs alır.", { v: "🐟" }),
      c("\"Bütün quşlar uçur.\" Bu fikir doğrudur?", "Yalan", ["Doğru"], "Pinqvin və dəvəquşu uça bilmir.", { v: "🐧" }),
      c("Hansı cümlə doğrudur?", "Bəzi güllər qırmızıdır", ["Bütün güllər qırmızıdır", "Heç bir gül qırmızı deyil"], "Güllər müxtəlif rənglərdə olur.", { v: "🌹" }),
      c("Əli Vəlidən hündürdür. Vəli Samirdən hündürdür. Ən hündür kimdir?", "Əli", ["Vəli", "Samir"], "Əli, Vəli, Samir: hündürdən alçağa sıra belədir."),
    ],
    quiz: ({ c, n }) => [
      c("\"5 ədədi 3-dən böyükdür və 7-dən kiçikdir.\" Bu fikir doğrudur?", "Doğru", ["Yalan"], "3 < 5 < 7."),
      c("Yer islaqdır. Hansı nəticə düzgündür?", "Ola bilsin, yağış yağıb", ["Mütləq yağış yağıb", "Mütləq qar yağıb"], "Kimsə bağı da sulaya bilər.", { v: "💦" }),
      c("Bütün pişiklər heyvandır. Məstan pişikdir. Deməli...", "Məstan heyvandır", ["Bütün heyvanlar pişikdir", "Məstan quşdur"], "Məstan pişik olduğu üçün həm də heyvandır.", { v: "🐱" }),
      n("Lalənin yalnız 2 qardaşı var, bacısı yoxdur. Lalə ilə birlikdə ailədə neçə uşaq var?", 3, "2 qardaş və Lalə: 3 uşaq."),
      c("Qırmızı qutu mavidən ağırdır. Mavi qutu yaşıldan ağırdır. Ən yüngül hansıdır?", "Yaşıl", ["Qırmızı", "Mavi"], "Qırmızı ən ağır, yaşıl ən yüngüldür.", { v: "📦" }),
    ],
  },
};

export type Mode = "practice" | "quiz";
export function questionsFor(lessonId: string, mode: Mode, seed: number): Question[] {
  const r = rng(seed);
  return QUESTIONS[lessonId][mode](builders(r), r);
}
