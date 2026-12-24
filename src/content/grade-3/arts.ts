import type { Subject } from "../../types/content.ts";

/** Topics follow the grade 3 school books; the texts are our own */
export const musiqi: Subject = {
  id: "musiqi", name: "Musiqi", about: "Mahnı, ritm və musiqi alətləri",
  topics: [
    { title: "Bayram musiqisi", lessons: [
      { id: "mus-3-himn", title: "Musiqi Günü", about: "Üzeyir Hacıbəyli və himnimiz", cards: [
        { title: "Dahi bəstəkar", text: "Musiqi yazan insana bəstəkar deyilir. Üzeyir Hacıbəyli Azərbaycanın dahi bəstəkarıdır. Onun ən məşhur operası \"Koroğlu\"dur.", visual: "🎼" },
        { title: "18 sentyabr", text: "Üzeyir Hacıbəyli 18 sentyabrda anadan olub. Ona görə hər il həmin gün Milli Musiqi Günü kimi qeyd edilir.", visual: "18 sentyabr" },
        { title: "Dövlət himni", text: "Himnimizin musiqisini Üzeyir Hacıbəyli, sözlərini Əhməd Cavad yazıb. Himn səslənəndə ayağa qalxır və hörmətlə dinləyirik.", visual: "🎶" },
      ] },
    ] },
    { title: "Mahnıların ritmik müşayiəti", lessons: [
      { id: "mus-3-ritm", title: "Ritm", about: "Musiqinin ürək döyüntüsü", cards: [
        { title: "Ritm nədir?", text: "Uzun və qısa səslər növbələşəndə ritm yaranır. Əl çalaraq, addımlayaraq və ya nağara vuraraq ritmi göstərə bilərik.", visual: "👏 👏 · 👏 👏" },
        { title: "Marş", text: "Marş yürüş üçün yazılan musiqidir. Onun ritmi aydındır, ona görə hamı bir yerdə addımlaya bilir.", visual: "bir, iki, bir, iki" },
        { title: "Temp və dinamika", text: "Temp musiqinin sürətidir: tez və ya asta. Dinamika isə səsin gücüdür. Güclü səsə forte, zəif səsə piano deyilir.", visual: "f = güclü · p = zəif" },
      ] },
    ] },
  ],
};

export const incesenet: Subject = {
  id: "incesenet", name: "Təsviri incəsənət", about: "Rənglər, naxışlar və rəsm",
  topics: [
    { title: "Sənətkarın emalatxanasında", lessons: [
      { id: "inc-3-janr", title: "Rəssam nə çəkir?", about: "Portret, mənzərə, natürmort", cards: [
        { title: "Üç janr", text: "Portretdə insan, mənzərədə təbiət, natürmortda isə əşyalar, meyvələr və güllər çəkilir.", visual: "👧 · 🏞️ · 🍎" },
        { title: "Rəngkarlıq və qrafika", text: "Boyalarla çəkilən əsər rəngkarlıqdır. Karandaş, kömür və ya qələmlə, xətlərlə çəkilən əsər qrafikadır.", visual: "🖌️ · ✏️" },
        { title: "Yaxın və uzaq", text: "Yaxındakı əşya böyük və aydın görünür. Uzaqdakı isə kiçik və solğun görünür. Rəsm çəkəndə bunu yadda saxla!", visual: "🌳 🌳 🌲" },
        { title: "Kompozisiya", text: "Rəsmin hissələrini vərəqdə düzgün yerləşdirmək kompozisiyadır. Rəsm nə çox böyük, nə çox kiçik olmalı, nə də kənara sürüşməlidir.", visual: "🖼️" },
      ] },
    ] },
  ],
};

export const texnologiya: Subject = {
  id: "texnologiya", name: "Texnologiya", about: "Alətlər, əl işləri və maşınlar",
  topics: [
    { title: "Plastilindən yapma işləri", lessons: [
      { id: "tex-3-elisi", title: "Əllərim nə bacarır?", about: "Plastilin, aplikasiya, mozaika", cards: [
        { title: "Yapma və aplikasiya", text: "Plastilindən həcmli fiqurlar yapırıq. Kağız və ya parça hissələrini kəsib fona yapışdıranda isə aplikasiya alınır.", visual: "🐙 · ✂️ + 📄" },
        { title: "Mozaika", text: "Çoxlu kiçik hissəni yan-yana düzüb bir şəkil yaratmaq mozaikadır. Rəngli kağız, plastilin və ya muncuqdan mozaika düzəltmək olar.", visual: "🟦🟥🟩" },
        { title: "Kağızqatlama", text: "Kağızı qatlayaraq fiqur düzəltməyə origami də deyilir. Bu iş üçün səbir və dəqiqlik lazımdır.", visual: "📄 → 🐦" },
        { title: "Tikiş", text: "İynə və sapla tikirik. Kənar tikişi parçanın qırağını möhkəm saxlayır ki, sökülməsin.", visual: "🧵 ✂️" },
      ] },
    ] },
  ],
};
