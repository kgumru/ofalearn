import type { Builders, Rng } from "../../utils/questions.ts";
import type { Set2 } from "./questions.ts";

const PARTS = [2, 4, 6, 8];
const parts = ({ n }: Builders, r: Rng) => {
  const k = PARTS[r.int(0, 3)];
  return n("Dairə neçə bərabər hissəyə bölünüb?", k, `Hissələri bir-bir say: ${k}.`, { v: `{parts${k}}`, big: true });
};
const HALVES = [["heart", "ürək"], ["tree", "küknar"], ["butterfly", "kəpənək"], ["vase", "güldan"]] as const;
/** What comes out when the folded paper is opened */
const unfold = ({ c }: Builders, r: Rng) => {
  const h = r.shuffle(HALVES);
  return c("Kağızı kəsib açdıq. Nə alındı?", `{full_${h[0][0]}}`, h.slice(1, 3).map((x) => `{full_${x[0]}}`), `Açanda bütöv ${h[0][1]} alınır.`, { v: `{half_${h[0][0]}}`, big: true });
};
const halfPairs = ({ m }: Builders, r: Rng) => m("Yarım fiqurun bütövünü tap.", r.shuffle(HALVES).slice(0, 3).map(([id]): [string, string] => [`{half_${id}}`, `{full_${id}}`]), "İkinci yarı birincinin güzgüdəki əksi kimidir.");
const clay = ({ m }: Builders) => m("Formanı adı ilə birləşdir.", [["{clay_ball}", "kürəcik"], ["{clay_rope}", "bağ"], ["{clay_disc}", "yastı dairə"]], "Yuvarlasaq kürəcik, yaysaq bağ, bassaq yastı dairə alınır.");

/** Exercises and tests of the Texnologiya lessons in texnologiya.ts */
export const CRAFT_QUESTIONS: Record<string, Set2> = {
  // ---------- Texnoloji vasitələr ----------
  "tex-3-alet": {
    practice: ({ c, m }) => [
      m("Aləti işi ilə birləşdir.", [["📏", "ölçür"], ["✂️", "kəsir"], ["🔨", "mismar vurur"]], "Hər işin öz aləti var."),
      c("Buğdadan nə hazırlanır?", "Çörək", ["Stul", "Mismar"], "Buğda üyüdülür, un olur, undan çörək bişir.", { v: "🌾" }),
      c("Hansı alət elektriklə işləyir?", "Elektrik burğusu", ["Çəkic", "Xətkeş"], "Çəkic və xətkeşə cərəyan lazım deyil.", { v: "🔌" }),
      m("Kimə hansı alət lazımdır?", [["👩‍🍳", "qazan"], ["💇", "daraq"], ["👷", "çəkic"]], "Hər peşənin öz alətləri var."),
    ],
    quiz: ({ c }) => [
      c("Mismarı nə ilə vururuq?", "Çəkiclə", ["Xətkeşlə", "İynə ilə"], "Çəkic zərbə alətidir."),
      c("Taxtanı nə ilə kəsirik?", "Mişarla", ["Karandaşla", "Fırça ilə"], "Mişarın iti dişləri var.", { v: "🌲" }),
      c("Texnologiya nə üçündür?", "Faydalı şeylər düzəltmək", ["Yalnız oyun oynamaq", "Heç nə etməmək"], "Çörək də, paltar da, ev də texnologiya ilə hazırlanır."),
      c("Elektrik burğusu ilə kim işləyir?", "Böyüklər", ["Körpələr", "Pişiklər"], "Elektrik alətləri uşaqlar üçün təhlükəlidir."),
      c("Paltarı kim tikir?", "Dərzi", ["Aşpaz", "Sürücü"], "Dərzi iynə, sap və tikiş maşını ilə işləyir.", { v: "👗" }),
    ],
  },
  "tex-3-kesici": {
    practice: ({ c, m }) => [
      c("Qayçını dostuna necə verirsən?", "Dəstəyi ona tərəf", ["Ucu ona tərəf", "Ataraq"], "Belə versən, heç kim əlini kəsməz.", { v: "✂️" }),
      c("İynəni harada saxlayırıq?", "İynə qabında", ["Ağzımızda", "Cibimizdə"], "İynə itsə, kiməsə bata bilər.", { v: "🧵" }),
      m("Nə ilə görürük?", [["kağız kəsmək", "qayçı"], ["parça tikmək", "iynə"], ["deşik açmaq", "biz"]], "Qayçı kəsici, iynə və biz deşici alətdir."),
      c("Dairə kəsəndə nəyi fırladırıq?", "Kağızı", ["Masanı", "Stulu"], "Qayçı yerində qalır, kağız yavaş-yavaş dönür.", { v: "⭕" }),
    ],
    quiz: ({ c, o }) => [
      c("Hansı hərəkət təhlükəlidir?", "Qayçı ilə qaçmaq", ["Masada oturub kəsmək", "Qayçını qutuya qoymaq"], "Yıxılsan, yaralana bilərsən."),
      c("Yapışqan gözə düşdü. Nə edək?", "Çoxlu su ilə yuyaq", ["Əllə ovuşduraq", "Gözləyək, quruyar"], "Dərhal su ilə yu və böyükləri çağır."),
      c("Hansı deşici alətdir?", "İynə", ["Xətkeş", "Fırça"], "İynənin ucu itidir."),
      o("İşin sırasını düz.", ["yapışqan yax", "yapışdır", "əllərini yu"], "Yapışqanla işin sonunda əllərimizi yuyuruq."),
      c("Biz ilə nəyin üstündə işləyirik?", "Taxta altlığın", ["Dizimizin", "Yatağın"], "Altlıq həm əli, həm masanı qoruyur."),
    ],
  },
  "tex-3-nisan": {
    practice: (b, r) => {
      const a = r.int(2, 9);
      return [
        parts(b, r),
        b.c(`Pərgarın ayaqlarını ${a} sm açıb dairə çəkdik. Dairənin radiusu neçədir?`, `${a} sm`, [`${a * 2} sm`, `${a + 1} sm`], "Pərgarın açılışı dairənin radiusuna bərabərdir.", { v: "{compass}", big: true }),
        b.o("Əvvəl nə, sonra nə?", ["ölç", "çək", "kəs"], "Əvvəlcə ölçüb nişanlayırıq, sonra kəsirik."),
        b.m("Nəyi nə ilə çəkirik?", [["dairə", "pərgar"], ["düz xətt", "xətkeş"], ["hazır fiqur", "trafaret"]], "Düzgün alət işi dəqiq edir."),
      ];
    },
    quiz: ({ c, n }, r) => {
      const a = r.int(2, 8);
      return [
        c("Bu alət nədir?", "Pərgar", ["Mişar", "Çəkic"], "Pərgarla dairə çəkirik.", { v: "{compass}", big: true }),
        c("Radius hansı məsafədir?", "Mərkəzdən kənara qədər", ["Dairənin ətrafı", "Vərəqin uzunluğu"], "Radius mərkəzi çevrə ilə birləşdirir.", { v: "{radius}", big: true }),
        n("Dairəni iki dəfə yarıya qatlayıb açdıq. Neçə hissə alındı?", 4, "Bir qat 2 hissə, iki qat 4 hissə verir."),
        n(`Dairənin radiusu ${a} sm-dir. Pərgarı neçə sm açaq?`, a, "Pərgarı radius qədər açırıq."),
        c("Nişanlama nə vaxt edilir?", "Kəsməzdən əvvəl", ["Kəsəndən sonra", "Yapışdırandan sonra"], "Xətt qayçıya yol göstərir.", { v: "✏️" }),
      ];
    },
  },
  // ---------- Məişət mədəniyyəti ----------
  "tex-3-meiset": {
    practice: ({ c, m, n }) => [
      n("Gündə ən azı neçə dəfə diş fırçalamaq lazımdır?", 2, "Səhər və yatmazdan əvvəl.", { v: "🦷" }),
      m("Nə ilə təmizləyirik?", [["dişlər", "diş fırçası"], ["əllər", "sabun"], ["döşəmə", "süpürgə"]], "Hər işin öz köməkçisi var."),
      c("Əlləri nə vaxt yuyuruq?", "Yeməkdən əvvəl", ["Yalnız bayramda", "Yalnız yayda"], "Yeməkdən əvvəl və gəzintidən sonra əlləri sabunla yuyuruq.", { v: "🧼" }),
      c("Çantanı nə vaxt hazırlasan, səhər tələsməzsən?", "Axşamdan", ["Zəng çalanda", "Dərsdən sonra"], "Axşamdan hazır olan çanta səhəri rahat edir.", { v: "🎒" }),
    ],
    quiz: ({ c }) => [
      c("Hansı iş özünəxidmətdir?", "Yatağını yığmaq", ["Televizora baxmaq", "Yatmaq"], "Öz işini özün görmək böyüməkdir.", { v: "🛏️" }),
      c("Əlimizi yumasaq, nə ola bilər?", "Xəstələnə bilərik", ["Boyumuz uzanar", "Heç nə"], "Mikroblar əldən ağıza keçir.", { v: "🦠" }),
      c("Corabı nə vaxt dəyişirik?", "Hər gün", ["Ayda bir dəfə", "İldə bir dəfə"], "Təmiz corab ayaqların sağlamlığıdır.", { v: "🧦" }),
      c("Hansı əşya yalnız özünün olmalıdır?", "Diş fırçası", ["Top", "Kitab"], "Başqasının diş fırçasından istifadə etmək olmaz."),
      c("Otağı yığışdırmaq niyə lazımdır?", "Təmiz və rahat olsun", ["Böyük olsun", "Soyuq olsun"], "Yığılmış otaqda hər şeyi asan tapırsan.", { v: "🧹" }),
    ],
  },
  "tex-3-bitki": {
    practice: ({ c, m }, r) => [
      c("Bitkilər havaya nə buraxır?", "Oksigen", ["Tüstü", "Toz"], "Oksigen nəfəs almaq üçün lazımdır.", { v: "🌳" }),
      m("Bitkidən nə alınır?", r.shuffle([["pambıq", "parça"], ["buğda", "çörək"], ["üzüm", "kişmiş"], ["şam ağacı", "taxta"]] as [string, string][]).slice(0, 3), "Bitkilər bizi yedirir, geyindirir və evlərimizi tikir."),
      m("Meyvəni qrupu ilə birləşdir.", [["🍐", "toxumlu"], ["🍒", "çəyirdəkli"], ["🍓", "giləmeyvə"]], "Armud toxumlu, gilas çəyirdəkli, çiyələk isə giləmeyvədir."),
      c("Meşədə tanımadığın giləmeyvə gördün. Nə edirsən?", "Dadmıram, böyüklərə göstərirəm", ["Bir az yeyirəm", "Dostuma verirəm"], "Bəzi giləmeyvələr zəhərlidir."),
    ],
    quiz: ({ c }) => [
      c("Hansı meyvənin çəyirdəyi var?", "Şaftalı", ["Alma", "Çiyələk"], "Şaftalının içində bir iri çəyirdək olur.", { v: "🍑" }),
      c("Parça üçün sap hansı bitkidən alınır?", "Pambıqdan", ["Kartofdan", "Xiyardan"], "Pambığın yumşaq lifindən sap əyirilir.", { v: "👕" }),
      c("Şəhərdə ağaclar nəyi azaldır?", "Tozu və səsi", ["Havanı", "Günəşi"], "Yarpaqlar tozu tutur, səsi udur.", { v: "🌲" }),
      c("Hansı tərəvəzdir?", "Yerkökü", ["Armud", "Gilas"], "Yerkökünün kökünü yeyirik."),
      c("Çobanyastığından nə hazırlayırlar?", "Çay", ["Şüşə", "Mismar"], "Çobanyastığı çayı dərman kimi də içilir.", { v: "🌼" }),
    ],
  },
  "tex-3-seher": {
    practice: ({ c, m, o }) => [
      c("Hansı süfrə düzgün düzülüb?", "{cover_good}", ["{cover_bad}"], "Çəngəl solda, bıçaq və qaşıq sağda olur."),
      m("Süfrədə yerini tap.", [["çəngəl", "solda"], ["bıçaq", "sağda"], ["boşqab", "ortada"]], "Çəngəl solda, bıçaq sağda, boşqab ortada."),
      o("Nahar üçün qabları aşağıdan yuxarı düz.", ["dayaz boşqab", "dərin boşqab", "şorba"], "Dərin boşqab dayazın üstünə qoyulur."),
      c("Kvadrat salfeti küncdən-küncə qatladıq. Nə alındı?", "Üçbucaq", ["Dairə", "Ulduz"], "Kvadratın yarısı üçbucaqdır.", { v: "◻️ → ❓" }),
    ],
    quiz: ({ c, n }, r) => {
      const a = r.int(3, 7);
      return [
        c("Çəngəl boşqabın hansı tərəfinə qoyulur?", "Soluna", ["Sağına", "Altına"], "Çəngəl solda olur."),
        c("Səhər yeməyi niyə vacibdir?", "Günə güc verir", ["Yuxu gətirir", "Vacib deyil"], "Yeyib çıxanda dərsdə diqqətli oluruq.", { v: "🍳" }),
        n(`Süfrədə ${a} nəfər olacaq. Hərəyə 1 çəngəl və 1 qaşıq lazımdır. Cəmi neçə əşya qoyaq?`, a * 2, `${a} çəngəl və ${a} qaşıq: ${a * 2}.`, { v: "🍴" }),
        c("Dərin boşqab nə üçündür?", "Şorba üçün", ["Çay üçün", "Salfet üçün"], "Dərin boşqabdan sulu yemək tökülmür.", { v: "🍲" }),
        c("Bıçağın ağzı hara baxır?", "Boşqaba tərəf", ["Qonşuya tərəf", "Yuxarıya"], "Belə daha təhlükəsizdir."),
      ];
    },
  },
  "tex-3-sam": {
    practice: ({ c, m }) => [
      c("Duz uzaqdadır. Nə edirsən?", "Xahiş edirəm, versinlər", ["Masanın üstündən dartınıram", "Qışqırıram"], "Nəzakətli xahiş hamının xoşuna gəlir.", { v: "🧂" }),
      c("Şam üçün hansı daha yaxşıdır?", "🥗", ["🍟", "🍰"], "Axşam yüngül yemək yaxşıdır."),
      m("Nə deyirik?", [["istəyəndə", "zəhmət olmasa"], ["alanda", "təşəkkür edirəm"], ["yeməkdən əvvəl", "nuş olsun"]], "Xoş sözlər süfrəni bəzəyir."),
      c("Şorba çox istidir. Nə edək?", "Gözləyək, soyusun", ["Bərkdən üfürək", "Tez içək"], "Üfürəndə şorba sıçraya bilər, isti yemək isə ağzı yandırar.", { v: "🍲" }),
    ],
    quiz: ({ c }) => [
      c("Ağzında yemək var, sənə sual verdilər. Nə edirsən?", "Əvvəlcə uduram", ["Dərhal danışıram", "Süfrədən qaçıram"], "Dolu ağızla danışmaq həm ədəbsizlik, həm də təhlükəlidir."),
      c("Şam yeməyini nə vaxt yeyirik?", "Yatmazdan 2–3 saat əvvəl", ["Yatanda", "Gecəyarısı"], "Yemək həzm olunmağa vaxt tapır.", { v: "🌙" }),
      c("Artıq qalan çörəyi nə edək?", "Saxlayıb sonra yeyək", ["Zibilə ataq", "Yerə ataq"], "Çörəkdə çox insanın əməyi var.", { v: "🍞" }),
      c("Yemək zamanı telefon harada olmalıdır?", "Süfrədən kənarda", ["Əlimizdə", "Boşqabda"], "Süfrədə bir-birimizlə vaxt keçiririk.", { v: "📵" }),
      c("Ümumi qabdan hansı tikəni götürürük?", "Bizə yaxın olanı", ["Ən uzaqdakını", "Hamısını"], "Qabı qarışdırıb seçmək nəzakətli deyil."),
    ],
  },
  // ---------- Plastilindən yapma işləri ----------
  "tex-3-ilbiz": {
    practice: (b) => [
      clay(b),
      b.n("4 bağın hər birini yarı böldük. Neçə ayaq alındı?", 8, "4 · 2 = 8.", { v: "{oct_star}", big: true }),
      b.o("İşin sırasını düz.", ["kürəcik yuvarla", "ayaqları yay", "başı bərkit"], "Əvvəlcə kürəciklər, sonra ayaqlar, sonda baş."),
      b.c("Ayaqdakı ağ nöqtələr nədir?", "Sormaclar", ["Gözlər", "Dişlər"], "Sormaclarla əşyalardan yapışır."),
    ],
    quiz: ({ c, n }, r) => {
      const k = r.int(2, 5);
      return [
        c("Bu heyvan harada yaşayır?", "Dənizdə", ["Meşədə", "Səhrada"], "Səkkizayaqlı ilbiz suda yaşayır.", { v: "🐙" }),
        n(`${k} səkkizayaqlı ilbiz düzəldirik. Neçə ayaq lazımdır?`, k * 8, `${k} · 8 = ${k * 8}.`),
        c("Kürəciyi necə düzəldirik?", "Ovcumuzda yuvarlayırıq", ["Qayçı ilə kəsirik", "Suya salırıq"], "Ovucların arasında dairəvi hərəkət edirik.", { v: "{clay_ball}", big: true }),
        c("Plastilinlə nəyin üstündə işləyirik?", "Altlığın", ["Xalçanın", "Yatağın"], "Altlıq masanı təmiz saxlayır."),
        c("Səkkizayaqlı ilbizin başqa adı nədir?", "Ahtapot", ["Tısbağa", "Delfin"], "İkisi də eyni heyvandır."),
      ];
    },
  },
  "tex-3-tank": {
    practice: (b) => [
      b.c("Bu hissə necə adlanır?", "Tırtıl", ["Qala", "Top"], "Tırtıl təkərlərin ətrafına dolanan lentdir.", { v: "{track}", big: true }),
      b.o("Modelin sırasını düz.", ["tırtıllar", "gövdə", "qala", "top"], "Aşağıdan yuxarı yığırıq."),
      b.c("Kürəciyi təkərə necə çeviririk?", "Yastılayırıq", ["Uzadırıq", "İsladırıq"], "Basanda yastı dairə alınır.", { v: "{clay_disc}", big: true }),
      b.m("Hissəni yeri ilə birləşdir.", [["tırtıl", "altda"], ["gövdə", "ortada"], ["qala", "üstdə"]], "Hər hissənin öz yeri var."),
    ],
    quiz: ({ c, n }) => [
      n("Tanka neçə tırtıl lazımdır?", 2, "Biri sağda, biri solda.", { v: "{tank}", big: true }),
      c("Tırtıl nəyə kömək edir?", "Palçıqda batmamağa", ["Uçmağa", "Üzməyə"], "Enli tırtıl yumşaq torpaqda batmır."),
      c("Topu hansı formadan düzəldirik?", "Nazik çubuqdan", ["Böyük kürəcikdən", "Yastı dairədən"], "Plastilini yayanda çubuq alınır."),
      c("Hansı maşın da tırtılla gedə bilər?", "Buldozer", ["Velosiped", "Avtobus"], "Buldozer yumşaq torpaqda işləyir."),
      c("Tankın qalası harada yerləşir?", "Gövdənin üstündə", ["Tırtılın altında", "Təkərin içində"], "Top qalaya bərkidilir."),
    ],
  },
  "tex-3-zebr": {
    practice: ({ c, m, o }) => [
      c("Zebrin zolaqları üçün hansı forma lazımdır?", "Nazik bağ", ["Böyük kürəcik", "Kub"], "Nazik yayılmış plastilin zolaq olur.", { v: "🦓" }),
      o("İşin sırasını düz.", ["gövdə və baş", "zolaqlar", "ayaqlar"], "Əvvəlcə böyük hissə, sonra kiçiklər."),
      m("Hansı plastilin lazımdır?", [["🐘", "boz"], ["🐸", "yaşıl"], ["🦊", "narıncı"]], "Rəngi heyvana görə seçirik."),
      c("Zebr kimin qohumudur?", "Atın", ["Pişiyin", "Balığın"], "Zebr zolaqlı vəhşi ata oxşayır.", { v: "🐴" }),
    ],
    quiz: ({ c, n }) => [
      c("Zebr harada yaşayır?", "Afrikada", ["Şimal qütbündə", "Dənizdə"], "Zebrlər Afrikanın düzənliklərində yaşayır.", { v: "🌍" }),
      n("Zebr üçün neçə ayaq düzəldirik?", 4, "2 ön və 2 arxa ayaq."),
      c("Ayaqlar çox nazik olsa, nə olar?", "Zebr yıxılar", ["Zebr qaçar", "Zebr böyüyər"], "Ayaqlar gövdəni saxlamalıdır."),
      c("Zebrin zolaqları nəyə bənzədilir?", "Barmaq izinə", ["Saata", "Buluda"], "Hər zebrin naxışı özünəməxsusdur."),
      c("Zebrə hansı iki rəng lazımdır?", "Ağ və qara", ["Göy və sarı", "Yaşıl və qırmızı"], "Gövdə ağ, zolaqlar qara plastilindən.", { v: "🦓" }),
    ],
  },
  // ---------- Aplikasiya işləri ----------
  "tex-3-cicek": {
    practice: ({ c, m, o }) => [
      m("Kağız elementi adı ilə birləşdir.", [["{ring}", "üzük"], ["{drop}", "ilgək"], ["{strip_heart}", "ürək"]], "Hamısı bir kağız zolaqdan düzəlir."),
      c("Üzük almaq üçün zolağın nəyini yapışdırırıq?", "İki ucunu", ["Ortasını", "Heç nəyini"], "Uclar birləşəndə halqa alınır.", { v: "{ring}", big: true }),
      o("İşin sırasını düz.", ["zolaqları kəs", "ilgək düzəlt", "çiçəyi yığ"], "Hissələr hazır olandan sonra çiçəyi yığırıq."),
      c("Çiçəyin gövdəsi üçün hansı rəngi götürək?", "Yaşıl", ["Qara", "Bənövşəyi"], "Təbiətdə gövdə və yarpaq çox vaxt yaşıl olur.", { v: "🌷" }),
    ],
    quiz: ({ c, n }, r) => {
      const k = r.int(2, 6);
      return [
        n(`Bir çiçəyə 6 ilgək lazımdır. ${k} çiçəyə neçə ilgək lazımdır?`, k * 6, `${k} · 6 = ${k * 6}.`, { v: "{strip_flower}", big: true }),
        c("Zolaqların eni necə olmalıdır?", "Eyni", ["Hər biri fərqli", "Fərqi yoxdur"], "Eyni enli zolaqlardan səliqəli çiçək alınır."),
        c("Bu element necə adlanır?", "İlgək", ["Kvadrat", "Ulduz"], "İlgək damcıya oxşayır.", { v: "{drop}", big: true }),
        c("Zolağı kəsməzdən əvvəl nə edirik?", "Xətkeşlə çəkirik", ["Yapışqan yaxırıq", "Bükürük"], "Xətt üzrə kəsəndə zolaq düz olur.", { v: "📏" }),
        c("Hissələri fona yapışdırıb düzəldilən şəkil nədir?", "Aplikasiya", ["Musiqi", "Origami"], "Aplikasiyada hissələr fona yapışdırılır."),
      ];
    },
  },
  "tex-3-panda": {
    practice: ({ c, m, o }) => [
      c("Panda əsasən nə yeyir?", "Bambuk", ["Balıq", "Pendir"], "Panda günün çox hissəsini bambuk yeməklə keçirir.", { v: "🐼" }),
      m("Silueti adı ilə birləşdir.", [["{sil_elephant}", "fil"], ["{sil_rabbit}", "dovşan"], ["{sil_duck}", "ördək"]], "Formaya baxıb heyvanı tanıyırıq."),
      o("İşin sırasını düz.", ["çək", "kəs", "yapışdır"], "Əvvəl kontur, sonra qayçı, sonda yapışqan."),
      c("Ağ fiqur hansı fonda daha aydın görünür?", "Qara", ["Ağ", "Açıq sarı"], "Ağ və qara bir-birini aydın göstərir.", { v: "🐼" }),
    ],
    quiz: ({ c }) => [
      c("Siluetdə nə görünür?", "Yalnız forma", ["Bütün rənglər", "Heyvanın səsi"], "Siluet bir rəngli təsvirdir.", { v: "{sil_cat}", big: true }),
      c("Panda hansı ölkədə yaşayır?", "Çində", ["Misirdə", "Azərbaycanda"], "Panda Çinin bambuk meşələrində yaşayır."),
      c("Pandaları niyə qoruyurlar?", "Sayları azdır", ["Çox qaçırlar", "Uça bilirlər"], "Nadir heyvanlara xüsusi qayğı lazımdır.", { v: "🐼" }),
      c("Fiqurun kənar xətti necə adlanır?", "Kontur", ["Radius", "Düyün"], "Kontur üzrə kəsirik.", { v: "✂️" }),
      c("Konturu niyə yavaş kəsirik?", "Səliqəli alınsın", ["Kağız uzansın", "Qayçı soyusun"], "Tələsəndə vacib hissə kəsilə bilər."),
    ],
  },
  "tex-3-simmetrik": {
    practice: (b, r) => [
      unfold(b, r),
      halfPairs(b, r),
      b.c("Hansı fiqur simmetrikdir?", "🦋", ["🐌", "🔑"], "Kəpənəyin iki yarısı eynidir."),
      b.o("İşin sırasını düz.", ["qatla", "yarısını çək", "kəs", "aç"], "Kağızı sonda açanda bütöv fiqur görünür."),
    ],
    quiz: ({ c, n }) => [
      c("Qat xəttini kəssək, nə olar?", "Fiqur iki yerə ayrılar", ["Fiqur böyüyər", "Heç nə dəyişməz"], "Qat xətti iki yarını birləşdirir."),
      c("Kəpənəyi iki eyni hissəyə bölən xətt nədir?", "Simmetriya oxu", ["Radius", "Tikiş"], "Bu xətt üzrə qatlayanda yarılar üst-üstə düşür.", { v: "🦋" }),
      n("Yarıya qatlanmış kağızda qıraqdan 1 deşik açdıq. Açanda neçə deşik olar?", 2, "Hər iki qatda bir deşik alınır.", { v: "📄" }),
      c("Bunu açsaq, nə alınar?", "Küknar", ["Balıq", "Top"], "Yarım küknar açılanda bütöv olur.", { v: "{half_tree}", big: true }),
      c("Kağızı yarıya qatlayıb niyə kəsirik?", "İki tərəf eyni olsun", ["Kağız qalınlaşsın", "Rəngi dəyişsin"], "Hər iki yarı birlikdə kəsilir."),
    ],
  },
  "tex-3-qar": {
    practice: ({ c, n, o }, r) => {
      const k = r.int(2, 5);
      return [
        n("Qar dənəciyinin adətən neçə guşəsi olur?", 6, "Buz kristalları altıguşəli böyüyür.", { v: "❄️" }),
        o("İşin sırasını düz.", ["kağızı qatla", "naxış kəs", "ehtiyatla aç"], "Nazik kağız cırılmasın deyə yavaş açırıq."),
        c("Hansı kağız daha yaxşıdır?", "Nazik salfet", ["Qalın karton", "Qutu qapağı"], "Nazik kağız qatlananda da asan kəsilir."),
        n(`${k} qar dənəciyinin cəmi neçə guşəsi var?`, k * 6, `${k} · 6 = ${k * 6}.`, { v: "❄️".repeat(k) }),
      ];
    },
    quiz: ({ c }) => [
      c("Qar dənəciyi nədən ibarətdir?", "Buzdan", ["Pambıqdan", "Kağızdan"], "O, kiçik buz kristalıdır.", { v: "❄️" }),
      c("Qar dənəciyi əlimizdə nə olur?", "Əriyir", ["Böyüyür", "Uçub gedir"], "Əlimiz isti olduğu üçün buz suya çevrilir.", { v: "💧" }),
      c("Kağızı niyə bir neçə dəfə qatlayırıq?", "Naxış təkrarlansın", ["Kağız islansın", "Rəngi dəyişsin"], "Bir kəsik hər qatda təkrar olunur."),
      c("Hər qar dənəciyinin naxışı necədir?", "Fərqli", ["Tam eyni", "Naxışı olmur"], "Sən də hər dəfə başqa naxış kəsə bilərsən."),
      c("Kəsəndən sonra kağız qırıntılarını nə edirik?", "Yığışdırırıq", ["Yerdə qoyuruq", "Dostumuza atırıq"], "İş yeri həmişə təmiz qalmalıdır.", { v: "🧹" }),
    ],
  },
  "tex-3-kopek": {
    practice: ({ c, m, n, o }, r) => {
      const k = r.int(2, 6);
      return [
        m("Köpəyin hissəsini forması ilə birləşdir.", [["baş", "dairə"], ["gövdə", "yarımdairə"], ["tüklər", "nazik zolaqlar"]], "Köpəyimiz sadə fiqurlardan yığılıb."),
        n(`${k} dairənin hər birini yarı kəsdik. Neçə yarımdairə alındı?`, k * 2, `${k} · 2 = ${k * 2}.`, { v: "{dog_parts}", big: true }),
        o("Yapışdırma sırasını düz.", ["gövdə", "baş", "qulaqlar"], "Böyük hissədən kiçiyə doğru gedirik."),
        c("Dairəni nə ilə çəkirik?", "{compass}", ["📏", "🔨"], "Dairə üçün pərgar lazımdır."),
      ];
    },
    quiz: ({ c }) => [
      c("Köpəyin başı hansı fiqurdur?", "Dairə", ["Üçbucaq", "Kvadrat"], "Şəklə diqqətlə bax.", { v: "{dog}", big: true }),
      c("Yarımdairəni necə alırıq?", "Dairəni ortadan kəsirik", ["Kvadratı bükürük", "İki dairə yapışdırırıq"], "Dairənin yarısı yarımdairədir."),
      c("Köpəyin gözlərini nə ilə çəkirik?", "Flomasterlə", ["Qayçı ilə", "Yapışqanla"], "Kiçik hissələri çəkmək daha asandır.", { v: "🐶" }),
      c("Dörd bərabər tərəfi olan fiqur hansıdır?", "Kvadrat", ["Dairə", "Yarımdairə"], "Dairənin isə tərəfi yoxdur."),
      c("Ev aplikasiyasının damı üçün hansı fiqur yaraşır?", "Üçbucaq", ["Dairə", "Ürək"], "Üçbucaq dam kimi görünür.", { v: "🏠" }),
    ],
  },
  // ---------- Mozaika işləri ----------
  "tex-3-bayraq": {
    practice: ({ c, m, n, o }) => [
      o("Bayrağın zolaqlarını yuxarıdan aşağı düz.", ["mavi", "qırmızı", "yaşıl"], "Mavi yuxarıda, qırmızı ortada, yaşıl aşağıdadır."),
      n("Bayrağımızdakı ulduzun neçə guşəsi var?", 8, "Ulduzumuz səkkizguşəlidir.", { v: "{flag}", big: true }),
      m("Bayraqda yerini tap.", [["mavi", "yuxarıda"], ["qırmızı", "ortada"], ["yaşıl", "aşağıda"]], "Bayrağın rənglərini həmişə bu sıra ilə düzürük."),
      c("Kağız dairəcikləri nə ilə tez kəsmək olar?", "Deşikaçanla", ["Xətkeşlə", "Karandaşla"], "Deşikaçan eyni ölçülü dairəciklər verir."),
    ],
    quiz: ({ c, n }) => [
      c("Mozaika nədir?", "Kiçik hissələrdən yığılan şəkil", ["Bükülmüş kağız", "Tikilmiş parça"], "Hissələr yan-yana düzülür.", { v: "{flag_dots}", big: true }),
      n("Bayrağımızda neçə zolaq var?", 3, "Mavi, qırmızı, yaşıl."),
      c("Aypara və ulduz hansı rəngdədir?", "Ağ", ["Sarı", "Qara"], "Onlar qırmızı zolağın ortasındadır."),
      c("Yapışqanı necə yaxırıq?", "Zolaq-zolaq", ["Bütün vərəqə birdən", "Dairəciklərin üstünə tökürük"], "Hissə-hissə yaxanda yapışqan qurumur.", { v: "🧴" }),
      c("Bayrağa necə yanaşırıq?", "Hörmətlə", ["Oyuncaq kimi", "Fikir vermirik"], "Bayraq dövlətimizin rəmzidir."),
    ],
  },
  "tex-3-xari": {
    practice: ({ c, m, o }) => [
      c("Xarıbülbül hansı şəhərin rəmzidir?", "Şuşanın", ["Sumqayıtın", "Lənkəranın"], "Xarıbülbül Qarabağ dağlarında bitir.", { v: "{xari}", big: true }),
      o("İşin sırasını düz.", ["konturu çək", "kürəcik yuvarla", "yerinə düz"], "Kontur kürəciklərə yer göstərir."),
      c("Kiçik kürəcik üçün əvvəlcə nə yayırıq?", "Nazik bağ", ["Böyük lövhə", "Kub"], "Bağı doğrayanda bərabər hissələr alınır.", { v: "{clay_rope}", big: true }),
      m("Çiçəyi rəngi ilə birləşdir.", [["🌻", "sarı"], ["🌹", "qırmızı"], ["{xari}", "bənövşəyi"]], "Rəngi çiçəyin özünə baxıb seçirik."),
    ],
    quiz: ({ c }, r) => {
      const [a, b] = [r.int(6, 9), r.int(3, 5)];
      return [
        c("Bu çiçək nəyə oxşayır?", "Bülbülə", ["Balığa", "Pişiyə"], "Adı da buradan yaranıb.", { v: "{xari}", big: true }),
        c("Təbiətdə xarıbülbül görsən, nə edərsən?", "Baxaram, dərmərəm", ["Dərib evə apararam", "Ayaqlayaram"], "Nadir çiçəkləri qorumaq lazımdır."),
        c(`Bağı ${a} hissəyə doğradıq. ${b} belə bağdan neçə kürəcik alınar?`, a * b, [a * b + a, a * b - b], `${b} · ${a} = ${a * b}.`, { v: "🟣" }),
        c("Kürəcikləri necə düzürük?", "Bir-birinə yaxın", ["Uzaq-uzaq", "Üst-üstə"], "Araları boş qalmasa, şəkil aydın görünür."),
        c("Mozaika üçün kürəciklər necə olmalıdır?", "Eyni ölçüdə", ["Biri çox böyük", "Yaş"], "Eyni ölçülü hissələr səliqəli görünür."),
      ];
    },
  },
  "tex-3-tovuz": {
    practice: ({ c, m, o }) => [
      c("Muncuqları işdən əvvəl necə ayırırıq?", "Rənglərinə görə", ["Dadına görə", "Səsinə görə"], "Lazım olan rəngi tez tapırıq.", { v: "🔵 🟢 🟡" }),
      o("İşin sırasını düz.", ["quşu çək", "yapışqan yax", "muncuq düz"], "Muncuq təzə yapışqana möhkəm yapışır."),
      c("Yapışqanı niyə hissə-hissə yaxırıq?", "Qurumasın", ["Soyumasın", "Rəngi dəyişsin"], "Quru yapışqana muncuq yapışmır."),
      m("Nədən mozaika düzəldirik?", [["bayraq", "rəngli kağız"], ["tovuzquşu", "muncuq"], ["quzu", "pambıqlı çöp"]], "Mozaika üçün çox material yarayır."),
    ],
    quiz: ({ c, n }, r) => {
      const [a, b] = [r.int(4, 9), r.int(3, 6)];
      return [
        c("Tovuzquşunun ən gözəl yeri haradır?", "Quyruğu", ["Dırnağı", "Dimdiyi"], "O, quyruğunu yelpik kimi açır.", { v: "🦚" }),
        n(`Bir lələyə ${a} muncuq lazımdır. ${b} lələyə neçə muncuq lazımdır?`, a * b, `${b} · ${a} = ${a * b}.`),
        c("Muncuqla nə etmək olmaz?", "Ağıza salmaq", ["Sapa düzmək", "Rəngə görə ayırmaq"], "Kiçik əşyanı udmaq təhlükəlidir."),
        c("Quyruğunu yelpik kimi açan hansıdır?", "Erkək tovuzquşu", ["Yumurta", "Bala tovuzquşu"], "Erkəyin quyruğu uzun və rəngarəngdir."),
        c("Muncuqları düzməyə haradan başlayırıq?", "Mərkəzdən", ["Masadan", "Vərəqin arxasından"], "Sonra kənara doğru gedirik."),
      ];
    },
  },
  "tex-3-quzu": {
    practice: ({ c, m, o }) => [
      c("Pambıq quzunun nəyinə oxşayır?", "Yununa", ["Gözünə", "Dırnağına"], "Yun da, pambıq da ağ və yumşaqdır.", { v: "🐑" }),
      m("Balası kimdir?", [["qoyun", "quzu"], ["inək", "buzov"], ["toyuq", "cücə"]], "Hər balanın öz adı var."),
      o("İşin sırasını düz.", ["pambığı kəs", "yapışqan yax", "pambığı düz", "üzünü çək"], "Üzünü sonda flomasterlə çəkirik."),
      c("Cücə mozaikası üçün pambığı hansı rəngə boyayaq?", "Sarı", ["Göy", "Qara"], "Balaca cücələr çox vaxt sarı olur.", { v: "🐥" }),
    ],
    quiz: ({ c, n }, r) => {
      const k = r.int(6, 12);
      return [
        n(`Hər çöpün 2 pambıq ucu var. ${k} çöpdən neçə pambıq uc alınar?`, k * 2, `${k} · 2 = ${k * 2}.`),
        c("Qoyundan bizə nə gəlir?", "Yun", ["Yumurta", "Bal"], "Yundan isti corab və jaket toxunur.", { v: "🐑" }),
        c("Yun kimi görünsün deyə pambığı necə düzürük?", "Sıx", ["Çox seyrək", "Bir dənə"], "Sıx düzəndə quzu yumşaq görünür."),
        c("Pambıqlı çöplə nə etmək olmaz?", "Qulağa soxmaq", ["Mozaika yığmaq", "Boya çəkmək"], "Qulağı zədələyə bilər."),
        c("Quzunun dırnaqlarını nə ilə çəkirik?", "Qara flomasterlə", ["Yapışqanla", "Xətkeşlə"], "Kiçik detalları flomasterlə tamamlayırıq."),
      ];
    },
  },
  // ---------- Kağızqatlama ----------
  "tex-3-firlangic": {
    practice: ({ c, o, m }) => [
      c("Fırlanğıcı nə fırladır?", "Külək", ["Günəş işığı", "Musiqi"], "Hava qanadlara dəyib onları itələyir.", { v: "{pinwheel}", big: true }),
      o("İşin sırasını düz.", ["qatla", "kəs", "ucları ortaya gətir", "çöpə bərkit"], "Çöpə bərkidəndən sonra fırlanğıc hazırdır."),
      c("Kəsəndə harada dayanırıq?", "Mərkəzə çatmamış", ["Mərkəzi kəsəndən sonra", "Heç dayanmırıq"], "Mərkəz kəsilsə, kağız parçalanar.", { v: "{pin_cut}", big: true }),
      m("Nə ilə hərəkət edir?", [["{pinwheel}", "külək"], ["🚲", "ayaqlarımız"], ["🚗", "mühərrik"]], "Hər hərəkətə güc lazımdır."),
    ],
    quiz: ({ c, n }) => [
      n("Kağız fırlanğıcın neçə qanadı var?", 4, "Kvadratın hər küncündən bir qanad alınır.", { v: "{pinwheel}", big: true }),
      c("Fırlanğıc üçün hansı kağız lazımdır?", "Kvadrat", ["Dairə", "Üçbucaq"], "Kvadratın qanadları eyni olur."),
      c("Külək yoxdursa, onu necə fırladaq?", "Üfürək və ya qaçaq", ["Gözləyək, böyüsün", "İsladaq"], "Qaçanda hava qanadlara dəyir.", { v: "🏃" }),
      c("Külək turbini nə verir?", "Elektrik", ["Su", "Kağız"], "Külək böyük qanadları fırladır və elektrik alınır.", { v: "💡" }),
      c("İynə ilə işləyəndə kim yanımızda olmalıdır?", "Böyüklər", ["Heç kim", "Pişik"], "İynə itidir, birlikdə daha təhlükəsizdir."),
    ],
  },
  "tex-3-cerciva": {
    practice: ({ c, m, n, o }, r) => {
      const k = r.int(5, 12);
      return [
        c("Bu hissə necə adlanır?", "Modul", ["Radius", "Tırtıl"], "Çoxlu eyni moduldan böyük fiqur yığılır.", { v: "{module}", big: true }),
        n(`${k} qırmızı və ${k} ağ modul düzdük. Cəmi neçə modul oldu?`, k * 2, `${k} + ${k} = ${k * 2}.`),
        o("Növbəti addımları düz.", ["kağızı qatla", "modul düzəlt", "modulları birləşdir"], "Kiçik hissələrdən böyük iş yaranır."),
        m("Nədən yığılır?", [["divar", "kərpic"], ["çərçivə", "modul"], ["boyunbağı", "muncuq"]], "Böyük şeylər kiçik hissələrdən yaranır."),
      ];
    },
    quiz: ({ c, n }) => [
      n("24 qırmızı və 24 ağ modul. Cəmi neçədir?", 48, "24 + 24 = 48.", { v: "{heart_frame}", big: true }),
      c("Modullar bir-birinə necə birləşir?", "Küncü cibə taxırıq", ["Mismarla vururuq", "Suda isladırıq"], "Hər modulun iki küncü və iki cibi var."),
      c("Çərçivənin forması nədir?", "Ürək", ["Ulduz", "Kub"], "Modulları ürək kimi əyirik."),
      c("Modulların ölçüsü necə olmalıdır?", "Eyni", ["Fərqli", "Çox böyük"], "Eyni modullar bir-birinə rahat keçir."),
      c("Çərçivənin içinə nə qoyuruq?", "Şəkil", ["Şorba", "Ayaqqabı"], "Sevdiyin şəkli bəzəyə bilərsən.", { v: "🖼️" }),
    ],
  },
  "tex-3-mamont": {
    practice: ({ c, m, o }) => [
      c("Mamont kimin qohumudur?", "🐘", ["🐎", "🐈"], "Mamont filin qədim qohumu idi.", { v: "{mammoth}", big: true }),
      o("İşin sırasını düz.", ["qatla", "kəs", "gözünü çək"], "Göz ən sonda çəkilir."),
      c("Kvadratı küncdən-küncə qatladıq. Nə alındı?", "Üçbucaq", ["Dairə", "Kub"], "Origamidə ilk addım çox vaxt belə olur.", { v: "◻️" }),
      m("Bədən hissəsini işi ilə birləşdir.", [["xortum", "su götürür"], ["tük", "isti saxlayır"], ["ayaq", "yeridir"]], "Uzun tük mamontu soyuqdan qoruyurdu."),
    ],
    quiz: ({ c }) => [
      c("Mamontlar indi yaşayırmı?", "Xeyr, nəsli kəsilib", ["Bəli, meşədə", "Bəli, dənizdə"], "Onların sümüklərini torpaqda tapırlar."),
      c("Mamontun tükü niyə uzun idi?", "Soyuqdan qorunurdu", ["Uçmaq üçün", "Üzmək üçün"], "Mamontlar soyuq yerlərdə yaşayırdı.", { v: "❄️" }),
      c("Kağızqatlama sənəti necə adlanır?", "Origami", ["Mozaika", "Natürmort"], "Origamidə kağızı qatlayıb fiqur düzəldirik."),
      c("Qat xəttini niyə sığallayırıq?", "Düz və aydın olsun", ["İslansın", "Rənglənsin"], "Aydın qat növbəti addımı asanlaşdırır."),
      c("Bu fiqurun uzun burnu necə adlanır?", "Xortum", ["Dimdik", "Buynuz"], "Fil kimi mamontun da xortumu vardı.", { v: "{mammoth}", big: true }),
    ],
  },
  // ---------- İpliklə iş ----------
  "tex-3-tikis": {
    practice: ({ c, m, o }) => [
      m("Tikişi adı ilə birləşdir.", [["{stitch_edge}", "kənar tikişi"], ["{stitch_loop}", "ilgək tikişi"]], "Kənar tikişi çəpdir, ilgək tikişinin isə qıraqda düz xətti var."),
      o("İşin sırasını düz.", ["sapı iynəyə tax", "tik", "düyün vur"], "Düyün tikişi sökülməkdən qoruyur."),
      c("Çox uzun sap götürsək, nə olar?", "Dolaşar", ["Qısalar", "Rəngi dəyişər"], "Qısa sapla tikmək daha rahatdır.", { v: "🧵" }),
      c("Kənar tikişində sap necə keçir?", "Çəp-çəp", ["Dairəvi", "Heç keçmir"], "Sap parçanın qırağından aşır.", { v: "{stitch_edge}", big: true }),
    ],
    quiz: ({ c }) => [
      c("Parçanın qırağını niyə tikirik?", "Sökülməsin", ["Uzansın", "İslansın"], "Tikilməyən qıraqdan saplar çıxır."),
      c("Bu hansı tikişdir?", "İlgək tikişi", ["Kənar tikişi", "Origami"], "Sap ilgək yaradır və qıraqda düz xətt qalır.", { v: "{stitch_loop}", big: true }),
      c("Tikişlərin arası necə olmalıdır?", "Eyni", ["Hər biri fərqli", "Çox uzaq"], "Bərabər tikiş həm gözəl, həm möhkəm olur."),
      c("İşi bitirdik. İynəni hara qoyuruq?", "İynə qabına", ["Stulun üstünə", "Yerə"], "Beləcə heç kimə batmaz."),
      c("Düymə köynəkdən düşüb. Nə edək?", "Yenidən tikək", ["Köynəyi ataq", "Kağızla yapışdıraq"], "Düymə tikmək çox faydalı bacarıqdır.", { v: "👕" }),
    ],
  },
  "tex-3-aslan": {
    practice: ({ c, m, o }) => [
      c("Yun ipdən aslanın nəyini düzəldirik?", "Yalını", ["Gözünü", "Dırnağını"], "Yumşaq ip yala çox oxşayır.", { v: "🦁" }),
      o("Topanın sırasını düz.", ["ipi dola", "möhkəm bağla", "ilgəkləri kəs", "uclarını aç"], "Bağlamadan kəssək, ip dağılar."),
      m("Hissəni materialı ilə birləşdir.", [["yal", "yun ip"], ["gövdə", "karton"], ["göz", "flomaster"]], "Bir oyuncaqda bir neçə material birləşir."),
      c("Topa daha sıx olsun deyə nə edək?", "İpi çox dolayaq", ["İpi az dolayaq", "İpi isladaq"], "Çox dolaq sıx topa deməkdir.", { v: "{pompon}", big: true }),
    ],
    quiz: ({ c, n }, r) => {
      const k = r.int(2, 6);
      return [
        c("İpi nəyə dolayırıq?", "Əlimizə", ["Boynumuza", "Lampaya"], "İpi boyuna dolamaq çox təhlükəlidir!", { v: "🧶" }),
        c("Kimin başında sıx yal olur?", "Erkək aslanın", ["Dovşanın", "Qurbağanın"], "Dişi aslanın yalı olmur."),
        n(`İpi ${k * 10} dəfə doladıq, 80 dəfə lazımdır. Neçə dolaq qalıb?`, 80 - k * 10, `80 − ${k * 10} = ${80 - k * 10}.`),
        c("İlgəkləri kəsməzdən əvvəl nə edirik?", "Möhkəm bağlayırıq", ["Rəngləyirik", "Yuyuruq"], "Bağlanmayan ip dağılır.", { v: "{pompon}", big: true }),
        c("Yun ip hansı heyvandan alınır?", "🐑", ["🦁", "🐟"], "Qoyunun yunu qırxılır və ip əyirilir."),
      ];
    },
  },
  "tex-3-ayi": {
    practice: ({ c, m, n, o }) => [
      n("Ayı balası neçə hissədən yığılır?", 5, "Başla birlikdə gövdə və 4 pəncə.", { v: "{bear_parts}", big: true }),
      c("Sapı çəkəndə nə olur?", "Pəncələr tərpənir", ["Ayı danışır", "Rəngi dəyişir"], "Sap pəncələri çəkir.", { v: "{bear_toy}", big: true }),
      o("İşin sırasını düz.", ["hissələri kəs", "deşik aç", "sapla bağla"], "Deşiklər sap üçün lazımdır."),
      m("Hansı hissə hərəkətlidir?", [["saat", "əqrəb"], ["velosiped", "təkər"], ["qayçı", "tiyə"]], "Hərəkətli hissələr əşyanı işlədir."),
    ],
    quiz: ({ c, n }, r) => {
      const k = r.int(2, 5);
      return [
        c("Pəncələri niyə möhkəm yapışdırmırıq?", "Tərpənsinlər deyə", ["Düşsünlər deyə", "Yapışqan yoxdur"], "Hərəkətli detal sərbəst dönməlidir.", { v: "{bear_toy}", big: true }),
        n(`${k} ayı balası üçün neçə pəncə kəsməliyik?`, k * 4, `${k} · 4 = ${k * 4}.`, { v: "🧸" }),
        c("Pəncələr eyni ölçüdə olsun deyə nədən istifadə edirik?", "Ülgüdən", ["Yapışqandan", "Muncuqdan"], "Ülgü ilə eyni fiquru bir neçə dəfə çəkmək olar."),
        c("Hissələri hansı materialdan kəsirik?", "Kartondan", ["Salfetdən", "Pambıqdan"], "Karton möhkəmdir, bükülmür."),
        c("Kartonda deşiyi nə ilə açırıq?", "Biz ilə, böyüklərlə birgə", ["Dişimizlə", "Karandaşın arxası ilə"], "Biz itidir, onunla tək işləmə."),
      ];
    },
  },
  // ---------- Texnoloji maşınlar və nəqliyyat vasitələri ----------
  "tex-3-neqliyyat": {
    practice: ({ c, m }) => [
      c("Metro qatarı əsasən harada gedir?", "Yerin altında", ["Suda", "Havada"], "Metro yeraltı nəqliyyatdır.", { v: "🚇" }),
      m("Maşını işi ilə birləşdir.", [["avtobus", "sərnişin daşıyır"], ["yük maşını", "yük daşıyır"], ["dəzgah", "detal hazırlayır"]], "Hər maşının öz işi var."),
      c("Yolu hansı işıqda keçirik?", "🟢", ["🔴", "🟡"], "Yaşıl işıqda da əvvəlcə sola və sağa bax.", { v: "🚦" }),
      c("Qatar nəyin üstü ilə gedir?", "Relslərin", ["Qumun", "Buludun"], "Relslər qatara yol göstərir.", { v: "🚆" }),
    ],
    quiz: ({ c }) => [
      c("Maşın nə üçündür?", "İşi yüngülləşdirmək", ["İşi çətinləşdirmək", "Yalnız bəzək"], "Maşın insanın köməkçisidir.", { v: "⚙️" }),
      c("Hansı yerüstü nəqliyyatdır?", "Avtobus", ["Gəmi", "Təyyarə"], "Avtobus yolla gedir."),
      c("Zavodda detal kəsən maşın necə adlanır?", "Dəzgah", ["Metro", "Yelkənli"], "Dəzgah eyni işi tez və dəqiq görür.", { v: "🏭" }),
      c("Avtomobildə nə taxırıq?", "Təhlükəsizlik kəməri", ["Qanad", "Yelkən"], "Kəmər bizi qoruyur.", { v: "🚗" }),
      c("Yolu haradan keçirik?", "Piyada keçidindən", ["İstədiyimiz yerdən", "Dönmə yerindən qaçaraq"], "Keçiddə sürücülər bizi görür.", { v: "🚸" }),
    ],
  },
  "tex-3-havasu": {
    practice: ({ c, m }, r) => [
      m("Harada hərəkət edir?", [["təyyarə", "havada"], ["gəmi", "suda"], ["avtobus", "yolda"]], "Nəqliyyat yerdə, suda və havada olur."),
      m("Maşını işi ilə birləşdir.", r.shuffle([["kran", "yük qaldırır"], ["ekskavator", "torpaq qazır"], ["eskalator", "insan daşıyır"], ["tanker", "neft daşıyır"]] as [string, string][]).slice(0, 3), "Bu maşınlar ağır işləri asanlaşdırır."),
      c("Hava şarını nə qaldırır?", "İsti hava", ["Soyuq su", "Qum"], "İsti hava soyuqdan yüngüldür.", { v: "🎈" }),
      c("Bu maşın nə edir?", "Torpaq qazır", ["Uçur", "Paltar yuyur"], "Bu, ekskavatordur.", { v: "{digger}", big: true }),
    ],
    quiz: ({ c }) => [
      c("Tanker nə daşıyır?", "Neft", ["Yalnız sərnişin", "Qar"], "Tanker maye yük daşıyan gəmidir.", { v: "🚢" }),
      c("Hansı hava nəqliyyatıdır?", "Vertolyot", ["Qatar", "Qayıq"], "Vertolyot pərləri ilə uçur."),
      c("Yelkənlini nə hərəkət etdirir?", "Külək", ["Buz", "İşıq"], "Külək yelkəni itələyir.", { v: "⛵" }),
      c("Tikintidə ağır yükü yuxarı nə qaldırır?", "Qaldırıcı kran", ["Tozsoran", "Velosiped"], "Kran ağır yükləri hündürə qaldırır."),
      c("Gəminin forması nəyə oxşayır?", "Balığa", ["Kuba", "Ulduza"], "Uzunsov forma suyu asan yarır.", { v: "🌊" }),
    ],
  },
  "tex-3-avadanliq": {
    practice: ({ c, m }) => [
      m("Köməkçini işi ilə birləşdir.", [["{fridge}", "yeməyi qoruyur"], ["{vacuum}", "tozu yığır"], ["{washer}", "paltarı yuyur"]], "Bu maşınlar ev işini asanlaşdırır."),
      c("Elektrik cihazına necə toxunmaq olmaz?", "Yaş əllə", ["Quru əllə", "Böyüklərin yanında"], "Su cərəyanı keçirir, bu çox təhlükəlidir.", { v: "🔌" }),
      c("Ştekeri necə çıxarırıq?", "Özündən tutub", ["Naqildən dartıb", "Ayağımızla"], "Naqili dartsaq, qırıla bilər."),
      c("Hansı elektron maşındır?", "💻", ["🔨", "🪑"], "Noutbuk məlumatla işləyir."),
    ],
    quiz: ({ c }) => [
      c("Yemək yayda xarab olmasın deyə hara qoyuruq?", "Soyuducuya", ["Pəncərəyə", "Paltaryuyana"], "Soyuqda yemək uzun müddət qalır."),
      c("Bu cihaz nə edir?", "Tozu yığır", ["Yemək bişirir", "Hesablayır"], "Bu, tozsorandır.", { v: "{vacuum}", big: true }),
      c("Kompüter sözünün mənası nədir?", "Hesablayıcı", ["Soyuducu", "Uçan"], "İlk kompüterlər hesablamaq üçün yaradılıb.", { v: "🖥️" }),
      c("Otaqdan çıxanda işığı nə edirik?", "Söndürürük", ["Açıq qoyuruq", "Örtürük"], "Belə elektrik enerjisinə qənaət edirik.", { v: "💡" }),
      c("Cihazdan tüstü çıxır. Nə edirsən?", "Uzaqlaşıb böyükləri çağırıram", ["Su tökürəm", "Özüm açıb baxıram"], "Elektrik cihazına su tökmək olmaz."),
    ],
  },
};
