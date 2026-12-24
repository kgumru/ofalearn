// src/content/grade-3/arts.ts
/** Topics follow the grade 3 school books; the texts are our own */
var musiqi = {
	id: "musiqi",
	name: "Musiqi",
	about: "Mahnı, ritm və musiqi alətləri",
	topics: [
		{
			title: "Bayram musiqisi",
			lessons: [{
				id: "mus-3-himn",
				title: "Musiqi Günü",
				about: "Üzeyir Hacıbəyli və himnimiz",
				cards: [
					{
						title: "Dahi bəstəkar",
						text: "Musiqi yazan insana bəstəkar deyilir. Üzeyir Hacıbəyli Azərbaycanın dahi bəstəkarıdır. Onun ən məşhur operası \"Koroğlu\"dur.",
						visual: "🎼"
					},
					{
						title: "18 sentyabr",
						text: "Üzeyir Hacıbəyli 18 sentyabrda anadan olub. Ona görə hər il həmin gün Milli Musiqi Günü kimi qeyd edilir.",
						visual: "18 sentyabr"
					},
					{
						title: "Dövlət himni",
						text: "Himnimizin musiqisini Üzeyir Hacıbəyli, sözlərini Əhməd Cavad yazıb. Himn səslənəndə ayağa qalxır və hörmətlə dinləyirik.",
						visual: "🎶"
					}
				]
			}]
		},
		{
			title: "Mahnıların ritmik müşayiəti",
			lessons: [{
				id: "mus-3-ritm",
				title: "Ritm",
				about: "Musiqinin ürək döyüntüsü",
				cards: [
					{
						title: "Ritm nədir?",
						text: "Uzun və qısa səslər növbələşəndə ritm yaranır. Əl çalaraq, addımlayaraq və ya nağara vuraraq ritmi göstərə bilərik.",
						visual: "👏 👏 · 👏 👏"
					},
					{
						title: "Marş",
						text: "Marş yürüş üçün yazılan musiqidir. Onun ritmi aydındır, ona görə hamı bir yerdə addımlaya bilir.",
						visual: "bir, iki, bir, iki"
					},
					{
						title: "Temp və dinamika",
						text: "Temp musiqinin sürətidir: tez və ya asta. Dinamika isə səsin gücüdür. Güclü səsə forte, zəif səsə piano deyilir.",
						visual: "f = güclü · p = zəif"
					}
				]
			}]
		},
		{
			title: "Musiqi forması",
			lessons: [{
				id: "mus-3-forma",
				title: "Musiqi formaları",
				about: "Mahnı necə qurulur?",
				cards: [
					{
						title: "Hissələr",
						text: "Musiqi əsəri bir, iki və ya üç hissədən ibarət ola bilər. Hissələri hərflərlə işarə edirik. Eyni hərf eyni musiqi deməkdir.",
						visual: "A · A-B · A-B-A"
					},
					{
						title: "Rondo",
						text: "Rondo dairəyə bənzəyir: əsas hissə hər dəfə geri qayıdır. Ona refren deyilir. Refrenlərin arasındakı fərqli hissələr isə epizoddur.",
						visual: "A-B-A-C-A"
					},
					{
						title: "Variasiya",
						text: "Variasiyada eyni melodiya dəfələrlə təkrarlanır, amma hər dəfə bir az dəyişir. Elə bil eyni dost hər gün başqa paltar geyinir!",
						visual: "A → A₁ → A₂ → A₃"
					}
				]
			}]
		},
		{
			title: "Musiqi alətləri",
			lessons: [{
				id: "mus-3-alet",
				title: "Musiqi alətləri",
				about: "Zərb, nəfəs və simli alətlər",
				cards: [
					{
						title: "Zərb və nəfəs",
						text: "Zərb alətlərini vuraraq və ya silkələyərək çalırıq: nağara, dəf, zəng. Nəfəs alətlərini üfürərək çalırıq: tütək, ney, fleyta.",
						visual: "🥁 · 🎺"
					},
					{
						title: "Simli alətlər",
						text: "Kamança və skripka kamanla, tar və gitara isə mizrabla çalınır. Mizrab simlərə toxunmaq üçün kiçik lövhəcikdir.",
						visual: "🎻 kaman · 🎸 mizrab"
					},
					{
						title: "Çəng və qanun",
						text: "Çəng və qanun qədim milli alətlərimizdir. Onların simlərinə toxunaraq və ya simləri dartaraq çalırlar. Avropada çəngə bənzəyən alət arfadır.",
						visual: "çəng ↔ arfa"
					},
					{
						title: "Ansambl",
						text: "Birlikdə çıxış edən musiqiçilər dəstəsinə ansambl deyilir. Ansamblda hamı bir-birini dinləməlidir.",
						visual: "👩‍🎤 🎻 🥁"
					}
				]
			}]
		}
	]
};
var incesenet = {
	id: "incesenet",
	name: "Təsviri incəsənət",
	about: "Rənglər, naxışlar və rəsm",
	topics: [
		{
			title: "Təbiətin emalatxanasında",
			lessons: [{
				id: "inc-3-reng",
				title: "Rənglərin sirri",
				about: "Qarışıq, isti və soyuq rənglər",
				cards: [
					{
						title: "Əsas və qarışıq rənglər",
						text: "Sarı, qırmızı və göy əsas rənglərdir. Onları qarışdıranda yeni rənglər yaranır: narıncı, yaşıl, bənövşəyi.",
						visual: "🟡 + 🔵 = 🟢"
					},
					{
						title: "İsti və soyuq rənglər",
						text: "Qırmızı, narıncı və sarı günəşi, odu xatırladır. Bunlar isti rənglərdir. Göy və bənövşəyi buzu, dənizi xatırladır. Bunlar soyuq rənglərdir.",
						visual: "☀️ 🟠 · ❄️ 🔵"
					},
					{
						title: "Kontrast rənglər",
						text: "Bir-birindən kəskin fərqlənən rənglərə kontrast rənglər deyilir. Yanaşı duranda ikisi də daha parlaq görünür.",
						visual: "🔴 🟢 · 🟡 🟣 · 🔵 🟠"
					}
				]
			}]
		},
		{
			title: "İnsan təbiətdən öyrənir",
			lessons: [{
				id: "inc-3-xalca",
				title: "Xalçalar və naxışlar",
				about: "İlmə-ilmə gözəllik",
				cards: [
					{
						title: "Xalça necə toxunur?",
						text: "Xalçanı hana adlanan dəzgahda yun iplərdən toxuyurlar. Uzununa çəkilən iplər ərişdir. Ərişə bağlanan kiçik düyünə ilmə deyilir.",
						visual: "hana · əriş · ilmə"
					},
					{
						title: "Naxış və ornament",
						text: "Naxış ardıcıl təkrarlananda ornament yaranır. Forma və rənglərin növbələşməsi ritmdir. Ritm yalnız musiqidə yox, rəsmdə də var!",
						visual: "🔷🔶🔷🔶🔷🔶"
					},
					{
						title: "Lətif Kərimov",
						text: "Lətif Kərimov məşhur xalçaçı rəssamımızdır. O, çoxlu xalça naxışı yaradıb. Bakıda Xalça Muzeyi onun təşəbbüsü ilə açılıb.",
						visual: "🏛️"
					}
				]
			}]
		},
		{
			title: "Sənətkarın emalatxanasında",
			lessons: [{
				id: "inc-3-janr",
				title: "Rəssam nə çəkir?",
				about: "Portret, mənzərə, natürmort",
				cards: [
					{
						title: "Üç janr",
						text: "Portretdə insan, mənzərədə təbiət, natürmortda isə əşyalar, meyvələr və güllər çəkilir.",
						visual: "👧 · 🏞️ · 🍎"
					},
					{
						title: "Rəngkarlıq və qrafika",
						text: "Boyalarla çəkilən əsər rəngkarlıqdır. Karandaş, kömür və ya qələmlə, xətlərlə çəkilən əsər qrafikadır.",
						visual: "🖌️ · ✏️"
					},
					{
						title: "Yaxın və uzaq",
						text: "Yaxındakı əşya böyük və aydın görünür. Uzaqdakı isə kiçik və solğun görünür. Rəsm çəkəndə bunu yadda saxla!",
						visual: "🌳 🌳 🌲"
					},
					{
						title: "Kompozisiya",
						text: "Rəsmin hissələrini vərəqdə düzgün yerləşdirmək kompozisiyadır. Rəsm nə çox böyük, nə çox kiçik olmalı, nə də kənara sürüşməlidir.",
						visual: "🖼️"
					}
				]
			}]
		},
		{
			title: "Paytaxtımızın incəsənəti",
			lessons: [{
				id: "inc-3-seher",
				title: "Şəhərin inciləri",
				about: "Memarlıq, heykəl və muzey",
				cards: [
					{
						title: "Memarlıq inciləri",
						text: "Qız qalası və Şirvanşahlar sarayı İçərişəhərdədir. Binaların görünüşünü düşünən sənətkara memar deyilir.",
						visual: "🏰"
					},
					{
						title: "Heykəl və abidə",
						text: "Heykəl daşdan, metaldan və ya gildən düzəldilən həcmli təsvirdir. Tarixi şəxsə həsr olunan heykəl abidədir. Onun altlığına pyedestal deyilir.",
						visual: "🗿"
					},
					{
						title: "Muzey",
						text: "Muzeydə qiymətli əsərlər saxlanılır və göstərilir. Orada nümayiş olunan əşyaya eksponat deyilir. Muzeydə sakit danışır, eksponatlara toxunmuruq.",
						visual: "🏛️ 🤫"
					}
				]
			}]
		}
	]
};
var texnologiya = {
	id: "texnologiya",
	name: "Texnologiya",
	about: "Alətlər, əl işləri və maşınlar",
	topics: [
		{
			title: "Texnoloji vasitələr",
			lessons: [{
				id: "tex-3-alet",
				title: "Alətlər və təhlükəsizlik",
				about: "Ustanın köməkçiləri",
				cards: [
					{
						title: "Hər işin öz aləti",
						text: "Alət işimizi asanlaşdırır. Xətkeşlə ölçürük, qayçı ilə kəsirik, çəkiclə mismar vururuq, pərgarla dairə çəkirik.",
						visual: "📏 ✂️ 🔨"
					},
					{
						title: "Qayçı ilə iş",
						text: "Qayçını yoldaşına ağzı bağlı, dəstəyi ona tərəf ver. Qayçı ilə yerimə və onu açıq qoyma.",
						visual: "✂️ → dəstəyi irəli"
					},
					{
						title: "İynə və yapışqan",
						text: "İynəni yalnız iynə qabında saxla, ağzına alma və paltara sancma. Yapışqanla işləyəndən sonra əllərini yu.",
						visual: "🧵 · 🧴"
					},
					{
						title: "Pərgar və radius",
						text: "Pərgarla səliqəli dairə çəkirik. Dairənin mərkəzindən kənarına qədər olan məsafəyə radius deyilir.",
						visual: "R = 3 sm"
					}
				]
			}]
		},
		{
			title: "Məişət mədəniyyəti",
			lessons: [{
				id: "tex-3-meiset",
				title: "Özümə xidmət edirəm",
				about: "Təmizlik və süfrə qaydaları",
				cards: [
					{
						title: "Təmizlik",
						text: "Dişlərini səhər və yatmazdan əvvəl fırçala. Yeməkdən əvvəl və gəzintidən qayıdanda əllərini sabunla yu. Mikroblar təmizliyi sevmir!",
						visual: "🦷 🧼"
					},
					{
						title: "Süfrə düzürük",
						text: "Çəngəl boşqabın soluna, bıçaq və qaşıq sağına qoyulur. Salfeti də unutma.",
						visual: "🍴 🍽️ 🥄"
					},
					{
						title: "Süfrədə davranış",
						text: "Ağzında yemək olanda danışma, telefonla oynama. Uzaqdakı qabı götürmək üçün dartınma, nəzakətlə xahiş et. Çörəyi israf etmə.",
						visual: "🍞"
					}
				]
			}]
		},
		{
			title: "Plastilindən yapma işləri",
			lessons: [{
				id: "tex-3-elisi",
				title: "Əllərim nə bacarır?",
				about: "Plastilin, aplikasiya, mozaika",
				cards: [
					{
						title: "Yapma və aplikasiya",
						text: "Plastilindən həcmli fiqurlar yapırıq. Kağız və ya parça hissələrini kəsib fona yapışdıranda isə aplikasiya alınır.",
						visual: "🐙 · ✂️ + 📄"
					},
					{
						title: "Mozaika",
						text: "Çoxlu kiçik hissəni yan-yana düzüb bir şəkil yaratmaq mozaikadır. Rəngli kağız, plastilin və ya muncuqdan mozaika düzəltmək olar.",
						visual: "🟦🟥🟩"
					},
					{
						title: "Kağızqatlama",
						text: "Kağızı qatlayaraq fiqur düzəltməyə origami də deyilir. Bu iş üçün səbir və dəqiqlik lazımdır.",
						visual: "📄 → 🐦"
					},
					{
						title: "Tikiş",
						text: "İynə və sapla tikirik. Kənar tikişi parçanın qırağını möhkəm saxlayır ki, sökülməsin.",
						visual: "🧵 ✂️"
					}
				]
			}]
		},
		{
			title: "Texnoloji maşınlar və nəqliyyat vasitələri",
			lessons: [{
				id: "tex-3-neqliyyat",
				title: "Nəqliyyat və maşınlar",
				about: "Yerdə, suda və havada",
				cards: [
					{
						title: "Yerüstü və yeraltı",
						text: "Avtobus, qatar və yük maşını yerin üstü ilə gedir. Metro qatarları isə əsasən yerin altı ilə hərəkət edir.",
						visual: "🚌 🚆 · 🚇"
					},
					{
						title: "Hava və su",
						text: "Təyyarə, vertolyot və hava şarı havada uçur. Gəmi, qayıq və tanker suda üzür. Tanker neft daşıyan gəmidir.",
						visual: "✈️ 🚁 · 🚢 ⛵"
					},
					{
						title: "Evdəki köməkçilər",
						text: "Soyuducu yeməyi xarab olmaqdan qoruyur, paltaryuyan paltarları yuyur, tozsoran tozu yığır. Elektriklə işləyən cihazlara yaş əllə toxunma!",
						visual: "🔌 🚫 💧"
					}
				]
			}]
		}
	]
};
// src/content/grade-3/book.ts
/** Units and topics exactly as in the contents pages (Mündəricat) of the grade 3 school books */
var BOOKS = {
	heyat: [
		["Mən və cəmiyyət", [
			"Hüquqlarımız",
			"Müsbət keyfiyyətlərimiz",
			"Eşitmək və dinləmək",
			"Biz və dostlarımız",
			"Birlikdə yaşamaq",
			"Milli birlik"
		]],
		["İnsan və sağlamlıq", [
			"Canlılar və fosillər",
			"Bədən üzvləri",
			"Skelet və əzələlər",
			"Sağlamlıq və qidalanma",
			"Qida məhsulları",
			"Xəstəlik və sağlamlıq"
		]],
		["Yer və Ay", [
			"Yer kürəsi və Ay",
			"Yerin fırlanması",
			"İşıq və kölgə",
			"Kölgənin yerini dəyişməsi"
		]],
		["Materiallar və xassələri", [
			"Materialların xassələri",
			"Materialların istifadəsi",
			"İstilik və temperatur",
			"İstiliyi yaxşı və pis keçirən materiallar"
		]],
		["Bayramlar və qənaət", [
			"Bayramlar",
			"28 May",
			"Ehtiyaclarımız və istəklərimiz"
		]],
		["Təhlükəsizlik və qaydalar", [
			"Təbii fəlakətlər",
			"Diqqətli və ehtiyatlı olaq",
			"Təhlükəsizlik nişanları",
			"Danışan nişanlar"
		]]
	],
	informatika: [
		["İnformasiya", [
			"İnsan və informasiya",
			"Təbiətdə informasiya",
			"İnformasiya prosesləri",
			"İnformasiyanın ötürülməsi",
			"İnformasiyanın kodlaşdırılması",
			"Rebus",
			"İnformasiyanın emalı"
		]],
		["Alqoritm", [
			"Obyektlər qrupu",
			"Obyektin fərqləndirici əlamətləri",
			"“Hamısı”, “heç biri”, “bəzisi”",
			"Qanunauyğunluq",
			"Alqoritm",
			"Xətti alqoritm",
			"Budaqlanma",
			"Məqsədəuyğun yolun seçilməsi",
			"Təkrarlanan hərəkətlər"
		]],
		["Kompüter", [
			"Kompüter və informasiya",
			"İş masası",
			"Qovluq",
			"Paint proqramı",
			"Palitra",
			"Şəklin fraqmenti ilə iş",
			"Şəkillərin kompüterdə saxlanması",
			"WordPad proqramı",
			"Mətnlərlə iş",
			"Mətnə şəklin əlavə edilməsi",
			"Mətndə sözlərin əvəz olunması",
			"Kompüterdə hesablamaların aparılması"
		]]
	],
	ingilis: [
		["Unit 1", ["Days of the Week", "The Alphabet"]],
		["Unit 2", ["Class Instructions 1", "Class Instructions 2"]],
		["Unit 3", ["Parts of the Body", "Parts of the Face"]],
		["Unit 4", ["Professions 1", "Professions 2"]],
		["Unit 5", ["Animals", "Adjectives"]],
		["Unit 6", ["School Subjects", "School Activities"]],
		["Unit 7", ["Places in Town", "Places at Camp"]],
		["Unit 8", ["Weather Adjectives", "Seasons and Times of Day"]]
	],
	musiqi: [
		["Bayram musiqisi", [
			"Musiqi Günü",
			"Sülhün carçıları",
			"Əziz müəllim",
			"Müstəqil Azərbaycan"
		]],
		["Mahnıların ritmik müşayiəti", [
			"“El bilir ki, sən mənimsən”",
			"“Azərbaycan bayrağı”",
			"Vətən sağ olsun!"
		]],
		["Musiqi forması", [
			"Sadə musiqi formaları",
			"“Musiqili dairə”",
			"Variasiya"
		]],
		["Musiqi təəssüratları", [
			"Musiqidə müxtəlif obrazlar",
			"Bayram ovqatı",
			"“Gözəl Vətən”",
			"“El igidləri ilə tanınar”"
		]],
		["Musiqi alətləri", [
			"Zərb alətləri",
			"Nəfəs alətləri",
			"Simli alətlər",
			"Simli-dartımlı alətlər",
			"Musiqi ansamblı"
		]],
		["Kino musiqisi", [
			"“Əzablı yollar” filmi",
			"“Qərib cinlər diyarında” filmi",
			"“Sehrli xalat” filmi",
			"“Bir qalanın sirri” filmi"
		]],
		["Konsert zalında", [
			"Sevimli Vətən",
			"Afişa",
			"Konsertə hazırlıq",
			"Bayram konserti"
		]]
	],
	incesenet: [
		["Təbiətin emalatxanasında", [
			"Təbiətin rəng palitrası",
			"Ağ və qara rənglər",
			"İsti və soyuq kolorit",
			"Təbiətdə kontrast rənglər",
			"Təbiətdə rəngin əhvali-ruhiyyəsi"
		]],
		["İnsan təbiətdən öyrənir", [
			"İnsanın yaratdığı bəzək əşyaları",
			"Xalçaları bəzəyən naxışlar",
			"Dekorativ-tətbiqi sənət",
			"Evimizdəki qab-qacaq"
		]],
		["Sənətkarın emalatxanasında", [
			"Formanın müxtəlifliyi",
			"Yaxın və uzaq",
			"Təsviri sənətdə kompozisiya",
			"Rəngkarlıq",
			"Qrafika",
			"Rəssam əsərlərində qara rəngin əhəmiyyəti",
			"Siluet",
			"Rəssam-illüstrator",
			"Portret",
			"Məişət mövzuları",
			"Mis qablarla natürmort"
		]],
		["Paytaxtımızın incəsənəti", [
			"Memarlıq inciləri",
			"Rəssam və teatr",
			"Küçələrimizin bəzəyi: fənərlər",
			"Küçədəki heykəllər",
			"Park, bağ, bulvar",
			"Muzeylər"
		]]
	],
	texnologiya: [
		["Texnoloji vasitələr", [
			"Texnologiya bizim əhatəmizdə. Əmək alətləri",
			"Kəsici və deşici alətlərlə iş",
			"Detalları nişanlama qaydaları. Pərgar vasitəsilə nişanlama"
		]],
		["Məişət mədəniyyəti", [
			"Özünəxidmət. Sanitariya-gigiyena qaydaları",
			"Bitkilər və onların insan sağlamlığında rolu",
			"Səhər süfrəsi. Nahar süfrəsi",
			"Şam süfrəsi. Yemək masası arxasında davranış qaydaları"
		]],
		["Plastilindən yapma işləri", [
			"Plastilindən səkkizayaqlı ilbiz",
			"Plastilindən tank",
			"Plastilindən zebr"
		]],
		["Aplikasiya işləri", [
			"Kağız zolaqlardan çiçək aplikasiyası",
			"Heyvan siluetləri. Panda",
			"Simmetrik naxışkəsmə",
			"Qar dənəciyi aplikasiyasının hazırlanması",
			"Həndəsi fiqurlardan aplikasiya. Məzəli köpək"
		]],
		["Mozaika işləri", [
			"Rəngli kağızlardan Azərbaycan bayrağı mozaikası",
			"Plastilindən xarıbülbül mozaikası",
			"Muncuqdan tovuzquşu mozaikası",
			"Pambıqlı çöplərdən quzu mozaikası"
		]],
		["Kağızqatlama", [
			"Kağız fırlanğıc",
			"Kağız modullardan ürəkşəkilli çərçivə",
			"Kağızı qatlayırıq və kəsirik. Mamont fiquru"
		]],
		["İpliklə iş", [
			"“Kənar” və “ilgək” tikişləri",
			"İplikdən “Şən aslan” oyuncağı",
			"Hərəkətli detalları olan oyuncaqlar. Şən ayı balası"
		]],
		["Texnoloji maşınlar və nəqliyyat vasitələri", [
			"Texnoloji maşınlar. Yerüstü və yeraltı nəqliyyat vasitələri",
			"Nəqledici maşınlar. Hava nəqliyyatı. Su nəqliyyatı",
			"Məişət avadanlığı. Elektron maşınlar"
		]]
	]
};
/** Puts a subject's topics in the order of the book and lists the book topics that have no lesson of that name yet */
function byBook(subject) {
	const book = BOOKS[subject.id];
	if (!book) return subject;
	const own = (title) => subject.topics.find((t) => t.title === title)?.lessons ?? [];
	const units = book.map(([title, names]) => {
		const lessons = own(title);
		return {
			title,
			lessons,
			soon: names.filter((n) => !lessons.some((l) => l.title === n))
		};
	});
	return {
		...subject,
		topics: [...units, ...subject.topics.filter((t) => !book.some(([title]) => title === t.title))]
	};
}
// src/content/grade-3/index.ts
/** To add a subject: extend SubjectId, write its topics and add it here. */
var SUBJECTS = [
	{
		id: "azdili",
		name: "Azərbaycan dili",
		about: "İsim, sifət, feil",
		topics: [{
			title: "Nitq hissələri",
			lessons: [
				{
					id: "az-3-isim",
					title: "İsim",
					about: "Adları tanıyırıq",
					cards: [
						{
							title: "İsim nədir?",
							text: "İnsanın, heyvanın, əşyanın adını bildirən söz isimdir. Kim?, nə?, hara? suallarına cavab verir.",
							visual: "müəllim · fil · məktəb"
						},
						{
							title: "Tək və cəm",
							text: "-lar, -lər şəkilçisi ismi cəm edir. Son hecada qalın sait varsa -lar, incə sait varsa -lər yazılır.",
							visual: "quş-lar · gül-lər"
						},
						{
							title: "Xüsusi isim",
							text: "Bir insanın, şəhərin və ya çayın öz adı xüsusi isimdir. Xüsusi isimlər böyük hərflə başlayır.",
							visual: "Aysel · Bakı · Kür"
						}
					]
				},
				{
					id: "az-3-sifet",
					title: "Sifət",
					about: "Necə? Hansı?",
					cards: [{
						title: "Sifət nədir?",
						text: "Sifət əşyanın rəngini, dadını, ölçüsünü, xasiyyətini bildirir. Necə? və hansı? suallarına cavab verir.",
						visual: "şirin alma 🍎"
					}, {
						title: "Cümləni bəzəyir",
						text: "\"Ev\" de, sonra \"kiçik, ağ, isti ev\" de. Sifətlər gözümüzün önündə şəkil yaradır.",
						visual: "🏠"
					}]
				},
				{
					id: "az-3-feil",
					title: "Feil",
					about: "Hərəkət bildirən sözlər",
					cards: [{
						title: "Feil nədir?",
						text: "Hərəkəti bildirən söz feildir. Nə edir?, nə etdi?, nə edəcək? suallarına cavab verir.",
						visual: "qaçır · güldü · yazacaq"
					}, {
						title: "Üç zaman",
						text: "Keçmiş: oxudum. İndiki: oxuyuram. Gələcək: oxuyacağam.",
						visual: "dünən → indi → sabah"
					}]
				}
			]
		}]
	},
	{
		id: "riyaziyyat",
		name: "Riyaziyyat",
		about: "Vurma, bölmə və fiqurlar",
		topics: [{
			title: "Vurma və bölmə",
			lessons: [{
				id: "riy-3-cedvel",
				title: "Vurma cədvəli",
				about: "6, 7, 8 və 9-un sirləri",
				cards: [
					{
						title: "Vurma nədir?",
						text: "Vurma eyni ədədi təkrar-təkrar toplamaqdır. 3 qutunun hər birində 6 karandaş varsa, cəmi 18 karandaş var.",
						visual: "6 + 6 + 6 = 3 × 6 = 18"
					},
					{
						title: "9-un fəndi",
						text: "9-a vurmaq üçün ədədi 10-a vur, sonra həmin ədədi bir dəfə çıx. 10 × 7 = 70, 70 − 7 = 63.",
						visual: "9 × 7 = 70 − 7 = 63"
					},
					{
						title: "Böl və topla",
						text: "8 × 7 çətindirsə, onu hissələrə ayır: 8 × 5 = 40 və 8 × 2 = 16. İndi onları topla.",
						visual: "40 + 16 = 56"
					}
				]
			}, {
				id: "riy-3-bolme",
				title: "Bölmə",
				about: "Ədalətlə paylaşırıq",
				cards: [
					{
						title: "Bərabər paylaşmaq",
						text: "12 konfeti 3 dosta bərabər bölsək, hər birinə 4 konfet düşər.",
						visual: "🍬🍬🍬🍬 | 🍬🍬🍬🍬 | 🍬🍬🍬🍬"
					},
					{
						title: "Vurma kömək edir",
						text: "Bölmə vurmanın tərsidir. 42 : 6 tapmaq üçün soruş: 6-nı neçəyə vursam, 42 olar? 7-yə!",
						visual: "6 × 7 = 42, 42 : 6 = 7"
					},
					{
						title: "Qalıq",
						text: "Bəzən hər şey bərabər bölünmür. 13 konfeti 4 uşağa paylasaq, hər birinə 3 konfet düşər və 1 konfet qalar.",
						visual: "13 : 4 = 3 (qalıq 1)"
					}
				]
			}]
		}, {
			title: "Həndəsə",
			lessons: [{
				id: "riy-3-perimetr",
				title: "Perimetr",
				about: "Fiqurların ətrafını ölçürük",
				cards: [
					{
						title: "Perimetr nədir?",
						text: "Fiqurun bütün tərəflərinin uzunluqları cəmi perimetrdir. Bağın ətrafına çəkilən hasarın uzunluğu kimi!",
						visual: "🏡"
					},
					{
						title: "Kvadrat",
						text: "Kvadratın 4 bərabər tərəfi var. Bir tərəfi 4-ə vururuq. Tərəfi 5 sm olan kvadratın perimetri 20 sm-dir.",
						visual: "P = 4 × 5 = 20 sm"
					},
					{
						title: "Düzbucaqlı",
						text: "Düzbucaqlının uzunluğu ilə enini topla, sonra 2-yə vur. Tərəfləri 6 sm və 3 sm-dirsə, perimetri 18 sm-dir.",
						visual: "P = 2 × (6 + 3) = 18 sm"
					}
				]
			}]
		}]
	},
	{
		id: "ingilis",
		name: "İngilis dili",
		about: "İlk cümlələr və yeni sözlər",
		topics: [
			{
				title: "Unit 4",
				lessons: [{
					id: "ing-3-tobe",
					title: "am, is, are",
					about: "Kiməm? Kimdir?",
					cards: [{
						title: "Üç dost",
						text: "I sözü ilə \"am\" işlənir. He, she, it sözləri ilə \"is\" işlənir. You, we, they sözləri ilə \"are\" işlənir.",
						visual: "I am · she is · we are",
						say: "I am. She is. We are."
					}, {
						title: "İnkar",
						text: "İnkar üçün \"not\" əlavə edirik: \"I am not tired.\" Mən yorğun deyiləm.",
						visual: "I am not tired.",
						say: "I am not tired."
					}]
				}]
			},
			{
				title: "Unit 7",
				lessons: [{
					id: "ing-3-yer",
					title: "in, on, under",
					about: "Pişik haradadır?",
					cards: [{
						title: "Harada?",
						text: "In: içində. On: üstündə. Under: altında.",
						visual: "in · on · under",
						say: "in, on, under"
					}, {
						title: "Nümunə",
						text: "\"The cat is under the table.\" Pişik stolun altındadır.",
						visual: "🐱",
						say: "The cat is under the table."
					}]
				}]
			},
			{
				title: "Unit 3",
				lessons: [{
					id: "ing-3-geyim",
					title: "Bədən və geyim",
					about: "Head, shoulders, knees and toes",
					cards: [{
						title: "Bədən üzvləri",
						text: "Baş: head. Əl: hand. Ayaq: foot. Göz: eye. Burun: nose.",
						visual: "👁️ 👃 ✋ 🦶",
						say: "head, hand, foot, eye, nose"
					}, {
						title: "Geyimlər",
						text: "Papaq: hat. Köynək: shirt. Ayaqqabı: shoes. Gödəkçə: jacket.",
						visual: "🎩 👕 👟 🧥",
						say: "hat, shirt, shoes, jacket"
					}]
				}]
			}
		]
	},
	{
		id: "heyat",
		name: "Həyat bilgisi",
		about: "Cəmiyyət, sağlamlıq, təbiət və təhlükəsizlik",
		topics: [
			{
				title: "İnsan və sağlamlıq",
				lessons: [{
					id: "hey-3-beden",
					title: "Bədən üzvləri",
					about: "İçimizdəki komanda",
					cards: [
						{
							title: "Orqanlar",
							text: "Ürək qanı bütün bədənə vurur, ağciyərlər nəfəs alır, mədə yeməyi həzm edir, beyin hamısını idarə edir.",
							visual: "ürək · ağciyər · beyin"
						},
						{
							title: "Beş duyğu",
							text: "Görmə, eşitmə, qoxu, dad və toxunma ilə dünyanı tanıyırıq.",
							visual: "👁️ 👂 👃 👅 ✋"
						},
						{
							title: "Bədənimizi qoruyaq",
							text: "Yaxşı yat, meyvə-tərəvəz ye, su iç və hər gün hərəkət et. Bədənin sənə təşəkkür edəcək!",
							visual: "🥕 💧 😴 ⚽"
						}
					]
				}]
			},
			{
				title: "Əlavə dərslər",
				lessons: [
					{
						id: "hey-3-veten",
						title: "Vətənim Azərbaycan",
						about: "Rəmzlər və şəhərlər",
						cards: [{
							title: "Bayrağımız",
							text: "Dövlət bayrağımız üçrənglidir: yuxarıdan aşağı mavi, qırmızı, yaşıl. Ortasında aypara və səkkizguşəli ulduz var.",
							visual: "mavi · qırmızı · yaşıl"
						}, {
							title: "Paytaxt",
							text: "Azərbaycanın paytaxtı Bakıdır. Bakı Xəzər dənizinin sahilində yerləşir. Qız qalası onun ən məşhur abidələrindəndir.",
							visual: "🏰"
						}]
					},
					{
						id: "teb-3-bitki",
						title: "Bitki necə yaşayır?",
						about: "Kökdən çiçəyə",
						cards: [{
							title: "Bitkinin hissələri",
							text: "Kök torpaqdan su alır, gövdə suyu yuxarı aparır, yarpaq qida hazırlayır, çiçəkdən meyvə və toxum yaranır.",
							visual: "kök → gövdə → yarpaq → çiçək"
						}, {
							title: "Yarpaq mətbəxi",
							text: "Yarpaq günəş işığı, su və havadakı karbon qazından qida düzəldir. Bu zaman bizə lazım olan oksigen ayrılır.",
							visual: "☀️ + 💧 → 🍃"
						}]
					},
					{
						id: "teb-3-qida",
						title: "Qida zənciri",
						about: "Kim kimi yeyir?",
						cards: [{
							title: "Zəncir necə qurulur?",
							text: "Ot günəşin köməyi ilə böyüyür, dovşan otu yeyir, tülkü dovşanı ovlayır. Buna qida zənciri deyilir.",
							visual: "🌿 → 🐇 → 🦊"
						}, {
							title: "Hər halqa vacibdir",
							text: "Bir canlı azalsa, digərləri də çətinlik çəkir. Ona görə bütün canlıları qorumalıyıq.",
							visual: "🔗"
						}]
					},
					{
						id: "teb-3-dovran",
						title: "Suyun dövranı",
						about: "Damlanın səyahəti",
						cards: [{
							title: "Səyahət başlayır",
							text: "Günəş suyu qızdırır, su buxarlanıb göyə qalxır. Orada soyuyub bulud olur.",
							visual: "☀️ → 💨 → ☁️"
						}, {
							title: "Evə qayıdış",
							text: "Buluddakı damlalar ağırlaşıb yağış və ya qar kimi yerə düşür və çaylarla dənizə qayıdır.",
							visual: "🌧️ → 🏞️ → 🌊"
						}]
					}
				]
			},
			{
				title: "Yer və Ay",
				lessons: [{
					id: "teb-3-gunes",
					title: "Yer kürəsi və Ay",
					about: "Kosmosa ilk addım",
					cards: [
						{
							title: "Gecə və gündüz",
							text: "Yer öz oxu ətrafında 24 saata bir dəfə fırlanır. Günəşə baxan tərəfdə gündüz, o biri tərəfdə gecə olur.",
							visual: "☀️ 🌍 🌙"
						},
						{
							title: "Bir il",
							text: "Yer Günəşin ətrafında təxminən 365 günə dolanır. Yerin oxu əyridir, ona görə fəsillər dəyişir.",
							visual: "🌍 ↻ ☀️ = 365 gün"
						},
						{
							title: "Yerin peyki",
							text: "Ay Yerin ətrafında fırlanır. Onun öz işığı yoxdur, Günəşin işığını əks etdirir.",
							visual: "🌙"
						}
					]
				}]
			},
			{
				title: "Təhlükəsizlik və qaydalar",
				lessons: [{
					id: "hey-3-komek",
					title: "Təcili yardım nömrələri",
					about: "Kimə zəng edək?",
					cards: [
						{
							title: "Üç vacib nömrə",
							text: "101 yanğınsöndürənlər, 102 polis, 103 təcili tibbi yardımdır. Bu üç nömrəni yadda saxla!",
							visual: "🚒 101 · 🚓 102 · 🚑 103"
						},
						{
							title: "Hansına zəng edim?",
							text: "Kimsə ağır xəstələnsə və ya yaralansa, 103-ə zəng et. Yanğın olsa, 101-ə, polis lazım olsa, 102-yə. 112 isə Fövqəladə Hallar Nazirliyinin nömrəsidir. Zarafat üçün zəng etmək olmaz!",
							visual: "🤒 → 103"
						},
						{
							title: "Nə deməliyəm?",
							text: "Sakit ol. Adını, harada olduğunu və nə baş verdiyini de. Operator icazə verməyincə telefonu qapatma.",
							visual: "Kim? Harada? Nə olub?"
						},
						{
							title: "Yanğın olsa",
							text: "Heç nə götürmə, dərhal çölə çıx və böyükləri çağır. Tüstü varsa, aşağı əyilərək hərəkət et. Liftə minmə.",
							visual: "🚪 🏃"
						}
					]
				}]
			}
		]
	},
	{
		id: "informatika",
		name: "İnformatika",
		about: "Kompüter, alqoritm və internet",
		topics: [
			{
				title: "Kompüter",
				lessons: [{
					id: "inf-3-hisseler",
					title: "Kompüterin hissələri",
					about: "Hansı hissə nə iş görür?",
					cards: [
						{
							title: "Məlumatı daxil edirik",
							text: "Klaviatura ilə yazırıq, siçan ilə seçirik, mikrofonla səs yazırıq. Bunlar daxiletmə qurğularıdır.",
							visual: "⌨️ 🖱️ 🎤"
						},
						{
							title: "Nəticəni görürük",
							text: "Ekran şəkli göstərir, dinamik səsi çıxarır, printer kağıza çap edir. Bunlar xaricetmə qurğularıdır.",
							visual: "🖥️ 🔊 🖨️"
						},
						{
							title: "Kompüterin \"beyni\"",
							text: "Prosessor bütün əmrləri yerinə yetirir. Yaddaş isə şəkilləri, mətnləri və oyunları saxlayır.",
							visual: "prosessor + yaddaş"
						}
					]
				}]
			},
			{
				title: "Alqoritm",
				lessons: [{
					id: "inf-3-alqoritm",
					title: "Alqoritm",
					about: "Addım-addım düşünürük",
					cards: [
						{
							title: "Alqoritm nədir?",
							text: "Bir işi görmək üçün düzgün sıra ilə yazılmış addımlara alqoritm deyilir. Yemək resepti də alqoritmdir!",
							visual: "1 → 2 → 3"
						},
						{
							title: "Sıra vacibdir",
							text: "Diş fırçalamaq: fırçanı islat, məcun qoy, dişlərini fırçala, ağzını yaxala. Addımların yeri dəyişsə, iş alınmaz.",
							visual: "🪥 → 🦷 → 💧"
						},
						{
							title: "Təkrar",
							text: "Eyni addımı bir neçə dəfə etmək lazımdırsa, \"4 dəfə təkrar et\" deyirik. Kvadrat çəkmək üçün: irəli get, sağa dön və bunu 4 dəfə təkrar et.",
							visual: "4 × (irəli, sağa dön)"
						}
					]
				}]
			},
			{
				title: "Əlavə dərslər",
				lessons: [{
					id: "inf-3-tehlukesiz",
					title: "İnternetdə təhlükəsizlik",
					about: "Ağıllı istifadəçinin qaydaları",
					cards: [
						{
							title: "Şəxsi məlumatı qoru",
							text: "Ünvanını, telefon nömrəni, məktəbinin adını və parolunu internetdə heç kimə yazma.",
							visual: "🔒"
						},
						{
							title: "Tanımadığın adamlar",
							text: "Tanımadığın adam sənə yazsa, cavab vermə və dərhal valideyninə göstər. Bu, sənin günahın deyil.",
							visual: "✋"
						},
						{
							title: "Hər şey doğru deyil",
							text: "İnternetdə yazılan hər şey həqiqət olmur. Şübhələnəndə müəllimindən və ya valideynindən soruş.",
							visual: "🤔"
						}
					]
				}]
			}
		]
	},
	{
		id: "mentiq",
		name: "Məntiq",
		about: "Tapmacalar və ağıllı düşüncə",
		topics: [{
			title: "Düşünürük və tapırıq",
			lessons: [{
				id: "men-3-qanun",
				title: "Qanunauyğunluq",
				about: "Növbəti nə gələcək?",
				cards: [
					{
						title: "Təkrarlanan sıra",
						text: "Sıraya diqqətlə bax və təkrarlanan hissəni tap. Burada ulduz və ay növbə ilə gəlir, deməli növbəti ulduzdur.",
						visual: "⭐ 🌙 ⭐ 🌙 ❓"
					},
					{
						title: "Ədədlər sırası",
						text: "Qonşu ədədlərin fərqinə bax. 3, 6, 9, 12 sırasında hər ədəd 3 artır, növbəti 15-dir.",
						visual: "3, 6, 9, 12, ❓"
					},
					{
						title: "Dəyişən addım",
						text: "Bəzən addımın özü də böyüyür. 1, 2, 4, 7 sırasında əvvəlcə 1, sonra 2, sonra 3 əlavə olunur. Növbəti addım 4-dür: 7 + 4 = 11.",
						visual: "1, 2, 4, 7, ❓"
					}
				]
			}, {
				id: "men-3-artiq",
				title: "Artıq olanı tap",
				about: "Oxşar və fərqli cəhətlər",
				cards: [{
					title: "Ortaq cəhəti axtar",
					text: "Əvvəlcə soruş: bunları nə birləşdirir? Alma, armud və banan meyvədir. Kök isə tərəvəzdir, deməli artıqdır.",
					visual: "🍎 🍐 🍌 🥕"
				}, {
					title: "Birdən çox cavab",
					text: "Bəzən fərqli cavablar da doğru ola bilər. Əsas odur ki, fikrini izah edə biləsən: \"çünki...\"",
					visual: "Niyə? Çünki..."
				}]
			}]
		}, {
			title: "Mühakimə",
			lessons: [{
				id: "men-3-dogru",
				title: "Doğru, yoxsa yalan?",
				about: "Fikirləri yoxlayırıq",
				cards: [
					{
						title: "Doğru və yalan fikir",
						text: "\"Balıq suda yaşayır\" doğru fikirdir. \"Pişik uçur\" yalan fikirdir. Fikri yoxlamaq üçün sübut axtarırıq.",
						visual: "✅ ❌"
					},
					{
						title: "\"Hamısı\" və \"bəzisi\"",
						text: "\"Bütün quşlar uçur\" yalandır, çünki pinqvin uça bilmir. Bir nümunə kifayətdir ki, \"hamısı\" sözü yanlış olsun.",
						visual: "🐧"
					},
					{
						title: "Əgər, onda",
						text: "Əgər yağış yağırsa, onda yer islanır. Amma yer islaqdırsa, bu hələ yağış yağdığını sübut etmir: bəlkə kimsə bağı sulayıb!",
						visual: "🌧️ → 💦"
					}
				]
			}]
		}]
	},
	musiqi,
	incesenet,
	texnologiya
].map(byBook);
var hidden = /* @__PURE__ */ new Set();
var openLessons = (lessons) => lessons.filter((l) => !hidden.has(l.id));
/** Lessons of a subject that children can open */
var lessonsOf = (s) => openLessons(s.topics.flatMap((t) => t.lessons));
var byId = new Map(SUBJECTS.flatMap((subject) => lessonsOf(subject).map((lesson) => [lesson.id, {
	subject,
	lesson
}])));
/** Also finds hidden lessons, so that old results keep their names */
var findLesson = (id) => byId.get(id);
// src/server/catalogue.ts
/** Activity on a lesson an admin has just hidden still counts; unknown lessons do not. */
var isHiddenOrUnknown = (id) => !findLesson(id);
// src/utils/questions.ts
/** Same seed, same questions: tests can be rebuilt and checked, also on a server later */
function rng(seed) {
	let s = seed >>> 0;
	const next = () => {
		s = s + 0x6d2b79f5 >>> 0;
		let t = s;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
	const int = (min, max) => min + Math.floor(next() * (max - min + 1));
	return {
		int,
		shuffle: (list) => {
			const a = [...list];
			for (let i = a.length - 1; i > 0; i--) {
				const j = int(0, i);
				[a[i], a[j]] = [a[j], a[i]];
			}
			return a;
		}
	};
}
/** Shuffles, but never returns the solved order */
function scramble(r, w) {
	const s = r.shuffle(w);
	return s.join("|") === w.join("|") ? [...w.slice(1), w[0]] : s;
}
var builders = (r) => ({
	c: (q, right, wrong, e, x = {}) => {
		const o = r.shuffle([right, ...wrong].map(String));
		return {
			t: "choice",
			q,
			o,
			a: o.indexOf(String(right)),
			e,
			...x
		};
	},
	n: (q, a, e, x = {}) => ({
		t: "number",
		q,
		a,
		e,
		...x
	}),
	o: (q, w, e, x = {}) => ({
		t: "order",
		q,
		w,
		s: scramble(r, w),
		e,
		...x
	}),
	m: (q, p, e) => ({
		t: "match",
		q,
		p,
		r: scramble(r, p.map((x) => x[1])),
		e
	})
});
function isCorrect(q, a) {
	switch (q.t) {
		case "choice":
		case "number": return a === q.a;
		case "order": return Array.isArray(a) && a.length === q.w.length && a.every((w, i) => w === q.w[i]);
		case "match": return typeof a === "number" && a <= 1;
	}
}
// src/content/grade-3/questions-arts.ts
/** Questions for music, art and technology */
var ARTS = {
	"mus-3-himn": {
		practice: ({ c, m, n }) => [
			c("Musiqi yazan insana nə deyilir?", "Bəstəkar", ["Rəssam", "Memar"], "Bəstəkar musiqi yazır.", { v: "🎼" }),
			m("Himnimizi kim yaradıb?", [["Musiqisi", "Üzeyir Hacıbəyli"], ["Sözləri", "Əhməd Cavad"]], "Musiqi Üzeyir Hacıbəylinin, sözlər Əhməd Cavadındır."),
			n("Milli Musiqi Günü sentyabrın neçəsində qeyd olunur?", 18, "18 sentyabr Üzeyir Hacıbəylinin doğum günüdür."),
			c("Himn səslənəndə nə edirik?", "Ayağa qalxıb dinləyirik", ["Oturub söhbət edirik", "Otaqdan çıxırıq"], "Himnə hörmət Vətənə hörmətdir.", { v: "🎶" })
		],
		quiz: ({ c }) => [
			c("Milli Musiqi Günü kimin doğum günüdür?", "Üzeyir Hacıbəylinin", ["Əhməd Cavadın", "Lətif Kərimovun"], "O, 18 sentyabrda anadan olub."),
			c("Milli Musiqi Günü hansı aydadır?", "Sentyabrda", ["Yanvarda", "Mayda"], "Hər il 18 sentyabrda qeyd edirik.", { v: "📅" }),
			c("\"Koroğlu\" operasının musiqisini kim yazıb?", "Üzeyir Hacıbəyli", ["Əhməd Cavad", "Nizami Gəncəvi"], "\"Koroğlu\" Üzeyir Hacıbəylinin məşhur operasıdır."),
			c("Əhməd Cavad himn üçün nə yazıb?", "Sözlərini", ["Musiqisini", "Rəqsini"], "O, himnin sözlərinin müəllifidir.", { v: "✍️" }),
			c("Dövlət rəmzlərimizdən biri hansıdır?", "Himn", ["Marş", "Rəqs"], "Himn, bayraq və gerb dövlət rəmzləridir.")
		]
	},
	"mus-3-ritm": {
		practice: ({ c, m }) => [
			c("Ritmi necə göstərmək olar?", "Əl çalmaqla", ["Gözümüzü yummaqla", "Rəng çəkməklə"], "Əl çalmaq, addımlamaq və nağara vurmaq ritmi göstərir.", { v: "👏" }),
			m("Sözü mənası ilə birləşdir.", [
				["temp", "sürət"],
				["forte", "güclü səs"],
				["piano", "zəif səs"]
			], "Temp sürəti, forte və piano səsin gücünü bildirir."),
			c("Marş nə üçün yazılır?", "Yürüş üçün", ["Yatmaq üçün", "Oxu dərsi üçün"], "Marşın ritmi addımlamağa kömək edir."),
			c("Laylanın tempi adətən necə olur?", "Asta", ["Çox tez", "Marş kimi"], "Layla körpəni sakitləşdirir.", { v: "👶" })
		],
		quiz: ({ c }) => [
			c("Musiqinin sürətinə nə deyilir?", "Temp", ["Rəng", "Refren"], "Temp tez və ya asta ola bilər."),
			c("Səsin gücü ilə bağlı söz hansıdır?", "Dinamika", ["Temp", "Ansambl"], "Dinamika səsin güclü və ya zəif olmasını bildirir."),
			c("Notlarda \"f\" hərfi nə deməkdir?", "Güclü", ["Zəif", "Asta"], "f \"forte\", yəni güclü deməkdir.", { v: "f" }),
			c("Körpə yatır. Mahnını necə oxuyaq?", "Piano", ["Forte", "Qışqıraraq"], "Piano zəif səslə oxumaq deməkdir.", { v: "😴" }),
			c("Əsgərlər hansı musiqi ilə addımlayır?", "Marş", ["Layla", "Variasiya"], "Marş aydın ritmli yürüş musiqisidir.", { v: "🥁" })
		]
	},
	"mus-3-forma": {
		practice: ({ c, m, n, o }) => [
			n("A-B-A forması neçə hissədən ibarətdir?", 3, "A, B və yenə A: üç hissə."),
			o("Rondonu düz: refrendən başla, eyni epizod təkrarlanmasın.", [
				"refren",
				"1-ci epizod",
				"yenə refren",
				"2-ci epizod",
				"sonda refren"
			], "Refren hər epizoddan sonra geri qayıdır: A-B-A-C-A."),
			m("Formanı izahı ilə birləşdir.", [
				["rondo", "refren geri qayıdır"],
				["variasiya", "melodiya hər dəfə dəyişir"],
				["A-B", "iki fərqli hissə"]
			], "Hər formanın öz quruluşu var."),
			c("Rondoda təkrarlanan hissə necə adlanır?", "Refren", ["Epizod", "Mizrab"], "Refren ən azı üç dəfə səslənir.")
		],
		quiz: ({ c, n }) => [
			c("A-B-A formasında hansı hissələr eynidir?", "Birinci və üçüncü", ["Birinci və ikinci", "İkinci və üçüncü"], "Eyni hərf eyni musiqi deməkdir."),
			n("A-B-A-C-A rondosunda refren neçə dəfə səslənir?", 3, "A hərfi üç dəfə yazılıb."),
			c("Eyni melodiya hər dəfə bir az dəyişirsə, bu nədir?", "Variasiya", ["Himn", "Refren"], "Variasiya \"dəyişiklik\" deməkdir."),
			c("Rondoda refrenlərin arasında nə səslənir?", "Epizod", ["Afişa", "Himn"], "Epizodlar bir-birindən fərqlənir."),
			c("İki fərqli hissəli əsəri necə işarə edirik?", "A-B", ["A", "A-A"], "Fərqli hissələrə fərqli hərf qoyuruq.")
		]
	},
	"mus-3-alet": {
		practice: ({ c, m }) => [
			m("Aləti növü ilə birləşdir.", [
				["nağara", "zərb"],
				["tütək", "nəfəs"],
				["kamança", "simli"]
			], "Nağaranı vururuq, tütəyi üfürürük, kamançanın simləri var."),
			c("Hansı alət üfürərək çalınır?", "Ney", ["Tar", "Dəf"], "Ney nəfəs alətidir.", { v: "🌬️" }),
			c("Tar nə ilə çalınır?", "Mizrabla", ["Kamanla", "Çubuqla"], "Mizrabla tarın simlərinə toxunurlar."),
			m("Milli alətimizə bənzəyən Avropa alətini tap.", [
				["çəng", "arfa"],
				["kamança", "skripka"],
				["tar", "gitara"]
			], "Çəng və arfanın simləri dartılır, kamança və skripka kamanla, tar və gitara mizrabla çalınır.")
		],
		quiz: ({ c }) => [
			c("Hansı zərb alətidir?", "Dəf", ["Kamança", "Fleyta"], "Dəfi əllə vururlar."),
			c("Kamança nə ilə çalınır?", "Kamanla", ["Mizrabla", "Nəfəslə"], "Skripka kimi kamança da kamanla çalınır.", { v: "🎻" }),
			c("Birlikdə çıxış edən musiqiçilər dəstəsi nədir?", "Ansambl", ["Afişa", "Epizod"], "Ansambl birgə ifa deməkdir."),
			c("Hansı qədim milli simli alətimizdir?", "Qanun", ["Skripka", "Baraban"], "Qanunun çoxlu simi var."),
			c("Üfürməyi dayandırsaq, hansı alət susar?", "Tütək", ["Nağara", "Tar"], "Tütək nəfəslə səslənir.")
		]
	},
	"inc-3-reng": {
		practice: ({ c, m }) => [
			m("Rəngləri qarışdır.", [
				["sarı + göy", "yaşıl"],
				["sarı + qırmızı", "narıncı"],
				["qırmızı + göy", "bənövşəyi"]
			], "İki əsas rəngdən bir qarışıq rəng alınır."),
			c("Hansı əsas rəngdir?", "Qırmızı", ["Yaşıl", "Narıncı"], "Əsas rənglər sarı, qırmızı və göydür."),
			c("Hansı isti rəngdir?", "Narıncı", ["Göy", "Bənövşəyi"], "Narıncı odu və günəşi xatırladır.", { v: "🔥" }),
			m("Kontrast cütləri tap.", [
				["qırmızı", "yaşıl"],
				["sarı", "bənövşəyi"],
				["göy", "narıncı"]
			], "Bu rənglər rəng dairəsində üz-üzə durur.")
		],
		quiz: ({ c, n }) => [
			n("Neçə əsas rəng var?", 3, "Sarı, qırmızı və göy.", { v: "🎨" }),
			c("Yaşıl almaq üçün hansı rəngləri qarışdıraq?", "Sarı və göy", ["Sarı və qırmızı", "Qırmızı və göy"], "Sarı və göydən yaşıl alınır.", { v: "🟢" }),
			c("Qışın soyuğunu çəkmək istəyirsən. Hansı rəng uyğundur?", "Göy", ["Narıncı", "Qırmızı"], "Göy soyuq rəngdir.", { v: "❄️" }),
			c("Qırmızı gül hansı rəngin yanında ən parlaq görünər?", "Yaşıl", ["Narıncı", "Çəhrayı"], "Qırmızı və yaşıl kontrast rənglərdir.", { v: "🌹" }),
			c("Bir-birindən kəskin fərqlənən rənglər necə adlanır?", "Kontrast", ["Solğun", "Şəffaf"], "Kontrast \"əks\" deməkdir.")
		]
	},
	"inc-3-xalca": {
		practice: ({ c, m }) => [
			m("Sözü mənası ilə birləşdir.", [
				["hana", "xalça dəzgahı"],
				["əriş", "uzununa ip"],
				["ilmə", "kiçik düyün"]
			], "Hanada ərişə ilmələr vurulur."),
			c("Sıranın davamını tap: 🔷🔶🔷🔶🔷 ...", "🔶", ["🔷", "⬛"], "Mavi və narıncı növbələşir. Bu, rəng ritmidir."),
			c("Xalça, əsasən, nədən toxunur?", "Yun iplərdən", ["Kağızdan", "Şüşədən"], "Yun ip möhkəm və istidir.", { v: "🐑" }),
			c("Təkrarlanan naxışlardan nə yaranır?", "Ornament", ["Portret", "Heykəl"], "Naxış ardıcıl təkrarlananda ornament olur.")
		],
		quiz: ({ c, o }) => [
			c("Lətif Kərimov kim idi?", "Xalçaçı rəssam", ["Bəstəkar", "Kosmonavt"], "O, çoxlu xalça naxışı yaradıb."),
			c("Xalça hansı dəzgahda toxunur?", "Hanada", ["Pərgarda", "Pyedestalda"], "Hana xalça toxumaq üçün dəzgahdır."),
			c("Naxışda forma və rənglərin növbələşməsi nədir?", "Ritm", ["Temp", "Kölgə"], "Ritm həm musiqidə, həm də naxışda var."),
			c("Xalça Muzeyi hansı şəhərdədir?", "Bakıda", ["Şəkidə", "Lənkəranda"], "Muzey Bakıda yerləşir.", { v: "🏛️" }),
			o("Yeni xalça necə yaranır? Sıra ilə düz.", [
				"naxışı çəkirlər",
				"ərişi hanaya çəkirlər",
				"ilmələri vururlar",
				"xalça hazırdır"
			], "Əvvəlcə naxış düşünülür, sonra toxunur.")
		]
	},
	"inc-3-janr": {
		practice: ({ c, m }) => [
			m("Janrı mövzusu ilə birləşdir.", [
				["portret", "insan"],
				["mənzərə", "təbiət"],
				["natürmort", "meyvə və qablar"]
			], "Rəsmin mövzusu onun janrını göstərir."),
			c("Qrafika əsəri nə ilə çəkilir?", "Karandaşla", ["Yağlı boya ilə", "Plastilinlə"], "Qrafikada xətlər əsasdır.", { v: "✏️" }),
			c("Uzaqdakı ağacı necə çəkək?", "Kiçik", ["Ən böyük", "Yaxındakı ilə eyni"], "Uzaqdakı əşya kiçik və solğun görünür.", { v: "🌲" }),
			c("Rəsm vərəqin küncünə sıxılıb. Nəyi düzəltmək lazımdır?", "Kompozisiyanı", ["Çərçivəni", "Rəssamın adını"], "Kompozisiya hissələrin düzgün yerləşməsidir.")
		],
		quiz: ({ c }) => [
			c("Ofa nənəsinin üzünü çəkdi. Bu nədir?", "Portret", ["Mənzərə", "Natürmort"], "Portretdə insan təsvir olunur.", { v: "👵" }),
			c("Rəsmdə dağlar və çay var. Bu nədir?", "Mənzərə", ["Portret", "Natürmort"], "Mənzərədə təbiət çəkilir.", { v: "🏞️" }),
			c("Masanın üstündəki nar və səhəngin rəsmi nədir?", "Natürmort", ["Portret", "Mənzərə"], "Natürmortda əşyalar və meyvələr çəkilir."),
			c("Əlvan boyalarla çəkilən əsər necə adlanır?", "Rəngkarlıq", ["Qrafika", "Memarlıq"], "Rəngkarlığın əsas vasitəsi rəngdir.", { v: "🖌️" }),
			c("İki eyni evdən biri rəsmdə daha böyükdür. O haradadır?", "Yaxında", ["Uzaqda", "Göydə"], "Yaxındakı əşya daha böyük görünür.", { v: "🏠" })
		]
	},
	"inc-3-seher": {
		practice: ({ c, m }) => [
			m("Kim nə yaradır?", [
				["memar", "bina"],
				["heykəltəraş", "heykəl"],
				["xalçaçı", "xalça"]
			], "Hər sənətkarın öz işi var."),
			c("Şirvanşahlar sarayı Bakının hansı yerindədir?", "İçərişəhərdə", ["Bulvarda", "Hava limanında"], "Qız qalası da oradadır.", { v: "🏰" }),
			c("Heykəlin altlığı necə adlanır?", "Pyedestal", ["Hana", "Eskiz"], "Heykəl pyedestalın üstündə durur."),
			c("Muzeydə eksponata toxunmaq olar?", "Xeyr", ["Bəli", "Yalnız bir dəfə"], "Toxunsaq, nadir əşyalar korlana bilər.", { v: "🖐️" })
		],
		quiz: ({ c }) => [
			c("Muzeydə göstərilən əşyaya nə deyilir?", "Eksponat", ["Refren", "Trafaret"], "Eksponatlar muzeydə qorunur."),
			c("Paytaxtımızın rəmzi sayılan qala hansıdır?", "Qız qalası", ["Əlincə qalası", "Gülüstan qalası"], "Qız qalası Bakıdadır."),
			c("Tarixi şəxsə həsr olunan heykəl nədir?", "Abidə", ["Fənər", "Natürmort"], "Abidə tarixi şəxsi xatırladır."),
			c("Heykəl şəkildən nə ilə fərqlənir?", "Həcmlidir", ["Həmişə yaşıldır", "Yalnız kağızda olur"], "Heykələ hər tərəfdən baxmaq olar.", { v: "🗿" }),
			c("Muzeydə necə davranırıq?", "Sakit danışırıq", ["Qaçırıq", "Bərkdən mahnı oxuyuruq"], "Belə davransaq, hamı əsərlərə rahat baxar.")
		]
	},
	"tex-3-alet": {
		practice: ({ c, m }, r) => {
			const a = r.int(2, 9);
			return [
				m("Aləti işi ilə birləşdir.", [
					["xətkeş", "ölçür"],
					["qayçı", "kəsir"],
					["pərgar", "dairə çəkir"]
				], "Hər işin öz aləti var."),
				c("Qayçını dostuna necə verirsən?", "Dəstəyi ona tərəf", ["Ucu ona tərəf", "Ataraq"], "Belə versən, heç kim əlini kəsməz.", { v: "✂️" }),
				c("İynəni harada saxlayırıq?", "İynə qabında", ["Ağzımızda", "Cibimizdə"], "İynə itsə, kiməsə bata bilər.", { v: "🧵" }),
				c(`Pərgarın ayaqlarını ${a} sm açıb dairə çəkdik. Dairənin radiusu neçədir?`, `${a} sm`, [`${a * 2} sm`, `${a + 1} sm`], "Pərgarın açılışı dairənin radiusuna bərabərdir.")
			];
		},
		quiz: ({ c }) => [
			c("Mismarı nə ilə vururuq?", "Çəkiclə", ["Xətkeşlə", "İynə ilə"], "Çəkic zərbə alətidir.", { v: "🔨" }),
			c("Radius hansı məsafədir?", "Mərkəzdən kənara qədər", ["Dairənin ətrafı", "Vərəqin uzunluğu"], "Radius mərkəzi çevrə ilə birləşdirir.", { v: "⭕" }),
			c("Yapışqanla işləyəndən sonra nə edirik?", "Əllərimizi yuyuruq", ["Gözümüzü ovuşdururuq", "Yemək yeyirik"], "Yapışqan gözə və ağıza düşməməlidir."),
			c("Hansı hərəkət təhlükəlidir?", "Qayçı ilə qaçmaq", ["Masada oturub kəsmək", "Qayçını qutuya qoymaq"], "Yıxılsan, yaralana bilərsən."),
			c("Hansı deşici alətdir?", "İynə", ["Xətkeş", "Fırça"], "İynənin ucu itidir.")
		]
	},
	"tex-3-meiset": {
		practice: ({ c, m, n }) => [
			n("Gündə ən azı neçə dəfə diş fırçalamaq lazımdır?", 2, "Səhər və yatmazdan əvvəl.", { v: "🦷" }),
			m("Süfrədə yerini tap.", [
				["çəngəl", "solda"],
				["bıçaq", "sağda"],
				["boşqab", "ortada"]
			], "Çəngəl solda, bıçaq və qaşıq sağda olur."),
			c("Əlləri nə vaxt yuyuruq?", "Yeməkdən əvvəl", ["Yalnız bayramda", "Yalnız yayda"], "Yeməkdən əvvəl və gəzintidən sonra əlləri sabunla yuyuruq.", { v: "🧼" }),
			c("Duz uzaqdadır. Nə edirsən?", "Xahiş edirəm, versinlər", ["Masanın üstündən dartınıram", "Qışqırıram"], "Nəzakətli xahiş hamının xoşuna gəlir.", { v: "🧂" })
		],
		quiz: ({ c }) => [
			c("Ağzında yemək var, sənə sual verdilər. Nə edirsən?", "Əvvəlcə uduram", ["Dərhal danışıram", "Süfrədən qaçıram"], "Dolu ağızla danışmaq həm ədəbsizlik, həm də təhlükəlidir."),
			c("Əlimizi yumasaq, nə ola bilər?", "Xəstələnə bilərik", ["Boyumuz uzanar", "Heç nə"], "Mikroblar əldən ağıza keçir.", { v: "🦠" }),
			c("Çəngəl boşqabın hansı tərəfinə qoyulur?", "Soluna", ["Sağına", "Altına"], "Çəngəl solda, bıçaq sağda olur.", { v: "🍴" }),
			c("Artıq qalan çörəyi nə edək?", "Saxlayıb sonra yeyək", ["Zibilə ataq", "Yerə ataq"], "Çörəkdə çox insanın əməyi var.", { v: "🍞" }),
			c("Hansı iş özünə xidmətdir?", "Yatağını yığmaq", ["Televizora baxmaq", "Yatmaq"], "Öz işini özün görmək böyüməkdir.", { v: "🛏️" })
		]
	},
	"tex-3-elisi": {
		practice: ({ c, m, o }) => [
			m("İşi materialı ilə birləşdir.", [
				["yapma", "plastilin"],
				["tikiş", "iynə və sap"],
				["origami", "bütöv kağız"]
			], "Hər əl işinin öz materialı var."),
			o("Aplikasiyanın sırasını düz.", [
				"hissələri çək",
				"qayçı ilə kəs",
				"fona yapışdır"
			], "Əvvəlcə çəkirik, sonra kəsirik, sonda yapışdırırıq."),
			c("Kiçik hissələrdən yığılan şəkil necə adlanır?", "Mozaika", ["Portret", "Radius"], "Mozaikada hissələr yan-yana düzülür.", { v: "🟦🟥🟩" }),
			c("Plastilindən ahtapot düzəldirik. Neçə ayaq lazımdır?", "8", ["4", "6"], "Ahtapota səkkizayaq da deyirlər.", { v: "🐙" })
		],
		quiz: ({ c }) => [
			c("Kağızdan kəsilən hissələri fona yapışdırdıq. Bu nədir?", "Aplikasiya", ["Origami", "Tikiş"], "Aplikasiyada hissələr fona yapışdırılır."),
			c("Origamidə əsas iş nədir?", "Kağızı qatlamaq", ["Kağızı yandırmaq", "Kağızı islatmaq"], "Origami kağızqatlama sənətidir.", { v: "🐦" }),
			c("Hansı fiqur həcmlidir?", "Plastilindən zebr", ["Karandaşla çəkilən zebr", "Kitabdakı zebr şəkli"], "Yapma fiquruna hər tərəfdən baxmaq olar.", { v: "🦓" }),
			c("Muncuqdan nə düzəltmək olar?", "Mozaika", ["Origami", "Mis qazan"], "Muncuqları yan-yana düzürük."),
			c("Parçanın qırağına kənar tikişi niyə vururuq?", "Sökülməsin deyə", ["Uzansın deyə", "İslansın deyə"], "Kənar tikişi qırağı möhkəm saxlayır.", { v: "🧵" })
		]
	},
	"tex-3-neqliyyat": {
		practice: ({ c, m }) => [
			m("Harada hərəkət edir?", [
				["təyyarə", "havada"],
				["gəmi", "suda"],
				["avtobus", "yolda"]
			], "Nəqliyyat yerdə, suda və havada olur."),
			c("Metro qatarı əsasən harada gedir?", "Yerin altında", ["Suda", "Havada"], "Metro yeraltı nəqliyyatdır.", { v: "🚇" }),
			m("Evdəki köməkçini işi ilə birləşdir.", [
				["soyuducu", "yeməyi qoruyur"],
				["tozsoran", "tozu yığır"],
				["paltaryuyan", "paltarı yuyur"]
			], "Bu maşınlar ev işini asanlaşdırır."),
			c("Elektrik cihazına necə toxunmaq olmaz?", "Yaş əllə", ["Quru əllə", "Böyüklərin yanında"], "Su cərəyanı keçirir, bu çox təhlükəlidir.", { v: "🔌" })
		],
		quiz: ({ c }) => [
			c("Tanker nə daşıyır?", "Neft", ["Yalnız sərnişin", "Qar"], "Tanker maye yük daşıyan gəmidir.", { v: "🚢" }),
			c("Hansı hava nəqliyyatıdır?", "Vertolyot", ["Qatar", "Qayıq"], "Vertolyot pərləri ilə uçur."),
			c("Hansı su nəqliyyatıdır?", "Yelkənli", ["Metro", "Hava şarı"], "Yelkənlini külək hərəkət etdirir.", { v: "🌊" }),
			c("Yemək yayda xarab olmasın deyə hara qoyuruq?", "Soyuducuya", ["Pəncərəyə", "Paltaryuyana"], "Soyuqda yemək uzun müddət qalır."),
			c("Tikintidə ağır yükü yuxarı nə qaldırır?", "Qaldırıcı kran", ["Tozsoran", "Velosiped"], "Kran ağır yükləri hündürə qaldırır.", { v: "🏗️" })
		]
	}
};
// src/content/grade-3/questions.ts
/** Three plausible wrong numbers around the answer */
var near = (r, a, step = 1) => r.shuffle([
	a - 2 * step,
	a - step,
	a + step,
	a + 2 * step,
	a + 3 * step
].filter((x) => x >= 0 && x !== a)).slice(0, 3);
var QUESTIONS = {
	...ARTS,
	"riy-3-cedvel": {
		practice: ({ c, n, m }, r) => {
			const k = r.int(3, 9), [a, b] = [r.int(6, 9), r.int(3, 9)], [d, e] = [r.int(3, 6), r.int(6, 9)];
			const pairs = r.shuffle([
				["6 × 4", "24"],
				["7 × 5", "35"],
				["8 × 6", "48"],
				["9 × 3", "27"],
				["7 × 8", "56"],
				["9 × 7", "63"]
			]).slice(0, 4);
			return [
				n(`9 × ${k} = ?`, 9 * k, `Fəndi xatırla: ${k * 10} − ${k} = ${9 * k}.`),
				c(`${a} × ${b} neçədir?`, a * b, near(r, a * b, a), `${a} × ${b} = ${a * b}.`),
				m("Misalları cavabları ilə birləşdir.", pairs, "Vurma cədvəlini tez-tez təkrarla, tezliklə əzbər biləcəksən."),
				n(`${d} qutunun hər birində ${e} karandaş var. Cəmi neçə karandaş var?`, d * e, `${d} × ${e} = ${d * e}.`, { v: "✏️" })
			];
		},
		quiz: ({ c, n }, r) => {
			const [a, b] = [r.int(6, 9), r.int(6, 9)], [d, e] = [r.int(6, 9), r.int(3, 9)], [f, g] = [r.int(3, 9), r.int(3, 9)], [h, i] = [r.int(3, 8), r.int(6, 9)];
			return [
				n(`${a} × ${b} = ?`, a * b, `${a} × ${b} = ${a * b}.`),
				c(`${d} × ${e} neçədir?`, d * e, near(r, d * e, d), `${d} × ${e} = ${d * e}.`),
				n(`▢ × ${g} = ${f * g}. Boş xanada hansı ədəd olmalıdır?`, f, `${f * g} : ${g} = ${f}.`),
				n(`${h} vazanın hər birində ${i} gül var. Cəmi neçə gül var?`, h * i, `${h} × ${i} = ${h * i}.`, { v: "🌷" }),
				c("8 × 7 misalını necə hissələrə ayırmaq olar?", "8 × 5 və 8 × 2", ["8 × 5 və 8 × 3", "4 × 7 və 2 × 7"], "7 = 5 + 2, ona görə 40 + 16 = 56.")
			];
		}
	},
	"riy-3-bolme": {
		practice: ({ c, n }, r) => {
			const [a, b] = [r.int(2, 9), r.int(2, 9)], [d, e] = [r.int(2, 9), r.int(3, 9)], [f, g] = [r.int(3, 6), r.int(4, 9)], s = r.int(3, 6), t = r.int(3, 8), rem = r.int(1, s - 1);
			return [
				n(`${a * b} : ${a} = ?`, b, `Yoxla: ${a} × ${b} = ${a * b}.`),
				c(`${d * e} : ${e} neçədir?`, d, near(r, d), `${d} × ${e} = ${d * e}, deməli cavab ${d}.`),
				n(`${f * g} konfeti ${f} uşağa bərabər payladılar. Hər uşağa neçə konfet düşdü?`, g, `${f * g} : ${f} = ${g}.`, { v: "🍬" }),
				n(`${s * t + rem} : ${s} bölməsində qalıq neçədir?`, rem, `${s} × ${t} = ${s * t}, üstəlik ${rem} qalır.`)
			];
		},
		quiz: ({ c, n }, r) => {
			const [a, b] = [r.int(3, 9), r.int(4, 9)], [h, i] = [r.int(3, 6), r.int(7, 9)], g = r.int(3, 9), [f, k] = [r.int(3, 8), r.int(3, 9)], s = r.int(4, 7), t = r.int(3, 8), rem = r.int(1, s - 1);
			return [
				n(`${a * b} : ${b} = ?`, a, `Yoxla: ${a} × ${b} = ${a * b}.`),
				c(`${h * i} : ${h} = ${i} misalını necə yoxlayarıq?`, `${h} × ${i}`, [
					`${h * i} + ${h}`,
					`${h * i} − ${i}`,
					`${i} + ${h}`
				], "Bölməni vurma ilə yoxlayırıq."),
				n(`${g} : 1 = ?`, g, "1-ə böləndə ədəd dəyişmir."),
				n(`${f * k} kitabı ${f} rəfə bərabər düzdülər. Hər rəfdə neçə kitab var?`, k, `${f * k} : ${f} = ${k}.`, { v: "📚" }),
				n(`${s * t + rem} alma ${s} səbətə bərabər bölündü. Neçə alma artıq qaldı?`, rem, `${s} × ${t} = ${s * t}. ${s * t + rem} − ${s * t} = ${rem}.`, { v: "🍎" })
			];
		}
	},
	"riy-3-perimetr": {
		practice: ({ c, n }, r) => {
			const a = r.int(3, 9), w = r.int(5, 9), h = r.int(2, 4), t = [
				r.int(3, 5),
				r.int(4, 6),
				r.int(5, 7)
			];
			return [
				n(`Kvadratın tərəfi ${a} sm-dir. Perimetri neçə santimetrdir?`, 4 * a, `4 × ${a} = ${4 * a} sm.`, { v: "🟦" }),
				c("Perimetr nəyi göstərir?", "Bütün tərəflərin cəmini", ["Ən uzun tərəfi", "Künclərin sayını"], "Perimetr fiqurun ətrafının uzunluğudur."),
				n(`Üçbucağın tərəfləri ${t.join(" sm, ")} sm-dir. Perimetri neçə santimetrdir?`, t[0] + t[1] + t[2], `${t.join(" + ")} = ${t[0] + t[1] + t[2]} sm.`, { v: "🔺" }),
				n(`Düzbucaqlının tərəfləri ${w} sm və ${h} sm-dir. Perimetri neçə santimetrdir?`, 2 * (w + h), `2 × (${w} + ${h}) = ${2 * (w + h)} sm.`)
			];
		},
		quiz: ({ c, n }, r) => {
			const a = r.int(4, 9), k = r.int(2, 9), w = r.int(6, 9), h = r.int(2, 5);
			return [
				n(`Kvadratın perimetri ${4 * k} sm-dir. Bir tərəfi neçə santimetrdir?`, k, `${4 * k} : 4 = ${k} sm.`),
				n(`Kvadratın tərəfi ${a} sm-dir. Perimetri neçə santimetrdir?`, 4 * a, `4 × ${a} = ${4 * a} sm.`),
				n(`Bağın uzunluğu ${w} m, eni ${h} m-dir. Ətrafına neçə metr hasar lazımdır?`, 2 * (w + h), `2 × (${w} + ${h}) = ${2 * (w + h)} m.`, { v: "🏡" }),
				c("Hansı fiqurun bütün tərəfləri həmişə bərabərdir?", "Kvadrat", ["Düzbucaqlı", "Üçbucaq"], "Kvadratın dörd tərəfi də eyni uzunluqdadır."),
				n("Bir metrdə neçə santimetr var?", 100, "1 m = 100 sm.")
			];
		}
	},
	"az-3-isim": {
		practice: ({ c, m }) => [
			c("Hansı söz isimdir?", "dəniz", ["mavi", "üzmək"], "Dəniz nə? sualına cavab verir.", { v: "🌊" }),
			m("Sözləri sualları ilə birləşdir.", [
				["həkim", "kim?"],
				["stol", "nə?"],
				["Bakıya", "haraya?"]
			], "İnsan: kim? Əşya: nə? Yer: haraya?"),
			c("\"Çiçək\" sözünün cəmi hansıdır?", "çiçəklər", ["çiçəklar", "çiçəkler"], "Son hecadakı ə incə saitdir: -lər.", { v: "🌸" }),
			c("Hansı söz xüsusi isimdir?", "Kür", [
				"çay",
				"dağ",
				"şəhər"
			], "Kür bir çayın öz adıdır və böyük hərflə yazılır.")
		],
		quiz: ({ c, n }) => [
			c("Hansı söz isim deyil?", "gözəl", [
				"bağça",
				"müəllim",
				"qələm"
			], "Gözəl necə? sualına cavab verir, o, sifətdir."),
			c("\"Kitab\" sözünün cəmi hansıdır?", "kitablar", ["kitablər", "kitabler"], "Son hecadakı a qalın saitdir: -lar.", { v: "📚" }),
			n("Cümlədə neçə isim var? \"Quş budağa qondu.\"", 2, "Quş və budaq isimdir, \"qondu\" isə hərəkətdir.", { v: "🐦" }),
			c("Hansı söz böyük hərflə yazılmalıdır?", "gəncə", [
				"küçə",
				"məktəb",
				"park"
			], "Gəncə şəhərin adıdır, yəni xüsusi isimdir."),
			c("\"Müəllim\" sözünə hansı sualı veririk?", "Kim?", ["Nə?", "Necə?"], "İnsan bildirən isimlərə kim? sualı verilir.")
		]
	},
	"az-3-sifet": {
		practice: ({ c, m }) => [
			c("Hansı söz sifətdir?", "şirin", [
				"şirə",
				"içmək",
				"bal"
			], "Şirin necə? sualına cavab verir."),
			m("Sifətləri uyğun isimlərlə birləşdir.", [
				["turş", "limon"],
				["iti", "bıçaq"],
				["tüklü", "dovşan"],
				["ulduzlu", "səma"]
			], "Hər sifət öz ismini təsvir edir."),
			c("Sifəti tap: \"Qırmızı şar göyə uçdu.\"", "qırmızı", [
				"şar",
				"göyə",
				"uçdu"
			], "Necə şar? Qırmızı şar.", { v: "🎈" }),
			c("Uyğun sifəti seç: \"Qışda ... qar yağır.\"", "ağ", ["isti", "turş"], "Qar ağ olur.", { v: "❄️" })
		],
		quiz: ({ c, n }) => [
			c("Sifət hansı suala cavab verir?", "necə?", [
				"kim?",
				"nə etdi?",
				"nə vaxt?"
			], "Sifət necə? və hansı? suallarına cavab verir."),
			c("Hansı sözlərin hər ikisi rəng bildirir?", "yaşıl, sarı", ["yaşıl, uzun", "sarı, şirin"], "Yaşıl və sarı rəng bildirən sifətlərdir.", { v: "🎨" }),
			c("\"Hündür\" sözünün əksi hansıdır?", "alçaq", ["uca", "geniş"], "Hündür və alçaq əks mənalı sifətlərdir."),
			n("Cümlədə neçə sifət var? \"Balaca pişik isti süd içdi.\"", 2, "Necə pişik? Balaca. Necə süd? İsti.", { v: "🐱" }),
			c("Sifəti tap: \"Nənəm dadlı plov bişirdi.\"", "dadlı", [
				"nənəm",
				"plov",
				"bişirdi"
			], "Necə plov? Dadlı plov.", { v: "🍚" })
		]
	},
	"az-3-feil": {
		practice: ({ c, m }) => [
			c("Hansı söz feildir?", "tullanır", [
				"tez",
				"top",
				"hündür"
			], "Tullanır nə edir? sualına cavab verir.", { v: "🐸" }),
			m("Feilləri zamanları ilə birləşdir.", [
				["yazdı", "keçmiş"],
				["yazır", "indiki"],
				["yazacaq", "gələcək"]
			], "Dünən yazdı, indi yazır, sabah yazacaq."),
			c("Cümləni tamamla: \"Sabah biz muzeyə ...\"", "gedəcəyik", ["getdik", "gedirdik"], "Sabah sözü gələcək zamanı göstərir.", { v: "🏛️" }),
			c("Feili tap: \"Uşaqlar həyətdə oynayır.\"", "oynayır", ["uşaqlar", "həyətdə"], "Uşaqlar nə edir? Oynayır.", { v: "⚽" })
		],
		quiz: ({ c }) => [
			c("Cümləni tamamla: \"Dünən yağış ...\"", "yağdı", ["yağacaq", "yağır"], "Dünən sözü keçmiş zamanı göstərir.", { v: "🌧️" }),
			c("\"Gəldi\" feilinin inkarı hansıdır?", "gəlmədi", ["gəlir", "gələcək"], "-mə şəkilçisi inkar yaradır: gəl-mə-di."),
			c("\"Oxuyacaq\" hansı zamandır?", "gələcək", ["keçmiş", "indiki"], "-acaq, -əcək gələcək zamanı bildirir."),
			c("Hansı söz feil deyil?", "qaçış", [
				"qaçır",
				"güldü",
				"yatacaq"
			], "Qaçış nə? sualına cavab verir, o, isimdir."),
			c("Feili tap: \"Bağban ağacları suladı.\"", "suladı", ["bağban", "ağacları"], "Bağban nə etdi? Suladı.", { v: "🌳" })
		]
	},
	"ing-3-tobe": {
		practice: ({ c, o, m }) => [
			c("I ... a student.", "am", ["is", "are"], "I ilə həmişə am işlənir.", { v: "🎒" }),
			m("Uyğun olanları birləşdir.", [
				["I", "am"],
				["he", "is"],
				["we", "are"]
			], "I am, he is, we are."),
			c("They ... happy.", "are", ["is", "am"], "You, we, they ilə are işlənir.", { v: "😀😀" }),
			o("Cümlə qur: Biz dostuq.", [
				"We",
				"are",
				"friends"
			], "We are friends.", { say: "We are friends." })
		],
		quiz: ({ c, o }) => [
			c("She ... my friend.", "is", ["am", "are"], "He, she, it ilə is işlənir.", { v: "👧" }),
			c("\"He is not a doctor\" nə deməkdir?", "O, həkim deyil", ["O, həkimdir", "O, müəllimdir"], "Is not: deyil."),
			c("You ... my teacher.", "are", ["am", "is"], "You ilə həmişə are işlənir."),
			o("Cümlə qur: Mən yorğun deyiləm.", [
				"I",
				"am",
				"not",
				"tired"
			], "I am not tired.", { say: "I am not tired." }),
			c("It ... a cat.", "is", ["are", "am"], "It ilə is işlənir.", { v: "🐱" })
		]
	},
	"ing-3-yer": {
		practice: ({ c, m, o }) => [
			m("Sözləri birləşdir.", [
				["in", "içində"],
				["on", "üstündə"],
				["under", "altında"]
			], "Artıq hər şeyi tapa bilərsən!"),
			c("Balıq suyun içindədir: The fish is ... the water.", "in", ["on", "under"], "İçində: in.", { v: "🐟" }),
			c("Kitab stolun üstündədir: The book is ... the table.", "on", ["in", "under"], "Üstündə: on.", { v: "📖" }),
			o("Cümlə qur: Top stulun altındadır.", [
				"The",
				"ball",
				"is",
				"under",
				"the",
				"chair"
			], "The ball is under the chair.", { say: "The ball is under the chair." })
		],
		quiz: ({ c, o }) => [
			c("Pişik stolun altındadır: The cat is ... the table.", "under", ["on", "in"], "Altında: under.", { v: "🐱" }),
			c("\"The pen is in the bag\" nə deməkdir?", "Qələm çantanın içindədir", ["Qələm çantanın üstündədir", "Çanta qələmin altındadır"], "In: içində."),
			c("\"Where is my bag?\" nə deməkdir?", "Çantam haradadır?", ["Çantam nədir?", "Çantam kimindir?"], "Where: harada.", { say: "Where is my bag?" }),
			o("Cümlə qur: Papaq stulun üstündədir.", [
				"The",
				"hat",
				"is",
				"on",
				"the",
				"chair"
			], "The hat is on the chair.", { say: "The hat is on the chair." }),
			c("\"On\" nə deməkdir?", "üstündə", ["altında", "içində"], "On: üstündə.", { say: "on" })
		]
	},
	"ing-3-geyim": {
		practice: ({ c, m, o }) => [
			c("\"Hand\" nədir?", "Əl", [
				"Baş",
				"Ayaq",
				"Göz"
			], "Hand: əl.", { say: "hand" }),
			m("Geyimləri birləşdir.", [
				["shoes", "👟"],
				["hat", "🎩"],
				["shirt", "👕"],
				["jacket", "🧥"]
			], "Əla geyindik!"),
			c("Nə ilə görürük?", "eyes", ["nose", "hands"], "Eyes: gözlər.", { v: "👀" }),
			o("Cümlə qur: Mənim papağım qırmızıdır.", [
				"My",
				"hat",
				"is",
				"red"
			], "My hat is red.", { say: "My hat is red." })
		],
		quiz: ({ c }) => [
			c("\"Head\" nədir?", "Baş", [
				"Əl",
				"Burun",
				"Ayaq"
			], "Head: baş.", { say: "head" }),
			c("Ayağımıza nə geyinirik?", "shoes", ["hat", "shirt"], "Shoes: ayaqqabı.", { v: "🦶" }),
			c("\"Burun\" ingiliscə necədir?", "nose", ["eye", "hand"], "Nose: burun.", { v: "👃" }),
			c("Soyuq havada nə geyinirik?", "jacket", ["T-shirt", "shorts"], "Jacket isti saxlayır.", { v: "❄️" }),
			c("\"Shirt\" nədir?", "Köynək", ["Papaq", "Ayaqqabı"], "Shirt: köynək.", { say: "shirt" })
		]
	},
	"hey-3-beden": {
		practice: ({ c, m, n }) => [
			c("Qanı bədənə hansı orqan vurur?", "Ürək", [
				"Mədə",
				"Beyin",
				"Ağciyər"
			], "Ürək gecə-gündüz dayanmadan işləyir."),
			m("Orqanları işi ilə birləşdir.", [
				["göz", "görür"],
				["qulaq", "eşidir"],
				["burun", "qoxu alır"],
				["dil", "dad bilir"]
			], "Duyğu orqanları dünyanı tanıdır."),
			n("Əsas duyğularımız neçədir?", 5, "Görmə, eşitmə, qoxu, dad, toxunma."),
			c("Yemək harada həzm olunur?", "Mədədə", ["Ürəkdə", "Ağciyərdə"], "Mədə yeməyi xırda hissələrə ayırır.")
		],
		quiz: ({ c }) => [
			c("Bədəni hansı orqan idarə edir?", "Beyin", [
				"Böyrək",
				"Mədə",
				"Ürək"
			], "Beyin bədənin idarə mərkəzidir."),
			c("Nə ilə nəfəs alırıq?", "Ağciyərlərlə", ["Mədə ilə", "Beyinlə"], "Ağciyərlər havadan oksigen alır."),
			c("Bədənimizə dayaq verən nədir?", "Skelet", [
				"Dəri",
				"Saç",
				"Qan"
			], "Skelet sümüklərdən ibarətdir."),
			c("Sağlam vərdiş hansıdır?", "Vaxtında yatmaq", ["Səhər yeməyini buraxmaq", "Bütün günü oturmaq"], "Yuxu bədənə və beyinə güc verir.", { v: "😴" }),
			c("Buzun soyuq olduğunu hansı duyğu ilə bilirik?", "Toxunma", ["Eşitmə", "Qoxu"], "Dərimiz istini və soyuğu hiss edir.", { v: "🧊" })
		]
	},
	"hey-3-komek": {
		practice: ({ c, m, o }) => [
			m("Nömrəni düzgün xidmətlə birləşdir.", [
				["101", "Yanğınsöndürən"],
				["102", "Polis"],
				["103", "Təcili tibbi yardım"]
			], "101 yanğınsöndürən, 102 polis, 103 təcili tibbi yardımdır."),
			m("Operatorun sualına nə cavab verək?", [
				["Kim?", "Adım Aysel"],
				["Harada?", "Nizami küçəsi 5"],
				["Nə olub?", "Mətbəxdə yanğın var"]
			], "Kim, harada və nə baş verib: üç vacib məlumat."),
			c("Evdə tüstü varsa, necə hərəkət etməliyik?", "Aşağı əyilərək", ["Dik dayanaraq", "Çarpayının altında gizlənərək"], "Tüstü yuxarı qalxır, aşağıda hava daha təmizdir."),
			o("Düzgün sıra ilə düz.", [
				"Çölə çıx",
				"101-ə zəng et",
				"Köməyi gözlə"
			], "Əvvəlcə özünü təhlükəsiz yerə çatdır.")
		],
		quiz: ({ c, n }) => [
			c("103 nömrəsinə nə vaxt zəng edirik?", "Kimsə ağır xəstələnəndə", ["Darıxanda", "Zarafat etmək üçün"], "103 təcili tibbi yardımdır. Boş zənglər köməyə ehtiyacı olan insanlara mane olur.", { v: "🚑" }),
			c("Yanğın zamanı nədən istifadə etmək olmaz?", "Liftdən", ["Pilləkəndən", "Çıxış qapısından"], "Lift dayana bilər, ona görə pilləkənlə düşürük."),
			c("Yanğın olanda oyuncaqlarını yığmalısan?", "Xeyr, dərhal çıxmalıyam", ["Bəli, hamısını", "Yalnız ən sevimlisini"], "Heç bir əşya sənin həyatından qiymətli deyil."),
			n("Yanğın olanda hansı nömrəyə zəng edirik?", 101, "101 yanğınsöndürənlərin nömrəsidir.", { v: "🚒" }),
			c("Telefonu nə vaxt qapatmaq olar?", "Operator icazə verəndə", ["Adımı deyən kimi", "Dərhal"], "Operatorun əlavə sualı ola bilər.", { v: "📞" })
		]
	},
	"hey-3-veten": {
		practice: ({ c, m, o, n }) => [
			o("Bayrağın rənglərini yuxarıdan aşağı düz.", [
				"mavi",
				"qırmızı",
				"yaşıl"
			], "Mavi, qırmızı, yaşıl."),
			c("Azərbaycanın paytaxtı hansı şəhərdir?", "Bakı", [
				"Gəncə",
				"Şəki",
				"Sumqayıt"
			], "Bakı Xəzər sahilində yerləşir."),
			m("Yerləri birləşdir.", [
				["Bakı", "Qız qalası"],
				["Şəki", "Xan sarayı"],
				["Naxçıvan", "Möminə xatun türbəsi"]
			], "Tarixi abidələrimizi qoruyuruq."),
			n("Bayraqdakı ulduzun neçə guşəsi var?", 8, "Ulduz səkkizguşəlidir.")
		],
		quiz: ({ c, n }) => [
			c("Müstəqillik Günü nə vaxt qeyd olunur?", "28 may", ["1 sentyabr", "31 dekabr"], "1918-ci il mayın 28-də Azərbaycan Xalq Cümhuriyyəti qurulub."),
			c("Bakı hansı dənizin sahilindədir?", "Xəzər", ["Qara dəniz", "Aralıq dənizi"], "Bakı Xəzər dənizinin sahilində yerləşir.", { v: "🌊" }),
			c("Bayrağın ortasındakı zolaq hansı rəngdədir?", "qırmızı", ["mavi", "yaşıl"], "Mavi yuxarıda, qırmızı ortada, yaşıl aşağıdadır."),
			c("Qız qalası hansı şəhərdədir?", "Bakıda", ["Şəkidə", "Naxçıvanda"], "Qız qalası Bakının İçərişəhərindədir.", { v: "🏰" }),
			n("Bayrağımız neçə rəngli zolaqdan ibarətdir?", 3, "Buna görə ona üçrəngli bayraq deyirik.")
		]
	},
	"teb-3-bitki": {
		practice: ({ c, m, o }) => [
			m("Bitkinin hissəsini işi ilə birləşdir.", [
				["kök", "su alır"],
				["gövdə", "suyu yuxarı aparır"],
				["yarpaq", "qida hazırlayır"]
			], "Hər hissənin öz işi var."),
			c("Yarpağa qida hazırlamaq üçün nə lazımdır?", "İşıq, su və karbon qazı", ["Yalnız torpaq", "Qaranlıq"], "Yarpaq günəş işığından güc alır.", { v: "🍃" }),
			o("Böyümə sırasını düz.", [
				"toxum",
				"cücərti",
				"çiçək",
				"meyvə"
			], "Toxumdan başlayır, meyvədə yeni toxum yaranır."),
			c("Kök harada olur?", "Torpağın altında", ["Budaqda", "Çiçəyin içində"], "Kök bitkini torpaqda saxlayır və su alır.")
		],
		quiz: ({ c }) => [
			c("Meyvə bitkinin hansı hissəsindən yaranır?", "Çiçəkdən", ["Kökdən", "Yarpaqdan"], "Çiçəkdən meyvə və toxum əmələ gəlir.", { v: "🌸" }),
			c("Yarpaqlar qida hazırlayanda hansı qaz ayrılır?", "Oksigen", ["Tüstü", "Karbon qazı"], "Oksigen insan və heyvanların nəfəs alması üçün lazımdır."),
			c("Suyu kökdən yarpağa hansı hissə aparır?", "Gövdə", ["Çiçək", "Meyvə"], "Gövdə bitkinin su yoludur."),
			c("Yaşıl bitkini uzun müddət qaranlıqda saxlasaq, nə olar?", "Zəifləyər", ["Daha tez böyüyər", "Heç nə dəyişməz"], "İşıqsız yarpaq qida hazırlaya bilmir."),
			c("Yediyimiz kök (yerkökü) bitkinin hansı hissəsidir?", "Kökü", ["Meyvəsi", "Yarpağı"], "Yerkökü bitkinin torpaq altında böyüyən hissəsidir.", { v: "🥕" })
		]
	},
	"teb-3-qida": {
		practice: ({ c, m, o }) => [
			o("Qida zəncirini qur.", [
				"ot",
				"dovşan",
				"tülkü"
			], "Dovşan otu yeyir, tülkü dovşanı ovlayır."),
			m("Heyvanı yediyi ilə birləşdir.", [
				["inək", "ot"],
				["qartal", "siçan"],
				["arı", "çiçək şirəsi"]
			], "Hər canlının öz qidası var."),
			c("Qida zənciri adətən nədən başlayır?", "Bitkidən", ["Yırtıcıdan", "Daşdan"], "Bitki qidanı günəş işığı ilə özü hazırlayır.", { v: "🌿" }),
			c("Hansı heyvan yalnız bitki yeyir?", "Dovşan", ["Canavar", "Şir"], "Belə heyvanlara otyeyən deyilir.", { v: "🐇" })
		],
		quiz: ({ c, o }) => [
			c("Tülkülər yox olsa, dovşanların sayı əvvəlcə necə dəyişər?", "Artar", ["Azalar", "Dəyişməz"], "Onları ovlayan azaldığı üçün dovşanlar çoxalar.", { v: "🦊" }),
			c("Hansı heyvan yırtıcıdır?", "Canavar", ["Qoyun", "At"], "Canavar başqa heyvanları ovlayır."),
			o("Göldəki qida zəncirini qur.", [
				"yosun",
				"kiçik balıq",
				"böyük balıq"
			], "Kiçik balıq yosunu, böyük balıq kiçik balığı yeyir."),
			c("Dovşanlar çox artsa, otlara nə olar?", "Azalar", ["Çoxalar", "Rəngi dəyişər"], "Çox dovşan çox ot yeyər."),
			c("Niyə bütün canlıları qorumalıyıq?", "Çünki onlar bir-birinə bağlıdır", ["Çünki hamısı evdə yaşayır", "Çünki hamısı otyeyəndir"], "Bir halqa itsə, bütün zəncir zəifləyər.")
		]
	},
	"teb-3-dovran": {
		practice: ({ c, o, m }) => [
			o("Damlanın səyahətini sıra ilə düz.", [
				"buxarlanma",
				"bulud",
				"yağış",
				"çay"
			], "Buxarlanma, bulud, yağış, çay və yenidən dəniz.", { v: "💧" }),
			c("Suyu buxarlandıran nədir?", "Günəşin istiliyi", ["Ayın işığı", "Qar"], "İstilik suyu buxara çevirir.", { v: "☀️" }),
			m("Yağıntıları birləşdir.", [
				["qar", "ağ lopalar"],
				["yağış", "su damlaları"],
				["dolu", "buz dənələri"]
			], "Hamısı buluddan düşən sudur."),
			c("Yağış suyu çaylarla haraya axır?", "Dənizə", ["Buluda", "Günəşə"], "Çaylar suyu dənizlərə aparır.", { v: "🏞️" })
		],
		quiz: ({ c }) => [
			c("Buludlar nədən yaranır?", "Kiçik su damlalarından", ["Pambıqdan", "Tüstüdən"], "Buxar soyuyanda kiçik damlalara çevrilir.", { v: "☁️" }),
			c("Paltar hansı havada daha tez quruyar?", "İsti və küləkli", ["Soyuq və rütubətli", "Yağışlı"], "İsti və külək buxarlanmanı sürətləndirir.", { v: "👕" }),
			c("Kür çayı haraya tökülür?", "Xəzər dənizinə", ["Qara dənizə", "Göygölə"], "Kür Xəzər dənizinə tökülür."),
			c("Gölməçə quruyanda su hara gedir?", "Buxarlanıb havaya qalxır", ["Yox olur", "Daşa çevrilir"], "Su itmir, yalnız halını dəyişir."),
			c("Buxar yuxarıda niyə damlaya çevrilir?", "Çünki orada soyuqdur", ["Çünki orada qaranlıqdır", "Çünki külək yoxdur"], "Buxar soyuyanda yenidən suya çevrilir.")
		]
	},
	"teb-3-gunes": {
		practice: ({ c, m, n }) => [
			m("Uyğun olanları birləşdir.", [
				["Günəş", "ulduz"],
				["Yer", "planet"],
				["Ay", "peyk"]
			], "Günəş ulduz, Yer planet, Ay isə Yerin peykidir."),
			n("Yer öz oxu ətrafında neçə saata bir dəfə fırlanır?", 24, "24 saat bir gecə-gündüzdür."),
			c("Gecə nə üçün olur?", "Yerin həmin tərəfi Günəşə baxmır", ["Günəş sönür", "Ay Günəşi örtür"], "Yer fırlandıqca gecə və gündüz növbələşir.", { v: "🌙" }),
			c("Ayın işığı haradan gəlir?", "Günəşdən", ["Ayın özündən", "Yerdən"], "Ay Günəşin işığını əks etdirir.")
		],
		quiz: ({ c, n }) => [
			c("Yer nəyin ətrafında dolanır?", "Günəşin", ["Ayın", "Marsın"], "Yer Günəş ətrafında dolanır.", { v: "☀️" }),
			n("Bir ildə təxminən neçə gün var?", 365, "Yer Günəşin ətrafına təxminən 365 günə dolanır."),
			c("Günəş nədir?", "Ulduz", ["Planet", "Peyk"], "Günəş bizə ən yaxın ulduzdur."),
			c("Fəsillər nə üçün dəyişir?", "Yerin oxu əyridir", ["Günəş hərdən sönür", "Ay yaxınlaşır"], "Əyri ox səbəbindən il boyu isti müxtəlif paylanır."),
			c("Yerin təbii peyki hansıdır?", "Ay", ["Mars", "Günəş"], "Ay Yerin ətrafında fırlanır.", { v: "🌍" })
		]
	},
	"inf-3-hisseler": {
		practice: ({ c, m }) => [
			m("Qurğunu işi ilə birləşdir.", [
				["klaviatura", "yazırıq"],
				["printer", "çap edir"],
				["dinamik", "səs çıxarır"]
			], "Hər qurğunun öz işi var."),
			c("Hansı daxiletmə qurğusudur?", "Siçan", ["Ekran", "Printer"], "Siçan ilə kompüterə əmr veririk.", { v: "🖱️" }),
			c("Şəkli bizə nə göstərir?", "Ekran", ["Klaviatura", "Mikrofon"], "Ekran xaricetmə qurğusudur.", { v: "🖥️" }),
			c("Kompüterin \"beyni\" nədir?", "Prosessor", ["Siçan", "Dinamik"], "Prosessor bütün əmrləri yerinə yetirir.")
		],
		quiz: ({ c }) => [
			c("Hansı xaricetmə qurğusudur?", "Printer", ["Klaviatura", "Mikrofon"], "Printer nəticəni kağızda verir.", { v: "🖨️" }),
			c("Səsimizi yazmaq üçün nə lazımdır?", "Mikrofon", ["Dinamik", "Ekran"], "Mikrofon səsi kompüterə daxil edir.", { v: "🎤" }),
			c("Şəkillər və oyunlar harada saxlanılır?", "Yaddaşda", ["Ekranda", "Siçanda"], "Yaddaş məlumatı saxlayır."),
			c("Musiqini nədən eşidirik?", "Dinamikdən", ["Klaviaturadan", "Printerdən"], "Dinamik səsi xaric edir.", { v: "🔊" }),
			c("Mətn yazmaq üçün ən rahat qurğu hansıdır?", "Klaviatura", ["Printer", "Dinamik"], "Klaviaturada hərflər və rəqəmlər var.", { v: "⌨️" })
		]
	},
	"inf-3-alqoritm": {
		practice: ({ c, o, n }) => [
			o("Çay dəmləmək alqoritmini düz.", [
				"suyu qaynat",
				"çayı dəmlə",
				"stəkana süz"
			], "Addımların sırası vacibdir."),
			c("Alqoritm nədir?", "Sıra ilə yazılmış addımlar", ["Kompüter oyunu", "Şəkil növü"], "Alqoritm bir işi görməyin dəqiq yoludur."),
			n("\"3 dəfə təkrar et: 2 addım irəli get.\" Cəmi neçə addım gedəcəksən?", 6, "3 × 2 = 6 addım.", { v: "👣" }),
			c("Əvvəlcə nə etmək lazımdır: corab, yoxsa ayaqqabı geyinmək?", "Corab", ["Ayaqqabı", "Fərqi yoxdur"], "Sıranı dəyişsək, alqoritm düzgün işləməz.", { v: "🧦" })
		],
		quiz: ({ c, o, n }) => [
			o("Diş fırçalamaq alqoritmini düz.", [
				"məcun qoy",
				"dişləri fırçala",
				"ağzını yaxala"
			], "Hər addım öz yerində olmalıdır.", { v: "🪥" }),
			n("Robot \"4 dəfə təkrar et: 1 dəfə tullan\" əmrini aldı. O, neçə dəfə tullanacaq?", 4, "4 × 1 = 4.", { v: "🤖" }),
			c("Hansı alqoritmə oxşayır?", "Yemək resepti", ["Rəngli karandaş", "Bulud"], "Resept yeməyi addım-addım hazırlamağı öyrədir."),
			n("Kvadrat çəkmək üçün \"irəli get, sağa dön\" neçə dəfə təkrarlanır?", 4, "Kvadratın 4 tərəfi var.", { v: "🟦" }),
			c("Addımların yerini dəyişsək, nə ola bilər?", "Nəticə səhv ola bilər", ["Həmişə daha yaxşı olar", "Alqoritm rəngini dəyişər"], "Ona görə sıraya diqqət edirik.")
		]
	},
	"inf-3-tehlukesiz": {
		practice: ({ c }) => [
			c("İnternetdə kimə parolunu demək olar?", "Yalnız valideynimə", ["Oyun yoldaşıma", "Hamıya"], "Parol evin açarı kimidir.", { v: "🔒" }),
			c("Tanımadığın adam ünvanını soruşur. Nə edərsən?", "Cavab vermərəm, valideynimə deyərəm", ["Ünvanımı yazaram", "Yalnız küçənin adını yazaram"], "Ünvan şəxsi məlumatdır."),
			c("Hansı şəxsi məlumatdır?", "Telefon nömrəsi", ["Sevimli rəng", "Ən hündür dağ"], "Telefon nömrəsi ilə səni tapmaq olar.", { v: "📱" }),
			c("İnternetdə qorxulu bir şey gördün. İlk olaraq nə edərsən?", "Böyüklərə göstərərəm", ["Heç kimə demərəm", "Dostlarıma göndərərəm"], "Bu, sənin günahın deyil. Böyüklər kömək edəcək.")
		],
		quiz: ({ c }) => [
			c("Ən güclü parol hansıdır?", "Gunes7!Pisik", ["12345", "ad günüm"], "Güclü parolda hərf, rəqəm və işarə qarışıq olur."),
			c("İnternetdə yazılan hər şey doğrudurmu?", "Xeyr, yoxlamaq lazımdır", ["Bəli, həmişə", "Yalnız şəkilli olanlar doğrudur"], "Şübhələnəndə böyüklərdən soruş."),
			c("\"Telefon udmusan! Bura bas!\" yazısı çıxdı. Nə edərsən?", "Basmaram, valideynimə deyərəm", ["Dərhal basaram", "Ünvanımı yazaram"], "Belə yazılar çox vaxt aldadıcı olur.", { v: "🎁" }),
			c("Dostunun şəklini paylaşmazdan əvvəl nə etməlisən?", "Ondan icazə almalıyam", ["Heç nə", "Şəkli gözəlləşdirməliyəm"], "Başqasının şəkli onun şəxsi məlumatıdır."),
			c("İnternetdə tanış olduğun adam görüşmək istəyir. Nə edərsən?", "Dərhal valideynimə deyərəm", ["Tək gedərəm", "Gizli saxlayaram"], "Belə görüşə heç vaxt tək getmə.")
		]
	},
	"men-3-qanun": {
		practice: ({ c, n }, r) => {
			const a = r.int(2, 6), d = r.int(2, 5), s = r.int(30, 40), k = r.int(2, 4);
			return [
				c("Növbəti hansıdır?", "🌙", ["⭐", "☀️"], "Ulduz və ay növbə ilə gəlir.", { v: "⭐ 🌙 ⭐ 🌙 ⭐ ❓" }),
				n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır.`, { v: `${[
					0,
					1,
					2,
					3
				].map((i) => a + i * d).join(", ")}, ❓` }),
				n("Növbəti ədədi tap.", s - 4 * k, `Hər ədəd ${k} azalır.`, { v: `${[
					0,
					1,
					2,
					3
				].map((i) => s - i * k).join(", ")}, ❓` }),
				c("Növbəti hansıdır?", "🟡", ["🔴", "🔵"], "Qırmızı, sarı, mavi: üç rəng təkrarlanır.", { v: "🔴 🟡 🔵 🔴 ❓" })
			];
		},
		quiz: ({ c, n }, r) => {
			const a = r.int(3, 9), d = r.int(3, 6), b = r.int(1, 3), s = r.int(1, 5);
			return [
				n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır.`, { v: `${[
					0,
					1,
					2,
					3
				].map((i) => a + i * d).join(", ")}, ❓` }),
				n("Növbəti ədədi tap.", b * 16, "Hər ədəd əvvəlkindən iki dəfə böyükdür.", { v: `${b}, ${b * 2}, ${b * 4}, ${b * 8}, ❓` }),
				c("Növbəti hansıdır?", "🍎", ["🍐", "🍌"], "İki alma, bir armud: sıra belə təkrarlanır.", { v: "🍎 🍎 🍐 🍎 🍎 🍐 🍎 ❓" }),
				n("Addım hər dəfə 1 böyüyür. Növbəti ədədi tap.", s + 10, `Fərqlər 1, 2, 3, sonra 4: ${s + 6} + 4 = ${s + 10}.`, { v: `${s}, ${s + 1}, ${s + 3}, ${s + 6}, ❓` }),
				c("Bu gün çərşənbədir. Üç gündən sonra hansı gün olacaq?", "Şənbə", ["Cümə", "Bazar"], "Cümə axşamı, cümə, şənbə.")
			];
		}
	},
	"men-3-artiq": {
		practice: ({ c, m }) => [
			c("Artıq olanı tap.", "🥕", [
				"🍎",
				"🍐",
				"🍌"
			], "Kök tərəvəz, qalanları meyvədir."),
			c("Artıq olanı tap.", "stol", [
				"pişik",
				"it",
				"at"
			], "Pişik, it və at heyvandır, stol isə əşyadır."),
			m("Hər şeyi qrupu ilə birləşdir.", [
				["qızılgül", "çiçək"],
				["avtobus", "nəqliyyat"],
				["alma", "meyvə"]
			], "Qrup oxşar cəhətləri birləşdirir."),
			c("Artıq ədədi tap: 2, 4, 7, 8", "7", [
				"2",
				"4",
				"8"
			], "7 tək ədəddir, qalanları cütdür.")
		],
		quiz: ({ c }) => [
			c("Artıq olanı tap.", "🚗", [
				"🐦",
				"🦋",
				"🐝"
			], "Quş, kəpənək və arı canlıdır və uçur."),
			c("Artıq ədədi tap: 5, 10, 15, 18", "18", [
				"5",
				"10",
				"15"
			], "5, 10 və 15 ədədləri 5-ə bölünür."),
			c("Alma, armud və gilası nə birləşdirir?", "Meyvədirlər", ["Qırmızıdırlar", "Böyükdürlər"], "Rəng və ölçüləri fərqli olsa da, hamısı meyvədir."),
			c("Artıq olanı tap.", "yay", [
				"bazar",
				"cümə",
				"şənbə"
			], "Yay fəsildir, qalanları həftənin günləridir."),
			c("Artıq olanı tap.", "çəkic", [
				"fırça",
				"boya",
				"karandaş"
			], "Fırça, boya və karandaşla şəkil çəkirik.", { v: "🎨" })
		]
	},
	"men-3-dogru": {
		practice: ({ c }) => [
			c("\"Balıq suda yaşayır.\" Bu fikir doğrudur?", "Doğru", ["Yalan"], "Balıqlar suda yaşayır və nəfəs alır.", { v: "🐟" }),
			c("\"Bütün quşlar uçur.\" Bu fikir doğrudur?", "Yalan", ["Doğru"], "Pinqvin və dəvəquşu uça bilmir.", { v: "🐧" }),
			c("Hansı cümlə doğrudur?", "Bəzi güllər qırmızıdır", ["Bütün güllər qırmızıdır", "Heç bir gül qırmızı deyil"], "Güllər müxtəlif rənglərdə olur.", { v: "🌹" }),
			c("Əli Vəlidən hündürdür. Vəli Samirdən hündürdür. Ən hündür kimdir?", "Əli", ["Vəli", "Samir"], "Əli, Vəli, Samir: hündürdən alçağa sıra belədir.")
		],
		quiz: ({ c, n }) => [
			c("\"5 ədədi 3-dən böyükdür və 7-dən kiçikdir.\" Bu fikir doğrudur?", "Doğru", ["Yalan"], "3 < 5 < 7."),
			c("Yer islaqdır. Hansı nəticə düzgündür?", "Ola bilsin, yağış yağıb", ["Mütləq yağış yağıb", "Mütləq qar yağıb"], "Kimsə bağı da sulaya bilər.", { v: "💦" }),
			c("Bütün pişiklər heyvandır. Məstan pişikdir. Deməli...", "Məstan heyvandır", ["Bütün heyvanlar pişikdir", "Məstan quşdur"], "Məstan pişik olduğu üçün həm də heyvandır.", { v: "🐱" }),
			n("Lalənin yalnız 2 qardaşı var, bacısı yoxdur. Lalə ilə birlikdə ailədə neçə uşaq var?", 3, "2 qardaş və Lalə: 3 uşaq."),
			c("Qırmızı qutu mavidən ağırdır. Mavi qutu yaşıldan ağırdır. Ən yüngül hansıdır?", "Yaşıl", ["Qırmızı", "Mavi"], "Qırmızı ən ağır, yaşıl ən yüngüldür.", { v: "📦" })
		]
	}
};
function questionsFor(lessonId, mode, seed) {
	const r = rng(seed);
	return QUESTIONS[lessonId][mode](builders(r), r);
}
// src/services/ai/demoTutor.ts
var TALKS = [
	{
		id: "vurma",
		title: "6 × 7 misalını necə tapım?",
		lesson: "riy-3-cedvel",
		intro: "Gəl cavabı əzbərləməyək, birlikdə tapaq. 7-ni 5 və 2 kimi iki hissəyə ayıraq.",
		steps: [
			{
				ask: "Əvvəlcə asan hissə: 6 × 5 neçə edir?",
				hint: "Beş-beş say: 5, 10, 15, 20, 25 və daha bir addım.",
				options: [
					{
						text: "30",
						right: true,
						reply: "Bəli! Altı dənə 5 otuz edir."
					},
					{
						text: "11",
						reply: "Sən 6 ilə 5-i toplamısan. Vurma isə 5-i altı dəfə götürməkdir."
					},
					{
						text: "25",
						reply: "Çox yaxındır! Bu, beş dənə 5-dir. Bizə altı dənə lazımdır."
					}
				]
			},
			{
				ask: "İndi qalan hissə: 6 × 2 = 12. Bəs indi nə etməliyik?",
				hint: "7-ni iki hissəyə ayırmışdıq. Hissələrdən bütövü necə düzəldirik?",
				options: [{
					text: "30 ilə 12-ni toplayaq",
					right: true,
					reply: "Əla fikir! 30 + 12 = 42."
				}, {
					text: "30-dan 12-ni çıxaq",
					reply: "Çıxsaq, ədəd kiçilər. Biz isə hissələri birləşdiririk. Yenidən düşün."
				}]
			},
			{
				ask: "Bu üsulla özün yoxla: 6 × 8 neçədir?",
				hint: "8 = 5 + 3. Deməli, 6 × 5 və 6 × 3.",
				options: [
					{
						text: "48",
						right: true,
						reply: "Afərin! 30 + 18 = 48."
					},
					{
						text: "42",
						reply: "42 cavabı 6 × 7 üçün idi. Bir dənə də 6 əlavə et."
					},
					{
						text: "46",
						reply: "Az qalıb! 6 × 3 neçə edir? Onu 30-a yenidən əlavə et."
					}
				]
			}
		],
		end: "Çətin misalı asan hissələrə ayırmağı öyrəndin. Bu fənd bütün vurma cədvəlində işləyir!"
	},
	{
		id: "isim",
		title: "İsmi necə tanıyım?",
		lesson: "az-3-isim",
		intro: "İsimlər ad bildirir. Onları tapmağın sirri düzgün sual verməkdir.",
		steps: [
			{
				ask: "\"Quş budağa qondu.\" cümləsində \"quş\" sözünə hansı sualı verərik?",
				hint: "Quş canlıdır, amma insan deyil.",
				options: [
					{
						text: "Nə?",
						right: true,
						reply: "Düzdür! Nə qondu? Quş. Deməli, bu isimdir."
					},
					{
						text: "Necə?",
						reply: "Necə? sualı əlaməti soruşur, məsələn: balaca. Quş isə canlının adıdır."
					},
					{
						text: "Nə etdi?",
						reply: "Bu sual hərəkəti soruşur: qondu. Biz isə qonanın adını axtarırıq."
					}
				]
			},
			{
				ask: "Hansı söz isimdir?",
				hint: "Hər sözə \"bu nədir?\" sualını verib yoxla.",
				options: [
					{
						text: "dəniz",
						right: true,
						reply: "Bəli, dəniz bir yerin adıdır."
					},
					{
						text: "mavi",
						reply: "Mavi rəngi bildirir və necə? sualına cavab verir. O, sifətdir."
					},
					{
						text: "üzür",
						reply: "Üzür hərəkətdir və nə edir? sualına cavab verir. O, feildir."
					}
				]
			},
			{
				ask: "\"Gül\" sözünün cəmi necə yazılır?",
				hint: "Ü incə saitdir. İncə saitdən sonra hansı şəkilçi gəlir?",
				options: [{
					text: "güllər",
					right: true,
					reply: "Əla! Ü incə saitdir, ona görə -lər yazılır."
				}, {
					text: "güllar",
					reply: "-lar qalın saitlərdən sonra gəlir: quşlar. Ü isə incə saitdir."
				}]
			}
		],
		end: "İndi isimləri sualla tapa bilirsən: kim?, nə?, hara? Evdə gördüyün beş əşyanın adını de, hamısı isim olacaq!"
	},
	{
		id: "yagis",
		title: "Yağış haradan gəlir?",
		lesson: "teb-3-dovran",
		intro: "Bu, bir damlanın uzun səyahətidir. Gəl onu izləyək!",
		steps: [
			{
				ask: "Günəş gölməçəni qızdıranda su hara gedir?",
				hint: "Çaydan qaynayanda üstündə nə görürsən?",
				options: [{
					text: "Buxar olub havaya qalxır",
					right: true,
					reply: "Bəli! Buna buxarlanma deyilir."
				}, {
					text: "Yox olur",
					reply: "Belə görünür, amma su itmir. O, gözəgörünməz hala keçir."
				}]
			},
			{
				ask: "Yuxarıda hava soyuqdur. Buxar orada nəyə çevrilir?",
				hint: "Soyuq pəncərəyə nəfəs versən, üstündə nə yaranır?",
				options: [{
					text: "Kiçik damlalara, yəni buluda",
					right: true,
					reply: "Düzdür! Bulud çoxlu kiçik damlalardan ibarətdir."
				}, {
					text: "Pambığa",
					reply: "Bulud pambığa oxşayır, amma sudan yaranıb. Buxar soyuyanda nə olur?"
				}]
			},
			{
				ask: "Damlalar birləşib ağırlaşanda nə baş verir?",
				hint: "Ağır şey havada qala bilərmi?",
				options: [{
					text: "Yağış yağır",
					right: true,
					reply: "Afərin! Su yerə qayıdır və səyahət yenidən başlayır."
				}, {
					text: "Bulud Günəşə uçur",
					reply: "Günəş çox uzaqdır. Ağır damlalar isə aşağı düşür."
				}]
			}
		],
		end: "Buxarlanma, bulud, yağış, çay, dəniz və yenidən əvvəldən. Buna suyun dövranı deyilir."
	},
	{
		id: "yer",
		title: "in, on, under: fərqi nədir?",
		lesson: "ing-3-yer",
		intro: "Bu üç balaca söz əşyanın harada olduğunu deyir. In: içində, on: üstündə, under: altında.",
		steps: [{
			ask: "Kitab stolun üstündədir. The book is ... the table.",
			hint: "Üstündə sözünün ingiliscəsini yuxarıda yazmışam.",
			options: [
				{
					text: "on",
					right: true,
					reply: "Yes! The book is on the table."
				},
				{
					text: "in",
					reply: "In içində deməkdir. Kitab stolun içində deyil, üstündədir."
				},
				{
					text: "under",
					reply: "Under altında deməkdir. Kitab isə yuxarıdadır."
				}
			]
		}, {
			ask: "\"The ball is under the chair.\" Top haradadır?",
			hint: "Chair stul deməkdir. Under isə...",
			options: [{
				text: "Stulun altında",
				right: true,
				reply: "Very good! Under: altında."
			}, {
				text: "Stulun üstündə",
				reply: "Üstündə \"on\" olardı. Burada isə \"under\" yazılıb."
			}]
		}],
		end: "Otağına bax və üç cümlə qur: nə nəyin içində, üstündə, altındadır? İngiliscə deməyə çalış!"
	}
];
// src/types/student.ts
var AVATARS = [
	"qiz",
	"ofi",
	"ulduz",
	"raket",
	"kubok",
	"qesr"
];
var GAME_IDS = [
	"riyaziyyat",
	"soz",
	"yaddas"
];
// src/utils/rewards.ts
var ratingOf = (score, total) => {
	const p = total ? score / total : 0;
	return p >= .99 ? 3 : p >= .8 ? 2 : p >= .5 ? 1 : 0;
};
var STARS = {
	read: 1,
	practice: 2,
	talk: 2,
	quizStep: 5,
	missions: 5
};
var gameStars = (score) => Math.floor(score / 5);
/** Day number in Baku time, so the device and the server always agree when a new day starts */
var dayKey = (at) => Math.floor((at + 144e5) / 864e5);
/** Replays the event list. Repeats earn nothing twice: tests pay only for improvement. */
function summarize(events) {
	const s = {
		stars: 0,
		read: /* @__PURE__ */ new Set(),
		practiced: /* @__PURE__ */ new Set(),
		talks: /* @__PURE__ */ new Set(),
		best: /* @__PURE__ */ new Map(),
		latest: /* @__PURE__ */ new Map(),
		games: 0,
		bestGame: /* @__PURE__ */ new Map(),
		days: 0
	};
	const days = /* @__PURE__ */ new Map();
	const once = (set, ref, stars) => {
		if (!set.has(ref)) {
			set.add(ref);
			s.stars += stars;
		}
	};
	for (const e of events) {
		if ((e.kind === "read" || e.kind === "practice" || e.kind === "quiz") && !findLesson(e.ref)) continue;
		const key = dayKey(e.at);
		const day = days.get(key) ?? {
			learn: false,
			task: false,
			fun: false,
			paid: false,
			rounds: /* @__PURE__ */ new Map()
		};
		days.set(key, day);
		switch (e.kind) {
			case "read":
				once(s.read, e.ref, STARS.read);
				day.learn = true;
				break;
			case "practice":
				once(s.practiced, e.ref, STARS.practice);
				day.task = true;
				break;
			case "talk":
				once(s.talks, e.ref, STARS.talk);
				day.fun = true;
				break;
			case "quiz": {
				const rating = ratingOf(e.score, e.total), before = s.best.get(e.ref) ?? 0;
				s.stars += Math.max(0, rating - before) * STARS.quizStep;
				s.best.set(e.ref, Math.max(before, rating));
				s.latest.set(e.ref, {
					score: e.score,
					total: e.total,
					at: e.at
				});
				day.task = true;
				break;
			}
			case "game": {
				const n = (day.rounds.get(e.ref) ?? 0) + 1;
				day.rounds.set(e.ref, n);
				if (n <= 3) s.stars += gameStars(e.score);
				s.games++;
				s.bestGame.set(e.ref, Math.max(s.bestGame.get(e.ref) ?? 0, e.score));
				day.fun = true;
				break;
			}
		}
		if (day.learn && day.task && day.fun && !day.paid) {
			day.paid = true;
			s.stars += STARS.missions;
		}
	}
	s.days = days.size;
	return s;
}
var TITLES = [
	"Balaca kəşfiyyatçı",
	"Maraqlı səyyah",
	"Ulduz ovçusu",
	"Söz ustası",
	"Kosmos pilotu",
	"Bilik cəngavəri",
	"Qəsr memarı",
	"Dahi alim"
];
var startOf = (level) => 5 * (level - 1) * (level + 2);
function levelOf(stars) {
	let level = 1;
	while (startOf(level + 1) <= stars) level++;
	const from = startOf(level), to = startOf(level + 1);
	return {
		level,
		title: TITLES[Math.min(level, TITLES.length) - 1],
		into: stars - from,
		need: to - from
	};
}
var PLACES = [
	{
		id: "qesr",
		scene: "castle",
		name: "Xəyallar qəsri",
		level: 1
	},
	{
		id: "yol",
		scene: "signpost",
		name: "Bilik yolu",
		level: 2
	},
	{
		id: "ada",
		scene: "island",
		name: "Uçan kitab adası",
		level: 4
	},
	{
		id: "kosmos",
		scene: "space",
		name: "Ulduzlar aləmi",
		level: 6
	}
];
var ITEMS = [
	{
		id: "mavi",
		kind: "color",
		name: "Mavi",
		price: 0
	},
	{
		id: "benovseyi",
		kind: "color",
		name: "Bənövşəyi",
		price: 10
	},
	{
		id: "cehrayi",
		kind: "color",
		name: "Çəhrayı",
		price: 15
	},
	{
		id: "yasil",
		kind: "color",
		name: "Yaşıl",
		price: 20
	},
	{
		id: "qizili",
		kind: "color",
		name: "Qızılı",
		price: 50
	},
	{
		id: "yox",
		kind: "hat",
		name: "Antena",
		price: 0
	},
	{
		id: "bayram",
		kind: "hat",
		name: "Bayram papağı",
		price: 10
	},
	{
		id: "kepka",
		kind: "hat",
		name: "Kepka",
		price: 20
	},
	{
		id: "alim",
		kind: "hat",
		name: "Alim papağı",
		price: 35
	},
	{
		id: "tac",
		kind: "hat",
		name: "Tac",
		price: 70
	}
];
var DEFAULT_LOOK = {
	color: "mavi",
	hat: "yox",
	place: "qesr"
};
var owns = (owned, id) => owned.includes(id) || ITEMS.some((i) => i.id === id && i.price === 0);
/** Stars left to spend. Spending never lowers the level. */
var balanceOf = (stars, owned) => stars - ITEMS.filter((i) => owned.includes(i.id)).reduce((n, i) => n + i.price, 0);
// src/services/student/parseState.ts
var EMPTY = {
	profile: null,
	events: [],
	owned: [],
	look: DEFAULT_LOOK
};
var count = (x, max) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= max;
function isEvent(e) {
	if (!e || typeof e.ref !== "string" || typeof e.at !== "number") return false;
	if (e.kind === "quiz") return count(e.total, 50) && e.total > 0 && count(e.score, e.total);
	if (e.kind === "game") return GAME_IDS.includes(e.ref) && count(e.score, 20);
	return e.kind === "read" || e.kind === "practice" || e.kind === "talk";
}
/** Reads saved data defensively: anything damaged is dropped rather than breaking the page. */
function parseState(raw) {
	try {
		const d = JSON.parse(raw ?? "null");
		if (!d || typeof d !== "object") return EMPTY;
		const p = d.profile;
		const owned = Array.isArray(d.owned) ? ITEMS.filter((i) => d.owned.includes(i.id)).map((i) => i.id) : [];
		const worn = (kind, fallback) => ITEMS.find((i) => i.kind === kind && i.id === d.look?.[kind] && owns(owned, i.id))?.id ?? fallback;
		return {
			profile: p && typeof p.name === "string" && p.name.trim() ? {
				name: p.name.slice(0, 20),
				avatar: AVATARS.includes(p.avatar) ? p.avatar : "qiz",
				grade: 3
			} : null,
			events: Array.isArray(d.events) ? d.events.filter(isEvent) : [],
			owned,
			look: {
				color: worn("color", DEFAULT_LOOK.color),
				hat: worn("hat", DEFAULT_LOOK.hat),
				place: PLACES.find((x) => x.id === d.look?.place)?.id ?? DEFAULT_LOOK.place
			}
		};
	} catch {
		return EMPTY;
	}
}
var MAX_PER_DAY = 400;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
var Refused = class extends Error {
	code;
	status;
	constructor(code, status = 400) {
		super(code);
		this.code = code;
		this.status = status;
	}
};
var need = (ok, code, status) => {
	if (!ok) throw new Refused(code, status);
};
var cors = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
var reply = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		...cors,
		"Content-Type": "application/json"
	}
});
async function handle(req, deps) {
	if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
	try {
		need(req.method === "POST", "method", 405);
		const token = req.headers.get("Authorization")?.replace(/^Bearer /, "");
		const user = token ? await deps.userOf(token) : null;
		need(user, "signed-out", 401);
		const text = await req.text();
		need(text.length < 5e5, "too-big", 413);
		let body;
		try {
			body = JSON.parse(text);
		} catch {
			throw new Refused("bad-request");
		}
		need(body && typeof body === "object", "bad-request");
		const role = await deps.roleOf(user);
		const action = role === "student" ? STUDENT[body.action] : role === "parent" || role === "admin" ? PARENT[body.action] : void 0;
		need(action, "not-allowed", 403);
		return reply(await action(user, body, deps));
	} catch (e) {
		if (e instanceof Refused) return reply({ error: e.code }, e.status);
		console.error(e instanceof Error ? e.message : "unknown error");
		return reply({ error: "server" }, 500);
	}
}
/** What a signed-in child may do, always to their own account */
var STUDENT = {
	async activity(user, b, deps) {
		need(typeof b.id === "string" && UUID.test(b.id) && typeof b.ref === "string", "bad-request");
		const row = {
			id: b.id,
			student_id: user,
			kind: b.kind,
			ref: b.ref,
			score: null,
			total: null,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (b.kind === "read" || b.kind === "practice") need(!isHiddenOrUnknown(b.ref), "bad-request");
		else if (b.kind === "talk") need(TALKS.some((t) => t.id === b.ref), "bad-request");
		else if (b.kind === "game") {
			need(GAME_IDS.includes(b.ref) && Number.isInteger(b.score) && b.score >= 0 && b.score <= 20, "bad-request");
			row.score = b.score;
		} else if (b.kind === "quiz") {
			need(!isHiddenOrUnknown(b.ref) && Number.isInteger(b.seed) && b.seed >= 0 && Array.isArray(b.answers), "bad-request");
			const questions = questionsFor(b.ref, "quiz", b.seed);
			need(b.answers.length === questions.length && b.answers.every(isAnswer), "bad-request");
			row.score = questions.filter((q, i) => isCorrect(q, b.answers[i])).length;
			row.total = questions.length;
		} else throw new Refused("bad-request");
		const events = await deps.activities(user), now = Date.now();
		need(events.filter((e) => dayKey(e.at) === dayKey(now)).length < MAX_PER_DAY, "too-many", 429);
		await deps.addActivities([row]);
		return {
			ok: true,
			score: row.score
		};
	},
	async buy(user, b, deps) {
		const item = ITEMS.find((i) => i.id === b.item), child = await deps.child(user);
		need(item && child, "bad-request");
		if (!owns(child.owned, item.id)) {
			need(balanceOf(summarize(await deps.activities(user)).stars, child.owned) >= item.price, "not-enough");
			child.owned = [...child.owned, item.id];
		}
		const next = {
			owned: child.owned,
			look: {
				...child.look,
				[item.kind]: item.id
			}
		};
		await deps.updateChild(user, next);
		return next;
	},
	async wear(user, b, deps) {
		const child = await deps.child(user);
		need(child && b.look && typeof b.look === "object", "bad-request");
		const look = { ...child.look };
		for (const kind of ["color", "hat"]) if (b.look[kind] !== void 0) {
			need(ITEMS.some((i) => i.kind === kind && i.id === b.look[kind]) && owns(child.owned, b.look[kind]), "bad-request");
			look[kind] = b.look[kind];
		}
		if (b.look.place !== void 0) {
			const place = PLACES.find((p) => p.id === b.look.place);
			need(place && place.level <= levelOf(summarize(await deps.activities(user)).stars).level, "bad-request");
			look.place = place.id;
		}
		await deps.updateChild(user, { look });
		return {
			owned: child.owned,
			look
		};
	}
};
var isAnswer = (a) => typeof a === "number" && Number.isFinite(a) && a >= 0 || Array.isArray(a) && a.length < 30 && a.every((w) => typeof w === "string");
var isPassword = (p) => typeof p === "string" && p.length >= 6 && p.length <= 72;
var ownChild = async (user, id, deps) => need(typeof id === "string" && (await deps.childrenOf(user)).includes(id), "not-allowed", 403);
/** What a parent may do, only to children linked to them */
var PARENT = {
	async createChild(user, b, deps) {
		need(b.consent === true, "consent");
		const username = typeof b.username === "string" ? b.username.trim().toLowerCase() : "", name = typeof b.name === "string" ? b.name.trim() : "";
		need(/^[a-z0-9_]{3,20}$/.test(username), "username");
		need(name.length >= 1 && name.length <= 20 && AVATARS.includes(b.avatar), "name");
		need(isPassword(b.password), "password");
		need((await deps.childrenOf(user)).length < 6, "too-many-children");
		const id = await deps.createChild({
			username,
			name,
			avatar: b.avatar,
			password: b.password,
			parentId: user
		});
		need(id !== "taken", "taken", 409);
		return { id };
	},
	async setPassword(user, b, deps) {
		await ownChild(user, b.child, deps);
		need(isPassword(b.password), "password");
		await deps.setPassword(b.child, b.password);
		return { ok: true };
	},
	async deleteChild(user, b, deps) {
		await ownChild(user, b.child, deps);
		await deps.deleteUser(b.child);
		return { ok: true };
	},
	/** Copies progress made on a device before the child had an account. Only into an empty account. */
	async importProgress(user, b, deps) {
		await ownChild(user, b.child, deps);
		need((await deps.activities(b.child)).length === 0, "not-empty", 409);
		const s = parseState(JSON.stringify({
			events: b.events,
			owned: b.owned,
			look: b.look
		})), now = Date.now();
		const events = s.events.filter((e) => e.at > now - 316224e5 && e.at <= now + 6e4).slice(-3e3);
		need(events.length > 0, "nothing");
		await deps.addActivities(events.map((e) => ({
			id: crypto.randomUUID(),
			student_id: b.child,
			kind: e.kind,
			ref: e.ref.slice(0, 40),
			score: "score" in e ? e.score : null,
			total: "total" in e ? e.total : null,
			created_at: new Date(e.at).toISOString()
		})));
		const { stars } = summarize(events), level = levelOf(stars).level;
		if (balanceOf(stars, s.owned) >= 0) await deps.updateChild(b.child, {
			owned: s.owned,
			look: PLACES.some((p) => p.id === s.look.place && p.level <= level) ? s.look : {
				...s.look,
				place: PLACES[0].id
			}
		});
		return { count: events.length };
	},
	/** Removes the parent and all their children */
	async deleteAccount(user, b, deps) {
		need(b.sure === true, "bad-request");
		for (const child of await deps.childrenOf(user)) await deps.deleteUser(child);
		await deps.deleteUser(user);
		return { ok: true };
	}
};
// src/services/backend/shared.ts
/** Children have no e-mail: Supabase gets an address that cannot exist (.invalid is reserved for this). */
var STUDENT_EMAIL_DOMAIN = "students.ofalearn.invalid";
var PAGE = 1e3;
/** All activity of one child, oldest first. The API returns at most 1000 rows at a time. */
async function fetchActivities(db, student) {
	const events = [];
	for (let from = 0;; from += PAGE) {
		const { data, error } = await db.from("activities").select("kind, ref, score, total, created_at").eq("student_id", student).order("created_at").order("id").range(from, from + PAGE - 1);
		if (error) throw new Error(error.message);
		for (const r of data) {
			const e = {
				kind: r.kind,
				ref: r.ref,
				at: Date.parse(r.created_at),
				...r.score === null ? {} : { score: r.score },
				...r.total === null ? {} : { total: r.total }
			};
			if (isEvent(e)) events.push(e);
		}
		if (data.length < PAGE) return events;
	}
}
// src/server/supabaseDeps.ts
var check = (r) => {
	if (r.error) throw new Error(r.error.message);
	return r.data;
};
var done = (r) => {
	if (r.error) throw new Error(r.error.message);
};
/** Database access with the secret key. This code only ever runs on the server. */
function supabaseDeps(admin) {
	return {
		userOf: async (token) => {
			const { data, error } = await admin.auth.getUser(token);
			if (error && !(error.status && error.status >= 400 && error.status < 500)) throw new Error(error.message);
			return data.user?.id ?? null;
		},
		roleOf: async (id) => check(await admin.from("profiles").select("role").eq("id", id).maybeSingle())?.role ?? null,
		child: async (id) => {
			const row = check(await admin.from("students").select("owned, look").eq("id", id).maybeSingle());
			if (!row) return null;
			const { owned, look } = parseState(JSON.stringify(row));
			return {
				owned,
				look
			};
		},
		updateChild: async (id, patch) => {
			check(await admin.from("students").update(patch).eq("id", id));
		},
		activities: (id) => fetchActivities(admin, id),
		addActivities: async (rows) => {
			check(await admin.from("activities").upsert(rows, {
				onConflict: "id",
				ignoreDuplicates: true
			}));
		},
		childrenOf: async (parent) => (check(await admin.from("parent_students").select("student_id").eq("parent_id", parent)) ?? []).map((r) => r.student_id),
		createChild: async (c) => {
			if (check(await admin.from("students").select("id").eq("username", c.username).maybeSingle())) return "taken";
			const made = await admin.auth.admin.createUser({
				email: `${c.username}@${STUDENT_EMAIL_DOMAIN}`,
				password: c.password,
				email_confirm: true,
				app_metadata: { role: "student" }
			});
			if (made.error?.code === "email_exists") return "taken";
			if (made.error) throw new Error(made.error.message);
			const id = made.data.user.id;
			try {
				check(await admin.from("students").insert({
					id,
					username: c.username,
					name: c.name,
					avatar: c.avatar
				}));
				check(await admin.from("parent_students").insert({
					parent_id: c.parentId,
					student_id: id
				}));
			} catch (e) {
				await admin.auth.admin.deleteUser(id);
				throw e;
			}
			return id;
		},
		setPassword: async (id, password) => {
			done(await admin.auth.admin.updateUserById(id, { password }));
		},
		deleteUser: async (id) => {
			done(await admin.auth.admin.deleteUser(id));
		}
	};
}
export { handle, supabaseDeps };
