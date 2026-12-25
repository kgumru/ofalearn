import type { Builders, Rng } from "../../utils/questions.ts";
import type { Set2 } from "./questions.ts";

const MIX = [["sarı", "göy", "Yaşıl"], ["sarı", "qırmızı", "Narıncı"], ["qırmızı", "göy", "Bənövşəyi"]] as const;
const mixing = ({ c }: Builders, r: Rng) => {
  const [a, b, right] = MIX[r.int(0, 2)];
  return c(`Boyaları qarışdır: ${a} + ${b} = ?`, right, MIX.map((x) => x[2]).filter((x) => x !== right), `${a} və ${b} boyadan ${right.toLocaleLowerCase("az")} alınır.`, { v: "🎨" });
};
/** What comes next in a pattern of two or three repeated figures */
const pattern = ({ c }: Builders, r: Rng) => {
  const set = r.shuffle(["🔴", "🔵", "🟡", "🟢"]).slice(0, 3), k = r.int(2, 3), n = k === 2 ? 5 : r.int(4, 5);
  const at = (i: number) => set[i % k];
  return c("Ornamenti davam etdir. Növbəti nədir?", at(n), set.filter((x) => x !== at(n)), "Əvvəlcə təkrarlanan hissəni tap. Bu, rəng ritmidir.", { v: `${Array.from({ length: n }, (_, i) => at(i)).join("")}❓` });
};
const SHADOWS = [["{sil_cat}", "Pişik"], ["{sil_fish}", "Balıq"], ["{sil_rabbit}", "Dovşan"], ["{sil_duck}", "Ördək"], ["{sil_elephant}", "Fil"], ["{sil_butterfly}", "Kəpənək"]] as const;
const shadow = ({ c }: Builders, r: Rng) => {
  const s = r.shuffle(SHADOWS).slice(0, 4);
  return c("Bu siluet kimindir?", s[0][1], s.slice(1).map((x) => x[1]), "Siluetdə yalnız forma görünür, amma o da bəs edir.", { v: s[0][0], big: true });
};
const shadowPairs = ({ m }: Builders, r: Rng) => m("Silueti adı ilə birləşdir.", r.shuffle(SHADOWS).slice(0, 4).map(([v, name]): [string, string] => [v, name]), "Hər canlını formasından tanıdın!");
const KNOTS = ({ n }: Builders, r: Rng) => {
  const a = r.int(4, 9), b = r.int(3, 6);
  return n(`Naxışın bir sırasında ${a} ilmə var. ${b} belə sırada neçə ilmə olar?`, a * b, `${a} · ${b} = ${a * b}.`, { v: "🧶" });
};

/** Exercises and tests of the Təsviri incəsənət lessons in incesenet.ts */
export const ART_QUESTIONS: Record<string, Set2> = {
  // ---------- Təbiətin emalatxanasında ----------
  "inc-3-reng": {
    practice: (b, r) => [
      mixing(b, r),
      b.m("Rəngləri qarışdır.", [["sarı + göy", "yaşıl"], ["sarı + qırmızı", "narıncı"], ["qırmızı + göy", "bənövşəyi"]], "İki əsas rəngdən bir qarışıq rəng alınır."),
      b.c("Hansı əsas rəngdir?", "Qırmızı", ["Yaşıl", "Narıncı"], "Əsas rənglər sarı, qırmızı və göydür."),
      b.c("Çəhrayı almaq üçün qırmızıya nə qataq?", "Ağ", ["Qara", "Göy"], "Ağ boya rəngi açır.", { v: "🌸" }),
    ],
    quiz: ({ c, n }) => [
      n("Neçə əsas rəng var?", 3, "Sarı, qırmızı və göy.", { v: "🎨" }),
      c("Yaşıl almaq üçün hansı rəngləri qarışdıraq?", "Sarı və göy", ["Sarı və qırmızı", "Qırmızı və göy"], "Sarı və göydən yaşıl alınır.", { v: "🟢" }),
      c("Hansı qarışıq rəngdir?", "Bənövşəyi", ["Sarı", "Göy"], "Bənövşəyi qırmızı və göydən yaranır."),
      c("Göy boyanı tündləşdirmək üçün nə qatırıq?", "Bir az qara", ["Çoxlu ağ", "Çoxlu sarı"], "Qara rəngi tündləşdirir, ağ isə açır.", { v: "🔵" }),
      c("Rəssam rəngləri ən çox nədən öyrənir?", "Təbiətdən", ["Saatdan", "Hesab maşınından"], "Çiçəklər, quşlar və səma rənglərlə doludur.", { v: "🦋" }),
    ],
  },
  "inc-3-agqara": {
    practice: ({ c, m }) => [
      m("Canlını rəngi ilə birləşdir.", [["qu quşu", "ağ"], ["qarğa", "qara"], ["zebr", "ağ-qara"]], "Təbiət bəzən hər iki rəngi yan-yana qoyur."),
      c("Hansı adətən ağ olur?", "Pambıq", ["Kömür", "Qarğa"], "Kömür və qarğa qaradır.", { v: "⬜" }),
      c("Ağ və qaranı qarışdırsaq, hansı rəng alınar?", "Boz", ["Yaşıl", "Narıncı"], "Boz rəng sakit görünür.", { v: "⬜ + ⬛" }),
      m("Rəngi əhvalla birləşdir.", [["ağ", "incə, yüngül"], ["qara", "sərt, sirli"], ["boz", "sakit"]], "Hər rəng rəsmə öz əhvalını gətirir."),
    ],
    quiz: ({ c }) => [
      c("Hansı heyvanda ağ və qara yan-yanadır?", "Panda", ["Tülkü", "Timsah"], "Zebr və pinqvin də belədir."),
      c("Qar dənəsi hansı kağızda daha yaxşı görünər?", "Qara", ["Ağ", "Açıq mavi"], "Ağ ləkə tünd fonda seçilir.", { v: "❄️" }),
      c("Rəsmdə qara çox olanda o necə görünür?", "Sərt və sirli", ["Çox yüngül", "Şəffaf"], "Qara rəng ağırlıq yaradır.", { v: "⬛" }),
      c("Ağ kağızda ağ qu quşunu necə göstərək?", "Ətrafını tünd boyayarıq", ["Heç nə çəkmərik", "Kağızı bükərik"], "Tünd fonda ağ quş görünəcək.", { v: "🦢" }),
      c("Gecə mənzərəsi üçün hansı rəng daha çox lazımdır?", "Qara və tünd göy", ["Sarı və çəhrayı", "Açıq yaşıl"], "Gecə rənglər tündləşir.", { v: "🌃" }),
    ],
  },
  "inc-3-kolorit": {
    practice: ({ c, m }) => [
      c("Hansı mənzərə isti koloritdədir?", "{warm_scene}", ["{cold_scene}"], "Orada narıncı, sarı və qırmızı çoxdur."),
      m("Rəngi qrupla birləşdir.", [["narıncı", "isti"], ["göy", "soyuq"], ["ağ-qara", "rəngsiz"]], "İsti rənglər odu, soyuq rənglər buzu xatırladır."),
      c("Qürub çağını çəkirsən. Hansı boyalar lazımdır?", "Qırmızı və narıncı", ["Göy və bənövşəyi", "Yalnız ağ"], "Batan günəş səmanı isti rəngə boyayır.", { v: "🌇" }),
      c("Rəsmdə əsas təsvirin arxasında qalan hissə nədir?", "Fon", ["Çərçivə", "Fırça"], "Fon rəsmə dərinlik verir.", { v: "🖼️" }),
    ],
    quiz: ({ c }) => [
      c("Bu mənzərənin koloriti necədir?", "Soyuq", ["İsti"], "Göy və mavi rənglər çoxdur.", { v: "{cold_scene}", big: true }),
      c("Hansı isti rəngdir?", "Sarı", ["Göy", "Bənövşəyi"], "Sarı günəşi xatırladır."),
      c("Rəsmdəki rənglərin uyğunluğu necə adlanır?", "Kolorit", ["Siluet", "Pyedestal"], "Kolorit isti və ya soyuq ola bilər."),
      c("Qışın şaxtasını hansı rənglərlə çəkərsən?", "Göy və mavi", ["Qırmızı və narıncı", "Sarı və qəhvəyi"], "Soyuq rənglər buzu xatırladır.", { v: "❄️" }),
      c("Hansı fəsildə yarpaqlar isti rəngə boyanır?", "Payızda", ["Yazda", "Qışda"], "Yarpaqlar sarı, narıncı və qırmızı olur.", { v: "🍂" }),
    ],
  },
  "inc-3-kontrast": {
    practice: ({ c, m }) => [
      m("Kontrast cütləri tap.", [["qırmızı", "yaşıl"], ["sarı", "bənövşəyi"], ["göy", "narıncı"]], "Bu rənglər rəng dairəsində üz-üzə durur."),
      c("Dairədə göyün qarşısında hansı rəng durur?", "Narıncı", ["Yaşıl", "Bənövşəyi"], "Göy və narıncı kontrastdır.", { v: "{wheel}", big: true }),
      c("Hansı cütdə ton kontrastı var?", "Açıq mavi və tünd göy", ["Tünd göy və qara", "Ağ və açıq sarı"], "Ton kontrastı açıq və tünd rəngin fərqidir."),
      c("Dostunu izdihamda tez tapmaq istəyirsən. Yaşıl parkda o nə geyinsin?", "Qırmızı papaq", ["Yaşıl papaq", "Tünd yaşıl papaq"], "Yaşılın içində qırmızı dərhal seçilir.", { v: "🌳🧢🌳" }),
    ],
    quiz: ({ c }) => [
      c("Bir-birindən kəskin fərqlənən rənglər necə adlanır?", "Kontrast", ["Solğun", "Şəffaf"], "Kontrast “əks” deməkdir."),
      c("Qırmızı gül hansı rəngin yanında ən parlaq görünər?", "Yaşıl", ["Narıncı", "Çəhrayı"], "Qırmızı və yaşıl kontrast rənglərdir.", { v: "🌹" }),
      c("Kontrast rənglər rəng dairəsində necə yerləşir?", "Üz-üzə", ["Yan-yana", "Üst-üstə"], "Qarşı tərəfdəki rəng ən fərqli rəngdir."),
      c("Ay gecə səmasında niyə aydın görünür?", "Səma tünddür", ["Ay böyüyür", "Ay yaxınlaşır"], "Açıq Ay ilə tünd səma ton kontrastı yaradır.", { v: "🌕" }),
      c("Sarının kontrastı hansıdır?", "Bənövşəyi", ["Narıncı", "Yaşıl"], "Narıncı və yaşılın içində sarı var, ona görə yaxındırlar.", { v: "🟡" }),
    ],
  },
  "inc-3-ovqat": {
    practice: ({ c, m }) => [
      c("Hansı mənzərədə tufan yaxınlaşır?", "{storm_scene}", ["{happy_scene}"], "Tünd və boz rənglər həyəcan yaradır."),
      m("Havanı əhvalla birləşdir.", [["☀️", "şən"], ["🌧️", "kədərli"], ["🌪️", "həyəcanlı"]], "Təbiətin də əhvalı dəyişir."),
      c("Rəsmi daha gümrah etmək üçün boyalara nə qatarsan?", "Sarı", ["Qara", "Boz"], "Sarı rəsmə günəş gətirir.", { v: "🎨" }),
      c("Sakit göl kənarını hansı rənglər göstərər?", "Yumşaq mavi və yaşıl", ["Kəskin qırmızı və qara", "Yalnız qara"], "Yumşaq rənglər dinclik verir.", { v: "🏞️" }),
    ],
    quiz: ({ c }) => [
      c("Bu mənzərənin əhvalı necədir?", "Şən", ["Qorxulu", "Kədərli"], "Parlaq səma və günəş sevinc yaradır.", { v: "{happy_scene}", big: true }),
      c("Boyalara çox qara qatsaq, rəsm necə olar?", "Zəhmli", ["Gümrah", "Şəffaf"], "Tünd rənglər ağır əhval yaradır."),
      c("Yağışlı payız gününü hansı rənglərlə çəkərsən?", "Boz və qəhvəyi", ["Parlaq çəhrayı", "Parlaq sarı"], "Tutqun rənglər kədəri göstərir.", { v: "🌧️" }),
      c("Rəssam rənglərlə nəyi göstərə bilər?", "Hisslərini", ["Saatın neçə olduğunu", "Kağızın qiymətini"], "Rəngin də əhvalı var."),
      c("Eyni evi iki dəfə çəkdin: biri sarı, biri tünd boz tonda. Nə dəyişdi?", "Əhval", ["Evin ünvanı", "Otaqların sayı"], "Rəng əhvalı dəyişir.", { v: "🏠" }),
    ],
  },
  // ---------- İnsan təbiətdən öyrənir ----------
  "inc-3-bezek": {
    practice: ({ c, o, m }) => [
      o("Zərgər necə işləyir? Sırala.", ["canlıya baxır", "rəsmini çəkir", "material seçir", "bəzəyi düzəldir"], "Əvvəlcə müşahidə, sonra iş."),
      m("Bəzəyi ilham verən varlıqla birləşdir.", [["qırmızı daşlı sırğa", "nar"], ["xallı sancaq", "parabüzən"], ["rəngli lələk boyunbağı", "tovuzquşu"]], "Zərgər fikri təbiətdən götürür."),
      c("Qədim insanlar bəzəyi nədən düzəldə bilərdi?", "Balıqqulağından", ["Plastikdən", "Batareyadan"], "Plastik o vaxt yox idi.", { v: "🐚" }),
      c("Döyüş üçün hansı dəbilqə yaxşıdır?", "Sadə və möhkəm", ["Şüşədən", "Kağızdan"], "Bəzəkli dəbilqəni mərasimdə geyinirdilər.", { v: "🛡️" }),
    ],
    quiz: ({ c }) => [
      c("Qiymətli metal və daşlardan bəzək düzəldən usta kimdir?", "Zərgər", ["Memar", "Bağban"], "Zərgər üzük, sırğa və boyunbağı düzəldir.", { v: "💍" }),
      c("Bəzək düzəltməzdən əvvəl nə edirlər?", "Rəsmini çəkirlər", ["Satırlar", "Qırırlar"], "Rəsm işin planıdır.", { v: "✏️" }),
      c("Bəzəkli qalxan daha çox harada lazım olurdu?", "Təntənəli mərasimdə", ["Bağda", "Mətbəxdə"], "Döyüşdə isə möhkəmlik vacib idi."),
      c("Qırmızı daşlardan nar düzəltdilər. Daşlar nəyi göstərir?", "Nar dənələrini", ["Yarpaqları", "Torpağı"], "Rəng və forma narı xatırladır."),
      c("Zərgər fikri haradan ala bilər?", "Təbiətdən", ["Yalnız mağazadan", "Heç yerdən"], "Çiçəklər, quşlar və həşəratlar hazır nümunədir.", { v: "🦋" }),
    ],
  },
  "inc-3-xalca": {
    practice: (b, r) => [
      b.m("Sözü mənası ilə birləşdir.", [["hana", "xalça dəzgahı"], ["əriş", "uzununa ip"], ["ilmə", "kiçik düyün"]], "Hanada ərişə ilmələr vurulur."),
      pattern(b, r),
      KNOTS(b, r),
      b.c("Təkrarlanan naxışlardan nə yaranır?", "Ornament", ["Portret", "Heykəl"], "Naxış ardıcıl təkrarlananda ornament olur."),
    ],
    quiz: ({ c, o }) => [
      c("Lətif Kərimov kim idi?", "Xalçaçı-rəssam", ["Bəstəkar", "Kosmonavt"], "O, çoxlu xalça naxışı yaradıb."),
      c("Xalça hansı dəzgahda toxunur?", "Hanada", ["Pərgarda", "Pyedestalda"], "Hana xalça toxumaq üçün dəzgahdır."),
      c("Naxışda forma və rənglərin növbələşməsi nədir?", "Ritm", ["Fon", "Kölgə"], "Ritm həm musiqidə, həm də naxışda var."),
      c("Xalça, əsasən, nədən toxunur?", "Yun iplərdən", ["Kağızdan", "Şüşədən"], "Yun ip möhkəm və istidir."),
      o("Yeni xalça necə yaranır? Sıra ilə düz.", ["naxışı çəkirlər", "ərişi hanaya çəkirlər", "ilmələri vururlar", "xalça hazırdır"], "Əvvəlcə naxış düşünülür, sonra toxunur."),
    ],
  },
  "inc-3-dekor": {
    practice: (b, r) => [
      b.m("Sənəti materialla birləşdir.", [["oyma", "ağac və daş"], ["keramika", "gil"], ["döymə", "metal"]], "Hər sənətin öz materialı var."),
      pattern(b, r),
      b.c("Hansı dekorativ-tətbiqi sənət nümunəsidir?", "Naxışlı boşqab", ["Bulud", "Dağ"], "Boşqab həm lazımlıdır, həm də bəzəklidir.", { v: "🍽️" }),
      b.c("Dekor üçün hansı iki rəng ən kontrastdır?", "Sarı və bənövşəyi", ["Sarı və narıncı", "Göy və mavi"], "Bunlar rəng dairəsində üz-üzədir."),
    ],
    quiz: ({ c }) => [
      c("Bişmiş gildən düzəldilən məmulat necə adlanır?", "Keramika", ["Oyma", "Akvarel"], "Fincan və küp keramika ola bilər.", { v: "🏺" }),
      c("Oyma nədir?", "Üzərində oyulmuş naxış", ["Boya ilə çəkilmiş portret", "Hörülmüş ip"], "Oyma ağac, daş və sümük üzərində olur."),
      c("Metal üzərinə naxış vurmaq necə adlanır?", "Döymə", ["Yapma", "Hörmə"], "Usta xüsusi alətlərlə vurur."),
      c("Bu sənətin əşyaları nə ilə seçilir?", "Həm gözəl, həm lazımlıdır", ["Yalnız muzeydə olur", "Heç nəyə yaramır"], "Onlardan hər gün istifadə edirik."),
      c("Evdə dekorativ sənət nümunəsi hansıdır?", "Naxışlı pərdə", ["Kran suyu", "Pəncərədən gələn işıq"], "Parçanın üzərində dekor var."),
    ],
  },
  "inc-3-qab": {
    practice: ({ c, o, m }) => [
      o("Gil küp necə yaranır?", ["gili yoğururlar", "forma verirlər", "sobada bişirirlər", "naxışlayırlar"], "Bişəndən sonra gil bərkiyir."),
      m("Qabı materialla birləşdir.", [["vaza", "şüşə"], ["fincan", "keramika"], ["qaşıq", "ağac"], ["qazan", "mis"]], "Hər materialın öz üstünlüyü var."),
      c("Şüşəüfürən nə edir?", "Qızmar şüşəni üfürür", ["Gili yoğurur", "Ağacı yonur"], "Üfürəndə şüşə şar kimi böyüyür.", { v: "🌬️" }),
      c("Hansı qab yerə düşəndə tez qırılar?", "Şüşə", ["Ağac", "Mis"], "Şüşə kövrəkdir, ona ehtiyatla yanaşırıq."),
    ],
    quiz: ({ c }) => [
      c("Gil sobada bişəndən sonra necə olur?", "Bərk", ["Maye", "Şəffaf"], "Ona görə fincana çay tökmək olur.", { v: "🔥" }),
      c("Ağacdan qaşığı necə düzəldirlər?", "Yonurlar", ["Üfürürlər", "Əridirlər"], "Yonanda artıq hissələr götürülür.", { v: "🥄" }),
      c("Vazanın formasını rəssam haradan götürə bilər?", "Laləyə baxıb", ["Heç nəyə baxmadan", "Saatın səsindən"], "Təbiətdə hazır gözəl formalar var.", { v: "🌷" }),
      c("Hansı material şəffafdır?", "Şüşə", ["Gil", "Mis"], "Şüşənin içindən baxmaq olur."),
      c("Qaynar çayı hansı stəkanla götürmək əlimizi az yandırar?", "Qulplu fincanla", ["Nazik mis qabla", "Qulpsuz şüşə ilə"], "Forma həm gözəl, həm rahat olmalıdır.", { v: "☕" }),
    ],
  },
  // ---------- Sənətkarın emalatxanasında ----------
  "inc-3-forma": {
    practice: ({ c, m, n }) => [
      n("Maşında neçə dairə var?", 2, "Təkərlər dairədir.", { v: "{shapes}", big: true }),
      m("Əşyanı fiquru ilə birləşdir.", [["🏀", "dairə"], ["🍕", "üçbucaq"], ["📺", "düzbucaqlı"]], "Əşyaların içində fiqurlar gizlənib."),
      c("Ev çəkmək üçün hansı fiqurlar bəs edər?", "Kvadrat və üçbucaq", ["İki dairə", "Bir ulduz"], "Kvadrat divar, üçbucaq damdır.", { v: "🏠" }),
      c("Qar adamı hansı fiqurlardan qurulur?", "Dairələrdən", ["Üçbucaqlardan", "Kvadratlardan"], "Üst-üstə iki-üç dairə çəkirik.", { v: "⛄" }),
    ],
    quiz: ({ c }) => [
      c("Əşyanın hissələrdən ibarət quruluşu necə adlanır?", "Konstruksiya", ["Kolorit", "Repetisiya"], "Konstruksiyanı bilsək, çəkmək asanlaşır."),
      c("Hansı sadə formadır?", "Top", ["Velosiped", "Qatar"], "Top bir formadan ibarətdir."),
      c("Pişiyin qulaqlarını hansı fiqurla başlamaq olar?", "Üçbucaqla", ["Dairə ilə", "Kvadratla"], "Sonra xətləri yumşaldırıq.", { v: "🐱" }),
      c("Çətin bir şeyi çəkməyə necə başlayaq?", "Sadə fiqurlara ayırarıq", ["Dərhal boyayarıq", "Vaz keçərik"], "Rəssamlar da belə edir.", { v: "✏️" }),
      c("Dondurma hansı iki fiqurdan qurulub?", "Dairə və üçbucaq", ["İki kvadrat", "Ulduz və kvadrat"], "Yuxarıda dairə, aşağıda üçbucaq.", { v: "🍦" }),
    ],
  },
  "inc-3-yaxin": {
    practice: ({ c, m, o }) => [
      c("Şəkildə hansı ağac bizə ən yaxındır?", "Ən böyük", ["Ən kiçik", "Ən solğun"], "Yaxındakı böyük və aydın görünür.", { v: "{near_far}", big: true }),
      m("Əşyanı necə çəkərsən?", [["yaxındakı", "böyük və aydın"], ["uzaqdakı", "kiçik və solğun"]], "Məsafə artdıqca ölçü kiçilir."),
      o("Gəmi uzaqlaşır. Necə görünür? Sırala.", ["böyük gəmi", "orta gəmi", "kiçik gəmi", "nöqtə"], "Uzaqlaşdıqca kiçilir."),
      c("Ev ağacın bir hissəsini örtüb. Hansı daha yaxındır?", "Ev", ["Ağac", "Eyni yerdədir"], "Yaxındakı uzaqdakını örtür."),
    ],
    quiz: ({ c }) => [
      c("İki eyni evdən biri rəsmdə daha böyükdür. O haradadır?", "Yaxında", ["Uzaqda", "Göydə"], "Yaxındakı əşya daha böyük görünür.", { v: "🏠" }),
      c("Uzaq dağları hansı rənglə çəkək?", "Solğun mavi", ["Parlaq qırmızı", "Tünd qara"], "Uzaqdakı rənglər solğunlaşır.", { v: "⛰️" }),
      c("Uzaqda yerdə duran ağacı vərəqdə harada çəkirik?", "Bir az yuxarıda", ["Ən aşağıda", "Vərəqin arxasında"], "Uzaq yer üfüqə yaxındır."),
      c("Təyyarə göydə niyə balaca görünür?", "Çox uzaqdadır", ["Əslində oyuncaqdır", "Havada kiçilir"], "Onun ölçüsü dəyişmir.", { v: "✈️" }),
      c("Yaxın və uzağı düzgün çəksək, rəsm necə olar?", "Dərin və həqiqi", ["Yastı", "Boş"], "Adama elə gəlir ki, rəsmin içinə girmək olar."),
    ],
  },
  "inc-3-komp": {
    practice: ({ c, m, o }) => [
      c("Hansı alma vərəqdə düzgün yerləşib?", "{place_good}", ["{place_small}", "{place_side}", "{place_big}"], "O, nə çox kiçik, nə çox böyükdür, həm də ortadadır."),
      m("Rəsmi səhvi ilə birləşdir.", [["{place_small}", "çox kiçikdir"], ["{place_big}", "vərəqə sığmır"], ["{place_side}", "küncə sürüşüb"]], "Belə səhvləri eskizdə görmək asandır."),
      o("Rəssam necə işləyir? Sırala.", ["fikirləşir", "eskiz çəkir", "böyük rəsmi çəkir", "boyayır"], "Eskiz böyük rəsmin planıdır."),
      c("Hündür zürafəni çəkirsən. Vərəqi necə tutarsan?", "Şaquli", ["Üfüqi"], "Hündür əşya üçün hündür vərəq rahatdır.", { v: "🦒" }),
    ],
    quiz: ({ c }) => [
      c("Rəsmin hissələrini vərəqdə düzgün yerləşdirmək nədir?", "Kompozisiya", ["Kolorit", "Keramika"], "Yaxşı kompozisiyada əsas şey dərhal görünür."),
      c("Əsərin ilk qaralaması necə adlanır?", "Eskiz", ["Ekspozisiya", "Əriş"], "Eskizi tez və yüngülcə çəkirlər.", { v: "✏️" }),
      c("Bu rəsmdə səhv nədir?", "Alma küncə sürüşüb", ["Alma qırmızıdır", "Kağız ağdır"], "Almanı ortaya çəkmək lazımdır.", { v: "{place_side}", big: true }),
      c("Uzun qatarı çəkmək üçün hansı vərəq rahatdır?", "Üfüqi", ["Şaquli"], "Enli əşya enli vərəqə yaxşı yerləşir.", { v: "🚂" }),
      c("Əşyaya baxa-baxa öyrənmək üçün çəkilən rəsm nədir?", "Etüd", ["Afişa", "Naxış"], "Etüd naturadan çəkilir."),
    ],
  },
  "inc-3-rengkar": {
    practice: ({ c, m }) => [
      m("Boyanı xüsusiyyəti ilə birləşdir.", [["akvarel", "şəffaf, çox su"], ["quaş", "qatı, az su"]], "İkisi də su ilə işləyən boyadır."),
      c("Akvareldə buludu necə ağ saxlayaq?", "O yeri boyamarıq", ["Qara çəkərik", "Kağızı kəsərik"], "Vərəqin özü ağdır.", { v: "☁️" }),
      c("Tünd fonun üstünə ağ ulduz çəkəcəksən. Hansı boya uyğundur?", "Quaş", ["Akvarel"], "Quaş qatıdır, alt rəngi örtür.", { v: "⭐" }),
      c("Fırçanı rəng dəyişəndə nə edirik?", "Suda yuyuruq", ["Atırıq", "Kəsirik"], "Yoxsa rənglər bulanar.", { v: "🖌️" }),
    ],
    quiz: ({ c }) => [
      c("Boyalarla yaradılan təsviri sənət növü hansıdır?", "Rəngkarlıq", ["Qrafika", "Memarlıq"], "Rəngkarlığın əsas vasitəsi rəngdir."),
      c("Toğrul Nərimanbəyov ən çox hansı meyvəni çəkib?", "Nar", ["Banan", "Ananas"], "Nar Azərbaycanın sevilən meyvəsidir."),
      c("Akvarellə işləyəndə nə çox lazımdır?", "Su", ["Yapışqan", "Qum"], "Akvarel şəffaf, sulu boyadır.", { v: "🎨" }),
      c("Rəssamlar yağlı boya ilə çox vaxt nəyin üzərində çəkirlər?", "Kətanın", ["Suyun", "Buzun"], "Kətan çərçivəyə çəkilir.", { v: "🖼️" }),
      c("Toğrul Nərimanbəyovun rəngləri necədir?", "Parlaq və əlvan", ["Yalnız ağ-qara", "Görünməz"], "Onun rəsmləri bayram kimidir."),
    ],
  },
  "inc-3-qrafika": {
    practice: ({ c, m }) => [
      m("Şəkli adı ilə birləşdir.", [["{line}", "xətt"], ["{hatch}", "ştrix"], ["{tone}", "ton"]], "Bunlar qrafikanın əsas vasitələridir."),
      c("Karandaşı daha bərk bassan, ton necə olar?", "Tünd", ["Açıq", "Rəngli"], "Yavaş basanda isə açıq olur.", { v: "✏️" }),
      c("Kölgəni necə tündləşdirək?", "Ştrixləri sıx çəkərik", ["Ştrixləri silərik", "Kağızı çeviririk"], "Üstünə bir qat da ştrix çəkmək olar."),
      c("Hansı qrafika aləti deyil?", "Plastilin", ["Karandaş", "Kömür"], "Plastilindən həcmli fiqur yapırıq."),
    ],
    quiz: ({ c }) => [
      c("Karandaş və kömürlə çəkilən əsər necə adlanır?", "Qrafika", ["Rəngkarlıq", "Heykəltəraşlıq"], "Qrafikada xətt, ştrix və ton əsasdır."),
      c("Ştrix nədir?", "Qısa xətt", ["Boya qabı", "Şəkil çərçivəsi"], "Ştrixlər düz, maili və çarpaz ola bilər."),
      c("Əşyanın formasını nə göstərir?", "Xətt", ["Qiymət", "Səs"], "Xətt əşyanın kənarlarını çəkir.", { v: "{line}", big: true }),
      c("Ton necə dəyişir?", "Açıqdan tündə", ["Uzundan qısaya", "Yüngüldən ağıra"], "Bu, karandaşı necə basmağımızdan asılıdır.", { v: "{tone}", big: true }),
      c("İlk eskizi necə çəkmək yaxşıdır?", "Zəif xətlərlə", ["Çox bərk basaraq", "Dərhal flomasterlə"], "Zəif xətti silib düzəltmək asandır."),
    ],
  },
  "inc-3-qara": {
    practice: ({ c, m }) => [
      m("Rəssamı mövzusu ilə birləşdir.", [["Ələkbər Rzaquliyev", "ağ-qara qədim Bakı"], ["Toğrul Nərimanbəyov", "əlvan narlar"], ["Lətif Kərimov", "xalça naxışları"]], "Hər rəssamın öz sevimli mövzusu var."),
      c("Ağ-qara rəsmdə günəşli divarı necə göstərərik?", "Ağ saxlayarıq", ["Tamam qara edərik", "Kəsib atarıq"], "Ağ yer işıqdır.", { v: "☀️" }),
      c("Bu bina hansıdır?", "Qız qalası", ["Hava limanı", "Metro"], "Ələkbər Rzaquliyev onu da çəkib.", { v: "{tower}", big: true }),
      c("Qala divarının kölgə tərəfini nə ilə tündləşdirək?", "Ştrixlə", ["Silgi ilə", "Su ilə"], "Sıx ştrixlər kölgə yaradır."),
    ],
    quiz: ({ c }) => [
      c("Ələkbər Rzaquliyev əsasən hansı rənglərlə işləyib?", "Ağ və qara", ["Çəhrayı və mavi", "Sarı və yaşıl"], "O, qrafika ustası idi."),
      c("O, ən çox hansı şəhərin qədim həyatını çəkib?", "Bakının", ["Parisin", "Londonun"], "Köhnə küçələri və bazarları təsvir edib."),
      c("Ağ-qara rəsmdə qara ləkə çox vaxt nəyi göstərir?", "Kölgəni", ["İşığı", "Küləyi"], "Ağ yerlər isə işıqlıdır.", { v: "⬛" }),
      c("Rəng olmayanda nəyi daha yaxşı görürük?", "Forma və işığı", ["Qoxunu", "Qiyməti"], "Diqqətimiz rəngə getmir."),
      c("Karvansara nə üçün idi?", "Yolçular dincəlsin deyə", ["Gəmi düzəltmək üçün", "Kino göstərmək üçün"], "Karvanlar orada gecələyirdi.", { v: "🐪" }),
    ],
  },
  "inc-3-siluet": {
    practice: (b, r) => [
      shadow(b, r),
      b.o("Kağız silueti düzəlt. Sırala.", ["kənar xətti çək", "qayçı ilə kəs", "ağ kağıza yapışdır"], "Qayçı ilə ehtiyatlı ol."),
      shadowPairs(b, r),
      b.c("Kölgə teatrı üçün nə lazımdır?", "İşıq və divar", ["Su və sabun", "Çəkic və mismar"], "Əlin işığın qabağını kəsir və kölgə yaranır.", { v: "🔦" }),
    ],
    quiz: (b, r) => [
      shadow(b, r),
      b.c("Siluetdə nə görünmür?", "Göz və naxışlar", ["Forma", "Kənar xətt"], "Siluet bir rəngdədir."),
      b.c("Qara silueti hansı kağıza yapışdıraq?", "Ağ", ["Qara", "Tünd göy"], "Ağ fonda qara aydın görünür."),
      b.c("İnsan üzünün silueti hansı tərəfdən yaxşı tanınır?", "Yandan", ["Arxadan", "Yuxarıdan"], "Yandan burun və çənə görünür.", { v: "👤" }),
      b.c("Siluet nəyə oxşayır?", "Kölgəyə", ["Göy qurşağına", "Güzgüyə"], "Kölgənin də yalnız forması var."),
    ],
  },
  "inc-3-illustr": {
    practice: ({ c, m }) => [
      m("Sözü mənası ilə birləşdir.", [["illüstrasiya", "kitabdakı şəkil"], ["miniatür", "əlyazmada kiçik rəsm"], ["üz qabığı", "kitabın “geyimi”"]], "Bunların hamısı kitabı bəzəyir."),
      c("“Şəngülüm, Şüngülüm, Məngülüm” nağılına hansı şəkil uyğundur?", "🐐🐺", ["🚀🌙", "🐳🌊"], "Nağılda keçi, balaları və canavar var.", { v: "📖" }),
      c("Kitabın üz qabığında nə mütləq olmalıdır?", "Kitabın adı", ["Oxucunun adı", "Hava proqnozu"], "Addan kitabın nə haqda olduğu bilinir.", { v: "📕" }),
      c("Dərslikdəki şəkil necə olmalıdır?", "Sadə və aydın", ["Qarışıq və görünməz", "Mövzuya aid olmayan"], "O, dərsi başa düşməyə kömək edir."),
    ],
    quiz: ({ c }) => [
      c("Kitaba şəkil çəkən sənətkar kimdir?", "Rəssam-illüstrator", ["Dirijor", "Misgər"], "O, əvvəlcə kitabı oxuyur."),
      c("Nizami Gəncəvinin tanınmış obrazını kim çəkib?", "Qəzənfər Xalıqov", ["Lətif Kərimov", "Üzeyir Hacıbəyli"], "O, kitab qrafikası ustası idi."),
      c("Qədim kitablardakı kiçik, incə rəngli rəsmlər necə adlanır?", "Miniatür", ["Siluet", "Maket"], "Azərbaycan miniatürləri məşhurdur."),
      c("İllüstrasiya bizə nədə kömək edir?", "Hadisəni təsəvvür etməkdə", ["Kitabı itirməkdə", "Hərfləri silməkdə"], "Şəkil sözü canlandırır.", { v: "📖" }),
      c("İllüstrator işə nədən başlayır?", "Mətni oxumaqdan", ["Kitabı satmaqdan", "Vərəqləri cırmaqdan"], "Nə baş verdiyini bilmədən çəkmək olmaz."),
    ],
  },
  "inc-3-portret": {
    practice: ({ c, m, o }) => [
      m("Əşyadan peşəni tap.", [["🎨", "rəssam"], ["🍳", "aşpaz"], ["🚀", "kosmonavt"], ["💉", "həkim"]], "Portretdəki əşyalar insan haqqında danışır."),
      o("Üzü yuxarıdan aşağı düz.", ["qaşlar", "gözlər", "burun", "ağız", "çənə"], "Gözlər üzün ortasındadır."),
      c("Hansı portretdir?", "Nənənin üzü", ["Dağ və çay", "Vazada güllər"], "Portretdə insan təsvir olunur."),
      c("Gözləri üzün harasında çəkirik?", "Ortasında", ["Ən yuxarıda", "Çənədə"], "Alın və saç üçün də yer lazımdır.", { v: "👀" }),
    ],
    quiz: ({ c }) => [
      c("İnsanı təsvir edən əsər necə adlanır?", "Portret", ["Natürmort", "Mənzərə"], "Portret insanın xarakterini də göstərir."),
      c("Portretdəki geyim və əşyalar nə üçündür?", "İnsanın kim olduğunu göstərir", ["Boş yeri doldurur", "Rəsmi ağırlaşdırır"], "Rəssam onları diqqətlə seçir."),
      c("Şən insanın ağzını necə çəkərsən?", "Uclarını yuxarı", ["Uclarını aşağı", "Heç çəkmərəm"], "Təbəssüm üzü dəyişir.", { v: "😊" }),
      c("Özünü çəkmək üçün nə lazımdır?", "Güzgü", ["Xəritə", "Termometr"], "Özünü çəkən rəssam avtoportret yaradır."),
      c("Yaxşı portret nəyi göstərir?", "Xarakteri", ["Telefon nömrəsini", "Evin ünvanını"], "Baxanda insanı hiss edirik."),
    ],
  },
  "inc-3-meiset": {
    practice: ({ c, m }) => [
      m("Rəsmi növü ilə birləşdir.", [["ailə çay içir", "məişət"], ["qarlı dağlar", "mənzərə"], ["babanın üzü", "portret"], ["mis səhəng və nar", "natürmort"]], "Rəsmin mövzusu onun növünü göstərir."),
      c("Hansı məişət mövzusudur?", "Ana çörək bişirir", ["Ay və ulduzlar", "Boş dəniz"], "Məişət rəsmi gündəlik həyatı göstərir.", { v: "🍞" }),
      c("Rəsmdə iki uşaq qartopu oynayır. Süjet nədir?", "Qartopu oyunu", ["Ağ boya", "Rəssamın adı"], "Süjet rəsmdə baş verən hadisədir.", { v: "❄️" }),
      c("Süjetli rəsm hansı suala cavab verir?", "Nə baş verir?", ["Saat neçədir?", "Neçəyədir?"], "Baxanda hadisəni başa düşürük."),
    ],
    quiz: ({ c }) => [
      c("Gündəlik həyatı göstərən əsərlər necə adlanır?", "Məişət mövzulu", ["Kosmik", "Boş"], "Adi günlər də maraqlıdır."),
      c("Rəsmdə baş verən hadisə necə adlanır?", "Süjet", ["Fon", "Ton"], "Süjet kiçik hekayədir."),
      c("Süjetli rəsm portretdən nə ilə fərqlənir?", "Orada hadisə var", ["Orada insan olmur", "O həmişə ağ-qaradır"], "Portretdə əsas insanın özüdür."),
      c("Köhnə məişət rəsmindən nə öyrənirik?", "Əvvəllər necə yaşadıqlarını", ["Sabahkı havanı", "Vurma cədvəlini"], "Geyim, qab və evlər keçmişi göstərir.", { v: "🏺" }),
      c("Çayçı, bağban və balıqçı şəkli hansı mövzuya aiddir?", "Məişətə", ["Natürmorta", "Ornamentə"], "Rəssam insanları iş başında göstərir."),
    ],
  },
  "inc-3-mis": {
    practice: ({ c, m, o, n }, r) => {
      const a = r.int(3, 6), b = r.int(2, 5);
      return [
        m("Mis qabı işi ilə birləşdir.", [["səhəng", "su gətirmək"], ["sərnic", "süd sağmaq"], ["qazan", "yemək bişirmək"]], "Əvvəllər hər evdə mis qab olardı."),
        o("Natürmortu necə çəkirik? Sırala.", ["yerini işarələyirik", "formanı çəkirik", "boyayırıq", "parıltını qoyuruq"], "Əvvəl ümumi, sonra xırda hissələr."),
        n(`Rəfdə ${a} mis kasa və ${b} səhəng var. Cəmi neçə qab var?`, a + b, `${a} + ${b} = ${a + b}.`, { v: "{jug}", big: true }),
        c("Mis qabın parıldadığını necə göstərək?", "Açıq ləkə qoyarıq", ["Qara boyayarıq", "Silərik"], "Açıq ləkə işığın əks olunduğu yerdir.", { v: "✨" }),
      ];
    },
    quiz: ({ c }) => [
      c("Əşya və meyvələrin təsviri necə adlanır?", "Natürmort", ["Portret", "Siluet"], "Bu söz “cansız təbiət” deməkdir.", { v: "{still}", big: true }),
      c("Mis qab düzəldən usta kimdir?", "Misgər", ["Dülgər", "Bərbər"], "Lahıc misgərləri ilə məşhurdur."),
      c("Misə forma vermək üçün əvvəlcə nə edirlər?", "Qızdırırlar", ["Dondururlar", "Suda isladırlar"], "Qızanda metal yumşalır.", { v: "🔥" }),
      c("Hansı natürmort üçün uyğundur?", "Nar və səhəng", ["Qaçan at", "Üzən balıq"], "Natürmortda hərəkətsiz əşyalar olur."),
      c("Bayram əhvallı natürmort üçün hansı rənglər seçilər?", "Əlvan", ["Yalnız boz", "Yalnız qara"], "Rənglər rəsmin əhvalını yaradır."),
    ],
  },
  // ---------- Paytaxtımızın incəsənəti ----------
  "inc-3-seher": {
    practice: ({ c, m }) => [
      c("Bu hansı abidədir?", "Qız qalası", ["Eyfel qülləsi", "Filarmoniya"], "Qız qalası Bakının rəmzidir.", { v: "{tower}", big: true }),
      m("Kim nə yaradır?", [["memar", "bina"], ["heykəltəraş", "heykəl"], ["xalçaçı", "xalça"]], "Hər sənətkarın öz işi var."),
      c("Şirvanşahlar sarayı Bakının hansı yerindədir?", "İçərişəhərdə", ["Hava limanında", "Dənizin ortasında"], "Qız qalası da oradadır.", { v: "🏰" }),
      c("Qalanın divarında eyni çıxıntılar təkrarlanır. Bu nə yaradır?", "Ritm", ["Səs", "Kölgə teatrı"], "Naxışda olduğu kimi, binada da ritm var."),
    ],
    quiz: ({ c }) => [
      c("Paytaxtımızın rəmzi sayılan qala hansıdır?", "Qız qalası", ["Əlincə qalası", "Gülüstan qalası"], "Qız qalası Bakıdadır."),
      c("Binanın görünüşünü kim düşünür?", "Memar", ["Dirijor", "Bağban"], "Memar binanın planını çəkir.", { v: "📐" }),
      c("İçərişəhərə girən qoşa qapının adı nədir?", "Qoşa qala qapısı", ["Bulvar qapısı", "Muzey qapısı"], "Onun üstündə heyvan fiqurları var."),
      c("Köhnə binaları niyə qoruyuruq?", "Tariximizi göstərirlər", ["Çox balacadırlar", "Heç kim baxmır"], "Onlar bizə keçmişdən danışır."),
      c("Azərbaycanın paytaxtı hansı şəhərdir?", "Bakı", ["Gəncə", "Şəki"], "Memarlıq incilərinin çoxu Bakıdadır.", { v: "🏙️" }),
    ],
  },
  "inc-3-teatr": {
    practice: ({ c, m, o }) => [
      m("Sözü mənası ilə birləşdir.", [["dekorasiya", "səhnənin bəzəyi"], ["maket", "kiçik nümunə"], ["kostyum", "aktyorun geyimi"]], "Teatr rəssamı bunların hamısını düşünür."),
      c("Bu kukla necə hərəkət edir?", "İplə", ["Batareya ilə", "Küləklə"], "Belə kuklaya marionet deyilir.", { v: "{puppet}", big: true }),
      o("Əlcək kuklanı düzəlt. Sırala.", ["kuklanı kağızda çək", "parçanı kəs", "tik və bəzə", "ələ geyinib oynat"], "Əvvəlcə plan, sonra iş."),
      c("“Qırmızıpapaq” tamaşasına hansı dekorasiya lazımdır?", "Meşə", ["Kosmos", "Səhra"], "Qız meşədən keçib nənəsinə gedir.", { v: "🌲" }),
    ],
    quiz: ({ c }) => [
      c("Səhnədəki saray və ağaclar necə adlanır?", "Dekorasiya", ["Eksponat", "Afişa"], "Dekorasiya hadisənin yerini göstərir.", { v: "🎭" }),
      c("Ələ geyilən kukla hansıdır?", "Əlcək kukla", ["Marionet", "Heykəl"], "Onu barmaqlarla oynadırlar."),
      c("Tahir Salahov hansı opera üçün eskiz çəkib?", "“Koroğlu”", ["“Şelkunçik”", "“Qırmızıpapaq”"], "Koroğlu xalq qəhrəmanıdır."),
      c("Maket nə üçündür?", "Səhnəni əvvəlcədən görmək üçün", ["Bilet satmaq üçün", "Zalı süpürmək üçün"], "Kiçik nümunədə səhvi düzəltmək asandır."),
      c("Teatrda işıqlar sönür, pərdə açılır. Nə başlayır?", "Tamaşa", ["Dərs", "Yarış"], "Sakit oturub baxırıq.", { v: "🎭" }),
    ],
  },
  "inc-3-fener": {
    practice: (b, r) => [
      b.m("Fənəri oxşadığı şeylə birləşdir.", [["zəng formalı", "🔔"], ["damcı formalı", "💧"], ["çiçək formalı", "🌷"], ["ulduz formalı", "⭐"]], "Fənərin forması çox vaxt təbiətdən gəlir."),
      b.c("Fənər harada asıla bilər?", "Divarda", ["Buludda", "Suyun altında"], "Fənər dirəkdə, divarda və körpüdə olur.", { v: "{lantern}", big: true }),
      pattern(b, r),
      b.c("Fənərin işığını rəsmdə necə göstərək?", "Ətrafını açıq sarı edərik", ["Ətrafını qaraldarıq", "Fənəri silərik"], "Tünd gecədə sarı işıq parlaq görünər.", { v: "🌃" }),
    ],
    quiz: ({ c }) => [
      c("Fənərlər nə vaxt yanır?", "Axşam", ["Günorta", "Səhər günəşli olanda"], "Onlar qaranlıqda yolu işıqlandırır.", { v: "🌙" }),
      c("Gündüz fənər nəyə xidmət edir?", "Küçəni bəzəyir", ["Küçəni süpürür", "Mahnı oxuyur"], "Gözəl fənər sənət əsəridir."),
      c("Fənərin formasını kim düşünür?", "Sənətkar", ["Sürücü", "Həkim"], "Dizayner əvvəlcə onun rəsmini çəkir."),
      c("Laləyə oxşayan fənərin forması haradan götürülüb?", "Təbiətdən", ["Hesab kitabından", "Televizordan"], "İnsan təbiətdən öyrənir.", { v: "🌷" }),
      c("Körpüdəki fənər niyə vacibdir?", "Yolu göstərir", ["Suyu qızdırır", "Balıq tutur"], "Həm də körpünü yaraşıqlı edir.", { v: "🌉" }),
    ],
  },
  "inc-3-heykel": {
    practice: ({ c, m }) => [
      c("Heykəlin narıncı hissəsi necə adlanır?", "Pyedestal", ["Hana", "Eskiz"], "Heykəl pyedestalın üstündə durur.", { v: "{statue}", big: true }),
      m("Materialı xüsusiyyəti ilə birləşdir.", [["gil", "yumşaq, əllə yapılır"], ["mərmər", "bərk daş"], ["tunc", "metal qarışığı"]], "Küçədəki heykəllər möhkəm materialdan olur."),
      c("Heykələ necə baxmaq yaxşıdır?", "Hər tərəfdən", ["Yalnız öndən", "Gözüyumulu"], "O, həcmlidir, arxası da var.", { v: "👀" }),
      c("Plastilindən it yapırsan. Yıxılmasın deyə nə edərsən?", "Ayaqlarını yoğun edərəm", ["Başını çox böyüdərəm", "Bir ayaq qoyaram"], "Heykəl möhkəm durmalıdır.", { v: "🐕" }),
    ],
    quiz: ({ c }) => [
      c("Tarixi şəxsə həsr olunan heykəl nədir?", "Abidə", ["Fənər", "Natürmort"], "Abidə tarixi şəxsi xatırladır."),
      c("Heykəl şəkildən nə ilə fərqlənir?", "Həcmlidir", ["Həmişə yaşıldır", "Yalnız kağızda olur"], "Heykələ hər tərəfdən baxmaq olar.", { v: "🗿" }),
      c("Heykəl yaradan sənətkar kimdir?", "Heykəltəraş", ["Bəstəkar", "Dərzi"], "Fuad Əbdürrəhmanov məşhur heykəltəraşdır."),
      c("Küçə heykəli üçün hansı material uyğun deyil?", "Kağız", ["Tunc", "Qranit"], "Yağış kağızı korlayar.", { v: "🌧️" }),
      c("Bakıdakı Nizami heykəlinin müəllifi kimdir?", "Fuad Əbdürrəhmanov", ["Toğrul Nərimanbəyov", "Rauf Hacıyev"], "Toğrul Nərimanbəyov rəssam, Rauf Hacıyev bəstəkardır."),
    ],
  },
  "inc-3-park": {
    practice: ({ c, m, o }) => [
      o("Yeni park necə yaranır? Sırala.", ["planını çəkirlər", "yolları salırlar", "ağac əkirlər", "uşaqlar oynayır"], "Əvvəlcə hər şey kağızda düşünülür."),
      m("Parkın hissəsini işi ilə birləşdir.", [["cığır", "gəzmək"], ["oturacaq", "dincəlmək"], ["fəvvarə", "sərinlik vermək"]], "Parkda hər şey insan üçündür."),
      c("Bağban koldan nə düzəldə bilər?", "Yaşıl şar", ["Metal körpü", "Şüşə vaza"], "Kolu qayçılayıb forma verirlər.", { v: "✂️🌳" }),
      c("Şəkildə göy hissə nədir?", "Fəvvarə", ["Cığır", "Ağac"], "Su yuxarı qalxıb aşağı tökülür.", { v: "{park}", big: true }),
    ],
    quiz: ({ c }) => [
      c("Park meşədən nə ilə fərqlənir?", "Onu insan yaradır", ["Orada ağac olmur", "O həmişə qaranlıqdır"], "Parkın planını əvvəlcədən çəkirlər.", { v: "🌳" }),
      c("Dənizkənarı bulvar hansı dənizin sahilindədir?", "Xəzərin", ["Qara dənizin", "Aralıq dənizinin"], "Bakı Xəzər sahilindədir.", { v: "🌊" }),
      c("Park şəhərə nə verir?", "Təmiz hava və istirahət", ["Tıxac", "Səs-küy"], "Ağaclar havanı təmizləyir."),
      c("Parkda zibili hara atırıq?", "Zibil qutusuna", ["Çəmənliyə", "Fəvvarəyə"], "Təmiz park hamını sevindirir.", { v: "🗑️" }),
      c("Kolları niyə qayçılayırlar?", "Gözəl forma vermək üçün", ["Qurusun deyə", "Quşlar gəlməsin deyə"], "Bu, yaşıl heykəltəraşlıqdır."),
    ],
  },
  "inc-3-muzey": {
    practice: ({ c, m }) => [
      m("Sözü mənası ilə birləşdir.", [["eksponat", "göstərilən əşya"], ["ekspozisiya", "əşyaların düzülüşü"], ["muzey", "dəyərli əşyalar evi"]], "Bu üç sözü muzeydə eşidəcəksən."),
      m("Əşyanı muzeyi ilə birləşdir.", [["qədim xalça", "Xalça Muzeyi"], ["rəsm əsəri", "İncəsənət Muzeyi"], ["köhnə gəlincik", "Oyuncaq muzeyi"]], "Hər muzeyin öz mövzusu var."),
      c("Eksponata toxunmaq olar?", "Xeyr", ["Bəli", "Yalnız bir dəfə"], "Toxunsaq, nadir əşyalar korlana bilər.", { v: "🖐️" }),
      c("Evdə kiçik muzey qurursan. Rəfdə nə yazarsan?", "Hər əşyanın adını", ["Vurma cədvəlini", "Heç nə"], "Qonaq nəyə baxdığını biləcək.", { v: "🧸" }),
    ],
    quiz: ({ c }) => [
      c("Muzeydə göstərilən əşyaya nə deyilir?", "Eksponat", ["Refren", "Trafaret"], "Eksponatlar muzeydə qorunur."),
      c("Muzeydə necə davranırıq?", "Sakit danışırıq", ["Qaçırıq", "Bərkdən mahnı oxuyuruq"], "Belə davransaq, hamı əsərlərə rahat baxar."),
      c("Xalça Muzeyinin binası nəyə oxşayır?", "Bükülmüş xalçaya", ["Gəmiyə", "Topa"], "Bina Bakıda, bulvardadır.", { v: "🏛️" }),
      c("Muzey əşyaları niyə saxlayır?", "Gələcək nəsillər də görsün", ["Heç kim görməsin", "Yer tutsun"], "Onlar tariximizi qoruyur."),
      c("Rəsm və heykəllərə baxmaq üçün hansı muzeyə gedərsən?", "İncəsənət Muzeyinə", ["Fənər muzeyinə", "Qab-qacaq muzeyinə"], "Orada rəssam və heykəltəraşların əsərləri var.", { v: "🖼️" }),
    ],
  },
};
