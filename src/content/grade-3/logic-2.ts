import type { Kit } from "./kit.ts";
import { ABC, cap, clues, from1, NAMES, nIs, nTh, row, scale, SHAPE, some, things, until, up, named, type Clue, type Level } from "./logic-kit.ts";

const low = (t: string) => SHAPE[t[0]];
const sumOf = (l: number[]) => l.reduce((a, b) => a + b, 0);

// ---------- 6. Şifrələr və KLM ----------
/** Words of three letters that differ a little, so that the answer has to be decoded */
const FAMILIES = [["qar", "qaz", "nar", "saz"], ["bal", "bel", "dil", "gil"], ["quş", "qış", "qaş", "daş"], ["göl", "gül", "kül", "kol"], ["toz", "duz", "buz", "qız"], ["top", "tor", "kol", "yol"], ["dəniz", "bəniz", "dəmir", "dəvət"], ["balıq", "qalıq", "banan", "bahar"]];
const TRIPLES = Array.from({ length: 900 }, (_, i) => i + 100).map((x) => [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10]).filter(([a, b, c]) => a !== b && b !== c && a !== c);
type Letters = [text: string, value: (l: number[]) => number];
const CIPHERS: Level[] = [
  { id: "acar", title: "Rəngli açar", see: "{sira_cr0_e_3_n_sb0_e_5}", tip: "Hər fiqur bir ədədi gizlədir. Fiqurun yerinə ədədini yaz və hesabla: dairə + kvadrat = 3 + 5 = 8.", make: (k) => [() => {
    const [a, b, c] = things(k, 3), [x, y, z] = some(k, [2, 3, 4, 5, 6, 7, 8, 9], 3), key = [a, "e", x, "n", b, "e", y, "n", c, "e", z, "n"];
    const [t, v, e] = k.one([[[a, "p", b, "p", c], x + y + z, `${x} + ${y} + ${z}`], [[a, "v", b, "p", c], x * y + z, `${x} · ${y} + ${z}`], [[a, "p", b, "v", c], x + y * z, `${x} + ${y} · ${z}. Əvvəl vurma`], [[a, "v", b, "p", a], x * y + x, `${x} · ${y} + ${x}`]] as [string[], number, string][]);
    return k.n("Açara bax və hesabla.", v, `${e}: cavab ${v}.`, { v: row(...key, ...t, "e", "q") });
  }] },
  { id: "gizlifiqur", title: "Fiqurun altında nə var?", see: "{sira_cr0_p_cr0_e_10_n_cr0_p_sb0_e_12}", tip: "Eyni fiqurlardan başla. İki dairə 10 edirsə, bir dairə 5-dir. İndi ikinci sətir asandır: 5 + 7 = 12, kvadrat 7-dir.", make: (k) => [() => {
    const [a, b] = things(k, 2), x = k.int(3, 15), y = k.int(2, 20), m = k.int(2, 3), minus = y < x && k.flip();
    return k.n(`Gizli ədədləri tap. ${cap(named(b))} neçədir?`, y, `Bir ${low(a)}: ${m * x} : ${m} = ${x}. ${minus ? `${x} − ${y} = ${x - y}` : `${x} + ${y} = ${x + y}`}, deməli ${low(b)} ${nIs(y)}.`, { v: row(...(m === 2 ? [a, "p", a] : [a, "p", a, "p", a]), "e", m * x, "n", a, minus ? "m" : "p", b, "e", minus ? x - y : x + y) });
  }] },
  { id: "sozsifre", title: "Casus məktubu", see: "🕵️ Q = 1, A = 2, R = 3\n1 2 3 → QAR", tip: "Hər ədədin altında bir hərf var. Şifrəni açardakı hərflərlə bir-bir əvəz et, söz özü görünəcək.", make: (k) => [() => {
    const l = k.one(FAMILIES), w = k.one(l), set = [...new Set(l.join(""))].sort(), code = k.r.shuffle(set.map((_, i) => i + 1)), of = (x: string) => [...x].map((c) => code[set.indexOf(c)]).join(" ");
    const key = set.map((c, i) => `${up(c)}\u00a0=\u00a0${code[i]}`).join(", ");
    return k.flip() ? k.c("Şifrəni aç: hansı söz gizlənib?", w, l, `${of(w)} → ${up(w)}.`, { v: `${key}\n🔐 ${of(w)}` }) : k.c(`"${up(w)}" sözünü şifrələ.`, of(w), l.map(of), `Hər hərfi açardakı ədədlə əvəz et: ${up(w)} → ${of(w)}.`, { v: `🔑 ${key}` });
  }] },
  { id: "cemferq", title: "Cəm və fərq", see: "{sira_cr0_p_sb0_e_14_n_cr0_m_sb0_e_4}", tip: "Cəmi 14, fərqi 4 olan iki ədəd axtarırıq. Cəmdən fərqi çıx: 14 − 4 = 10. Yarısı kiçik ədəddir: 5. Böyük ədəd 5 + 4 = 9.", make: (k) => [() => {
    const [a, b] = things(k, 2), y = k.int(2, 14), d = k.int(1, 9), x = y + d, big = k.flip();
    return k.n(`${cap(named(big ? a : b))} hansı ədəddir?`, big ? x : y, `${x} + ${y} = ${x + y} və ${x} − ${y} = ${d}.`, { v: row(a, "p", b, "e", x + y, "n", a, "m", b, "e", d) });
  }, () => {
    const [a, b] = things(k, 2), y = k.int(2, 9), m = k.int(2, 4), x = y * m;
    return k.n(`${cap(named(a))} hansı ədəddir?`, x, `${cap(low(a))} ${m} dənə ${low(b)} qədərdir. Cəmi ${m + 1} hissə: ${x + y} : ${m + 1} = ${y}, ${y} · ${m} = ${x}.`, { v: row(a, "p", b, "e", x + y, "n", a, "e", m, "v", b) });
  }] },
  { id: "itmisreqem", title: "İtmiş rəqəm", see: "4▢ + 25 = 72", tip: "Tərs əməl kömək edir: 72 − 25 = 47. Deməli itən rəqəm 7-dir. Cavabı yerinə yazıb mütləq yoxla.", make: (k) => [() => {
    const plus = k.flip(), three = k.flip(), a = three ? k.int(112, 689) : k.int(14, 79), b = plus ? (three ? k.int(112, 299) : k.int(14, 89)) : k.int(11, a - 2), r = plus ? a + b : a - b, parts = [a, b, r].map(String), w = k.int(0, 2), at = k.int(0, parts[w].length - 1), digit = Number(parts[w][at]);
    const s = parts.map((x, i) => (i === w ? x.slice(0, at) + "▢" + x.slice(at + 1) : x));
    return k.c("Misaldan bir rəqəm qaçıb. Onu tap!", String(digit), some(k, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== digit), 3).map(String), `Tam misal: ${a} ${plus ? "+" : "−"} ${b} = ${r}.`, { v: `${s[0]} ${plus ? "+" : "−"} ${s[1]} = ${s[2]}` });
  }] },
  { id: "suruscen", title: "Sürüşən hərflər", see: "QAR → LBS\nA → B, Q → L, R → S", tip: "Bu şifrədə hər hərf əlifbadakı qonşusu ilə dəyişib. Oxumaq üçün geri qayıt: B hərfindən əvvəl A gəlir, L hərfindən əvvəl Q. Əlifba dairə kimidir: Z hərfindən sonra yenidən A gəlir.", make: (k) => [() => {
    const l = k.one(FAMILIES), w = k.one(l), next = k.flip(), code = [...up(w)].map((c) => ABC[(ABC.indexOf(c) + (next ? 1 : 31)) % 32]).join("");
    return k.c(`Hər hərfin yerinə əlifbada ondan ${next ? "sonrakı" : "əvvəlki"} hərf yazılıb. Hansı sözdür?`, w, l, `${[...code].map((c, i) => `${c} → ${up(w)[i]}`).join(", ")}.`, { v: `🔐 ${code}\n${ABC.slice(0, 16).join(" ")}\n${ABC.slice(16).join(" ")}` });
  }] },
  { id: "klm", title: "KLM ədədi", see: "K = 4\nL = K + 2\nM = L − 5", tip: "KLM üçrəqəmli ədəddir: K yüzlük, L onluq, M təklikdir. Burada K = 4, L = 6, M = 1. Deməli KLM = 461.", make: (k) => [() => {
    const [a, b, c] = k.one(TRIPLES), step = (n: string, x: number, p: string, y: number) => `${n} = ${p} ${x > y ? "+" : "−"} ${Math.abs(x - y)}`;
    return k.n("KLM üçrəqəmli ədəddir. Hərflərin yerinə rəqəmləri qoy. KLM neçədir?", a * 100 + b * 10 + c, `K = ${a}, L = ${b}, M = ${c}. Ədəd: ${a}${b}${c}.`, { v: k.one([[`K = ${a}`, step("L", b, "K", a), step("M", c, "L", b)], [`M = ${c}`, step("K", a, "M", c), step("L", b, "K", a)], [`L = ${b}`, step("M", c, "L", b), `K + L + M = ${a + b + c}`]]).join("\n") });
  }] },
  { id: "zencir", title: "Üç gizli fiqur", see: "{sira_cr0_p_cr0_e_8_n_cr0_p_sb0_e_9_n_sb0_p_ty0_e_7}", tip: "Zəncirin asan halqasından başla. Dairə 4-dür. Onda kvadrat 9 − 4 = 5, üçbucaq isə 7 − 5 = 2. Hər halqa növbətini açır.", make: (k) => [() => {
    const [a, b, c] = things(k, 3), [x, y, z] = some(k, [2, 3, 4, 5, 6, 7, 8, 9, 10], 3), last = k.flip();
    return k.n(last ? "Üç fiqurun cəmi neçədir?" : `${cap(named(c))} hansı ədəddir?`, last ? x + y + z : z, `${cap(low(a))} ${x}, ${low(b)} ${y}, ${low(c)} ${z}${last ? `. ${x} + ${y} + ${z} = ${x + y + z}` : ""}.`, { v: row(a, "p", a, "e", 2 * x, "n", a, "p", b, "e", x + y, "n", ...(k.flip() ? [b, "p", c, "e", y + z] : [b, "v", c, "e", y * z]), ...(last ? ["n", a, "p", b, "p", c, "e", "q"] : [])) });
  }] },
  { id: "kk", title: "Bir hərf, bir rəqəm", see: "KK + K = 36", tip: "KK ədədi 11, 22, 33... ola bilər, çünki eyni hərf eyni rəqəmdir. Rəqəmləri sına: 22 + 2 = 24, azdır. 33 + 3 = 36, tapdıq! K = 3.", make: (k) => [() => {
    const x = k.int(2, 9), d = k.int(1, 9), t = k.int(1, 5), [s, v] = k.one([["KK + K", 12 * x], ["KK − K", 10 * x], ["KK + KK", 22 * x], [`K${d} + K`, 11 * x + d], [`${t}K + K`, 10 * t + 2 * x], [`K${d} + ${t}K`, 11 * x + d + 10 * t], ["KK + K + K", 13 * x]] as [string, number][]);
    return k.n("K hərfinin altında hansı rəqəm gizlənib?", x, `Yoxlayaq: ${s.replace(/K/g, String(x))} = ${v}. Deməli K = ${x}.`, { v: `${s} = ${v}` });
  }] },
  { id: "mexfi", title: "Məxfi KL", see: "KL + L = 46\nK + L = 7", tip: "Əvvəl K + L = 7 olan cütləri yaz: 1 və 6, 2 və 5, 3 və 4, 4 və 3... Sonra hər birini birinci misalda yoxla: 43 + 3 = 46. KL = 43!", make: (k) => [() => until(() => {
    const A: Letters[] = [["KL + L", ([a, b]) => 10 * a + 2 * b], ["KL + K", ([a, b]) => 11 * a + b], ["KL + LK", ([a, b]) => 11 * (a + b)], ["KL − K", ([a, b]) => 9 * a + b], ["KK + L", ([a, b]) => 11 * a + b]], B: Letters[] = [["K + L", ([a, b]) => a + b], ["K − L", ([a, b]) => a - b], ["L − K", ([a, b]) => b - a], ["K · L", ([a, b]) => a * b]];
    const p = k.one(A), q = k.one(B), t = [k.int(1, 9), k.int(1, 9)], all = Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9) + 1, (i % 9) + 1]).filter(([a, b]) => a !== b);
    if (t[0] === t[1] || q[1](t) < 1 || all.filter((x) => p[1](x) === p[1](t) && q[1](x) === q[1](t)).length !== 1) return;
    const put = (s: string) => s.replace(/K/g, String(t[0])).replace(/L/g, String(t[1]));
    return k.n("KL ikirəqəmli ədəddir. K və L fərqli rəqəmlərdir. KL neçədir?", t[0] * 10 + t[1], `Yoxlayaq: ${put(p[0])} = ${p[1](t)} və ${put(q[0])} = ${q[1](t)}.`, { v: `${p[0]} = ${p[1](t)}\n${q[0]} = ${q[1](t)}` });
  })] },
];

// ---------- 7. Fakt, yoxsa rəy? ----------
const FACTS = ["Bir həftədə yeddi gün var", "Bakı Azərbaycanın paytaxtıdır", "Hörümçəyin səkkiz ayağı var", "Buz əriyəndə su olur", "Üçbucağın üç bucağı var", "Yarasa məməli heyvandır", "Bir saat 60 dəqiqədir", "Pinqvin quşdur, amma uçmur", "Yer Günəşin ətrafında dolanır", "Arılar bal hazırlayır", "Novruz bayramı yazda qeyd olunur", "Xəzər dünyanın ən böyük gölüdür"];
const VIEWS = ["Bazar həftənin ən gözəl günüdür", "Pişiklər itlərdən şirindir", "Şokoladlı dondurma ən dadlısıdır", "Qışda gəzmək çox darıxdırıcıdır", "Göy rəng yaşıldan yaxşıdır", "Riyaziyyat ən maraqlı fəndir", "Yağışlı hava kədərlidir", "Futbol tennisdən əyləncəlidir", "Nağıllar şeirlərdən maraqlıdır", "Dəniz dağdan gözəldir", "Tut mürəbbəsi baldan dadlıdır", "Bu rəsm çox qəşəngdir"];
const CLAIMS: [string, boolean, string, string][] = [
  ["Bütün quşlar uçur", false, "Pinqvin və dəvəquşu uça bilmir.", "🐦"], ["Bütün kvadratların dörd bucağı var", true, "Hər kvadratın 4 düz bucağı var.", "🟦"], ["Suda yaşayan hər heyvan balıqdır", false, "Delfin suda yaşayır, amma məməlidir.", "🌊"], ["Bəzi göbələklər zəhərlidir", true, "Ona görə tanımadığın göbələyə toxunmamalısan.", "🍄"],
  ["Ağır olan hər şey suda batır", false, "Böyük gəmi çox ağırdır, amma üzür.", "⚓"], ["Hər cüt ədəd 2-yə bölünür", true, "Cüt ədədlər elə 2-yə bölünən ədədlərdir.", "🔢"], ["İki tək ədədin cəmi həmişə cütdür", true, "Məsələn, 3 + 5 = 8, 7 + 9 = 16.", "➕"], ["Böyük heyvan həmişə kiçikdən sürətlidir", false, "Dovşan fildən sürətli qaçır.", "🐘"],
  ["Heç bir ilan ayaqla gəzmir", true, "İlanların ayağı yoxdur, onlar sürünür.", "🐍"], ["Qışda bütün ağaclar yarpağını tökür", false, "Şam və küknar qışda da yaşıldır.", "🍂"], ["Bir ayda həmişə 30 gün olur", false, "Fevralda 28 və ya 29, yanvarda 31 gün var.", "📅"], ["Bəzi günlər həm günəşli, həm də soyuq olur", true, "Qışda günəşli şaxtalı günlər olur.", "🌤️"], ["5-ə bölünən hər ədəd 0 ilə bitir", false, "15 və 25 də 5-ə bölünür, amma 5 ilə bitir.", "🖐️"],
];
const PROOF: [string, string, string, string][] = [
  ["Gecə yağış yağıb", "Bütün küçələr və damlar yaşdır", "Bu gün bazar günüdür", "Çətirim qırmızıdır"], ["Pişik balığı yeyib", "Pişiyin bığında balıq pulu var", "Pişik çox qəşəngdir", "Balıq dənizdə yaşayır"], ["Aysu kitabı axıra qədər oxuyub", "Aysu sonluğu dəqiq danışır", "Kitabın üz qabığı gözəldir", "Aysu kitabxananı sevir"], ["Evdə heç kim yoxdur", "Zəngə heç kim cavab vermir və işıqlar sönülüdür", "Evin damı qırmızıdır", "Ev beşmərtəbədir"],
  ["Bu bitkiyə su lazımdır", "Torpaq quruyub, yarpaqlar sallanıb", "Dibçək yaşıldır", "Bitki pəncərədədir"], ["Tural yarışda birinci olub", "Finiş xəttinin şəklində Tural hamıdan öndədir", "Turalın ayaqqabısı təzədir", "Tural qaçmağı sevir"], ["Bu yumurtadan bu gün cücə çıxacaq", "Qabığı çatlayıb və içindən səs gəlir", "Yumurta ağdır", "Toyuq dən yeyir"], ["Su qaynayır", "Suda qabarcıqlar var və buxar qalxır", "Qazan böyükdür", "Mətbəx təmizdir"],
  ["Çay çox isti idi", "Termometr 85 dərəcə göstərdi", "Fincan göy rəngdədir", "Mən çayı limonla sevirəm"],
];
const IFS: [when: string, is: string, not: string, then: string, no: string, art: string][] = [
  ["yağış yağırsa", "Yağış yağır", "Yağış yağmır", "Ofi çətir götürür", "Ofi çətir götürmür", "☔"], ["bayram günüdürsə", "Bayram günüdür", "Bayram günü deyil", "nənə paxlava bişirir", "Nənə paxlava bişirmir", "🍯"], ["zəng çalınırsa", "Zəng çalınır", "Zəng çalınmır", "uşaqlar həyətə çıxır", "Uşaqlar həyətə çıxmır", "🔔"], ["pişik acdırsa", "Pişik acdır", "Pişik ac deyil", "o, miyoldayır", "O, miyoldamır", "🐱"],
  ["qar yağırsa", "Qar yağır", "Qar yağmır", "biz qar adamı düzəldirik", "Biz qar adamı düzəltmirik", "⛄"], ["işıq qırmızıdırsa", "İşıq qırmızıdır", "İşıq qırmızı deyil", "maşınlar dayanır", "Maşınlar dayanmır", "🚦"], ["Lalə sevinirsə", "Lalə sevinir", "Lalə sevinmir", "o, mahnı oxuyur", "O, mahnı oxumur", "🎤"], ["robotun batareyası boşdursa", "Batareya boşdur", "Batareya boş deyil", "robot yatır", "Robot yatmır", "🤖"],
];
const REASONS: [string, string, string, string][] = [
  ["Velosiped sürəndə dəbilqə taxmaq lazımdır", "yıxılanda başımızı qoruyur", "dəbilqələr rəngli olur", "dostum da taxır"], ["Yatmazdan əvvəl diş yumaq vacibdir", "gecə dişlərdə mikroblar çoxalır", "diş fırçam təzədir", "məcun çilək dadır"], ["Sinfimizə güzgü yox, kitab rəfi almalıyıq", "rəf olsa, hamı hər gün kitab oxuya bilər", "rəf taxtadandır", "mən rəf görmüşəm"], ["Kiçik itə şokolad vermək olmaz", "şokolad itləri zəhərləyir", "şokolad bahadır", "it onsuz da oynayır"],
  ["Suyu boş yerə axıtmamalıyıq", "içməli su azdır və hamıya lazımdır", "su şəffafdır", "kran parıldayır"], ["Ekskursiyaya muzeyə getməliyik", "orada keçdiyimiz mövzunu öz gözümüzlə görərik", "muzeyin qapısı böyükdür", "avtobus sarıdır"], ["Hər gün hərəkət etmək lazımdır", "əzələlər və ürək güclənir", "idman forması gözəldir", "qonşumuz qaçır"], ["Quşlar üçün qışda yem qoymalıyıq", "qar altında yem tapmaq çətindir", "quşlar kiçikdir", "yem torbası yüngüldür"],
  ["Kitabxanada sakit danışmalıyıq", "başqaları oxuyur və diqqəti yayınır", "kitablar çoxdur", "kitabxana köhnədir"], ["Yayda papaq taxmaq yaxşıdır", "başımızı isti günəşdən qoruyur", "papağım göydür", "papaq asılqanda durur"],
];
const STORIES: [string, string, string, string, string][] = [
  ["Nigar qapını açdı. Çətirindən su damcılayırdı.", "Çöldə hava necədir?", "Yağışlı", "Günəşli", "Çətirdəki su yağışdan xəbər verir."], ["Orxan əsnədi, kitabı bağladı və işığı söndürdü.", "Orxan nə edəcək?", "Yatacaq", "Qaçışa gedəcək", "Əsnəmək və işığı söndürmək yatmağa hazırlıqdır."], ["Lalənin tortunda doqquz şam yanırdı. Hamı əl çalırdı.", "Nə baş verir?", "Lalənin ad günüdür", "İşıqlar sönüb", "Tort və şamlar ad gününü bildirir."],
  ["Tural çantasına üzgüçülük eynəyi və dəsmal qoydu.", "Tural hara gedir?", "Hovuza", "Kinoya", "Üzgüçülük eynəyi və dəsmal hovuzda lazım olur."], ["Məstan masanın altına qaçdı. Yerdə qırılmış güldan var idi.", "Məstan niyə gizləndi?", "Güldanı salmışdı", "Yatmaq istəyirdi", "Qırılmış güldan Məstanın günahına işarədir."], ["Zəhra əlini qarnına qoydu və soyuducunu açdı.", "Zəhra nə istəyir?", "Yemək", "Oynamaq", "Soyuducuda yemək axtarırlar."],
  ["Bağda yarpaqlar sarı idi. Uşaqlar təzə dərsliklərini açdı.", "Hansı fəsildir?", "Payız", "Yaz", "Sarı yarpaq və yeni dərs ili payızı göstərir."], ["Murad biletini göstərdi, yerini tapdı. İşıqlar söndü, böyük ekran yandı.", "Murad haradadır?", "Kinoteatrda", "Qatarda", "Bilet, qaranlıq zal və böyük ekran kinodur."], ["Kənanın dizi yaşıl ot ləkəsi idi. Əlində top var idi.", "Kənan nə edirdi?", "Futbol oynayırdı", "Şəkil çəkirdi", "Top və ot ləkəsi oyundan xəbər verir."], ["Aysu pıçıldadı: \"Sakit ol, körpə təzəcə yatdı.\"", "Aysu niyə pıçıldayır?", "Körpəni oyatmamaq üçün", "Səsi batdığı üçün", "Körpənin yatdığını özü deyir."],
];
const COUNTER: [string, string, string, string, string][] = [
  ["Bütün quşlar uçur", "Dəvəquşu", "Qartal", "Sərçə", "Dəvəquşu quşdur, amma uçmur."], ["Dənizdə yaşayan hər heyvan balıqdır", "Delfin", "Akula", "Skumbriya", "Delfin məməlidir, amma dənizdə yaşayır."], ["Bütün meyvələr şirindir", "Limon", "Üzüm", "Armud", "Limon meyvədir, amma turşdur."], ["Bütün ağaclar qışda yarpaqsız qalır", "Şam", "Tut", "Alma ağacı", "Şam ağacı qışda da yaşıldır."],
  ["Hər ayda 31 gün var", "Aprel", "Yanvar", "May", "Aprel ayında 30 gün var."], ["Dörd ayaqlı hər şey heyvandır", "Stol", "İnək", "Pişik", "Stolun dörd ayağı var, amma heyvan deyil."], ["Təkərli hər nəqliyyatın dörd təkəri var", "Velosiped", "Taksi", "Minik maşını", "Velosipedin iki təkəri var."], ["3-ə bölünən hər ədəd təkdir", "12", "9", "15", "12 ədədi 3-ə bölünür, amma cütdür."],
  ["Hər ikirəqəmli ədəd 20-dən böyükdür", "14", "35", "48", "14 ikirəqəmlidir, amma 20-dən kiçikdir."], ["Uçan hər heyvan quşdur", "Yarasa", "Qaranquş", "Göyərçin", "Yarasa uçur, amma məməlidir."], ["Bütün dördbucaqlılar kvadratdır", "Uzun düzbucaqlı", "Şahmat xanası", "Tərəfləri bərabər düzbucaqlı", "Uzun düzbucaqlının tərəfləri bərabər deyil."],
];
const KNOWN: [string, [string, "Doğru" | "Yalan" | "Bilinmir"][]][] = [
  ["Aysunun iki pişiyi var. Biri ağdır.", [["Aysunun heyvanı var", "Doğru"], ["Aysunun yalnız bir pişiyi var", "Yalan"], ["İkinci pişik qaradır", "Bilinmir"]]], ["Tural bazardan 3 alma və 2 armud aldı.", [["Tural 5 meyvə aldı", "Doğru"], ["Armudlar almalardan çoxdur", "Yalan"], ["Almalar qırmızıdır", "Bilinmir"]]], ["Sinifdə 20 uşaq var. Onların 12-si qızdır.", [["Sinifdə 8 oğlan var", "Doğru"], ["Oğlanlar qızlardan çoxdur", "Yalan"], ["Müəllim qadındır", "Bilinmir"]]],
  ["Qatar saat 9-da yola düşdü və 2 saat getdi.", [["Qatar saat 11-də çatdı", "Doğru"], ["Qatar axşam yola düşüb və səhər çatıb", "Yalan"], ["Qatarda 100 nəfər var idi", "Bilinmir"]]], ["Lalə hər çərşənbə rəqsə gedir. Bu gün çərşənbədir.", [["Bu gün Lalənin rəqs günüdür", "Doğru"], ["Lalə heç vaxt rəqs etmir", "Yalan"], ["Lalə ən yaxşı rəqs edəndir", "Bilinmir"]]], ["Qutuda yalnız qırmızı və göy karandaşlar var.", [["Qutuda yaşıl karandaş yoxdur", "Doğru"], ["Qutu boşdur", "Yalan"], ["Göy karandaşlar daha çoxdur", "Bilinmir"]]],
];
const ARGUE: Level[] = [
  { id: "fakt", title: "Fakt, yoxsa rəy?", see: "🔬 💭", tip: "Faktı yoxlamaq olar: saymaq, ölçmək, kitabdan baxmaq. Rəy isə kiminsə düşüncəsidir, başqası razı olmaya bilər. \"Ən gözəl\", \"dadlı\", \"darıxdırıcı\" sözləri rəyə işarədir.", make: (k) => [from1(k, FACTS, (x) => k.c(`"${x}." Bu nədir?`, "Fakt", ["Rəy"], "Bunu yoxlamaq olar, ona görə faktdır.", { v: "🔬 💭" })), from1(k, VIEWS, (x) => k.c(`"${x}." Bu nədir?`, "Rəy", ["Fakt"], "Bu, kiminsə düşüncəsidir. Başqası razı olmaya bilər.", { v: "🔬 💭" }))] },
  { id: "dogru", title: "Doğru, yoxsa yalan?", see: "✅ ❌", tip: "\"Bütün\", \"hər\", \"həmişə\" sözlərinə diqqət et! Bircə uyğun gəlməyən nümunə tapsan, belə fikir yalandır. \"Bəzi\" sözü üçün isə bir uyğun nümunə kifayətdir.", make: (k) => [from1(k, CLAIMS, ([q, yes, e, v]) => k.c(`"${q}." Bu fikir doğrudur?`, yes ? "Doğru" : "Yalan", ["Doğru", "Yalan"], e, { v }))] },
  { id: "reytap", title: "Gizlənən rəy", see: "🔬 🔬 🔬 💭", tip: "Hər cümlə üçün soruş: \"Bunu yoxlaya bilərəm?\" Üçünə \"hə\", birinə \"yox\" deyirsənsə, rəyi tapdın.", make: (k) => [() => { const x = k.one(VIEWS); return k.c("Üç cümlə faktdır, biri rəydir. Rəyi tap.", x, some(k, FACTS, 3), `"${x}" yoxlanmır, bu, düşüncədir.`, { v: "💭" }); }, () => { const x = k.one(FACTS); return k.c("Üç cümlə rəydir, biri faktdır. Faktı tap.", x, some(k, VIEWS, 3), `"${x}": bunu yoxlamaq olar.`, { v: "🔬" }); }] },
  { id: "subut", title: "Sübut axtarırıq", see: "🔎 🐾", tip: "Yaxşı sübut fikirlə birbaşa bağlıdır. Doğru cümlə hələ sübut deyil! Soruş: \"Bu, fikri təsdiqləyir, yoxsa sadəcə maraqlıdır?\"", make: (k) => [from1(k, PROOF, ([q, a, b, c]) => k.c(`"${q}." Bunu hansı daha yaxşı sübut edir?`, a, [b, c], "Qalan cümlələr doğru ola bilər, amma fikri sübut etmir.", { v: "🔎" }))] },
  { id: "eger", title: "Əgər..., onda...", see: "🌧️ → ☔", tip: "Əgər yağış yağırsa, Ofi çətir götürür. Ofi çətir götürməyib? Deməli yağış yağmır. Amma çətir götürübsə, bu hələ yağış demək deyil: bəlkə çətiri dostuna aparır!", make: (k) => [
    from1(k, IFS, ([w, is, , t, no, v]) => k.c(`Əgər ${w}, ${t}. İndi ${is.replace(/^İ/, "i").replace(/^[A-Z](?!alə)/, (c) => c.toLowerCase())}. Deməli...`, cap(t), [no, "Dəqiq bilmək olmur"], "Şərt ödənib, deməli nəticə də olacaq.", { v })),
    from1(k, IFS, ([w, is, not, t, no, v]) => k.c(`Əgər ${w}, ${t}. Ofi görür: "${no}." Deməli...`, not, [is, "Dəqiq bilmək olmur"], "Şərt ödənsəydi, nəticə də olardı. Nəticə yoxdur, deməli şərt də yoxdur.", { v })),
    from1(k, IFS, ([w, is, not, t, , v]) => k.c(`Əgər ${w}, ${t}. Ofi görür: "${cap(t)}." Deməli...`, "Dəqiq bilmək olmur", [is, not], "Bunun başqa səbəbi də ola bilər.", { v }))] },
  { id: "cunki", title: "Çünki...", see: "💬 → 💡", tip: "Güclü səbəb fikrin niyə düzgün olduğunu izah edir. \"Dostum da belə edir\" və ya \"rəngi gözəldir\" zəif səbəbdir.", make: (k) => [from1(k, REASONS, ([q, a, b, c]) => k.c(`${q}, çünki... Ən güclü səbəbi seç.`, a, [b, c], "Bu səbəb faydanı izah edir. Qalanları fikrə kömək etmir.", { v: "💡" }))] },
  { id: "setir", title: "Sətirlərin arasında", see: "👀 + 🧠", tip: "Mətndə hər şey yazılmır. İpuclarını topla və özün nəticə çıxar. Hər nəticə üçün mətndən bir işarə göstər.", make: (k) => [() => { const s = k.one(STORIES); return k.c(`${s[0]} ${s[1]}`, s[2], [s[3], "Mətndən heç nə bilinmir"], s[4], { v: "🕵️" }); }] },
  { id: "numune", title: "Bir nümunə bəsdir", see: "🐧 ⚡", tip: "\"Bütün quşlar uçur\" fikrini bir pinqvin yıxır! Elə nümunə axtar ki, birinci hissəyə uyğun olsun, ikinciyə isə yox.", make: (k) => [from1(k, COUNTER, ([q, a, b, c, e]) => k.c(`"${q}." Bu fikrin yalan olduğunu hansı nümunə göstərir?`, a, [b, c], e, { v: "⚡" }))] },
  { id: "bilinmir", title: "Doğru, yalan, bilinmir", see: "✅ ❌ 🤷", tip: "Yalnız mətndə yazılana inan. Mətn təsdiq edirsə, doğrudur. Mətnə ziddirsə, yalandır. Mətndə bu haqda heç nə yoxdursa, bilinmir.", make: (k) => [0, 1, 2].map((i) => from1(k, KNOWN, ([t, l]) => k.c(`${t} Fikir: "${l[i][0]}."`, l[i][1], ["Doğru", "Yalan", "Bilinmir"], l[i][1] === "Bilinmir" ? "Mətndə bu haqda heç nə deyilmir." : l[i][1] === "Doğru" ? "Bu, mətndən aydın olur." : "Bu, mətnə ziddir.", { v: "📖" }))) },
  { id: "arasdirma", title: "Böyük araşdırma", see: "🕵️ 👣 🧣", tip: "Hər ipucu ilə şübhəlilərin siyahısını qısalt. Uyğun gəlməyənin üstündən xətt çək. Axırda bir nəfər qalmalıdır.", make: (k) => [() => until(() => {
    const who = some(k, NAMES, 4), pets = [["pişik", "🐱"], ["it", "🐶"], ["tutuquşu", "🦜"]], cols = [["qırmızı", "🔴"], ["göy", "🔵"], ["sarı", "🟡"]];
    type P = { p: number; c: number; s: number };
    const ps = until(() => { const l: P[] = who.map(() => ({ p: k.int(0, 2), c: k.int(0, 2), s: k.int(32, 35) })); return new Set(l.map((x) => JSON.stringify(x))).size === 4 && l; }), t = k.one(ps);
    const pool: Clue<P>[] = [...pets.map((x, i): Clue<P> => [`Yerdə ${x[0]} tükü var.`.replace("tutuquşu tükü", "tutuquşu lələyi"), (y) => y.p === i]), ...cols.map((x, i): Clue<P> => [`Şərfi ${x[0]} deyil.`, (y) => y.c !== i]), ...cols.map((x, i): Clue<P> => [`Şərfindən ${x[0]} sap qalıb.`, (y) => y.c === i]), ["İz 34 ölçüdən kiçikdir.", (y) => y.s < 34], ["İz 33 ölçüdən böyükdür.", (y) => y.s > 33]];
    const text = clues(k, ps, t, pool, 3, 3);
    return !!text && k.c(`Xəzinə xəritəsini kim götürüb? ${text}`, who[ps.indexOf(t)], who, `Bütün ipuclarına yalnız ${who[ps.indexOf(t)]} uyğundur.`, { v: ["Ad 🧣 👟 🐾", ...ps.map((x, i) => `${who[i]} ${cols[x.c][1]} ${x.s} ${pets[x.p][1]}`)].join("\n") });
  })] },
];

// ---------- 8. Tərəzilər ----------
const SCALES: Level[] = [
  { id: "taraz", title: "Tarazlıq", see: "{ceki_cr0_3_e_8}", tip: "Tərəzi düzdürsə, sol və sağ bərabərdir. Solda dairə və 3 kq, sağda 8 kq var. Deməli dairə 8 − 3 = 5 kq-dır.", make: (k) => [() => {
    const [a] = things(k, 1), x = k.int(3, 40), p = k.int(4, 30), l = k.r.shuffle([a, String(p)]);
    return k.n(`${cap(named(a))} neçə kiloqramdır?`, x, `${x + p} − ${p} = ${x}.`, { v: k.flip() ? scale(...l, "e", x + p) : scale(x + p, "e", ...l) });
  }] },
  { id: "eyni", title: "Əkiz fiqurlar", see: "{ceki_cr0_cr0_2_e_12}", tip: "Əvvəl tək qalan daşı götür: 12 − 2 = 10. İki eyni dairə 10 kq-dırsa, biri 5 kq-dır.", make: (k) => [() => {
    const [a] = things(k, 1), m = k.int(2, 3), x = k.int(3, 12), p = k.int(0, 1) * k.int(2, 9), twins = Array<string>(m).fill(a);
    return k.n(`Eyni fiqurların çəkisi də eynidir. Bir ${low(a)} neçə kiloqramdır?`, x, p ? `${m * x + p} − ${p} = ${m * x}, ${m * x} : ${m} = ${x}.` : `${m * x} : ${m} = ${x}.`, { v: scale(...twins, ...(p ? [p] : []), "e", m * x + p) });
  }] },
  { id: "agir", title: "Kim daha ağırdır?", see: "{ceki_cr0_h_sb0}", tip: "Ağır tərəf aşağı düşür. Burada dairə kvadratdan ağırdır. İki tərəzini müqayisə et və zəncir qur: ən ağır, orta, ən yüngül.", make: (k) => [() => {
    const l = things(k, 3), light = k.flip(), v = k.r.shuffle([scale(l[0], "h", l[1]), scale(l[1], "h", l[2])]);
    return k.c(`Ən ${light ? "yüngül" : "ağır"} fiqur hansıdır?`, row(l[light ? 2 : 0]), l.map((x) => row(x)), `Ağırdan yüngülə: ${l.map(named).join(", ")}.`, { v: v.join(" ") });
  }, () => {
    const l = things(k, 4), v = k.r.shuffle([scale(l[0], "h", l[1]), scale(l[1], "h", l[2]), scale(l[2], "h", l[3])]);
    return k.c("Üç tərəziyə bax. Hansı fiqur ağırlığına görə ikincidir?", row(l[1]), l.map((x) => row(x)), `Ağırdan yüngülə: ${l.map(named).join(", ")}.`, { v: v.join(" ") });
  }] },
  { id: "evez", title: "Əvəz et", see: "{ceki_uy0_e_cr0_cr0}", tip: "Bir ulduz iki dairəyə bərabərdirsə, hər ulduzun yerinə iki dairə qoya bilərsən. Üç ulduz: 3 · 2 = 6 dairə.", make: (k) => [() => {
    const [a, b] = things(k, 2), m = k.int(2, 4), n = k.int(2, 5), p = k.int(0, 3);
    return k.n(`${n} dənə ${low(a)}${p ? ` və ${p} dənə ${low(b)}` : ""} neçə ${low(b)} ilə tarazlaşar?`, m * n + p, `Hər ${low(a)} ${m} dənə ${low(b)} edir: ${n} · ${m}${p ? ` + ${p}` : ""} = ${m * n + p}.`, { v: scale(a, "e", ...Array<string>(m).fill(b)) });
  }] },
  { id: "ikiterezi", title: "İki tərəzi", see: "{ceki_cr0_cr0_e_10} {ceki_cr0_sb0_e_12}", tip: "Birinci tərəzi dairəni verir: 10 : 2 = 5. İkinci tərəzidə dairənin yerinə 5 yaz: 5 və kvadrat 12-dir, deməli kvadrat 7 kq-dır.", make: (k) => [() => {
    const [a, b] = things(k, 2), x = k.int(3, 12), y = k.int(2, 15);
    return k.n(`${cap(named(b))} neçə kiloqramdır?`, y, `Bir ${low(a)}: ${2 * x} : 2 = ${x}. Bir ${low(b)}: ${x + y} − ${x} = ${y}.`, { v: `${scale(a, a, "e", 2 * x)} ${scale(a, b, "e", x + y)}` });
  }, () => {
    const [a, b] = things(k, 2), x = k.int(3, 9), y = k.int(2, 9);
    return k.n(`${cap(named(b))} neçə kiloqramdır?`, y, `Bir ${low(a)}: ${2 * x} : 2 = ${x}. İki ${low(b)}: ${x + 2 * y} − ${x} = ${2 * y}. Biri: ${y}.`, { v: `${scale(a, a, "e", 2 * x)} ${scale(a, b, b, "e", x + 2 * y)}` });
  }] },
  { id: "gotur", title: "Hər iki tərəfdən götür", see: "{ceki_cr0_cr0_3_e_cr0_8}", tip: "Hər iki tərəfdən eyni şeyi götürsən, tərəzi düz qalır. Bir dairə götür: solda dairə və 3, sağda 8 qalır. Dairə 5 kq-dır.", make: (k) => [() => {
    const [a] = things(k, 1), n = k.int(1, 2), d = k.int(1, 2), x = k.int(2, 9), p = k.int(1, 9), t = (m: number) => Array<string>(m).fill(a);
    return k.n(`Bir ${low(a)} neçə kiloqramdır?`, x, `Hər tərəfdən ${n} dənə ${low(a)} götür. Qalır: ${d === 2 ? `iki ${low(a)}` : low(a)} və ${p} = ${d * x + p}. ${d === 2 ? `İkisi ${2 * x}, biri ${x}.` : `${x + p} − ${p} = ${x}.`}`, { v: scale(...t(n + d), p, "e", ...t(n), d * x + p) });
  }] },
  { id: "zencirceki", title: "Çəki zənciri", see: "{ceki_uy0_e_hp0_hp0} {ceki_hp0_e_cr0_cr0_cr0}", tip: "Bir ulduz 2 ürəkdir, bir ürək 3 dairədir. Deməli bir ulduz 2 · 3 = 6 dairədir. Zəncirlə get, halqa ötürmə!", make: (k) => [() => {
    const [a, b, c] = things(k, 3), m = k.int(2, 3), n = k.int(2, 4), t = k.int(1, 3);
    return k.n(`${t} dənə ${low(a)} neçə ${low(c)} ilə tarazlaşar?`, t * m * n, `Bir ${low(a)}: ${m} · ${n} = ${m * n} ${low(c)}.${t > 1 ? ` ${t} dənəsi: ${t} · ${m * n} = ${t * m * n}.` : ""}`, { v: `${scale(a, "e", ...Array<string>(m).fill(b))} ${scale(b, "e", ...Array<string>(n).fill(c))}` });
  }] },
  { id: "ikisirr", title: "İki sirli çəki", see: "{ceki_cr0_e_sb0_4} {ceki_cr0_sb0_e_14}", tip: "Dairə kvadratdan 4 kq ağırdır, birlikdə 14 kq-dırlar. Artıq 4 kq-ı götür: 10 qalır, bu iki kvadratdır. Kvadrat 5, dairə 9 kq-dır.", make: (k) => [() => {
    const [a, b] = things(k, 2), y = k.int(2, 12), d = k.int(1, 9), big = k.flip();
    return k.n(`${cap(named(big ? a : b))} neçə kiloqramdır?`, big ? y + d : y, `${2 * y + d} − ${d} = ${2 * y}, ${2 * y} : 2 = ${y}. ${cap(low(b))} ${y}, ${low(a)} ${y + d} kq.`, { v: `${scale(a, "e", b, d)} ${scale(a, b, "e", 2 * y + d)}` });
  }] },
  { id: "sikke", title: "Saxta sikkə", see: "{ceki_1_h_2}", tip: "Saxta sikkə yüngüldür, ona görə onun olduğu tərəf qalxır. Tərəzi düzdürsə, bu sikkələrin hamısı əsldir, saxta kənardadır!", make: (k) => [() => {
    const n = [1, 2, 3, 4, 5, 6], fake = k.int(1, 6), v = until(() => { const w = [some(k, n, 4), some(k, n, 4)].map((x) => (x.indexOf(fake) >= 0 && x.indexOf(fake) < 2 ? [...x.slice(2), ...x.slice(0, 2)] : x)), ok = (f: number) => w.every((x) => { const [l, r] = [x.slice(0, 2), x.slice(2)]; return x.includes(fake) ? r.includes(f) && !l.includes(f) : !x.includes(f); }); return n.filter(ok).length === 1 && w; });
    return k.c("6 sikkədən biri saxtadır və yüngüldür. İki çəkiyə bax: saxta hansıdır?", `${nTh(fake)} sikkə`, some(k, n.filter((x) => x !== fake), 3).map((x) => `${nTh(x)} sikkə`), `Yüngül tərəfdə olan və ya heç çəkilməyən sikkələri tut. Hər iki çəkiyə yalnız ${nTh(fake)} uyğundur.`, { v: v.map((x) => scale(...x.slice(0, 2), x.includes(fake) ? "h" : "e", ...x.slice(2))).join(" ") });
  }, () => {
    const stones = [1, 2, 4, 8, 16], t = k.int(5, 30), mine = [...stones].reverse().filter((s) => t & s), say = (x: number) => [...stones].reverse().filter((s) => x & s).join(" + ");
    return k.c(`Hər daşdan yalnız biri var: 1, 2, 4, 8 və 16 kq. ${t} kq-lıq yükü hansı daşlarla çəkmək olar?`, say(t), some(k, [t - 2, t - 1, t + 1, t ^ 4, t ^ 8].filter((x) => x > 0 && x < 32 && x !== t), 3).map(say), `${mine.join(" + ")} = ${t}.`, { v: "⚖️" });
  }] },
  { id: "boyukterezi", title: "Üç sirli fiqur", see: "{ceki_sb0_e_cr0_cr0} {ceki_ty0_e_sb0_cr0} {ceki_cr0_ty0_e_16}", tip: "Hər şeyi dairə ilə yaz: kvadrat 2 dairə, üçbucaq 3 dairədir. Dairə və üçbucaq 4 dairə edir, bu 16 kq-dır. Dairə 4 kq-dır!", make: (k) => [() => {
    const [a, b, c] = things(k, 3), x = k.int(2, 9), m = k.int(2, 3), j = k.int(1, 2), T = m + j, last = k.int(0, 2), total = (1 + T) * x, t = (n: number) => Array<string>(n).fill(a), ans = [x, m * x, T * x][last];
    return k.n(`${cap(named([a, b, c][last]))} neçə kiloqramdır?`, ans, `${cap(low(b))} ${m}, ${low(c)} ${T} dənə ${low(a)} qədərdir. ${1 + T} dənə ${low(a)} ${total} kq-dır, biri ${x} kq.${last ? ` Cavab: ${last === 1 ? m : T} · ${x} = ${ans}.` : ""}`, { v: `${scale(b, "e", ...t(m))} ${scale(c, "e", b, ...t(j))} ${scale(a, c, "e", total)}` });
  }] },
];

// ---------- 9. Kublar və şəbəkələr ----------
/** Towers that never hide each other: heights do not grow towards the front */
const towers = (k: Kit, rows: number, cols: number, max: number, least: number) => until(() => { const h: number[][] = []; for (let y = 0; y < rows; y++) { h.push([]); for (let x = 0; x < cols; x++) h[y].push(k.int(0, Math.min(max, y ? h[y - 1][x] : max, x ? h[y][x - 1] : max))); } const l = h.flat(); return h[0][0] === max && l.filter(Boolean).length >= least && new Set(l).size > 1 && h; });
const cubes = (h: number[][]) => `{kublar_${h.map((r) => r.join("")).join("_")}}`, plan = (h: number[][]) => `{kv_${h[0].length}_${h.map((r) => r.join("")).join("")}}`;
const CELLS = [..."abcde"].flatMap((c) => [1, 2, 3, 4, 5].map((y) => c + y)), steps = (a: string, b: string) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(Number(a[1]) - Number(b[1]));
/** All ways to fill a 4 × 4 square with every number once in each row and column */
const LATIN = (() => { const rows: string[] = []; for (const a of "1234") for (const b of "1234") for (const c of "1234") for (const d of "1234") if (new Set([a, b, c, d]).size === 4) rows.push(a + b + c + d); const fits = (x: string, y: string) => [...x].every((c, i) => c !== y[i]), out: string[] = []; for (const a of rows) for (const b of rows) if (fits(a, b)) for (const c of rows) if (fits(a, c) && fits(b, c)) for (const d of rows) if (fits(a, d) && fits(b, d) && fits(c, d)) out.push(a + b + c + d); return out; })();
const CUBES: Level[] = [
  { id: "kubsay", title: "Kubları say", see: "{kublar_22_10}", tip: "Kubları qüllə-qüllə say. Arxada iki qüllə var, hər biri 2 kub. Öndə bir kub. Cəmi 2 + 2 + 1 = 5. Üst kubun altında da kub var, unutma!", make: (k) => [() => {
    const h = towers(k, 2, k.int(2, 3), k.int(2, 3), 3), l = h.flat().filter(Boolean); return k.n("Burada cəmi neçə kub var?", sumOf(l), `Qüllələr: ${l.join(" + ")} = ${sumOf(l)}.`, { v: cubes(h) });
  }] },
  { id: "gizlikub", title: "Gizlənən kublar", see: "{kublar_321_210_100}", tip: "Hündür qüllələrin altındakı kublar görünmür. Hər qüllənin üstünə bax və hündürlüyünü tap: 3 + 2 + 1 + 2 + 1 + 1 = 10.", make: (k) => [() => {
    const h = towers(k, 3, 3, 3, 5), l = h.flat().filter(Boolean); return k.n("Gizli kubları da say. Cəmi neçə kub var?", sumOf(l), `Qüllələrin hündürlüyü: ${l.join(" + ")} = ${sumOf(l)}.`, { v: cubes(h) });
  }] },
  { id: "xerite", title: "Xəritədə axtarış", see: "{xerite_b2_uy0_d4_hr0}", tip: "Əvvəl aşağıdakı hərfi, sonra soldakı ədədi oxu. Ulduz B2 xanasında, ürək D4 xanasındadır.", make: (k) => [() => {
    const t = things(k, 4), c = some(k, CELLS, 4), i = k.int(0, 3), v = `{xerite_${t.map((x, j) => `${c[j]}_${x}`).join("_")}}`, at = c[i].toUpperCase();
    if (k.flip()) return k.c(`${at} xanasında hansı fiqur gizlənib?`, row(t[i]), t.map((x) => row(x)), `${at[0]} sütunu ilə ${at[1]} sətri kəsişən yerə bax.`, { v });
    const swap = `${"ABCDE"[Number(at[1]) - 1]}${"ABCDE".indexOf(at[0]) + 1}`;
    return k.c(`${cap(named(t[i]))} hansı xanadadır?`, at, [swap, ...c.map((x) => x.toUpperCase())].filter((x) => x !== at).slice(0, 3), `Hərf: ${at[0]}, ədəd: ${at[1]}.`, { v });
  }] },
  { id: "robotyol", title: "Robotun yolu", see: "{xerite_b2_ap0}\n⬆️ 2, ➡️ 1", tip: "Robot B2 xanasındadır. İki xana yuxarı: B4. Bir xana sağa: C4. Hər addımda barmağını xəritədə gəzdir.", make: (k) => [() => until(() => {
    const s = k.one(CELLS), mv = Array.from({ length: k.int(3, 4) }, () => [k.int(0, 3), k.int(1, 3)]), way = [s];
    for (const [i, d] of mv) { const [x, y] = ["abcde".indexOf(way.at(-1)![0]) + [0, 1, 0, -1][i] * d, Number(way.at(-1)![1]) + [1, 0, -1, 0][i] * d]; if (x < 0 || x > 4 || y < 1 || y > 5) return; way.push("abcde"[x] + y); }
    if (mv.some((m, i) => i && m[0] % 2 === mv[i - 1][0] % 2) || new Set(way).size < way.length) return;
    const end = way.at(-1)!, near = CELLS.filter((c) => c !== end && steps(c, end) <= 2);
    return k.c("Robot ulduzdan yola çıxır. Hansı xanaya çatacaq?", end.toUpperCase(), some(k, near, 3).map((x) => x.toUpperCase()), `Yol: ${way.map((x) => x.toUpperCase()).join(" → ")}.`, { v: `{xerite_${s}_uy0}\n🤖 ${mv.map(([i, d]) => `${["⬆️", "➡️", "⬇️", "⬅️"][i]} ${d}`).join(", ")}` });
  })] },
  { id: "plan", title: "Quş baxışı", see: "{kublar_32_10} → {kv_2_3210}", tip: "Quş yuxarıdan yalnız xanalar görür. Planda hər xanada qüllənin hündürlüyü yazılır. Qüllələrin sayını və hündürlüyünü bir-bir tutuşdur.", make: (k) => [() => until(() => {
    const h = towers(k, 2, k.int(2, 3), 3, 3), key = (x: number[][]) => [...x.flat()].sort().join(""), bad = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const c = h.map((r) => [...r]), y = k.int(0, 1), x = k.int(0, h[0].length - 1); c[y][x] = Math.max(0, Math.min(4, c[y][x] + k.one([-1, 1]))); return c; }), seen = new Set([key(h)]), w = bad.filter((b) => !seen.has(key(b)) && seen.add(key(b)));
    return w.length > 2 && k.c("Bu tikilinin planı hansıdır? Ədəd qüllənin hündürlüyüdür.", plan(h), w.slice(0, 3).map(plan), `Qüllələr arxadan önə: ${h.map((r) => r.join(", ")).join("; ")}. Boş xanada kub yoxdur.`, { v: cubes(h) });
  })] },
  { id: "tamamla", title: "Böyük kubu tamamla", see: "{kublar_22_21}", tip: "2 · 2 · 2 ölçülü kubda 8 kiçik kub olur. Burada 7 kub var. Çatışmayan: 8 − 7 = 1.", make: (k) => [() => {
    const [r, c, z] = k.one([[2, 2, 2], [2, 3, 2], [3, 3, 2], [2, 2, 3], [2, 3, 3], [3, 3, 3]]), h = towers(k, r, c, z, r * c - 1), s = sumOf(h.flat()), v = r * c * z;
    return k.n(`Bu tikilini eni ${c}, uzunluğu ${r}, hündürlüyü ${z} kub olan tam qutuya çevir. Neçə kub çatmır?`, v - s, `Tam qutu: ${r} · ${c} · ${z} = ${v}. İndi ${s} kub var. ${v} − ${s} = ${v - s}.`, { v: cubes(h) });
  }] },
  { id: "zer", title: "Zərin sirri", see: "{zer_5} ⬇️ {zer_2}", tip: "Zərin sirri budur: qarşı-qarşıya duran üzlərin cəmi həmişə 7-dir. Üstdə 5 görünürsə, altda 2 var.", make: (k) => [() => {
    const d = Array.from({ length: k.int(2, 3) }, () => k.int(1, 6)), s = sumOf(d); return k.n("Zərlərin altındakı xalların cəmi neçədir?", d.length * 7 - s, `Altda: ${d.map((x) => 7 - x).join(" + ")} = ${d.length * 7 - s}.`, { v: d.map((x) => `{zer_${x}}`).join(" ") });
  }, () => {
    const t = k.int(1, 6), n = k.int(2, 3); return k.n(`${n} zər üst-üstə qoyulub. Ən üstdə ${t} xal görünür. Zərlərin gizli qalan üst və alt üzlərindəki xalların cəmi neçədir?`, 7 * n - t, `${n} zərin üst və alt üzləri cəmi ${n} · 7 = ${7 * n}. Görünən ${t} xalı çıx: ${7 * n - t}.`, { v: `{zer_${t}}` });
  }] },
  { id: "enqisa", title: "Ən qısa yol", see: "{xerite_a1_uy0_c4_hr0}", tip: "Xəritədə yalnız yan və yuxarı-aşağı gedirik, çəpinə yox. Ulduzdan ürəyə 2 xana sağa, 3 xana yuxarı: cəmi 5 addım.", make: (k) => [() => {
    const [a, b, c] = until(() => { const l = some(k, CELLS, 3); return steps(l[0], l[1]) > 1 && steps(l[1], l[2]) > 1 && l; }), x = steps(a, b), y = steps(b, c);
    return k.n("Ulduzdan çıx, əvvəl ürəyə, sonra romba get. Ən azı neçə addım lazımdır? Çəpinə getmək olmaz.", x + y, `Ürəyə ${x}, sonra romba ${y} addım: ${x} + ${y} = ${x + y}.`, { v: `{xerite_${a}_uy0_${b}_hr0_${c}_db0}` });
  }] },
  { id: "kvadrat", title: "Rəngli sudoku", see: "{kv_4_1234341221434321}", tip: "Hər sətirdə və hər sütunda 1, 2, 3, 4 yalnız bir dəfə yazılır. Üç ədədi məlum olan sətir və ya sütundan başla.", make: (k) => [() => until(() => {
    const full = k.one(LATIN), at = k.int(0, 15), gaps = new Set(some(k, Array.from({ length: 16 }, (_, i) => i), 8)); gaps.add(at);
    const shown = [...full].map((c, i) => (i === at ? "q" : gaps.has(i) ? "0" : c)), fit = LATIN.filter((l) => shown.every((c, i) => c === "q" || c === "0" || c === l[i]));
    const around = new Set([...full].filter((_, i) => i !== at && !gaps.has(i) && (i % 4 === at % 4 || Math.floor(i / 4) === Math.floor(at / 4))));
    return new Set(fit.map((l) => l[at])).size === 1 && around.size < 3 && k.c("Hər sətirdə və sütunda 1, 2, 3, 4 bir dəfə olmalıdır. Sual xanasında hansı ədəd var?", full[at], ["1", "2", "3", "4"], `Tam kvadrat: ${[0, 4, 8, 12].map((i) => full.slice(i, i + 4)).join(", ")}.`, { v: `{kv_4_${shown.join("")}}` });
  })] },
  { id: "piramida", title: "Ədəd piramidası", see: "{daslar_21_12_9_5_7_2}", tip: "Hər daş altındakı iki daşın cəmidir: 5 + 7 = 12, 7 + 2 = 9, 12 + 9 = 21. Aşağı düşəndə isə çıxırıq: 12 − 5 = 7.", make: (k) => [() => {
    const [c, d, e] = [k.int(2, 15), k.int(2, 15), k.int(2, 15)], a = c + d, b = d + e, t = a + b;
    const [cells, ans, why] = k.one([[["q", 0, 0, c, d, e], t, `${c} + ${d} = ${a}, ${d} + ${e} = ${b}, ${a} + ${b} = ${t}`], [["q", a, 0, c, 0, e], t, `${a} − ${c} = ${d}, ${d} + ${e} = ${b}, ${a} + ${b} = ${t}`], [[t, a, 0, c, 0, "q"], e, `${t} − ${a} = ${b}, ${a} − ${c} = ${d}, ${b} − ${d} = ${e}`], [[t, 0, b, "q", 0, e], c, `${t} − ${b} = ${a}, ${b} − ${e} = ${d}, ${a} − ${d} = ${c}`], [[t, 0, 0, c, "q", e], d, `Ortadakı daş iki dəfə sayılır: ${t} − ${c} − ${e} = ${2 * d}, ${2 * d} : 2 = ${d}`]] as [(string | number)[], number, string][]);
    return k.n("Hər daş altındakı iki daşın cəmidir. Sual işarəsinin yerində nə olmalıdır?", ans, `${why}.`, { v: `{daslar_${cells.join("_")}}` });
  }] },
];

// ---------- 10. Söz tapmacaları ----------
const JUMBLE: [string, string[]][] = [["heyvan", ["balıq", "inək", "qoyun", "keçi", "ilan", "siçan", "dovşan", "ördək", "toyuq", "ayı", "şir"]], ["meyvə", ["armud", "gilas", "heyva", "ərik", "limon", "nar"]], ["məktəb", ["kitab", "lövhə", "məktub", "sinif", "dəftər", "qələm"]]];
const HIDDEN = [["kitabxana", "kitab"], ["qaranquş", "quş"], ["gündüz", "düz"], ["yaylaq", "yay"], ["qarpız", "qar"], ["almaz", "alma"], ["qazan", "qaz"], ["qışlaq", "qış"], ["çaydan", "çay"], ["daşqın", "daş"], ["atlas", "at"], ["balqabaq", "bal"], ["dəmiryolu", "yol"], ["narıncı", "nar"]];
const SWAP: [string, string, string, string][] = [["qar", "suda üzən, uzunboyun quş", "qaz", "dar"], ["daş", "gözün üstündə olur", "qaş", "yaş"], ["gül", "oddan sonra qalır", "kül", "göl"], ["buz", "yeməyə dad verir", "duz", "bız"], ["top", "balıqçı onunla balıq tutur", "tor", "toz"], ["nar", "qışda göydən yağır", "qar", "dar"], ["fil", "ağzımızın içindədir", "dil", "pil"], ["at", "inək onu yeyir", "ot", "ad"], ["qız", "ən soyuq fəsildir", "qış", "qıf"], ["bal", "bağban onunla torpaq qazır", "bel", "bol"], ["kol", "bədən üzvüdür, əl onun ucundadır", "qol", "yol"], ["diz", "əyri sözünün əksidir", "düz", "duz"]];
const RIDDLES: [string, string, string, string, string][] = [
  ["Yerə düşür, səsi çıxmır. Ağdır, amma pambıq deyil. İsti görəndə ağlayır.", "Qar", "Daş", "Yarpaq", "Qar isti olanda əriyib su olur."], ["Dili yoxdur, amma hamıya nağıl danışır.", "Kitab", "Radio", "Tutuquşu", "Kitabda nağıllar yazılıb."], ["Dişləri çoxdur, heç nə yemir. Saçlarla dostdur.", "Daraq", "Mişar", "Timsah", "Darağın dişləri ilə saç darayırıq."], ["İki əli var, barmağı yoxdur. Gecə-gündüz gedir, yerindən tərpənmir.", "Saat", "Robot", "Çay", "Saatın əlləri əqrəblərdir."],
  ["Mən gedirəm, o da gedir. Dayanıram, dayanır. Qaranlıqda isə itir.", "Kölgə", "Velosiped", "Qatar", "Kölgə üçün işıq lazımdır."], ["Nə qədər çox götürsən, o qədər böyüyür.", "Çuxur", "Alma səbəti", "Xəmir", "Çuxurdan torpaq götürdükcə o böyüyür."], ["Üstündə şəhər var, ev yoxdur. Dəniz var, su yoxdur.", "Xəritə", "Ada", "Akvarium", "Xəritədə şəhərlər və dənizlər çəkilib."], ["Səndədir, amma onu başqaları səndən çox işlədir.", "Adın", "Burnun", "Çantan", "Adını ən çox başqaları deyir."],
  ["Qanadı var, quş deyil. Yaz gələndə gülləri gəzir, əvvəllər isə sürünürdü.", "Kəpənək", "Təyyarə", "Külək", "Kəpənək əvvəl tırtıl olur."], ["Yaş olduqca səni qurudur.", "Dəsmal", "Çətir", "Yağış", "Dəsmal suyu özünə çəkir."], ["Evi belindədir, heç yerə tələsmir.", "Tısbağa", "Dovşan", "Quş", "Tısbağa çanağını özü ilə gəzdirir."], ["Boynu var, başı yoxdur. İçi doludur, ağzı bağlıdır.", "Butulka", "Zürafə", "Çanta", "Butulkanın boğazına boyun deyirik."],
];
const SYLLABLES = ["kə-pə-nək", "te-le-fon", "kom-pü-ter", "ve-lo-si-ped", "qa-ran-quş", "gü-nə-ba-xan", "ba-dım-can", "mü-əl-lim", "təy-ya-rə", "xə-ri-tə", "ki-tab-xa-na", "A-zər-bay-can", "çi-yə-lək", "o-yun-caq", "də-niz-çi", "po-mi-dor"];
const BACK = ["balıq", "qələm", "dəniz", "günəş", "çanta", "robot", "limon", "zürafə", "bulud", "pəncərə", "armud", "meydan", "çiçək", "dəftər"];
const BOTH_WAYS = ["ana", "ata", "səs", "kök", "qabaq", "kəpək", "küçük", "qazaq", "kələk"], ONE_WAY = ["baba", "nənə", "alma", "anar", "kitab", "papaq", "çörək", "kömək", "qapaq", "bəbək", "kürək", "çiçək"];
const SHELF = ["alma", "armud", "ayı", "bal", "balıq", "bulud", "cücə", "çanta", "çiçək", "dəniz", "dovşan", "ev", "əl", "fil", "gül", "günəş", "heyva", "xoruz", "inək", "it", "kitab", "kölgə", "qar", "qələm", "limon", "lalə", "maşın", "nar", "ox", "ördək", "pişik", "robot", "saat", "siçan", "şir", "top", "toyuq", "ulduz", "üzüm", "vağzal", "yarpaq", "zürafə"];
const place = (w: string) => [...up(w)].map((c) => String(ABC.indexOf(c)).padStart(2, "0")).join(""), byABC = (l: string[]) => [...l].sort((a, b) => (place(a) < place(b) ? -1 : 1));
const HALVES: [string, string][] = [["kitab", "xana"], ["ayaq", "qabı"], ["bal", "qabaq"], ["günə", "baxan"], ["qaran", "quş"], ["dəmir", "yolu"], ["ağac", "dələn"], ["tıs", "bağa"]];
const mix = (k: Kit, w: string) => until(() => { const s = up(k.r.shuffle([...w]).join("")); return s !== up(w) && s; });
const WORDS: Level[] = [
  { id: "anaqram", title: "Qarışıq hərflər", see: "Q I L A B → BALIQ", tip: "Əvvəl saitləri tap: A, I. Söz çox vaxt samitlə başlayır. Bir neçə başlanğıc sına: QA..., LA..., BA... BALIQ!", make: (k) => [() => {
    const [kind, words] = k.one(JUMBLE.slice(0, 2)), w = k.one(words); return k.o(`Hərfləri düz, ${kind} adı alınsın.`, [...up(w)], `Bu, ${w} sözüdür.`);
  }] },
  { id: "gizlisoz", title: "Söz içində söz", see: "QARPIZ → QAR", tip: "Uzun sözü hissə-hissə oxu. QARPIZ sözünün əvvəlində QAR gizlənib. Bəzən gizli söz ortada və ya axırda olur.", make: (k) => [() => {
    const [w, h] = k.one(HIDDEN), bad = [...new Set(HIDDEN.map((x) => x[1]))].filter((x) => !w.includes(x)); return k.c(`"${cap(w)}" sözünün içində hansı söz gizlənib?`, h, some(k, bad, 3), `${up(w).replace(up(h), ` ${up(h)} `).trim()}: burada "${h}" var.`, { v: "🔍" });
  }] },
  { id: "birherf", title: "Bir hərfi dəyiş", see: "QAR → QAZ", tip: "Yalnız bir hərf dəyişir, qalanları yerində qalır. Hər hərfin yerinə başqasını sına və ipucuna uyğun sözü tap.", make: (k) => [from1(k, SWAP, ([w, clue, a, b]) => k.c(`"${up(w)}" sözündə bir hərfi dəyiş. İpucu: ${clue}.`, a, [b, ...some(k, SWAP.map((x) => x[2]).filter((x) => x !== a && x !== b), 2)], `${up(w)} → ${up(a)}.`, { v: up(w) }))] },
  { id: "tapmaca", title: "Tapmacalar", see: "❓ 🤔 💡", tip: "Tapmacadakı sözləri həmişə hərfi mənada anlama! Saatın \"əli\" əqrəbdir, darağın \"dişi\" var. Cavabı tapmacanın hər cümləsi ilə yoxla.", make: (k) => [from1(k, RIDDLES, ([q, a, b, c, e]) => k.c(q, a, [b, c], e, { v: "🤔" }))] },
  { id: "heca", title: "Heca qatarı", see: "nək + kə + pə → kəpənək", tip: "Hecaları pıçıldaya-pıçıldaya müxtəlif sıra ilə de. Tanış söz eşidəndə dayan!", make: (k) => [() => { const w = k.one(SYLLABLES).split("-"); return k.o("Hecaları düz, söz alınsın.", w, `Söz: ${w.join("")}.`); }] },
  { id: "gizliheyvan", title: "Heyvan hansıdır?", see: "NƏKİ → İNƏK", tip: "Hər qarışıq sözü aç. Biri heyvandır, qalanları başqa şeydir. Qısa sözlərdən başla.", make: (k) => [() => {
    const g = k.int(0, 1), a = k.one(JUMBLE[g][1]), no = some(k, [...JUMBLE[1 - g][1], ...JUMBLE[2][1]].filter((x) => x !== "sinif"), 3), all = [a, ...no].map((w) => [w, mix(k, w)]);
    return k.c(`Hansı qarışıq sözdə ${JUMBLE[g][0]} adı gizlənib?`, all[0][1], all.slice(1).map((x) => x[1]), `${all.map(([w, m]) => `${m} → ${w}`).join(", ")}.`, { v: g ? "🍎" : "🐾" });
  }] },
  { id: "tersine", title: "Tərsinə oxu", see: "QILAB ← BALIQ", tip: "Axırıncı hərfdən başla və geriyə oxu. Bəzi sözlər isə hər iki tərəfdən eyni oxunur: ANA, KÖK, QABAQ.", make: (k) => [() => {
    const w = k.one(BACK), rev = [...up(w)].reverse().join(""), swap = (i: number) => { const c = [...rev]; [c[i], c[i + 1]] = [c[i + 1], c[i]]; return c.join(""); };
    return k.c(`"${up(w)}" sözünün tərsinə yazılışı hansıdır?`, rev, [swap(0), swap(1), swap(2), swap(rev.length - 2)].filter((x, i, l) => x !== rev && l.indexOf(x) === i).slice(0, 3), `${[...up(w)].join(" ")} → ${[...rev].join(" ")}.`, { v: "⬅️" });
  }, () => { const w = k.one(BOTH_WAYS); return k.c("Hansı söz tərsinə də eyni oxunur?", w, some(k, ONE_WAY.filter((x) => x !== [...x].reverse().join("")), 3), `${[...up(w)].join(" ")}: hər iki tərəfdən eynidir.`, { v: "↔️" }); }] },
  { id: "luget", title: "Lüğət ustası", see: "alma, armud, ayı", tip: "Lüğətdə sözlər əlifba sırası ilə düzülür. Birinci hərflər eynidirsə, ikinciyə bax: alma və armud. L hərfi R-dən əvvəldir, deməli alma öndədir.", make: (k) => [() => { const w = byABC(until(() => { const l = some(k, SHELF, 4), f = new Set(l.map((x) => x[0])); return f.size < 4 && f.size > 1 && l; })); return k.o("Sözləri lüğətdəki kimi, əlifba sırası ilə düz.", w, `Düzgün sıra: ${w.join(", ")}.`); }] },
  { id: "yarim", title: "Söz yarımları", see: "kitab + xana", tip: "Bəzi sözlər iki hissədən düzəlib. Hissələri bir-birinə yaxınlaşdır və səslə oxu: hansı cüt tanış söz verir?", make: (k) => [() => { const l = some(k, HALVES, 4); return k.m("Yarımları birləşdir, sözlər alınsın.", l, `Sözlər: ${l.map((x) => x.join("")).join(", ")}.`); }] },
  { id: "sozdetektiv", title: "Söz detektivi", see: "Qələm, Ayı, Robot → QAR", tip: "Hər sözdən yalnız bir hərf götürürük. Sualda deyilir: birinci, ikinci, yoxsa axırıncı. Hərfləri sıra ilə yaz və oxu.", make: (k) => [() => until(() => {
    const l = k.one(FAMILIES), w = k.one(l), at = k.int(0, 2), pick = (x: string) => (at === 2 ? x.at(-1) : x[at]), used: string[] = [];
    for (const c of w) { const f = [...SHELF, ...BACK].filter((x) => pick(x) === c && !used.includes(x)); if (!f.length) return; used.push(k.one(f)); }
    return k.c(`Hər sözün ${["birinci", "ikinci", "axırıncı"][at]} hərfini götür. Hansı söz alınır?`, w, l, `Hərflər: ${[...up(w)].join(", ")}. Söz: ${w}.`, { v: used.join(", ") });
  })] },
];

export const LOGIC_2: [string, Level[]][] = [["Şifrələr və KLM 🔐", CIPHERS], ["Fakt, yoxsa rəy? 💬", ARGUE], ["Tərəzilər ⚖️", SCALES], ["Kublar və şəbəkələr 🧊", CUBES], ["Söz tapmacaları 🔤", WORDS]];
