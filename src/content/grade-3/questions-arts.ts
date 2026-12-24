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

  // ---------- Təsviri incəsənət ----------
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

  // ---------- Texnologiya ----------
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
};
