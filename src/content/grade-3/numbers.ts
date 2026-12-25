import type { Subject } from "../../types/content.ts";

/** All its lessons are in riyaziyyat.ts */
export const riyaziyyat: Subject = { id: "riyaziyyat", name: "Riyaziyyat", about: "Ədədlər, əməllər və fiqurlar", topics: [] };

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
        { title: "Sıra vacibdir", text: "Diş fırçalamaq: fırçanı islat, məcun qoy, dişlərini fırçala, ağzını yaxala. Addımların yeri dəyişsə, iş alınmaz.", visual: "💧 → 🦷 → 💦" },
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
