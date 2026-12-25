import type { Subject } from "../../types/content.ts";

/** All its lessons are in azdili.ts */
export const azdili: Subject = { id: "azdili", name: "Azərbaycan dili", about: "Dil qaydaları və düzgün yazı", topics: [] };

export const ingilis: Subject = {
  id: "ingilis", name: "İngilis dili", about: "Yeni sözlər və şəkillər",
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
  ],
};
