import { alike, builders, rng, type Builders, type Question, type Rng } from "../../utils/questions.ts";
import { ARTS } from "./questions-arts.ts";
import { LANGUAGE_QUESTIONS } from "./questions-azdili.ts";
import { LIFE_QUESTIONS } from "./questions-heyat.ts";
import { ENGLISH_QUESTIONS } from "./questions-ingilis.ts";
import { ART_QUESTIONS } from "./questions-incesenet.ts";
import { LOGIC_QUESTIONS } from "./mentiq.ts";
import { MUSIC_QUESTIONS } from "./questions-musiqi.ts";
import { MATHS_QUESTIONS } from "./questions-riyaziyyat.ts";
import { CRAFT_QUESTIONS } from "./questions-texnologiya.ts";
import { TECH_QUESTIONS } from "./questions-informatika.ts";

/** Two sets for every lesson: four warm-up questions and five more. Məşq joins them. Sums get new numbers each time. */
export type Maker = (b: Builders, r: Rng) => Question[];
export type Set2 = { practice: Maker; quiz: Maker };

const QUESTIONS: Record<string, Set2> = {
  ...ARTS,
  ...LANGUAGE_QUESTIONS,
  ...MATHS_QUESTIONS,
  ...LIFE_QUESTIONS,
  ...TECH_QUESTIONS,
  ...ENGLISH_QUESTIONS,
  ...MUSIC_QUESTIONS,
  ...ART_QUESTIONS,
  ...CRAFT_QUESTIONS,
  ...LOGIC_QUESTIONS,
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
      n("\"3 dəfə təkrar et: 2 addım irəli get.\" Cəmi neçə addım gedəcəksən?", 6, "3 · 2 = 6 addım.", { v: "👣" }),
      c("Əvvəlcə nə etmək lazımdır: corab, yoxsa ayaqqabı geyinmək?", "Corab", ["Ayaqqabı", "Fərqi yoxdur"], "Sıranı dəyişsək, alqoritm düzgün işləməz.", { v: "🧦" }),
    ],
    quiz: ({ c, o, n }) => [
      o("Diş fırçalamaq alqoritmini düz.", ["məcun qoy", "dişləri fırçala", "ağzını yaxala"], "Hər addım öz yerində olmalıdır.", { v: "🦷" }),
      n("Robot \"4 dəfə təkrar et: 1 dəfə tullan\" əmrini aldı. O, neçə dəfə tullanacaq?", 4, "4 · 1 = 4.", { v: "🤖" }),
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

};

/** What the child sees, whatever the order of the options, words or pairs */
const contentOf = (q: Question) => JSON.stringify([q.q, q.v, q.tune, [...(q.t === "choice" ? q.o : q.t === "order" ? q.w : q.t === "match" ? q.p.map(String) : [])].sort()]);
const same = (a: Question, b: Question) => contentOf(a) === contentOf(b);

/** A logic lesson is one kind of puzzle on purpose, so its puzzles are always alike; this many different ones stay */
const PUZZLES = 6;

/** The questions of one Məşq: the warm-up, then only those of the second set that ask something new */
export function questionsFor(lessonId: string, seed: number): Question[] {
  const r = rng(seed), b = builders(r), { practice, quiz } = QUESTIONS[lessonId];
  const warmUp = practice(b, r), rest = quiz(b, r);
  const fresh = rest.filter((q) => !warmUp.some((x) => alike(x, q)));
  if (!lessonId.startsWith("men-")) return [...warmUp, ...fresh];
  for (let i = rest.length - 1; i >= 0 && warmUp.length + fresh.length < PUZZLES; i--) {
    let q = rest[i];
    if (fresh.includes(q)) continue;
    for (let k = 0; k < 60 && [...warmUp, ...fresh].some((x) => same(x, q)); k++) q = quiz(b, r)[i];
    fresh.push(q);
  }
  return [...warmUp, ...fresh];
}
