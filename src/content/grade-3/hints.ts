import type { LessonCard } from "../../types/content.ts";
import { answerText, hintFor, type Question } from "../../utils/questions.ts";

/** Which page explains which question, where neighbouring rules use the same words. Tested against "question => answer"; the first match wins. */
export const HINT_PAGES: Record<string, [asks: RegExp, page: string][]> = {
  "riy-3-yuvarlaq": [[/Sonu 5/, "5 yuxarı gedir"], [/onluğa/, "Onluğa qədər"], [/yüzlüyə|neçə yüz/, "Yüzlüyə qədər"]],
  "riy-3-top_usul": [[/neçə əlavə etsək/, "Yuvarlaq et"]],
  "riy-3-cix_yuzluk": [[/yoxla/, "Yoxla"], [/1 yüzlük neçə/, "Bir yüzlük ayır"], [/./, "Bir yüzlük ayır"]],
  "riy-3-cix_usul": [[/yaş/, "Yaş fərqi dəyişmir"], [/ayırmaq|− \d+ − /, "Çıxılanı parçala"]],
  "riy-3-mechul": [[/^\? :|Hansı ədədi böldüm/, "Məchul bölünən"], [/^\d+ : \?/, "Məchul bölən"], [/^\d+ · \?|^\? ·/, "Məchul vuruq"], [/Nəyi/, "Üçbucaq xatırladır"]],
  "riy-3-ardicil": [[/sırasını/, "Yadda saxla"]],
  "riy-3-deyisen": [[/· [a-z] [+−]/, "İki əməl varsa"], [/olduqda/, "Yerinə qoy"], [/Robot/, "Robot maşını"]],
  "riy-3-xasse": [[/\) ·.*− |− .*\) ·/, "Fərqi ədədə vururuq"], [/\) ·/, "Cəmi ədədə vururuq"], [/birləşdir|00 = \?/, "Yüzlüklər"], [/· \d+ · /, "Qruplaşdırma"], [/·/, "Onluqlar"]],
  "riy-3-bolme": [[/5-ə qalıqsız/, "5-ə bölünən ədədlər"], [/2-yə qalıqsız/, "2-yə bölünən ədədlər"], [/3-ə qalıqsız/, "3-ə bölünən ədədlər"], [/Bölünən neçədir/, "Yoxla"]],
  "riy-3-bol3": [[/neçərəqəmli/, "Qismətdə neçə rəqəm olacaq?"], [/sıfırı/, "Ortada 0"], [/./, "Üç addım"]],
  "riy-3-vb_usul": [[/· 0 /, "0-a vurma"], [/Təxmin|təxminən/, "Təxmin et"], [/\d : \d/, "Bölməni də ayır"], [/hansına/, "Cəm kimi yaz"], [/./, "Fərq kimi yaz"]],
  "riy-3-hisse": [[/ədədinin 1\/|1\/\d+ hissəsi/, "Bir hissəni tap"], [/ədədinin \d+\/\d+/, "Bir neçə hissə"]],
  "riy-3-kesr": [[/hansı hissəsi/, "Kəsr necə yazılır?"]],
  "riy-3-kesr_muq": [[/uyğundur\? 1\/\d+ \.\.\. 1\//, "Surət 1-dirsə"], [/işarə|artan/, "Məxrəc eynidirsə"], [/zolaqda/, "Məxrəc eynidirsə"]],
  "riy-3-minlik": [[/işarə|sıra ilə/, "Müqayisə"], [/= 1 000 \+|vahid böyük/, "Oxu və yaz"]],
  "riy-3-pul": [[/qaytaracaqlar/, "Pulun qalığı"], [/ \+ /, "Toplayırıq"], [/ − /, "Çıxırıq"], [/qələm|dənə/, "Pulu ədədə vururuq"], [/./, "1 manat"]],
  "riy-3-gelir": [[/satıldı\. Gəlir/, "Gəlir"], [/Gəlir neçə/, "Gəliri tapırıq"], [/Xərc neçə/, "Xərci tapırıq"], [/./, "Qazanc"]],
  "riy-3-uzunluq": [[/kilometr neçə/, "Kilometr"], [/hansı vahid/, "Hansı ölçü?"], [/Karandaş/, "Millimetr"], [/birləşdir/, "Ölçü ailəsi"], [/neçə|işarə/, "Böyükdən kiçiyə"]],
  "riy-3-perimetr": [[/Düzbucaqlının perimetri|Üçbucağın/, "Perimetr"], [/Kvadratın perimetri/, "Kvadratın perimetri"], [/Kvadratın sahəsi/, "Kvadratın sahəsi"], [/vahid kvadrat/, "Sahə"], [/sm²|m² xalça/, "Düzbucaqlının sahəsi"]],
  "riy-3-kutle": [[/hansı vahid/, "Hansı ölçü?"], [/ t neçə/, "Ton"], [/kq .*q neçə q|işarə/, "Çeviririk"]],
  "riy-3-tutum": [[/tutan/, "Millilitr"]],
  "riy-3-saat": [[/Günortadan/, "Günortadan sonra"], [/Rəqəmsal saatda/, "Rəqəmsal saat"], [/Nə qədər çəkdi|Nə vaxt bitir/, "Nə qədər vaxt keçib?"], [/neçə (dəqiqədir|saatdır)/, "Vaxt vahidləri"]],
  "az-3-sekilci": [[/=> -?[^ ]*[aə][^ ]*$/, "İki cür"]],
  "az-3-orta": [[/=> (kk|qq|pp|tt)/, "Qoşa samitlər"], [/düşüb/, "Başqa samitlə yanaşı"]],
  "az-3-yazilis": [[/^(4|9|14|19) ədədi|^(X?IV|X?IX) hansı/, "Kiçik rəqəm solda: çıx"], [/Roma rəqəmi ilə|hansı ədəddir/, "Kiçik rəqəm sağda: topla"], [/necə yazılır.*=> 356/, "Dörd yol"]],
  "az-3-vergul": [[/lazım deyil|qoyulmur/, "Vergül qoyulmur"], [/Uyğun bağlayıcı|necə adlanır/, "Bağlayıcı"]],
  "az-3-terkib2": [[/kökü/, "Kökü tap"], [/=> sadə/, "Sadə söz"], [/=> düzəltmə/, "Düzəltmə söz"], [/=> mürəkkəb|bitişik/, "Mürəkkəb söz"]],
};

/** The page that helps with this question */
export function hintPage(lessonId: string, q: Question, cards: LessonCard[]): LessonCard {
  const asked = `${q.q} => ${answerText(q)}`, page = HINT_PAGES[lessonId]?.find(([asks]) => asks.test(asked))?.[1];
  return cards.find((c) => c.title === page) ?? hintFor(q, cards);
}
