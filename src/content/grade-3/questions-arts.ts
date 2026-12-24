import type { Set2 } from "./questions.ts";

/** Questions for music, art and technology */
export const ARTS: Record<string, Set2> = {
  // ---------- Musiqi ----------
  "mus-3-himn": {
    practice: ({ c, m, n }) => [
      c("Musiqi yazan insana nə deyilir?", "Bəstəkar", ["Rəssam", "Memar"], "Bəstəkar musiqi yazır.", { v: "🎼" }),
      m("Himnimizi kim yaradıb?", [["Musiqisi", "Üzeyir Hacıbəyli"], ["Sözləri", "Əhməd Cavad"]], "Musiqi Üzeyir Hacıbəylinin, sözlər Əhməd Cavadındır."),
      n("Milli Musiqi Günü sentyabrın neçəsində qeyd olunur?", 18, "18 sentyabr Üzeyir Hacıbəylinin doğum günüdür."),
      c("Himn səslənəndə nə edirik?", "Ayağa qalxıb dinləyirik", ["Oturub söhbət edirik", "Otaqdan çıxırıq"], "Himnə hörmət Vətənə hörmətdir.", { v: "🎶" }),
    ],
    quiz: ({ c }) => [
      c("Milli Musiqi Günü kimin doğum günüdür?", "Üzeyir Hacıbəylinin", ["Əhməd Cavadın", "Lətif Kərimovun"], "O, 18 sentyabrda anadan olub."),
      c("Milli Musiqi Günü hansı aydadır?", "Sentyabrda", ["Yanvarda", "Mayda"], "Hər il 18 sentyabrda qeyd edirik.", { v: "📅" }),
      c("\"Koroğlu\" operasının musiqisini kim yazıb?", "Üzeyir Hacıbəyli", ["Əhməd Cavad", "Nizami Gəncəvi"], "\"Koroğlu\" Üzeyir Hacıbəylinin məşhur operasıdır."),
      c("Əhməd Cavad himn üçün nə yazıb?", "Sözlərini", ["Musiqisini", "Rəqsini"], "O, himnin sözlərinin müəllifidir.", { v: "✍️" }),
      c("Dövlət rəmzlərimizdən biri hansıdır?", "Himn", ["Marş", "Rəqs"], "Himn, bayraq və gerb dövlət rəmzləridir."),
    ],
  },
  "mus-3-ritm": {
    practice: ({ c, m }) => [
      c("Ritmi necə göstərmək olar?", "Əl çalmaqla", ["Gözümüzü yummaqla", "Rəng çəkməklə"], "Əl çalmaq, addımlamaq və nağara vurmaq ritmi göstərir.", { v: "👏" }),
      m("Sözü mənası ilə birləşdir.", [["temp", "sürət"], ["forte", "güclü səs"], ["piano", "zəif səs"]], "Temp sürəti, forte və piano səsin gücünü bildirir."),
      c("Marş nə üçün yazılır?", "Yürüş üçün", ["Yatmaq üçün", "Oxu dərsi üçün"], "Marşın ritmi addımlamağa kömək edir."),
      c("Laylanın tempi adətən necə olur?", "Asta", ["Çox tez", "Marş kimi"], "Layla körpəni sakitləşdirir.", { v: "👶" }),
    ],
    quiz: ({ c }) => [
      c("Musiqinin sürətinə nə deyilir?", "Temp", ["Rəng", "Refren"], "Temp tez və ya asta ola bilər."),
      c("Səsin gücü ilə bağlı söz hansıdır?", "Dinamika", ["Temp", "Ansambl"], "Dinamika səsin güclü və ya zəif olmasını bildirir."),
      c("Notlarda \"f\" hərfi nə deməkdir?", "Güclü", ["Zəif", "Asta"], "f \"forte\", yəni güclü deməkdir.", { v: "f" }),
      c("Körpə yatır. Mahnını necə oxuyaq?", "Piano", ["Forte", "Qışqıraraq"], "Piano zəif səslə oxumaq deməkdir.", { v: "😴" }),
      c("Əsgərlər hansı musiqi ilə addımlayır?", "Marş", ["Layla", "Variasiya"], "Marş aydın ritmli yürüş musiqisidir.", { v: "🥁" }),
    ],
  },
  "mus-3-forma": {
    practice: ({ c, m, n, o }) => [
      n("A-B-A forması neçə hissədən ibarətdir?", 3, "A, B və yenə A: üç hissə."),
      o("Rondonu düz: refrendən başla, eyni epizod təkrarlanmasın.", ["refren", "1-ci epizod", "yenə refren", "2-ci epizod", "sonda refren"], "Refren hər epizoddan sonra geri qayıdır: A-B-A-C-A."),
      m("Formanı izahı ilə birləşdir.", [["rondo", "refren geri qayıdır"], ["variasiya", "melodiya hər dəfə dəyişir"], ["A-B", "iki fərqli hissə"]], "Hər formanın öz quruluşu var."),
      c("Rondoda təkrarlanan hissə necə adlanır?", "Refren", ["Epizod", "Mizrab"], "Refren ən azı üç dəfə səslənir."),
    ],
    quiz: ({ c, n }) => [
      c("A-B-A formasında hansı hissələr eynidir?", "Birinci və üçüncü", ["Birinci və ikinci", "İkinci və üçüncü"], "Eyni hərf eyni musiqi deməkdir."),
      n("A-B-A-C-A rondosunda refren neçə dəfə səslənir?", 3, "A hərfi üç dəfə yazılıb."),
      c("Eyni melodiya hər dəfə bir az dəyişirsə, bu nədir?", "Variasiya", ["Himn", "Refren"], "Variasiya \"dəyişiklik\" deməkdir."),
      c("Rondoda refrenlərin arasında nə səslənir?", "Epizod", ["Afişa", "Himn"], "Epizodlar bir-birindən fərqlənir."),
      c("İki fərqli hissəli əsəri necə işarə edirik?", "A-B", ["A", "A-A"], "Fərqli hissələrə fərqli hərf qoyuruq."),
    ],
  },
  "mus-3-alet": {
    practice: ({ c, m }) => [
      m("Aləti növü ilə birləşdir.", [["nağara", "zərb"], ["tütək", "nəfəs"], ["kamança", "simli"]], "Nağaranı vururuq, tütəyi üfürürük, kamançanın simləri var."),
      c("Hansı alət üfürərək çalınır?", "Ney", ["Tar", "Dəf"], "Ney nəfəs alətidir.", { v: "🌬️" }),
      c("Tar nə ilə çalınır?", "Mizrabla", ["Kamanla", "Çubuqla"], "Mizrabla tarın simlərinə toxunurlar."),
      m("Milli alətimizə bənzəyən Avropa alətini tap.", [["çəng", "arfa"], ["kamança", "skripka"], ["tar", "gitara"]], "Çəng və arfanın simləri dartılır, kamança və skripka kamanla, tar və gitara mizrabla çalınır."),
    ],
    quiz: ({ c }) => [
      c("Hansı zərb alətidir?", "Dəf", ["Kamança", "Fleyta"], "Dəfi əllə vururlar."),
      c("Kamança nə ilə çalınır?", "Kamanla", ["Mizrabla", "Nəfəslə"], "Skripka kimi kamança da kamanla çalınır.", { v: "🎻" }),
      c("Birlikdə çıxış edən musiqiçilər dəstəsi nədir?", "Ansambl", ["Afişa", "Epizod"], "Ansambl birgə ifa deməkdir."),
      c("Hansı qədim milli simli alətimizdir?", "Qanun", ["Skripka", "Baraban"], "Qanunun çoxlu simi var."),
      c("Üfürməyi dayandırsaq, hansı alət susar?", "Tütək", ["Nağara", "Tar"], "Tütək nəfəslə səslənir."),
    ],
  },

  // ---------- Təsviri incəsənət ----------
  "inc-3-reng": {
    practice: ({ c, m }) => [
      m("Rəngləri qarışdır.", [["sarı + göy", "yaşıl"], ["sarı + qırmızı", "narıncı"], ["qırmızı + göy", "bənövşəyi"]], "İki əsas rəngdən bir qarışıq rəng alınır."),
      c("Hansı əsas rəngdir?", "Qırmızı", ["Yaşıl", "Narıncı"], "Əsas rənglər sarı, qırmızı və göydür."),
      c("Hansı isti rəngdir?", "Narıncı", ["Göy", "Bənövşəyi"], "Narıncı odu və günəşi xatırladır.", { v: "🔥" }),
      m("Kontrast cütləri tap.", [["qırmızı", "yaşıl"], ["sarı", "bənövşəyi"], ["göy", "narıncı"]], "Bu rənglər rəng dairəsində üz-üzə durur."),
    ],
    quiz: ({ c, n }) => [
      n("Neçə əsas rəng var?", 3, "Sarı, qırmızı və göy.", { v: "🎨" }),
      c("Yaşıl almaq üçün hansı rəngləri qarışdıraq?", "Sarı və göy", ["Sarı və qırmızı", "Qırmızı və göy"], "Sarı və göydən yaşıl alınır.", { v: "🟢" }),
      c("Qışın soyuğunu çəkmək istəyirsən. Hansı rəng uyğundur?", "Göy", ["Narıncı", "Qırmızı"], "Göy soyuq rəngdir.", { v: "❄️" }),
      c("Qırmızı gül hansı rəngin yanında ən parlaq görünər?", "Yaşıl", ["Narıncı", "Çəhrayı"], "Qırmızı və yaşıl kontrast rənglərdir.", { v: "🌹" }),
      c("Bir-birindən kəskin fərqlənən rənglər necə adlanır?", "Kontrast", ["Solğun", "Şəffaf"], "Kontrast \"əks\" deməkdir."),
    ],
  },
  "inc-3-xalca": {
    practice: ({ c, m }) => [
      m("Sözü mənası ilə birləşdir.", [["hana", "xalça dəzgahı"], ["əriş", "uzununa ip"], ["ilmə", "kiçik düyün"]], "Hanada ərişə ilmələr vurulur."),
      c("Sıranın davamını tap: 🔷🔶🔷🔶🔷 ...", "🔶", ["🔷", "⬛"], "Mavi və narıncı növbələşir. Bu, rəng ritmidir."),
      c("Xalça, əsasən, nədən toxunur?", "Yun iplərdən", ["Kağızdan", "Şüşədən"], "Yun ip möhkəm və istidir.", { v: "🐑" }),
      c("Təkrarlanan naxışlardan nə yaranır?", "Ornament", ["Portret", "Heykəl"], "Naxış ardıcıl təkrarlananda ornament olur."),
    ],
    quiz: ({ c, o }) => [
      c("Lətif Kərimov kim idi?", "Xalçaçı rəssam", ["Bəstəkar", "Kosmonavt"], "O, çoxlu xalça naxışı yaradıb."),
      c("Xalça hansı dəzgahda toxunur?", "Hanada", ["Pərgarda", "Pyedestalda"], "Hana xalça toxumaq üçün dəzgahdır."),
      c("Naxışda forma və rənglərin növbələşməsi nədir?", "Ritm", ["Temp", "Kölgə"], "Ritm həm musiqidə, həm də naxışda var."),
      c("Xalça Muzeyi hansı şəhərdədir?", "Bakıda", ["Şəkidə", "Lənkəranda"], "Muzey Bakıda yerləşir.", { v: "🏛️" }),
      o("Yeni xalça necə yaranır? Sıra ilə düz.", ["naxışı çəkirlər", "ərişi hanaya çəkirlər", "ilmələri vururlar", "xalça hazırdır"], "Əvvəlcə naxış düşünülür, sonra toxunur."),
    ],
  },
  "inc-3-janr": {
    practice: ({ c, m }) => [
      m("Janrı mövzusu ilə birləşdir.", [["portret", "insan"], ["mənzərə", "təbiət"], ["natürmort", "meyvə və qablar"]], "Rəsmin mövzusu onun janrını göstərir."),
      c("Qrafika əsəri nə ilə çəkilir?", "Karandaşla", ["Yağlı boya ilə", "Plastilinlə"], "Qrafikada xətlər əsasdır.", { v: "✏️" }),
      c("Uzaqdakı ağacı necə çəkək?", "Kiçik", ["Ən böyük", "Yaxındakı ilə eyni"], "Uzaqdakı əşya kiçik və solğun görünür.", { v: "🌲" }),
      c("Rəsm vərəqin küncünə sıxılıb. Nəyi düzəltmək lazımdır?", "Kompozisiyanı", ["Çərçivəni", "Rəssamın adını"], "Kompozisiya hissələrin düzgün yerləşməsidir."),
    ],
    quiz: ({ c }) => [
      c("Ofa nənəsinin üzünü çəkdi. Bu nədir?", "Portret", ["Mənzərə", "Natürmort"], "Portretdə insan təsvir olunur.", { v: "👵" }),
      c("Rəsmdə dağlar və çay var. Bu nədir?", "Mənzərə", ["Portret", "Natürmort"], "Mənzərədə təbiət çəkilir.", { v: "🏞️" }),
      c("Masanın üstündəki nar və səhəngin rəsmi nədir?", "Natürmort", ["Portret", "Mənzərə"], "Natürmortda əşyalar və meyvələr çəkilir."),
      c("Əlvan boyalarla çəkilən əsər necə adlanır?", "Rəngkarlıq", ["Qrafika", "Memarlıq"], "Rəngkarlığın əsas vasitəsi rəngdir.", { v: "🖌️" }),
      c("İki eyni evdən biri rəsmdə daha böyükdür. O haradadır?", "Yaxında", ["Uzaqda", "Göydə"], "Yaxındakı əşya daha böyük görünür.", { v: "🏠" }),
    ],
  },
  "inc-3-seher": {
    practice: ({ c, m }) => [
      m("Kim nə yaradır?", [["memar", "bina"], ["heykəltəraş", "heykəl"], ["xalçaçı", "xalça"]], "Hər sənətkarın öz işi var."),
      c("Şirvanşahlar sarayı Bakının hansı yerindədir?", "İçərişəhərdə", ["Bulvarda", "Hava limanında"], "Qız qalası da oradadır.", { v: "🏰" }),
      c("Heykəlin altlığı necə adlanır?", "Pyedestal", ["Hana", "Eskiz"], "Heykəl pyedestalın üstündə durur."),
      c("Muzeydə eksponata toxunmaq olar?", "Xeyr", ["Bəli", "Yalnız bir dəfə"], "Toxunsaq, nadir əşyalar korlana bilər.", { v: "🖐️" }),
    ],
    quiz: ({ c }) => [
      c("Muzeydə göstərilən əşyaya nə deyilir?", "Eksponat", ["Refren", "Trafaret"], "Eksponatlar muzeydə qorunur."),
      c("Paytaxtımızın rəmzi sayılan qala hansıdır?", "Qız qalası", ["Əlincə qalası", "Gülüstan qalası"], "Qız qalası Bakıdadır."),
      c("Tarixi şəxsə həsr olunan heykəl nədir?", "Abidə", ["Fənər", "Natürmort"], "Abidə tarixi şəxsi xatırladır."),
      c("Heykəl şəkildən nə ilə fərqlənir?", "Həcmlidir", ["Həmişə yaşıldır", "Yalnız kağızda olur"], "Heykələ hər tərəfdən baxmaq olar.", { v: "🗿" }),
      c("Muzeydə necə davranırıq?", "Sakit danışırıq", ["Qaçırıq", "Bərkdən mahnı oxuyuruq"], "Belə davransaq, hamı əsərlərə rahat baxar."),
    ],
  },

  // ---------- Texnologiya ----------
  "tex-3-alet": {
    practice: ({ c, m }, r) => {
      const a = r.int(2, 9);
      return [
        m("Aləti işi ilə birləşdir.", [["xətkeş", "ölçür"], ["qayçı", "kəsir"], ["pərgar", "dairə çəkir"]], "Hər işin öz aləti var."),
        c("Qayçını dostuna necə verirsən?", "Dəstəyi ona tərəf", ["Ucu ona tərəf", "Ataraq"], "Belə versən, heç kim əlini kəsməz.", { v: "✂️" }),
        c("İynəni harada saxlayırıq?", "İynə qabında", ["Ağzımızda", "Cibimizdə"], "İynə itsə, kiməsə bata bilər.", { v: "🧵" }),
        c(`Pərgarın ayaqlarını ${a} sm açıb dairə çəkdik. Dairənin radiusu neçədir?`, `${a} sm`, [`${a * 2} sm`, `${a + 1} sm`], "Pərgarın açılışı dairənin radiusuna bərabərdir."),
      ];
    },
    quiz: ({ c }) => [
      c("Mismarı nə ilə vururuq?", "Çəkiclə", ["Xətkeşlə", "İynə ilə"], "Çəkic zərbə alətidir.", { v: "🔨" }),
      c("Radius hansı məsafədir?", "Mərkəzdən kənara qədər", ["Dairənin ətrafı", "Vərəqin uzunluğu"], "Radius mərkəzi çevrə ilə birləşdirir.", { v: "⭕" }),
      c("Yapışqanla işləyəndən sonra nə edirik?", "Əllərimizi yuyuruq", ["Gözümüzü ovuşdururuq", "Yemək yeyirik"], "Yapışqan gözə və ağıza düşməməlidir."),
      c("Hansı hərəkət təhlükəlidir?", "Qayçı ilə qaçmaq", ["Masada oturub kəsmək", "Qayçını qutuya qoymaq"], "Yıxılsan, yaralana bilərsən."),
      c("Hansı deşici alətdir?", "İynə", ["Xətkeş", "Fırça"], "İynənin ucu itidir."),
    ],
  },
  "tex-3-meiset": {
    practice: ({ c, m, n }) => [
      n("Gündə ən azı neçə dəfə diş fırçalamaq lazımdır?", 2, "Səhər və yatmazdan əvvəl.", { v: "🦷" }),
      m("Süfrədə yerini tap.", [["çəngəl", "solda"], ["bıçaq", "sağda"], ["boşqab", "ortada"]], "Çəngəl solda, bıçaq və qaşıq sağda olur."),
      c("Əlləri nə vaxt yuyuruq?", "Yeməkdən əvvəl", ["Yalnız bayramda", "Yalnız yayda"], "Yeməkdən əvvəl və gəzintidən sonra əlləri sabunla yuyuruq.", { v: "🧼" }),
      c("Duz uzaqdadır. Nə edirsən?", "Xahiş edirəm, versinlər", ["Masanın üstündən dartınıram", "Qışqırıram"], "Nəzakətli xahiş hamının xoşuna gəlir.", { v: "🧂" }),
    ],
    quiz: ({ c }) => [
      c("Ağzında yemək var, sənə sual verdilər. Nə edirsən?", "Əvvəlcə uduram", ["Dərhal danışıram", "Süfrədən qaçıram"], "Dolu ağızla danışmaq həm ədəbsizlik, həm də təhlükəlidir."),
      c("Əlimizi yumasaq, nə ola bilər?", "Xəstələnə bilərik", ["Boyumuz uzanar", "Heç nə"], "Mikroblar əldən ağıza keçir.", { v: "🦠" }),
      c("Çəngəl boşqabın hansı tərəfinə qoyulur?", "Soluna", ["Sağına", "Altına"], "Çəngəl solda, bıçaq sağda olur.", { v: "🍴" }),
      c("Artıq qalan çörəyi nə edək?", "Saxlayıb sonra yeyək", ["Zibilə ataq", "Yerə ataq"], "Çörəkdə çox insanın əməyi var.", { v: "🍞" }),
      c("Hansı iş özünə xidmətdir?", "Yatağını yığmaq", ["Televizora baxmaq", "Yatmaq"], "Öz işini özün görmək böyüməkdir.", { v: "🛏️" }),
    ],
  },
  "tex-3-elisi": {
    practice: ({ c, m, o }) => [
      m("İşi materialı ilə birləşdir.", [["yapma", "plastilin"], ["tikiş", "iynə və sap"], ["origami", "bütöv kağız"]], "Hər əl işinin öz materialı var."),
      o("Aplikasiyanın sırasını düz.", ["hissələri çək", "qayçı ilə kəs", "fona yapışdır"], "Əvvəlcə çəkirik, sonra kəsirik, sonda yapışdırırıq."),
      c("Kiçik hissələrdən yığılan şəkil necə adlanır?", "Mozaika", ["Portret", "Radius"], "Mozaikada hissələr yan-yana düzülür.", { v: "🟦🟥🟩" }),
      c("Plastilindən ahtapot düzəldirik. Neçə ayaq lazımdır?", "8", ["4", "6"], "Ahtapota səkkizayaq da deyirlər.", { v: "🐙" }),
    ],
    quiz: ({ c }) => [
      c("Kağızdan kəsilən hissələri fona yapışdırdıq. Bu nədir?", "Aplikasiya", ["Origami", "Tikiş"], "Aplikasiyada hissələr fona yapışdırılır."),
      c("Origamidə əsas iş nədir?", "Kağızı qatlamaq", ["Kağızı yandırmaq", "Kağızı islatmaq"], "Origami kağızqatlama sənətidir.", { v: "🐦" }),
      c("Hansı fiqur həcmlidir?", "Plastilindən zebr", ["Karandaşla çəkilən zebr", "Kitabdakı zebr şəkli"], "Yapma fiquruna hər tərəfdən baxmaq olar.", { v: "🦓" }),
      c("Muncuqdan nə düzəltmək olar?", "Mozaika", ["Origami", "Mis qazan"], "Muncuqları yan-yana düzürük."),
      c("Parçanın qırağına kənar tikişi niyə vururuq?", "Sökülməsin deyə", ["Uzansın deyə", "İslansın deyə"], "Kənar tikişi qırağı möhkəm saxlayır.", { v: "🧵" }),
    ],
  },
  "tex-3-neqliyyat": {
    practice: ({ c, m }) => [
      m("Harada hərəkət edir?", [["təyyarə", "havada"], ["gəmi", "suda"], ["avtobus", "yolda"]], "Nəqliyyat yerdə, suda və havada olur."),
      c("Metro qatarı əsasən harada gedir?", "Yerin altında", ["Suda", "Havada"], "Metro yeraltı nəqliyyatdır.", { v: "🚇" }),
      m("Evdəki köməkçini işi ilə birləşdir.", [["soyuducu", "yeməyi qoruyur"], ["tozsoran", "tozu yığır"], ["paltaryuyan", "paltarı yuyur"]], "Bu maşınlar ev işini asanlaşdırır."),
      c("Elektrik cihazına necə toxunmaq olmaz?", "Yaş əllə", ["Quru əllə", "Böyüklərin yanında"], "Su cərəyanı keçirir, bu çox təhlükəlidir.", { v: "🔌" }),
    ],
    quiz: ({ c }) => [
      c("Tanker nə daşıyır?", "Neft", ["Yalnız sərnişin", "Qar"], "Tanker maye yük daşıyan gəmidir.", { v: "🚢" }),
      c("Hansı hava nəqliyyatıdır?", "Vertolyot", ["Qatar", "Qayıq"], "Vertolyot pərləri ilə uçur."),
      c("Hansı su nəqliyyatıdır?", "Yelkənli", ["Metro", "Hava şarı"], "Yelkənlini külək hərəkət etdirir.", { v: "🌊" }),
      c("Yemək yayda xarab olmasın deyə hara qoyuruq?", "Soyuducuya", ["Pəncərəyə", "Paltaryuyana"], "Soyuqda yemək uzun müddət qalır."),
      c("Tikintidə ağır yükü yuxarı nə qaldırır?", "Qaldırıcı kran", ["Tozsoran", "Velosiped"], "Kran ağır yükləri hündürə qaldırır.", { v: "🏗️" }),
    ],
  },
};
