import type { Subject } from "../../types/content.ts";

export const riyaziyyat: Subject = {
  id: "riyaziyyat", name: "Riyaziyyat", about: "Vurma, bölmə və fiqurlar",
  topics: [
    { title: "Vurma və bölmə", lessons: [
      { id: "riy-3-cedvel", title: "Vurma cədvəli", about: "6, 7, 8 və 9-un sirləri", cards: [
        { title: "Vurma nədir?", text: "Vurma eyni ədədi təkrar-təkrar toplamaqdır. 3 qutunun hər birində 6 karandaş varsa, cəmi 18 karandaş var.", visual: "6 + 6 + 6 = 3 × 6 = 18" },
        { title: "9-un fəndi", text: "9-a vurmaq üçün ədədi 10-a vur, sonra həmin ədədi bir dəfə çıx. 10 × 7 = 70, 70 − 7 = 63.", visual: "9 × 7 = 70 − 7 = 63" },
        { title: "Böl və topla", text: "8 × 7 çətindirsə, onu hissələrə ayır: 8 × 5 = 40 və 8 × 2 = 16. İndi onları topla.", visual: "40 + 16 = 56" },
      ] },
      { id: "riy-3-bolme", title: "Bölmə", about: "Ədalətlə paylaşırıq", cards: [
        { title: "Bərabər paylaşmaq", text: "12 konfeti 3 dosta bərabər bölsək, hər birinə 4 konfet düşər.", visual: "🍬🍬🍬🍬 | 🍬🍬🍬🍬 | 🍬🍬🍬🍬" },
        { title: "Vurma kömək edir", text: "Bölmə vurmanın tərsidir. 42 : 6 tapmaq üçün soruş: 6-nı neçəyə vursam, 42 olar? 7-yə!", visual: "6 × 7 = 42, 42 : 6 = 7" },
        { title: "Qalıq", text: "Bəzən hər şey bərabər bölünmür. 13 konfeti 4 uşağa paylasaq, hər birinə 3 konfet düşər və 1 konfet qalar.", visual: "13 : 4 = 3 (qalıq 1)" },
      ] },
    ] },
    { title: "Həndəsə", lessons: [
      { id: "riy-3-perimetr", title: "Perimetr", about: "Fiqurların ətrafını ölçürük", cards: [
        { title: "Perimetr nədir?", text: "Fiqurun bütün tərəflərinin uzunluqları cəmi perimetrdir. Bağın ətrafına çəkilən hasarın uzunluğu kimi!", visual: "🏡" },
        { title: "Kvadrat", text: "Kvadratın 4 bərabər tərəfi var. Bir tərəfi 4-ə vururuq. Tərəfi 5 sm olan kvadratın perimetri 20 sm-dir.", visual: "P = 4 × 5 = 20 sm" },
        { title: "Düzbucaqlı", text: "Düzbucaqlının uzunluğu ilə enini topla, sonra 2-yə vur. Tərəfləri 6 sm və 3 sm-dirsə, perimetri 18 sm-dir.", visual: "P = 2 × (6 + 3) = 18 sm" },
      ] },
    ] },
  ],
};

export const informatika: Subject = {
  id: "informatika", name: "İnformatika", about: "Kompüter, alqoritm və internet",
  topics: [
    { title: "Kompüter", lessons: [
      { id: "inf-3-hisseler", title: "Kompüterin hissələri", about: "Hansı hissə nə iş görür?", cards: [
        { title: "Məlumatı daxil edirik", text: "Klaviatura ilə yazırıq, siçan ilə seçirik, mikrofonla səs yazırıq. Bunlar daxiletmə qurğularıdır.", visual: "⌨️ 🖱️ 🎤" },
        { title: "Nəticəni görürük", text: "Ekran şəkli göstərir, dinamik səsi çıxarır, printer kağıza çap edir. Bunlar xaricetmə qurğularıdır.", visual: "🖥️ 🔊 🖨️" },
        { title: "Kompüterin \"beyni\"", text: "Prosessor bütün əmrləri yerinə yetirir. Yaddaş isə şəkilləri, mətnləri və oyunları saxlayır.", visual: "prosessor + yaddaş" },
      ] },
    ] },
    { title: "Alqoritm", lessons: [
      { id: "inf-3-alqoritm", title: "Alqoritm", about: "Addım-addım düşünürük", cards: [
        { title: "Alqoritm nədir?", text: "Bir işi görmək üçün düzgün sıra ilə yazılmış addımlara alqoritm deyilir. Yemək resepti də alqoritmdir!", visual: "1 → 2 → 3" },
        { title: "Sıra vacibdir", text: "Diş fırçalamaq: fırçanı islat, məcun qoy, dişlərini fırçala, ağzını yaxala. Addımların yeri dəyişsə, iş alınmaz.", visual: "🪥 → 🦷 → 💧" },
        { title: "Təkrar", text: "Eyni addımı bir neçə dəfə etmək lazımdırsa, \"4 dəfə təkrar et\" deyirik. Kvadrat çəkmək üçün: irəli get, sağa dön və bunu 4 dəfə təkrar et.", visual: "4 × (irəli, sağa dön)" },
      ] },
    ] },
    { title: "Əlavə dərslər", lessons: [
      { id: "inf-3-tehlukesiz", title: "İnternetdə təhlükəsizlik", about: "Ağıllı istifadəçinin qaydaları", cards: [
        { title: "Şəxsi məlumatı qoru", text: "Ünvanını, telefon nömrəni, məktəbinin adını və parolunu internetdə heç kimə yazma.", visual: "🔒" },
        { title: "Tanımadığın adamlar", text: "Tanımadığın adam sənə yazsa, cavab vermə və dərhal valideyninə göstər. Bu, sənin günahın deyil.", visual: "✋" },
        { title: "Hər şey doğru deyil", text: "İnternetdə yazılan hər şey həqiqət olmur. Şübhələnəndə müəllimindən və ya valideynindən soruş.", visual: "🤔" },
      ] },
    ] },
  ],
};

export const mentiq: Subject = {
  id: "mentiq", name: "Məntiq", about: "Tapmacalar və ağıllı düşüncə",
  topics: [
    { title: "Düşünürük və tapırıq", lessons: [
      { id: "men-3-qanun", title: "Qanunauyğunluq", about: "Növbəti nə gələcək?", cards: [
        { title: "Təkrarlanan sıra", text: "Sıraya diqqətlə bax və təkrarlanan hissəni tap. Burada ulduz və ay növbə ilə gəlir, deməli növbəti ulduzdur.", visual: "⭐ 🌙 ⭐ 🌙 ❓" },
        { title: "Ədədlər sırası", text: "Qonşu ədədlərin fərqinə bax. 3, 6, 9, 12 sırasında hər ədəd 3 artır, növbəti 15-dir.", visual: "3, 6, 9, 12, ❓" },
        { title: "Dəyişən addım", text: "Bəzən addımın özü də böyüyür. 1, 2, 4, 7 sırasında əvvəlcə 1, sonra 2, sonra 3 əlavə olunur. Növbəti addım 4-dür: 7 + 4 = 11.", visual: "1, 2, 4, 7, ❓" },
      ] },
      { id: "men-3-artiq", title: "Artıq olanı tap", about: "Oxşar və fərqli cəhətlər", cards: [
        { title: "Ortaq cəhəti axtar", text: "Əvvəlcə soruş: bunları nə birləşdirir? Alma, armud və banan meyvədir. Kök isə tərəvəzdir, deməli artıqdır.", visual: "🍎 🍐 🍌 🥕" },
        { title: "Birdən çox cavab", text: "Bəzən fərqli cavablar da doğru ola bilər. Əsas odur ki, fikrini izah edə biləsən: \"çünki...\"", visual: "Niyə? Çünki..." },
      ] },
    ] },
    { title: "Mühakimə", lessons: [
      { id: "men-3-dogru", title: "Doğru, yoxsa yalan?", about: "Fikirləri yoxlayırıq", cards: [
        { title: "Doğru və yalan fikir", text: "\"Balıq suda yaşayır\" doğru fikirdir. \"Pişik uçur\" yalan fikirdir. Fikri yoxlamaq üçün sübut axtarırıq.", visual: "✅ ❌" },
        { title: "\"Hamısı\" və \"bəzisi\"", text: "\"Bütün quşlar uçur\" yalandır, çünki pinqvin uça bilmir. Bir nümunə kifayətdir ki, \"hamısı\" sözü yanlış olsun.", visual: "🐧" },
        { title: "Əgər, onda", text: "Əgər yağış yağırsa, onda yer islanır. Amma yer islaqdırsa, bu hələ yağış yağdığını sübut etmir: bəlkə kimsə bağı sulayıb!", visual: "🌧️ → 💦" },
      ] },
    ] },
  ],
};
