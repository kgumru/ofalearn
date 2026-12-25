import type { Builders, Question, Rng } from "../../utils/questions.ts";
import type { Set2 } from "./questions.ts";

type Text = string | string[];
/** Word lists are written as one string, "kitab, qələm"; sentences with commas inside are written as arrays */
const list = (x: Text) => (typeof x === "string" ? x.split(", ") : x);
type Groups = Record<string, Text>;

/** Missing letters: "kita[b|p]" shows kita… and the right letter comes first */
const gaps = ({ c }: Builders, r: Rng, words: string, k: number, hint = ""): Question[] =>
  r.shuffle(list(words)).slice(0, k).map((w) => {
    const [, inside] = /\[(.+)\]/.exec(w)!, [right, ...wrong] = inside.split("|");
    return c(`Hansı hərf düşüb? ${w.replace(/\[.+\]/, "…")}`, right, wrong, `Düzgün yazılış: ${w.replace(/\[.+\]/, right)}. ${hint}`.trim());
  });
/** Pairs "right/wrong" */
const pairs = (r: Rng, words: string) => r.shuffle(list(words).map((w) => w.split("/")));
const good = ({ c }: Builders, r: Rng, words: string) => { const p = pairs(r, words); return c("Hansı söz düzgün yazılıb?", p[0][0], [p[1][1], p[2][1]], `Düzgün: ${p[0][0]}, ${p[1][0]}, ${p[2][0]}.`); };
const bad = ({ c }: Builders, r: Rng, words: string) => { const p = pairs(r, words); return c("Hansı söz səhv yazılıb?", p[0][1], [p[1][0], p[2][0]], `Düzgün yazılış: ${p[0][0]}.`); };
/** To which group does the word belong? The options are the names of the groups. */
const sort = ({ c }: Builders, r: Rng, ask: (w: string) => string, groups: Groups, k: number, why: (w: string, g: string) => string = (w, g) => `${w} – ${g}.`): Question[] => {
  const names = Object.keys(groups), words = names.map((g) => r.shuffle(list(groups[g]))), order = r.shuffle(names.map((_, i) => i));
  return Array.from({ length: k }, (_, i) => { const g = order[i % names.length], w = words[g][Math.floor(i / names.length)]; return c(ask(w), names[g], names.filter((_, j) => j !== g), why(w, names[g])); });
};
/** Which of three belongs to the group? */
const pick = ({ c }: Builders, r: Rng, q: string, groups: Groups, name: string, e?: string) => {
  const right = r.shuffle(list(groups[name]))[0];
  return c(q, right, r.shuffle(Object.keys(groups).filter((g) => g !== name).flatMap((g) => list(groups[g]))).slice(0, 2), e ?? `Doğru cavab: ${right}.`);
};
const match = ({ m }: Builders, r: Rng, q: string, all: string, k: number, e: string) => m(q, r.shuffle(list(all).map((x) => x.split("=") as [string, string])).slice(0, k), e);
const quote = (w: string) => `"${w}"`;

// ---------- Ahəng qanunu ----------
const last = (w: string) => [...w].filter((x) => "aıoueəiöü".includes(x)).at(-1)!;
const back = (w: string) => "aıou".includes(last(w));
const two = (w: string) => (back(w) ? "a" : "ə");
const four = (w: string) => ({ a: "ı", ı: "ı", o: "u", u: "u", e: "i", ə: "i", i: "i", ö: "ü", ü: "ü" })[last(w)]!;
const SUFFIX2 = ["l_r", "d_", "d_n"], SUFFIX4 = ["l_", "s_z"];
/** Adds a suffix that is written in two or four ways */
const add = ({ c }: Builders, r: Rng, words: string, ways: 2 | 4, k: number): Question[] => r.shuffle(list(words)).slice(0, k).map((w) => {
  const s = ways === 2 ? SUFFIX2[r.int(0, 2)] : SUFFIX4[r.int(0, 1)], v = ways === 2 ? two(w) : four(w), all = ways === 2 ? ["a", "ə"] : ["ı", "i", "u", "ü"];
  return c(`${quote(w)} sözünə hansı şəkilçi uyğundur?`, `-${s.replace("_", v)}`, all.filter((x) => x !== v).map((x) => `-${s.replace("_", x)}`), `Son sait ${last(w)}-dır, ona görə: ${w}${s.replace("_", v)}.`.replace(/([eəiöü])-dır/, "$1-dir"));
});

// ---------- Feil ----------
const WHO = ["mən", "sən", "o", "biz", "siz", "onlar"];
type Tense = "keçmiş" | "indiki" | "gələcək";
const TENSES: Tense[] = ["keçmiş", "indiki", "gələcək"];
/** Forms of a verb whose stem ends in a consonant: yaz → yazıram, yazacağıq */
function form(stem: string, tense: Tense, who: number) {
  const h = four(stem), a = two(stem), hard = back(stem), lar = hard ? "lar" : "lər";
  if (tense === "keçmiş") return stem + "d" + h + ["m", "n", "", hard ? "q" : "k", `n${h}z`, lar][who];
  if (tense === "indiki") return stem + h + "r" + [`${a}m`, `s${a}n`, "", `${h}${hard ? "q" : "k"}`, `s${h}n${h}z`, lar][who];
  const i = hard ? "ı" : "i";
  return stem + `${a}c${a}` + [hard ? "ğam" : "yəm", hard ? "qsan" : "ksən", hard ? "q" : "k", hard ? "ğıq" : "yik", `${hard ? "q" : "k"}s${i}n${i}z`, `${hard ? "q" : "k"}${lar}`][who];
}
const STEMS = "yaz, bax, qaç, gəl, gül, ver, sev, üz, tut, sil, kəs, aç, qoş, düş";
const verbs = (r: Rng, k: number) => r.shuffle(list(STEMS)).slice(0, k).map((s) => ({ s, t: TENSES[r.int(0, 2)], p: r.int(0, 5) }));
const others = (r: Rng, p: number) => r.shuffle([0, 1, 2, 3, 4, 5].filter((x) => x !== p)).slice(0, 2);
const whoDoes = ({ c }: Builders, r: Rng, k: number): Question[] => verbs(r, k).map(({ s, t, p }) => c(`Hansı əvəzlik uyğundur? "... ${form(s, t, p)}."`, WHO[p], others(r, p).map((x) => WHO[x]), `${WHO[p]} ${form(s, t, p)}.`));
const endOf = ({ c }: Builders, r: Rng, k: number): Question[] => verbs(r, k).map(({ s, t, p }) => c(`Cümləni tamamla: "${WHO[p][0].toLocaleUpperCase("az")}${WHO[p].slice(1)} ..." (${s}${back(s) ? "maq" : "mək"}, ${t} zaman)`, form(s, t, p), others(r, p).map((x) => form(s, t, x)), `${WHO[p]} ${form(s, t, p)}.`));
const tenseOf = ({ c }: Builders, r: Rng, k: number): Question[] => verbs(r, k).map(({ s, t, p }) => c(`${quote(form(s, t, p))} hansı zamandır?`, t, TENSES.filter((x) => x !== t), { keçmiş: "Nə etdi? Hərəkət artıq baş verib.", indiki: "Nə edir? Hərəkət indi baş verir.", gələcək: "Nə edəcək? Hərəkət sonra baş verəcək." }[t]));

// ---------- Söz bankları ----------
const VOWELS = "ail[ə|a], da[i|yi]rə, m[ü|u]əllim, həy[ə|a]can, n[ü|u]munə, k[o|a]mpüter, k[o|a]nsert, z[ü|u]rafə, m[ü|u]bahisə, avt[o|a]mobil, m[ü|u]dafiə, k[o|a]mpot, ş[ə|a]rait, m[ü|u]barək";
const VOWEL_PAIRS = "kompot/kampot, konsert/kansert, zürafə/zurafə, dairə/dayirə, ailə/ayilə, müəllim/məllim, saat/sahat, nümunə/numunə, avtomobil/avtamobil, kolbasa/kalbasa, stadion/stadyon";
const ENDS = "kita[b|p], bulu[d|t], pələn[g|k], çəki[c|ç], kən[d|t], məktu[b|p], ahən[g|k], rəqi[b|p], sevin[c|ç], söyü[d|t], şagir[d|t], məktə[b|p], zən[g|k], ağa[c|ç], dör[d|t], cora[b|p], pola[d|t], qılın[c|ç]";
const END_PAIRS = "kitab/kitap, bulud/bulut, pələng/pələnk, çəkic/çəkiç, kənd/kənt, məktub/məktup, zəng/zənk, ağac/ağaç, şagird/şagirt, söyüd/söyüt, corab/corap, qılınc/qılınç";
const MIDDLE = "sə[kk|kg]iz, do[qq|qğ]uz, to[qq|kq]a, əlbə[tt|td]ə, bit[k|g]i, is[t|d]i, mə[q|k]səd, şaf[t|d]alı, həf[t|d]ə, rə[q|k]s, dəf[t|d]ər, it[k|g]i, düs[t|d]ur, as[t|d]a, nö[q|k]san";
const MIDDLE_PAIRS = "səkkiz/səkgiz, doqquz/doqğuz, toqqa/tokqa, əlbəttə/əlbətdə, bitki/bitgi, isti/isdi, məqsəd/məksəd, şaftalı/şafdalı, həftə/həfdə, dəftər/dəfdər, itki/itgi, tappıltı/tapbıltı, seçki/seçgi";
const L_PAIRS = "qızlar/qızdar, oğlanlar/oğlannar, narlar/narrar, qazlar/qazdar, duzlu/duzdu, canlı/cannı, ətirli/ətirri, şadlıq/şaddıq, bazarlıq/bazarrıq, yollar/yoldar, günlər/günnər, şəhərlər/şəhərrər, düzlük/düzdük";
const K_PAIRS = "ürək/ürəy, bilik/biliy, çörək/çörəy, çiçək/çiçəy, inək/inəy, kəpənək/kəpənəy, ördək/ördəy, köynək/köynəy";
const Q_PAIRS = "otaq/otağ, qonaq/qonax, ocaq/ocax, uşaq/uşax, yarpaq/yarpağ, bulaq/bulax, torpaq/torpax, papaq/papağ, balıq/balıx";
const K_CHANGE = "ürək, çörək, çiçək, inək, kəpənək, ördək, köynək, leylək, ləçək, ələk";
const Q_CHANGE = "otaq, qonaq, ocaq, uşaq, yarpaq, bulaq, torpaq, papaq, balıq, qulaq, barmaq, qayıq";
/** k → y and q → ğ before a vowel */
const soften = ({ c }: Builders, r: Rng, words: string, k: number): Question[] => r.shuffle(list(words)).slice(0, k).map((w) => {
  const stem = w.slice(0, -1), hard = w.endsWith("q"), v = four(w), right = stem + (hard ? "ğ" : "y") + v;
  return c(`Kimi, yoxsa nəyi görürük? "Mən ... görürəm." (${w})`, right, [w + v, w], `${w} → ${right}: ${hard ? "q hərfi ğ" : "k hərfi y"} ilə əvəz olunur.`);
});

const KINDS: Groups = { varlıq: "kitab, açar, gəmi, qaşıq, şəhər, dəniz, stol", hərəkət: "yazmaq, qaçmaq, oxudu, üzür, güldü, tikmək", əlamət: "hündür, yaşıl, şirin, balaca, gözəl, soyuq", say: "üç, onuncu, xeyli, yeddi, iyirmi, beşinci" };
const NOUN: Groups = { "Kim?": "həkim, baba, idmançı, müəllim, Aysel, aşpaz", "Nə?": "pişik, medal, qələm, delfin, bayraq, bülbül", "Hara?": "Gəncə, məktəb, kənd, Şuşa, park, meşə" };
const CONCRETE: Groups = { konkret: "ağac, bayraq, dəniz, kitab, dağ, alma", mücərrəd: "sevinc, qorxu, fikir, dostluq, həyəcan, yaxşılıq" };
const NAMES: Groups = { ümumi: "çay, şəhər, göl, qız, ölkə, pişik, kənd, dağ", xüsusi: "Kür, Bakı, Göygöl, Leyla, Türkiyə, Məstan, Şahdağ, Xəzər" };
const PHRASE: Groups = { söz: "kitab, dəniz, bayraq, tələbə, meşə", "söz birləşməsi": "maraqlı kitab, mavi dəniz, ağacın yarpağı, dadlı alma, məktəbin həyəti", cümlə: ["Kitab maraqlıdır.", "Dəniz dalğalanır.", "Yarpaqlar saraldı.", "Alma dadlıdır.", "Biz məktəbə gedirik."] };
const AIM: Groups = {
  nəqli: ["Uşaqlar həyətdə oynayır.", "Leyla üçüncü sinifdə oxuyur.", "Qar yağdı.", "Balıqlar suda üzür.", "Nənəm çay süzdü."],
  sual: ["Aysel nə vaxt gələcək", "Sən harada yaşayırsan", "Kim qapını döydü", "Bu kitab kimindir", "Saat neçədir"],
  əmr: ["Kitabın vərəqlərini əzmə.", "Pəncərəni aç.", "Dərsə gecikməyin.", "Mənə su ver.", "Yolda diqqətli ol."],
};
const QUALITY: Groups = { əlamət: "iri, yaşıl, yumru, qırmızı, uzun, hündür, ağ", keyfiyyət: "ağıllı, xeyirxah, cəsarətli, savadlı, mehriban, çalışqan, düzgün" };
const DASH: Groups = { defislə: "gecə-gündüz, söz-söhbət, qohum-qardaş, az-çox, gül-çiçək, səhər-axşam, dost-tanış", bitişik: "dəvəquşu, günorta, çobanyastığı, tozsoran, dördkünc, günəbaxan, ağacdələn" };
const FACT: Groups = {
  fakt: ["Yer Günəşin ətrafında fırlanır.", "Bir həftədə yeddi gün var.", "Bakı Azərbaycanın paytaxtıdır.", "Su 0 dərəcədə donur.", "Balina suda yaşayır."],
  təxəyyül: ["Pişik ayla söhbət etdi.", "Xalça buludların üstündə uçdu.", "Ağac öz nağılını danışdı.", "Tülkü eynək taxıb məktub yazdı.", "Ulduz pəncərədən içəri girdi."],
};
const COUNT: Groups = { "miqdar sayı": "bir, iyirmi, çox, otuz, min, on səkkiz, yüzlərlə", "sıra sayı": "birinci, onuncu, yüzüncü, üçüncü, doqquzuncu, iyirminci, altıncı" };
const ALMOST: Groups = { dəqiq: "yeddi kitab, on şagird, üç alma, iyirmi manat, iki pişik", təxmini: "xeyli kitab, çoxlu ağac, beş-altı nəfər, yüzlərlə insan, bir az su" };
const HELPER: Groups = { "əsas söz": "ana, cəsur, yeddi, yazır, gözəl, qələm, biz, güldü", "köməkçi söz": "və, amma, çünki, lakin, bəh-bəh, uf, ura, kaş" };
const COMPLEX: Groups = {
  sadə: ["Məktəbdə hamı tədbirə hazırlaşırdı.", "Sevinc, Kamran və Tural məktəbə tələsirdilər.", "Mən alma və armud sevirəm.", "Balaca pişik isti süd içdi.", "Uşaqlar həyətdə top oynayırlar."],
  mürəkkəb: ["Yaz gəldi, bağçada güllər açdı.", "Müəllim danışır, şagirdlər dinləyir.", "Anar çağırdı, amma Nihad eşitmədi.", "Zəng çalındı və dərs başladı.", "Külək əsir, yarpaqlar tökülür."],
};
const LINKS = [["Payız gəldi ... yarpaqlar saraldı.", "və"], ["Göy guruldadı, ... yağış yağmadı.", "amma"], ["Aysel evdə qaldı, ... xəstə idi.", "çünki"], ["Hava soyuq idi, ... biz üşümədik.", "amma"], ["Tural sevinirdi, ... yarışda qalib gəlmişdi.", "çünki"], ["Qapı açıldı ... nənəm içəri girdi.", "və"], ["Çox çalışdıq, ... tapmacanı tapa bilmədik.", "amma"], ["Lalə çətir götürdü, ... yağış yağırdı.", "çünki"]] as const;
const WHY = { və: "Fikirlər bir-birinin davamıdır: və.", amma: "Fikirlər qarşılaşdırılır: amma.", çünki: "İkinci fikir səbəbi deyir: çünki." };
const link = ({ c }: Builders, r: Rng, k: number): Question[] => r.shuffle(LINKS).slice(0, k).map(([s, right]) => c(`Uyğun bağlayıcını seç: "${s}"`, right, ["və", "amma", "çünki"].filter((x) => x !== right), WHY[right]));
const PRONOUN = "mən=1-ci şəxs təki, sən=2-ci şəxs təki, biz=1-ci şəxs cəmi, siz=2-ci şəxs cəmi, onlar=3-cü şəxs cəmi";
const REAL: Groups = { həqiqi: "uşağın ayağı, dəmir qapı, qızıl üzük, yumşaq yastıq, itin ağzı, dərin quyu, uşağın gözü", məcazi: "stolun ayağı, dəmir iradə, qızıl əllər, yumşaq xasiyyət, qapının ağzı, dərin fikir, bulağın gözü" };
const SPEECH: Groups = { isim: "kitab, dəniz, məktəb, alma, bacı", sifət: "gözəl, hündür, ağıllı, şirin, qırmızı", say: "beş, onuncu, xeyli, iki, yüz", əvəzlik: "mən, biz, onlar, siz, sən", feil: "yazır, güldü, gedəcək, oxudu, qaçır", bağlayıcı: "və, amma, çünki, lakin, ancaq" };
const BUILT: Groups = { sadə: "duz, bağ, balıq, dəniz, daş, su", düzəltmə: "duzlu, bağban, balıqçı, dənizçi, daşlı, susuz", mürəkkəb: "günorta, dəvəquşu, qohum-qardaş, tozsoran, üzbəüz, tez-tez" };
const ROOTS = "dadlı=dad, dükançı=dükan, uşaqlar=uşaq, bağban=bağ, evdən=ev, meşəlik=meşə, qələmlər=qələm, meyvəli=meyvə, dənizçi=dəniz, duzlu=duz, dostluq=dost, susuz=su, daşlı=daş, işçi=iş";
const rootOf = ({ c }: Builders, r: Rng, k: number): Question[] => r.shuffle(list(ROOTS)).slice(0, k).map((x) => { const [w, root] = x.split("="), s = w.slice(root.length); return c(`${quote(w)} sözünün kökü hansıdır?`, root, [w, `-${s}`], `${root} + ${s}. ${root[0].toLocaleUpperCase("az")}${root.slice(1)} ayrılıqda işlənə bilir.`); });

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const roman = (n: number) => "X".repeat(Math.floor(n / 10)) + ROMAN[n % 10];
const toRoman = ({ c }: Builders, r: Rng, from: number, to: number) => { const n = r.int(from, to); return c(`${n} ədədi Roma rəqəmi ilə necə yazılır?`, roman(n), [roman(n + 1), roman(n + 2)], `${n} = ${roman(n)}.`); };
const fromRoman = ({ n: num }: Builders, r: Rng, from: number, to: number) => { const n = r.int(from, to); return num(`${roman(n)} hansı ədəddir?`, n, `${roman(n)} = ${n}. X – 10, V – 5, I – 1.`, { v: roman(n) }); };

/** Exercises and tests of the Azərbaycan dili lessons in azdili.ts. Words are drawn anew each time. */
export const LANGUAGE_QUESTIONS: Record<string, Set2> = {
  // ---------- Fərd və toplum ----------
  "az-3-sait": {
    practice: (b, r) => [...gaps(b, r, VOWELS, 2), good(b, r, VOWEL_PAIRS), b.c("Sözün yazılışını haradan yoxlayaq?", "Orfoqrafiya lüğətindən", ["Saatdan", "Təqvimdən"], "Lüğətdə sözlərin düzgün yazılışı verilir.", { v: "📖" })],
    quiz: (b, r) => [...gaps(b, r, VOWELS, 3), good(b, r, VOWEL_PAIRS), bad(b, r, VOWEL_PAIRS)],
  },
  "az-3-epizod": {
    practice: ({ c, m }) => [
      m("Söz nə deməkdir?", [["epizod", "bir hadisə"], ["xarakter", "necə adam olması"], ["ideya", "əsas fikir"]], "Bu üç söz hekayəni anlamağa kömək edir."),
      c("Nihad yaralı quşu evə aparıb qayğısına qaldı. O necə uşaqdır?", "Mərhəmətli", ["Acgöz", "Tənbəl"], "Xarakteri hərəkətlər göstərir.", { v: "🐦" }),
      c("Ən vacib hadisə hansı epizodda olur?", "Əsas epizodda", ["Köməkçi epizodda", "Heç birində"], "Köməkçi epizodlar əsas epizodu tamamlayır."),
      c("İdeya hansıdır?", "Dost dar gündə tanınar", ["Uşaqlar parka getdi", "Qapı döyüldü"], "İdeya müəllifin demək istədiyi fikirdir, hadisə deyil.", { v: "💡" }),
    ],
    quiz: ({ c }) => [
      c("Mətndə bir hadisəni göstərən bitkin hissə necə adlanır?", "Epizod", ["Qafiyə", "Haşiyə"], "Epizod film səhnəsi kimidir.", { v: "🎬" }),
      c("Qəhrəmanın xarakterini nədən bilirik?", "Hərəkətlərindən", ["Paltarının rəngindən", "Kitabın qiymətindən"], "Nə etdiyi onun necə adam olduğunu göstərir."),
      c("Hansı söz xarakter bildirir?", "Məsuliyyətli", ["Sarışın", "Ucaboy"], "Sarışın və ucaboy xarici görünüşdür."),
      c("Uşaq səhvini boynuna aldı. Bu, nəyi göstərir?", "Dürüstlüyü", ["Qorxaqlığı", "Tənbəlliyi"], "Düzünü demək cəsarət və dürüstlükdür."),
      c("İdeya nəyi bildirir?", "Əsərin əsas fikrini", ["Səhifələrin sayını", "Müəllifin adını"], "Özündən soruş: müəllif mənə nə demək istəyir?"),
    ],
  },
  "az-3-samit": {
    practice: (b, r) => [...gaps(b, r, ENDS, 2, "Saitlə başlanan hissəcik artırıb yoxla."), good(b, r, END_PAIRS), b.c("\"Buludu\" deyəndə hansı hərf aydın eşidilir?", "d", ["t", "k"], "Deməli, bulud yazırıq.", { v: "☁️" })],
    quiz: (b, r) => [...gaps(b, r, ENDS, 2), ...gaps(b, r, "plane[t|d], konfe[t|d], rake[t|d], mana[t|d]", 1, "Yoxla: saitlə başlanan hissəcik artıranda t eşidilir."), good(b, r, END_PAIRS), bad(b, r, END_PAIRS)],
  },
  "az-3-terkib": {
    practice: (b, r) => [...rootOf(b, r, 2), match(b, r, "Kökü şəkilçi ilə birləşdir.", "duz=lu, balıq=çı, meşə=lik, uşaq=lar", 3, "Duzlu, balıqçı, meşəlik, uşaqlar."), b.c("Hansı hissə ayrılıqda işlənə bilir?", "Kök", ["Şəkilçi", "Heç biri"], "Uşaq deyə bilərik, amma tək \"lar\" demirik.")],
    quiz: (b, r) => [...rootOf(b, r, 3), b.c("\"Gülxana, güllər, güllü\" sözlərinin kökü nədir?", "gül", ["güllə", "xana"], "Üçündə də eyni hissə var: gül.", { v: "🌷" }), b.c("Kökə artırılan hissəcik necə adlanır?", "Şəkilçi", ["Cümlə", "Mətn"], "Məsələn: -lar, -lı, -çı.")],
  },
  "az-3-sade": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} necə sözdür?`, { sadə: BUILT.sadə, düzəltmə: BUILT.düzəltmə }, 2, (w, g) => (g === "sadə" ? `${quote(w)} yalnız kökdən ibarətdir.` : `${quote(w)} sözündə yeni söz yaradan şəkilçi var.`)), match(b, r, "Kim nə edir?", "balıqçı=balıq tutur, dənizçi=dənizdə üzür, bağban=bağa baxır, dəmirçi=dəmir döyür", 3, "-çı⁴, -ban kimi şəkilçilər peşə adı düzəldir."), b.c("Hansı şəkilçi yeni söz yaradır?", "dost + luq", ["dost + lar", "dost + a"], "Dostluq yeni mənalı sözdür.")],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} sadədir, yoxsa düzəltmə?`, { sadə: BUILT.sadə, düzəltmə: BUILT.düzəltmə }, 2, (w, g) => `${quote(w)} ${g} sözdür.`), b.c("Bağa qulluq edən adam kimdir?", "Bağban", ["Bağlı", "Bağlar"], "bağ + ban = bağban.", { v: "🌳" }), b.c("\"Duz\" sözündən düzəltmə söz hansıdır?", "duzlu", ["duzu", "duzdan"], "Duzlu yeni mənalıdır: duzu olan.", { v: "🧂" }), b.c("\"Balığı\" və \"balıq\": məna dəyişibmi?", "Xeyr, eyni varlıqdır", ["Bəli, adam oldu", "Bəli, yer oldu"], "-ı şəkilçisi yalnız sözləri bağlayır.", { v: "🐟" })],
  },
  "az-3-sekilci": {
    practice: (b, r) => [...add(b, r, "quş, gül, maşın, evlər, bulud, qələm, dost", 2, 1), ...add(b, r, "yağ, süd, qum, dəniz, buz, güc, ot, şəkər", 4, 2), b.c("Tərkibində a, ə olan şəkilçi neçə cür yazılır?", "2", ["3", "4"], "-lar və -lər, -da və -də.")],
    quiz: (b, r) => [...add(b, r, "kitab, dəftər, stol, göl, dağ, çiçək", 2, 2), ...add(b, r, "duz, bal, ət, söz, toz, külək", 4, 2), b.c("-lı⁴ yazılışında 4 rəqəmi nəyi göstərir?", "Dörd cür yazıldığını", ["Dörd hərf olduğunu", "Dördüncü dərsi"], "-lı, -li, -lu, -lü.")],
  },
  "az-3-ssenari": {
    practice: ({ c, m }) => [
      m("Ssenaridə nə nədir?", [["Aysel, Tural", "rollar"], ["(sevinclə)", "hiss"], ["Parkda", "məkan"]], "Ssenari aktyorlara hər şeyi göstərir."),
      c("Mətn: \"Tural (gülərək): Mən hazıram!\" Aktyor nəyi demir?", "gülərək", ["Mən hazıram", "Heç nə demir"], "Mötərizədəki söz necə oynamaq lazım olduğunu göstərir.", { v: "🎭" }),
      c("Ssenari nə üçün yazılır?", "Tamaşa və film üçün", ["Hesablamaq üçün", "Yemək bişirmək üçün"], "Aktyorlar rollarını ssenaridən öyrənir."),
      c("İndi işlənməyən, nağıllarda qalan söz hansıdır?", "abbası", ["qəpik", "manat"], "Abbası köhnə pul adıdır.", { v: "💰" }),
    ],
    quiz: ({ c, n }) => [
      c("Tamaşa üçün yazılan mətn necə adlanır?", "Ssenari", ["Lüğət", "Elan"], "Ssenaridə rollar və hərəkətlər yazılır.", { v: "🎬" }),
      c("Ssenaridə mötərizədə nə yazılır?", "Hərəkət və hiss", ["Kitabın qiyməti", "Səhifənin sayı"], "Məsələn: (kədərlə), (qaçaraq)."),
      c("Köhnəlmiş sözlərə daha çox harada rast gəlirik?", "Nağıllarda", ["Hava proqnozunda", "Reklamda"], "Nağıllar keçmişdən danışır.", { v: "📜" }),
      n("Bir abbası 20 qəpikdir. İki abbası neçə qəpikdir?", 40, "20 + 20 = 40 qəpik."),
      c("Rolu səhnədə kim oynayır?", "Aktyor", ["Bağban", "Sürücü"], "Aktyor qəhrəmanı canlandırır."),
    ],
  },
  // ---------- Dünyamızı tanıyaq ----------
  "az-3-anlayis": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} nəyi bildirir?`, KINDS, 2), match(b, r, "Yaxın mənalı sözləri birləşdir.", "gözəl=qəşəng, hasar=çəpər, demək=söyləmək, çox=xeyli, eynək=gözlük", 3, "Bir anlayışı müxtəlif sözlərlə demək olar."), b.m("Sual nəyi soruşur?", [["nə?", "varlıq"], ["necə?", "əlamət"], ["neçə?", "say"]], "Sual ver, sözün nə bildirdiyini bil.")],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı anlayışı bildirir?`, KINDS, 3), b.c("\"Üzmək\" sözünə hansı sualı veririk?", "nə etmək?", ["necə?", "neçə?"], "Üzmək hərəkətdir.", { v: "🏊" }), b.c("Hansı sözlər yaxın mənalıdır?", "gözəl, qəşəng", ["böyük, kiçik", "isti, soyuq"], "O biri cütlər əks mənalıdır.")],
  },
  "az-3-isim": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} sözünə hansı sual verilir?`, NOUN, 2, (w, g) => `${w} – ${g.toLocaleLowerCase("az")}`), pick(b, r, "Hansı söz isimdir?", KINDS, "varlıq"), ...sort(b, r, (w) => `${quote(w)} konkret isimdir, yoxsa mücərrəd?`, CONCRETE, 1, (_, g) => (g === "konkret" ? "Onu görmək olur, deməli, konkretdir." : "Onu görmək olmur, yalnız hiss edirik."))],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı suala cavab verir?`, NOUN, 2, (w, g) => `${w} – ${g.toLocaleLowerCase("az")}`), pick(b, r, "Hansı isim mücərrəddir?", CONCRETE, "mücərrəd", "Mücərrəd varlığı gözlə görmək olmur."), b.c("\"Çiçək\" sözünün cəmi hansıdır?", "çiçəklər", ["çiçəklar", "çiçəkler"], "Son sait ə incədir: -lər.", { v: "🌸" }), b.n("Cümlədə neçə isim var? \"Quş budağa qondu.\"", 2, "Quş və budaq isimdir, \"qondu\" isə hərəkətdir.", { v: "🐦" })],
  },
  "az-3-xususi": {
    practice: (b, r) => [...sort(b, r, (w) => `"${w}" hansı isimdir?`, NAMES, 2, (w, g) => (g === "xüsusi" ? `${w} yalnız birinin adıdır.` : `${w} eyni cinsdən olan hamıya aiddir.`)), match(b, r, "Ümumi ismi xüsusi isimlə birləşdir.", "çay=Kür, şəhər=Gəncə, dəniz=Xəzər, ölkə=Türkiyə, qız=Leyla", 3, "Xüsusi ad yalnız birinə aiddir."), b.c("Hansı cümlədə \"aslan\" böyük hərflə yazılmalıdır?", "Dostum aslan gəldi.", ["Meşədə aslan nərildədi.", "Zooparkda aslan yatırdı."], "Dostun adı xüsusi isimdir: Aslan.", { v: "🦁" })],
    quiz: (b, r) => [...sort(b, r, (w) => `"${w}" ümumidir, yoxsa xüsusi?`, NAMES, 2, (w, g) => `${w} – ${g} isim.`), b.c("Hansı söz böyük hərflə yazılmalıdır?", "gəncə", ["küçə", "məktəb"], "Gəncə şəhərin adıdır."), b.c("Hansı cümlə düzgün yazılıb?", "Biz Şəkiyə getdik.", ["Biz şəkiyə getdik.", "biz Şəkiyə getdik."], "Cümlə də, şəhər adı da böyük hərflə başlayır."), pick(b, r, "Hansı söz xüsusi isimdir?", NAMES, "xüsusi")],
  },
  "az-3-birlesme": {
    practice: (b, r) => [match(b, r, "Söz birləşməsi düzəlt.", "dadlı=paxlava, dəcəl=uşaq, dairəvi=stol, qalın=kitab, mavi=dəniz", 4, "Hər sifət öz ismini tapdı."), ...sort(b, r, (w) => `${quote(w)} nədir?`, { söz: PHRASE.söz, "söz birləşməsi": PHRASE["söz birləşməsi"] }, 2), b.c("Hansı daha dəqiqdir?", "atamın qırmızı maşını", ["maşın", "qırmızı maşın"], "Sözlər çoxaldıqca anlayış dəqiqləşir.", { v: "🚗" })],
    quiz: (b, r) => [...sort(b, r, (w) => `Bu, sözdür, yoxsa söz birləşməsi: ${quote(w)}?`, { söz: PHRASE.söz, "söz birləşməsi": PHRASE["söz birləşməsi"] }, 2), b.c("Düzgün birləşmə hansıdır?", "ağacın yarpağı", ["ağac yarpağın", "ağaca yarpaqdan"], "Sözləri -ın və -ı şəkilçiləri bağlayır.", { v: "🍃" }), b.n("\"Orxanın maraqlı kitabı\" birləşməsində neçə söz var?", 3, "Orxanın, maraqlı, kitabı."), b.c("Tamamla: \"məktəbin ...\"", "həyəti", ["həyətin", "həyətdən"], "Məktəbin həyəti.", { v: "🏫" })],
  },
  "az-3-olke": {
    practice: (b, r) => [match(b, r, "Xalqı ölkəsi ilə birləşdir.", "gürcü=Gürcüstan, yapon=Yaponiya, alman=Almaniya, özbək=Özbəkistan, türk=Türkiyə, ispan=İspaniya", 4, "Ölkə adları -stan və ya -iya ilə düzəlir."), b.c("\"Qazax\" xalq adından ölkə adını düzəlt.", "Qazaxıstan", ["Qazaxstan", "Qazaxiya"], "Samitdən sonra araya sait gəlir."), b.c("Çində yaşayan xalq necə adlanır?", "çinli", ["çiniya", "çinstan"], "Çin + li = çinli."), b.c("Hansı düzgün yazılıb?", "Türkiyə, türk", ["türkiyə, Türk", "Türkiyə, Türk"], "Ölkə böyük, xalq kiçik hərflə yazılır.")],
    quiz: ({ c }) => [
      c("Gürcü xalqının ölkəsi hansıdır?", "Gürcüstan", ["Gürcüiya", "Gürcülü"], "gürcü + stan."),
      c("Özbəklərin ölkəsi hansıdır?", "Özbəkistan", ["Özbəkstan", "Özbəkiya"], "Özbək samitlə bitir, ona görə i əlavə olunur."),
      c("Meksikada yaşayan adama nə deyirik?", "meksikalı", ["meksikastan", "meksikaiya"], "Meksika + lı."),
      c("Xalq adı cümlənin ortasında hansı hərflə başlayır?", "Kiçik", ["Böyük", "Fərqi yoxdur"], "Məsələn: O, alman dilini öyrənir."),
      c("Səhvi olmayan cümlə hansıdır?", "Biz Yaponiyaya getdik.", ["Biz yaponiyaya getdik.", "Biz Yaponstana getdik."], "Ölkə adı böyük hərflə yazılır.", { v: "✈️" }),
    ],
  },
  "az-3-informativ": {
    practice: ({ c, m, o }) => [
      o("Mətnin hissələrini sıra ilə düz.", ["giriş", "əsas hissə", "sonluq"], "Hər mətn girişlə başlayır, sonluqla bitir."),
      m("Hissədə nə olur?", [["giriş", "mövzu ilə tanışlıq"], ["əsas hissə", "faktlar"], ["sonluq", "nəticə"]], "Hər hissənin öz işi var."),
      c("Hansı informativ mətndir?", "Pinqvinlər haqqında məqalə", ["Cırtdanın nağılı", "Payız haqqında şeir"], "İnformativ mətn faktlar verir.", { v: "🐧" }),
      c("Hələ sübut olunmamış fikir necə adlanır?", "Mülahizə", ["Qafiyə", "Epizod"], "Alimlər bir sual haqqında fərqli mülahizələr söyləyə bilər.", { v: "🤔" }),
    ],
    quiz: ({ c, n }) => [
      c("İnformativ mətn bizə nə verir?", "Məlumat", ["Yalnız gülüş", "Musiqi"], "Ondan yeni faktlar öyrənirik."),
      n("İnformativ mətn neçə hissədən ibarətdir?", 3, "Giriş, əsas hissə və sonluq."),
      c("Nəticə harada yazılır?", "Sonluqda", ["Girişdə", "Başlıqda"], "Sonda bütün deyilənlər yekunlaşır."),
      c("Faktların çoxu hansı hissədədir?", "Əsas hissədə", ["Girişdə", "Sonluqda"], "Əsas hissə mövzunu ətraflı açır."),
      c("Hansı cümlə informativ mətnə uyğundur?", "Delfin suda yaşayan məməlidir.", ["Delfin ulduzlarla rəqs etdi.", "Biri vardı, biri yoxdu."], "Bu, yoxlanıla bilən məlumatdır.", { v: "🐬" }),
    ],
  },
  // ---------- Qəribə heyvanlar ----------
  "az-3-orta": {
    practice: (b, r) => [...gaps(b, r, MIDDLE.replace("", ""), 3), good(b, r, MIDDLE_PAIRS)],
    quiz: (b, r) => [...gaps(b, r, MIDDLE.replace("", ""), 3), good(b, r, MIDDLE_PAIRS), bad(b, r, MIDDLE_PAIRS)],
  },
  "az-3-cumle": {
    practice: (b, r) => [...sort(b, r, (w) => `Bu nədir? "${w}"`, PHRASE, 2, (_, g) => ({ söz: "Bir söz bir anlayış bildirir.", "söz birləşməsi": "Birləşmə dəqiq anlayış bildirir, amma fikir bitmir.", cümlə: "Fikir tamamdır, deməli, cümlədir." })[g]!), b.o("Sözlərdən cümlə qur.", ["Aqil", "pəncərədən", "baxır"], "Aqil pəncərədən baxır."), b.c("Cümlə nə bildirir?", "Bitmiş fikir", ["Yalnız bir ad", "Bir hərf"], "Söz anlayış, cümlə fikir bildirir.")],
    quiz: (b, r) => [...sort(b, r, (w) => `"${w}" – söz, birləşmə, yoxsa cümlə?`, PHRASE, 3), b.o("Cümlə qur.", ["Nənəm", "bizə", "nağıl", "danışır"], "Nənəm bizə nağıl danışır."), b.c("Tamamla: \"Pişik ... düşdü.\"", "ağacdan", ["ağac", "ağacı"], "-dan şəkilçisi sözləri bağlayır.", { v: "🐱" })],
  },
  "az-3-novler": {
    practice: (b, r) => [...sort(b, r, (w) => `Bu hansı cümlədir? "${w}"`, AIM, 2, (_, g) => ({ nəqli: "Məlumat verir: nəqli cümlə.", sual: "Cavab istəyir: sual cümləsi.", əmr: "Tapşırıq və ya xahiş bildirir: əmr cümləsi." })[g]!), b.m("Cümlə nə edir?", [["nəqli", "məlumat verir"], ["sual", "cavab istəyir"], ["əmr", "tapşırıq verir"]], "Cümlənin növü danışanın məqsədindən asılıdır."), b.c("Hansı işarə lazımdır? \"Sən hara gedirsən\"", "?", [".", ","], "Bu, sual cümləsidir.")],
    quiz: (b, r) => [...sort(b, r, (w) => `Cümlənin növünü tap: "${w}"`, AIM, 3), b.c("Əmr cümləsi hansıdır?", "İşığı söndür.", ["İşıq söndü.", "İşığı kim söndürdü?"], "Söndür: bu, tapşırıqdır.", { v: "💡" }), b.c("Nəqli cümlənin sonunda nə qoyulur?", "Nöqtə", ["Sual işarəsi", "Vergül"], "Məlumat bitir, nöqtə qoyuruq.")],
  },
  "az-3-sifet": {
    practice: (b, r) => [pick(b, r, "Hansı söz sifətdir?", KINDS, "əlamət", "Sifət necə? sualına cavab verir."), b.m("Sifətləri uyğun isimlərlə birləşdir.", [["turş", "limon"], ["iti", "bıçaq"], ["tüklü", "dovşan"], ["ulduzlu", "səma"]], "Hər sifət öz ismini təsvir edir."), ...sort(b, r, (w) => `${quote(w)} nəyi bildirir?`, QUALITY, 1, (_, g) => (g === "əlamət" ? "Bunu gözlə görürük: əlamət." : "Bunu gözlə görmürük: keyfiyyət.")), b.c("Sifəti tap: \"Qırmızı şar göyə uçdu.\"", "qırmızı", ["şar", "göyə"], "Necə şar? Qırmızı şar.", { v: "🎈" })],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} əlamətdir, yoxsa keyfiyyət?`, QUALITY, 2), b.c("Sifət hansı suala cavab verir?", "necə?", ["kim?", "nə etdi?"], "Sifət necə?, nə cür?, hansı? suallarına cavab verir."), b.n("Cümlədə neçə sifət var? \"Balaca pişik isti süd içdi.\"", 2, "Necə pişik? Balaca. Necə süd? İsti.", { v: "🐱" }), b.c("\"Hündür\" sözünün əksi hansıdır?", "alçaq", ["uca", "geniş"], "Hündür və alçaq əks mənalı sifətlərdir.")],
  },
  "az-3-hasiye": {
    practice: ({ c, m }) => [
      m("Nə nəyə kömək edir?", [["yarımbaşlıq", "tez tapmağa"], ["şərh", "sözü başa düşməyə"], ["cədvəl", "müqayisə etməyə"]], "Bu köməkçilər mətni asanlaşdırır."),
      c("Sözün yanında * işarəsi var. Nə edirik?", "Haşiyəyə baxırıq", ["Kitabı bağlayırıq", "Sözü pozuruq"], "Ulduzun yanındakı sözün izahı mətnin kənarında verilir.", { v: "kobra*" }),
      c("\"Koala harada yaşayır?\" yarımbaşlığı altında nə oxuyacağıq?", "Koalanın yaşadığı yer", ["Koalanın yeməyi", "Koalanın çəkisi"], "Yarımbaşlıq hissənin mövzusunu deyir.", { v: "🐨" }),
      c("Fil və zürafəni müqayisə edirik. Nə çəkmək yaxşıdır?", "Cədvəl", ["Not sətri", "Saat"], "Cədvəldə oxşar və fərqli cəhətlər yan-yana durur.", { v: "🐘 🦒" }),
    ],
    quiz: ({ c }) => [
      c("Mətnin bir hissəsinin kiçik başlığı necə adlanır?", "Yarımbaşlıq", ["Haşiyə", "Misra"], "O, hissənin nədən danışdığını göstərir."),
      c("Haşiyə harada olur?", "Mətnin kənarında", ["Kitabın adında", "Cildin üstündə"], "Orada əlavə məlumat və izahlar verilir."),
      c("Çətin sözün izahı necə adlanır?", "Şərh", ["Ritm", "Rol"], "Şərh sözü başa düşməyə kömək edir."),
      c("Hər şey haqqında dəqiq məlumat verən kitab hansıdır?", "Ensiklopediya", ["Nağıl kitabı", "Rəsm dəftəri"], "Ensiklopediyada şəkillər də çox olur.", { v: "📚" }),
      c("Müqayisə cədvəlində nə yazırıq?", "Oxşar və fərqli cəhətləri", ["Yalnız adımızı", "Şeir"], "Beləcə iki varlığın fərqi dərhal görünür."),
    ],
  },
  // ---------- Təbii fəlakətlər ----------
  "az-3-murekkeb": {
    practice: (b, r) => [match(b, r, "Mürəkkəb söz düzəlt.", "dörd=künc, gün=orta, toz=soran, dəvə=quşu, ağac=dələn", 4, "Dördkünc, günorta, tozsoran, dəvəquşu, ağacdələn."), pick(b, r, "Hansı söz mürəkkəbdir?", BUILT, "mürəkkəb", "Mürəkkəb söz iki və daha çox sözdən yaranır."), b.c("\"Kələ-kötür\" sözünün hansı hissəsi ayrılıqda işlənmir?", "kələ", ["kötür", "hər ikisi işlənir"], "\"Kələ\" tək heç nə bildirmir."), b.n("\"Əlüzyuyan\" sözü neçə sözdən yaranıb?", 3, "əl + üz + yuyan.", { v: "🧼" })],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} necə sözdür?`, { sadə: BUILT.sadə, mürəkkəb: BUILT.mürəkkəb }, 2, (w, g) => `${quote(w)} ${g} sözdür.`), b.c("\"Günorta\" hansı sözlərdən yaranıb?", "gün və orta", ["günor və ta", "gü və norta"], "gün + orta."), b.c("Hansı sözdə mənasız hissə var?", "kağız-kuğuz", ["gecə-gündüz", "qohum-qardaş"], "\"Kuğuz\" ayrılıqda işlənmir."), b.c("Mürəkkəb söz nədir?", "İki və daha çox sözün birləşməsi", ["Çox uzun hərf", "Bir şəkilçi"], "Məsələn: dəvəquşu.")],
  },
  "az-3-defis": {
    practice: (b, r) => [...sort(b, r, (w) => `Necə yazılır: ${quote(w.replace("-", " + "))}?`, { ...DASH, bitişik: "dəvə + quşu, gün + orta, çoban + yastığı, toz + soran, dörd + künc, ağac + dələn" }, 2, (_, g) => (g === "defislə" ? "Hissələr yaxın və ya əks mənalıdır: defis lazımdır." : "Hissələrin mənası müxtəlifdir: bitişik yazılır.")), b.m("Əks mənalı cütləri birləşdir.", [["gecə", "gündüz"], ["az", "çox"], ["böyük", "kiçik"]], "Belə sözlərin arasına defis qoyuruq."), good(b, r, "gecə-gündüz/gecəgündüz, dəvəquşu/dəvə-quşu, günorta/gün-orta, söz-söhbət/sözsöhbət, tozsoran/toz-soran, az-çox/azçox")],
    quiz: (b, r) => [...sort(b, r, (w) => `Defislə, yoxsa bitişik: ${quote(w.replace("-", " + "))}?`, { ...DASH, bitişik: "dəvə + quşu, gün + orta, çoban + yastığı, toz + soran, dörd + künc, ağac + dələn" }, 3, (_, g) => `Bu söz ${g} yazılır.`), good(b, r, "qohum-qardaş/qohumqardaş, çobanyastığı/çoban-yastığı, dost-tanış/dosttanış, dördkünc/dörd-künc, günəbaxan/günə-baxan"), b.c("Yaxın mənalı sözlərin arasına nə qoyulur?", "Defis (-)", ["Nöqtə (.)", "Heç nə"], "Məsələn: söz-söhbət.")],
  },
  "az-3-tekrar": {
    practice: (b, r) => [good(b, r, "tez-tez/teztez, günbəgün/gün-bə-gün, asta-asta/astaasta, üzbəüz/üz-bə-üz, gülə-gülə/güləgülə, dalbadal/dal-ba-dal"), bad(b, r, "isti-isti/istiisti, taybatay/tay-ba-tay, qaça-qaça/qaçaqaça, başabaş/baş-a-baş, danışa-danışa/danışadanışa"), b.c("\"Üzbəüz\" niyə bitişik yazılır?", "Ortada bə hissəciyi var", ["Çox qısadır", "Rəng bildirir"], "a, ha, ba, bə hissəciyi olanda bitişik yazırıq."), b.c("Tamamla: \"Qoca ... yeriyirdi.\"", "asta-asta", ["astaasta", "asta asta"], "Təkrar olunan sözün arasına defis qoyulur.", { v: "👴" })],
    quiz: (b, r) => [...gaps(b, r, "gün[bə|ha]gün, dal[ba|ha]dal, get[ha|bə]get, üz[bə|ha]üz, tay[ba|ha]tay, baş[a|ba]baş", 2).map((q) => ({ ...q, q: q.q.replace("Hansı hərf düşüb?", "Hansı hissəcik düşüb?") })), good(b, r, "tez-tez/teztez, günbəgün/gün-bə-gün, qaça-qaça/qaçaqaça, üzbəüz/üz-bə-üz, isti-isti/istiisti"), b.c("Hansı söz defislə yazılır?", "gülə + gülə", ["gün + bə + gün", "dal + ba + dal"], "Ortada hissəcik yoxdursa, defis qoyulur."), b.c("\"Addımbaaddım\" sözündə hansı hissəcik var?", "ba", ["ha", "bə"], "addım + ba + addım.", { v: "👣" })],
  },
  "az-3-fakt": {
    practice: (b, r) => [...sort(b, r, (w) => `Bu nədir? "${w}"`, FACT, 3, (_, g) => (g === "fakt" ? "Bunu kitabda yoxlamaq olar." : "Həqiqətdə belə olmur, bu, müəllifin xəyalıdır.")), b.m("Harada nə çoxdur?", [["nağıl", "təxəyyül"], ["dərslik", "fakt"]], "Bədii mətndə təxəyyül, elmi mətndə fakt olur.")],
    quiz: (b, r) => [...sort(b, r, (w) => `Fakt, yoxsa təxəyyül? "${w}"`, FACT, 3, (_, g) => `Bu, ${g === "fakt" ? "faktdır" : "təxəyyüldür"}.`), b.c("Faktı haradan yoxlamaq olar?", "Ensiklopediyadan", ["Yuxudan", "Nağıldan"], "Ensiklopediyada dəqiq məlumat verilir.", { v: "🔍" }), b.c("Elmi mətn nəyə əsaslanır?", "Faktlara", ["Xəyala", "Qafiyəyə"], "Elmdə hər fikir yoxlanılır.")],
  },
  "az-3-xeber": {
    practice: ({ c, m, o }) => [
      o("Xəbərin hissələrini sıra ilə düz.", ["başlıq", "giriş", "əsas hissə", "sonluq"], "Xəbər hadisənin adı ilə başlayır."),
      m("Xəbərdən sual tap.", [["Bakıda", "harada?"], ["dünən", "nə vaxt?"], ["yarış keçirildi", "nə oldu?"]], "Yaxşı xəbər bu suallara cavab verir."),
      c("Hansı cümlə xəbərə uyğundur?", "Dünən məktəbimizdə şahmat yarışı oldu.", ["Bir gün şahmat atı uçdu.", "Ay, gözəl şahmat!"], "Xəbər real hadisə haqqındadır.", { v: "♟️" }),
      c("Fikrimizi sübut etmək üçün mənbəyə müraciət etmək nədir?", "İstinad", ["Qafiyə", "Lətifə"], "Məsələn: \"Ensiklopediyaya görə...\""),
    ],
    quiz: ({ c }) => [
      c("Xəbər nə haqqında olur?", "Baş vermiş hadisə", ["Uydurma əhvalat", "Tapmaca"], "Xəbərdə faktlar verilir.", { v: "📰" }),
      c("Xəbərin başlığı nəyi deyir?", "Hadisənin adını", ["Müxbirin yaşını", "Səhifənin sayını"], "Başlığı oxuyan mövzunu dərhal bilir."),
      c("Hansı cümlədə istinad var?", "Lüğətə görə, bu söz belə yazılır.", ["Mənə elə gəlir ki, belə yazılır.", "Gəl belə yazaq."], "Fikir lüğətlə sübut olunur."),
      c("Hansı mənbəyə istinad etmək daha yaxşıdır?", "Ensiklopediyaya", ["Nağıla", "Yuxuya"], "Mənbə etibarlı olmalıdır."),
      c("\"Harada?\" sualına hansı söz cavab verir?", "Gəncədə", ["dünən", "beş nəfər"], "Gəncədə yer bildirir."),
    ],
  },
  "az-3-qafiye": {
    practice: (b, r) => [match(b, r, "Qafiyələnən sözləri birləşdir.", "dağda=bağda, səhər=şəhər, quşlar=daşlar, çiçək=göyçək, gəldi=bildi", 4, "Bu sözlərin sonu oxşar səslənir."), b.c("\"Baharda\" sözünə hansı söz qafiyədir?", "bazarda", ["çiçək", "meyvə"], "Baharda – bazarda: sonluqları oxşar səslənir.", { v: "🌸" }), b.n("\"Bənövşə\" sözündə neçə heca var?", 3, "Bə-növ-şə.", { v: "👏" }), b.m("Söz nə deməkdir?", [["qafiyə", "oxşar sonluq"], ["ritm", "bərabər hecalar"], ["misra", "şeirin sətri"]], "Bunlar şeiri nağıldan fərqləndirir.")],
    quiz: ({ c, n }) => [
      c("Şeirdə misraların sonunun oxşar səslənməsi necə adlanır?", "Qafiyə", ["Haşiyə", "Fakt"], "Məsələn: dağda – bağda."),
      c("Hansı sözlər qafiyələnir?", "dəniz – təmiz", ["dəniz – gəmi", "dəniz – su"], "Hər ikisi oxşar bitir.", { v: "🌊" }),
      n("\"Kəpənək\" sözündə neçə heca var?", 3, "Kə-pə-nək.", { v: "🦋" }),
      c("Şeirin bir sətri necə adlanır?", "Misra", ["Bənd", "Epizod"], "Misralar birləşib bənd yaradır."),
      c("Şeirdə ritmi nə yaradır?", "Hecaların bərabər sayı", ["Şəkillərin çoxluğu", "Uzun başlıq"], "Əl çalıb hecaları sayanda ritm hiss olunur."),
    ],
  },
  "az-3-adlar": {
    practice: ({ c, m }) => [
      m("Ad hansı növ sözdən yaranıb?", [["Lalə", "çiçək"], ["Aslan", "heyvan"], ["Mehriban", "keyfiyyət"]], "Adların çoxunun gözəl mənası var."),
      c("Cümləni tamamla: \"Sinif yoldaşım ... şəkil çəkir.\"", "Nərgiz", ["nərgiz", "NƏRgiz"], "İnsan adı böyük hərflə başlayır.", { v: "🎨" }),
      c("Hansı söz ad da ola bilər?", "dəniz", ["dəftər", "daraq"], "Dəniz həm təbiət, həm də insan adıdır.", { v: "🌊" }),
      c("\"Bağçada qırmızı ... açdı.\" Hansı düzdür?", "lalə", ["Lalə", "LALƏ"], "Burada çiçəkdən danışılır: ümumi isim.", { v: "🌷" }),
    ],
    quiz: ({ c, n }) => [
      c("\"Aslan\" adı hansı sözdən yaranıb?", "aslan heyvanından", ["asmaq sözündən", "alma sözündən"], "Aslan güc və cəsarət rəmzidir.", { v: "🦁" }),
      c("Hansı ad sifətdən yaranıb?", "Gözəl", ["Lalə", "Dəniz"], "Gözəl necə? sualına cavab verir."),
      c("Hansı cümlə düzgündür?", "Lalə bağdan lalə dərdi.", ["lalə bağdan Lalə dərdi.", "lalə bağdan lalə dərdi."], "Qızın adı böyük, çiçək kiçik hərflə yazılır."),
      n("Neçə söz həm də insan adı ola bilər? kitab, nərgiz, stol, arzu", 2, "Nərgiz və Arzu."),
      c("Xüsusi isimlərin çoxu nədən yaranıb?", "Ümumi isimlərdən", ["Rəqəmlərdən", "Durğu işarələrindən"], "Məsələn: aslan – Aslan."),
    ],
  },
  // ---------- İxtiralar ----------
  "az-3-sonk": {
    practice: (b, r) => [...soften(b, r, K_CHANGE, 2), good(b, r, K_PAIRS), b.c("\"Yük\" sözünə -ü artır.", "yükü", ["yüyü", "yük"], "Bəzi sözlərdə k dəyişmir.", { v: "📦" })],
    quiz: (b, r) => [...soften(b, r, K_CHANGE, 2), bad(b, r, K_PAIRS), b.c("Hansı sözdə k hərfi y-ya çevrilmir?", "türk → türkü", ["ürək → ürəyi", "inək → inəyi"], "Türk, yük, təbrik kimi sözlərdə k qalır."), b.c("\"Çiçək\" sözünün cəmi necə yazılır?", "çiçəklər", ["çiçəylər", "çiçəyələr"], "Şəkilçi samitlə başlayır, k qalır.", { v: "🌼" })],
  },
  "az-3-sonq": {
    practice: (b, r) => [...soften(b, r, Q_CHANGE, 2), good(b, r, Q_PAIRS), b.c("\"Vərəq\" sözünə -i artır.", "vərəqi", ["vərəği", "vərəxi"], "Bəzi sözlərdə q dəyişmir.", { v: "📄" })],
    quiz: (b, r) => [...soften(b, r, Q_CHANGE, 2), bad(b, r, Q_PAIRS), b.c("Hansı sözdə q hərfi ğ-ya çevrilmir?", "xalq → xalqı", ["otaq → otağı", "balıq → balığı"], "Xalq, vərəq kimi sözlərdə q qalır."), b.c("Tamamla: \"Uşaqlar ... oynayır.\" (otaq)", "otaqda", ["otağda", "otaxda"], "-da samitlə başlayır, q qalır.", { v: "🧸" })],
  },
  "az-3-lsamit": {
    practice: (b, r) => [...gaps(b, r, "qız[l|d]ar, nar[l|r]ar, oğlan[l|n]ar, duz[l|d]u, can[l|n]ı, bazar[l|r]ıq, gün[l|n]ər, şad[l|d]ıq", 2, "Şəkilçidə l qalır."), good(b, r, L_PAIRS), match(b, r, "Sözü şəkilçisi ilə birləşdir.", "qız=lar, gül=lər, duz=lu, dost=luq", 3, "Qızlar, güllər, duzlu, dostluq.")],
    quiz: (b, r) => [...gaps(b, r, "qaz[l|d]ar, ətir[l|r]i, düşmən[l|n]ər, toz[l|d]u, qar[l|r]ı, sərin[l|n]ik, ilan[l|n]ar", 2), good(b, r, L_PAIRS), bad(b, r, L_PAIRS), b.c("\"Qoşunlar\" sözünü necə yazırıq?", "qoşun + lar", ["qoşun + nar", "qoşul + lar"], "Eşidilən n olsa da, l yazırıq.")],
  },
  "az-3-say": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı saydır?`, COUNT, 2, (_, g) => (g === "sıra sayı" ? "Neçənci? sualına cavab verir." : "Neçə? və ya nə qədər? sualına cavab verir.")), match(b, r, "Miqdar sayını sıra sayı ilə birləşdir.", "bir=birinci, üç=üçüncü, altı=altıncı, on=onuncu, min=mininci", 4, "-ıncı⁴ şəkilçisi sıra sayı düzəldir."), ...sort(b, r, (w) => `${quote(w)}: miqdar dəqiqdir, yoxsa təxmini?`, ALMOST, 1, (_, g) => `Bu miqdar ${g === "dəqiq" ? "dəqiqdir" : "təxminidir"}.`)],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} miqdar sayıdır, yoxsa sıra sayı?`, COUNT, 2), b.c("\"Yüz\" sayından sıra sayı düzəlt.", "yüzüncü", ["yüzıncı", "yüzinci"], "Son sait ü olduğu üçün: -üncü."), b.c("Sıra sayı hansı suala cavab verir?", "neçənci?", ["necə?", "kim?"], "Beşinci gün – neçənci gün?"), pick(b, r, "Hansı birləşmədə say təxminidir?", ALMOST, "təxmini", "Dəqiq rəqəm bilinmirsə, say təxminidir.")],
  },
  "az-3-yazilis": {
    practice: (b, r) => [toRoman(b, r, 2, 8), fromRoman(b, r, 9, 20), b.m("Eyni sayları birləşdir.", [["V", "beş"], ["X", "on"], ["I", "bir"]], "Bu üç rəqəmi yadda saxla."), b.c("\"XII\" hansı sıra sayıdır?", "12-ci", ["22-ci", "7-ci"], "X + II = 12. Roma rəqəmində şəkilçi yazılmır.")],
    quiz: (b, r) => [toRoman(b, r, 9, 18), fromRoman(b, r, 4, 8), b.c("Hansı yazılış düzgündür?", "V sinif", ["V-ci sinif", "5 ci sinif"], "Roma rəqəmindən sonra şəkilçi yazılmır."), b.c("\"Üç yüz əlli altı\" rəqəmlə necə yazılır?", "356", ["3056", "365"], "3 yüzlük, 5 onluq, 6 təklik."), b.c("\"Onuncu\" ərəb rəqəmi ilə necə yazılır?", "10-cu", ["10-ci", "10"], "Onuncu: son sait u, ona görə -cu.")],
  },
  // ---------- Unudulmaz qəhrəmanlar ----------
  "az-3-komekci": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} necə sözdür?`, HELPER, 2, (_, g) => (g === "köməkçi söz" ? "Ona sual vermək olmur." : "Suala cavab verir, anlayış bildirir.")), b.c("Tamamla: \"..., gülün nə gözəl ətri var!\"", "Bəh-bəh", ["Uf", "Çünki"], "Bəh-bəh bəyənəndə deyilir.", { v: "🌹" }), b.c("Köməkçi sözü tap: \"Yaşar və Gülnar gəldi.\"", "və", ["Yaşar", "gəldi"], "Və iki adı bağlayır.")],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} əsas sözdür, yoxsa köməkçi?`, HELPER, 2), b.c("Köməkçi söz suala cavab verirmi?", "Xeyr", ["Bəli, kim? sualına", "Bəli, neçə? sualına"], "O, anlayış bildirmir, yalnız kömək edir."), b.c("Köməkçi sözü tap: \"Uf, ayağım ağrıyır!\"", "uf", ["ayağım", "ağrıyır"], "Uf ağrı hissini bildirir."), b.c("Tamamla: \"... mən də quş kimi uça biləydim!\"", "Kaş", ["Və", "Amma"], "Kaş arzu bildirir.", { v: "🕊️" })],
  },
  "az-3-mcumle": {
    practice: (b, r) => [...sort(b, r, (w) => `Sadə, yoxsa mürəkkəb? "${w}"`, COMPLEX, 2, (_, g) => (g === "mürəkkəb" ? "Cümlədə iki fikir var." : "Cümlədə bir fikir var.")), b.m("Mürəkkəb cümlə düzəlt.", [["Qar yağdı,", "yerlər ağardı."], ["Zəng çalındı,", "dərs başladı."], ["Günəş çıxdı,", "hava isindi."]], "İki fikir bir cümlədə birləşdi."), b.n("Neçə fikir var? \"Külək əsir, yarpaqlar tökülür.\"", 2, "Külək əsir. Yarpaqlar tökülür.", { v: "🍂" })],
    quiz: (b, r) => [...sort(b, r, (w) => `Bu cümlə sadədir, yoxsa mürəkkəb? "${w}"`, COMPLEX, 3, (_, g) => `Bu, ${g} cümlədir.`), b.c("Mürəkkəb cümlədə neçə fikir olur?", "Bir neçə", ["Heç biri", "Yalnız bir"], "Məsələn: Yaz gəldi, güllər açdı."), b.c("Davamını seç: \"İşıqforun yaşıl işığı yandı, ...\"", "maşınlar hərəkət etdi.", ["qırmızı.", "böyük küçə."], "İkinci hissə də fikir bildirməlidir.", { v: "🚦" })],
  },
  "az-3-vergul": {
    practice: (b, r) => [...link(b, r, 2), b.c("Vergül harada düzgün qoyulub?", "Hava soyuqdur, amma günəş çıxıb.", ["Hava soyuqdur amma, günəş çıxıb.", "Hava, soyuqdur amma günəş çıxıb."], "Vergül amma sözündən əvvəl qoyulur."), b.c("Hansı bağlayıcıdan əvvəl vergül qoyulmur?", "və", ["çünki", "lakin"], "Və vergülsüz işlənir.")],
    quiz: (b, r) => [...link(b, r, 2), b.c("Hansı cümlədə vergül lazım deyil?", "Qapı açıldı və uşaqlar girdi.", ["Çağırdım amma eşitmədi.", "Getmədim çünki xəstə idim."], "Və sözündən əvvəl vergül qoyulmur."), b.c("Mürəkkəb cümlənin hissələrini bağlayan köməkçi söz necə adlanır?", "Bağlayıcı", ["Şəkilçi", "Sifət"], "Və, amma, çünki bağlayıcıdır."), b.c("Vergülün yerini tap: \"Göy guruldadı yağış yağdı.\"", "guruldadı sözündən sonra", ["göy sözündən sonra", "yağış sözündən sonra"], "Göy guruldadı, yağış yağdı.", { v: "⛈️" })],
  },
  "az-3-bnov": {
    practice: (b, r) => [b.m("Bağlayıcı nə edir?", [["və", "birləşdirir"], ["amma", "qarşılaşdırır"], ["çünki", "səbəbini deyir"]], "Hər bağlayıcının öz işi var."), ...link(b, r, 3)],
    quiz: (b, r) => [...link(b, r, 3), b.c("Hansı bağlayıcı səbəb bildirir?", "çünki", ["və", "lakin"], "Niyə? Çünki..."), b.c("Hansı cümlədə səhv var?", "Arzu üşüdü, çünki hava isti idi.", ["Arzu üşüdü, çünki hava soyuq idi.", "Hava soyuq idi, amma Arzu üşümədi."], "İsti hava üşümənin səbəbi ola bilməz.", { v: "🥶" })],
  },
  "az-3-bevez": {
    practice: ({ c, m }) => [
      m("Yaxın mənalı bağlayıcıları birləşdir.", [["amma", "lakin"], ["çünki", "ona görə ki"], ["və", "ilə"]], "Onlar bir-birini əvəz edə bilər."),
      c("\"Nənə və nəvə söhbət edir\" cümləsinə bərabər cümlə hansıdır?", "Nənə ilə nəvə söhbət edir.", ["Nənə, amma nəvə söhbət edir.", "Nənə, çünki nəvə söhbət edir."], "Və iki sözü bağlayır, onu ilə əvəz edir.", { v: "👵👧" }),
      c("\"Ancaq\" sözünü hansı bağlayıcı əvəz edir?", "lakin", ["çünki", "və"], "Ancaq, amma, lakin qarşılaşdırır."),
      c("\"Ona görə ki\" sözünü nə əvəz edir?", "çünki", ["amma", "ilə"], "İkisi də səbəb bildirir."),
    ],
    quiz: ({ c }) => [
      c("Hansı cümlədə və sözünü ilə əvəz etmək olar?", "Arif və Sabir dostdur.", ["Zəng çalındı və dərs başladı.", "Külək əsdi və qapı örtüldü."], "Burada və iki sözü bağlayır, fikirləri yox."),
      c("Yaxın mənalı bağlayıcılar hansılardır?", "amma, lakin", ["amma, çünki", "və, çünki"], "Hər ikisi qarşılaşdırır."),
      c("\"Göy guruldadı, amma yağış yağmadı.\" Mənasını dəyişmədən yaz.", "Göy guruldadı, ancaq yağış yağmadı.", ["Göy guruldadı, çünki yağış yağmadı.", "Göy guruldadı və yağış yağdı."], "Amma = ancaq.", { v: "🌩️" }),
      c("Tamamla: \"Qalib gəldik, ... çox çalışmışdıq.\"", "ona görə ki", ["lakin", "ancaq"], "Səbəbi deyirik.", { v: "🏆" }),
      c("\"Məryəm ... Tural yarışa getdi.\" Hansı uyğundur?", "ilə", ["çünki", "lakin"], "İlə iki adı bağlayır."),
    ],
  },
  // ---------- Odlar yurdu ----------
  "az-3-evezlik": {
    practice: (b, r) => [match(b, r, "Əvəzliyi şəxsi ilə birləşdir.", PRONOUN, 3, "Danışan 1-ci, dinləyən 2-ci, haqqında danışılan 3-cü şəxsdir."), b.c("\"Fərhad gəldi. ... yorulmuşdu.\" Hansı əvəzlik uyğundur?", "O", ["Sən", "Biz"], "O sözü Fərhadın yerinə işlənir."), ...sort(b, r, (w) => `${quote(w)} neçənci şəxsdir?`, { "1-ci şəxs": "mən, biz", "2-ci şəxs": "sən, siz", "3-cü şəxs": "o, onlar" }, 2)],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} əvəzliyi hansı şəxsi bildirir?`, { "1-ci şəxs": "mən, biz", "2-ci şəxs": "sən, siz", "3-cü şəxs": "o, onlar" }, 2), b.c("\"Mən\" əvəzliyinin cəmi hansıdır?", "biz", ["siz", "onlar"], "Mən – biz, sən – siz, o – onlar."), b.c("\"Uşaqlar mağazaya getdi. ... qələm aldılar.\"", "Onlar", ["O", "Sən"], "Uşaqlar çoxdur: onlar."), b.c("Əvəzlik nə üçün lazımdır?", "Adı təkrar etməmək üçün", ["Sual vermək üçün", "Saymaq üçün"], "Aysel, Aysel, Aysel əvəzinə: Aysel, o, o.")],
  },
  "az-3-feil": {
    practice: (b, r) => [pick(b, r, "Hansı söz feildir?", KINDS, "hərəkət", "Feil hərəkət bildirir."), b.m("Təsdiqi inkarla birləşdir.", [["danışır", "danışmır"], ["gəldi", "gəlmədi"], ["yazacaq", "yazmayacaq"]], "İnkarda -ma, -mə, -mır, -mir hissəciyi olur."), b.c("Feili tap: \"Uşaqlar həyətdə oynayır.\"", "oynayır", ["uşaqlar", "həyətdə"], "Uşaqlar nə edir? Oynayır.", { v: "⚽" }), b.c("\"Gülür\" feili lüğətdə necə yazılır?", "gülmək", ["güldü", "gülüş"], "Lüğətdə feil -maq, -mək ilə verilir.")],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} təsdiqdədir, yoxsa inkarda?`, { təsdiqdə: "oxudu, gəlir, yazacaq, bildi", inkarda: "oxumadı, gəlmir, yazmayacaq, bilmədi" }, 2, (w, g) => `${quote(w)} ${g} olan feildir.`), b.c("Hansı söz feil deyil?", "qaçış", ["qaçır", "güldü"], "Qaçış nə? sualına cavab verir, o, isimdir."), b.c("Feili tap: \"Bağban ağacları suladı.\"", "suladı", ["bağban", "ağacları"], "Bağban nə etdi? Suladı.", { v: "🌳" }), b.c("Feil hansı suala cavab verir?", "nə edir?", ["necə?", "neçənci?"], "Feil hərəkət bildirir.")],
  },
  "az-3-benzetme": {
    practice: (b, r) => [match(b, r, "Bənzətməni tamamla.", "bal kimi=şirin, buz kimi=soyuq, qar kimi=ağ, tük kimi=yüngül, daş kimi=bərk", 4, "Bənzətmə sözü canlandırır."), b.c("Hansı cümlədə bənzətmə var?", "Lalə quş kimi uçurdu.", ["Lalə quşa dən verdi.", "Lalə quş şəkli çəkdi."], "Lalə quşa bənzədilir.", { v: "🐦" }), b.c("\"Körpənin saçları ipək kimidir.\" Saçlar nəyə bənzədilir?", "ipəyə", ["körpəyə", "yastığa"], "İpək yumşaq və parlaqdır."), b.c("Bənzətmədə çox vaxt hansı söz olur?", "kimi", ["çünki", "beş"], "Məsələn: günəş kimi parlaq.")],
    quiz: ({ c }) => [
      c("\"Dəniz güzgü kimi parıldayır.\" Bənzədilən nədir?", "güzgü", ["dəniz", "parıldayır"], "Dəniz bənzəyir, güzgü bənzədilir.", { v: "🌊" }),
      c("\"Aslan kimi ...\" Hansı söz yaraşır?", "cəsur", ["qorxaq", "şirin"], "Aslan cəsarət rəmzidir.", { v: "🦁" }),
      c("Saat kimi dəqiq adam necədir?", "Heç gecikmir", ["Çox yatır", "Bərk qaçır"], "Saat vaxtı düz göstərir.", { v: "⏰" }),
      c("Bənzətmə nə üçündür?", "Daha gözəl təsvir etmək", ["Hesablamaq", "Sual vermək"], "Bənzətmə oxucunun gözündə şəkil yaradır."),
      c("Hansı bənzətmədir?", "buz kimi soyuq su", ["çox soyuq su", "bir stəkan su"], "\"Kimi\" sözü kömək edir."),
    ],
  },
  "az-3-mecaz": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)}: hansı mənadır?`, REAL, 3, (_, g) => (g === "həqiqi" ? "Söz ilk mənasında işlənib." : "Söz oxşarlığa görə başqa mənada işlənib.")), b.c("\"Vaxt uçur\" nə deməkdir?", "Vaxt tez keçir", ["Saatın qanadı var", "Saat pəncərədən düşdü"], "Uçur sözü burada məcazidir.", { v: "⏳" })],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} həqiqi mənadadır, yoxsa məcazi?`, REAL, 3), b.c("\"Dəmir iradə\" nə deməkdir?", "Çox möhkəm iradə", ["Dəmirdən qapı", "Ağır əşya"], "Dəmir möhkəmdir, iradə də ona bənzədilir."), b.c("\"Baş həkim\" kimdir?", "Həkimlərin rəhbəri", ["Başı böyük həkim", "Baş ağrıdan həkim"], "Baş sözü burada məcazidir: rəhbər.", { v: "🏥" })],
  },
  "az-3-sexs": {
    practice: (b, r) => [...whoDoes(b, r, 2), b.m("Əvəzliyi feili ilə birləşdir.", [["mən", "gəzdim"], ["sən", "gəzdin"], ["biz", "gəzdik"], ["onlar", "gəzdilər"]], "Feilin sonu şəxsi göstərir."), b.c("\"Yazırsınız\" – kim yazır?", "siz", ["biz", "sən"], "-sınız şəkilçisi 2-ci şəxsin cəmidir.")],
    quiz: (b, r) => [...whoDoes(b, r, 3), b.c("Hansı cümlə düzgündür?", "Biz kitab oxuyuruq.", ["Biz kitab oxuyursan.", "Biz kitab oxuyuram."], "Biz – oxuyuruq.", { v: "📖" }), b.c("\"O\" əvəzliyi ilə hansı feil uyğundur?", "qaçır", ["qaçıram", "qaçırıq"], "3-cü şəxsin təkində şəxs şəkilçisi olmur.")],
  },
  "az-3-zaman": {
    practice: (b, r) => [...tenseOf(b, r, 2), b.m("Sözü zamanla birləşdir.", [["dünən", "yazdı"], ["indi", "yazır"], ["sabah", "yazacaq"]], "Belə sözlər zamanı göstərir."), b.c("Cümləni tamamla: \"Sabah biz muzeyə ...\"", "gedəcəyik", ["getdik", "gedirdik"], "Sabah gələcək zamanı göstərir.", { v: "🏛️" })],
    quiz: (b, r) => [...tenseOf(b, r, 3), b.c("Cümləni tamamla: \"Dünən yağış ...\"", "yağdı", ["yağacaq", "yağır"], "Dünən keçmiş zamanı göstərir.", { v: "🌧️" }), b.c("Gələcək zaman hansı suala cavab verir?", "nə edəcək?", ["nə etdi?", "nə edir?"], "Hərəkət hələ baş verməyib.")],
  },
  "az-3-sexszaman": {
    practice: (b, r) => [...endOf(b, r, 2), b.o("\"Çalışırsınız\" feilinin hissələrini düz.", ["çalış", "ır", "sınız"], "Kök, zaman şəkilçisi, şəxs şəkilçisi."), b.m("Hissə nəyi göstərir? yaz-acaq-san", [["yaz", "kök"], ["acaq", "zaman"], ["san", "şəxs"]], "Əvvəlcə zaman, sonra şəxs şəkilçisi gəlir.")],
    quiz: (b, r) => [...endOf(b, r, 2), ...tenseOf(b, r, 1), b.c("\"Gəldik\" feilində şəxs şəkilçisi hansıdır?", "-k", ["-di", "gəl"], "gəl – kök, -di – zaman, -k – şəxs."), b.c("Hansı feildə şəxs şəkilçisi yoxdur?", "o çalışdı", ["mən çalışdım", "biz çalışdıq"], "3-cü şəxsin təkində şəxs şəkilçisi olmur.")],
  },
  // ---------- Hikmət xəzinəsi ----------
  "az-3-samit2": {
    practice: (b, r) => [...gaps(b, r, ENDS, 1), ...gaps(b, r, "sə[kk|kg]iz, həf[t|d]ə, bit[k|g]i, mə[q|k]səd, əlbə[tt|td]ə", 1), ...gaps(b, r, "ota[q|x], qona[q|x], ürə[k|y], çörə[k|y], torpa[q|x]", 1), good(b, r, `${END_PAIRS}, ${MIDDLE_PAIRS}, ${L_PAIRS}`)],
    quiz: (b, r) => [...gaps(b, r, ENDS, 1), ...gaps(b, r, "to[qq|kq]a, is[t|d]i, şaf[t|d]alı, nö[q|k]san, dəf[t|d]ər", 1), ...soften(b, r, `${K_CHANGE}, ${Q_CHANGE}`, 1), good(b, r, `${END_PAIRS}, ${MIDDLE_PAIRS}, ${L_PAIRS}`), bad(b, r, `${K_PAIRS}, ${Q_PAIRS}, ${MIDDLE_PAIRS}`)],
  },
  "az-3-terkib2": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı növ sözdür?`, BUILT, 3, (w, g) => `${quote(w)} ${g} sözdür.`), ...rootOf(b, r, 1)],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)}: sadə, düzəltmə, yoxsa mürəkkəb?`, BUILT, 3, (w, g) => `${quote(w)} ${g} sözdür.`), ...rootOf(b, r, 1), b.c("Hansı söz bitişik yazılır?", "göy + qurşağı", ["dərə + təpə", "gec + tez"], "Hissələrin mənası müxtəlifdir: göyqurşağı.", { v: "🌈" })],
  },
  "az-3-esas": {
    practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı nitq hissəsidir?`, { isim: SPEECH.isim, sifət: SPEECH.sifət, feil: SPEECH.feil }, 2), match(b, r, "Sözü nitq hissəsi ilə birləşdir.", "kitab=isim, gözəl=sifət, yeddi=say, onlar=əvəzlik, yazır=feil, çünki=bağlayıcı", 4, "Sual ver və nitq hissəsini tap."), b.c("Cümləni genişləndir: \"Ana ... alma aldı.\" (say)", "beş", ["dadlı", "və"], "Beş neçə? sualına cavab verir.", { v: "🍎" })],
    quiz: (b, r) => [...sort(b, r, (w) => `${quote(w)} nitq hissəsini tap.`, { say: SPEECH.say, əvəzlik: SPEECH.əvəzlik, bağlayıcı: SPEECH.bağlayıcı }, 2), ...sort(b, r, (w) => `${quote(w)} isimdir, sifətdir, yoxsa feil?`, { isim: SPEECH.isim, sifət: SPEECH.sifət, feil: SPEECH.feil }, 2), b.n("Cümlədə neçə feil var? \"Aysel oxudu, Tural yazdı.\"", 2, "Oxudu və yazdı.")],
  },
  "az-3-cumle2": {
    practice: (b, r) => [...sort(b, r, (w) => `Söz birləşməsidir, yoxsa cümlə? "${w}"`, { "söz birləşməsi": PHRASE["söz birləşməsi"], cümlə: PHRASE.cümlə }, 1), ...sort(b, r, (w) => `Cümlənin növü nədir? "${w}"`, AIM, 1), b.o("Cümlə qur.", ["Çalışqan", "şagird", "iki", "kitab", "oxudu"], "Çalışqan şagird iki kitab oxudu."), match(b, r, "Söz birləşməsi düzəlt.", "bayram=xonçası, yaz=fəsli, vətən=sevgisi, dadlı=paxlava", 3, "Bayram xonçası, yaz fəsli, vətən sevgisi, dadlı paxlava.")],
    quiz: (b, r) => [...sort(b, r, (w) => `Bu, birləşmədir, yoxsa cümlə? "${w}"`, { "söz birləşməsi": PHRASE["söz birləşməsi"], cümlə: PHRASE.cümlə }, 1), ...sort(b, r, (w) => `Sadədir, yoxsa mürəkkəb? "${w}"`, COMPLEX, 1), ...sort(b, r, (w) => `Hansı növ cümlədir? "${w}"`, AIM, 1), ...link(b, r, 1), b.o("Sözlərdən cümlə düzəlt.", ["Bağban", "bağdan", "dadlı", "almalar", "yığdı"], "Bağban bağdan dadlı almalar yığdı.", { v: "🍎" })],
  },
  "az-3-atalar": {
    practice: ({ c, m }) => [
      m("Atalar sözünü tamamla.", [["Yüz ölç,", "bir biç."], ["Tək əldən", "səs çıxmaz."], ["Doğru söz", "acı olar."]], "Atalar sözləri qısa və müdrikdir."),
      c("\"Tək əldən səs çıxmaz\" bizə nə deyir?", "Birlikdə güclüyük", ["Əl çalma", "Səs salma"], "Fikir dolayı yolla deyilib.", { v: "👏" }),
      c("\"Yüz ölç, bir biç\" bizə nə öyrədir?", "Düşünüb iş görməyi", ["Yalnız dərziliyi", "Tələsməyi"], "Əvvəl fikirləş, sonra et.", { v: "✂️" }),
      c("Kimin dediyi məlum olan müdrik fikir necə adlanır?", "Aforizm", ["Atalar sözü", "Tapmaca"], "Atalar sözünü isə xalq yaradıb."),
    ],
    quiz: ({ c }) => [
      c("Atalar sözlərini kim yaradıb?", "Xalq", ["Bir yazıçı", "Bir müğənni"], "Onlar nəsildən-nəslə keçib."),
      c("\"Dost dostun eybini üzünə deyər\" nə deməkdir?", "Əsl dost düzünü deyir", ["Dostlar dalaşmalıdır", "Dostunla danışma"], "Yaxşı dost səhvini sənə özü deyər."),
      c("\"Hikmət\" sözü nə deməkdir?", "Müdrik fikir", ["Gülməli söz", "Uzun yol"], "Hikmətli sözdə dərin məna olur.", { v: "🦉" }),
      c("\"Çəkilən zəhmət hədər getməz\" nə vaxt yerinə düşür?", "Çalışıb nəticə alanda", ["Yatanda", "Oyuncaq itəndə"], "Zəhmət mütləq bəhrə verir.", { v: "🏅" }),
      c("Atalar sözünü tamamla: \"Qışda işlə, yayda ...\"", "dişlə", ["qışla", "yaz"], "İşləyən adamın yeməyi də olar."),
    ],
  },
  "az-3-janr": {
    practice: ({ c, m }) => [
      m("Əsəri təsviri ilə birləşdir.", [["lətifə", "gülməli əhvalat"], ["təmsil", "danışan heyvanlar"], ["əfsanə", "möcüzəli hadisə"], ["dastan", "igidlərin hekayəsi"]], "İndi hansı əsəri oxuduğunu bilirsən."),
      c("Tülkü və xoruz danışır, sonda ibrət var. Bu nədir?", "Təmsil", ["Xəbər", "Lüğət"], "Təmsildə heyvanlar insan kimi davranır.", { v: "🦊🐓" }),
      c("\"Koroğlu\" nədir?", "Dastan", ["Lətifə", "Təmsil"], "Koroğlu qəhrəmanlıq dastanıdır.", { v: "⚔️" }),
      c("Molla Nəsrəddin haqqında ən çox nə danışılır?", "Lətifə", ["Dastan", "Xəbər"], "Molla bizi həm güldürür, həm düşündürür.", { v: "😄" }),
    ],
    quiz: ({ c }) => [
      c("Əfsanəni rəvayətdən nə fərqləndirir?", "Möcüzə", ["Uzunluq", "Şəkil"], "Əfsanədə möcüzə var, rəvayət isə tarixi yer və ya şəxs haqqındadır."),
      c("Lətifənin ən maraqlı yeri harada olur?", "Sonunda", ["Başlığında", "Ortasında"], "Sonda hamı gülür.", { v: "😄" }),
      c("\"Deyilənə görə, bu qalanı bir xan tikdirib.\" Bu nəyə oxşayır?", "Rəvayətə", ["Təmsilə", "Tapmacaya"], "Tarixi yerdən danışılır.", { v: "🏰" }),
      c("Təmsildə kimlər danışır?", "Heyvanlar və əşyalar", ["Yalnız alimlər", "Heç kim"], "Onların xasiyyəti insana bənzəyir."),
      c("\"Kitabi-Dədə Qorqud\" hansı əsərdir?", "Dastan", ["Lətifə", "Aforizm"], "Oğuz igidlərinin qəhrəmanlığından danışır.", { v: "🏹" }),
    ],
  },
};
