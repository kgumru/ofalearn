import type { Subject } from "../../types/content.ts";

export const azdili: Subject = {
  id: "azdili", name: "Azərbaycan dili", about: "İsim, sifət, feil",
  topics: [
    { title: "Nitq hissələri", lessons: [
      { id: "az-3-isim", title: "İsim", about: "Adları tanıyırıq", cards: [
        { title: "İsim nədir?", text: "İnsanın, heyvanın, əşyanın adını bildirən söz isimdir. Kim?, nə?, hara? suallarına cavab verir.", visual: "müəllim · fil · məktəb" },
        { title: "Tək və cəm", text: "-lar, -lər şəkilçisi ismi cəm edir. Son hecada qalın sait varsa -lar, incə sait varsa -lər yazılır.", visual: "quş-lar · gül-lər" },
        { title: "Xüsusi isim", text: "Bir insanın, şəhərin və ya çayın öz adı xüsusi isimdir. Xüsusi isimlər böyük hərflə başlayır.", visual: "Aysel · Bakı · Kür" },
      ] },
      { id: "az-3-sifet", title: "Sifət", about: "Necə? Hansı?", cards: [
        { title: "Sifət nədir?", text: "Sifət əşyanın rəngini, dadını, ölçüsünü, xasiyyətini bildirir. Necə? və hansı? suallarına cavab verir.", visual: "şirin alma 🍎" },
        { title: "Cümləni bəzəyir", text: "\"Ev\" de, sonra \"kiçik, ağ, isti ev\" de. Sifətlər gözümüzün önündə şəkil yaradır.", visual: "🏠" },
      ] },
      { id: "az-3-feil", title: "Feil", about: "Hərəkət bildirən sözlər", cards: [
        { title: "Feil nədir?", text: "Hərəkəti bildirən söz feildir. Nə edir?, nə etdi?, nə edəcək? suallarına cavab verir.", visual: "qaçır · güldü · yazacaq" },
        { title: "Üç zaman", text: "Keçmiş: oxudum. İndiki: oxuyuram. Gələcək: oxuyacağam.", visual: "dünən → indi → sabah" },
      ] },
    ] },
  ],
};

export const ingilis: Subject = {
  id: "ingilis", name: "İngilis dili", about: "İlk cümlələr və yeni sözlər",
  topics: [
    { title: "Unit 4", lessons: [
      { id: "ing-3-tobe", title: "am, is, are", about: "Kiməm? Kimdir?", cards: [
        { title: "Üç dost", text: "I sözü ilə \"am\" işlənir. He, she, it sözləri ilə \"is\" işlənir. You, we, they sözləri ilə \"are\" işlənir.", visual: "I am · she is · we are", say: "I am. She is. We are." },
        { title: "İnkar", text: "İnkar üçün \"not\" əlavə edirik: \"I am not tired.\" Mən yorğun deyiləm.", visual: "I am not tired.", say: "I am not tired." },
      ] },
    ] },
    { title: "Unit 7", lessons: [
      { id: "ing-3-yer", title: "in, on, under", about: "Pişik haradadır?", cards: [
        { title: "Harada?", text: "In: içində. On: üstündə. Under: altında.", visual: "in · on · under", say: "in, on, under" },
        { title: "Nümunə", text: "\"The cat is under the table.\" Pişik stolun altındadır.", visual: "🐱", say: "The cat is under the table." },
      ] },
    ] },
    { title: "Unit 3", lessons: [
      { id: "ing-3-geyim", title: "Bədən və geyim", about: "Head, shoulders, knees and toes", cards: [
        { title: "Bədən üzvləri", text: "Baş: head. Əl: hand. Ayaq: foot. Göz: eye. Burun: nose.", visual: "👁️ 👃 ✋ 🦶", say: "head, hand, foot, eye, nose" },
        { title: "Geyimlər", text: "Papaq: hat. Köynək: shirt. Ayaqqabı: shoes. Gödəkçə: jacket.", visual: "🎩 👕 👟 🧥", say: "hat, shirt, shoes, jacket" },
      ] },
    ] },
  ],
};
