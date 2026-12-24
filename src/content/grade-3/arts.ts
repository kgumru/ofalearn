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
    { title: "Musiqi forması", lessons: [
      { id: "mus-3-forma", title: "Musiqi formaları", about: "Mahnı necə qurulur?", cards: [
        { title: "Hissələr", text: "Musiqi əsəri bir, iki və ya üç hissədən ibarət ola bilər. Hissələri hərflərlə işarə edirik. Eyni hərf eyni musiqi deməkdir.", visual: "A · A-B · A-B-A" },
        { title: "Rondo", text: "Rondo dairəyə bənzəyir: əsas hissə hər dəfə geri qayıdır. Ona refren deyilir. Refrenlərin arasındakı fərqli hissələr isə epizoddur.", visual: "A-B-A-C-A" },
        { title: "Variasiya", text: "Variasiyada eyni melodiya dəfələrlə təkrarlanır, amma hər dəfə bir az dəyişir. Elə bil eyni dost hər gün başqa paltar geyinir!", visual: "A → A₁ → A₂ → A₃" },
      ] },
    ] },
    { title: "Musiqi alətləri", lessons: [
      { id: "mus-3-alet", title: "Musiqi alətləri", about: "Zərb, nəfəs və simli alətlər", cards: [
        { title: "Zərb və nəfəs", text: "Zərb alətlərini vuraraq və ya silkələyərək çalırıq: nağara, dəf, zəng. Nəfəs alətlərini üfürərək çalırıq: tütək, ney, fleyta.", visual: "🥁 · 🎺" },
        { title: "Simli alətlər", text: "Kamança və skripka kamanla, tar və gitara isə mizrabla çalınır. Mizrab simlərə toxunmaq üçün kiçik lövhəcikdir.", visual: "🎻 kaman · 🎸 mizrab" },
        { title: "Çəng və qanun", text: "Çəng və qanun qədim milli alətlərimizdir. Onların simlərinə toxunaraq və ya simləri dartaraq çalırlar. Avropada çəngə bənzəyən alət arfadır.", visual: "çəng ↔ arfa" },
        { title: "Ansambl", text: "Birlikdə çıxış edən musiqiçilər dəstəsinə ansambl deyilir. Ansamblda hamı bir-birini dinləməlidir.", visual: "👩‍🎤 🎻 🥁" },
      ] },
    ] },
  ],
};

export const incesenet: Subject = {
  id: "incesenet", name: "Təsviri incəsənət", about: "Rənglər, naxışlar və rəsm",
  topics: [
    { title: "Təbiətin emalatxanasında", lessons: [
      { id: "inc-3-reng", title: "Rənglərin sirri", about: "Qarışıq, isti və soyuq rənglər", cards: [
        { title: "Əsas və qarışıq rənglər", text: "Sarı, qırmızı və göy əsas rənglərdir. Onları qarışdıranda yeni rənglər yaranır: narıncı, yaşıl, bənövşəyi.", visual: "🟡 + 🔵 = 🟢" },
        { title: "İsti və soyuq rənglər", text: "Qırmızı, narıncı və sarı günəşi, odu xatırladır. Bunlar isti rənglərdir. Göy və bənövşəyi buzu, dənizi xatırladır. Bunlar soyuq rənglərdir.", visual: "☀️ 🟠 · ❄️ 🔵" },
        { title: "Kontrast rənglər", text: "Bir-birindən kəskin fərqlənən rənglərə kontrast rənglər deyilir. Yanaşı duranda ikisi də daha parlaq görünür.", visual: "🔴 🟢 · 🟡 🟣 · 🔵 🟠" },
      ] },
    ] },
    { title: "İnsan təbiətdən öyrənir", lessons: [
      { id: "inc-3-xalca", title: "Xalçalar və naxışlar", about: "İlmə-ilmə gözəllik", cards: [
        { title: "Xalça necə toxunur?", text: "Xalçanı hana adlanan dəzgahda yun iplərdən toxuyurlar. Uzununa çəkilən iplər ərişdir. Ərişə bağlanan kiçik düyünə ilmə deyilir.", visual: "hana · əriş · ilmə" },
        { title: "Naxış və ornament", text: "Naxış ardıcıl təkrarlananda ornament yaranır. Forma və rənglərin növbələşməsi ritmdir. Ritm yalnız musiqidə yox, rəsmdə də var!", visual: "🔷🔶🔷🔶🔷🔶" },
        { title: "Lətif Kərimov", text: "Lətif Kərimov məşhur xalçaçı rəssamımızdır. O, çoxlu xalça naxışı yaradıb. Bakıda Xalça Muzeyi onun təşəbbüsü ilə açılıb.", visual: "🏛️" },
      ] },
    ] },
    { title: "Sənətkarın emalatxanasında", lessons: [
      { id: "inc-3-janr", title: "Rəssam nə çəkir?", about: "Portret, mənzərə, natürmort", cards: [
        { title: "Üç janr", text: "Portretdə insan, mənzərədə təbiət, natürmortda isə əşyalar, meyvələr və güllər çəkilir.", visual: "👧 · 🏞️ · 🍎" },
        { title: "Rəngkarlıq və qrafika", text: "Boyalarla çəkilən əsər rəngkarlıqdır. Karandaş, kömür və ya qələmlə, xətlərlə çəkilən əsər qrafikadır.", visual: "🖌️ · ✏️" },
        { title: "Yaxın və uzaq", text: "Yaxındakı əşya böyük və aydın görünür. Uzaqdakı isə kiçik və solğun görünür. Rəsm çəkəndə bunu yadda saxla!", visual: "🌳 🌳 🌲" },
        { title: "Kompozisiya", text: "Rəsmin hissələrini vərəqdə düzgün yerləşdirmək kompozisiyadır. Rəsm nə çox böyük, nə çox kiçik olmalı, nə də kənara sürüşməlidir.", visual: "🖼️" },
      ] },
    ] },
    { title: "Paytaxtımızın incəsənəti", lessons: [
      { id: "inc-3-seher", title: "Şəhərin inciləri", about: "Memarlıq, heykəl və muzey", cards: [
        { title: "Memarlıq inciləri", text: "Qız qalası və Şirvanşahlar sarayı İçərişəhərdədir. Binaların görünüşünü düşünən sənətkara memar deyilir.", visual: "🏰" },
        { title: "Heykəl və abidə", text: "Heykəl daşdan, metaldan və ya gildən düzəldilən həcmli təsvirdir. Tarixi şəxsə həsr olunan heykəl abidədir. Onun altlığına pyedestal deyilir.", visual: "🗿" },
        { title: "Muzey", text: "Muzeydə qiymətli əsərlər saxlanılır və göstərilir. Orada nümayiş olunan əşyaya eksponat deyilir. Muzeydə sakit danışır, eksponatlara toxunmuruq.", visual: "🏛️ 🤫" },
      ] },
    ] },
  ],
};

export const texnologiya: Subject = {
  id: "texnologiya", name: "Texnologiya", about: "Alətlər, əl işləri və maşınlar",
  topics: [
    { title: "Texnoloji vasitələr", lessons: [
      { id: "tex-3-alet", title: "Alətlər və təhlükəsizlik", about: "Ustanın köməkçiləri", cards: [
        { title: "Hər işin öz aləti", text: "Alət işimizi asanlaşdırır. Xətkeşlə ölçürük, qayçı ilə kəsirik, çəkiclə mismar vururuq, pərgarla dairə çəkirik.", visual: "📏 ✂️ 🔨" },
        { title: "Qayçı ilə iş", text: "Qayçını yoldaşına ağzı bağlı, dəstəyi ona tərəf ver. Qayçı ilə yerimə və onu açıq qoyma.", visual: "✂️ → dəstəyi irəli" },
        { title: "İynə və yapışqan", text: "İynəni yalnız iynə qabında saxla, ağzına alma və paltara sancma. Yapışqanla işləyəndən sonra əllərini yu.", visual: "🧵 · 🧴" },
        { title: "Pərgar və radius", text: "Pərgarla səliqəli dairə çəkirik. Dairənin mərkəzindən kənarına qədər olan məsafəyə radius deyilir.", visual: "R = 3 sm" },
      ] },
    ] },
    { title: "Məişət mədəniyyəti", lessons: [
      { id: "tex-3-meiset", title: "Özümə xidmət edirəm", about: "Təmizlik və süfrə qaydaları", cards: [
        { title: "Təmizlik", text: "Dişlərini səhər və yatmazdan əvvəl fırçala. Yeməkdən əvvəl və gəzintidən qayıdanda əllərini sabunla yu. Mikroblar təmizliyi sevmir!", visual: "🦷 🧼" },
        { title: "Süfrə düzürük", text: "Çəngəl boşqabın soluna, bıçaq və qaşıq sağına qoyulur. Salfeti də unutma.", visual: "🍴 🍽️ 🥄" },
        { title: "Süfrədə davranış", text: "Ağzında yemək olanda danışma, telefonla oynama. Uzaqdakı qabı götürmək üçün dartınma, nəzakətlə xahiş et. Çörəyi israf etmə.", visual: "🍞" },
      ] },
    ] },
    { title: "Plastilindən yapma işləri", lessons: [
      { id: "tex-3-elisi", title: "Əllərim nə bacarır?", about: "Plastilin, aplikasiya, mozaika", cards: [
        { title: "Yapma və aplikasiya", text: "Plastilindən həcmli fiqurlar yapırıq. Kağız və ya parça hissələrini kəsib fona yapışdıranda isə aplikasiya alınır.", visual: "🐙 · ✂️ + 📄" },
        { title: "Mozaika", text: "Çoxlu kiçik hissəni yan-yana düzüb bir şəkil yaratmaq mozaikadır. Rəngli kağız, plastilin və ya muncuqdan mozaika düzəltmək olar.", visual: "🟦🟥🟩" },
        { title: "Kağızqatlama", text: "Kağızı qatlayaraq fiqur düzəltməyə origami də deyilir. Bu iş üçün səbir və dəqiqlik lazımdır.", visual: "📄 → 🐦" },
        { title: "Tikiş", text: "İynə və sapla tikirik. Kənar tikişi parçanın qırağını möhkəm saxlayır ki, sökülməsin.", visual: "🧵 ✂️" },
      ] },
    ] },
    { title: "Texnoloji maşınlar və nəqliyyat vasitələri", lessons: [
      { id: "tex-3-neqliyyat", title: "Nəqliyyat və maşınlar", about: "Yerdə, suda və havada", cards: [
        { title: "Yerüstü və yeraltı", text: "Avtobus, qatar və yük maşını yerin üstü ilə gedir. Metro qatarları isə əsasən yerin altı ilə hərəkət edir.", visual: "🚌 🚆 · 🚇" },
        { title: "Hava və su", text: "Təyyarə, vertolyot və hava şarı havada uçur. Gəmi, qayıq və tanker suda üzür. Tanker neft daşıyan gəmidir.", visual: "✈️ 🚁 · 🚢 ⛵" },
        { title: "Evdəki köməkçilər", text: "Soyuducu yeməyi xarab olmaqdan qoruyur, paltaryuyan paltarları yuyur, tozsoran tozu yığır. Elektriklə işləyən cihazlara yaş əllə toxunma!", visual: "🔌 🚫 💧" },
      ] },
    ] },
  ],
};
