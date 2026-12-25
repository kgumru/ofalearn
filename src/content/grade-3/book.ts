import type { Lesson, Subject, SubjectId, Topic } from "../../types/content.ts";

/** Units and topics exactly as in the contents pages (Mündəricat) of the grade 3 school books. The Azərbaycan dili book lists only its stories there, so its topics are the names of its rules. */
const BOOKS: Partial<Record<SubjectId, [unit: string, topics: string[]][]>> = {
  riyaziyyat: [
    ["Ədədlər (1000-ə qədər)", ["Üçrəqəmli ədədlər", "Ədədin yazılış formaları", "Ədədlərin müqayisəsi və sıralama", "Yuvarlaqlaşdırma"]],
    ["Toplama (1000-ə qədər)", ["Üçrəqəmli ədədlərin toplanması", "Üçrəqəmli ədədlərin toplanması (yeni onluğun yaranması)", "Üçrəqəmli ədədlərin toplanması (yeni yüzlüyün yaranması)", "Üçrəqəmli ədədlərin toplanması (yeni onluq və yüzlüyün yaranması)", "Üç və daha çox ədədin toplanması", "Toplamanın digər üsulları"]],
    ["Çıxma (1000-ə qədər)", ["Üçrəqəmli ədədlərin çıxılması", "Üçrəqəmli ədədlərin çıxılması (onluğun ayrılması)", "Üçrəqəmli ədədlərin çıxılması (yüzlüyün ayrılması)", "Üçrəqəmli ədədlərin çıxılması (onluq və yüzlüyün ayrılması)", "Çıxmanın digər üsulları", "Təqribi toplama və çıxma"]],
    ["Vurma və bölmə", ["6-ya və 7-yə vurma", "8, 9 və 10-a vurma", "2, 3, 4 və 5-ə bölmə", "6-ya və 7-yə bölmə", "8, 9 və 10-a bölmə", "Məchulun tapılması"]],
    ["Riyazi ifadələr. Tənlik", ["Əməllər ardıcıllığı", "Dəyişəni olan ifadələr", "Tənlik"]],
    ["Həndəsi fiqurlar", ["Kəsişən və paralel düz xətlər", "Müstəvi fiqurlar", "Simmetriya və yerdəyişmə", "Fəza fiqurları", "Müstəvi və fəza fiqurlarının əlaqəsi"]],
    ["Vurma və bölmə. 2-ci hissə", ["Vurmanın xassələri", "İkirəqəmli ədədin birrəqəmli ədədə vurulması", "Üçrəqəmli ədədin birrəqəmli ədədə vurulması", "Qalıqlı bölmə", "İkirəqəmli ədədin birrəqəmli ədədə bölünməsi", "Üçrəqəmli ədədin birrəqəmli ədədə bölünməsi", "Vurma və bölmənin digər üsulları"]],
    ["Kəsrlər", ["Tam və bərabər hissələr. Kəsr", "Ədədin hissəsi", "Kəsrlərin müqayisəsi"]],
    ["Ədədlər (10 000-ə qədər). Pullar", ["Dördrəqəmli ədədlər", "Pullarla hesablamalar", "Gəlir, xərc, qazanc"]],
    ["Ölçmə", ["Uzunluq", "Perimetr və sahə", "Kütlə", "Tutum", "Saat"]],
    ["Məlumatların təsviri. Hadisələr", ["Xətti diaqram", "Hadisələr", "Məlumatların təsviri. Praktik dərs"]],
  ],
  azdili: [
    ["Fərd və toplum", ["Sözlərdə saitlərin yazılışı", "Epizod, xarakter, ideya", "Sözlərdə samitlərin yazılışı", "Sözün tərkibi", "Sadə və düzəltmə sözlər", "İki və dörd cür yazılan şəkilçilər", "Ssenari və köhnəlmiş sözlər"]],
    ["Dünyamızı tanıyaq", ["Söz, anlayış", "İsim – ad bildirən söz", "Ümumi və xüsusi isimlər", "Söz və söz birləşməsi", "Ölkə və xalq adları", "İnformativ mətn"]],
    ["Qəribə heyvanlar", ["Söz ortasında k, t, p, q samitlərinin yazılışı", "Söz, söz birləşməsi, cümlə", "Cümlənin məqsədə görə növləri", "Sifət", "Yarımbaşlıq, haşiyə, şərh"]],
    ["Təbii fəlakətlər", ["Mürəkkəb sözlər", "Mürəkkəb sözlərin yazılışı", "Mürəkkəb sözlərdə eyni sözün təkrarı", "Təxəyyül və fakt", "Xəbər və istinad", "Qafiyə və ritm", "Xüsusi isimlərin yaranması"]],
    ["İxtiralar", ["Söz sonunda “k” samitinin yazılışı", "Söz sonunda “q” samitinin yazılışı", "“L” samiti ilə başlanan şəkilçilər", "Say", "Sayın yazılış formaları"]],
    ["Unudulmaz qəhrəmanlar", ["Köməkçi sözlər", "Mürəkkəb cümlə", "Mürəkkəb cümlədə vergül və bağlayıcılar", "Bağlayıcıların növləri", "Bağlayıcıların bir-birini əvəz etməsi"]],
    ["Odlar yurdu", ["Şəxs əvəzliyi", "Feil nədir?", "Bənzətmə", "Sözün həqiqi və məcazi mənası", "Feilin şəxsə görə dəyişməsi", "Feilin zamanları", "Feilin şəxsə və zamana görə dəyişməsi"]],
    ["Hikmət xəzinəsi", ["Samitlərin yazılışı", "Sözün tərkibi. Təkrar", "Əsas və köməkçi sözlər", "Söz birləşməsi. Cümlə", "Atalar sözləri, hikmət, aforizm", "Dastan, əfsanə, rəvayət, təmsil, lətifə"]],
  ],
  heyat: [
    ["Mən və cəmiyyət", ["Hüquqlarımız", "Müsbət keyfiyyətlərimiz", "Eşitmək və dinləmək", "Biz və dostlarımız", "Birlikdə yaşamaq", "Milli birlik"]],
    ["İnsan və sağlamlıq", ["Canlılar və fosillər", "Bədən üzvləri", "Skelet və əzələlər", "Sağlamlıq və qidalanma", "Qida məhsulları", "Xəstəlik və sağlamlıq"]],
    ["Yer və Ay", ["Yer kürəsi və Ay", "Yerin fırlanması", "İşıq və kölgə", "Kölgənin yerini dəyişməsi"]],
    ["Materiallar və xassələri", ["Materialların xassələri", "Materialların istifadəsi", "İstilik və temperatur", "İstiliyi yaxşı və pis keçirən materiallar"]],
    ["Bayramlar və qənaət", ["Bayramlar", "28 May", "Ehtiyaclarımız və istəklərimiz"]],
    ["Təhlükəsizlik və qaydalar", ["Təbii fəlakətlər", "Diqqətli və ehtiyatlı olaq", "Təhlükəsizlik nişanları", "Danışan nişanlar"]],
  ],
  informatika: [
    ["İnformasiya", ["İnsan və informasiya", "Təbiətdə informasiya", "İnformasiya prosesləri", "İnformasiyanın ötürülməsi", "İnformasiyanın kodlaşdırılması", "Rebus", "İnformasiyanın emalı"]],
    ["Alqoritm", ["Obyektlər qrupu", "Obyektin fərqləndirici əlamətləri", "“Hamısı”, “heç biri”, “bəzisi”", "Qanunauyğunluq", "Alqoritm", "Xətti alqoritm", "Budaqlanma", "Məqsədəuyğun yolun seçilməsi", "Təkrarlanan hərəkətlər"]],
    ["Kompüter", ["Kompüter və informasiya", "İş masası", "Qovluq", "Paint proqramı", "Palitra", "Şəklin fraqmenti ilə iş", "Şəkillərin kompüterdə saxlanması", "WordPad proqramı", "Mətnlərlə iş", "Mətnə şəklin əlavə edilməsi", "Mətndə sözlərin əvəz olunması", "Kompüterdə hesablamaların aparılması"]],
  ],
  ingilis: [
    ["Unit 1", ["Days of the Week", "The Alphabet"]],
    ["Unit 2", ["Class Instructions 1", "Class Instructions 2"]],
    ["Unit 3", ["Parts of the Body", "Parts of the Face"]],
    ["Unit 4", ["Professions 1", "Professions 2"]],
    ["Unit 5", ["Animals", "Adjectives"]],
    ["Unit 6", ["School Subjects", "School Activities"]],
    ["Unit 7", ["Places in Town", "Places at Camp"]],
    ["Unit 8", ["Weather Adjectives", "Seasons and Times of Day"]],
  ],
  musiqi: [
    ["Bayram musiqisi", ["Musiqi Günü", "Sülhün carçıları", "Əziz müəllim", "Müstəqil Azərbaycan"]],
    ["Mahnıların ritmik müşayiəti", ["“El bilir ki, sən mənimsən”", "“Azərbaycan bayrağı”", "Vətən sağ olsun!"]],
    ["Musiqi forması", ["Sadə musiqi formaları", "“Musiqili dairə”", "Variasiya"]],
    ["Musiqi təəssüratları", ["Musiqidə müxtəlif obrazlar", "Bayram ovqatı", "“Gözəl Vətən”", "“El igidləri ilə tanınar”"]],
    ["Musiqi alətləri", ["Zərb alətləri", "Nəfəs alətləri", "Simli alətlər", "Simli-dartımlı alətlər", "Musiqi ansamblı"]],
    ["Kino musiqisi", ["“Əzablı yollar” filmi", "“Qərib cinlər diyarında” filmi", "“Sehrli xalat” filmi", "“Bir qalanın sirri” filmi"]],
    ["Konsert zalında", ["Sevimli Vətən", "Afişa", "Konsertə hazırlıq", "Bayram konserti"]],
  ],
  incesenet: [
    ["Təbiətin emalatxanasında", ["Təbiətin rəng palitrası", "Ağ və qara rənglər", "İsti və soyuq kolorit", "Təbiətdə kontrast rənglər", "Təbiətdə rəngin əhvali-ruhiyyəsi"]],
    ["İnsan təbiətdən öyrənir", ["İnsanın yaratdığı bəzək əşyaları", "Xalçaları bəzəyən naxışlar", "Dekorativ-tətbiqi sənət", "Evimizdəki qab-qacaq"]],
    ["Sənətkarın emalatxanasında", ["Formanın müxtəlifliyi", "Yaxın və uzaq", "Təsviri sənətdə kompozisiya", "Rəngkarlıq", "Qrafika", "Rəssam əsərlərində qara rəngin əhəmiyyəti", "Siluet", "Rəssam-illüstrator", "Portret", "Məişət mövzuları", "Mis qablarla natürmort"]],
    ["Paytaxtımızın incəsənəti", ["Memarlıq inciləri", "Rəssam və teatr", "Küçələrimizin bəzəyi: fənərlər", "Küçədəki heykəllər", "Park, bağ, bulvar", "Muzeylər"]],
  ],
  texnologiya: [
    ["Texnoloji vasitələr", ["Texnologiya bizim əhatəmizdə. Əmək alətləri", "Kəsici və deşici alətlərlə iş", "Detalları nişanlama qaydaları. Pərgar vasitəsilə nişanlama"]],
    ["Məişət mədəniyyəti", ["Özünəxidmət. Sanitariya-gigiyena qaydaları", "Bitkilər və onların insan sağlamlığında rolu", "Səhər süfrəsi. Nahar süfrəsi", "Şam süfrəsi. Yemək masası arxasında davranış qaydaları"]],
    ["Plastilindən yapma işləri", ["Plastilindən səkkizayaqlı ilbiz", "Plastilindən tank", "Plastilindən zebr"]],
    ["Aplikasiya işləri", ["Kağız zolaqlardan çiçək aplikasiyası", "Heyvan siluetləri. Panda", "Simmetrik naxışkəsmə", "Qar dənəciyi aplikasiyasının hazırlanması", "Həndəsi fiqurlardan aplikasiya. Məzəli köpək"]],
    ["Mozaika işləri", ["Rəngli kağızlardan Azərbaycan bayrağı mozaikası", "Plastilindən xarıbülbül mozaikası", "Muncuqdan tovuzquşu mozaikası", "Pambıqlı çöplərdən quzu mozaikası"]],
    ["Kağızqatlama", ["Kağız fırlanğıc", "Kağız modullardan ürəkşəkilli çərçivə", "Kağızı qatlayırıq və kəsirik. Mamont fiquru"]],
    ["İpliklə iş", ["“Kənar” və “ilgək” tikişləri", "İplikdən “Şən aslan” oyuncağı", "Hərəkətli detalları olan oyuncaqlar. Şən ayı balası"]],
    ["Texnoloji maşınlar və nəqliyyat vasitələri", ["Texnoloji maşınlar. Yerüstü və yeraltı nəqliyyat vasitələri", "Nəqledici maşınlar. Hava nəqliyyatı. Su nəqliyyatı", "Məişət avadanlığı. Elektron maşınlar"]],
  ],
};

/** Adds the lessons written for the book units, puts a subject's topics in the order of the book and lists the book topics that have no lesson of that name yet */
export function byBook(subject: Subject, more: Record<string, Lesson[]> = {}): Subject {
  const book = BOOKS[subject.id];
  if (!book) return subject;
  const own = (title: string) => [...(subject.topics.find((t) => t.title === title)?.lessons ?? []), ...(more[title] ?? [])];
  const units: Topic[] = book.map(([title, names]) => {
    const place = (l: Lesson) => (names.indexOf(l.title) + names.length + 1) % (names.length + 1); // lessons outside the book go last
    const lessons = own(title).sort((a, b) => place(a) - place(b));
    return { title, lessons, soon: names.filter((n) => !lessons.some((l) => l.title === n)) };
  });
  return { ...subject, topics: [...units, ...subject.topics.filter((t) => !book.some(([title]) => title === t.title))] };
}
