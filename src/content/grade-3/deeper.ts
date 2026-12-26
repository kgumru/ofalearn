import type { LessonCard } from "../../types/content.ts";
import { card } from "./make.ts";

/** Extra pages for the harder lessons: worked examples and usual mistakes. They come after the lesson's own cards. */
export const DEEPER: Record<string, LessonCard[]> = {
  // ---------- Riyaziyyat ----------
  "riy-3-yuvarlaq": [
    card("Addım-addım yuvarlaqlaşdıraq", "346 ≈ 350", "Onluğa qədər yuvarlaqlaşdırırıq, ona görə təkliyə baxırıq. Təklik 6-dır, deməli onluq artır: 4 əvəzinə 5. Təkliyin yerinə 0 yazırıq."),
    card("Bir ədəd, iki cavab", "346 ≈ 350 (onluq)\n346 ≈ 300 (yüzlük)", "Yüzlüyə qədər yuvarlaqlaşdıranda onluğa baxırıq. Onluq 4-dür, yüzlük dəyişmir. Əvvəlcə sualı diqqətlə oxu!"),
  ],
  "riy-3-top_iki": [
    card("Birlikdə toplayaq", "{alth_a_286_457_743}", "6 + 7 = 13: 3 yaz, 1 yadda. 8 + 5 + 1 = 14: 4 yaz, 1 yadda. 2 + 4 + 1 = 7. Cavab 743."),
    card("Səhvi tap", "286 + 457 = 633 ❌", "Burada yadda saxlanan 1-lər unudulub. Hər dəfə 1-i növbəti mərtəbənin üstündə yaz, sonra mütləq əlavə et. Düzgün cavab 743-dür."),
  ],
  "riy-3-top_uc": [
    card("Addım-addım toplayaq", "{alth_a_136_245_378_759}", "6 + 5 + 8 = 19: 9 yaz, 1 yadda. 3 + 4 + 7 + 1 = 15: 5 yaz, 1 yadda. 1 + 2 + 3 + 1 = 7. Cavab 759."),
    card("10 verən cütlər", "1 və 9 · 2 və 8 · 3 və 7\n4 və 6 · 5 və 5", "Təklikləri toplayanda əvvəl 10 verən cütü axtar. 7 + 8 + 3 misalında 7 ilə 3 dostdur: 10 + 8 = 18."),
  ],
  "riy-3-top_usul": [
    card("Bir də birlikdə", "398 + 256 =\n400 + 254 = 654", "398-ə 2 çatmır ki, 400 olsun. 2-ni 256-dan götürürük, 254 qalır. İndi toplamaq asandır!"),
    card("Hansı üsulu seçim?", "398 → yuvarlaq et\n243 + 125 → ayır", "Ədəd yüzlüyə çox yaxındırsa, onu yuvarlaq et. Yaxın deyilsə, mərtəbələrə ayır: 300 + 60 + 8 = 368."),
  ],
  "riy-3-cix_onluq": [
    card("Birlikdə çıxaq", "{alth_s_673_238_435}", "3-dən 8 çıxmır. 7 onluqdan birini götürürük: 13 − 8 = 5. Onluqlardan 6 qaldı: 6 − 3 = 3. Yüzlüklər: 6 − 2 = 4. Cavab 435."),
    card("Səhvi tap", "673 − 238 = 445 ❌", "Onluğun azaldığı unudulub: 7 − 3 = 4 yazılıb. Bir onluğu təkliyə vermişdik, ona görə 6 − 3 = 3 olmalıdır. Düzgün cavab 435-dir."),
  ],
  "riy-3-cix_yuzluk": [
    card("Birlikdə çıxaq", "{alth_s_749_382_367}", "9 − 2 = 7. 4 onluqdan 8 onluq çıxmır, bir yüzlük götürürük: 14 − 8 = 6. Yüzlüklərdən 6 qaldı: 6 − 3 = 3. Cavab 367."),
    card("Əvvəlcədən bil", "749 − 382\n4 < 8", "Onluqları müqayisə et. Yuxarıdakı onluq kiçikdirsə, yüzlükdən kömək alacaqsan. Kiçik deyilsə, kömək lazım deyil."),
  ],
  "riy-3-cix_iki": [
    card("Birlikdə çıxaq", "{alth_s_634_278_356}", "14 − 8 = 6. Onluqlardan 2 qaldı, yüzlükdən 10 onluq götürürük: 12 − 7 = 5. Yüzlüklərdən 5 qaldı: 5 − 2 = 3. Cavab 356."),
    card("İki sıfır, bir qayda", "{alth_s_400_136_264}", "400-ü belə düşün: 3 yüzlük, 9 onluq, 10 təklik. İndi hər şey çıxır: 10 − 6 = 4, 9 − 3 = 6, 3 − 1 = 2. Cavab 264."),
  ],
  "riy-3-cix_usul": [
    card("Yüzlüyə çatdır", "452 − 98 =\n454 − 100 = 354", "98-ə 2 əlavə etsək, 100 olar. 452-yə də 2 əlavə edirik ki, fərq dəyişməsin."),
    card("İrəli say", "287 → 290 → 300\n3 + 10 = 13", "Ədədlər yaxındırsa, kiçikdən böyüyə qədər say. 287-dən 290-a 3, 290-dan 300-ə 10 addımdır. Deməli, 300 − 287 = 13."),
  ],
  "riy-3-mechul": [
    card("Birlikdə tapaq", "? · 6 = 42\n42 : 6 = 7", "Vuruq gizlənib, hasil məlumdur. Hasili o biri vuruğa bölürük. Yoxla: 7 · 6 = 42."),
    card("Vur, yoxsa böl?", "? : 8 = 3 → vur\n24 : ? = 8 → böl", "Birincidə bölünən, yəni ən böyük ədəd gizlənib: 3 · 8 = 24. İkincidə bölən gizlənib: 24 : 8 = 3."),
  ],
  "riy-3-ardicil": [
    card("Uzun misal", "40 − 6 · 3 + 5\n40 − 18 + 5\n22 + 5 = 27", "Əvvəl vurma: 6 · 3 = 18. Sonra soldan sağa: 40 − 18 = 22, 22 + 5 = 27. Hər addımı yeni sətirdə yazsan, çaşmazsan."),
    card("Mötərizə nəyi dəyişir?", "36 : 4 + 5 = 14\n36 : (4 + 5) = 4", "Birincidə əvvəl bölürük: 9 + 5 = 14. İkincidə əvvəl mötərizəni hesablayırıq: 36 : 9 = 4. Ədədlər eynidir, cavablar başqa!"),
  ],
  "riy-3-deyisen": [
    card("İki əməl varsa", "n = 6 olsa,\n3 · n + 4 = 18 + 4 = 22", "Əvvəl n-in yerinə 6 yazırıq. Sonra əməllər ardıcıllığını xatırlayırıq: vurma birinci, toplama ikinci."),
    card("Sözdən ifadəyə", "📚 x − 3", "Rəfdə x kitab vardı, 3-ü götürüldü. Qalan kitablar: x − 3. Rəfdə 10 kitab olsaydı, 10 − 3 = 7 kitab qalardı."),
  ],
  "riy-3-tenlik": [
    card("Birlikdə həll edirik", "x + 28 = 75\nx = 75 − 28\nx = 47", "Toplanan gizlənib. Cəmdən o biri toplananı çıxırıq. Yoxlayaq: 47 + 28 = 75. Düzdür!"),
    card("Çıxmalı tənliklər", "x − 15 = 40, x = 55\n90 − x = 35, x = 55", "Birincidə azalan gizlənib, o, ən böyük ədəddir: 40 + 15. İkincidə çıxılan gizlənib: 90 − 35. x-in harada durduğuna bax!"),
  ],
  "riy-3-feza": [
    card("Piramidanı sayaq", "{pir_dord}", "Üzlər: 1 oturacaq və 4 yan üz, cəmi 5. Tillər: 4-ü altda, 4-ü yanda, cəmi 8. Təpələr: 4-ü altda, 1-i yuxarıda, cəmi 5."),
    card("Prizmanı sayaq", "{pr_uc}", "Üzlər: 2 oturacaq və 3 yan üz, cəmi 5. Tillər: 3 + 3 + 3 = 9. Təpələr: 3 + 3 = 6. Qırıq xətt arxadakı tili göstərir, onu da say!"),
  ],
  "riy-3-xasse": [
    card("Böyük vuruğu parçala", "7 · 14 = 7 · 10 + 7 · 4\n70 + 28 = 98", "14-ü 10 və 4 kimi ayırırıq. Hər hissəni 7-yə vurub toplayırıq. Dəftərsiz də hesablamaq olar!"),
    card("Dostları tap", "5 · 9 · 2 = 10 · 9 = 90", "Soldan başlamaq məcburi deyil. 5 ilə 2 dostdur, hasili 10 edir. Sonra 10-u 9-a vurmaq çox asandır."),
  ],
  "riy-3-vur2": [
    card("Birlikdə vuraq", "{alth_m_47_6_282}", "6 · 7 = 42: 2 yaz, 4 yadda. 6 · 4 = 24, üstəgəl 4 = 28. Cavab 282."),
    card("Səhvi tap", "47 · 6 = 242 ❌", "Yadda saxlanan 4 unudulub: 24 yazılıb, 28 yox. Əvvəl vur, sonra yadda saxladığını əlavə et. Düzgün cavab 282-dir."),
  ],
  "riy-3-vur3": [
    card("Birlikdə vuraq", "{alth_m_268_3_804}", "3 · 8 = 24: 4 yaz, 2 yadda. 3 · 6 = 18, üstəgəl 2 = 20: 0 yaz, 2 yadda. 3 · 2 = 6, üstəgəl 2 = 8. Cavab 804."),
    card("Təxminlə yoxla", "268 · 3 ≈ 300 · 3 = 900", "804 ədədi 900-ə yaxındır, deməli cavab ağlabatandır. 84 alınsaydı, harada səhv etdiyini axtarardın."),
  ],
  "riy-3-bolme": [
    card("Birlikdə bölək", "29 : 4 = 7 (q 1)", "4-4 say: 4, 8, 12, 16, 20, 24, 28. 29-u keçməyən ən böyük ədəd 28-dir. 28 : 4 = 7, 29 − 28 = 1. Qalıq 1-dir."),
    card("Qalıq da vacibdir", "🚣 23 : 4 = 5 (q 3)", "23 uşaq 4 yerlik qayıqlara minir. 5 qayıq dolur, 3 uşaq qalır. Hamı minsin deyə 6 qayıq lazımdır! Sualda nə soruşulduğuna bax."),
  ],
  "riy-3-bol2": [
    card("Birlikdə bölək", "{bolme_84_3}", "8 onluq : 3 = 2, 2 onluq qalır. 4 təkliyi yanına endiririk, 24 olur. 24 : 3 = 8. Cavab 28."),
    card("Dörd addım", "böl → vur → çıx → endir\n{bolme_91_7}", "9 : 7 = 1. 1 · 7 = 7. 9 − 7 = 2. 1-i endir: 21. İndi yenidən: 21 : 7 = 3. Cavab 13."),
  ],
  "riy-3-bol3": [
    card("Birlikdə bölək", "{bolme_584_4}", "5 : 4 = 1, qalıq 1. 8-i endir: 18 : 4 = 4, qalıq 2. 4-ü endir: 24 : 4 = 6. Cavab 146."),
    card("Neçə rəqəm olacaq?", "648 : 2 → 3 rəqəm\n148 : 2 → 2 rəqəm", "6 yüzlük 2-yə bölünür, cavab üçrəqəmlidir: 324. 1 yüzlük isə 2-yə çatmır, cavab ikirəqəmlidir: 74. Bunu bölməzdən əvvəl bilmək olar!"),
  ],
  "riy-3-vb_usul": [
    card("Vurmada fənd", "48 · 5 = 50 · 5 − 2 · 5\n250 − 10 = 240", "48 əvəzinə 50 götürdük, bu, 2 dənə artıqdır. Ona görə 2 · 5 = 10 çıxırıq."),
    card("Bölmədə fənd", "96 : 4 = 80 : 4 + 16 : 4\n20 + 4 = 24", "96-nı 90 və 6 kimi ayırsaq, 4-ə bölmək çətin olar. 80 və 16 isə 4-ə rahat bölünür. Hissələri ağılla seç!"),
  ],
  "riy-3-kesr": [
    card("Birlikdə yazaq", "{zolaq_3_8}\n{k_3_8}", "Zolaq 8 bərabər hissəyə bölünüb, 8 məxrəcdir. 3 hissə rənglidir, 3 surətdir. Rəngsiz hissələr isə 5/8-dir."),
    card("Tamı düzəldək", "{kesr_5_6}", "Dairənin 5/6 hissəsi rənglidir, 1/6 hissəsi ağdır. Birlikdə 6/6, yəni tam dairə edir."),
  ],
  "riy-3-hisse": [
    card("Birlikdə tapaq", "20 ədədinin 3/4 hissəsi\n20 : 4 = 5\n5 · 3 = 15", "Əvvəl məxrəcə bölüb bir hissəni tapırıq: 5. Bizə 3 belə hissə lazımdır, ona görə 3-ə vururuq."),
    card("Şəkildə görək", "{qrup_4_12}", "12 dairəni 3 bərabər qrupa bölsək, hər qrupda 4 dairə olar. 4 narıncı dairə hamısının 1/3 hissəsidir."),
  ],
  "riy-3-kesr_muq": [
    card("Tələyə düşmə!", "{zolaq_1_3}\n{zolaq_1_8}", "8 ədədi 3-dən böyükdür, amma 1/8 kəsri 1/3-dən kiçikdir. Çox hissəyə bölünəndə hər hissə kiçilir."),
    card("Yarımla müqayisə et", "{zolaq_1_4}\n{zolaq_2_4}\n{zolaq_3_4}", "2/4 düz yarımdır. 1/4 yarımdan azdır, 3/4 isə yarımdan çoxdur. Yarım yaxşı köməkçidir!"),
  ],
  "riy-3-minlik": [
    card("Birlikdə müqayisə edək", "5 382 < 5 391", "Minliklər eynidir: 5. Yüzlüklər də eynidir: 3. Onluqlara baxırıq: 8 onluq 9 onluqdan azdır. Təkliklərə baxmağa ehtiyac yoxdur."),
    card("Növbəti ədəd", "3 999 + 1 = 4 000", "9 təklik üstəgəl 1 yeni onluq yaradır, o, yeni yüzlük, o da yeni minlik yaradır. Hamısı bir-birinin ardınca dəyişir!"),
  ],
  "riy-3-pul": [
    card("Birlikdə çıxaq", "9 man 20 qəp −\n3 man 75 qəp", "20 qəpikdən 75 qəpik çıxmır. 1 manatı xırdalayırıq: 8 manat 120 qəpik. 120 − 75 = 45, 8 − 3 = 5. Cavab 5 manat 45 qəpik."),
    card("Bir neçə dənə alanda", "3 · 1 man 40 qəp", "Manatları vur: 3 manat. Qəpikləri vur: 120 qəpik, yəni 1 manat 20 qəpik. Cəmi 4 manat 20 qəpik."),
  ],
  "riy-3-gelir": [
    card("Birlikdə hesablayaq", "🍪 15 · 2 = 30 man\n30 − 13 = 17 man", "15 peçenyenin hərəsini 2 manata satdın: gəlir 30 manat. Un və şəkərə 13 manat verdin: bu, xərcdir. Qazanc 17 manatdır."),
    card("Xərc gizlənibsə", "xərc = gəlir − qazanc\ngəlir = xərc + qazanc", "Gəlir 50 manat, qazanc 18 manatdırsa, xərc 50 − 18 = 32 manatdır. Gəlir üçündən ən böyüyüdür."),
  ],
  "riy-3-uzunluq": [
    card("Böyükdən kiçiyə", "4 m 35 sm\n400 sm + 35 sm = 435 sm", "Əvvəl metri santimetrə çevir: 4 · 100 = 400. Sonra qalan santimetrləri əlavə et."),
    card("Kiçikdən böyüyə", "76 mm = 7 sm 6 mm\n3 250 m = 3 km 250 m", "76 mm-də 7 dənə 10 mm var, 6 mm qalır. 3 250 m-də 3 dənə 1 000 m var, 250 m qalır."),
  ],
  "riy-3-perimetr": [
    card("Hansını soruşurlar?", "hasar → perimetr, sm\nxalça → sahə, sm²", "Kənar boyunca gediriksə, perimetrdir: tərəfləri topla. İçini örtürüksə, sahədir: uzunluğu eninə vur. Ölçü vahidləri də fərqlidir."),
    card("Gizli tərəf", "perimetr 20 sm, uzunluq 6 sm\n20 : 2 = 10\n10 − 6 = 4 sm", "Perimetrin yarısı bir uzunluq və bir endir. Ondan uzunluğu çıxsaq, en qalır. Yoxla: 6 + 4 + 6 + 4 = 20."),
  ],
  "riy-3-kutle": [
    card("Sıfırı unutma", "3 kq 40 q = 3 040 q", "3 kq 3 000 qramdır. Üstünə 40 əlavə edirik: 3 040. 340 yazmaq səhv olardı!"),
    card("Birlikdə toplayaq", "1 kq 700 q + 600 q", "700 + 600 = 1 300 q, bu da 1 kq 300 q deməkdir. Cəmi 2 kq 300 q. Qramlar 1 000-ə çatanda yeni kiloqram yaranır."),
  ],
  "riy-3-tutum": [
    card("Sıfırı unutma", "3 l 50 ml = 3 050 ml", "3 l 3 000 ml-dir. 50 ml əlavə edirik: 3 050 ml."),
    card("Nə qədər qaldı?", "1 l − 350 ml\n1 000 − 350 = 650 ml", "Litrdən millilitr çıxmaq üçün əvvəl litri millilitrə çevir. Vahidlər eyni olanda hesablamaq asandır."),
  ],
  "riy-3-saat": [
    card("Dəqiqə çatmasa", "8:45 → 9:00 → 10:00 → 10:20", "Hissə-hissə say: 9:00-a qədər 15 dəqiqə, 10:00-a qədər 1 saat, sonra 20 dəqiqə. Cəmi 1 saat 35 dəqiqə keçib."),
    card("Günortadan sonra", "{saat_4_40}\n16:40", "Günortadan sonra əqrəbli saat 4:40 göstərirsə, rəqəmsal saat 16:40 yazır: 4 + 12 = 16. Səhər isə hər ikisi 4:40 göstərir."),
  ],
  "riy-3-diaqram": [
    card("Birlikdə oxuyaq", "{xetti_10_30_20_40}", "Ən böyük say C.a. günündədir: 40. Ən kiçik say B.e. günündədir: 10. Ç.a. günü Ç. günündən 30 − 20 = 10 çoxdur."),
  ],
  // ---------- Azərbaycan dili ----------
  "az-3-samit": [
    card("Birlikdə yoxlayaq", "corab → corabı\narmud → armudu", "\"Corap\", \"armut\" eşidirik. Sonuna sait artıranda b və d aydın eşidilir. Deməli, corab və armud yazırıq."),
  ],
  "az-3-terkib": [
    card("Birlikdə ayıraq", "kitablar → kitab + lar\nçiçəkçi → çiçək + çi", "Əvvəl ən kiçik mənalı hissəni tap. Bu, kökdür. Ondan sonra gələn hər şey şəkilçidir."),
    card("Tələyə düşmə!", "🐟 balıq · 🍯 bal", "Balıq sözünün içində \"bal\" eşidilir, amma balığın bala heç bir dəxli yoxdur. Kökün mənası sözün mənası ilə bağlı olmalıdır."),
  ],
  "az-3-sade": [
    card("Məna dəyişdi?", "duz → duzlu: yeni söz\nduz → duzlar: eyni söz", "Duzlu artıq duz deyil, dad bildirir: yeni söz yarandı, düzəltmədir. Duzlar isə yenə duzdur, yeni söz yaranmadı."),
    card("Söz düzəldən şəkilçilər", "arı → arıçı\ndad → dadlı\ndost → dostluq\nev → evsiz", "-çı⁴, -lı⁴, -lıq⁴, -sız⁴ yeni söz yaradır. Bu şəkilçiləri tanısan, düzəltmə sözü tez taparsan."),
  ],
  "az-3-sekilci": [
    card("Birlikdə yazaq", "göl: göllər, göldə\nbulud: buludlar, buludlu", "Göl sözündə sait ö incədir: -lər, -də. Bulud sözündə son sait u qalındır: -lar. Dörd cür yazılan şəkilçi isə u ilə yazılır: -lu."),
    card("Yalnız son sait", "telefon → telefonlar", "Sözdə bir neçə sait ola bilər: e, e, o. Biz ancaq sonuncuya baxırıq. O qalındır, ona görə -lar yazırıq."),
  ],
  "az-3-xususi": [
    card("Cümlədə axtaraq", "Toplan Kür çayına baxdı. 🐕", "Toplan itin adıdır, Kür çayın adıdır: xüsusi isimlərdir. \"Çay\" isə bütün çaylara aiddir, ona görə kiçik hərflə yazılıb."),
  ],
  "az-3-birlesme": [
    card("Cümlədən seçək", "Balaca pişik isti süd içdi. 🐱", "Hansı pişik? Balaca pişik. Necə süd? İsti süd. Bir-birini izah edən belə sözlər söz birləşməsi yaradır."),
    card("Birlikdə düzəldək", "məktəb + həyət\nməktəbin həyəti", "İki sözü yan-yana qoymaq azdır. Birinciyə -in, ikinciyə -i artırdıq və onlar bağlandı."),
  ],
  "az-3-orta": [
    card("Hecalara böl", "sək-kiz · toq-qa\ntap-pıl-tı", "Qoşa samitli sözü hecalara ayır. Eyni hərfin biri bir hecada, o biri növbəti hecada qalır. Beləcə heç birini unutmazsan."),
    card("Birlikdə düzəldək", "səkgiz ❌ səkkiz ✅\nisdi ❌ isti ✅\nhəfdə ❌ həftə ✅", "Eşitdiyimizi yox, qayda ilə yazırıq. Səhv yazılan hərfi tap və düzgün sözü ucadan oxu."),
  ],
  "az-3-novler": [
    card("Üç cür deyək", "Sən kitab oxuyursan.\nSən kitab oxuyursan?\nKitab oxu.", "Birinci cümlə məlumat verir, ikinci soruşur, üçüncü buyurur. Sözlər oxşardır, məqsəd başqadır."),
    card("Sualı tanıdan sözlər", "kim · nə · hara · niyə · nə vaxt\nGəldinmi?", "Sual cümləsində çox vaxt sual sözü və ya -mı⁴ şəkilçisi olur. Bəzən isə sualı yalnız səs tonu bildirir."),
  ],
  "az-3-sifet": [
    card("Birlikdə tapaq", "Balaca pişik yumşaq xalçada yatdı.", "Necə pişik? Balaca. Necə xalça? Yumşaq. Sifəti tapmaq üçün əvvəl ismi tap, sonra ona \"necə?\" sualını ver."),
  ],
  "az-3-murekkeb": [
    card("Düzəltmə, yoxsa mürəkkəb?", "dəmir + çi · dəmir + yol", "\"-çi\" tək işlənmir, o, şəkilçidir: dəmirçi düzəltmə sözdür. \"Yol\" isə ayrıca sözdür: dəmiryol mürəkkəb sözdür."),
  ],
  "az-3-defis": [
    card("Birlikdə yoxlayaq", "ata-ana · böyük-kiçik\ngünəbaxan 🌻", "Ata və ana yaxın mənalıdır, böyük və kiçik əks mənalıdır: defis qoyuruq. Günəbaxan isə bir bitkinin adıdır: bitişik yazırıq."),
  ],
  "az-3-tekrar": [
    card("Müqayisə edək", "addım-addım\naddım + ba + addım = addımbaaddım", "Birincidə söz sadəcə təkrar olunub: defis. İkincidə ortaya \"ba\" girib: bitişik yazılır."),
  ],
  "az-3-sonk": [
    card("Birlikdə yazaq", "ürək + im → ürəyim\nürək + lər → ürəklər\nürək + də → ürəkdə", "Şəkilçinin ilk hərfinə bax. Saitdirsə, k hərfi y olur. Samitdirsə, k qalır."),
    card("Geriyə qayıdaq", "çörəyi → çörək\nbiləyim → bilək", "Sözün sonunda k, yoxsa y yazıldığını bilmirsən? Şəkilçini at: çörək, bilək. Tək qalanda k yazırıq."),
  ],
  "az-3-sonq": [
    card("Birlikdə yazaq", "qonaq + ı → qonağı\nqonaq + lar → qonaqlar\nqonaq + dan → qonaqdan", "Şəkilçinin ilk hərfinə bax. Saitdirsə, q hərfi ğ olur. Samitdirsə, q qalır."),
    card("Geriyə qayıdaq", "yarpağı → yarpaq\nayağım → ayaq", "Şəkilçini atanda ğ yenidən q olur. Sözün sonunda \"yarpax\" və ya \"yarpağ\" yazmırıq."),
  ],
  "az-3-say": [
    card("Birlikdə seçək", "Üçüncü sinifdə iyirmi şagird var.", "Neçənci sinif? Üçüncü: sıra sayıdır. Neçə şagird? İyirmi: miqdar sayıdır."),
    card("Sıra sayı düzəldək", "beş → beşinci\nüç → üçüncü\naltı → altıncı\niki → ikinci", "Şəkilçi son saitə uyğunlaşır. Say saitlə bitirsə, şəkilçi qısalır: altı + ncı."),
  ],
  "az-3-yazilis": [
    card("Roma rəqəmini oxuyaq", "XIV = 10 + 4 = 14\nXIX = 10 + 9 = 19", "Əvvəl X-i ayır: 10. Sonra qalanı oxu: IV 4-dür, IX 9-dur. İkisini topla."),
    card("Özümüz yazaq", "17 = 10 + 5 + 1 + 1\nX + V + I + I = XVII", "Ədədi 10, 5 və 1-lərə ayır. Böyükdən kiçiyə düz və hərfləri yan-yana yaz."),
  ],
  "az-3-komekci": [
    card("Cümlədə axtaraq", "Kaş qar yağsın, amma külək əsməsin!", "Qar – nə? Külək – nə? Onlar suala cavab verir. \"Kaş\" və \"amma\" sözlərinə isə sual tapmaq olmur: köməkçi sözlərdir."),
  ],
  "az-3-mcumle": [
    card("Fikirləri sayaq", "Zəng çalındı, uşaqlar həyətə çıxdı.", "Nə oldu? Zəng çalındı. Daha nə oldu? Uşaqlar həyətə çıxdı. İki fikir var: mürəkkəb cümlədir."),
    card("Vergül aldada bilər", "Bağda alma, armud, nar bitir.", "Burada iki vergül var, amma fikir birdir: bağda meyvələr bitir. Vergülləri yox, fikirləri say!"),
  ],
  "az-3-vergul": [
    card("Birlikdə qoyaq", "Hava soyuqdur, amma günəş çıxıb.\nHava soyuqdur və külək əsir.", "Birinci cümlədə \"amma\" var, ondan əvvəl vergül qoyuruq. İkincidə \"və\" var, vergül lazım deyil."),
  ],
  "az-3-bnov": [
    card("Hansını seçək?", "Çətir götürdüm, çünki yağış yağır.\nYağış yağır, amma çətirim yoxdur.", "Birincidə səbəb deyirik: çünki. İkincidə gözlənilməz iş olur: amma. Yerlərini dəyişsən, cümlə qəribə səslənər."),
  ],
  "az-3-bevez": [
    card("Birlikdə yoxlayaq", "qələm və dəftər →\nqələm ilə dəftər ✅", "Burada \"və\" iki sözü bağlayır, əvəz etmək olar. \"Külək əsdi və yağış yağdı\" cümləsində isə iki fikir bağlanıb, əvəz etmək olmaz."),
  ],
  "az-3-evezlik": [
    card("Birlikdə əvəz edək", "Aysel → o\nAysel və mən → biz\nAysel və sən → siz", "Özün də varsansa, biz deyirik. Danışdığın adam varsa, siz deyirik. Heç biri yoxdursa, o və ya onlar deyirik."),
  ],
  "az-3-feil": [
    card("İnkar düzəldək", "qaç → qaçma\nqaçdı → qaçmadı\nqaçır → qaçmır", "Hissəcik kökdən dərhal sonra gəlir. Bircə balaca hissəcik bütün mənanı əksinə çevirir!"),
    card("Feil, yoxsa isim?", "yazır ✏️ · yazı 📄", "Yazır – nə edir? Hərəkətdir, feildir. Yazı – nə? Addır, isimdir. Sözlər oxşardır, sualları fərqlidir."),
  ],
  "az-3-mecaz": [
    card("Cütləri müqayisə edək", "acı bibər 🌶️ · acı söz\niti bıçaq · iti ağıl", "Bibəri dadıb acı olduğunu bilirik: həqiqi məna. Sözü isə dadmaq olmur, o, ürəyi incidir: məcazi məna."),
  ],
  "az-3-sexs": [
    card("Bir feil, altı forma", "mən oxuyuram\nsən oxuyursan\no oxuyur\nbiz oxuyuruq\nsiz oxuyursunuz\nonlar oxuyurlar", "Sətir-sətir ucadan oxu. Kök eyni qalır, yalnız sonluq dəyişir."),
    card("Gizli əvəzliyi tap", "Sabah gələcəyik. → biz\nNə edirsən? → sən", "Əvəzlik yazılmayıb, amma feilin sonu onu göstərir: -ik biz, -sən isə sən deməkdir."),
  ],
  "az-3-zaman": [
    card("Bir feil, üç zaman", "oxudu · oxuyur · oxuyacaq", "Oxudu: artıq bitib. Oxuyur: indi oxuyur. Oxuyacaq: hələ başlamayıb. Feilin məsdər forması: Oxumaq (nə etmək?)"),
    card("Birlikdə tapaq", "Uşaqlar qar adamı düzəltdi. ⛄", "Feili tap: düzəltdi. Sual ver: nə etdi? Hərəkət baş verib, deməli keçmiş zamandır."),
  ],
  "az-3-sexszaman": [
    card("Birlikdə quraq", "gəl + di + k = gəldik\ngəl + ir + ik = gəlirik", "Kök həmişə birincidir. Sonra zaman gəlir: -di keçmiş, -ir indiki. Axırda şəxs gəlir: biz."),
    card("Feili sökək", "gül + dü + n = güldün", "Gül kökdür. -dü keçmiş zamanı bildirir. -n sən deməkdir. Deməli: sən, keçmiş zaman."),
  ],
  "az-3-samit2": [
    card("Birlikdə düzəldək", "pələnk ❌ pələng ✅\nçörəy ❌ çörək ✅\nqızdar ❌ qızlar ✅", "Pələngi deyəndə g aydın eşidilir. Çörək tək qalanda k ilə yazılır. Cəm şəkilçisi həmişə l ilə başlayır."),
  ],
  "az-3-terkib2": [
    card("Addım-addım sökək", "balıqçılıq → balıqçı → balıq", "Əvvəl -lıq, sonra -çı şəkilçisini atırıq. \"Balıq\" sözünü daha bölmək olmur: kökə çatdıq!"),
    card("Bir kök, üç növ", "gül · gülçü · qızılgül 🌹", "Gül sadə sözdür. Gülçü = gül + çü: düzəltmədir. Qızılgül = qızıl + gül: iki söz birləşib, mürəkkəbdir."),
  ],
  "az-3-esas": [
    card("Sualla tanı", "kim? nə? → isim\nnecə? → sifət\nneçə? → say\nnə edir? → feil", "Sözün adını unutsan, ona sual ver. Hansı suala cavab verirsə, o nitq hissəsidir."),
    card("Birlikdə ayıraq", "Mən üç qırmızı alma yığdım, amma yemədim.", "Mən – əvəzlik, üç – say, qırmızı – sifət, alma – isim, yığdım və yemədim – feil, amma – köməkçi söz."),
  ],
  "az-3-cumle2": [
    card("Birləşmədən cümləyə", "hündür ağac 🌳 → Ağac hündürdür.", "\"Hündür ağac\" deyəndə davamını gözləyirik. \"Ağac hündürdür\" deyəndə isə fikir bitir. Bu, cümlədir."),
  ],
  "az-3-janr": [
    card("Birlikdə tanıyaq", "danışan tülkü → təmsil\ngülməli sonluq → lətifə\nmöcüzə → əfsanə", "Əsəri oxuyanda ipucu axtar. İgidin döyüşlərindən uzun-uzadı danışılırsa, bu, qəhrəmanlıq dastanıdır."),
  ],
};
