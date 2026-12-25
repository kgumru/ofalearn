import type { Set2 } from "./questions.ts";

/** Exercises and tests of the Həyat bilgisi lessons in heyat.ts */
export const LIFE_QUESTIONS: Record<string, Set2> = {
  "hey-3-huquq": {
    practice: ({ c, m }) => [
      m("Hüququ uyğun nümunə ilə birləşdir.", [["Təhsil", "məktəbə getmək"], ["Sağlamlıq", "həkimə müraciət etmək"], ["İstirahət", "oyun oynamaq"]], "Hər hüquq həyatımızın bir hissəsini qoruyur."),
      c("Hansı halda uşağın hüququ pozulur?", "Onu işləməyə görə məktəbə buraxmırlar", ["Ona ev tapşırığı verirlər", "Ona vaxtında yatmağı deyirlər"], "Hər uşağın təhsil almaq hüququ var."),
      c("Kitab oxumaq üçün kitabxanaya getmək hansı hüquqa aiddir?", "Təhsil hüququna", ["Sağlamlıq hüququna", "Heç bir hüquqa"], "Kitabxana öyrənməyə kömək edir.", { v: "📚" }),
      c("Dərslərini oxumaq sənin nəyindir?", "Vəzifən", ["Bayramın", "Mükafatın"], "Hüquqların yanında vəzifələrimiz də var."),
    ],
    quiz: ({ c }) => [
      c("Hüquq nədir?", "İnsana məxsus olan haqq", ["Oyunda qazanılan xal", "Yalnız böyüklərə verilən hədiyyə"], "Hüquqlar hamıya, uşaqlara da aiddir."),
      c("Hüququn pozulsa, nə etməlisən?", "Etibar etdiyim böyüyə danışmalıyam", ["Heç kimə deməməliyəm", "Başqasını incitməliyəm"], "Susma, kömək istəmək düzgündür."),
      c("Sinif yoldaşını incidirlər. Hansı addım düzgündür?", "Müəllimə xəbər vermək", ["Görməzlikdən gəlmək", "Kənardan gülmək"], "Başqalarının hüququna da laqeyd qalmırıq."),
      c("Peyvənd olunmaq hansı hüquqa kömək edir?", "Sağlamlığı qorumaq", ["Oyun oynamaq", "Səyahət etmək"], "Peyvənd bizi bəzi xəstəliklərdən qoruyur.", { v: "🏥" }),
      c("Uşaqların oynamaq hüququ varmı?", "Bəli, hər uşağın var", ["Xeyr, yalnız böyüklərin var", "Yalnız əlaçıların var"], "Oyun və istirahət hər uşağın haqqıdır.", { v: "⚽" }),
    ],
  },
  "hey-3-keyfiyyet": {
    practice: ({ c, m, o }) => [
      m("Keyfiyyəti davranışla birləşdir.", [["Səbirli", "növbəsini gözləyir"], ["Cəsarətli", "səhvini boynuna alır"], ["Təvazökar", "uğuru ilə öyünmür"], ["Mehriban", "yoldaşına kömək edir"]], "Keyfiyyətimiz hərəkətimizdə görünür."),
      o("Hirslənəndə nə edək? Sıra ilə düz.", ["Dayan", "Dərindən nəfəs al", "Sakit danış"], "Əvvəl sakitləş, sonra danış."),
      c("Azər yarışda qalib gəldi və dedi: “Komandam çox yaxşı oynadı”. O necə uşaqdır?", "Təvazökar", ["Lovğa", "Səbirsiz"], "Azər uğurunu komandası ilə bölüşdü.", { v: "🏆" }),
      c("Güldanı təsadüfən sındırdın. Nə edərsən?", "Olanı düzgün danışaram", ["Pişiyin üstünə ataram", "Qırıqları gizlədərəm"], "Səhvi boynuna almaq cəsarətdir."),
    ],
    quiz: ({ c }) => [
      c("Hansı müsbət keyfiyyətdir?", "Səmimilik", ["Lovğalıq", "Kobudluq"], "Səmimi insan ürəkdən və düzgün danışır."),
      c("Lovğa insan nə edir?", "Özünü hamıdan üstün sayır", ["Dostlarını tərifləyir", "Kömək təklif edir"], "Lovğalıq insanları bizdən uzaqlaşdırır."),
      c("Dostunun sözünü tez-tez kəsən uşağa nə çatmır?", "Səbir", ["Güc", "Cəsarət"], "Səbirli insan danışanı axıra qədər dinləyir."),
      c("Yeni gələn şagird tək dayanıb. Mehriban uşaq nə edər?", "Onu oyuna çağırar", ["Ona gülər", "Üzünü çevirər"], "Bir dəvət yeni dostluğa yol açar."),
      c("Səbirli olmağa nə kömək edir?", "Dərindən nəfəs almaq", ["Qışqırmaq", "Tələsmək"], "Nəfəs məşqi sakitləşdirir."),
    ],
  },
  "hey-3-dinlemek": {
    practice: ({ c, m, o }) => [
      c("Leyla mahnının sözlərinə diqqət edir və mənasını anlayır. O nə edir?", "Dinləyir", ["Yalnız eşidir", "Yatır"], "Dinləyəndə diqqət edir və anlayırıq.", { v: "🎵" }),
      m("Cümlələri tamamla.", [["Danışana", "baxırıq"], ["Sözünü", "kəsmirik"], ["Anlamayanda", "sual veririk"]], "Bunlar yaxşı dinləyicinin qaydalarıdır."),
      o("Müzakirənin düzgün gedişini düz.", ["Yoldaşını axıra qədər dinlə", "Anlamadığını soruş", "Öz fikrini de"], "Əvvəl anla, sonra cavab ver."),
      c("Dostunla razı deyilsən. Necə demək yaxşıdır?", "“Mən başqa cür düşünürəm”", ["“Sən heç nə bilmirsən”", "“Səninlə danışmıram”"], "Fikrə etiraz et, insanı incitmə."),
    ],
    quiz: ({ c }) => [
      c("Eşitməklə dinləməyin fərqi nədir?", "Dinləyəndə mənaya diqqət edirik", ["Heç bir fərqi yoxdur", "Eşidəndə həmişə sual veririk"], "Dinləmək diqqət istəyir."),
      c("Başqasının fikrini dinləmək o deməkdir ki,...", "ona hörmət edirik", ["mütləq razılaşmalıyıq", "öz fikrimiz olmamalıdır"], "Dinləyib sonra yenə öz fikrində qala bilərsən."),
      c("Müzakirədə hansı sual faydalıdır?", "Niyə belə düşünürsən?", ["Nə vaxt susacaqsan?", "Sənə nə var?"], "“Niyə?” sualı fikri anlamağa kömək edir."),
      c("Yoldaşın danışanda nə etmək düzgün deyil?", "Sözünü kəsmək", ["Ona baxmaq", "Başını tərpədib təsdiqləmək"], "Növbə ilə danışanda hamı eşidilir."),
      c("Fərqli fikirlərə hörmət nəyi qoruyur?", "Dostluğu", ["Səssizliyi", "Mübahisəni"], "Hörmət olan yerdə insanlar birgə işləyə bilir."),
    ],
  },
  "hey-3-dost": {
    practice: ({ c, m, o }) => [
      m("Atalar sözünü tamamla.", [["Dost dar gündə", "tanınar"], ["Dostunu mənə göstər,", "sənin kim olduğunu deyim"], ["Dost yolunda", "boran da olar, qar da"]], "Atalar sözləri əsl dostluğu öyrədir."),
      c("Hansı əsl dostun hərəkəti deyil?", "Səni aldatmaq", ["Səni dinləmək", "Sənə kömək etmək"], "Dostluğun əsası düzlükdür."),
      o("Dostunla barışmaq üçün addımları düz.", ["Sakitləş", "Onu dinlə", "Üzr istə", "Yenidən birlikdə oynayın"], "Söhbət küsülülüyü həll edir."),
      c("Dostun misalı başa düşmür. Əsl kömək hansıdır?", "Həll yolunu izah etmək", ["Cavabı onun yerinə yazmaq", "Ona gülmək"], "İzah etsən, növbəti dəfə özü həll edəcək."),
    ],
    quiz: ({ c }) => [
      c("Küçədə görüb salamlaşdığın, az tanıdığın insan kimdir?", "Tanış", ["Ən yaxın dost", "Qardaş"], "Tanışımız çox, yaxın dostumuz isə az olur.", { v: "👋" }),
      c("Dostunun səhvini görsən, nə edərsən?", "Mehribanlıqla ona deyərəm", ["Hamının içində ona gülərəm", "Səhvini gizlətməyə kömək edərəm"], "Dost düzünü deyir, amma incitmir."),
      c("Sədaqətli dost necədir?", "Çətin gündə də yanındadır", ["Yalnız bayramda gəlir", "Yalnız hədiyyə alanda gəlir"], "Sədaqət çətin gündə bilinir."),
      c("Dostunun qələmi yoxdur, səndə ikisi var. Nə edərsən?", "Birini ona verərəm", ["Qələmləri gizlədərəm", "Müəllimə şikayət edərəm"], "Dostlar bölüşməyi bacarır.", { v: "✏️" }),
      c("Dostun sirr kimi dedi ki, onu incidirlər. Nə etmək düzgündür?", "Böyükdən kömək istəmək", ["Heç kimə deməmək", "Bunu zarafata çevirmək"], "Təhlükəli sirr saxlanmır. Kömək istəmək sədaqətsizlik deyil."),
    ],
  },
  "hey-3-birge": {
    practice: ({ c, m, n }, r) => {
      const k = r.int(3, 6), each = r.int(3, 8);
      return [
        n(`${k} dost birlikdə həyətdə ağac əkdi. Hərəsi ${each} ağac əkdi. Cəmi neçə ağac oldu?`, k * each, `${k} · ${each} = ${k * each}. Birlikdə nə qədər iş görmək olar!`, { v: "🌳" }),
        m("Yeri oradakı ümumi işlə birləşdir.", [["Sinif", "birlikdə öyrənmək"], ["Komanda", "birlikdə oynamaq"], ["Ailə", "bir evdə yaşamaq"]], "İnsanları ümumi iş və məqsəd birləşdirir."),
        c("“Tək əldən səs çıxmaz” nə deməkdir?", "Birlikdə iş daha yaxşı alınır", ["Əl çalmaq olmaz", "Tək qalmaq yaxşıdır"], "Bir əllə əl çala bilmirik, iki əl lazımdır.", { v: "👏" }),
        c("Sinif təmizliyində ən yaxşı yol hansıdır?", "İşi hamı arasında bölmək", ["Hər şeyi bir nəfərə tapşırmaq", "Heç nə etməmək"], "Bölünən iş tez bitir."),
      ];
    },
    quiz: ({ c }) => [
      c("Cəmiyyət nədir?", "Birgə yaşayan və fəaliyyət göstərən insanlar", ["Tək yaşayan bir insan", "Boş bir küçə"], "Bizi ümumi məqsədlər və qaydalar birləşdirir."),
      c("Qarışqalar iri yemi yuvaya necə aparır?", "Birlikdə çəkərək", ["Ən kiçiyinə tapşıraraq", "Külək gözləyərək"], "Qüvvələr birləşəndə ağır yük də tərpənir.", { v: "🐜" }),
      c("Avtobus dayanacağında hansı davranış düzgündür?", "Növbəni gözləmək", ["Hamını itələmək", "Yolun ortasında durmaq"], "Ümumi qaydalar hamının rahatlığı üçündür.", { v: "🚌" }),
      c("Hansı ümumi mülkiyyətdir?", "Parkdakı oturacaq", ["Sənin diş fırçan", "Dostunun gündəliyi"], "Ümumi əşyanı hamı qorumalıdır."),
      c("Yaşlı qonşu ağır çanta aparır. Nə edərsən?", "Kömək təklif edərəm", ["Yolumu dəyişərəm", "Kənardan baxaram"], "Bir-birinə kömək cəmiyyəti möhkəm edir."),
    ],
  },
  "hey-3-milli": {
    practice: ({ c, m, o }) => [
      m("Tarixi bayramla birləşdir.", [["17 noyabr", "Milli Dirçəliş Günü"], ["8 noyabr", "Zəfər Günü"], ["9 noyabr", "Dövlət Bayrağı Günü"]], "Noyabr ayında üç əlamətdar günümüz var."),
      o("Atalar sözünü qur.", ["El", "bir olsa,", "dağ oynadar", "yerindən."], "Birlik insanlara böyük güc verir."),
      c("1988-ci ildə xalq Bakının hansı yerinə toplaşdı?", "Mərkəzi meydana", ["Hava limanına", "Dəniz vağzalına"], "Həmin meydan indi Azadlıq meydanı adlanır."),
      c("“Dəmir yumruq” nəyin rəmzidir?", "Birliyin və gücün", ["İdman zalının", "Tənbəlliyin"], "Beş barmaq birləşəndə yumruq olur.", { v: "✊" }),
    ],
    quiz: ({ c, n }) => [
      c("Milli birlik nədir?", "Xalqın bir məqsəd üçün birləşməsi", ["Hərənin yalnız özünü düşünməsi", "Bir idman yarışı"], "Birlik çətin gündə xalqa güc verir."),
      c("Milli Dirçəliş Günü nə vaxtdır?", "17 noyabr", ["1 iyun", "31 dekabr"], "Bu gün 1988-ci ilin hadisələrini xatırladır."),
      c("İnsanlar 1988-ci ildə meydanda nə tələb edirdi?", "Azadlıq", ["Yeni oyuncaq", "Uzun tətil"], "Meydanda “Azadlıq” və “Müstəqillik” sözləri səslənirdi."),
      n("Vətən müharibəsində Zəfər neçənci ildə qazanıldı?", 2020, "Zəfər 2020-ci ildə qazanıldı."),
      c("Topxana meşəsi hansı şəhərin yaxınlığındadır?", "Şuşanın", ["Lənkəranın", "Sumqayıtın"], "Topxana meşəsi Şuşa yaxınlığındadır.", { v: "🌲" }),
    ],
  },
  "hey-3-fosil": {
    practice: ({ c, m }) => [
      m("Həyati prosesi nümunə ilə birləşdir.", [["Qidalanma", "inək ot yeyir"], ["Böyümə", "tumurcuq ağac olur"], ["Çoxalma", "toyuğun cücəsi çıxır"], ["Hərəkət", "balıq üzür"]], "Bu proseslər canlıları cansızlardan ayırır."),
      c("Hansı canlıdır?", "Kaktus", ["Daş", "Oyuncaq ayı", "Bulud"], "Kaktus qidalanır, böyüyür və çoxalır.", { v: "🌵" }),
      c("Küsdüm gülünə toxunanda nə baş verir?", "Yarpaqları yığılır", ["Rəngi dərhal qaralır", "Uçub gedir"], "Bitki də ətrafdakı dəyişikliyə cavab verir."),
      c("Dinozavrlar haqqında nədən öyrənirik?", "Fosillərdən", ["Köhnə fotoşəkillərdən", "Videolardan"], "Dinozavrlar yaşayanda hələ insan yox idi.", { v: "🦖" }),
    ],
    quiz: ({ c }) => [
      c("Fosil nədir?", "Qədim canlının qalığı və ya izi", ["Yeni əkilmiş toxum", "Rəngli plastilin"], "Fosillər keçmişdən xəbər verir.", { v: "🐚" }),
      c("Canlılar nəfəs alanda havadan nə götürür?", "Oksigen", ["Tüstü", "Toz"], "Oksigen yaşamaq üçün lazımdır."),
      c("Səhrada balıq fosili tapıldı. Bu nəyi göstərir?", "Orada nə vaxtsa su olub", ["Balıqlar qumda yaşayır", "Balığı külək gətirib"], "Balıq suda yaşayır, deməli, əvvəllər orada su var idi.", { v: "🐟" }),
      c("Robot hərəkət edir. O canlıdırmı?", "Xeyr, o böyümür və çoxalmır", ["Bəli, çünki hərəkət edir", "Bəli, çünki danışır"], "Canlıda bütün həyati proseslər olur.", { v: "🤖" }),
      c("Heyvanlara hərəkət nə üçün lazımdır?", "Qida tapmaq və təhlükədən qaçmaq üçün", ["Rəngini dəyişmək üçün", "Daşa çevrilmək üçün"], "Hərəkət onlara yaşamağa kömək edir."),
    ],
  },
  "hey-3-skelet": {
    practice: ({ c, m }) => [
      m("Sümükləri qoruduğu orqanla birləşdir.", [["Kəllə", "beyin"], ["Qabırğalar", "ürək və ağciyərlər"], ["Onurğa", "onurğa beyni"]], "Skelet içimizdəki zərif orqanlara qalxan olur."),
      c("Skelet nədən təşkil olunub?", "Sümüklərdən", ["Əzələlərdən", "Damarlardan"], "Sümüklər birləşib skeleti yaradır.", { v: "🦴" }),
      c("Qolumuzu bükəndə nə baş verir?", "Bir əzələ yığılır, o biri boşalır", ["Sümük əyilir", "Bütün əzələlər itir"], "Əzələlər növbə ilə işləyir.", { v: "💪" }),
      c("Velosiped sürəndə başımızı nə qoruyur?", "Dəbilqə", ["Əlcək", "Eynək"], "Kəllə möhkəmdir, amma dəbilqə onu güclü zərbədən qoruyur.", { v: "🚲" }),
    ],
    quiz: ({ c }) => [
      c("Skelet olmasaydı, nə olardı?", "Bədən dik dura bilməzdi", ["Daha sürətli qaçardıq", "Saçımız uzanmazdı"], "Skelet bədənin dayağıdır."),
      c("Sümükləri nə hərəkət etdirir?", "Əzələlər", ["Dırnaqlar", "Saçlar"], "Əzələ yığılanda sümüyü çəkir."),
      c("Hansı orqan əzələlidir və dayanmadan işləyir?", "Ürək", ["Diş", "Kəllə"], "Ürək yığılıb boşalaraq qanı qovur.", { v: "❤️" }),
      c("Sümüklərin möhkəm olmasına nə kömək edir?", "Süd məhsulları və hərəkət", ["Çoxlu konfet", "Bütün günü uzanmaq"], "Süd, pendir və qatıqda sümüyə lazım olan kalsium var.", { v: "🥛" }),
      c("Uşaq böyüdükcə sümükləri necə dəyişir?", "Böyüyür", ["Kiçilir", "Yox olur"], "Sümüklər uzandıqca boyumuz da artır."),
    ],
  },
  "hey-3-qidalanma": {
    practice: ({ c, m, n }, r) => {
      const days = r.int(3, 9);
      return [
        m("Qidanı qrupu ilə birləşdir.", [["Alma", "meyvə"], ["Yerkökü", "tərəvəz"], ["Pendir", "süd məhsulu"], ["Makaron", "taxıl məhsulu"]], "Hər gün müxtəlif qruplardan yemək faydalıdır."),
        n(`Aysel dişlərini gündə 2 dəfə fırçalayır. ${days} gündə neçə dəfə fırçalayar?`, 2 * days, `2 · ${days} = ${2 * days}.`, { v: "🦷" }),
        c("Qida piramidasının ən üstündə nə var?", "Yağlı və şirin qidalar", ["Tərəvəzlər", "Taxıl məhsulları"], "Üst hissə dardır, deməli, onlardan az yeyirik."),
        c("Hansı qəlyanaltı daha faydalıdır?", "Alma və qoz", ["Çips və qazlı su", "Bir qutu konfet"], "Meyvə və qoz bədənə lazımi maddələr verir.", { v: "🍎" }),
      ];
    },
    quiz: ({ c }) => [
      c("Bədənimizi ən çox enerji ilə təmin edən qrup hansıdır?", "Çörək və taxıl məhsulları", ["Duz və ədviyyat", "Su və buz"], "Taxıl məhsulları bədənin yanacağıdır.", { v: "🍞" }),
      c("Süd məhsulları nə üçün vacibdir?", "Sümük və dişlər üçün", ["Dırnaqları boyamaq üçün", "Yuxunu qaçırmaq üçün"], "Onlarda kalsium var."),
      c("Dişlərin çürüməsinə nə səbəb ola bilər?", "Çox şirniyyat yemək", ["Dişləri fırçalamaq", "Su içmək"], "Şəkər dişlərə zərər verən bakteriyaları qidalandırır.", { v: "🍭" }),
      c("Dişləri nə vaxt fırçalamaq lazımdır?", "Səhər və axşam", ["Həftədə bir dəfə", "Yalnız bayramda"], "Gündə ən azı iki dəfə."),
      c("İsti havada niyə çox su içirik?", "Tərlə su itiririk", ["Su bizi ağırlaşdırır", "Yemək yeməmək üçün"], "İtirdiyimiz suyu yerinə qaytarmalıyıq.", { v: "💧" }),
    ],
  },
  "hey-3-qida": {
    practice: ({ c, m, n }, r) => {
      const day = r.int(2, 12), keep = r.int(5, 14);
      return [
        n(`Yoğurt mayın ${day}-də hazırlanıb və ${keep} gün yararlıdır. Son istifadə günü mayın neçəsidir?`, day + keep, `${day} + ${keep} = ${day + keep}. Bu gündən sonra onu yemirik.`, { v: "📅" }),
        m("Məhsulu saxlanma yeri ilə birləşdir.", [["Süd", "soyuducu"], ["Dondurma", "dondurucu"], ["Un", "quru, sərin rəf"]], "Düzgün saxlanan qida daha gec xarab olur."),
        c("Yoğurtun tarixi keçməyib, amma üstündə kif var. Nə edək?", "Yeməyək və böyüklərə deyək", ["Qarışdırıb yeyək", "Kifi götürüb qalanını yeyək"], "Kifin gözlə görünməyən hissəsi dərinə yayıla bilər."),
        c("Hansı məhsulu almaq olar?", "Qabı bütöv, vaxtı keçməmiş", ["Qapağı açıq", "Qutusu şişmiş"], "Şişmiş və açıq qablar təhlükəlidir."),
      ];
    },
    quiz: ({ c }) => [
      c("Yararlılıq müddəti nəyi bildirir?", "Məhsulu nə vaxta qədər yemək olar", ["Məhsul nə qədər ağırdır", "Məhsul neçəyədir"], "Bu müddət bitəndən sonra məhsul təhlükəli ola bilər."),
      c("Qida zəhərlənməsinin əlaməti hansıdır?", "Ürəkbulanma və qarın ağrısı", ["Yaxşı əhval", "Aclıq"], "Belə olanda dərhal böyüklərə de, həkim lazımdır.", { v: "🤢" }),
      c("Qidanı yuyucu maddənin yanında niyə saxlamırıq?", "Zərərli maddə qidaya qarışa bilər", ["Qida soyuyar", "Rəngləri uyğun gəlməz"], "Kimyəvi maddələr ayrıca yerdə saxlanır.", { v: "🧴" }),
      c("Süd isti yerdə çox qalsa, nə olar?", "Turşuyar", ["Daha təzə olar", "Suya çevrilər"], "İstidə bakteriyalar tez çoxalır.", { v: "🥛" }),
      c("Günəşin altında çox qalmış plastik qabdakı suyu içmək olarmı?", "Yaxşısı budur, içməyək", ["Bəli, daha dadlıdır", "Bəli, istənilən qədər"], "İsti plastikdən suya zərərli maddələr keçə bilər."),
    ],
  },
  "hey-3-xestelik": {
    practice: ({ c, m, o }) => [
      o("Əllərini necə yuyursan? Sıra ilə düz.", ["Əlləri islat", "Sabunla sürt", "Su ilə yaxala", "Dəsmalla qurula"], "Sabunla ən azı 20 saniyə sürtmək lazımdır."),
      m("Cümlənin davamını tap.", [["Asqıranda", "ağzını və burnunu ört"], ["Hərarətin olanda", "böyüklərə de"], ["Çöldən gələndə", "əllərini yu"]], "Kiçik vərdişlər böyük qoruyucudur."),
      c("Hərarəti nə ilə ölçürük?", "Termometrlə", ["Xətkeşlə", "Tərəzi ilə"], "Sağlam insanın hərarəti təxminən 36–37 dərəcə olur.", { v: "🌡️" }),
      c("Boğazın ağrıyır, halsızsan. Nə edərsən?", "Evdə böyüklərə deyərəm", ["Özüm dərman seçib içərəm", "Heç kimə deməyib qaçışaram"], "Dərmanı yalnız böyüklər, həkimin məsləhəti ilə verir."),
    ],
    quiz: ({ c }) => [
      c("Mikroblar necədir?", "Gözlə görünməyəcək qədər kiçik", ["Pişik boyda", "Yalnız qışda yaşayan"], "Onları mikroskopla görmək olur.", { v: "🔬" }),
      c("Salfet yoxdursa, nəyin içinə asqırmaq düzgündür?", "Dirsəyinin", ["Ovcunun", "Dostunun kürəyinin"], "Ovcunla sonra qapıya, qələmə toxunursan, dirsəyinlə isə yox.", { v: "🤧" }),
      c("Hansı xəstəliyin əlaməti ola bilər?", "Yüksək hərarət", ["Gülmək", "Yaxşı iştaha"], "Hərarət bədənin mikroblarla mübarizəsini göstərir."),
      c("Xəstələnməmək üçün hansı vərdiş faydalıdır?", "Havaya uyğun geyinmək", ["Gecə yatmamaq", "Başqasının stəkanından içmək"], "Yuxu, qida, təmizlik və geyim bizi qoruyur."),
      c("Müalicəni kim təyin edir?", "Həkim", ["Sinif yoldaşı", "Satıcı"], "Həkim xəstəliyin səbəbini tapıb yol göstərir."),
    ],
  },
  "hey-3-firlanma": {
    practice: ({ c, m, n }, r) => {
      const h = r.int(8, 15), days = r.int(2, 4);
      return [
        m("Sözü mənası ilə birləşdir.", [["Xəyali ox", "Yerin mərkəzindən keçən düz xətt"], ["Sutka", "gecə və gündüz birlikdə"], ["Gündüz", "Yerin Günəşə baxan tərəfi"]], "Yerin fırlanması bu üç sözlə izah olunur."),
        n(`${days} sutka neçə saatdır?`, 24 * days, `24 · ${days} = ${24 * days}.`, { v: "⏰" }),
        n(`Tokio vaxtı Bakıdan 5 saat irəlidir. Bakıda saat ${h}:00-dırsa, Tokioda saat neçədir?`, h + 5, `${h} + 5 = ${h + 5}.`, { v: "🗼" }),
        c("Fənər yandırılmış qaranlıq otaqda qlobusu fırladırıq. İşıq düşən tərəf nəyi göstərir?", "Gündüzü", ["Gecəni", "Qışı"], "Fənər Günəşin, qlobus Yerin modelidir.", { v: "🔦" }),
      ];
    },
    quiz: ({ c }) => [
      c("Gecə ilə gündüzün növbələşməsinin səbəbi nədir?", "Yerin öz oxu ətrafında fırlanması", ["Buludların hərəkəti", "Günəşin sönüb-yanması"], "Günəş həmişə parlayır, Yer isə fırlanır."),
      c("Yer öz oxu ətrafında bir dövrü nə qədər vaxta başa vurur?", "Təxminən 24 saata", ["Təxminən bir aya", "Təxminən bir ilə"], "Bu müddət bir sutkadır."),
      c("Səhər harada tez açılır?", "Tokioda", ["Bakıda", "Hər ikisində eyni anda"], "Tokio Bakıdan şərqdədir, Günəş orada tez doğur.", { v: "🌅" }),
      c("Yerin oxunu görmək olarmı?", "Xeyr, o xəyalidir", ["Bəli, o dəmirdəndir", "Yalnız gecə görünür"], "Ox yalnız fırlanmanı izah etmək üçün təsəvvür olunur."),
      c("Bayquş gecə ova çıxır. Bu nəyə nümunədir?", "Gecə-gündüzə uyğunlaşmağa", ["Yerin forması", "Fəsillərin adına"], "Canlılar gecə və gündüzə uyğun yaşayır.", { v: "🦉" }),
    ],
  },
  "hey-3-kolge": {
    practice: ({ c, m }) => [
      m("Materialı işıqla davranışı ilə birləşdir.", [["Təmiz şüşə", "işığı keçirir"], ["Taxta", "işığın yolunu kəsir"], ["Güzgü", "işığı əks etdirir"]], "Kölgə işığın yolu kəsiləndə yaranır."),
      c("Əlini fənərə yaxınlaşdırdın. Divardakı kölgə necə dəyişdi?", "Böyüdü", ["Kiçildi", "Rəngləndi"], "İşıq mənbəyinə yaxın əşya işığı daha çox kəsir.", { v: "🔦" }),
      c("Hansı əşyanın tünd kölgəsi olar?", "Kitabın", ["Təmiz pəncərə şüşəsinin", "Havanın"], "Kitab qeyri-şəffafdır.", { v: "📖" }),
      c("İşıq sol tərəfdən düşürsə, kölgə hansı tərəfdə olar?", "Sağda", ["Solda", "Yuxarıda"], "Kölgə işığın əks tərəfinə düşür."),
    ],
    quiz: ({ c }) => [
      c("Kölgə nə vaxt yaranır?", "Əşya işığın yolunu kəsəndə", ["İşıq olmayanda", "Yalnız yağış yağanda"], "Kölgə üçün işıq və qeyri-şəffaf əşya lazımdır."),
      c("Akvariumda balığı niyə görürük?", "Şüşə və su şəffafdır", ["Balıq işıq saçır", "Şüşə qeyri-şəffafdır"], "Şəffaf material işığı keçirir.", { v: "🐠" }),
      c("Hansı qeyri-şəffafdır?", "Karton", ["Təmiz su", "Pəncərə şüşəsi"], "Karton işığı keçirmir, arxasını görmürük."),
      c("Qaranlıq otaqda kölgən niyə yoxdur?", "İşıq yoxdur", ["Otaq kiçikdir", "Sən şəffafsan"], "Kölgə üçün mütləq işıq mənbəyi olmalıdır."),
      c("Pərdəni qeyri-şəffaf parçadan niyə tikirlər?", "Günəş işığını saxlamaq üçün", ["Səs çıxarmaq üçün", "Suyu keçirmək üçün"], "Belə pərdə otağı kölgəli edir."),
    ],
  },
  "hey-3-kolgeyeri": {
    practice: ({ c, m, o }) => [
      m("Vaxtı kölgə ilə birləşdir.", [["Səhər", "uzun, bir tərəfdə"], ["Günorta", "ən qısa"], ["Axşamüstü", "uzun, o biri tərəfdə"]], "Günəş nə qədər alçaqdadırsa, kölgə bir o qədər uzundur."),
      c("Ağacın kölgəsi niyə yerini dəyişir?", "Yer fırlanır, işıq başqa tərəfdən düşür", ["Ağac yavaş-yavaş gəzir", "Külək kölgəni aparır"], "Ağac yerindədir, Günəşə görə vəziyyəti dəyişir.", { v: "🌳" }),
      o("Günəş saatını düzəldək. Sıra ilə düz.", ["Dairənin ortasına çubuq bərkit", "Günəşli yerə qoy", "Hər saat kölgənin yerini işarələ"], "Sabah işarələrə baxıb vaxtı bilə bilərsən."),
      c("Səhər oturduğunuz kölgəlikdə bir saat sonra gün var. Səbəb nədir?", "Kölgə yerini dəyişib", ["Günəş yerə yaxınlaşıb", "Ağac kiçilib"], "Kölgə gün ərzində yerini dəyişir.", { v: "🧺" }),
    ],
    quiz: ({ c }) => [
      c("Kölgə nə vaxt ən qısa olur?", "Günorta", ["Səhər tezdən", "Axşamüstü"], "Günorta Günəş ən yüksəkdə olur.", { v: "☀️" }),
      c("Günəş saatında vaxtı nə göstərir?", "Çubuğun kölgəsi", ["Batareya", "Suyun səsi"], "Kölgə dairənin üstündə yerini dəyişir."),
      c("Günəş saatı nə vaxt işləmir?", "Gecə", ["Günorta", "Günəşli səhər"], "Gecə Günəş işığı yoxdur, çubuğun kölgəsi düşmür.", { v: "🌙" }),
      c("Günəş göydə alçaqdadır. Kölgən necədir?", "Uzun", ["Çox qısa", "Mavi"], "İşıq yandan düşəndə kölgə uzanır."),
      c("Səhər kölgə evin bir tərəfində idi. Axşamüstü harada olacaq?", "Əks tərəfində", ["Eyni yerdə", "Damın içində"], "İşığın gəldiyi tərəf dəyişir, kölgə də əksinə keçir.", { v: "🏠" }),
    ],
  },
  "hey-3-xasse": {
    practice: ({ c, m }) => [
      m("Xassəni nümunə ilə birləşdir.", [["Elastik", "rezin bant"], ["Kövrək", "şüşə stəkan"], ["Plastik xassəli", "plastilin"]], "Dartılır, sınır və ya yeni formada qalır: xassələr fərqlidir."),
      c("Rezin bandı dartıb buraxdın. Nə olar?", "Əvvəlki formasına qayıdar", ["Uzun qalar", "Parça-parça sınar"], "Bu xassə elastiklikdir."),
      c("Hansı əşya yerə düşəndə daha tez sınar?", "Keramik fincan", ["Metal qaşıq", "Rezin top"], "Keramika kövrəkdir.", { v: "☕" }),
      c("Mis məftili əydin və o elə qaldı. Bu hansı xassədir?", "Plastiklik", ["Kövrəklik", "Şəffaflıq"], "Plastik xassəli material yeni formasını saxlayır."),
    ],
    quiz: ({ c }) => [
      c("Elastiklik nədir?", "Dartılıb yenidən əvvəlki formasına qayıtmaq", ["Zərbədən sınmaq", "Suda həll olmaq"], "Rezin elastik materialdır."),
      c("Stəkan sındı. Nə etmək lazımdır?", "Toxunmayıb böyükləri çağırmaq", ["Qırıqları əllə yığmaq", "Üstündən keçmək"], "Şüşə qırıqları çox kəsicidir."),
      c("Yağışda islanan kağız niyə yararsız olur?", "Suyu hopdurur və cırılır", ["Şüşəyə çevrilir", "Elastik olur"], "Kağız suya davamlı deyil.", { v: "📄" }),
      c("Zərbədən sınmayan, amma əyilən material hansıdır?", "Alüminium folqa", ["Şüşə", "Saxsı"], "Alüminium metaldır və plastik xassəlidir."),
      c("Rezin əşyanı oddan niyə uzaq saxlayırıq?", "İstidən əriyir və yanır", ["Oddan bərk donur", "Səs çıxarır"], "Rezin istiliyə davamsızdır.", { v: "🔥" }),
    ],
  },
  "hey-3-istifade": {
    practice: ({ c, m }) => [
      m("Əşyanı materialı ilə birləşdir.", [["Pəncərə", "şüşə"], ["Köynək", "parça"], ["Dəftər", "kağız"], ["Tava", "metal"]], "Hər material öz işinə uyğundur."),
      c("Yağış çəkməsi üçün hansı material uyğundur?", "Rezin", ["Kağız", "Yun"], "Rezin su keçirmir və yumşaqdır.", { v: "🌧️" }),
      c("Salfet hansı xassəsinə görə masanı qurudur?", "Suyu hopdurur", ["Şəffafdır", "Bərkdir"], "Kağız salfet suyu özünə çəkir."),
      c("Boş plastik butulkanı nə edək?", "Təkrar emal qutusuna ataq", ["Çaya ataq", "Meşədə qoyaq"], "Plastik təbiətdə çox uzun müddət qalır.", { v: "♻️" }),
    ],
    quiz: ({ c }) => [
      c("Eynək üçün hansı xassə vacibdir?", "Şəffaflıq", ["Suyu hopdurmaq", "Tez yanmaq"], "Eynəyin arxasından görməliyik.", { v: "👓" }),
      c("Çətiri kağızdan düzəltsək, nə olar?", "Yağışda islanıb cırılar", ["Daha möhkəm olar", "Bizi isidər"], "Çətir üçün su keçirməyən material lazımdır.", { v: "☂️" }),
      c("Plastik qabın şüşə qabdan üstünlüyü nədir?", "Yüngüldür və asan sınmır", ["İstiyə daha davamlıdır", "Təbiətdə tez yox olur"], "Amma plastik istiyə davamsızdır və təbiəti çirkləndirir."),
      c("Saç bağı niyə rezindən olur?", "Elastikdir", ["Kövrəkdir", "Şəffafdır"], "Rezin dartılır, sonra yığılıb saçı saxlayır."),
      c("Tava niyə kağızdan deyil?", "Kağız odda yanır", ["Kağız ağırdır", "Kağız bərkdir"], "Bişirmək üçün istiyə davamlı metal lazımdır.", { v: "🍳" }),
    ],
  },
  "hey-3-istilik": {
    practice: ({ c, m, n }, r) => {
      const a = r.int(12, 18), up = r.int(3, 9);
      return [
        n(`Səhər hava ${a} °C idi. Günortaya ${up} dərəcə isindi. İndi neçə dərəcədir?`, a + up, `${a} + ${up} = ${a + up} °C.`, { v: "🌡️" }),
        m("Temperaturu uyğun halla birləşdir.", [["0 °C", "su donur"], ["100 °C", "su qaynayır"], ["36–37 °C", "sağlam insanın bədəni"]], "Bu ədədləri yadda saxlamaq faydalıdır."),
        c("Hansı yanacaqdır?", "Odun", ["Daş", "Su"], "Odun yananda istilik və işıq verir.", { v: "🔥" }),
        c("Kibrit tapdın. Nə edərsən?", "Böyüyə verərəm", ["Yandırıb baxaram", "Cibimdə gizlədərəm"], "Od oyuncaq deyil."),
      ];
    },
    quiz: ({ c, n }, r) => {
      const hot = r.int(60, 80), drop = r.int(15, 30);
      return [
        c("Temperaturu hansı cihaz ölçür?", "Termometr", ["Tərəzi", "Saat"], "Termometr dərəcəni göstərir."),
        c("“°C” necə oxunur?", "Dərəcə Selsi", ["Santimetr", "Saniyə"], "Temperaturun vahididir."),
        n(`Çay ${hot} °C idi, soyuyanda ${drop} dərəcə azaldı. Neçə dərəcə oldu?`, hot - drop, `${hot} − ${drop} = ${hot - drop} °C.`, { v: "☕" }),
        c("Şam yananda ətrafa nə yayılır?", "İşıq və istilik", ["Yalnız soyuq", "Su"], "Yanan maddə həm işıq, həm istilik verir."),
        c("Hansı su daha istidir?", "45 °C", ["20 °C", "10 °C"], "Dərəcə böyükdürsə, su daha istidir."),
      ];
    },
  },
  "hey-3-kecirme": {
    practice: ({ c, m }) => [
      m("Əşyanı uyğun izahla birləşdir.", [["Metal qazan", "istiliyi yeməyə ötürür"], ["Taxta qulp", "əli yanmaqdan qoruyur"], ["Yun şərf", "bədənin istiliyini saxlayır"]], "Hər işə uyğun material seçirik."),
      c("İsti çaya metal və taxta qaşıq qoyduq. Hansının sapı tez qızar?", "Metal qaşığın", ["Taxta qaşığın", "Heç birinin"], "Metal istiliyi yaxşı keçirir.", { v: "🥄" }),
      c("Soyuducudan çıxan şirəni masaya qoyduq. Bir saat sonra nə olar?", "İsinər", ["Donar", "Qaynayar"], "Otağın havası şirədən istidir, istilik şirəyə keçir.", { v: "🧃" }),
      c("Hansı material istiliyi pis keçirir?", "Taxta", ["Mis", "Dəmir"], "Mis və dəmir metaldır, istiliyi yaxşı keçirir."),
    ],
    quiz: ({ c }) => [
      c("İsti və soyuq əşya uzun müddət toxunsa, nə olar?", "Temperaturları bərabərləşər", ["İsti daha da qızar", "Soyuq daha da soyuyar"], "İstilik istidən soyuğa keçir."),
      c("Qazanın özü niyə metaldan olur?", "Tez qızsın və yemək bişsin", ["Yüngül və yumşaq olsun", "Şəffaf olsun"], "Metal ocağın istiliyini yeməyə keçirir."),
      c("Qışda yun papaq niyə isti saxlayır?", "İstiliyi pis keçirir", ["Özü od kimi yanır", "Metaldandır"], "Bədənin istiliyi çölə tez çıxmır.", { v: "🧣" }),
      c("Bütün gün eyni otaqda qalan karandaş və qaşığın temperaturu necədir?", "Təxminən eynidir", ["Qaşıq qat-qat istidir", "Karandaş buz kimidir"], "Hər ikisi otağın temperaturunu alır."),
      c("Metal niyə əlimizə taxtadan soyuq gəlir?", "Əlimizin istiliyini tez aparır", ["Həmişə buzdan düzəlir", "Taxta yanır"], "Temperaturları eynidir, amma metal istiliyi tez keçirir."),
    ],
  },
  "hey-3-bayram": {
    practice: ({ c, m, n, o }) => [
      m("Tapmacanı cavabı ilə birləşdir.", [["Yaşıl saçlı, qırmızı kəmərli", "səməni"], ["Boyanıb döyüşdürülən", "yumurta"], ["Üstündən atılırıq, isidir", "tonqal"]], "Bunların hamısı Novruz bayramındandır."),
      n("Novruzdan əvvəl neçə çərşənbə qeyd olunur?", 4, "Su, od, yel və torpaq çərşənbələri."),
      o("Çərşənbələri sıra ilə düz.", ["Su", "Od", "Yel", "Torpaq"], "Su, od, yel, torpaq: təbiət yavaş-yavaş oyanır."),
      c("Novruzda qapı-qapı gəzib pay yığan şən qəhrəman kimdir?", "Kosa", ["Şaxta baba", "Cırtdan"], "Kosa ilə Keçəl hamını güldürür.", { v: "🎭" }),
    ],
    quiz: ({ c }) => [
      c("Novruz hansı fəslin gəlişini bildirir?", "Yazın", ["Payızın", "Qışın"], "Novruzda gecə ilə gündüz təxminən bərabər olur.", { v: "🌱" }),
      c("Oruc tutulan aydan sonra hansı bayram gəlir?", "Ramazan bayramı", ["Pasxa", "Novruz"], "Ramazan ayında oruc tutanlar gün batana qədər yemir və içmir.", { v: "🌙" }),
      c("Pasxa kimlərin bayramıdır?", "Xristianların", ["Yəhudilərin", "Müsəlmanların"], "Pasxada kulic adlı şirin kökə bişirilir."),
      c("Roş ha-Şana bayramında almanı nəyə batırırlar?", "Bala", ["Duza", "Suya"], "Bu, ilin şirin keçməsi arzusudur.", { v: "🍎" }),
      c("Bayramları nə birləşdirir?", "Sevinc, barış və paylaşmaq", ["Yalnız hədiyyə almaq", "Məktəbə getməmək"], "Fərqli bayramların mənası oxşardır."),
    ],
  },
  "hey-3-may28": {
    practice: ({ c, m, n }, r) => {
      const y = r.int(2026, 2030);
      return [
        n(`Cümhuriyyət 1918-ci ildə qurulub. ${y}-ci ilin 28 mayında bundan neçə il keçmiş olacaq?`, y - 1918, `${y} − 1918 = ${y - 1918}.`, { v: "🎂" }),
        m("Himnimizi və Cümhuriyyəti yaradanları tanı.", [["Üzeyir Hacıbəyli", "himnin musiqisi"], ["Əhməd Cavad", "himnin sözləri"], ["Məhəmməd Əmin Rəsulzadə", "Cümhuriyyətin qurucularından biri"]], "Bu insanları hörmətlə xatırlayırıq."),
        c("Müstəqil dövlət nə deməkdir?", "Qərarlarını özü verən dövlət", ["Başqa dövlətin idarə etdiyi ölkə", "Çox böyük şəhər"], "Müstəqillik azadlıq deməkdir."),
        c("Hansı üçü dövlət rəmzləridir?", "Bayraq, gerb, himn", ["Kitab, qələm, dəftər", "Dağ, çay, meşə"], "Dövlət rəmzlərinə hörmət edirik."),
      ];
    },
    quiz: ({ c, n }) => [
      c("28 mayda hansı bayramı qeyd edirik?", "Müstəqillik Gününü", ["Novruzu", "Bilik Gününü"], "28 may Cümhuriyyətin qurulduğu gündür."),
      n("Azərbaycan Xalq Cümhuriyyəti neçənci ildə qurulub?", 1918, "1918-ci il mayın 28-də."),
      c("Cümhuriyyətin qurucularından biri kimdir?", "Fətəli xan Xoyski", ["Nizami Gəncəvi", "Koroğlu"], "Xoyski Cümhuriyyətin ilk hökumətinə başçılıq edib."),
      c("Bugünkü Azərbaycan Cümhuriyyətin nəyidir?", "Varisi", ["Qonşusu", "Paytaxtı"], "Varis onun işini davam etdirən deməkdir."),
      c("Himn səslənəndə necə davranırıq?", "Ayağa qalxıb hörmətlə dinləyirik", ["Oturub söhbət edirik", "Qaçıb oynayırıq"], "Himn Vətənimizin mahnısıdır.", { v: "🎵" }),
    ],
  },
  "hey-3-ehtiyac": {
    practice: ({ c, m, n }, r) => {
      const save = r.int(2, 5), weeks = r.int(4, 8);
      return [
        n(`Hər həftə ${save} manat yığırsan. ${weeks} həftəyə neçə manatın olar?`, save * weeks, `${save} · ${weeks} = ${save * weeks} manat.`, { v: "💰" }),
        c("Hansı ehtiyacdır?", "İçməli su", ["Yeni oyun", "Parıltılı stiker"], "Susuz yaşamaq olmaz.", { v: "💧" }),
        m("Nəyə necə qənaət edək?", [["Su", "kranı bağlayıram"], ["İşıq", "çıxanda söndürürəm"], ["Kağız", "vərəqin iki üzünə yazıram"], ["Yemək", "yeyəcəyim qədər götürürəm"]], "Kiçik vərdişlər böyük qənaət edir."),
        c("Hansı israfdır?", "Yarıyazılı dəftəri atıb təzəsini almaq", ["Köhnə şəkil vərəqinin arxasına yazmaq", "Kiçilmiş paltarı başqasına vermək"], "İşə yarayan əşyanı atmaq israfdır."),
      ];
    },
    quiz: ({ c }) => [
      c("Ehtiyacla istəyin fərqi nədir?", "Ehtiyac olmadan yaşamaq çətindir", ["İstək həmişə ucuz olur", "Fərqi yoxdur"], "Əvvəlcə ehtiyaclar, sonra istəklər."),
      c("Hansı istəkdir?", "İkinci oyuncaq maşın", ["Qış paltosu", "Çörək"], "Onsuz da rahat yaşaya bilərik.", { v: "🚗" }),
      c("Qənaətcil insan necədir?", "Hər şeyi qədərində işlədir", ["Heç nə yemir", "Hər şeyi iki dənə alır"], "Qənaət xəsislik deyil, ağıllı istifadədir."),
      c("Saatlarla telefonda oynamaq nəyi israf edir?", "Vaxtı", ["Kağızı", "Çörəyi"], "Vaxt da qiymətli sərvətdir.", { v: "⏰" }),
      c("Pulun az, istədiyin çoxdur. Nədən başlayarsan?", "Lazım olandan", ["Ən bahalıdan", "Reklamda görünəndən"], "Əvvəlcə ehtiyacı düşünmək ağıllı seçimdir."),
    ],
  },
  "hey-3-felaket": {
    practice: ({ c, m, o }) => [
      m("Hadisəni izahı ilə birləşdir.", [["Külək", "havanın hərəkəti"], ["Dolu", "göydən düşən buz dənələri"], ["İldırım", "Yerə düşən elektrik boşalması"]], "Hadisəni tanısaq, özümüzü yaxşı qoruyarıq."),
      o("Çöldə tufan başladı. Sıra ilə düz.", ["Ağacdan uzaqlaş", "Yaxın binaya gir", "Pəncərələri bağla"], "Bina ən təhlükəsiz yerdir."),
      c("Tufanda harada dayanmaq olmaz?", "Tək hündür ağacın altında", ["Binanın içində", "Evin dəhlizində"], "İldırım çox vaxt hündür yerlərə düşür.", { v: "🌳" }),
      c("Əvvəl nə baş verir: işığı görürük, yoxsa gurultunu eşidirik?", "Əvvəl işığı görürük", ["Əvvəl gurultunu eşidirik", "Heç biri olmur"], "İşıq səsdən çox-çox sürətlidir.", { v: "⚡" }),
    ],
    quiz: ({ c }) => [
      c("Dolu yağışdan nə ilə fərqlənir?", "Buz dənələri kimi düşür", ["Həmişə isti olur", "Yerdən göyə qalxır"], "Su damlaları buludda donaraq dolu olur."),
      c("Dənizdə çimirsən və şimşək çaxdı. Nə edərsən?", "Dərhal sudan çıxaram", ["Daha dərinə üzərəm", "Suda gözləyərəm"], "Su elektriki keçirir, bu, çox təhlükəlidir.", { v: "🌊" }),
      c("Güclü külək nəyə səbəb ola bilər?", "Ağacların aşmasına", ["Gecənin gəlməsinə", "Kölgənin itməsinə"], "Ona görə küləkdə ağac və xətlərdən uzaq dururuq.", { v: "🌪️" }),
      c("Küləkdə pəncərədən niyə uzaq dururuq?", "Şüşə sına bilər", ["Mənzərə darıxdırır", "Otaq qaranlıq olar"], "Şüşə qırıqları yaralaya bilər."),
      c("Yerdə qırılmış elektrik məftili gördün. Nə edərsən?", "Uzaqlaşıb böyüklərə xəbər verərəm", ["Ayağımla kənara itələyərəm", "Əlimlə götürərəm"], "Qırılmış məftildə elektrik ola bilər. Heç vaxt yaxınlaşma!"),
    ],
  },
  "hey-3-ehtiyat": {
    practice: ({ c, m }) => [
      m("Təhlükəni düzgün hərəkətlə birləşdir.", [["Su basması", "hündür yerə qalx"], ["Çöldə zəhərli tüstü", "pəncərələri bağla"], ["Tikinti tozu", "maska tax"]], "Hər təhlükənin öz qaydası var."),
      c("Təcili çantaya nə qoyarsan?", "Su, fənər və dərman", ["Oyun lövhəsi və top", "Dondurma"], "Çantada ən vacib şeylər olmalıdır.", { v: "🎒" }),
      c("Havanı nə çirkləndirir?", "Zavodun tüstüsü", ["Ağacların yarpaqları", "Göy qurşağı"], "Tüstüdə zərərli hissəciklər olur.", { v: "🏭" }),
      c("Evdə qaz iyi gəlir. İlk növbədə nə edərsən?", "Heç nəyi yandırmadan çıxıb böyüklərə deyərəm", ["İşığı yandırıb axtararam", "Kibrit yandıraram"], "Kiçik qığılcım belə qazı alışdıra bilər."),
    ],
    quiz: ({ c }) => [
      c("Hidrodinamik qəza nədir?", "Su bəndi dağılır və su ərazini basır", ["Uzun müddət yağış yağmır", "Maşın dayanır"], "Belə qəzada güclü su axını yaranır."),
      c("Su basanda hara getmək lazımdır?", "Hündür yerə", ["Zirzəmiyə", "Çayın kənarına"], "Su əvvəlcə alçaq yerlərə dolur.", { v: "⛰️" }),
      c("Zəhərli qaz çöldə yayılıbsa, pəncərəni nə edirik?", "Bağlayırıq", ["Açırıq", "Çıxarırıq"], "Bağlı pəncərə qazın içəri girməsini azaldır."),
      c("Küçədən sürətlə su axır, dizinə çatır. Keçmək olarmı?", "Xeyr, su məni apara bilər", ["Bəli, qaçaraq", "Bəli, gözüyumulu"], "Dayaz görünən axın da insanı yıxa bilər.", { v: "🌊" }),
      c("Təmiz hava kimə lazımdır?", "Bütün canlılara", ["Yalnız quşlara", "Yalnız böyüklərə"], "Ağaclar havanın təmizlənməsinə kömək edir.", { v: "🌳" }),
    ],
  },
  "hey-3-nisan": {
    practice: ({ c, m, o }) => [
      m("Rəngi mənası ilə birləşdir.", [["Sarı nişan", "ehtiyatlı ol"], ["Qırmızı nişan", "qadağandır"], ["Yaşıl nişan", "təhlükəsiz çıxış"]], "Rəng bizə uzaqdan xəbər verir."),
      o("Naməlum dəmir əşya gördün. Nə edərsən?", ["Dayan", "Toxunma", "Uzaqlaş", "Böyüklərə xəbər ver"], "Əşya partlaya bilər, onu heç vaxt götürmə."),
      c("Top hasarın arxasına, tikinti sahəsinə düşdü. Nə edərsən?", "Böyükdən kömək istəyərəm", ["Hasardan aşaram", "Gizlicə girərəm"], "Tikintidə yıxılmaq və zədə almaq asandır.", { v: "🏗️" }),
      c("Üstündə şimşək şəkli olan sarı üçbucaq nəyi bildirir?", "Elektrik təhlükəsi var", ["Hava yağışlıdır", "Burada lampa satılır"], "Belə qutuya və qapıya toxunma.", { v: "⚡" }),
    ],
    quiz: ({ c }) => [
      c("Qadağan nişanı hansı rəngdə olur?", "Qırmızı", ["Yaşıl", "Göy"], "Qırmızı rəng “olmaz” deyir.", { v: "🚫" }),
      c("Xəbərdarlıq nişanı nə deyir?", "Diqqətli ol, təhlükə var", ["Buyur, qaç", "Burada oyun var"], "Nişanı görəndə yavaşla və ətrafa bax.", { v: "⚠️" }),
      c("“MİNA” yazılmış nişan gördün. Nə edərsən?", "Yaxınlaşmaram, böyüklərə deyərəm", ["İçəri girib baxaram", "Nişanı evə apararam"], "Belə əraziyə girmək həyat üçün təhlükəlidir."),
      c("Coşqun çayın kənarında niyə qaçmırıq?", "Sürüşüb suya düşmək olar", ["Su səs salır", "Balıqlar yuxudadır"], "Yaş daşlar çox sürüşkən olur.", { v: "🌊" }),
      c("Hansı yer oyun üçün təhlükəsizdir?", "Uşaq meydançası", ["Tikinti sahəsi", "Su kanalının kənarı"], "Meydança uşaqlar üçün hazırlanıb.", { v: "⚽" }),
    ],
  },
  "hey-3-danisan": {
    practice: ({ c, m, o }) => [
      m("Nişanın formasını mənası ilə birləşdir.", [["Göy dördbucaq", "məlumat verir"], ["Qırmızı haşiyəli dairə", "qadağan edir"], ["Qırmızı haşiyəli üçbucaq", "xəbərdarlıq edir"]], "Əvvəl forma və rəngə bax, sonra şəklə."),
      o("Yolu necə keçirsən? Sıra ilə düz.", ["Piyada keçidində dayan", "Yaşıl işığı gözlə", "Sola və sağa bax", "Sakit addımlarla keç"], "Yaşıl yananda da maşınların dayandığına əmin ol."),
      c("Qırmızı dairənin içində velosiped var. Bu nə deməkdir?", "Velosipedlə keçmək olmaz", ["Velosiped satılır", "Velosiped dayanacağıdır"], "Qırmızı haşiyəli dairə qadağandır.", { v: "🚲" }),
      c("Avtobus dayanacağını hansı nişan göstərir?", "Göy dördbucaq", ["Qırmızı üçbucaq", "Qırmızı dairə"], "O, məlumatverici nişandır.", { v: "🚌" }),
    ],
    quiz: ({ c }) => [
      c("Üçbucaq nişanda qaçan uşaqlar çəkilib. Bu, sürücüyə nə deyir?", "Yavaşla, uşaqlar yola çıxa bilər", ["Sürəti artır", "Burada uşaqlar yarışır"], "Belə nişan məktəb yaxınlığında olur.", { v: "🔺" }),
      c("Dəmir yolunu harada keçmək olar?", "Yalnız xüsusi keçiddə", ["İstənilən yerdə", "Qatarın altından"], "Qatar dərhal dayana bilmir.", { v: "🚆" }),
      c("Platformada qatarı harada gözləyirik?", "Xəttin arxasında", ["Platformanın kənarında", "Relslərin üstündə"], "Kənardan uzaq dur, qatar sürətlə keçə bilər."),
      c("Piyadalar üçün qırmızı işıq yanır, maşın yoxdur. Nə edərsən?", "Yaşılı gözləyərəm", ["Tez qaçaram", "Gözümü yumub keçərəm"], "Maşın qəfil çıxa bilər.", { v: "🚦" }),
      c("Yol nişanları nə üçün lazımdır?", "Yolda hamının təhlükəsizliyi üçün", ["Küçəni bəzəmək üçün", "Yalnız sürücüləri yormaq üçün"], "Nişanlar sözsüz danışır."),
    ],
  },
};
