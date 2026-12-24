import type { Lesson, LessonCard } from "../../types/content.ts";
import { card, lessonsOfSubject } from "./make.ts";

/** English word, its picture and its meaning. A picture is an emoji or a drawing in {braces}, see WordArt.tsx. */
export type Word = [en: string, picture: string, az: string];
type WordLesson = { id: string; title: string; about: string; words: Word[]; /** One short sentence with the new words */ sentence: [en: string, az: string]; perCard?: number };

/** New words by unit of the school book. The tasks in questions-ingilis.ts are made from these lists. */
const UNITS: Record<string, WordLesson[]> = {
  "Unit 1": [
    { id: "gunler", title: "Days of the Week", about: "Həftənin yeddi günü", sentence: ["What day is it? It’s Friday.", "Bu gün nə gündür? Cümədir."], words: [
      ["Monday", "{mon}", "bazar ertəsi"], ["Tuesday", "{tue}", "çərşənbə axşamı"], ["Wednesday", "{wed}", "çərşənbə"], ["Thursday", "{thu}", "cümə axşamı"], ["Friday", "{fri}", "cümə"], ["Saturday", "{sat}", "şənbə"], ["Sunday", "{sun}", "bazar"]] },
    { id: "elifba", title: "The Alphabet", about: "Hər hərfə bir söz", perCard: 3, sentence: ["How do you spell “cat”? C-A-T.", "“Cat” sözü necə yazılır? C-A-T."], words: [
      ["apple", "🍎", "alma"], ["ball", "⚽", "top"], ["cat", "🐱", "pişik"], ["dog", "🐶", "it"], ["egg", "🥚", "yumurta"], ["fish", "🐟", "balıq"], ["grapes", "🍇", "üzüm"], ["hat", "🎩", "papaq"], ["ice cream", "🍦", "dondurma"],
      ["juice", "🧃", "şirə"], ["key", "🔑", "açar"], ["lemon", "🍋", "limon"], ["mouse", "🐭", "siçan"], ["nose", "👃", "burun"], ["orange", "🍊", "portağal"], ["pizza", "🍕", "pizza"], ["queen", "👸", "kraliça"], ["rabbit", "🐰", "dovşan"],
      ["star", "⭐", "ulduz"], ["tiger", "🐯", "pələng"], ["umbrella", "☂️", "çətir"], ["violin", "🎻", "skripka"], ["watch", "⌚", "qol saatı"], ["box", "📦", "qutu"], ["yellow", "💛", "sarı"], ["zebra", "🦓", "zebr"]] },
  ],
  "Unit 2": [
    { id: "emr1", title: "Class Instructions 1", about: "Dərsdə eşitdiyimiz sözlər", sentence: ["Read a book, please.", "Zəhmət olmasa, kitab oxu."], words: [
      ["stand up", "🧍", "ayağa qalx"], ["sit down", "🪑", "otur"], ["listen", "👂", "qulaq as"], ["look", "👀", "bax"], ["say", "💬", "de"], ["read", "📖", "oxu"], ["write", "✍️", "yaz"], ["count", "🔢", "say"]] },
    { id: "emr2", title: "Class Instructions 2", about: "Hərəkət sözləri", sentence: ["Don’t shout, please!", "Zəhmət olmasa, qışqırma!"], words: [
      ["touch", "👆", "toxun"], ["open", "{open}", "aç"], ["walk", "🚶", "yeri"], ["close", "{close}", "bağla"], ["shout", "📢", "qışqır"], ["eat", "😋🍴", "ye"]] },
  ],
  "Unit 3": [
    { id: "beden", title: "Parts of the Body", about: "Başdan ayağa", sentence: ["This is my head. These are my arms.", "Bu mənim başımdır. Bunlar mənim qollarımdır."], words: [
      ["head", "{head}", "baş"], ["tummy", "{tummy}", "qarın"], ["arms", "{arms}", "qollar"], ["hands", "{hands}", "əllər"], ["legs", "{legs}", "qıçlar"], ["feet", "{feet}", "ayaqlar"]] },
    { id: "uz", title: "Parts of the Face", about: "Güzgüdəki üz", sentence: ["I have brown hair.", "Mənim qəhvəyi saçım var."], words: [
      ["eyes", "{eyes}", "gözlər"], ["hair", "{hair}", "saç"], ["eyebrows", "{eyebrows}", "qaşlar"], ["ears", "{ears}", "qulaqlar"], ["teeth", "{teeth}", "dişlər"], ["chin", "{chin}", "çənə"]] },
    { id: "geyim", title: "Clothes", about: "Geyimlərin adları", sentence: ["My cap is red.", "Mənim kepkam qırmızıdır."], words: [
      ["shirt", "👕", "köynək"], ["shoes", "👟", "ayaqqabı"], ["jacket", "🧥", "gödəkçə"], ["dress", "👗", "don"], ["socks", "🧦", "corab"], ["gloves", "🧤", "əlcək"], ["scarf", "🧣", "şərf"], ["cap", "🧢", "kepka"]] },
  ],
  "Unit 4": [
    { id: "pese1", title: "Professions 1", about: "İnsanlara kim kömək edir?", sentence: ["He’s a pilot. He isn’t a vet.", "O, pilotdur. O, baytar deyil."], words: [
      ["doctor", "👨‍⚕️", "həkim"], ["nurse", "👩‍⚕️💉", "tibb bacısı"], ["dentist", "👨‍⚕️🦷", "diş həkimi"], ["teacher", "👩‍🏫", "müəllim"], ["firefighter", "👨‍🚒", "yanğınsöndürən"], ["police officer", "👮", "polis"], ["vet", "👩‍⚕️🐶", "baytar"], ["pilot", "👨‍✈️", "pilot"]] },
    { id: "pese2", title: "Professions 2", about: "Böyüyəndə kim olacaqsan?", sentence: ["I want to be a chef.", "Mən aşpaz olmaq istəyirəm."], words: [
      ["chef", "👨‍🍳", "aşpaz"], ["singer", "👩‍🎤", "müğənni"], ["scientist", "👩‍🔬", "alim"], ["artist", "👨‍🎨", "rəssam"], ["dancer", "💃", "rəqqas"], ["actor", "🎭", "aktyor"]] },
  ],
  "Unit 5": [
    { id: "heyvan", title: "Animals", about: "Zooparka gedək", sentence: ["A lion has four legs.", "Şirin dörd ayağı var."], words: [
      ["elephant", "🐘", "fil"], ["lion", "🦁", "şir"], ["hippo", "🦛", "begemot"], ["giraffe", "🦒", "zürafə"], ["crocodile", "🐊", "timsah"], ["bat", "🦇", "yarasa"], ["sloth", "🦥", "tənbəl heyvan"], ["monkey", "🐒", "meymun"]] },
    { id: "sifet", title: "Adjectives", about: "Böyük, kiçik, sürətli", sentence: ["Is it fast? No, it isn’t.", "O, sürətlidir? Xeyr."], words: [
      ["fat", "{fat}", "kök"], ["thin", "{thin}", "arıq"], ["big", "{big}", "böyük"], ["small", "{small}", "kiçik"], ["fast", "🚀", "sürətli"], ["slow", "🐌", "yavaş"]] },
  ],
  "Unit 6": [
    { id: "fenn", title: "School Subjects", about: "Dərslərimizin adları", sentence: ["My favourite class is maths.", "Sevimli dərsim riyaziyyatdır."], words: [
      ["maths", "🧮", "riyaziyyat"], ["English", "🔤", "ingilis dili"], ["science", "🔬", "təbiət elmləri"], ["history", "🏰", "tarix"], ["geography", "🌍", "coğrafiya"], ["music", "🎵", "musiqi"], ["art", "🎨", "təsviri incəsənət"], ["gym", "🤸", "idman"]] },
    { id: "mesgul", title: "School Activities", about: "Nə etməyi sevirsən?", sentence: ["Do you like reading? Yes, I do.", "Oxumağı sevirsən? Bəli."], words: [
      ["writing", "✍️", "yazmaq"], ["singing", "🎤", "mahnı oxumaq"], ["drawing", "🖍️", "şəkil çəkmək"], ["reading", "📖", "oxumaq"], ["playing soccer", "⚽", "futbol oynamaq"], ["doing experiments", "🧪", "təcrübə aparmaq"]] },
  ],
  "Unit 7": [
    { id: "seher", title: "Places in Town", about: "Şəhəri gəzək", sentence: ["The park is behind the school.", "Park məktəbin arxasındadır."], words: [
      ["hospital", "🏥", "xəstəxana"], ["school", "🏫", "məktəb"], ["park", "🌳⛲", "park"], ["supermarket", "🛒", "supermarket"], ["bookstore", "📚💵", "kitab mağazası"], ["library", "📚🤫", "kitabxana"], ["movie theatre", "🎬🍿", "kinoteatr"], ["firehouse", "🚒🏠", "yanğınsöndürmə məntəqəsi"]] },
    { id: "duserge", title: "Places at Camp", about: "Yay düşərgəsində", sentence: ["The pool is next to the lake.", "Hovuz gölün yanındadır."], words: [
      ["cafeteria", "🍽️", "yeməkxana"], ["lake", "🏞️", "göl"], ["health lodge", "⛑️🏠", "tibb evi"], ["pool", "🏊", "hovuz"], ["boathouse", "⛵🏠", "qayıqxana"], ["cabin", "🌲🏠", "taxta evcik"]] },
  ],
  "Unit 8": [
    { id: "hava", title: "Weather Adjectives", about: "Bu gün hava necədir?", sentence: ["What’s the weather like? It’s sunny.", "Hava necədir? Günəşlidir."], words: [
      ["sunny", "☀️", "günəşli"], ["cloudy", "☁️", "buludlu"], ["windy", "🌬️", "küləkli"], ["rainy", "🌧️", "yağışlı"], ["snowy", "❄️", "qarlı"], ["hot", "{hot}", "çox isti"], ["cold", "{cold}", "soyuq"], ["warm", "{warm}", "ilıq"]] },
    { id: "fesil", title: "Seasons and Times of Day", about: "Fəsillər, səhər və axşam", sentence: ["It’s cold in the winter.", "Qışda soyuqdur."], words: [
      ["summer", "🏖️", "yay"], ["spring", "🌷", "yaz"], ["winter", "⛄", "qış"], ["fall", "🍂", "payız"], ["morning", "🌅", "səhər"], ["evening", "🌆", "axşam"]] },
  ],
};

function wordCards({ words, perCard = 1, sentence: [en, az] }: WordLesson): LessonCard[] {
  const cards: LessonCard[] = [];
  for (let i = 0; i < words.length; i += perCard) {
    const w = words.slice(i, i + perCard);
    const names = w.map((x) => x[0]).join(", ");
    cards.push({ ...card(names, w.map((x) => x[1]).join(" "), w.map((x) => (perCard > 1 ? `${x[0]}: ${x[2]}` : x[2])).join(", "), names), big: true });
  }
  return [...cards, card("Bir cümlə", en, az, en.replace(/[“”]/g, ""))];
}

const lesson = lessonsOfSubject("ing");
export const ENGLISH: Record<string, Lesson[]> = Object.fromEntries(
  Object.entries(UNITS).map(([unit, list]) => [unit, list.map((l) => lesson(l.id, l.title, l.about, ...wordCards(l)))]),
);
export const WORD_LISTS: [lessonId: string, words: Word[]][] = Object.values(UNITS).flat().map((l) => [`ing-3-${l.id}`, l.words]);
