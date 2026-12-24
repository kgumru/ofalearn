import type { Set2 } from "./questions.ts";

/** Exercises and tests of the İnformatika lessons in informatika.ts */
export const TECH_QUESTIONS: Record<string, Set2> = {
  // ---------- İnformasiya ----------
  "inf-3-insan": {
    practice: ({ c, m, n }) => [
      m("İnformasiyanı onu alan orqanla birləşdir.", [["Mahnı", "qulaq"], ["Göy qurşağı", "göz"], ["Ətir qoxusu", "burun"], ["Limonun turşluğu", "dil"]], "Hər duyğu üzvü öz informasiyasını qəbul edir."),
      c("Hansı təbii informasiya mənbəyidir?", "Çiçək", ["Qəzet", "Televizor"], "Təbii mənbəni insan yaratmayıb.", { v: "🌸" }),
      n("İnsan informasiyanı neçə duyğu ilə alır?", 5, "Görmə, eşitmə, qoxu, dad və toxunma."),
      c("Havanın neçə dərəcə olduğunu dəqiq bilmək üçün nə lazımdır?", "Termometr", ["Gözlük", "Saat"], "Əlimiz yalnız isti və ya soyuq deyir, termometr isə dərəcəni göstərir.", { v: "🌡️" }),
    ],
    quiz: ({ c }) => [
      c("Şəklə baxanda hansı informasiya alırıq?", "Vizual", ["Dad", "Qoxu"], "Vizual informasiyanı gözlə alırıq.", { v: "🖼️" }),
      c("Pişiyi sığallayıb tüklərinin yumşaq olduğunu bildin. Bu hansı informasiyadır?", "Taktil", ["Səs", "Vizual"], "Taktil informasiya toxunma ilə gəlir.", { v: "🐱" }),
      c("Hansı süni informasiya mənbəyidir?", "Kitab", ["Şəlalə", "Bulud"], "Kitabı insan yaradıb.", { v: "📖" }),
      c("Evdə təksən, qapı döyülür. “Mənəm” deyən səs tanış deyil. Nə edərsən?", "Açmaram və böyüklərə zəng edərəm", ["Dərhal açaram", "Qapını aralayıb baxaram"], "Bir səs kimliyi bilmək üçün kifayət deyil."),
      c("Gözlük hansı duyğuya kömək edir?", "Görməyə", ["Eşitməyə", "Dada"], "Gözlüklə daha aydın görürük.", { v: "👓" }),
    ],
  },
  "inf-3-tebiet": {
    practice: ({ c, m, n }, r) => {
      const age = r.int(12, 45);
      return [
        m("Canlını onun güclü tərəfi ilə birləşdir.", [["İt", "iyi yaxşı duyur"], ["Qartal", "uzağı yaxşı görür"], ["Yarasa", "çox incə səsləri eşidir"]], "Heyvanlar bəzən insandan daha çox informasiya alır."),
        n(`Kəsilmiş ağacda ${age} illik halqa var. Ağac təxminən neçə yaşındadır?`, age, "Hər il təxminən bir halqa əmələ gəlir.", { v: "🌳" }),
        c("Pəncərədəki dibçək gülü hansı tərəfə əyilir?", "İşığa tərəf", ["Divara tərəf", "Həmişə aşağı"], "Bitki işıq haqqında informasiya alır.", { v: "🌱" }),
        c("Qarda balaca pəncə izləri gördün. Bu nəyi bildirir?", "Buradan heyvan keçib", ["Tezliklə yay gələcək", "Qar isti olub"], "İz də informasiya mənbəyidir.", { v: "🐾" }),
      ];
    },
    quiz: ({ c }) => [
      c("Yarasa qaranlıqda yolunu nə ilə tapır?", "Səslə", ["Fənərlə", "Xəritə ilə"], "Səsin əks-sədası ona qarşıda nə olduğunu bildirir.", { v: "🦇" }),
      c("Ağacın ensiz halqası nədən xəbər verir?", "Ağac həmin il az böyüyüb", ["Ağacda yuva olub", "Ağac həmin il əkilib"], "Quraq ildə ağac az böyüyür."),
      c("İnsan quşlara baxıb nə yaradıb?", "Təyyarə", ["Stol", "Qaşıq"], "Təbiət ixtiraçılara fikir verir.", { v: "✈️" }),
      c("Susuz yerdə bitkinin kökü niyə uzun olur?", "Dərindəki suya çatmaq üçün", ["Günəşi görmək üçün", "Yarpaq açmaq üçün"], "Kök suyu axtarıb dərinə gedir."),
      c("Hansı fikir doğrudur?", "Bitkilər də ətrafdan informasiya alır", ["İnformasiyanı yalnız insan alır", "Heyvanlar heç nə hiss etmir"], "Bütün canlılar ətrafdan informasiya alır."),
    ],
  },
  "inf-3-proses": {
    practice: ({ c, m }) => [
      m("Hərəkəti proseslə birləşdir.", [["Nağıla qulaq asmaq", "qəbul etmək"], ["Gündəliyə yazmaq", "saxlamaq"], ["Məsələ həll etmək", "emal etmək"], ["Dostuna xəbər vermək", "ötürmək"]], "Hər gün bu proseslərin hamısını yerinə yetirirsən."),
      c("Lüğətdə söz tapmaq hansı prosesdir?", "Axtarmaq", ["Silmək", "Çap etmək"], "Lazım olan informasiyanı axtarırıq.", { v: "🔎" }),
      c("Hansı informasiya daşıyıcısıdır?", "Fləş-disk", ["Alma", "Yastıq"], "Fləş-diskdə şəkil, mətn və musiqi saxlanır.", { v: "💾" }),
      c("Aysel otağın ölçülərini dəftərə yazdı. O nə etdi?", "İnformasiyanı saxladı", ["İnformasiyanı itirdi", "İnformasiyanı dadla aldı"], "Yazılan informasiya unudulmur.", { v: "📓" }),
    ],
    quiz: ({ c }) => [
      c("İnformasiya prosesi nədir?", "İnformasiya ilə görülən iş", ["Kompüterin rəngi", "Kitabın çəkisi"], "Qəbul, saxlama, emal, ötürmə və başqa işlər."),
      c("Termometrə baxıb havanın temperaturunu bildin. Hansı proses baş verdi?", "Qəbul etmək", ["Ötürmək", "Kodlaşdırmaq"], "Sən informasiyanı aldın.", { v: "🌡️" }),
      c("İnformasiyanı uzun illər saxlamaq üçün hansı daha etibarlıdır?", "Kitaba yazmaq", ["Yalnız yadda saxlamaq", "Bir dəfə pıçıldamaq"], "Yaddaş unuda bilər, kitab isə qalır.", { v: "📚" }),
      c("Dostuna təbrik məktubu göndərdin. Bu hansı prosesdir?", "Ötürmək", ["Axtarmaq", "Silmək"], "İnformasiya səndən dostuna çatdı.", { v: "💌" }),
      c("Parolu gizli saxlamaq hansı işdir?", "İnformasiyanı qorumaq", ["İnformasiyanı yaymaq", "Şəkil çəkmək"], "Bəzi informasiyaları yad adamlardan qoruyuruq.", { v: "🔐" }),
    ],
  },
  "inf-3-oturme": {
    practice: ({ c, m }) => [
      m("Mənbəni qəbuledici ilə birləşdir.", [["Müəllim izah edir", "şagirdlər"], ["Radio danışır", "dinləyici"], ["Yazıçı kitab yazır", "oxucu"]], "Mənbə verir, qəbuledici alır."),
      c("Hansında informasiya mübadiləsi var?", "İki dost telefonla danışır", ["Uşaq televizora baxır", "Oğlan radioya qulaq asır"], "Mübadilədə hər iki tərəf həm verir, həm alır.", { v: "📱" }),
      c("Kəşfiyyatçı arı çiçəklərin yerini kimə xəbər verir?", "O biri arılara", ["Çiçəklərə", "Buludlara"], "Arı pətəkdə xüsusi “rəqslə” yolu göstərir.", { v: "🐝" }),
      c("Bütün ölkəyə xəbəri tez çatdırmaq üçün nə uyğundur?", "Televiziya", ["Pıçıltı", "Bir məktub"], "Televiziyanı çoxlu insan eyni vaxtda izləyir.", { v: "📺" }),
    ],
    quiz: ({ c }) => [
      c("İnformasiyanı verən tərəf necə adlanır?", "Mənbə", ["Qəbuledici", "Kod"], "Mənbədən qəbulediciyə informasiya gedir."),
      c("Radioda mahnıya qulaq asırsan. Sən kimsən?", "Qəbuledici", ["Mənbə", "Heç biri"], "Radio mənbədir, sən qəbuledicisən.", { v: "📻" }),
      c("Başqa şəhərdəki nənənlə söhbət etmək üçün nə rahatdır?", "Telefon", ["Əl işarəsi", "Divar qəzeti"], "Məsafə uzaq olanda vasitəyə ehtiyac var."),
      c("Hansı kütləvi informasiya vasitəsidir?", "Qəzet", ["Gündəlik", "Şəxsi məktub"], "Qəzeti çoxlu insan oxuyur.", { v: "📰" }),
      c("Ötürmədə ən azı neçə tərəf olur?", "İki", ["Bir", "On"], "Bir mənbə və bir qəbuledici."),
    ],
  },
  "inf-3-kod": {
    practice: ({ c, m, n }) => [
      m("Kodu mənası ilə birləşdir.", [["Yaşıl işıq", "keç"], ["Qırmızı işıq", "dayan"], ["Məktəb zəngi", "dərs başladı"]], "Bu kodları hamı eyni cür başa düşür."),
      c("Açar: A=1, B=2, C=3, Ç=4, D=5, E=6, Ə=7. Hansı söz gizlənib?", "ƏDƏB", ["BABA", "BACA"], "7 = Ə, 5 = D, 7 = Ə, 2 = B.", { v: "7 5 7 2" }),
      n("Açar: A=1, B=2, C=3, Ç=4. “AÇ” sözündəki ədədlərin cəmi neçədir?", 5, "A = 1, Ç = 4. 1 + 4 = 5."),
      c("Gizli qayda: hər hərfin yerinə əlifbada ondan sonrakını yazırıq. “AB” necə yazılar?", "BC", ["AB", "CA"], "A-dan sonra B, B-dən sonra C gəlir."),
    ],
    quiz: ({ c }) => [
      c("Kodlaşdırma nədir?", "İnformasiyanı işarələrlə ifadə etmək", ["İnformasiyanı unutmaq", "Kompüteri söndürmək"], "İşarə hərf, rəqəm, rəng və ya səs ola bilər."),
      c("Yazı yazanda səsləri nə ilə əvəz edirik?", "Hərflərlə", ["Rənglərlə", "Qoxularla"], "Hərflər səslərin kodudur."),
      c("Açar: A=1, B=2, C=3, Ç=4. Bu, hansı sözdür?", "BACA", ["ACAB", "ÇABA"], "2 = B, 1 = A, 3 = C, 1 = A.", { v: "2 1 3 1" }),
      c("Kodu oxumaq üçün nə bilmək lazımdır?", "Kodun açarını", ["Vərəqin rəngini", "Yazanın yaşını"], "Açar hər işarənin mənasını göstərir.", { v: "🔑" }),
      c("Avtomobil siqnal verdi. Bu səs adətən nə deməkdir?", "Diqqət!", ["Yemək hazırdır", "Dərs bitdi"], "Siqnal kodlaşdırılmış xəbərdarlıqdır.", { v: "🚗" }),
    ],
  },
  "inf-3-rebus": {
    practice: ({ c }) => [
      c("Rebusu tap. Bu qarın adına “puz” əlavə et.", "Qarpuz", ["Qarğıdalı", "Yarpız"], "Qar + puz = Qarpuz.", { v: "❄️ + puz" }),
      c("Toyuq sözünün sonundan iki hərf sil. Nə qaldı?", "Toy", ["Yuq", "Toyu"], "Sondakı iki vergül son iki hərfi silir.", { v: "🐔 ,," }),
      c("“Qaz” sözündə Z=R. Hansı söz alınır?", "Qar", ["Raz", "Qız"], "Z hərfinin yerinə R yazırıq.", { v: "Z = R" }),
      c("“Saat” sözünün əvvəlindən iki hərf sil. Nə alındı?", "At", ["Sa", "Saa"], "Əvvəldəki vergüllər sözün başından silir.", { v: ",, ⏰" }),
    ],
    quiz: ({ c }) => [
      c("Rebus nədir?", "Şəkil və işarələrlə gizlədilmiş söz", ["Uzun hekayə", "Kompüter hissəsi"], "Rebus kodlaşdırmanın bir növüdür."),
      c("Rebusu tap. Quşun adı qartaldır.", "Qar", ["Tal", "Qart"], "Qartal sözünün sonundan üç hərf silinir.", { v: "🦅 ,,," }),
      c("“Qaya” sözünü tərsinə oxu.", "Ayaq", ["Yaqa", "Aqya"], "Baş-ayaq şəkil sözü sağdan sola oxumağı bildirir.", { v: "Qaya ←" }),
      c("“Dağ” sözündə D=Y. Hansı söz alınır?", "Yağ", ["Ağ", "Day"], "D gedir, yerinə Y gəlir.", { v: "⛰️ D = Y" }),
      c("Şəkildən əvvəlki bir vergül nə deməkdir?", "Sözün ilk hərfini sil", ["Sözün son hərfini sil", "Sözü iki dəfə oxu"], "Əvvəldəki vergül əvvəldən silir."),
    ],
  },
  "inf-3-emal": {
    practice: ({ c, m, n }, r) => {
      const a = r.int(12, 30), b = r.int(5, 11);
      return [
        m("İnformasiyanı nəticə ilə birləşdir.", [["Yağış yağır", "çətir götürürəm"], ["Gülün torpağı qurudur", "su verirəm"], ["Qırmızı işıq yanır", "gözləyirəm"]], "Bildiklərimiz düzgün nəticə çıxarmağa kömək edir."),
        n(`Qutuda ${a} qələm var idi, ${b}-i paylandı. Bu informasiyanı emal et: neçə qələm qaldı?`, a - b, `${a} − ${b} = ${a - b}. Bu ədəd yeni informasiyadır.`, { v: "✏️" }),
        c("Aşpaz şorbanın dadına baxıb duz əlavə etdi. İlkin informasiya nə idi?", "Şorbanın dadı", ["Aşpazın papağı", "Qazanın rəngi"], "Dadı bildi, düşündü və nəticə çıxardı.", { v: "🍲" }),
        c("Hansı informasiyanın emalıdır?", "Mətni ingiliscədən tərcümə etmək", ["Kitabı rəfə qoymaq", "Məktubu poçta atmaq"], "Tərcümədə informasiyanı düşünüb yeni formaya salırıq."),
      ];
    },
    quiz: ({ c }) => [
      c("Emal zamanı informasiyanı nə ilə birləşdiririk?", "Bildiklərimizlə", ["Yapışqanla", "Yalnız şəkillə"], "Məlumat və bilik birlikdə nəticə verir."),
      c("Masanın üstü tozludur. Hansı nəticə düzgündür?", "Masanı silmək lazımdır", ["Çətir götürmək lazımdır", "Yatmaq lazımdır"], "Toz insan üçün zərərlidir."),
      c("Emal edən necə adlanır?", "İcraçı", ["Müşahidəçi", "Oxucu"], "İcraçı insan və ya qurğu ola bilər."),
      c("Kompüter icraçı ola bilərmi?", "Bəli, informasiyanı emal edir", ["Xeyr, o yalnız işıq saçır", "Xeyr, icraçı yalnız insandır"], "Kompüter hesablayır, axtarır, düzür.", { v: "💻" }),
      c("Emaldan sonra alınan nəticə nədir?", "Yeni informasiya", ["Köhnə oyuncaq", "Boş vərəq"], "Nəticə bizə yeni bir şey deyir."),
    ],
  },
  // ---------- Alqoritm ----------
  "inf-3-qrup": {
    practice: ({ c, m }) => [
      m("Obyekti qrupu ilə birləşdir.", [["Sərçə", "quşlar"], ["Fincan", "qablar"], ["Alma", "meyvələr"], ["Avtobus", "nəqliyyat"]], "Qrupun adı ümumi əlaməti göstərir."),
      c("Hansı bu qrupa aid deyil: armud, gilas, kələm, nar?", "Kələm", ["Armud", "Gilas", "Nar"], "Kələm tərəvəzdir, qalanları meyvədir."),
      c("Bu qrupa ad ver.", "Musiqi alətləri", ["Mebel", "Geyimlər"], "Hamısında musiqi çalmaq olar.", { v: "🎸 🎹 🥁" }),
      c("Paxlava eyni vaxtda hansı iki qrupa aiddir?", "Şirniyyat və un məmulatı", ["Meyvə və tərəvəz", "Oyuncaq və qab"], "Bir obyekt müxtəlif qruplara aid ola bilər."),
    ],
    quiz: ({ c }) => [
      c("Obyektləri bir qrupa nəyə görə yığırıq?", "Ümumi əlamətlərinə görə", ["Adlarının uzunluğuna görə", "Heç bir səbəb olmadan"], "Ümumi əlamət qrupu birləşdirir."),
      c("Həşəratların ümumi əlaməti hansıdır?", "Altı ayağı var", ["Tükü var", "Suda yaşayır"], "Arı, qarışqa, kəpənək altı ayaqlıdır.", { v: "🐜" }),
      c("Hansı “məktəb ləvazimatı” qrupuna aiddir?", "Xətkeş", ["Yastıq", "Qazan"], "Xətkeşlə dərsdə işləyirik.", { v: "📏" }),
      c("Bu qrupda artıq olan hansıdır: şir, pələng, stol, ayı?", "Stol", ["Şir", "Pələng", "Ayı"], "Stol heyvan deyil."),
      c("“Sərçə quşdur” cümləsində qrupun adı hansıdır?", "Quş", ["Sərçə", "Heç biri"], "Sərçə quşlar qrupuna daxildir.", { v: "🐦" }),
    ],
  },
  "inf-3-ferq": {
    practice: ({ c, m }) => [
      m("Heyvanı fərqləndirici əlaməti ilə birləşdir.", [["Fil", "uzun xortum"], ["Zürafə", "çox uzun boyun"], ["Kenquru", "qarnında kisə"], ["Kirpi", "tikanlar"]], "Bu əlamətlərlə heyvanı dərhal tanıyırıq."),
      c("Hansı kəmiyyət əlamətidir?", "4 təkəri var", ["Göy rəngdədir", "Dəmirdəndir"], "Kəmiyyəti saymaq və ya ölçmək olar.", { v: "🚗" }),
      c("Hansı ümumi addır?", "Şagird", ["Sevil", "Toğrul"], "“Şagird” məktəbdə oxuyan bütün uşaqlara aiddir."),
      c("Yazı masasını yemək masasından nə fərqləndirir?", "Nə üçün istifadə olunması", ["Masa olması", "Ayaqlarının olması"], "Masa olmaq və ayaqlar ikisində də var."),
    ],
    quiz: ({ c }) => [
      c("Fərqləndirici əlamət nədir?", "Obyekti qrupdakı başqalarından ayıran əlamət", ["Hamıda olan əlamət", "Obyektin qiyməti"], "O, obyekti seçməyə kömək edir."),
      c("Hansı keyfiyyət əlamətidir?", "Şirindir", ["Çəkisi 2 kiloqramdır", "Uzunluğu 10 santimetrdir"], "Dadı xətkeş və ya tərəzi ilə ölçmürük.", { v: "🍓" }),
      c("Təyyarəni quşdan nə fərqləndirir?", "Mühərrik", ["Qanadlar", "Uçmaq"], "Qanad və uçmaq quşda da var.", { v: "✈️" }),
      c("Üç top eyni ölçüdədir: qırmızı, göy, sarı. Onları nə ilə fərqləndirərsən?", "Rənglə", ["Ölçü ilə", "Forma ilə"], "Yalnız rəngləri fərqlidir.", { v: "⚽" }),
      c("“Çiçək” ümumi addır. Qrupdan birini seçdirən ad hansıdır?", "Lalə", ["Bitki", "Obyekt"], "Lalə bir çiçəyin öz adıdır.", { v: "🌷" }),
    ],
  },
  "inf-3-hami": {
    practice: ({ c, m }) => [
      m("Cümləni tamamla.", [["Quşların ... qanadı var", "hamısının"], ["Quşların ... buynuzu yoxdur", "heç birinin"], ["Quşların ... uça bilmir", "bəzisi"]], "Pinqvin və dəvəquşu uçmur, amma onların da qanadı var."),
      c("Hansı fikir doğrudur?", "Meyvələrin bəzisi sarıdır", ["Meyvələrin hamısı sarıdır", "Meyvələrin heç biri sarı deyil"], "Limon sarıdır, gilas isə yox.", { v: "🍋 🍒" }),
      c("Şəkildəki topların hamısı qırmızıdırmı?", "Xeyr, bəzisi qırmızıdır", ["Bəli, hamısı", "Heç biri qırmızı deyil"], "İkisi qırmızı, biri göydür.", { v: "🔴 🔵 🔴" }),
      c("“İtlərin hamısı ağdır” fikrini yalana çıxarmaq üçün nə kifayətdir?", "Bir qara it göstərmək", ["Bir ağ it göstərmək", "Bir ağ pişik göstərmək"], "“Hamısı” deyəndə bir əks misal bəs edir.", { v: "🐕" }),
    ],
    quiz: ({ c }) => [
      c("“Bəzisi” nə deməkdir?", "Qrupun bir hissəsi", ["Qrupun hər biri", "Heç kim"], "Hamısı deyil, amma var."),
      c("Hansı fikir yalandır?", "Balıqların hamısı ağacda yaşayır", ["Pişiklərin bəzisi qaradır", "Daşların heç biri danışmır"], "Balıqlar suda yaşayır."),
      c("Şəkilə uyğun söz hansıdır? “Heyvanların ... pişikdir.”", "hamısı", ["heç biri", "bəzisi"], "Burada yalnız pişiklər var.", { v: "🐱 🐱 🐱" }),
      c("Sinifdə 20 uşaq var, 8-i gözlük taxır. Doğru cümlə hansıdır?", "Uşaqların bəzisi gözlük taxır", ["Uşaqların hamısı gözlük taxır", "Uşaqların heç biri gözlük taxmır"], "20 uşaqdan yalnız 8-i, yəni bir hissəsi.", { v: "👓" }),
      c("“Kvadratların ... 4 tərəfi var.” Boşluğa nə yazaq?", "hamısının", ["heç birinin", "yalnız bəzisinin"], "Hər kvadratın dörd tərəfi var."),
    ],
  },
  "inf-3-qanun": {
    practice: ({ c, n }, r) => {
      const a = r.int(2, 9), d = r.int(3, 6), x = r.int(40, 60), k = r.int(2, 5);
      return [
        n(`${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ... Növbəti ədəd hansıdır?`, a + 4 * d, `Hər dəfə ${d} əlavə olunur: ${a + 3 * d} + ${d} = ${a + 4 * d}.`),
        c("Sıradakı növbəti rəng hansıdır?", "qırmızı", ["göy", "yaşıl"], "“Qırmızı, göy, göy” təkrarlanır.", { v: "🔴 🔵 🔵 🔴 🔵 🔵 ?" }),
        n(`${x}, ${x - k}, ${x - 2 * k}, ... Növbəti ədəd hansıdır?`, x - 3 * k, `Hər dəfə ${k} azalır: ${x - 2 * k} − ${k} = ${x - 3 * k}.`),
        c("Bazar ertəsi, çərşənbə, cümə, ... Növbəti hansıdır?", "bazar", ["şənbə", "cümə axşamı"], "Hər dəfə bir gün buraxılır.", { v: "📅" }),
      ];
    },
    quiz: ({ c, n }, r) => {
      const s = r.int(1, 5), d = r.int(4, 7);
      return [
        c("Qanunauyğunluq nədir?", "Müəyyən qayda ilə növbələşmə", ["Təsadüfi qarışıqlıq", "Ən böyük ədəd"], "Qaydanı tapsaq, davamını bilirik."),
        n("1, 2, 4, 8, ... Növbəti ədəd hansıdır?", 16, "Hər ədəd əvvəlkindən 2 dəfə böyükdür: 8 × 2 = 16."),
        n(`${s}, ${s + d}, ?, ${s + 3 * d}. Sual işarəsinin yerində nə olmalıdır?`, s + 2 * d, `Hər dəfə ${d} əlavə olunur: ${s + d} + ${d} = ${s + 2 * d}.`),
        c("Sıranı davam etdir.", "🌙", ["⭐", "☀️"], "Ulduz və ay növbə ilə gəlir.", { v: "⭐ 🌙 ⭐ 🌙 ⭐ ?" }),
        c("Hansı hadisədə qanunauyğunluq var?", "Fəsillərin növbələşməsi", ["Zərin düşən üzü", "Yolda tapılan qəpik"], "Qışdan sonra həmişə yaz gəlir."),
      ];
    },
  },
  "inf-3-xetti": {
    practice: ({ c, n, o }, r) => {
      const a = r.int(2, 6), b = 2 * r.int(2, 6) - a, k = r.int(1, 2);
      const add = b > 0 ? b : b + 6, sum = a + add;
      return [
        o("Əl yumaq alqoritmini düz.", ["Kranı aç", "Əllərini sabunla", "Əllərini yaxala", "Kranı bağla"], "Addımlar bir-birinin ardınca gəlir."),
        n(`Alqoritmi icra et: ${a} götür, ${add} əlavə et, 2-yə böl, ${k} çıx. Nəticə neçədir?`, sum / 2 - k, `${a} + ${add} = ${sum}, ${sum} : 2 = ${sum / 2}, ${sum / 2} − ${k} = ${sum / 2 - k}.`),
        c("“→3 ↓2” nə deməkdir?", "3 xana sağa, 2 xana aşağı", ["3 xana sola, 2 xana yuxarı", "3 xana aşağı, 2 xana sağa"], "Ox istiqaməti, ədəd xanaların sayını göstərir.", { v: "→3 ↓2" }),
        c("Robot →2 ↑1 ←2 getdi. O, başladığı yerə görə haradadır?", "1 xana yuxarıda", ["2 xana sağda", "Elə başladığı yerdə"], "Sağa 2 və sola 2 bir-birini tamamlayır, yuxarı 1 qalır.", { v: "🤖" }),
      ];
    },
    quiz: ({ c, n, o }, r) => {
      const x = r.int(2, 5), y = r.int(2, 5), z = r.int(1, 4);
      return [
        c("Xətti alqoritmdə addımlar necə yerinə yetirilir?", "Yazıldığı sıra ilə", ["İstənilən sıra ilə", "Axırdan əvvələ"], "Hər addım öz növbəsini gözləyir."),
        n(`Robot →${x} ↓${y} →${z} getdi. O, cəmi neçə xana keçdi?`, x + y + z, `${x} + ${y} + ${z} = ${x + y + z}.`, { v: "🤖" }),
        o("Məktub göndərmək alqoritmini düz.", ["Məktubu yaz", "Zərfə qoy", "Ünvanı yaz", "Poçt qutusuna at"], "Zərfi əvvəlcə göndərsək, içi boş gedər.", { v: "✉️" }),
        c("“Kranı bağla” addımını əl yuma alqoritminin əvvəlinə qoysaq, nə olar?", "Su gəlməz, alqoritm işləməz", ["Əllər daha tez yuyular", "Heç nə dəyişməz"], "Addımların sırası vacibdir.", { v: "🚰" }),
        c("Geri, başladığı xanaya qayıdan alqoritm hansıdır?", "→2 ←2", ["→2 →2", "→2 ↓2"], "Sağa 2, sonra sola 2 xana."),
      ];
    },
  },
  "inf-3-budaq": {
    practice: ({ c, m, n }, r) => {
      const big = r.int(6, 14), small = r.int(1, 5);
      return [
        m("Şərti hərəkətlə birləşdir.", [["Əgər yağış yağırsa", "çətir götür"], ["Əgər acsansa", "yemək ye"], ["Əgər işıq qırmızıdırsa", "dayan"]], "Hərəkət şərtdən asılıdır."),
        n(`Qayda: ədəd 5-dən böyükdürsə, 4 çıx, əks halda 10 əlavə et. Sənin ədədin ${big}-dir. Nəticə?`, big - 4, `${big} 5-dən böyükdür: ${big} − 4 = ${big - 4}.`),
        n(`Həmin qayda ilə: 5-dən böyükdürsə, 4 çıx, əks halda 10 əlavə et. İndi ədəd ${small}-dir. Nəticə?`, small + 10, `${small} 5-dən böyük deyil: ${small} + 10 = ${small + 10}.`),
        c("Blok-sxemdə şərt hansı fiqurda yazılır?", "Rombda", ["Dairədə", "Ulduzda"], "Rombdan “hə” və “yox” yolları çıxır.", { v: "◇" }),
      ];
    },
    quiz: ({ c, n }, r) => {
      const t = r.int(12, 29);
      return [
        c("Budaqlanan alqoritmdə addımlar nədən asılıdır?", "Şərtdən", ["Rəngdən", "Vərəqin ölçüsündən"], "Şərtin cavabı yolu seçir."),
        c("Eyni anda neçə budaq yerinə yetirilir?", "Yalnız biri", ["Hər ikisi", "Heç biri"], "Ya “hə”, ya da “yox” yolu ilə gedirik."),
        n(`Qayda: ədəd cütdürsə, 2-yə böl, təkdirsə, 1 əlavə et. Ədəd ${t}-dir. Nəticə?`, t % 2 ? t + 1 : t / 2, t % 2 ? `${t} tək ədəddir: ${t} + 1 = ${t + 1}.` : `${t} cüt ədəddir: ${t} : 2 = ${t / 2}.`),
        c("“Əgər hava soyuqdursa, palto geyin, əks halda gödəkçəsiz çıx.” Çöl istidir. Nə edirsən?", "Gödəkçəsiz çıxıram", ["Palto geyinirəm", "Evdən çıxmıram"], "Şərt ödənmir, ona görə “əks halda” yolu ilə gedirik.", { v: "☀️" }),
        c("Hansı cümlədə şərt var?", "Əgər dərslərin bitibsə, oyna", ["Qapını aç", "Kitabı götür"], "“Əgər” sözü şərti bildirir."),
      ];
    },
  },
  "inf-3-yol": {
    practice: ({ c, n }, r) => {
      const a = r.int(200, 300), b = r.int(150, 250), d = r.int(300, 340);
      return [
        n(`Məktəbdən mağazaya ${a} m, mağazadan evə ${b} m-dir. Mağazadan keçib evə gedən yol neçə metrdir?`, a + b, `${a} + ${b} = ${a + b} m.`, { v: "🏫 → 🏪 → 🏠" }),
        c(`Evə düz yol ${d} m, mağazadan keçən yol ${a + b} m-dir. Çörək almalısan. Hansı yolu seçərsən?`, "Mağazadan keçən yolu", ["Düz yolu", "Fərqi yoxdur"], "Yol uzundur, amma məqsədə uyğundur.", { v: "🍞" }),
        c("Dovşan yerkökünə gedir. Qısa yolda canavar var, uzun yol boşdur. O hansı yolu seçməlidir?", "Uzun yolu", ["Qısa yolu", "Canavara yaxınlaşmalıdır"], "Təhlükəsiz yol daha yaxşıdır.", { v: "🐰 🥕" }),
        c("Yol seçəndə ilk sual hansıdır?", "Məqsədim nədir?", ["Hansı ayaqqabım gözəldir?", "Yolun adı neçə hərfdir?"], "Əvvəl məqsəd, sonra yol."),
      ];
    },
    quiz: ({ c }) => [
      c("Ən qısa yol həmişə məqsədəuyğun olurmu?", "Xeyr, məqsəddən asılıdır", ["Bəli, həmişə", "Bəli, gecə vaxtı"], "Bəzən uzun yol bizə lazım olan yerdən keçir."),
      c("Məktəbə tələsirsən, bütün yollar təhlükəsizdir. Hansını seçərsən?", "Ən qısasını", ["Ən uzununu", "Parkdan dolanan yolu"], "İndi məqsəd tez çatmaqdır.", { v: "🏫" }),
      c("Qısa yol tikinti sahəsindən keçir. Nə edərsən?", "Kənardan dolanaram", ["Tikintidən qaçaraq keçərəm", "Hasardan aşaram"], "Təhlükəsizlik vaxtdan vacibdir.", { v: "🚧" }),
      c("Anan dərman almağı tapşırıb. Məqsədəuyğun yol haradan keçir?", "Aptekin yanından", ["Yalnız ən qısa küçədən", "Oyun meydançasından"], "Tapşırıq yolu müəyyən edir."),
      c("Gəzintidə məqsəd gözəl mənzərəyə baxmaqdır. Hansı yol yaxşıdır?", "Dəniz kənarındakı uzun yol", ["Tunel", "Zirzəmi keçidi"], "Burada tələsməyə ehtiyac yoxdur.", { v: "🌊" }),
    ],
  },
  "inf-3-dovr": {
    practice: ({ c, n }, r) => {
      const k = r.int(3, 6), s = r.int(2, 5), pool = r.int(4, 9), each = r.int(3, 5);
      return [
        n(`“${k} dəfə təkrar et: ${s} addım irəli.” Robot cəmi neçə addım atdı?`, k * s, `${k} × ${s} = ${k * s}.`, { v: "🤖 🔁" }),
        n(`Çənə ${pool * each} litr su tutur. Vedrə ${each} litrdir. “Vedrəni boşalt” addımı neçə dəfə təkrarlanacaq?`, pool, `${pool * each} : ${each} = ${pool}.`, { v: "💧" }),
        c("“Tullan, tullan, tullan, tullan” əmrini necə qısa yazmaq olar?", "4 dəfə təkrar et: tullan", ["Tullan və dayan", "2 dəfə təkrar et: tullan"], "Dövr yazını qısaldır."),
        c("“Yerdə muncuq qalana qədər götürüb sapa keçir.” Nə vaxt dayanırıq?", "Yerdə muncuq bitəndə", ["Birinci muncuqdan sonra", "Heç vaxt"], "Hər dəfə yoxlayırıq: muncuq qaldımı?"),
      ];
    },
    quiz: ({ c, n }, r) => {
      const t = r.int(4, 12);
      return [
        c("Alqoritmdə təkrarlanan addımlar necə adlanır?", "Dövr", ["Şərt", "Sənəd"], "Dövrü olan alqoritm dövri alqoritmdir.", { v: "🔁" }),
        n(`Ədəd ${t}-dir. “0 olana qədər 1 çıx.” Neçə dəfə çıxacağıq?`, t, `Hər dəfə 1 azalır, ${t} addımdan sonra 0 qalır.`),
        c("Dövrün sonu olmasa, nə olar?", "Alqoritm heç vaxt bitməz", ["Alqoritm daha tez bitər", "Heç nə dəyişməz"], "Hər alqoritmin sonu olmalıdır."),
        c("Hansı işdə hərəkət təkrarlanır?", "Pilləkənlə yuxarı qalxmaq", ["İşığı bir dəfə söndürmək", "Qapını bağlamaq"], "Hər pillədə eyni addımı atırıq."),
        n("“3 dəfə təkrar et: 1 alma və 1 armud götür.” Cəmi neçə meyvə götürdün?", 6, "Hər dəfə 2 meyvə: 3 × 2 = 6.", { v: "🍎 🍐" }),
      ];
    },
  },
  // ---------- Kompüter ----------
  "inf-3-komputer": {
    practice: ({ c, m, o }) => [
      m("İnsanı kompüterlə müqayisə et.", [["Beyin", "prosessor və yaddaş"], ["Qulaq", "mikrofon"], ["Göz", "veb-kamera"], ["Səs telləri", "səsucaldan"]], "Kompüter bir az bizə bənzəyir, amma onu insan idarə edir."),
      o("Şəklin yolunu düz.", ["Kamera şəkli çəkir", "Prosessor emal edir", "Monitor göstərir"], "Giriş, emal, çıxış."),
      c("Hansı giriş qurğusudur?", "Skaner", ["Monitor", "Printer"], "Skaner kağızdakı şəkli kompüterə daxil edir."),
      c("Məktubu kağızda almaq üçün nə lazımdır?", "Printer", ["Mikrofon", "Veb-kamera"], "Printer çıxış qurğusudur.", { v: "🖨️" }),
    ],
    quiz: ({ c }) => [
      c("İnformasiyanı kompüterdə nə emal edir?", "Prosessor", ["Monitor", "Klaviatura"], "Prosessor kompüterin “beyni”dir."),
      c("Kompüter sönəndə sərt diskdəki şəkillərə nə olur?", "Qalır", ["Hamısı silinir", "Çap olunur"], "Sərt disk informasiyanı uzun müddət saxlayır.", { v: "💾" }),
      c("Hansı çıxış qurğusudur?", "Monitor", ["Klaviatura", "Mikrofon"], "Monitor nəticəni ekranda göstərir.", { v: "🖥️" }),
      c("Şəkilləri başqa kompüterə aparmaq üçün cibə nə qoymaq olar?", "Fləş-disk", ["Printer", "Monitor"], "Fləş-disk kiçik yaddaş qurğusudur."),
      c("Kompüterlə işləyəndə hansı düzgündür?", "Hərdən gözlərini dincəltmək", ["Yaş əllə düymələri basmaq", "Ekrana lap yaxın oturmaq"], "Tez-tez uzağa bax və ayağa qalxıb hərəkət et."),
    ],
  },
  "inf-3-masa": {
    practice: ({ c, m, o }) => [
      m("Hissəni işi ilə birləşdir.", [["Simgə", "proqramı açır"], ["Başlıq zolağı", "pəncərəni aparır"], ["✕ düyməsi", "pəncərəni bağlayır"]], "Bütün proqram pəncərələri oxşar qurulub."),
      o("Proqramı açmaq üçün addımları düz.", ["Simgəni tap", "Oxu üzərinə gətir", "İki dəfə çıqqıldat"], "Sol düyməni iki dəfə tez basırıq.", { v: "🖱️" }),
      c("İş masasında proqramın simgəsi yoxdur. Onu haradan tapaq?", "Start menyusundan", ["Printerdən", "Səsucaldandan"], "Start menyusunda proqramların siyahısı var."),
      c("Pəncərə çox kiçikdir. Onu necə böyüdək?", "Kənarından tutub çəkərək", ["Ekranı itələyərək", "Səsi artıraraq"], "Kənarda ox ikitərəfli olur (↔)."),
    ],
    quiz: ({ c }) => [
      c("Kompüter açılanda ilk nə görünür?", "İş masası", ["Printer", "Çap olunmuş vərəq"], "Simgələr iş masasında yerləşir.", { v: "🖥️" }),
      c("Simgə nədir?", "Proqramı və ya qovluğu bildirən kiçik şəkil", ["Siçanın naqili", "Klaviaturanın düyməsi"], "Hər proqramın öz simgəsi olur."),
      c("Windows nədir?", "Əməliyyat sistemi", ["Oyuncaq", "Monitorun şüşəsi"], "O, proqramları və qurğuları idarə edir. “Windows” ingiliscə “pəncərələr” deməkdir."),
      c("Pəncərənin yerini dəyişmək üçün nədən tutub çəkirik?", "Başlıq zolağından", ["✕ düyməsindən", "Kursordan"], "Sol düyməni basılı saxlayıb siçanı aparırıq."),
      c("Proqramla işini bitirdin. Pəncərəni necə bağlayarsan?", "✕ düyməsi ilə", ["Monitoru çevirərək", "Naqili dartaraq"], "Əvvəlcə işini saxlamağı unutma."),
    ],
  },
  "inf-3-qovluq": {
    practice: ({ c, m, o }) => [
      o("Yeni qovluq yaratmaq alqoritmini düz.", ["Boş yerdə sağ düyməni bas", "New seç", "Folder seç", "Ad yazıb Enter bas"], "New “yeni”, Folder “qovluq” deməkdir.", { v: "📁" }),
      m("Sənədi uyğun qovluqla birləşdir.", [["Dəniz fotosu", "Şəkillər"], ["Sevimli mahnı", "Musiqi"], ["Ana dili yazısı", "Dərslər"]], "Aydın adlı qovluqda axtardığını tez taparsan."),
      c("Qovluq nəyə bənzəyir?", "Sənədlər yığılan rəfə", ["Fənərə", "Saata"], "Rəfdə hər şeyin öz yeri olur."),
      c("Qovluğun içində başqa qovluq ola bilərmi?", "Bəli", ["Xeyr", "Yalnız bayramda"], "Məsələn, “Şəkillər” içində “Yay” və “Qış” qovluqları."),
    ],
    quiz: ({ c }) => [
      c("Qovluq nə üçün lazımdır?", "Sənədləri nizamla saxlamaq üçün", ["Səsi artırmaq üçün", "Kompüteri soyutmaq üçün"], "Nizam olanda axtarış asandır.", { v: "📁" }),
      c("Yeni qovluq yaratmaq üçün iş masasında əvvəlcə nə edirik?", "Siçanın sağ düyməsini basırıq", ["Kompüteri söndürürük", "Printeri yandırırıq"], "Sağ düymə menyunu açır.", { v: "🖱️" }),
      c("Qovluğu açmaq üçün nə edirik?", "Üzərində iki dəfə çıqqıldadırıq", ["Onu sürüyüb kənara aparırıq", "Adını silirik"], "Qovluq pəncərədə açılacaq."),
      c("Yay tətili şəkilləri üçün ən yaxşı ad hansıdır?", "Yay tətili", ["aaa", "New Folder"], "Aydın ad içindəkini bildirir.", { v: "🏖️" }),
      c("Qovluğun adı harada yazılır?", "Simgəsinin altında", ["Siçanın üstündə", "Klaviaturanın arxasında"], "Adı sonradan dəyişmək də olar."),
    ],
  },
  "inf-3-paint": {
    practice: ({ c, m, o }) => [
      m("Aləti işi ilə birləşdir.", [["Karandaş", "nazik xətt çəkir"], ["Pozan", "artığı silir"], ["Rəng dolduran", "sahəni boyayır"]], "Hər alətin öz işi var."),
      o("Paint-də şəkil çəkmək üçün addımları düz.", ["Proqramı aç", "Alət və rəng seç", "Şəkli çək", "Saxla"], "Saxlamasan, şəkil itə bilər.", { v: "🎨" }),
      c("Dəniz mənzərəsi üçün vərəqin hansı istiqaməti uyğundur?", "Mənzərə (enli)", ["Portret (hündür)", "Heç biri"], "Enli vərəqə geniş görünüş yaxşı yerləşir.", { v: "🌊" }),
      c("Düz ev çəkmək üçün hansı daha rahatdır?", "Hazır düzbucaqlı fiquru", ["Yalnız pozan", "Yalnız fırça"], "Hazır fiqurlarla düz xətlər asan alınır.", { v: "🏠" }),
    ],
    quiz: ({ c }) => [
      c("Paint hansı proqramdır?", "Qrafik redaktor", ["Kalkulyator", "Mətn redaktoru"], "Onda şəkil çəkirik.", { v: "🖌️" }),
      c("Şəkli proqramın harasında çəkirik?", "İş sahəsində", ["Başlıq zolağında", "Menyu zolağında"], "İş sahəsi ağ vərəqə bənzəyir."),
      c("İnsan portreti üçün hansı vərəq yaxşıdır?", "Hündür vərəq", ["Enli vərəq", "Dəyirmi vərəq"], "Hündür vərəqin istiqaməti elə “portret” adlanır.", { v: "👧" }),
      c("Şəkildə artıq xətt var. Hansı aləti götürərsən?", "Pozanı", ["Fırçanı", "Printeri"], "Pozan artıq hissəni silir."),
      c("Adi rəsm albomu vərəqinin ölçüsü necə adlanır?", "A4", ["B100", "Z9"], "A4 ən çox istifadə olunan vərəq ölçüsüdür."),
    ],
  },
  "inf-3-palitra": {
    practice: ({ c, m }) => [
      m("Rəngləri qarışdır.", [["Sarı + göy", "yaşıl"], ["Sarı + qırmızı", "narıncı"], ["Ağ + qırmızı", "çəhrayı"]], "Rəssam da yeni rəngləri belə alır."),
      c("Paint-də əsas rəngi hansı düymə ilə seçirik?", "Sol düymə ilə", ["Sağ düymə ilə", "Enter ilə"], "Sağ düymə fon rəngi üçündür.", { v: "🖱️" }),
      c("Açıq yaşıl və tünd yaşıl nədir?", "Yaşılın çalarları", ["İki alət", "İki proqram"], "Bir rəngin çoxlu çaları olur.", { v: "🌿" }),
      c("Payız meşəsi üçün hansı rənglər uyğundur?", "Sarı, narıncı, qəhvəyi", ["Yalnız ağ", "Yalnız göy"], "Payızda yarpaqlar isti rənglərə boyanır.", { v: "🍂" }),
    ],
    quiz: ({ c }) => [
      c("Proqramdakı palitra nədir?", "Rənglər qutusu", ["Şəkil qovluğu", "Səs düyməsi"], "Oradan rəng seçirik.", { v: "🎨" }),
      c("Palitrada lazım olan çalar yoxdur. Nə edək?", "Edit colors ilə özümüz düzəldək", ["Kompüteri dəyişək", "Şəkli silək"], "Orada istədiyin çaları seçmək olar."),
      c("Fon nədir?", "Şəklin arxa hissəsinin rəngi", ["Fırçanın ölçüsü", "Rəssamın adı"], "Məsələn, göy fonda ağ bulud çəkmək olar.", { v: "☁️" }),
      c("Göy rəngi daha açıq etmək üçün boyaya nə qatarıq?", "Ağ", ["Qara", "Qəhvəyi"], "Qara isə rəngi tündləşdirir."),
      c("Gecə şəkli üçün hansı fon uyğundur?", "Tünd göy", ["Açıq sarı", "Çəhrayı"], "Tünd fonda ulduzlar yaxşı görünür.", { v: "🌙 ⭐" }),
    ],
  },
  "inf-3-fraqment": {
    practice: ({ c, m, n, o }, r) => {
      const f = r.int(3, 9);
      return [
        o("Gülü çoxaltmaq üçün addımları düz.", ["Gülü seçdir", "Copy bas", "Paste bas", "Yerinə apar"], "Copy üzünü çıxarır, Paste yapışdırır.", { v: "🌷" }),
        m("Komandanı işi ilə birləşdir.", [["Copy", "üzünü çıxarır"], ["Paste", "yapışdırır"], ["Delete", "silir"]], "Bu komandalar bir çox proqramda eynidir."),
        n(`Şəkildə 1 balıq var. Onu ${f} dəfə Paste etdin. İndi cəmi neçə balıq var?`, f + 1, `1 + ${f} = ${f + 1}. İlk balıq da yerindədir.`, { v: "🐟" }),
        c("Fraqmentlə işləmək üçün ilk addım hansıdır?", "Onu seçdirmək", ["Onu çap etmək", "Proqramı bağlamaq"], "Kompüter hansı hissə ilə işləyəcəyini bilməlidir."),
      ];
    },
    quiz: ({ c }) => [
      c("Şəklin fraqmenti nədir?", "Onun bir hissəsi", ["Onun adı", "Onun qovluğu"], "Fraqmenti çərçivəyə alırıq.", { v: "✂️" }),
      c("Seçdirilmiş hissəni silmək üçün hansı düyməni basırıq?", "Delete", ["Enter", "F1"], "Delete ingiliscə “sil” deməkdir."),
      c("Səhvən ağacı sildin. Son addımı nə geri qaytarır?", "Ctrl + Z", ["Ctrl + P", "Caps Lock"], "Bu düymələr son əməliyyatı ləğv edir.", { v: "🌳" }),
      c("Eyni çiçəklərdən ibarət çəmən çəkmək üçün ən tez yol hansıdır?", "Birini çəkib çoxaltmaq", ["Hər birini yenidən çəkmək", "Boş vərəqi çap etmək"], "Copy və Paste vaxtımıza qənaət edir.", { v: "🌼 🌼 🌼" }),
      c("Fraqmenti siçanla tutub apardın. Nə dəyişdi?", "Yeri", ["Rəngi", "Şəklin adı"], "Fraqment yeni yerə keçdi."),
    ],
  },
  "inf-3-saxla": {
    practice: ({ c, m, o }) => [
      o("Şəkli ilk dəfə saxlamaq üçün addımları düz.", ["File menyusunu aç", "Save as seç", "Ad yaz", "Save düyməsini bas"], "Adı elə yaz ki, sonra tez tapasan.", { v: "💾" }),
      m("Sözün tərcüməsini tap.", [["Save", "saxla"], ["Open", "aç"], ["New", "yeni"], ["File", "fayl"]], "Bu sözlər çox proqramda var."),
      c("Şəkli saxlayıb üstündə dəyişiklik etdin. Həmin adla saxlamaq üçün nə seçirik?", "Save", ["Open", "New"], "Save köhnə şəkli yenisi ilə əvəz edir."),
      c("Dünənki şəkli davam etdirmək istəyirsən. Nə seçərsən?", "Open", ["Delete", "Paste"], "Open saxlanmış faylı açır.", { v: "🖼️" }),
    ],
    quiz: ({ c }) => [
      c("Şəkli saxlamadan proqramı bağlasan, nə ola bilər?", "Şəkil itər", ["Şəkil böyüyər", "Şəkil özü çap olunar"], "Ona görə işini tez-tez saxla."),
      c("Save as nə vaxt lazımdır?", "Şəklə ad və yer seçəndə", ["Şəkli siləndə", "Rəng seçəndə"], "Şəkli ilk dəfə saxlayanda belə edirik."),
      c("Pişik şəkli üçün yaxşı ad hansıdır?", "Pişik", ["111", "Adsız"], "Aydın ad axtarışı asanlaşdırır.", { v: "🐱" }),
      c("Şəkillər söndürülmüş kompüterdə harada qalır?", "Yaddaşda", ["Ekranda", "Siçanda"], "Saxlanmış fayl yaddaşda gözləyir."),
      c("Proqramda kömək pəncərəsini adətən hansı düymə açır?", "F1", ["Enter", "Boşluq düyməsi"], "Yardımda mövzunu axtarmaq olar.", { v: "❓" }),
    ],
  },
  "inf-3-wordpad": {
    practice: ({ c, m }) => [
      m("Düyməni işi ilə birləşdir.", [["Enter", "yeni sətrə keçir"], ["Backspace", "əvvəlki hərfi silir"], ["Shift", "böyük hərf yazmağa kömək edir"]], "Bu düymələri tez-tez işlədəcəksən."),
      c("Yeni hərf harada yazılır?", "Kursorun durduğu yerdə", ["Həmişə səhifənin sonunda", "Başlıq zolağında"], "Kursor yanıb-sönən xəttdir.", { v: "salam|" }),
      c("“Alna” yazdın, kursor sondadır. “Alma” almaq üçün nə edərsən?", "İki hərfi silib “ma” yazaram", ["Yeni kompüter alaram", "Hamısını silib şəkil çəkərəm"], "Backspace iki dəfə basılır, sonra “ma” yazılır."),
      c("Enli cədvəl üçün səhifənin hansı istiqaməti yaxşıdır?", "Mənzərə", ["Portret", "Heç biri"], "Mənzərə istiqamətində səhifə enli olur."),
    ],
    quiz: ({ c }) => [
      c("WordPad nə üçündür?", "Mətn yazmaq və düzəltmək üçün", ["Musiqi yazmaq üçün", "Hesab aparmaq üçün"], "O, mətn redaktorudur.", { v: "📝" }),
      c("Kompüterdə yazmağın dəftərdən üstünlüyü nədir?", "Səhvi iz qalmadan düzəltmək olur", ["Heç vaxt səhv olmur", "Düşünmək lazım deyil"], "Hərfi silib yenisini yazırıq."),
      c("Hazır mətn faylı necə adlanır?", "Sənəd", ["Simgə", "Kursor"], "Sənəddə mətnlə yanaşı şəkil də ola bilər.", { v: "📄" }),
      c("Səhifənin ölçüsü və istiqaməti harada seçilir?", "Page setup pəncərəsində", ["Kalkulyatorda", "Çöp qabında"], "Page setup “səhifənin parametrləri” deməkdir."),
      c("Yazdığın məktub itməsin deyə nə edirsən?", "Save as ilə saxlayıram", ["Pəncərəni bağlayıram", "Mətni silirəm"], "Mətn də şəkil kimi saxlanır.", { v: "💾" }),
    ],
  },
  "inf-3-metn": {
    practice: ({ c, m, o }) => [
      m("Komandanı nəticəsi ilə birləşdir.", [["Cut", "kəsib götürür"], ["Copy", "üzünü çıxarır"], ["Paste", "yapışdırır"]], "Kəs, köçür, yapışdır!"),
      o("Sözün yerini dəyişmək üçün addımları düz.", ["Sözü seçdir", "Cut bas", "Kursoru yeni yerə qoy", "Paste bas"], "Söz köhnə yerindən yox olub yenisində görünəcək.", { v: "✂️" }),
      c("Hansı düzgün yazılıb?", "Alma, armud və nar", ["Alma ,armud və nar", "Alma,armud və nar"], "Vergüldən əvvəl boşluq yoxdur, sonra var."),
      c("“Uşaqlar ayı gördülər gördülər.” Bu cümləni necə düzəldək?", "Artıq sözü seçdirib Delete basaq", ["Sözü bir də yazaq", "Səhifəni çevirək"], "Bir söz iki dəfə yazılıb.", { v: "🐻" }),
    ],
    quiz: ({ c }) => [
      c("Copy ilə Cut arasında fərq nədir?", "Copy-də söz öz yerində qalır", ["Heç bir fərq yoxdur", "Copy sözü silir"], "Cut sözü yerindən götürür."),
      c("Mahnının nəqəratı üç dəfə təkrarlanır. Necə tez yazaq?", "Bir dəfə yazıb Copy və Paste edək", ["Üç dəfə əllə yazaq", "Nəqəratı yazmayaq"], "Kompüter təkrar yazmağı asanlaşdırır.", { v: "🎵" }),
      c("Mətnin redaktəsi nədir?", "Mətni düzəltmək və dəyişmək", ["Mətni əzbərləmək", "Mətni oxumamaq"], "Əlavə etmək, silmək, yerini dəyişmək redaktədir."),
      c("Əkinçi “Qızıl göldədir”, balıqçı “Qızıl çöldədir” deyir. Hansı iki sözün yerini dəyişək?", "Göldədir və çöldədir", ["Əkinçi və qızıl", "Qızıl və deyir"], "Əkinçinin sərvəti çöldə, balıqçınınkı göldədir."),
      c("Mətnin hissəsini seçdirmək üçün siçanın hansı düyməsini basılı saxlayırıq?", "Sol", ["Sağ", "Heç birini"], "Basılı saxlayıb göstəricini sona aparırıq.", { v: "🖱️" }),
    ],
  },
  "inf-3-sekil": {
    practice: ({ c, m, o }) => [
      o("Şəkli mətnə köçürmək üçün addımları düz.", ["Paint-də şəkli çək", "Şəkli seçdirib Copy bas", "WordPad-a keç", "Paste bas"], "Şəkil kursorun durduğu yerə düşəcək.", { v: "🖼️ → 📄" }),
      m("Mətni uyğun şəkillə birləşdir.", [["Ad günün mübarək!", "🎂"], ["Yeni iliniz mübarək!", "🎄"], ["Dəniz səyahətimiz", "⛵"]], "Şəkil mətnin mənasına uyğun olmalıdır."),
      c("Hansı proqramda şəkil çəkmək daha rahatdır?", "Paint", ["WordPad", "Calculator"], "Paint qrafik redaktordur.", { v: "🎨" }),
      c("Şəkil mətnin sonunda olsun deyə kursoru hara qoyuruq?", "Mətnin sonuna", ["Mətnin əvvəlinə", "Paint pəncərəsinə"], "Paste kursorun yerinə yapışdırır."),
    ],
    quiz: ({ c }) => [
      c("Kitablarda şəkil nə üçündür?", "Mətni daha aydın və maraqlı etmək üçün", ["Kitabı ağırlaşdırmaq üçün", "Səhifələri gizlətmək üçün"], "Şəkil yadda saxlamağa da kömək edir.", { v: "📖" }),
      c("“Orxan futbol oynayır” mətninə hansı şəkil uyğundur?", "⚽", ["🍰", "🐟"], "Şəkil mətndəki hadisəni göstərməlidir."),
      c("Copy basdın, WordPad-a keçdin. İndi nə basmalısan?", "Paste", ["Delete", "Copy"], "Paste şəkli yapışdırır."),
      c("İki proqramla birlikdə işləmək üçün pəncərələri necə qoymaq rahatdır?", "Yan-yana", ["Birini söndürüb", "İkisini də bağlayıb"], "Hər ikisi göz qabağında olur."),
      c("Açıqca hazırdır. Ən sonda nə etmək lazımdır?", "Onu saxlamaq", ["Onu silmək", "Kursoru gizlətmək"], "Saxlayandan sonra çap edib hədiyyə verə bilərsən.", { v: "💌" }),
    ],
  },
  "inf-3-evez": {
    practice: ({ c, m, n }) => [
      m("Komandanı mənası ilə birləşdir.", [["Find", "tap"], ["Find Next", "növbətini tap"], ["Replace", "əvəzlə"], ["Replace All", "hamısını əvəzlə"]], "Bu komandalar uzun mətndə çox kömək edir."),
      n("Mətn: “Tak-tak, tak-tak, tak.” Find neçə “tak” tapar?", 5, "2 + 2 + 1 = 5.", { v: "🚂" }),
      c("“Ağ pişik ağ topla oynayır” mətnində “ağ” sözünü “qara” ilə tam əvəz etdik. Nə alındı?", "Qara pişik qara topla oynayır", ["Ağ pişik qara topla oynayır", "Qara pişik ağ topla oynayır"], "Replace All hər iki sözü dəyişir.", { v: "🐈" }),
      c("Mətndə eyni adı 50 yerdə dəyişmək lazımdır. Ən rahat yol hansıdır?", "Replace All", ["Hər birini əllə silmək", "Mətni yenidən yazmaq"], "Kompüter bunu bir anda edir."),
    ],
    quiz: ({ c }) => [
      c("Mətndə sözü axtarmaq üçün hansı komanda var?", "Find", ["Cut", "Save"], "Find ingiliscə “tap” deməkdir.", { v: "🔎" }),
      c("Replace nə edir?", "Bir sözü başqası ilə əvəz edir", ["Mətni çap edir", "Səhifəni çevirir"], "Köhnə və yeni sözü biz yazırıq."),
      c("“Yaz gəldi” mətnində “Yaz” sözünü “Yay” ilə əvəz etdik. Nə alındı?", "Yay gəldi", ["Yaz getdi", "Yaz yay gəldi"], "Yalnız axtarılan söz dəyişir.", { v: "☀️" }),
      c("Əvəzləmədən sonra niyə mətni oxumaq lazımdır?", "Artıq yerlər də dəyişmiş ola bilər", ["Mətn yox olur", "Rənglər qarışır"], "Kompüter mənanı bilmir, sən bilirsən."),
      c("“uz” hərflərini boş yerlə əvəz etsək, “uzun” sözündən nə qalar?", "un", ["uz", "uzu"], "“uz” silinir, “un” qalır."),
    ],
  },
  "inf-3-hesab": {
    practice: ({ c, m, n }, r) => {
      const a = r.int(3, 9), b = r.int(3, 9), d = r.int(2, 5), e = r.int(2, 5), x = r.int(12, 98), y = r.int(1, 9);
      return [
        m("Düyməni işi ilə birləşdir.", [["=", "cavabı göstərir"], ["C", "hesabı təmizləyir"], ["⌫", "son rəqəmi silir"], ["*", "vurur"]], "Kompüterdə vurma işarəsi ulduzcuqdur."),
        n(`Ekranda ${x}${y} yazılıb. Son rəqəmi sildin. Hansı ədəd qaldı?`, x, `Son rəqəm ${y} silindi, ${x} qaldı.`, { v: "⌫" }),
        n(`${a} × ${b} = ${a * b} cavabını MS ilə saxladın. Sonra ${d} × ${e} tapıb MR ilə saxlanan ədədi əlavə etdin. Nəticə neçədir?`, a * b + d * e, `${a * b} + ${d * e} = ${a * b + d * e}.`, { v: "🧮" }),
        c("4 × 2 hesablamaq üçün hansı düymələri basırıq?", "4 * 2 =", ["4 + 2 =", "= 4 2 *"], "Ədəd, əməl, ədəd, bərabərdir."),
      ];
    },
    quiz: ({ c, n }, r) => {
      const a = r.int(120, 480), b = r.int(110, 390);
      return [
        c("Calculator proqramı nə üçündür?", "Hesablamaq üçün", ["Şəkil çəkmək üçün", "Məktub yazmaq üçün"], "O, adi kalkulyator kimi işləyir."),
        n(`Kalkulyator olmadan yoxla: ${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}. Özün hesablamağı da unutma!`),
        c("Yeni hesablamaya başlamaq üçün ekranı nə təmizləyir?", "C", ["MR", "="], "C “clear”, yəni “təmizlə” deməkdir."),
        c("MR düyməsi nə edir?", "Yaddaşdakı ədədi ekrana gətirir", ["Kompüteri söndürür", "Ədədi ikiyə bölür"], "Əvvəlcə ədədi MS ilə yadda saxlayırıq."),
        c("Kalkulyator 20 + 30 üçün 500 göstərdi. Bu nə deməkdir?", "Düyməni səhv basmışam", ["Cavab doğrudur", "Kalkulyator yatıb"], "Təxmin et: cavab 50 olmalıdır. Təxmin səhvi tapmağa kömək edir."),
      ];
    },
  },
};
