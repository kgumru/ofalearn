import type { LessonCard } from "../../types/content.ts";
import { card } from "./make.ts";

/** Extra rule pages for the harder lessons, one rule on a page. They come after the lesson's own cards. Exercises belong in Məşq. */
export const DEEPER: Record<string, LessonCard[]> = {
  // ---------- Riyaziyyat ----------
  "riy-3-cix_yuzluk": [
    card("Kömək nə vaxt lazımdır?", "749 − 382\n4 < 8", "Onluqları müqayisə et. Yuxarıdakı onluq kiçikdirsə, yüzlükdən bir yüzlük ayırırıq. Kiçik deyilsə, ayırmaq lazım deyil."),
  ],
  "riy-3-cix_usul": [
    card("İrəli say", "287 → 290 → 300\n3 + 10 = 13", "Ədədlər yaxındırsa, kiçikdən böyüyə qədər say. 287-dən 290-a 3, 290-dan 300-ə 10 addımdır. Deməli, 300 − 287 = 13."),
  ],
  "riy-3-deyisen": [
    card("İki əməl varsa", "n = 6 olsa,\n3 · n + 4 = 18 + 4 = 22", "Dəyişənin qiymətini yerinə yazandan sonra əməllər ardıcıllığına əməl edirik: əvvəl vurma və bölmə, sonra toplama və çıxma."),
    card("Sözləri ifadəyə çevir", "3 vahid artır → x + 3\n3 vahid azalt → x − 3\n3 dəfə artır → x · 3\n3 dəfə azalt → x : 3", "“Vahid” sözü varsa, toplayır və ya çıxırıq. “Dəfə” sözü varsa, vurur və ya bölürük."),
  ],
  "riy-3-feza": [
    card("Piramidanın üzü, tili, təpəsi", "{pir_dord}", "Dördbucaqlı piramidanın 5 üzü (1 oturacaq və 4 yan üz), 8 tili (4-ü altda, 4-ü yanda) və 5 təpəsi (4-ü altda, 1-i yuxarıda) var."),
    card("Prizmanın üzü, tili, təpəsi", "{pr_uc}", "Üçbucaqlı prizmanın 5 üzü (2 oturacaq və 3 yan üz), 9 tili və 6 təpəsi var. Qırıq xətt arxadakı tili göstərir."),
  ],
  "riy-3-bol2": [
    card("Dörd addım", "böl → vur → çıx → endir\n{bolme_91_7}", "Bölmədə bu dörd addım təkrar olunur. 9 : 7 = 1, 1 · 7 = 7, 9 − 7 = 2, sonra 1-i endiririk: 21. İndi yenidən bölürük: 21 : 7 = 3. Cavab 13."),
  ],
  "riy-3-bol3": [
    card("Qismətdə neçə rəqəm olacaq?", "648 : 2 = 324\n148 : 2 = 74", "Yüzlüklərin sayı böləndən kiçik deyilsə, qismət üçrəqəmli olur. Kiçikdirsə, qismət ikirəqəmli olur: 1 yüzlük 2-yə çatmır."),
  ],
  "riy-3-kesr_muq": [
    card("Yarımla müqayisə", "{zolaq_1_4}\n{zolaq_2_4}\n{zolaq_3_4}", "Surət məxrəcin yarısına bərabərdirsə, kəsr yarımdır: 2/4. Surət yarıdan kiçikdirsə, kəsr yarımdan azdır: 1/4. Böyükdürsə, yarımdan çoxdur: 3/4."),
  ],
  "riy-3-minlik": [
    card("9-dan sonra", "3 999 + 1 = 4 000", "Mərtəbədə 9 vahid varsa, 1 əlavə edəndə 10 olur və növbəti mərtəbədə yeni vahid yaranır. Burada yeni onluq, yeni yüzlük və yeni minlik ardıcıl yaranır."),
  ],
  "riy-3-pul": [
    card("Pulu ədədə vururuq", "1 man 40 qəp · 3 =\n3 man 120 qəp =\n4 man 20 qəp", "Manatları ayrı, qəpikləri ayrı vururuq. 100 və daha çox qəpik alınsa, onun hər 100 qəpiyini 1 manata çeviririk."),
  ],
  "riy-3-gelir": [
    card("Xərci tapırıq", "xərc = gəlir − qazanc\n50 − 18 = 32 man", "Xərci tapmaq üçün gəlirdən qazancı çıxırıq. Gəlir 50 manat, qazanc 18 manatdırsa, xərc 32 manatdır."),
    card("Gəliri tapırıq", "gəlir = xərc + qazanc\n32 + 18 = 50 man", "Gəliri tapmaq üçün xərclə qazancı toplayırıq. Xərc 32 manat, qazanc 18 manatdırsa, gəlir 50 manatdır."),
  ],
  "riy-3-uzunluq": [
    card("Böyükdən kiçiyə", "4 m 35 sm\n400 sm + 35 sm = 435 sm", "Böyük vahidi kiçiyə çevirmək üçün vururuq: 1 m = 100 sm, deməli 4 m = 4 · 100 = 400 sm. Sonra qalan santimetrləri əlavə edirik."),
    card("Kiçikdən böyüyə", "76 mm = 7 sm 6 mm\n3 250 m = 3 km 250 m", "Kiçik vahidi böyüyə çevirmək üçün içində neçə böyük vahid olduğunu tapırıq. 76 mm-də 7 dənə 10 mm var, 6 mm qalır."),
  ],
  "riy-3-perimetr": [
    card("Perimetr, yoxsa sahə?", "hasar → perimetr, sm\nxalça → sahə, sm²", "Kənar boyunca gediriksə, perimetrdir: tərəfləri toplayırıq. İçini örtürüksə, sahədir: uzunluğu eninə vururuq. Ölçü vahidləri də fərqlidir."),
    card("Perimetrdən tərəfi tapırıq", "perimetr 20 sm, uzunluq 6 sm\n20 : 2 = 10\n10 − 6 = 4 sm", "Düzbucaqlının perimetrinin yarısı uzunluqla enin cəmidir. Ona görə perimetri 2-yə bölür, sonra uzunluğu çıxırıq. Qalan eni göstərir."),
  ],
  "riy-3-kutle": [
    card("Üç rəqəm yazırıq", "3 kq 40 q = 3 040 q", "Kiloqramdan sonra qramları üç rəqəmlə yazırıq, çünki 1 kq 1 000 qramdır. Rəqəm çatmırsa, yerinə 0 qoyuruq: 40 q yerinə 040."),
  ],
  "riy-3-tutum": [
    card("Üç rəqəm yazırıq", "3 l 50 ml = 3 050 ml", "Litrdən sonra millilitrləri üç rəqəmlə yazırıq, çünki 1 l 1 000 ml-dir. Rəqəm çatmırsa, yerinə 0 qoyuruq: 50 ml yerinə 050."),
    card("Əvvəl eyni vahid", "1 l − 350 ml =\n1 000 ml − 350 ml = 650 ml", "Toplamaq və ya çıxmaq üçün vahidlər eyni olmalıdır. Ona görə əvvəlcə litri millilitrə çeviririk."),
  ],
  "riy-3-saat": [
    card("Dəqiqə çatmasa", "8:45 → 9:00 → 10:00 → 10:20", "Son dəqiqə birincidən kiçikdirsə, hissə-hissə sayırıq: 9:00-a qədər 15 dəqiqə, 10:00-a qədər 1 saat, sonra 20 dəqiqə. Cəmi 1 saat 35 dəqiqə."),
    card("Günortadan sonra", "{saat_4_40}\n16:40", "Günortadan sonra rəqəmsal saatı tapmaq üçün əqrəbli saatın göstərdiyi saata 12 əlavə edirik: 4 + 12 = 16. Səhər isə hər ikisi 4:40 göstərir."),
  ],
  // ---------- Azərbaycan dili ----------
  "az-3-terkib": [
    card("Kökün mənası", "bal 🍯 → ballı ✅\nbal 🍯 → balıq 🐟 ❌", "Kökün mənası sözün mənası ilə bağlı olmalıdır. Ballı sözünün kökü baldır. Balıq sözündə isə “bal” kök deyil, çünki balığın bala dəxli yoxdur."),
  ],
  "az-3-sade": [
    card("Söz düzəldən şəkilçilər", "arı → arıçı\ndad → dadlı\ndost → dostluq\nev → evsiz", "-çı⁴, -lı⁴, -lıq⁴, -sız⁴ şəkilçiləri yeni söz yaradır. Bu şəkilçilərlə düzələn söz düzəltmə sözdür."),
  ],
  "az-3-sekilci": [
    card("Yalnız son sait", "telefon → telefonlar", "Sözdə bir neçə sait ola bilər: e, e, o. Şəkilçi yalnız sonuncu saitə uyğunlaşır. O qalındır, ona görə -lar yazırıq."),
  ],
  "az-3-orta": [
    card("Hecalara böl", "sək-kiz · toq-qa\ntap-pıl-tı", "Qoşa samitli sözü hecalara ayıranda eyni hərfin biri bir hecada, o biri növbəti hecada qalır."),
  ],
  "az-3-novler": [
    card("Sualı tanıdan sözlər", "kim · nə · hara · niyə · nə vaxt\nGəldinmi?", "Sual cümləsində çox vaxt sual sözü və ya -mı⁴ şəkilçisi olur. Bəzən isə sualı yalnız səs tonu bildirir."),
  ],
  "az-3-murekkeb": [
    card("Düzəltmə, yoxsa mürəkkəb?", "dəmir + çi · dəmir + yol", "İkinci hissə tək işlənmirsə, o, şəkilçidir: dəmirçi düzəltmə sözdür. İkinci hissə ayrıca sözdürsə, söz mürəkkəbdir: dəmiryol."),
  ],
  "az-3-sonk": [
    card("Necə yoxlayaq?", "çörəyi → çörək\nbiləyim → bilək", "Sözün sonunda k, yoxsa y yazıldığını bilmək üçün şəkilçini at. Söz tək qalanda sonda k yazırıq."),
  ],
  "az-3-sonq": [
    card("Necə yoxlayaq?", "yarpağı → yarpaq\nayağım → ayaq", "Şəkilçini atanda ğ yenidən q olur. Sözün sonunda “yarpax” və ya “yarpağ” yazmırıq."),
  ],
  "az-3-say": [
    card("Sıra sayı necə düzəlir?", "beş → beşinci\nüç → üçüncü\naltı → altıncı\niki → ikinci", "Şəkilçi son saitə uyğunlaşır. Say saitlə bitirsə, şəkilçi qısalır: altı + ncı."),
  ],
  "az-3-evezlik": [
    card("Adları nə ilə əvəz edirik?", "Aysel → o\nAysel və mən → biz\nAysel və sən → siz", "Danışan özü də varsa, biz deyirik. Dinləyən varsa, siz deyirik. Heç biri yoxdursa, o və ya onlar deyirik."),
  ],
  "az-3-feil": [
    card("İnkar necə düzəlir?", "qaçmaq → qaçmamaq\nqaçdı → qaçmadı\nqaçır → qaçmır", "İnkar bildirən hissəcik feilin kökündən dərhal sonra gəlir və mənanı əksinə çevirir."),
    card("Feil, yoxsa isim?", "yazır ✏️ · yazı 📄", "Sözə sual veririk. Yazır – nə edir? Hərəkətdir, feildir. Yazı – nə? Addır, isimdir."),
  ],
  "az-3-zaman": [
    card("Bir feil, üç zaman", "oxudu · oxuyur · oxuyacaq", "Oxudu: artıq bitib. Oxuyur: indi oxuyur. Oxuyacaq: hələ başlamayıb. Feilin məsdər forması: Oxumaq (nə etmək?)"),
  ],
  "az-3-esas": [
    card("Sualla tanı", "kim? nə? → isim\nnecə? → sifət\nneçə? → say\nnə edir? → feil", "Sözə sual veririk. Hansı suala cavab verirsə, o nitq hissəsidir."),
  ],
};
