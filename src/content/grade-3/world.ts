import type { Subject } from "../../types/content.ts";

/** People, health, nature and safety. Lesson ids keep their old prefixes (hey, teb) so earlier results still count. */
export const heyat: Subject = {
  id: "heyat", name: "Həyat bilgisi", about: "Cəmiyyət, sağlamlıq, təbiət və təhlükəsizlik",
  topics: [
    { title: "İnsan və sağlamlıq", lessons: [
      { id: "hey-3-beden", title: "Bədən üzvləri", about: "İçimizdəki komanda", cards: [
        { title: "Orqanlar", text: "Ürək qanı bütün bədənə vurur, ağciyərlər nəfəs alır, mədə yeməyi həzm edir, beyin hamısını idarə edir.", visual: "ürək · ağciyər · beyin" },
        { title: "Beş duyğu", text: "Görmə, eşitmə, qoxu, dad və toxunma ilə dünyanı tanıyırıq.", visual: "👁️ 👂 👃 👅 ✋" },
        { title: "Bədənimizi qoruyaq", text: "Yaxşı yat, meyvə-tərəvəz ye, su iç və hər gün hərəkət et. Bədənin sənə təşəkkür edəcək!", visual: "🥕 💧 😴 ⚽" },
      ] },
    ] },
    { title: "Əlavə dərslər", lessons: [
      { id: "hey-3-veten", title: "Vətənim Azərbaycan", about: "Rəmzlər və şəhərlər", cards: [
        { title: "Bayrağımız", text: "Dövlət bayrağımız üçrənglidir: yuxarıdan aşağı mavi, qırmızı, yaşıl. Ortasında aypara və səkkizguşəli ulduz var.", visual: "mavi · qırmızı · yaşıl" },
        { title: "Paytaxt", text: "Azərbaycanın paytaxtı Bakıdır. Bakı Xəzər dənizinin sahilində yerləşir. Qız qalası onun ən məşhur abidələrindəndir.", visual: "🏰" },
      ] },
      { id: "teb-3-bitki", title: "Bitki necə yaşayır?", about: "Kökdən çiçəyə", cards: [
        { title: "Bitkinin hissələri", text: "Kök torpaqdan su alır, gövdə suyu yuxarı aparır, yarpaq qida hazırlayır, çiçəkdən meyvə və toxum yaranır.", visual: "kök → gövdə → yarpaq → çiçək" },
        { title: "Yarpaq mətbəxi", text: "Yarpaq günəş işığı, su və havadakı karbon qazından qida düzəldir. Bu zaman bizə lazım olan oksigen ayrılır.", visual: "☀️ + 💧 → 🍃" },
      ] },
      { id: "teb-3-qida", title: "Qida zənciri", about: "Kim kimi yeyir?", cards: [
        { title: "Zəncir necə qurulur?", text: "Ot günəşin köməyi ilə böyüyür, dovşan otu yeyir, tülkü dovşanı ovlayır. Buna qida zənciri deyilir.", visual: "🌿 → 🐇 → 🦊" },
        { title: "Hər halqa vacibdir", text: "Bir canlı azalsa, digərləri də çətinlik çəkir. Ona görə bütün canlıları qorumalıyıq.", visual: "🔗" },
      ] },
      { id: "teb-3-dovran", title: "Suyun dövranı", about: "Damlanın səyahəti", cards: [
        { title: "Səyahət başlayır", text: "Günəş suyu qızdırır, su buxarlanıb göyə qalxır. Orada soyuyub bulud olur.", visual: "☀️ → 💨 → ☁️" },
        { title: "Evə qayıdış", text: "Buluddakı damlalar ağırlaşıb yağış və ya qar kimi yerə düşür və çaylarla dənizə qayıdır.", visual: "🌧️ → 🏞️ → 🌊" },
      ] },
    ] },
    { title: "Yer və Ay", lessons: [
      { id: "teb-3-gunes", title: "Yer kürəsi və Ay", about: "Kosmosa ilk addım", cards: [
        { title: "Gecə və gündüz", text: "Yer öz oxu ətrafında 24 saata bir dəfə fırlanır. Günəşə baxan tərəfdə gündüz, o biri tərəfdə gecə olur.", visual: "☀️ 🌍 🌙" },
        { title: "Bir il", text: "Yer Günəşin ətrafında təxminən 365 günə dolanır. Yerin oxu əyridir, ona görə fəsillər dəyişir.", visual: "🌍 ↻ ☀️ = 365 gün" },
        { title: "Yerin peyki", text: "Ay Yerin ətrafında fırlanır. Onun öz işığı yoxdur, Günəşin işığını əks etdirir.", visual: "🌙" },
      ] },
    ] },
    { title: "Təhlükəsizlik və qaydalar", lessons: [
      { id: "hey-3-komek", title: "Təcili yardım nömrələri", about: "Kimə zəng edək?", cards: [
        { title: "Üç vacib nömrə", text: "101 yanğınsöndürənlər, 102 polis, 103 təcili tibbi yardımdır. Bu üç nömrəni yadda saxla!", visual: "🚒 101 · 🚓 102 · 🚑 103" },
        { title: "Hansına zəng edim?", text: "Kimsə ağır xəstələnsə və ya yaralansa, 103-ə zəng et. Yanğın olsa, 101-ə, polis lazım olsa, 102-yə. 112 isə Fövqəladə Hallar Nazirliyinin nömrəsidir. Zarafat üçün zəng etmək olmaz!", visual: "🤒 → 103" },
        { title: "Nə deməliyəm?", text: "Sakit ol. Adını, harada olduğunu və nə baş verdiyini de. Operator icazə verməyincə telefonu qapatma.", visual: "Kim? Harada? Nə olub?" },
        { title: "Yanğın olsa", text: "Heç nə götürmə, dərhal çölə çıx və böyükləri çağır. Tüstü varsa, aşağı əyilərək hərəkət et. Liftə minmə.", visual: "🚪 🏃" },
      ] },
    ] },
  ],
};
