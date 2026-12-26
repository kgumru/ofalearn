// src/content/grade-3/arts.ts
/** Topics follow the grade 3 school books; the texts are our own */
var musiqi = {
	id: "musiqi",
	name: "Musiqi",
	about: "Mahnı, ritm və musiqi alətləri",
	topics: [{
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
	}, {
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
	}]
};
var incesenet = {
	id: "incesenet",
	name: "Təsviri incəsənət",
	about: "Rənglər, naxışlar və rəsm",
	topics: [{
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
	}]
};
var texnologiya = {
	id: "texnologiya",
	name: "Texnologiya",
	about: "Alətlər, əl işləri və maşınlar",
	topics: [{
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
	}]
};
// src/content/grade-3/make.ts
/** say: English text the child can listen to */
var card = (title, visual, text, say) => ({
	title,
	visual,
	text,
	...say ? { say } : {}
});
/** Lesson maker of one subject. Ids must never change: children's stars are saved under them. */
var lessonsOfSubject = (prefix) => (id, title, about, ...cards) => ({
	id: `${prefix}-3-${id}`,
	title,
	about,
	cards
});
// src/content/grade-3/azdili.ts
var lesson$7 = lessonsOfSubject("az");
/** Azərbaycan dili lessons by unit of the school book: only its rules and grammar, in our own words. byBook puts them in the order of the book. */
var LANGUAGE = {
	"Fərd və toplum": [
		lesson$7("sait", "Sözlərdə saitlərin yazılışı", "Dediyimiz kimi yox, qayda ilə", card("Deyirik, yazırıq", "deyirik: ayilə\nyazırıq: ailə", "Bəzi sözlərdə sait bir cür deyilir, başqa cür yazılır. Belə sözləri yadda saxlamaq lazımdır."), card("Çox səhv edilən sözlər", "kompot · konsert · zürafə", "\"Kampot\", \"kansert\", \"zurafə\" yazmaq səhvdir. Yan-yana iki sait də olur: saat, teatr, müalicə, dairə."), card("Lüğət kömək edir", "📖 🔍", "Sözün yazılışına şübhə edirsən? Orfoqrafiya lüğətinə bax. Orada sözlər əlifba sırası ilə düzülüb.")),
		lesson$7("epizod", "Epizod, xarakter, ideya", "Hekayə nədən ibarətdir?", card("Epizod", "🎬 🎬 🎬", "Epizod mətndə bir hadisəni göstərən bitkin hissədir. Film səhnələri kimi! Əsas epizodda ən vacib hadisə baş verir, köməkçi epizodlar onu tamamlayır."), card("Xarakter", "cəsarətli · mehriban · tənbəl", "Qəhrəmanın necə adam olduğunu onun hərəkətləri göstərir. Dostuna kömək edirsə, mehribandır."), card("İdeya", "💡", "İdeya müəllifin bizə demək istədiyi əsas fikirdir. Məsələn: \"Dostluq dar gündə tanınar.\"")),
		lesson$7("samit", "Sözlərdə samitlərin yazılışı", "b, yoxsa p? d, yoxsa t?", card("Oxşar səslər", "b–p · c–ç · d–t · g–k", "Bu samitlər oxşar səslənir. Sözün sonunda b, c, d, g çox vaxt p, ç, t, k kimi eşidilir."), card("Doğru yazılış", "kitab · bulud · ağac · zəng", "\"Kitap\", \"bulut\", \"ağaç\", \"zənk\" eşidirik, amma b, d, c, g yazırıq."), card("Sehrli yoxlama", "kitab → kitabı", "Sözə saitlə başlanan hissəcik artır və qulaq as: kitabı, buludu, ağacı. İndi hərf aydın eşidilir!")),
		lesson$7("terkib", "Sözün tərkibi", "Kök və şəkilçi", card("İki hissə", "uşaq + lar", "Sözün əsas hissəsi kökdür. Kökə artırılan hissəcik şəkilçidir."), card("Fərqi nədir?", "🌳 kök · 🍃 şəkilçi", "Kök ayrılıqda işlənə bilir: uşaq. Şəkilçi isə tək işlənə bilmir: \"lar\" sözü yoxdur."), card("Bir kök, çox söz", "meyvə: meyvəli, meyvəsiz, meyvələr", "Bir kökə müxtəlif şəkilçilər artırıb yeni sözlər və formalar alırıq.")),
		lesson$7("sade", "Sadə və düzəltmə sözlər", "Balıq və balıqçı", card("Sadə söz", "balıq · bağ · duz", "Yalnız kökdən ibarət olan söz sadə sözdür."), card("Düzəltmə söz", "balıq + çı = balıqçı", "Bəzi şəkilçilər sözün mənasını dəyişir və yeni söz yaradır. Balıq suda üzür, balıqçı isə balıq tutan adamdır!"), card("Yeni söz yaratmayan şəkilçilər", "balıq → balığı, balıqda", "Bəzi şəkilçilər yalnız sözləri cümlədə bir-birinə bağlayır. Balığı yenə də balıqdır, məna dəyişmir.")),
		lesson$7("sekilci", "İki və dörd cür yazılan şəkilçilər", "Ahəng qanunu", card("İki cür", "maşın-lar · gül-lər", "Tərkibində a, ə olan şəkilçilər iki cür yazılır: -lar, -lər; -da, -də; -dan, -dən. Son sait qalındırsa a, incədirsə ə yazırıq."), card("Dörd cür", "yağ-lı · süd-lü · duz-lu · qəm-li", "Tərkibində ı, i, u, ü olan şəkilçilər dörd cür yazılır. Son sait hansıdırsa, şəkilçi ona uyğunlaşır."), card("Son saitə bax", "a, ı → ı · e, ə, i → i\no, u → u · ö, ü → ü", "Məsələn: duz sözündə sait u-dur, ona görə duzlu yazırıq."), card("Kiçik rəqəm", "-lı⁴ · -da²", "Şəkilçinin üstündəki rəqəm onun neçə cür yazıldığını göstərir. Şəkilçini tək yazanda əvvəlinə defis qoyuruq.")),
		lesson$7("ssenari", "Ssenari və köhnəlmiş sözlər", "Səhnədə və keçmişdə", card("Ssenari", "🎭", "Tamaşa və film üçün yazılan mətnə ssenari deyilir. Orada hadisənin yeri, rollar və hər kəsin nə deyəcəyi göstərilir."), card("Mötərizədə nə var?", "Aysel (sevinclə): Gəldilər!", "Mötərizədə aktyorun hissi və hərəkəti yazılır. Onu ucadan demirlər, canlandırırlar."), card("Köhnəlmiş sözlər", "abbası · şahı", "Bəzi sözlər indi işlənmir, amma nağıllarda rast gəlirik. Abbası 20 qəpiyə, şahı 5 qəpiyə deyilirdi. Onlara köhnəlmiş sözlər deyirik."))
	],
	"Dünyamızı tanıyaq": [
		lesson$7("anlayis", "Söz, anlayış", "Söz nəyi bildirir?", card("Dörd anlayış", "🔑 varlıq · 🏃 hərəkət\n🟢 əlamət · 4️⃣ say", "Hər söz bir anlayış bildirir. Açar varlıqdır, qaçmaq hərəkətdir, yaşıl əlamətdir, dörd isə saydır."), card("Sual ver", "nə? · nə etmək? · necə? · neçə?", "Sözün nə bildirdiyini bilmək üçün ona sual ver. Üzmək – nə etmək? Hərəkətdir."), card("Yaxın mənalı sözlər", "gözəl = qəşəng", "Bəzən bir anlayışı müxtəlif sözlərlə demək olar: eynək və gözlük, demək və söyləmək.")),
		lesson$7("isim", "İsim – ad bildirən söz", "Kim? Nə? Hara?", card("İsim nədir?", "müəllim · fil · məktəb", "İnsanın, heyvanın, əşyanın, yerin adını bildirən söz isimdir. Kim?, nə?, hara? suallarına cavab verir."), card("Sualı düz seç", "kim? 👩‍⚕️ · nə? 🐬 · hara? 🏫", "Kim? sualını yalnız insana veririk. Heyvana və əşyaya nə?, yerə isə hara? sualı verilir."), card("Konkret və mücərrəd", "ağac 🌳 · sevinc 💛", "Ağacı görmək, şəklini çəkmək olur – konkret isimdir. Sevinci isə yalnız hiss edirik – mücərrəd isimdir. Fikir, qorxu, dostluq da belədir."), card("Tək və cəm", "quş-lar · gül-lər", "-lar, -lər şəkilçisi ismi cəm edir. Son sait qalındırsa -lar, incədirsə -lər yazılır.")),
		lesson$7("xususi", "Ümumi və xüsusi isimlər", "çay və Kür", card("Ümumi isim", "şagird · çay · şəhər", "Eyni cinsdən olan hamıya aid ad ümumi isimdir. Hər çaya \"çay\" deyirik."), card("Xüsusi isim", "Aysel · Kür · Bakı", "Yalnız birinə verilən ad xüsusi isimdir. İnsan, şəhər, ölkə, çay adları və heyvanlara qoyulan adlar belədir."), card("Böyük hərf", "aslan 🦁 · Aslan 👦", "Xüsusi isimlər həmişə böyük hərflə yazılır. Aslan meşədədirsə kiçik, sinif yoldaşındırsa böyük hərflə yaz!")),
		lesson$7("birlesme", "Söz və söz birləşməsi", "kitab, maraqlı kitab", card("Söz birləşməsi", "maraqlı kitab 📖", "Anlayışı dəqiq demək üçün iki və ya daha çox sözü birləşdiririk. Buna söz birləşməsi deyilir."), card("Daha dəqiq", "maşın → qırmızı maşın → atamın qırmızı maşını", "Söz çoxaldıqca nədən danışdığımız daha aydın olur."), card("Bağlayan şəkilçilər", "kompüter-in monitor-u", "Birləşmədə sözləri çox vaxt şəkilçilər bağlayır: ağacın yarpağı, məktəbin həyəti.")),
		lesson$7("olke", "Ölkə və xalq adları", "gürcü – Gürcüstan", card("-stan və -iya", "gürcü → Gürcüstan\nyapon → Yaponiya", "Bəzi xalq adlarına -stan və ya -iya artırıb ölkə adı düzəldirik."), card("Sait əlavə olunur", "özbək → Özbəkistan", "Xalq adı samitlə bitirsə, -stan şəkilçisindən əvvəl sait gəlir: Qazaxıstan, Monqolustan."), card("Ölkədən xalqa", "Çin → çinli · Meksika → meksikalı", "Bəzi xalq adları isə ölkə adına -lı⁴ artırmaqla düzəlir."), card("Böyük, yoxsa kiçik?", "Türkiyə · türk", "Ölkə adı böyük hərflə, xalq adı isə kiçik hərflə yazılır.")),
		lesson$7("informativ", "İnformativ mətn", "Məlumat verən mətn", card("İnformativ mətn", "ℹ️", "Belə mətn bizə məlumat və faktlar verir: heyvanlar, ölkələr, ixtiralar haqqında."), card("Üç hissə", "giriş → əsas hissə → sonluq", "Girişdə mövzu ilə tanış oluruq. Əsas hissədə faktlar verilir. Sonluqda nəticə çıxarılır."), card("Fərqli fikirlər", "🤔 💬", "Bəzi suallara alimlər müxtəlif cavab verir. Hələ sübut olunmamış fikirlərə mülahizə deyilir."))
	],
	"Qəribə heyvanlar": [
		lesson$7("orta", "Söz ortasında k, t, p, q samitlərinin yazılışı", "səkkiz, yoxsa səkgiz?", card("Qoşa samitlər", "səkkiz · toqqa · tappıltı · əlbəttə", "Söz ortasında qoşa kk, qq, pp, tt fərqli səslənə bilər. Yazanda hər iki hərf eyni olur."), card("Başqa samitlə yanaşı", "bitki · isti · məqsəd", "\"Bitgi\", \"isdi\", \"məksəd\" eşidilsə də, bitki, isti, məqsəd yazırıq."), card("Yadda saxla", "doqquz · şaftalı · həftə · rəqs", "Bu sözləri bir neçə dəfə yaz, əlin özü öyrənəcək.")),
		lesson$7("cumle", "Söz, söz birləşməsi, cümlə", "Anlayışdan fikrə", card("Üç pillə", "heyvan → iri heyvan → Fil iri heyvandır.", "Söz və söz birləşməsi anlayış bildirir. Cümlə isə bitmiş fikir bildirir."), card("Cümləni tanı", "Ağacın yarpağı yaşıldır.", "Cümlə böyük hərflə başlayır, sonunda işarə qoyulur. Oxuyanda fikir tamam olur."), card("Şəkilçilər körpüdür", "Aqil pəncərə-dən bax-ır.", "Cümlədə sözləri çox vaxt şəkilçilər bağlayır. Onlarsız cümlə qəribə səslənir: \"Aqil pəncərə bax\".")),
		lesson$7("novler", "Cümlənin məqsədə görə növləri", "Nəqli, sual, əmr", card("Nəqli cümlə", "Quşlar uçur.", "Məlumat verir. Sonunda nöqtə qoyulur."), card("Sual cümləsi", "Quşlar hara uçur?", "Cavab istəyir. Sonunda sual işarəsi qoyulur."), card("Əmr cümləsi", "Quşlara dən ver.", "Göstəriş, tapşırıq və ya xahiş bildirir. Sonunda nöqtə qoyulur.")),
		lesson$7("sifet", "Sifət", "Necə? Nə cür? Hansı?", card("Sifət nədir?", "şirin alma 🍎", "Varlığın əlamətini və ya keyfiyyətini bildirən söz sifətdir. Necə?, nə cür?, hansı? suallarına cavab verir."), card("Əlamət", "iri · yaşıl · yumru", "Əlaməti gözlə görürük: rəng, ölçü, forma."), card("Keyfiyyət", "ağıllı · cəsarətli · xeyirxah", "Keyfiyyəti gözlə görmək olmur, onu hərəkətlərdən başa düşürük."), card("Cümləni bəzəyir", "🏠", "\"Ev\" de, sonra \"kiçik, ağ, isti ev\" de. Sifətlər gözümüzün önündə şəkil yaradır.")),
		lesson$7("hasiye", "Yarımbaşlıq, haşiyə, şərh", "Mətnin köməkçiləri", card("Yarımbaşlıq", "Fil nə yeyir?", "Mətnin hər hissəsinin öz kiçik başlığı ola bilər. O, lazım olan məlumatı tez tapmağa kömək edir."), card("Haşiyə və şərh", "kobra*", "Çətin sözün yanına ulduz qoyulur, mətnin kənarında isə onun izahı verilir. Bu yer haşiyə, izah isə şərhdir."), card("Müqayisə cədvəli", "🐘 | 🦒", "İki varlığın oxşar və fərqli cəhətlərini cədvəldə yan-yana yazırıq. Beləcə fərqi dərhal görürük."), card("Ensiklopediya", "📚", "Hər şey haqqında qısa və dəqiq məlumat verən kitab ensiklopediyadır."))
	],
	"Təbii fəlakətlər": [
		lesson$7("murekkeb", "Mürəkkəb sözlər", "İki söz birləşəndə", card("Mürəkkəb söz", "dörd + künc = dördkünc", "İki və ya daha çox söz birləşib bir mürəkkəb söz yaradır."), card("Nümunələr", "gün + orta · qohum + qardaş\nəl + üz + yuyan", "Günorta, qohum-qardaş, əlüzyuyan – hamısı mürəkkəb sözdür."), card("Mənasız hissə", "kələ-kötür · kağız-kuğuz", "Bəzən hissələrdən biri ayrılıqda heç nə bildirmir. \"Kuğuz\" deyə söz yoxdur, amma \"kağız-kuğuz\" var!")),
		lesson$7("defis", "Mürəkkəb sözlərin yazılışı", "Defislə, yoxsa bitişik?", card("Defislə yazılır", "söz-söhbət · gecə-gündüz", "Hissələr yaxın mənalı və ya əks mənalıdırsa, araya defis qoyuruq."), card("Bitişik yazılır", "dəvəquşu · günorta", "Hissələrin mənası müxtəlifdirsə, sözü bitişik yazırıq. Dəvə başqadır, quş başqa!"), card("Özündən soruş", "az-çox: əks mənalı → defis", "Bu iki söz oxşardır, yoxsa əksdir? Hə desən, defis qoy. Yox desən, bitişik yaz.")),
		lesson$7("tekrar", "Mürəkkəb sözlərdə eyni sözün təkrarı", "tez-tez, günbəgün", card("Defislə", "tez-tez · asta-asta · gülə-gülə", "Eyni söz iki dəfə təkrar olunursa, araya defis qoyulur."), card("Bitişik", "günbəgün · dalbadal · gethaget", "Araya a, ha, ba, bə hissəciyi girirsə, söz bitişik yazılır."), card("Hissəciyi tap", "üz + bə + üz = üzbəüz", "Ortada kiçik hissəcik görürsənsə, defisi unut!")),
		lesson$7("fakt", "Təxəyyül və fakt", "Olub, yoxsa uydurulub?", card("Fakt", "Su 0 dərəcədə donur. ❄️", "Fakt həqiqi məlumatdır. Onu ensiklopediyada, dərslikdə yoxlamaq olar."), card("Təxəyyül", "Pişik ayla danışdı. 🌙", "Təxəyyül müəllifin xəyalıdır. Nağıl və hekayələrdə heyvanlar danışa, xalçalar uça bilər."), card("Bədii və elmi mətn", "nağıl · dərslik", "Elmi mətn faktlara əsaslanır. Bədii mətndə isə təxəyyülə yer verilir.")),
		lesson$7("xeber", "Xəbər və istinad", "Nə olub? Haradan bilirik?", card("Xəbər", "📰", "Baş vermiş hadisə haqqında qısa məlumat xəbərdir. O, nə?, harada?, nə vaxt? suallarına cavab verir."), card("Xəbərin quruluşu", "başlıq → giriş → əsas hissə → sonluq", "Başlıq hadisənin adını deyir. Girişdə ümumi məlumat, əsas hissədə faktlar, sonluqda nəticə olur."), card("İstinad", "Ensiklopediyaya görə...", "Fikrimizi sübut etmək üçün kitaba və ya başqa mənbəyə müraciət edirik. Buna istinad deyilir.")),
		lesson$7("qafiye", "Qafiyə və ritm", "Şeirin sirri", card("Qafiyə", "dağda – bağda", "Şeirdə misraların sonundakı sözlər oxşar səslənir. Buna qafiyə deyilir."), card("Ritm", "Ağ-ca dov-şan qaç-dı, get-di", "Misralarda hecaların sayı bərabər olanda ritm yaranır. Əl çalaraq hecaları say!"), card("Bənd və misra", "4 misra = 1 bənd", "Şeirin hər sətri misradır. Misralar birləşib bənd yaradır.")),
		lesson$7("adlar", "Xüsusi isimlərin yaranması", "lalə və Lalə", card("Çiçəkdən ada", "lalə 🌷 → Lalə 👧", "Bir çox insan adı ümumi isimlərdən yaranıb: Lalə, Aslan, Nərgiz, Dəniz."), card("Sifətdən ada", "gözəl → Gözəl", "Bəzi adlar sifətdən yaranıb: Sakit, Mehriban, Kamil."), card("Hərfə diqqət", "Lalə lalə dərdi.", "Ad olanda böyük, çiçək olanda kiçik hərflə yazırıq. Bəs sənin adının mənası nədir?"))
	],
	"İxtiralar": [
		lesson$7("sonk", "Söz sonunda “k” samitinin yazılışı", "ürək → ürəyi", card("k yazırıq", "ürək · çörək · bilik", "Sonda k bəzən y kimi eşidilir. Yazanda isə k qalır."), card("k → y", "çiçək → çiçəyi → çiçəyin", "Belə sözlərə saitlə başlanan şəkilçi artıranda k hərfi y ilə əvəz olunur."), card("Samitlə başlanan şəkilçi", "çiçək → çiçəklər, çiçəkdə", "Şəkilçi samitlə başlayırsa, k olduğu kimi qalır."), card("Dəyişməyənlər", "yük → yükü · türk → türkü", "Bəzi sözlərdə k dəyişmir: təbriki, iştirakı.")),
		lesson$7("sonq", "Söz sonunda “q” samitinin yazılışı", "otaq → otağı", card("q yazırıq", "otaq · qonaq · ocaq", "Sonda q bəzən x və ya ğ kimi eşidilir: \"qonax\", \"ocağ\". Yazanda q yazırıq."), card("q → ğ", "otaq → otağın → otağa", "Belə sözlərə saitlə başlanan şəkilçi artıranda q hərfi ğ ilə əvəz olunur."), card("Samitlə başlanan şəkilçi", "otaq → otaqda, otaqlar", "Şəkilçi samitlə başlayırsa, q qalır."), card("Dəyişməyənlər", "vərəq → vərəqi · xalq → xalqı", "Bəzi sözlərdə q dəyişmir.")),
		lesson$7("lsamit", "“L” samiti ilə başlanan şəkilçilər", "qızlar, yoxsa qızdar?", card("Eşidirik, yazmırıq", "eşidirik: qızdar\nyazırıq: qızlar", "Bəzi sözlərdən sonra l səsi d, n və ya r kimi səslənir. Yazanda isə həmişə l yazırıq."), card("-lar, -lər", "narlar · oğlanlar · qazlar", "\"Narrar\", \"oğlannar\", \"qazdar\" yazmaq səhvdir."), card("-lı və -lıq", "duzlu · canlı · şadlıq · bazarlıq", "Bu şəkilçilərdə də l qalır.")),
		lesson$7("say", "Say", "Neçə? Neçənci?", card("Say nədir?", "beş alma · beşinci gün", "Say varlığın miqdarını və ya sırasını bildirir."), card("Miqdar sayı", "bir · iyirmi · çox", "Neçə?, nə qədər? suallarına cavab verir."), card("Sıra sayı", "birinci · onuncu · yüzüncü", "Neçənci? sualına cavab verir. Miqdar sayına -ıncı⁴ artırmaqla düzəlir."), card("Dəqiq, yoxsa təxmini?", "yeddi kitab · xeyli kitab", "Yeddi dəqiq saydır. Çox, xeyli, yüzlərlə, beş-altı isə təxmini miqdar bildirir.")),
		lesson$7("yazilis", "Sayın yazılış formaları", "beş, 5, V", card("Dörd yol", "beş · 14 · 3 min · XVI", "Sayı sözlə, rəqəmlə, rəqəm və sözlə və ya Roma rəqəmi ilə yazmaq olar."), card("Roma rəqəmləri", "I = 1 · V = 5 · X = 10", "VI = 5 + 1 = 6. IV = 5 − 1 = 4. Kiçik rəqəm sağdadırsa toplanır, soldadırsa çıxılır."), card("Şəkilçiyə diqqət", "12-ci = XII", "Sıra sayını ərəb rəqəmi ilə yazanda şəkilçi artırırıq: 12-ci. Roma rəqəmi ilə yazanda şəkilçi yazılmır: XII."))
	],
	"Unudulmaz qəhrəmanlar": [
		lesson$7("komekci", "Köməkçi sözlər", "və, amma, ura!", card("Köməkçi söz", "və · amma · bəs · kaş", "Bəzi sözlər anlayış bildirmir və heç bir suala cavab vermir. Onlar köməkçi sözlərdir."), card("Nə işə yarayır?", "Ura, qalib gəldik! 🎉", "Köməkçi sözlər sözləri bağlayır, hiss bildirir və ya fikri gücləndirir: uf, bəh-bəh, ura."), card("Yoxla", "kitab – nə? ✅ · və – ? ❌", "Sözə sual ver. Sual tapa bilmirsənsə, çox güman ki, köməkçi sözdür.")),
		lesson$7("mcumle", "Mürəkkəb cümlə", "Bir cümlədə iki fikir", card("Bir fikir", "Yağış yağdı.", "Bu cümlədə bir fikir var: nə oldu? Yağış yağdı."), card("İki fikir", "Yağış yağdı, çiçəklər açdı.", "Bu cümlədə iki fikir var. Belə cümlə mürəkkəb cümlədir."), card("Diqqətli ol", "Leyla, Aysel və Tural gəldi.", "Burada üç ad var, amma fikir birdir: gəldilər. Bu, mürəkkəb cümlə deyil.")),
		lesson$7("vergul", "Mürəkkəb cümlədə vergül və bağlayıcılar", "Fikirləri necə bağlayaq?", card("Vergül", "Göy guruldadı, yağış yağdı.", "Mürəkkəb cümlənin hissələri arasında vergül qoyulur."), card("Bağlayıcı", "və · amma · çünki", "Fikirləri köməkçi sözlər də bağlayır. Onlara bağlayıcı deyilir."), card("Vergülün yeri", "..., amma ... · ..., çünki ...", "Amma, ancaq, lakin, çünki, ona görə də sözlərindən əvvəl vergül qoyulur. Və bağlayıcısından əvvəl qoyulmur.")),
		lesson$7("bnov", "Bağlayıcıların növləri", "Birləşdir, qarşılaşdır, səbəb de", card("Birləşdirir: və", "Payız gəldi və yarpaqlar saraldı.", "Və fikirləri bir-birinin davamı kimi birləşdirir."), card("Qarşılaşdırır: amma, ancaq, lakin", "Payız gəldi, amma hava istidir.", "Gözlədiyimizin əksi baş verəndə bu bağlayıcılar lazımdır."), card("Səbəb bildirir: çünki, ona görə ki", "Yarpaqlar saraldı, çünki payız gəldi.", "Niyə? sualının cavabı çünki sözündən sonra gəlir.")),
		lesson$7("bevez", "Bağlayıcıların bir-birini əvəz etməsi", "amma = lakin", card("Yaxın mənalı bağlayıcılar", "amma = ancaq = lakin\nçünki = ona görə ki", "Onlar bir-birini əvəz edə bilər, cümlənin mənası dəyişməz."), card("və → ilə", "Ayşə və Lalə = Ayşə ilə Lalə", "Və iki sözü bağlayırsa, onu ilə ilə əvəz etmək olar."), card("Nə vaxt olmaz?", "Zəng çalındı və dərs başladı.", "Və iki fikri bağlayırsa, ilə yazmaq olmaz."))
	],
	"Odlar yurdu": [
		lesson$7("evezlik", "Şəxs əvəzliyi", "mən, sən, o", card("Adın yerinə", "Şəbnəm oxuyur. O, çalışqandır.", "Eyni adı təkrar etməmək üçün onu mən, sən, o kimi sözlərlə əvəz edirik."), card("Altı əvəzlik", "mən · sən · o\nbiz · siz · onlar", "Birinci sıra təkdir, ikinci sıra cəmdir."), card("Üç şəxs", "I: mən, biz · II: sən, siz\nIII: o, onlar", "Danışan birinci, dinləyən ikinci, haqqında danışılan isə üçüncü şəxsdir.")),
		lesson$7("feil", "Feil nədir?", "Hərəkət bildirən sözlər", card("Feil", "qaçır · güldü · yazacaq", "Hərəkət bildirən söz feildir. Nə etmək?, nə edir?, nə etdi?, nə edəcək? suallarına cavab verir."), card("Təsdiq və inkar", "danışır · danışmır", "Hərəkət baş verirsə, feil təsdiqdədir. Baş vermirsə, inkardadır. İnkarda -ma, -mə və ya -mır, -mir hissəciyi olur."), card("Lüğətdə feil", "oxumaq · gülmək", "Lüğətdə feillər -maq, -mək şəkilçisi ilə yazılır.")),
		lesson$7("benzetme", "Bənzətmə", "Bal kimi şirin", card("Bənzətmə nədir?", "Qarpız bal kimi şirindir. 🍉", "Bir varlığı daha gözəl təsvir etmək üçün onu başqasına bənzədirik."), card("Kimi sözü", "buz kimi soyuq · qar kimi ağ", "Bənzətmədə çox vaxt \"kimi\" sözü olur."), card("İki tərəf", "Lalə quş kimi uçurdu.", "Lalə bənzəyəndir, quş isə bənzədiləndir.")),
		lesson$7("mecaz", "Sözün həqiqi və məcazi mənası", "Stolun da ayağı var!", card("Həqiqi məna", "uşağın ayağı 🦵", "Sözün ilk yaranmış mənası həqiqi mənadır."), card("Məcazi məna", "stolun ayağı 🪑", "Oxşarlığa görə sonradan yaranan məna məcazi mənadır. Stol gəzmir, amma ayağı var!"), card("Nümunələr", "dəmir qapı · dəmir iradə", "Dəmir qapı doğrudan da dəmirdəndir. Dəmir iradə isə çox möhkəm iradə deməkdir.")),
		lesson$7("sexs", "Feilin şəxsə görə dəyişməsi", "yazıram, yazırsan, yazır", card("Tək", "mən yazıram · sən yazırsan · o yazır", "Hərəkəti kimin etdiyinə görə feilin sonu dəyişir."), card("Cəm", "biz yazırıq · siz yazırsınız · onlar yazırlar", "Feilin sonuna baxıb əvəzliyi demədən də kimin yazdığını bilirik."), card("Uyğun olsun", "Biz gedirik. ✅ Biz gedirsən. ❌", "Əvəzlik və feilin sonu bir-birinə uyğun olmalıdır.")),
		lesson$7("zaman", "Feilin zamanları", "Dünən, indi, sabah", {
			title: "Keçmiş zaman",
			pairs: [
				["nə etdi?", "yazdı"],
				["nə etmişdir?", "yazmışdır"],
				["nə edib?", "yazıb"]
			],
			text: "Hərəkət artıq baş verib."
		}, card("İndiki zaman", "nə edir? – yazır", "Hərəkət indi baş verir."), {
			title: "Gələcək zaman",
			pairs: [["nə edəcək?", "yazacaq"], ["nə edər?", "yazar"]],
			text: "Hərəkət hələ baş verməyib, sonra olacaq."
		}, {
			title: "Kömək edən sözlər",
			pairs: [
				["dünən", "(keçmiş)"],
				["indi", "(indiki)"],
				["sabah", "(gələcək)"]
			],
			arrows: true,
			text: "Cümlədə belə söz varsa, zamanı tez tapırsan."
		}),
		lesson$7("sexszaman", "Feilin şəxsə və zamana görə dəyişməsi", "Kök + zaman + şəxs", card("Üç hissə", "çalış + ır + sınız", "Feilin kökünə əvvəlcə zaman, sonra şəxs şəkilçisi qoşulur."), card("Oxuyaq", "yaz-dı-m: keçmiş zaman, mən\nyaz-acaq-san: gələcək zaman, sən", "Hər hissə bir məlumat verir."), card("Üçüncü şəxsin təki", "o çalışır · o çalışdı", "O əvəzliyi ilə işlənən feildə şəxs şəkilçisi olmur."))
	],
	"Hikmət xəzinəsi": [
		lesson$7("samit2", "Samitlərin yazılışı", "Bütün qaydalar bir yerdə", card("Sonda", "kənd · pələng · otaq · ürək", "Sonda b, c, d, g, q, k hərflərinə diqqət et."), card("Ortada", "səkkiz · həftə · bitki", "Ortada qoşa samitlərə və yanaşı samitlərə diqqət et."), card("Şəkilçidə", "qızlar · duzlu", "Şəkilçidə l hərfini saxla.")),
		lesson$7("terkib2", "Sözün tərkibi. Təkrar", "Sadə, düzəltmə, mürəkkəb", card("Üç növ söz", "duz · duzlu · günorta", "Sadə söz kökdən ibarətdir. Düzəltmə sözün şəkilçisi var. Mürəkkəb söz iki və daha çox sözdən yaranır."), card("Kökü tap", "odunçuluq → odun", "Şəkilçiləri bir-bir at, ən kiçik mənalı hissəyə çatanda dayan.")),
		lesson$7("esas", "Əsas və köməkçi sözlər", "Nitq hissələrini tanı", card("Əsas sözlər", "isim · sifət · say · əvəzlik · feil", "Bu sözlər anlayış bildirir və suala cavab verir."), card("Köməkçi sözlər", "və · amma · çünki", "Onlar suala cavab vermir, əsas sözlərə kömək edir."), card("Bir cümlədə hamısı", "Biz iki gözəl quş və ağac gördük.", "Biz – əvəzlik, iki – say, gözəl – sifət, quş – isim, və – bağlayıcı, gördük – feil.")),
		lesson$7("cumle2", "Söz birləşməsi. Cümlə", "Təkrar edirik", card("Birləşmə və cümlə", "dadlı paxlava · Paxlava dadlıdır.", "Birləşmə anlayış, cümlə isə bitmiş fikir bildirir."), card("Cümləni genişləndir", "Şagird oxudu. → Çalışqan şagird iki kitab oxudu.", "Cümləyə sifət, say və isim artırsaq, fikir daha dəqiq olar.")),
		lesson$7("atalar", "Atalar sözləri, hikmət, aforizm", "Az sözlə dərin məna", card("Atalar sözü", "Yüz ölç, bir biç. ✂️", "Xalqın yaratdığı müdrik sözdür. Fikri çox vaxt dolayı yolla deyir. Burada söhbət parçadan yox, düşünüb iş görməkdən gedir!"), card("Hikmət", "🦉", "Hikmət müdrik fikir deməkdir. Müdrik fikirli qısa cümləyə kəlam deyilir."), card("Aforizm", "✍️", "Aforizm də qısa və dərin mənalı fikirdir. Fərqi budur ki, onu kimin dediyi məlumdur.")),
		lesson$7("janr", "Dastan, əfsanə, rəvayət, təmsil, lətifə", "Hansı əsərdir?", card("Dastan", "⚔️ Koroğlu", "Böyük əsərdir. Qəhrəmanlıq dastanlarında xalqın igidlərindən danışılır: \"Kitabi-Dədə Qorqud\", \"Koroğlu\"."), card("Əfsanə və rəvayət", "✨ · 🏰", "Əfsanədə möcüzəli hadisələr olur. Rəvayət isə tarixi yer və ya şəxs haqqındadır, orada möcüzə olmur."), card("Təmsil və hekayət", "🦊 🐓", "Təmsildə heyvanlar insan kimi danışır və bizə ibrət verir. Hekayət də qısadır, əxlaqi dəyərdən danışır."), card("Lətifə", "😄", "Qısa, gülməli əhvalatdır. Ən maraqlı yeri sonunda olur. Molla Nəsrəddini xatırla!"))
	]
};
// src/content/grade-3/heyat.ts
var lesson$6 = lessonsOfSubject("hey");
/** Həyat bilgisi lessons by unit of the school book. The explanations are our own; byBook puts them in the order of the book. */
var LIFE = {
	"Mən və cəmiyyət": [
		lesson$6("huquq", "Hüquqlarımız", "Hər uşağın haqqı var", card("Hüquq nədir?", "📚 🏥 ⚽", "Hüquq hər insana məxsus olan haqdır. Sənin təhsil almaq, sağlamlığını qorumaq, istirahət etmək və oynamaq hüququn var."), card("Hüquq və vəzifə", "hüquq + vəzifə", "Hüququn yanında vəzifə də var. Təhsil almaq hüququndur, dərslərini oxumaq isə vəzifəndir. Öz hüququnu qoruyanda başqasının hüququnu da unutma."), card("Hüquq pozulsa", "🗣️ → 🤝", "Kimsə səni dərsdən yayındırırsa, incidirsə və ya dincəlməyə qoymursa, susma. Etibar etdiyin böyüyə, məsələn, valideyninə və ya sinif rəhbərinə danış.")),
		lesson$6("keyfiyyet", "Müsbət keyfiyyətlərimiz", "İçimizdəki gözəl güclər", card("Keyfiyyət nədir?", "mehriban · səbirli · cəsarətli", "Keyfiyyət insanın xasiyyətini göstərir. Mehribanlıq, səbir, cəsarət və təvazökarlıq müsbət keyfiyyətlərdir."), card("Təvazökar, yoxsa lovğa?", "🏆 🙂", "Təvazökar insan uğuru ilə öyünmür, dostlarını da tərifləyir. Lovğa insan isə özünü hamıdan üstün sayır."), card("Səbri necə böyüdək?", "dayan → nəfəs al → düşün", "Hirslənəndə dayan, dərindən nəfəs al və düşün: hərəkətim başqasına necə təsir edəcək? Səhvini boynuna almaq da cəsarətdir.")),
		lesson$6("dinlemek", "Eşitmək və dinləmək", "Qulaqla eşit, diqqətlə dinlə", card("Fərq nədədir?", "👂 və 💭", "Eşitmək səsin qulağımıza çatmasıdır. Dinləmək isə diqqət yetirib mənanı anlamaqdır. Pəncərədən maşın səsini eşidirik, dostumuzu isə dinləyirik."), card("Yaxşı dinləyici", "👀 🤫 ❓", "Yaxşı dinləyici danışana baxır, sözünü kəsmir, sonra sual verir: “Niyə belə düşünürsən?”"), card("Fikirlər fərqli ola bilər", "☀️ 🙂 ❄️", "Sən yayı sevirsən, dostun qışı. Razılaşmaya bilərsən, amma onun fikrinə hörmət et. Dinləmək fikrini dəyişmək demək deyil.")),
		lesson$6("dost", "Biz və dostlarımız", "Əsl dost necə olur?", card("Tanış və dost", "👋 🤗", "Görəndə salamlaşdığımız insanlar tanışlarımızdır. Dost isə sevincini və kədərini bölüşdüyün, etibar etdiyin insandır."), card("Dost nə edir?", "kömək · sədaqət · düzlük", "Dost çətin gündə yanında olur, sözünün üstündə durur və səni aldatmır. Səhvini görəndə bunu mehribanlıqla sənə deyir."), card("Dostluğu qoruyaq", "😕 → 💬 → 😊", "Dostlar bəzən inciyir. Sakitcə danış, onu dinlə, səhvin varsa, üzr istə. Tapşırığı dostunun yerinə yazmaq kömək deyil, başa salmaq köməkdir.")),
		lesson$6("birge", "Birlikdə yaşamaq", "Bir əldə çox güc", card("Cəmiyyət nədir?", "ailə · sinif · məhəllə", "İnsanlar birlikdə yaşayır, işləyir və əylənir. Ümumi məqsədi olan, bir-birinə bağlı insanlar cəmiyyət yaradır. Sinfin də balaca bir cəmiyyətdir."), card("Birlikdə asandır", "🐜 🐜 🐜", "Bir qarışqa iri qırıntını tərpədə bilmir, bir neçəsi isə onu yuvaya aparır. İnsanlar da işi bölüşəndə çətin iş asanlaşır."), card("Qaydalar hamı üçündür", "növbə · kömək · hörmət", "Birlikdə yaşamaq üçün qaydalara ehtiyac var: növbəni gözləmək, ətrafı təmiz saxlamaq, köməyə ehtiyacı olana əl uzatmaq.")),
		lesson$6("milli", "Milli birlik", "Xalq bir olanda", card("Milli birlik", "bir xalq · bir Vətən", "Xalqın çətin anda bir yerə toplaşıb bir məqsəd üçün çalışması milli birlikdir. “El bir olsa, dağ oynadar yerindən” deyirik."), card("17 noyabr", "1988", "17 noyabr Milli Dirçəliş Günüdür. 1988-ci ildə Topxana meşəsinin qırılması xəbərinə görə insanlar Bakının mərkəzi meydanına toplaşdı və azadlıq tələb etdi. Həmin yer indi Azadlıq meydanı adlanır."), card("Zəfər Günü", "8 noyabr", "2020-ci ildə Vətən müharibəsində xalqımız yenə birləşdi. “Dəmir yumruq” birliyin rəmzi oldu. 8 noyabrda Zəfər Gününü qeyd edirik."))
	],
	"İnsan və sağlamlıq": [
		lesson$6("fosil", "Canlılar və fosillər", "Həyatın əlamətləri və qədim izlər", card("Canlını necə tanıyaq?", "🌱 🐦 🧒", "Bütün canlılar qidalanır, nəfəs alır, böyüyür, çoxalır, hərəkət edir və ətrafdakı dəyişikliyə cavab verir. Bunlar həyati proseslərdir."), card("Cavab vermək", "✋ → 🌿", "Küsdüm gülünə toxunanda yarpaqlarını yığır. Sən də isti əşyaya toxunanda əlini dərhal çəkirsən. Bu, qıcıqlanmadır."), card("Fosil nədir?", "🦴 🐚 🦖", "Fosillər çox qədimdə yaşamış canlıların qorunub qalan qalıqları və izləridir. Alimlər onlara baxıb dinozavrların necə göründüyünü öyrənirlər.")),
		lesson$6("skelet", "Skelet və əzələlər", "Bədənin dayağı və mühərriki", card("Skelet", "🦴", "Sümüklər birləşib skeleti əmələ gətirir. Skelet bədəni dik saxlayır, ona forma verir. Böyüklərin bədənində 206 sümük var."), card("Qoruyucu sümüklər", "kəllə → beyin · qabırğa → ürək", "Kəllə beyni qoruyur. Qabırğalar isə ürəyi və ağciyərləri bir qəfəs kimi əhatə edir."), card("Əzələlər", "yığılır ↔ boşalır", "Əzələlər yığılıb boşalaraq sümükləri hərəkət etdirir. Qolunu bükəndə bir əzələ yığılır, o biri boşalır. Ürək də əzələli orqandır.")),
		lesson$6("qidalanma", "Sağlamlıq və qidalanma", "Bədənin yanacağı", card("Qida qrupları", "🍞 🥦 🍎 🥛 🐟", "Çörək və taxıl enerji verir. Süd və pendir sümükləri, ət, balıq və yumurta böyüməyi dəstəkləyir. Meyvə-tərəvəz vitaminlə doludur."), card("Qida piramidası", "altda çox · üstdə az", "Piramidanın geniş altındakı qidalardan çox, dar üstündəkilərdən az yeyirik. Yağlı və şirin yeməklər ən üstdədir."), card("Dişlər və yuxu", "🦷 😴 ⚽", "Dişlərini səhər və axşam fırçala. Şirniyyat dişlərin çürüməsinə səbəb ola bilər. Məktəbli gecə 9–12 saat yatmalı, gündüz isə hərəkət etməlidir.")),
		lesson$6("qida", "Qida məhsulları", "Etiketi oxuyan detektiv", card("Tarixə bax", "istehsal → son istifadə", "Qabın üstündə məhsulun nə vaxt hazırlandığı və nə vaxta qədər yararlı olduğu yazılır. Vaxtı keçibsə, onu yemə."), card("Görünüşü də danışır", "əzik · şişkin · kifli", "Qabı şişibsə, qapağı açıqdırsa və ya üstündə kif varsa, tarixi keçməsə də, məhsul xarabdır. Belə qida zəhərləyə bilər."), card("Düzgün saxlayaq", "🥛 → soyuducu", "Süd, ət və balıq soyuducuda saxlanır. Qidanı yuyucu maddələrdən ayrı qoy. Yeməkdən sonra ürəyin bulanır və ya qarnın ağrıyırsa, dərhal böyüklərə de.")),
		lesson$6("xestelik", "Xəstəlik və sağlamlıq", "Mikroblara yol yoxdur!", card("Xəstəliyin əlamətləri", "🤒 🤧", "Öskürək, asqırma, yüksək hərarət, səpgi, halsızlıq xəstəliyin əlaməti ola bilər. Belə olanda böyüklərə de. Müalicəni həkim təyin edir."), card("Necə yayılır?", "🤧 → 🧍", "Bəzi xəstəliklər gözlə görünməyən mikroblarla yayılır. Asqıranda ağzını və burnunu salfetlə və ya dirsəyinlə ört. Xəstə adamla məsafə saxla."), card("Özümüzü qoruyaq", "🧼 💧 20 saniyə", "Əllərini sabunla ən azı 20 saniyə yu. Yaxşı yat, düzgün qidalan, havaya uyğun geyin. Dərmanı özbaşına içmək olmaz."))
	],
	"Yer və Ay": [
		lesson$6("firlanma", "Yerin fırlanması", "Gecə və gündüzün sirri", card("Xəyali ox", "🌍", "Yerin mərkəzindən keçən bir çubuq təsəvvür et. Bu, xəyali oxdur, əslində belə çubuq yoxdur. Yer onun ətrafında firfira kimi fırlanır."), card("Gecə və gündüz", "☀️ → 🌍 ← 🌙", "Yerin Günəşə baxan tərəfində gündüz, əks tərəfində gecə olur. Bir tam dövr təxminən 24 saat, yəni bir sutka çəkir."), card("Saatlar niyə fərqlidir?", "Bakı 12:00 · Tokio 17:00", "Yer qərbdən şərqə fırlanır. Ona görə Günəş Tokioda Bakıdan tez doğur. Bakıda günorta olanda Tokioda artıq axşama yaxındır.")),
		lesson$6("kolge", "İşıq və kölgə", "Kölgə teatrı", card("İşığı kim keçirir?", "şəffaf · qeyri-şəffaf", "Şüşə və təmiz su şəffafdır, işığı keçirir. Taxta, dəmir, karton isə qeyri-şəffafdır, işığı saxlayır."), card("Kölgə necə yaranır?", "🔦 → ✋ → ⬛", "Qeyri-şəffaf əşya işığın yolunu kəsəndə arxasında qaranlıq sahə yaranır. Bu, kölgədir. İşıq yoxdursa, kölgə də yoxdur."), card("Böyük və kiçik kölgə", "yaxın → böyük · uzaq → kiçik", "Əlini fənərə yaxınlaşdır: divardakı kölgə böyüyəcək. Fənərdən uzaqlaşdır: kölgə kiçiləcək. İndi divarda bir dovşan düzəlt!")),
		lesson$6("kolgeyeri", "Kölgənin yerini dəyişməsi", "Günəş saatı necə işləyir?", card("Kölgə gəzir", "🌅 🌳 🌇", "Ağac yerindən tərpənmir, amma kölgəsi gün ərzində yerini dəyişir. Səhər kölgə bir tərəfdə, axşamüstü o biri tərəfdədir."), card("Səbəb nədir?", "Yer fırlanır → kölgə dəyişir", "Yer öz oxu ətrafında fırlanır, ona görə bizə elə gəlir ki, Günəş göydə hərəkət edir. İşıq başqa tərəfdən düşür və kölgənin yeri dəyişir."), card("Uzun və qısa kölgə", "səhər uzun · günorta qısa", "Günəş alçaqda olanda kölgə uzun, günorta yüksəkdə olanda qısadır. Qədimdə insanlar vaxtı günəş saatındakı çubuğun kölgəsinə görə bilirdilər."))
	],
	"Materiallar və xassələri": [
		lesson$6("xasse", "Materialların xassələri", "Dartılan, əyilən, sınan", card("Elastiklik", "rezin ↔", "Rezini dartanda uzanır, buraxanda əvvəlki formasına qayıdır. Bu xassə elastiklik adlanır."), card("Kövrəklik", "🥛 → 💥", "Şüşə və keramika bərkdir, amma zərbədən sınır. Belə materiallar kövrəkdir. Sınmış şüşəyə toxunma, böyükləri çağır."), card("Plastiklik", "məftil · plastilin", "Plastilini əzəndə, mis məftili əyəndə yeni formada qalır. Bu xassə plastiklikdir. Ehtiyatlı ol, onu “plastik” adlanan materialla qarışdırma.")),
		lesson$6("istifade", "Materialların istifadəsi", "Niyə çətir kağızdan deyil?", card("Xassəyə görə seçirik", "👓 → şüşə", "Əşyanı düzəldəndə uyğun material seçilir. Eynək və pəncərə üçün şəffaf şüşə, saç bağı üçün elastik rezin lazımdır."), card("Kağız, parça, metal", "📄 👕 🍳", "Kağız suyu hopdurur, ona görə salfet düzəldirik. Parça yumşaqdır, ondan geyim tikirik. Metal istiyə davamlıdır, ondan tava hazırlanır."), card("Plastik və təbiət", "♻️", "Plastik yüngül və ucuzdur, zərbədən asan sınmır. Amma təbiətdə çox uzun müddət qalır. Butulkanı yenidən istifadə et və ya xüsusi qutuya at.")),
		lesson$6("istilik", "İstilik və temperatur", "Termometr nə deyir?", card("İstilik haradan gəlir?", "🔥 ☀️", "Qaz, odun və kömür yanacaqdır. Onlar yananda ətrafa istilik və işıq yayılır. Günəş də bizi isidir."), card("Termometr", "🌡️ °C", "Temperatur əşyanın nə qədər isti və ya soyuq olduğunu göstərir. Onu termometrlə ölçür, dərəcə Selsi ilə yazırıq. 20 °C “iyirmi dərəcə Selsi” oxunur."), card("Yadda saxla", "0 °C · 100 °C", "Su 0 °C-də donur, təxminən 100 °C-də qaynayır. Ocağa, kibritə və qaynar suya böyüklər olmadan yaxınlaşma.")),
		lesson$6("kecirme", "İstiliyi yaxşı və pis keçirən materiallar", "Qazanın qulpu niyə taxtadır?", card("İsti soyuğa keçir", "🔴 → 🔵", "İsti və soyuq əşya bir-birinə toxunanda isti soyuyur, soyuq isinir. Sonda temperaturları bərabərləşir. Masadakı isti çay buna görə soyuyur."), card("Yaxşı keçirənlər", "🥄 🍳", "Metal istiliyi yaxşı keçirir. Ona görə qazan tez qızır, isti çayda metal qaşıq da istiləşir."), card("Pis keçirənlər", "taxta · plastik · yun", "Taxta, plastik və yun istiliyi pis keçirir. Qazanın qulpu əlimizi yandırmasın deyə belə materialdan olur. Yun şərf də bədənin istiliyini saxlayır."))
	],
	"Bayramlar və qənaət": [
		lesson$6("bayram", "Bayramlar", "Sevinci bölüşən günlər", card("Novruz", "🌱 🔥 🥚", "Novruz yazın gəlişini qeyd edən bayramdır. Səməni cücərdir, yumurta boyayır, tonqal qalayır, Kosa ilə Keçələ gülürük. Ondan əvvəl dörd çərşənbə olur: su, od, yel, torpaq."), card("Dini bayramlar", "🌙 🍎 🔔", "Müsəlmanlar Ramazan və Qurban, xristianlar Pasxa, yəhudilər Roş ha-Şana bayramını qeyd edirlər. Azərbaycanda bütün bu insanlar dostluqda yaşayır."), card("Bayramları nə birləşdirir?", "sevinc · barış · paylaşmaq", "Adlar və yeməklər fərqlidir, mənası isə oxşar: insanlar bir yerə yığışır, küsülülər barışır, ehtiyacı olanlara pay verilir.")),
		lesson$6("may28", "28 May", "Cümhuriyyətin doğum günü", card("Müstəqillik Günü", "28 may 1918", "1918-ci il mayın 28-də Azərbaycan Xalq Cümhuriyyəti quruldu. Müstəqil dövlət öz qərarlarını özü verir."), card("Qurucular", "Rəsulzadə · Xoyski · Topçubaşov", "Məhəmməd Əmin Rəsulzadə, Fətəli xan Xoyski, Əlimərdan bəy Topçubaşov və onların silahdaşları bu dövlət üçün çalışdılar."), card("Bizə qalan miras", "bayraq · gerb · himn", "Üçrəngli bayrağımız Cümhuriyyətdən yadigardır. Himnimizin sözlərini Əhməd Cavad, musiqisini Üzeyir Hacıbəyli yazıb. Bugünkü dövlətimiz Cümhuriyyətin varisidir.")),
		lesson$6("ehtiyac", "Ehtiyaclarımız və istəklərimiz", "Lazımdır, yoxsa istəyirəm?", card("Ehtiyac və istək", "💧 🍞 🏠 · 🎮 🍭", "Ehtiyac yaşamaq üçün lazım olandır: su, yemək, geyim, ev. İstək isə olsa, sevindirən, olmasa da, yaşaya biləcəyimiz şeydir: yeni oyuncaq, konfet."), card("İsraf və qənaət", "🚰 💡", "Lazım olandan artıq sərf etmək israfdır. Diş fırçalayanda kranı bağla, otaqdan çıxanda işığı söndür. Qənaət lazım olanı qədərində işlətməkdir."), card("Pul və vaxt", "💰 ⏰", "Cib xərcliyini almazdan əvvəl düşün: bu mənə lazımdırmı? Vaxt da qiymətlidir. Onu dərsə, oyuna və dincəlməyə ağılla böl."))
	],
	"Təhlükəsizlik və qaydalar": [
		lesson$6("felaket", "Təbii fəlakətlər", "Külək, ildırım və dolu", card("Güclü hava hadisələri", "🌪️ ⚡", "Külək havanın hərəkətidir. Güclü külək ağacı aşıra, damı uçura bilər. Dolu isə buludda donmuş buz dənələridir."), card("Şimşək və ildırım", "⚡ … 🔊", "Şimşək səmada parlayan elektrik işığıdır. Yerə düşəndə ona ildırım deyirik. Əvvəlcə işığı görür, sonra göy gurultusunu eşidirik, çünki işıq səsdən sürətlidir."), card("Özünü qoru", "evə gir · pəncərəni bağla", "Tufanda binaya gir. Hündür ağacın, dirəyin və elektrik xəttinin altında durma. Sudan çıx. Evdə pəncərələri bağla və onlardan uzaq dur.")),
		lesson$6("ehtiyat", "Diqqətli və ehtiyatlı olaq", "Hava çirklənəndə, su daşanda", card("Çirkli hava", "🏭 😷", "Yanğın və qəza zamanı havaya tüstü, toz və zəhərli qazlar yayıla bilər. Onlar nəfəs yollarına və təbiətə zərər vurur."), card("Zəhərli hava yayılsa", "pəncərəni bağla · ağzını ört", "Çöldə zəhərli maddə yayılıbsa, binaya gir, qapı-pəncərəni bağla. Maska tax və ya burnunu nəm parça ilə ört. Böyüklərin dediyinə əməl et."), card("Su bəndi dağılsa", "🌊 → ⛰️", "Bəndin dağılması ilə suyun basması hidrodinamik qəzadır. Dərhal hündür yerə qalx, axan suya girmə. Əvvəlcədən hazır çanta kömək edər: su, fənər, dərman, sənədlər.")),
		lesson$6("nisan", "Təhlükəsizlik nişanları", "Rənglər bizi xəbərdar edir", card("Təhlükəli yerlər", "🏗️ 🌊", "Tikinti sahəsi, coşqun çayın sahili, su kanalının kənarı oyun yeri deyil. Orada yıxılmaq, zədə almaq və ya suya düşmək olar."), card("Sarı və qırmızı", "⚠️ 🚫", "Sarı nişan xəbərdarlıq edir: “Ehtiyatlı ol, təhlükə var!” Qırmızı nişan qadağan edir: “Olmaz!” Nişanı görəndə qaydaya əməl et."), card("Mina təhlükəsi", "DAYAN! MİNA!", "Müharibə olmuş ərazilərdə minalar qala bilər. Nişanı olan yerə girmə. Naməlum əşyaya toxunma, onu götürmə, yaxınlaşma. Dərhal böyüklərə və ya polisə (102) xəbər ver.")),
		lesson$6("danisan", "Danışan nişanlar", "Yol nişanlarının dili", card("Göy düzbucaqlı", "göy · məlumat", "Məlumatverici nişanlar göy rəngli dördbucaq olur. Onlar piyada keçidini, avtobus dayanacağını göstərir."), card("Qırmızı dairə", "⭕ qadağan", "Qırmızı haşiyəli dairə nəyisə qadağan edir. İçində velosiped varsa, oradan velosipedlə keçmək olmaz."), card("Qırmızı üçbucaq", "🔺 diqqət", "Qırmızı haşiyəli üçbucaq xəbərdarlıq edir: qarşıda dönmə, dəmir yolu və ya uşaqların keçdiyi yer var. Yolu keçəndə yaşıl işığı gözlə, sola və sağa bax."))
	]
};
// src/content/grade-3/incesenet.ts
var lesson$5 = lessonsOfSubject("inc");
/** Card whose picture is shown large. Names in braces are drawings from ArtDrawings.tsx */
var seen$1 = (title, visual, text) => ({
	...card(title, visual, text),
	big: true
});
/** Təsviri incəsənət lessons by unit of the school book. The explanations and drawings are our own; byBook puts them in the order of the book. */
var ART = {
	"Təbiətin emalatxanasında": [
		lesson$5("reng", "Təbiətin rəng palitrası", "Əsas və qarışıq rənglər", seen$1("Təbiət rəssamdır", "🦋🌺🦜", "Kəpənəyin qanadına, gülün ləçəyinə, tutuquşunun lələyinə bax. Təbiət onları min bir rəngə boyayıb. Rəssam da rəngləri təbiətdən öyrənir."), card("Əsas və qarışıq rənglər", "🟡 + 🔵 = 🟢", "Sarı, qırmızı və göy əsas rənglərdir. Onları qarışdıranda qarışıq rənglər yaranır: narıncı, yaşıl, bənövşəyi."), {
			...card("Özün qarışdır", "🎨", "İki boya seç və nə alındığına bax. Ağ əlavə edəndə rəng açılır, qara əlavə edəndə tündləşir. Sonra bunu kağızda da yoxla!"),
			tool: "mix"
		}),
		lesson$5("agqara", "Ağ və qara rənglər", "Gecə, qar və zebr", seen$1("Təbiətdə ağ və qara", "🦢 🌑", "Qar, pambıq və qu quşu ağdır. Gecə, kömür və qarğa qaradır. Zebrdə və pandada isə hər ikisi yan-yana durur."), card("Rəngin əhvalı", "⬜ yüngül · ⬛ ağır", "Ağ rəng rəsmi incə və yüngül göstərir. Qara çox olanda rəsm sərt və sirli görünür. Boz isə sakitlik gətirir."), card("Çəkək", "✏️ 🐼", "Panda çəkmək üçün üç dairə bəs edir: baş və iki qulaq. Gözlərin ətrafını qarala, qalanını ağ saxla. Ağ kağız burada sənə boya olur!")),
		lesson$5("kolorit", "İsti və soyuq kolorit", "Rəsmin temperaturu", card("İsti və soyuq rənglər", "🔥 🔴🟠🟡 · ❄️ 🔵🟣", "Qırmızı, narıncı və sarı odu, günəşi xatırladır, bunlar isti rənglərdir. Göy və bənövşəyi buzu, dənizi xatırladır, bunlar soyuqdur."), seen$1("Eyni yer, iki əhval", "{warm_scene} {cold_scene}", "Rəsmdəki rənglərin uyğunluğuna kolorit deyilir. Bu iki mənzərə eynidir, amma birində isti, o birində soyuq kolorit var. Hansında gəzmək istərdin?"), card("Fon", "🍐 + arxa hissə", "Rəsmin arxa hissəsinə fon deyilir. Payız meyvələrini çək: isti koloritdə fonu sarı, soyuq koloritdə mavi et. Meyvələr elə bil başqalaşır!")),
		lesson$5("kontrast", "Təbiətdə kontrast rənglər", "Yan-yana parlayanlar", seen$1("Rəng dairəsi", "{wheel}", "Dairədə üz-üzə duran rənglər bir-birindən ən çox fərqlənir: sarı və bənövşəyi, qırmızı və yaşıl, göy və narıncı. Bunlar kontrast rənglərdir."), card("Niyə parlaq görünür?", "🟢🔴🟢", "Yaşıl kolda qırmızı giləmeyvə uzaqdan seçilir. Kontrast rənglər yanaşı duranda ikisi də daha parlaq görünür."), card("Ton kontrastı", "⬜⬛ · 🌕 🌃", "Açıq və tünd rənglərin fərqi ton kontrastıdır. Ay gecə səmasında buna görə aydın görünür. Gündüz isə solğundur, çünki səma da açıq rəngdədir.")),
		lesson$5("ovqat", "Təbiətdə rəngin əhvali-ruhiyyəsi", "Təbiət də gülür, küsür", seen$1("Şən və tutqun", "{happy_scene} {storm_scene}", "Günəşli gündə rənglər parlaqdır, təbiət sanki gülür. Tufandan əvvəl hər şey tündləşir, adam həyəcanlanır. Bu, rəngin əhvalıdır."), card("Rəssamın sirri", "+ 🟡 → şən · + ⬛ → zəhmli", "Boyalara sarı qatanda rəsm gümrahlaşır, qara qatanda zəhmli olur. Böyükağa Mirzəzadənin kənd və dəniz mənzərələrində bu fərqi görmək olar."), card("Bugünkü hava", "☀️ 🌧️ 🌬️", "Pəncərədən bax: təbiət bu gün necədir? Üç rəng seç və bu əhvalı çək. Rəsmin altına bir söz yaz: “şən”, “sakit” və ya “küsülü”."))
	],
	"İnsan təbiətdən öyrənir": [
		lesson$5("bezek", "İnsanın yaratdığı bəzək əşyaları", "Nar sırğa, kəpənək sancaq", card("Qədim bəzəklər", "🐚 🦷 → 💎", "İlk insanlar bəzəyi balıqqulağından, heyvan dişindən və gildən düzəldirdi. Sonra metal, şüşə və qiymətli daşlardan istifadə etdilər."), card("Təbiətdən bəzəyə", "🐞 → ✏️ → 💍", "Zərgər əvvəlcə parabüzənə diqqətlə baxır, onu çəkir və hissələrə ayırır. Sonra material seçir və bəzəyi düzəldir."), card("Döyüşçünün bəzəyi", "🛡️ ⚔️", "Qalxan və dəbilqələri də naxışlayırdılar. Mərasim üçün bəzəkli, döyüş üçün isə sadə və möhkəm dəbilqə geyinirdilər. Sən də kartondan bir döş nişanı düzəlt!")),
		lesson$5("xalca", "Xalçaları bəzəyən naxışlar", "İlmə-ilmə gözəllik", seen$1("Xalça necə toxunur?", "{loom}", "Xalçanı hana adlanan dəzgahda yun iplərdən toxuyurlar. Uzununa çəkilən iplər ərişdir. Ərişə bağlanan kiçik düyünə ilmə deyilir."), card("Naxış və ornament", "🔷🔶🔷🔶🔷🔶", "Naxış ardıcıl təkrarlananda ornament yaranır. Forma və rənglərin növbələşməsi ritmdir. Ritm yalnız musiqidə yox, rəsmdə də var!"), seen$1("Lətif Kərimov", "{carpet}", "Lətif Kərimov dünyada tanınan xalçaçı-rəssamımızdır. O, naxışları əvvəlcə damalı kağızda çəkirdi. Bakıda Xalça Muzeyi onun təşəbbüsü ilə yaradılıb."), {
			...card("Öz xalçanı toxu", "🧶", "İp seç və xanalara toxun. Hər ilmə dörd tərəfdə təkrarlanır, ona görə naxış simmetrik alınır. Bəyəndiyini damalı dəftərə köçür."),
			tool: "carpet"
		}),
		lesson$5("dekor", "Dekorativ-tətbiqi sənət", "Həm gözəl, həm lazımlı", card("Bu nə sənətdir?", "🏺 🧣 🛋️", "Qab, geyim, parça və mebel hər gün lazımdır. Sənətkar onları bəzəyəndə həm faydalı, həm də gözəl olur. Bu, dekorativ-tətbiqi sənətdir."), card("Üç növ", "oyma · keramika · döymə", "Oymada naxış ağacın və ya daşın üzərində oyulur. Keramika bişmiş gildir. Döymədə naxış metal üzərinə xüsusi alətlə vurulur."), card("Dekor qur", "🟣🟡🟣🟡", "Cəmi iki kontrast rənglə gözəl dekor alınar. Salfetin kənarına dairə və üçbucaqları növbə ilə düz. Fiqurların kəsişdiyi yeri üçüncü rənglə boya.")),
		lesson$5("qab", "Evimizdəki qab-qacaq", "Gil, şüşə və ağac", card("Gil qablar", "🏺 → 🔥", "Fincan və boşqab çox vaxt keramikadır. Yumşaq gilə forma verirlər, sonra sobada bişirirlər. Bişəndən sonra o, bərkiyir və möhkəm olur."), card("Şüşə və ağac", "🌬️ 🔥 · 🌳 🥄", "Şüşəüfürən qızmar şüşə damcısını üfürüb vaza düzəldir. Ağac qaşığı isə yonurlar. Ağacın öz xətləri də naxış kimi gözəldir."), card("Təbiətə oxşayan qab", "🌷 → 🏺 · 🍐 → 🏺", "Vaza lalə, küp armud formasında ola bilər. Plastilindən yarpağa və ya balıqqulağına oxşayan bir boşqab yap."))
	],
	"Sənətkarın emalatxanasında": [
		lesson$5("forma", "Formanın müxtəlifliyi", "Hər şey fiqurlardan qurulur", seen$1("Fiqurları tap", "{shapes}", "Bu maşına bax: kvadrat, üçbucaq və dairələr! Əşyanın hissələrdən ibarət quruluşuna konstruksiya deyilir."), card("Sadə və mürəkkəb", "🏀 · 🏠 = 🔲 + 🔺", "Top bir formadan ibarətdir. Ev isə kvadrat və üçbucaqdan qurulur. Mürəkkəb əşya bir neçə sadə fiqurun birləşməsidir."), card("Rəssamın fəndi", "⚪ + 🔺 = 🐱", "Pişik çəkmək çətindir? Əvvəlcə başı dairə, qulaqları üçbucaq kimi çək. Sonra xətləri yumşalt, bığ əlavə et, pişik hazırdır!")),
		lesson$5("yaxin", "Yaxın və uzaq", "Uzaqdakı niyə kiçikdir?", seen$1("Yol boyu ağaclar", "{near_far}", "Yaxındakı əşya böyük və aydın, uzaqdakı kiçik və solğun görünür. Əslində ağacların hamısı eyni boydadır!"), card("Yerini də dəyiş", "⬆️ uzaq · ⬇️ yaxın", "Yerdə duran uzaq əşyanı vərəqdə bir az yuxarıda, yaxındakını aşağıda çəkirik. Yaxındakı uzaqdakının bir hissəsini örtə bilər."), card("Özün yoxla", "👍 🏠", "Bir gözünü yum və baş barmağını uzaqdakı evin qabağına tut. Barmağın evi örtdü? Deməli, yaxında olan daha böyük görünür.")),
		lesson$5("komp", "Təsviri sənətdə kompozisiya", "Hər şey öz yerində", seen$1("Yaxşı yerləşdirmə", "{place_good}", "Rəsmin hissələrini vərəqdə düzgün yerləşdirmək kompozisiyadır. Yaxşı kompozisiyada əsas şey dərhal gözə dəyir."), seen$1("Nə səhvdir?", "{place_small} {place_side}", "Birinci alma çox kiçikdir, ikinci isə küncə sürüşüb. Bəzən rəsm o qədər böyük olur ki, vərəqə sığmır."), card("Eskiz və etüd", "✏️ → 🖼️", "Rəssam əvvəlcə tez bir qaralama çəkir. Bu, eskizdir. Etüd isə əşyaya baxa-baxa öyrənmək üçün çəkilən rəsmdir. Səhvi eskizdə düzəltmək asandır!")),
		lesson$5("rengkar", "Rəngkarlıq", "Boyaların sənəti", card("Rəngkarlıq nədir?", "🖌️ 🎨", "Boyalarla yaradılan təsviri sənət növü rəngkarlıqdır. Onun əsas vasitəsi rəng və ləkədir. Kağızda, kətanda, hətta divarda çəkmək olar."), card("Akvarel və quaş", "💧 akvarel · 🥛 quaş", "Akvarel şəffafdır, çox su istəyir. Ağ yeri boyamırıq, vərəqin özü ağdır. Quaş qatıdır, az su istəyir. Quruyandan sonra üstünə ağ da çəkmək olar."), card("Toğrul Nərimanbəyov", "nar 🔴 🟠", "Xalq rəssamı Toğrul Nərimanbəyov Azərbaycanı parlaq, əlvan rənglərlə çəkib. Onun ən sevdiyi obrazlardan biri nar idi.")),
		lesson$5("qrafika", "Qrafika", "Xətt, ştrix, ton", seen$1("Xətt", "{line}", "Karandaş, qələm və kömürlə çəkilən rəsm qrafikadır. Xətt əşyanın formasını göstərir. Bir neçə xətlə ev alınır!"), seen$1("Ştrix", "{hatch}", "Ştrix qısa xətdir. Onları yan-yana və ya çarpaz çəkəndə kölgə yaranır. Ştrixlər sıx olanda kölgə tündləşir."), seen$1("Ton", "{tone}", "Karandaşı yavaş basanda açıq, bərk basanda tünd ton alınır. Vərəqdə beş xana çək və açıqdan tündə doğru boya.")),
		lesson$5("qara", "Rəssam əsərlərində qara rəngin əhəmiyyəti", "Ağ-qara Bakı", card("Ələkbər Rzaquliyev", "⬛⬜ 🏙️", "Ələkbər Rzaquliyev qrafika ustasıdır. O, qədim Bakını ağ-qara rəsmlərdə yaşadıb: dar küçələri, bazarları, karvansaraları və hamamları."), card("Qaranın gücü", "⬛ yanında ⬜", "Rəng olmayanda gözümüz formanı və işığı daha yaxşı görür. Qara ləkə divarın kölgəsini, ağ yer isə günəşi göstərir."), seen$1("Qədim Bakını çək", "{tower}", "Qara flomasterlə Qız qalasını çək. Əvvəlcə ümumi formanı, sonra divardakı xətləri çək. Kölgəli tərəfi ştrixlə tündləşdir.")),
		lesson$5("siluet", "Siluet", "Kölgə oyunu", seen$1("Siluet nədir?", "{sil_cat}", "Siluet kölgəyə oxşayır: əşyanın yalnız formasını bir rənglə göstəririk. Göz, burun yoxdur, amma pişiyi dərhal tanıdın!"), card("Necə düzəldək?", "✏️ → ✂️ → ⬜", "Qara kağızda heyvanın kənar xəttini çək, qayçı ilə ehtiyatla kəs və ağ kağıza yapışdır. Üzü yandan çəksən, burun və çənə aydın görünər."), card("Kölgə teatrı", "🔦 ✋ 🐇", "Otağı qaranlıq et, lampanı divara tut və əllərinlə dovşan qulağı düzəlt. Bax, bu da sənin kölgə teatrın!")),
		lesson$5("illustr", "Rəssam-illüstrator", "Kitabın rəssamı", card("İllüstrasiya", "📖 + 🖍️", "Kitabdakı hadisəni göstərən şəkil illüstrasiyadır. Onu çəkən sənətkar rəssam-illüstratordur. Şəkil qəhrəmanı təsəvvür etməyə kömək edir."), card("Miniatür", "📜 🔍", "Qədim əlyazmaları çox kiçik və incə rəngli rəsmlərlə bəzəyirdilər. Bu rəsmlər miniatür adlanır. Azərbaycan miniatürləri dünyada məşhurdur."), card("Qəzənfər Xalıqov", "🖼️ Nizami Gəncəvi", "Qəzənfər Xalıqov kitablara çoxlu rəsm çəkib. Nizami Gəncəvinin hamının tanıdığı obrazını da o yaradıb. Sən də sevdiyin nağıla üz qabığı çək!")),
		lesson$5("portret", "Portret", "Üz nə danışır?", card("Portret nədir?", "👵 👦 👨‍🌾", "İnsanı təsvir edən əsər portretdir. Yaxşı portret təkcə üzü yox, insanın xarakterini də göstərir: şəndirmi, fikirlidirmi, yorğundurmu?"), card("Danışan əşyalar", "👩‍🍳 🍞 · 👨‍🚀 🚀", "Geyim və əşyalar insanın kim olduğunu deyir. Əlində fırça varsa, rəssamdır, qazan varsa, aşpazdır."), card("Üzü çəkək", "gözlər → yarıda", "Oval çək. Gözləri təpəyə yox, üzün düz ortasına yerləşdir. Burun gözlə çənənin arasında, ağız isə burunla çənənin arasındadır. Güzgüyə bax və özünü çək!")),
		lesson$5("meiset", "Məişət mövzuları", "Adi günün gözəlliyi", card("Adi günlər", "☕ 🧺 🐑", "Çay içmək, bazara getmək, dağda qoyun otarmaq… Rəssam belə anları da çəkir. Bunlar məişət mövzulu əsərlərdir."), card("Süjet", "kim? · harada? · nə edir?", "Məişət rəsmində bir hadisə olur, buna süjet deyilir. Portretdə əsas insandır, süjetli rəsmdə isə insanın nə etməsi."), card("Mənim günüm", "🌅 🏫 🍲", "Bu gün başına gələn maraqlı bir şeyi xatırla. Kim vardı, harada idiniz, nə edirdiniz? Bu üç suala cavab verən rəsm çək.")),
		lesson$5("mis", "Mis qablarla natürmort", "Əşyalar danışır", seen$1("Natürmort", "{still}", "Qab, meyvə, gül kimi əşyaların təsviri natürmortdur. Bu söz fransızca “cansız təbiət” deməkdir. Əşyalar sahibi haqqında çox şey deyir."), seen$1("Mis qablar", "{jug}", "Mis yumşaq metaldır, qızdıranda ona forma vermək asan olur. Mis qab düzəldən usta misgərdir. Səhəngdə su, sərnicdə süd saxlayırdılar. Lahıc misgərləri ilə məşhurdur."), card("Sıra ilə çəkək", "1 ✏️ yer · 2 forma · 3 🎨 rəng · 4 parıltı", "Əvvəlcə qabların yerini işarələ. Sonra formalarını dəqiqləşdir və boya. Axırda açıq rəngli bir ləkə qoy: mis parıldayacaq!"))
	],
	"Paytaxtımızın incəsənəti": [
		lesson$5("seher", "Memarlıq inciləri", "Bakının məşhur binaları", seen$1("Qız qalası", "{tower}", "Qız qalası Bakının rəmzidir. O, İçərişəhərdə, dənizə yaxın yerdədir. Divarındakı təkrarlanan çıxıntılar ritm yaradır."), card("Şirvanşahlar sarayı", "🏰 İçərişəhər", "Şirvanşahlar sarayı da İçərişəhərdədir. Qala divarının girişlərindən biri Qoşa qala qapısıdır. Üstündə daşdan yonulmuş heyvan fiqurları var."), card("Memar", "📐 🏛️", "Binanın necə görünəcəyini memar düşünür. Filarmoniyanın qoşa qülləsi də memar işidir. Qutulardan öz sarayını düzəlt və naxışla!")),
		lesson$5("teatr", "Rəssam və teatr", "Səhnənin sehri", card("Dekorasiya", "🎭 🏰 🌲", "Səhnədəki saray, meşə və ev dekorasiyadır. Onları teatr rəssamı düşünür. Əvvəlcə kiçik nümunəsini, yəni maketini düzəldir."), card("Geyim eskizi", "✏️ → 👗", "Rəssam aktyorun geyimini də çəkir. Tahir Salahov “Koroğlu” operası üçün dekorasiya və geyim eskizləri hazırlayıb. Geyimdən qəhrəmanın xeyir, yoxsa şər olduğu bilinir."), seen$1("Kukla teatrı", "{puppet}", "İplə hərəkət edən kukla marionetdir. Ələ geyilən isə əlcək kukladır. Köhnə corabdan və düymədən sən də kukla düzəldə bilərsən!")),
		lesson$5("fener", "Küçələrimizin bəzəyi: fənərlər", "Gecənin keşikçiləri", seen$1("İşıq və bəzək", "{lantern}", "Fənər gecə küçəni işıqlandırır, gündüz isə bəzəyir. Onun formasını da sənətkar düşünür."), card("Fənər nəyə oxşayır?", "🔔 💧 🌷 ⭐", "Biri zınqırova, biri damcıya, biri laləyə oxşayır. Fənərlərin forması çox vaxt təbiətdən götürülür."), card("Öz fənərin", "✏️ 🌙", "Fənər dirəkdə dura, divardan asıla və ya körpünü bəzəyə bilər. Məktəbinin həyəti üçün fənər çək. O, nəyə oxşayacaq?")),
		lesson$5("heykel", "Küçədəki heykəllər", "Hər tərəfdən bax", seen$1("Heykəl və pyedestal", "{statue}", "Heykəl daşdan, metaldan, ağacdan və ya gildən düzəldilən həcmli təsvirdir. Onun üstündə durduğu hündür altlıq pyedestaldır."), card("Abidə", "📜 → 🗿", "Tarixi şəxsə və ya hadisəyə həsr olunan heykəl abidədir. Onu mərmər, qranit və tunc kimi möhkəm materiallardan düzəldirlər ki, əsrlərlə dursun."), card("Bakının heykəlləri", "Nizami · Nəsimi · Füzuli", "Bakıdakı Nizami heykəlinin müəllifi Fuad Əbdürrəhmanovdur. Nəsimi və Füzuli heykəlləri üzərində Tokay Məmmədov başqa heykəltəraşlarla birlikdə işləyib.")),
		lesson$5("park", "Park, bağ, bulvar", "Şəhərin yaşıl adaları", seen$1("Yaşıl ada", "{park}", "Parkda ağaclar, güllər, cığırlar və fəvvarələr olur. Meşə özü böyüyür, parkı isə insan düşünüb yaradır."), card("Yaşıl heykəllər", "✂️ 🌳 → 🟢 🔺", "Bağban kolları qayçılayıb şar və ya piramida düzəldir. Əvvəlcə parkın planı çəkilir: yollar, oturacaqlar və fəvvarə harada olacaq?"), card("Dənizkənarı bulvar", "🌊 🎡", "Dənizkənarı bulvar Bakının ən sevilən istirahət yeridir. O, Xəzərin sahili boyu uzanır. Sən park çəksən, orada nə olardı?")),
		lesson$5("muzey", "Muzeylər", "Xəzinələr evi", card("Muzey nədir?", "🏛️ 🏺 🖼️", "Muzeydə dəyərli əşyalar saxlanılır, öyrənilir və göstərilir. Göstərilən hər əşya eksponatdır. Eksponatların düzülüşü isə ekspozisiya adlanır."), card("Hansı muzeylər var?", "xalça · incəsənət · oyuncaq", "Azərbaycan Milli İncəsənət Muzeyində rəsmlər və heykəllər var. Xalça Muzeyinin binası bükülmüş xalçaya oxşayır!"), card("Muzeydə necə davranırıq?", "🤫 👀 🚫✋", "Sakit danışırıq, qaçmırıq, əsərlərə toxunmuruq. Evdə də kiçik muzey qura bilərsən: oyuncaqlarını rəfə düz və hər birinin adını yaz."))
	]
};
// src/content/grade-3/informatika.ts
var lesson$4 = lessonsOfSubject("inf");
/** İnformatika lessons by unit of the school book. The explanations are our own; byBook puts them in the order of the book. */
var TECH = {
	"İnformasiya": [
		lesson$4("insan", "İnsan və informasiya", "Dünyanı beş yolla tanıyırıq", card("İnformasiya nədir?", "👁️ 👂 👃 👅 ✋", "İnformasiya bizə nə isə öyrədən məlumatdır. Onu görmə, eşitmə, qoxu, dad və toxunma ilə alırıq."), card("Növləri", "vizual · səs · qoxu · dad · taktil", "Gözlə aldığımız informasiya vizual, toxunaraq aldığımız isə taktil adlanır. Limonun sarı olduğunu görürük, turş olduğunu dadırıq."), card("Mənbələr və köməkçilər", "🌸 📖 🌡️", "Çiçək və şəlalə təbii, kitab və saat isə süni mənbədir, çünki onları insan yaradıb. Termometr və gözlük daha dəqiq informasiya almağa kömək edir.")),
		lesson$4("tebiet", "Təbiətdə informasiya", "Heyvanlar və bitkilər nə bilir?", card("Heyvanların super gücü", "🐕 🦇 🐬", "İt qoxunu insandan qat-qat yaxşı duyur. Yarasa və delfin bizim eşitmədiyimiz səsləri eşidir."), card("Bitkilər də hiss edir", "🌻 → ☀️", "Bitki yarpaqlarını işığa tərəf çevirir. Payızda günlər qısalıb soyuyanda isə ağaclar yarpaqlarını tökür."), card("Təbiəti oxuyaq", "🌳 halqalar = yaş", "Kəsilmiş ağacın halqalarını saysan, yaşını bilərsən. Enli halqa yaxşı, ensiz halqa quraq ildən xəbər verir. Qardakı izlər də kimin keçdiyini deyir.")),
		lesson$4("proses", "İnformasiya prosesləri", "Məlumatla nə edirik?", card("Dörd əsas iş", "qəbul → saxla → emal → ötür", "Müəllimi dinləyəndə informasiyanı qəbul edir, dəftərə yazanda saxlayır, düşünəndə emal edir, dostuna danışanda ötürürsən."), card("Daha nə edirik?", "🔎 🔐", "İnformasiyanı axtarmaq, kodlaşdırmaq və qorumaq da olar. Lüğətdə söz tapmaq axtarışdır."), card("Daşıyıcılar", "📓 📷 💾", "Yaddaşımız bəzən unudur. Ona görə informasiyanı daşıyıcılarda saxlayırıq: kitabda, dəftərdə, fotoda, fləş-diskdə.")),
		lesson$4("oturme", "İnformasiyanın ötürülməsi", "Kim göndərir, kim alır?", card("Mənbə və qəbuledici", "🗣️ → 👂", "Ötürmədə iki tərəf olur. İnformasiyanı verən mənbə, alan isə qəbuledicidir. Nağıl danışan nənə mənbə, dinləyən nəvə qəbuledicidir."), card("Mübadilə", "📱 ↔ 📱", "Telefonla danışanda hər iki tərəf həm danışır, həm dinləyir. Bu, informasiya mübadiləsidir. Radio isə yalnız danışır, səni eşitmir."), card("Vasitəni seçək", "💌 ☎️ 📰 🌐", "Yanındakı dosta sadəcə deyirsən, uzaqdakına zəng edirsən və ya yazırsan. Çox adama xəbəri qəzet, radio, televiziya və internet çatdırır.")),
		lesson$4("kod", "İnformasiyanın kodlaşdırılması", "Gizli dil oyunu", card("Kod nədir?", "🔔 🚦", "Kod informasiyanı bildirən şərti işarədir. Zəng “dərs başladı”, qırmızı işıq “dayan” deməkdir. İnformasiyanı belə işarələrlə ifadə etmək kodlaşdırmadır."), card("Hərflər də koddur", "a · b · c", "Yazanda səsləri hərflərlə əvəz edirsən, yəni kodlaşdırırsan. Oxuyanda isə kodu açırsan. Kodu bilməyən yazını oxuya bilməz."), card("Öz kodunu yarat", "A=1 · B=2 · C=3 · Ç=4 · D=5", "Hər hərfi əlifbadakı nömrəsi ilə yaz. “BACA” sözü 2 1 3 1 olar. Dostuna açarı ver və ona gizli məktub yaz!")),
		lesson$4("rebus", "Rebus", "Şəkillə yazılmış söz", card("Rebus nədir?", "🌙 + na = Ayna", "Rebusda söz şəkil, hərf və işarələrlə gizlədilir. Şəklin adını de, qaydaları yerinə yetir və sözü tap."), card("Vergüllər hərf silir", "🐟 ,, = Bal", "Şəkildən sonrakı vergüllər sözün sonundan, əvvəldəki vergüllər isə başından hərf silir. “Balıq” sözünün sonundan iki hərf silsək, “Bal” qalar."), card("Hərf dəyişir, söz çevrilir", "Dağ, D=Y → Yağ", "“D=Y” o deməkdir ki, D hərfinin yerinə Y yazırıq. Baş-ayaq çəkilmiş şəkil sözü tərsinə oxumağı bildirir: Qaya → Ayaq.")),
		lesson$4("emal", "İnformasiyanın emalı", "Düşün və nəticə çıxar", card("Emal nədir?", "məlumat + bilik → nəticə", "Aldığımız informasiyanı bildiklərimizlə birləşdirib nəticə çıxarırıq. Bu, emaldır. Nəticə artıq yeni informasiyadır."), card("Misal", "❄️ → 🧥", "Pəncərədən qarı görürsən. Bilirsən ki, qar yağanda soyuq olur. Nəticə: qalın geyinməliyəm!"), card("İcraçı", "🧒 💻", "Emal edən icraçı adlanır. Məsələ həll edən şagird də, hesablama aparan kompüter də icraçıdır."))
	],
	"Alqoritm": [
		lesson$4("qrup", "Obyektlər qrupu", "Oxşarları bir yerə yığaq", card("Əlamət nədir?", "🍎 qırmızı · yumru · şirin", "Hər obyektin əlamətləri var: rəngi, forması, tərkibi, nə etdiyi. Obyektləri əlamətlərinə görə tanıyırıq."), card("Qrup və adı", "🐝 🐜 🦋 → həşəratlar", "Ümumi əlamətləri olan obyektləri bir qrupa yığıb ona ad veririk. Arı, qarışqa və kəpənəyin altı ayağı var, onlar həşəratdır."), card("Bir obyekt, iki qrup", "⚽", "Top həm “oyuncaqlar”, həm də “idman ləvazimatı” qrupuna aid ola bilər. Qrup hansı əlamətə baxdığımızdan asılıdır.")),
		lesson$4("ferq", "Obyektin fərqləndirici əlamətləri", "Onu seçib tapaq", card("Ümumi və xüsusi ad", "quş → sərçə, qartal", "“Quş” bütün qrupun ümumi adıdır. “Sərçə” isə qrupun içindən birini seçdirən addır."), card("Fərqləndirən əlamət", "🐘 → uzun xortum", "Obyekti qrupdakı başqalarından ayıran əlamət fərqləndirici əlamətdir. Fili o biri heyvanlardan xortumu ilə dərhal seçirik."), card("Ölçülən, ölçülməyən", "4 təkər · göy rəng", "Say, uzunluq, çəki kəmiyyət əlamətidir, onları saymaq və ölçmək olar. Rəng, dad, material isə keyfiyyət əlamətidir.")),
		lesson$4("hami", "“Hamısı”, “heç biri”, “bəzisi”", "Üç güclü söz", card("Hamısı", "🐟 🐟 🐟", "“Hamısı” qrupdakı hər obyektə aiddir. Balıqların hamısı suda yaşayır. Birini belə buraxmırıq."), card("Heç biri", "🐦 buynuz ✗", "“Heç biri” o deməkdir ki, qrupda belə obyekt yoxdur. Quşların heç birinin buynuzu yoxdur."), card("Bəzisi", "🐧 🦅", "“Bəzisi” qrupun bir hissəsidir. Quşların bəzisi uça bilmir, məsələn, pinqvin. Ona görə “Quşların hamısı uçur” fikri yalandır.")),
		lesson$4("qanun", "Qanunauyğunluq", "Növbəti nə gələcək?", card("Təkrarlanan qayda", "🌸 → ☀️ → 🍂 → ❄️", "Yazdan sonra yay, gecədən sonra gündüz gəlir. Hadisələr bir qayda ilə növbələşirsə, burada qanunauyğunluq var."), card("Ədədlərdə", "3 · 7 · 11 · 15 · ?", "Hər ədəd əvvəlkindən 4 vahid böyükdür. Qaydanı tapdınsa, növbətini də bilirsən: 19."), card("Bir neçə əlamət", "🔴 🔵 🔵 🔴 🔵 🔵", "Bəzən həm rəngə, həm də formaya baxmaq lazımdır. Əvvəlcə təkrarlanan hissəni tap: burada “qırmızı, göy, göy” təkrarlanır.")),
		lesson$4("xetti", "Xətti alqoritm", "Bir-birinin ardınca", card("Ardıcıl addımlar", "1 → 2 → 3 → son", "Addımlar yazıldığı sıra ilə, hərəsi bir dəfə yerinə yetirilirsə, bu, xətti alqoritmdir. Əl yumaq buna misaldır."), card("Oxlarla yazaq", "→2 ↓1 →1", "Damalı vərəqdə hərəkəti oxla göstərmək olar. “→2 ↓1” o deməkdir: iki xana sağa, bir xana aşağı."), card("Hesab da alqoritmdir", "5 → +7 → :2 → −4", "Əməlləri sıra ilə yerinə yetir: 5 + 7 = 12, 12 : 2 = 6, 6 − 4 = 2. Sıranı dəyişsən, cavab da dəyişər.")),
		lesson$4("budaq", "Budaqlanma", "Əgər belədirsə...", card("Şərt", "🌧️? hə → ☂️ · yox → 🕶️", "Bəzən hərəkət şərtdən asılıdır: “Əgər yağış yağırsa, çətir götür, əks halda götürmə”. Belə alqoritm budaqlanan alqoritmdir."), card("Blok-sxem", "◇ → hə / yox", "Blok-sxemdə alqoritm fiqurlarla çəkilir. Şərt rombun içində yazılır, ondan iki yol çıxır: “hə” və “yox”."), card("Yalnız bir yol", "🚦", "Eyni anda yalnız bir budaq yerinə yetirilir. İşıq yaşıldırsa, keçirsən, deyilsə, dayanırsan. İkisini birdən etmək olmaz.")),
		lesson$4("yol", "Məqsədəuyğun yolun seçilməsi", "Ən qısa yol həmişə yaxşıdırmı?", card("Məqsəd nədir?", "🏫 → 🏠", "Yol seçməzdən əvvəl məqsədi bil. Sadəcə evə tez çatmaq istəyirsənsə, ən qısa yolu seçirsən."), card("Məqsəd dəyişəndə", "🏫 → 🍞 → 🏠", "Çörək almaq lazımdırsa, mağazanın yanından keçən yol daha uzun olsa da, məqsədəuyğundur."), card("Təhlükəsizlik", "🚧 → ↪️", "Qısa yolda təhlükə varsa, o biri yolu seç. Yaxşı yol həm məqsədə aparır, həm də təhlükəsizdir.")),
		lesson$4("dovr", "Təkrarlanan hərəkətlər", "Dövr: yenə, yenə, yenə!", card("Dövr nədir?", "🔁", "Alqoritmdə təkrarlanan addımlara dövr deyilir. İçində dövr olan alqoritm dövri alqoritmdir."), card("Qısa yazaq", "tullan × 5", "“Tullan, tullan, tullan, tullan, tullan” yazmaq əvəzinə “5 dəfə təkrar et: tullan” yazırıq. Həm qısa, həm aydındır."), card("Nə vaxt dayanaq?", "doldumu? yox → 🔁 · hə → son", "Dövrün sonu olmalıdır. “Vedrə dolana qədər su tök”: hər dəfə yoxlayırıq, dolubsa, dayanırıq. Şərt olmasa, alqoritm heç vaxt bitməz."))
	],
	"Kompüter": [
		lesson$4("komputer", "Kompüter və informasiya", "Ağıllı maşın necə işləyir?", card("Dörd iş", "qəbul → saxla → emal → çıxar", "Kompüter informasiyanı qəbul edir, yaddaşda saxlayır, emal edir və nəticəni bizə göstərir."), card("Giriş və çıxış", "⌨️ 🎤 → 💻 → 🖥️ 🖨️", "Klaviatura, mikrofon, skaner, veb-kamera giriş qurğularıdır. Monitor, printer və səsucaldan isə çıxış qurğularıdır."), card("Prosessor və yaddaş", "🧠 💾", "Prosessor informasiyanı emal edir. Sərt disk və fləş-disk onu kompüter sönəndən sonra da saxlayır. Bəs səndə prosessorun işini nə görür? Beyin!")),
		lesson$4("masa", "İş masası", "Kompüterin ilk ekranı", card("İş masası", "🖥️ 📁 🗑️", "Kompüter açılanda gördüyün ekran iş masasıdır. Oradakı kiçik şəkillərə simgə deyilir. Hər proqramın öz simgəsi var."), card("Proqramı açaq", "🖱️ çıq-çıq", "Siçanın oxunu simgənin üzərinə gətir və sol düyməni iki dəfə tez bas. Proqramı “Start” düyməsi ilə açılan menyudan da tapmaq olar."), card("Pəncərə", "▭ ✕", "Proqram pəncərədə açılır. Başlıq zolağından tutub yerini, kənarından tutub ölçüsünü dəyişirsən. ✕ düyməsi pəncərəni bağlayır. Hamısını əməliyyat sistemi, məsələn, Windows idarə edir.")),
		lesson$4("qovluq", "Qovluq", "Hər şey öz yerində", card("Qovluq nə üçündür?", "📁 🖼️ 📄", "Qovluq kompüterdə sənədləri nizamla saxlamaq üçündür. Şəkilləri bir qovluğa, mətnləri başqasına yığsan, tez taparsan."), card("Yeni qovluq yaradaq", "sağ düymə → New → Folder", "İş masasının boş yerində siçanın sağ düyməsini bas, New, sonra Folder seç. Ad yaz və Enter düyməsini bas."), card("Qovluqla nə etmək olar?", "aç · adlandır · köçür", "Qovluğu iki dəfə çıqqıldadıb açırsan. Adını və yerini dəyişmək olar. Qovluğun içində başqa qovluqlar da ola bilər.")),
		lesson$4("paint", "Paint proqramı", "Kompüterdə rəssam ol", card("Qrafik redaktor", "🎨 🖌️", "Şəkil çəkmək üçün proqramlara qrafik redaktor deyilir. Paint belə proqramdır. Şəkli iş sahəsində çəkirsən."), card("Alətlər", "✏️ 🖌️ ⬜", "Alətlər qutusunda karandaş, fırça, pozan, rəng dolduran və hazır fiqurlar var. Əvvəlcə alət seç, sonra çək."), card("Vərəqin istiqaməti", "mənzərə ▭ · portret ▯", "Enli vərəq “mənzərə”, hündür vərəq “portret” adlanır. Rəsm albomunun vərəqi A4 ölçüsündədir. Şəkli printer çap edir.")),
		lesson$4("palitra", "Palitra", "Rənglər qutusu", card("Palitra", "🔴 🔵 ⚫ ⚪", "Palitra proqramdakı rənglər qutusudur. Rəssam da boyalarını palitrada qarışdırır."), card("Əsas rəng və fon", "sol düymə · sağ düymə", "Sol düymə ilə seçdiyin əsas rənglə çəkirsən. Sağ düymə ilə seçdiyin fon rəngidir."), card("Çalarlar", "açıq → tünd", "Bir rəngin açıq və tünd növləri onun çalarlarıdır. Lazım olan çalar yoxdursa, “Edit colors” pəncərəsində özün düzəldə bilərsən.")),
		lesson$4("fraqment", "Şəklin fraqmenti ilə iş", "Bir güldən bir bağça", card("Fraqment nədir?", "✂️ ▭", "Şəklin seçilmiş hissəsi fraqmentdir. Seçdirmə aləti ilə onu çərçivəyə alırsan. Qalan hər şey bundan sonra başlayır!"), card("Yerini dəyiş, çoxalt", "🌷 → 🌷 🌷 🌷", "Fraqmenti siçanla tutub başqa yerə aparmaq olar. Çoxaltmaq üçün Copy (köçür), sonra Paste (yapışdır) seç. Ctrl düyməsini basıb çəkəndə də nüsxə yaranır."), card("Silmək", "seç → Delete", "Artıq hissəni seçdir və Delete düyməsini bas. Səhv etdinsə, Ctrl + Z son addımı geri qaytarır.")),
		lesson$4("saxla", "Şəkillərin kompüterdə saxlanması", "Rəsmin itməsin!", card("Niyə saxlayırıq?", "💾", "Saxlamadığın şəkil proqram bağlananda itə bilər. Onu yaddaşda saxlasan, sabah yenə açıb davam edərsən."), card("Save as və Save", "File → Save as → ad → Save", "İlk dəfə Save as seçirsən, qovluğu göstərib şəklə ad verirsən. Sonrakı dəyişiklikləri həmin adla Save saxlayır."), card("Yenidən açaq", "File → Open", "File menyusundan Open seç, qovluğunu aç, şəklin adını tap. Çəkdiyin şəkli iş masasının fonu da edə bilərsən. Kömək lazımdırsa, F1 düyməsini bas.")),
		lesson$4("wordpad", "WordPad proqramı", "Kompüterdə yazırıq", card("Mətn redaktoru", "📝", "Mətn yazmaq və düzəltmək üçün proqram mətn redaktorudur. WordPad belə proqramdır. Səndə WordPad yoxdursa, Word və ya başqa redaktor da oxşar işləyir."), card("Kursor", "salam|", "Yanıb-sönən xətt kursordur. Hərf kursorun durduğu yerdə yazılır. Enter yeni sətrə keçirir, Backspace kursordan əvvəlki hərfi silir."), card("Səhifə və sənəd", "A4 · portret · mənzərə", "Page setup pəncərəsində səhifənin ölçüsünü və istiqamətini seçirsən. Hazır mətn sənəd adlanır, onu da Save as ilə saxlayırsan.")),
		lesson$4("metn", "Mətnlərlə iş", "Kəs, köçür, yapışdır", card("Redaktə", "✏️ → ✅", "Mətnə söz əlavə etmək, silmək, yerini dəyişmək və səhvləri düzəltmək redaktədir. Əvvəlcə lazım olan hissəni siçanla seçdiririk."), card("Cut, Copy, Paste", "✂️ 📋 📌", "Cut sözü kəsib götürür. Copy sözün üzünü çıxarır, özü yerində qalır. Paste onu kursorun durduğu yerə yapışdırır."), card("Boşluq qaydası", "salam, dost!", "Vergül və nöqtədən əvvəl boşluq qoymuruq, sonra qoyuruq. Tirenin isə hər iki tərəfində boşluq olur.")),
		lesson$4("sekil", "Mətnə şəklin əlavə edilməsi", "Şəkilli açıqca hazırlayaq", card("Şəkil nə üçündür?", "💌 🌷", "Şəkil mətni bəzəyir və daha aydın edir. Şəkil mətnin mənasına uyğun olmalıdır."), card("İki proqram birlikdə", "Paint + WordPad", "Mətni WordPad-da yazırıq, şəkli Paint-də çəkirik. İki pəncərəni yan-yana qoymaq rahatdır."), card("Şəkli köçürək", "seçdir → Copy → Paste", "Paint-də şəkli seçdirib Copy basırsan. WordPad-da kursoru lazım olan yerə qoyub Paste basırsan. Açıqcan hazırdır, onu saxlamağı unutma!")),
		lesson$4("evez", "Mətndə sözlərin əvəz olunması", "Tap və dəyiş", card("Sözü tapaq", "🔎 Find", "Uzun mətndə bir sözü gözlə axtarmaq yorucudur. Find (tap) sözü bir anda tapır, Find Next isə növbətisinə keçir."), card("Sözü əvəz edək", "pişik → dovşan", "Replace (əvəzlə) pəncərəsində köhnə və yeni sözü yazırsan. Replace All mətndəki bütün belə sözləri birdən dəyişir."), card("Diqqətli ol!", "ot · otaq", "Kompüter mənanı düşünmür. “ot” hərflərini əvəz etsən, “otaq” sözü də dəyişə bilər. Sonda mətni mütləq oxu.")),
		lesson$4("hesab", "Kompüterdə hesablamaların aparılması", "Kalkulyatorla dostluq", card("Calculator proqramı", "🧮 4 · 2 = 8", "Kompüterdə kalkulyator proqramı var. Ədədi, əməli, o biri ədədi, sonra = düyməsini bas. Kompüterdə vurma üçün * işarəsindən istifadə olunur."), card("Səhvi düzəldək", "235 → 23", "Silmə düyməsi (⌫) son rəqəmi silir. C düyməsi isə hesabı tam təmizləyir."), card("Yaddaş düymələri", "MS · MR", "MS ekrandakı ədədi yadda saxlayır, MR onu geri çağırır. 3 · 5 + 4 · 2 üçün 15-i yadda saxla, 8-i tap, sonra topla: 23. Əvvəlcə özün təxmin et, sonra yoxla!"))
	]
};
// src/content/grade-3/ingilis.ts
/** New words by unit of the school book. The tasks in questions-ingilis.ts are made from these lists. */
var UNITS = {
	"Unit 1": [{
		id: "gunler",
		title: "Days of the Week",
		about: "Həftənin yeddi günü",
		sentence: ["What day is it? It’s Friday.", "Bu gün nə gündür? Cümədir."],
		words: [
			[
				"Monday",
				"{mon}",
				"bazar ertəsi"
			],
			[
				"Tuesday",
				"{tue}",
				"çərşənbə axşamı"
			],
			[
				"Wednesday",
				"{wed}",
				"çərşənbə"
			],
			[
				"Thursday",
				"{thu}",
				"cümə axşamı"
			],
			[
				"Friday",
				"{fri}",
				"cümə"
			],
			[
				"Saturday",
				"{sat}",
				"şənbə"
			],
			[
				"Sunday",
				"{sun}",
				"bazar"
			]
		]
	}, {
		id: "elifba",
		title: "The Alphabet",
		about: "Hər hərfə bir söz",
		perCard: 3,
		sentence: ["How do you spell “cat”? C-A-T.", "“Cat” sözü necə yazılır? C-A-T."],
		words: [
			[
				"apple",
				"🍎",
				"alma"
			],
			[
				"ball",
				"⚽",
				"top"
			],
			[
				"cat",
				"🐱",
				"pişik"
			],
			[
				"dog",
				"🐶",
				"it"
			],
			[
				"egg",
				"🥚",
				"yumurta"
			],
			[
				"fish",
				"🐟",
				"balıq"
			],
			[
				"grapes",
				"🍇",
				"üzüm"
			],
			[
				"hat",
				"🎩",
				"papaq"
			],
			[
				"ice cream",
				"🍦",
				"dondurma"
			],
			[
				"juice",
				"🧃",
				"şirə"
			],
			[
				"key",
				"🔑",
				"açar"
			],
			[
				"lemon",
				"🍋",
				"limon"
			],
			[
				"mouse",
				"🐭",
				"siçan"
			],
			[
				"nose",
				"👃",
				"burun"
			],
			[
				"orange",
				"🍊",
				"portağal"
			],
			[
				"pizza",
				"🍕",
				"pizza"
			],
			[
				"queen",
				"👸",
				"kraliça"
			],
			[
				"rabbit",
				"🐰",
				"dovşan"
			],
			[
				"star",
				"⭐",
				"ulduz"
			],
			[
				"tiger",
				"🐯",
				"pələng"
			],
			[
				"umbrella",
				"☂️",
				"çətir"
			],
			[
				"violin",
				"🎻",
				"skripka"
			],
			[
				"watch",
				"⌚",
				"qol saatı"
			],
			[
				"box",
				"📦",
				"qutu"
			],
			[
				"yellow",
				"💛",
				"sarı"
			],
			[
				"zebra",
				"🦓",
				"zebr"
			]
		]
	}],
	"Unit 2": [{
		id: "emr1",
		title: "Class Instructions 1",
		about: "Dərsdə eşitdiyimiz sözlər",
		sentence: ["Read a book, please.", "Zəhmət olmasa, kitab oxu."],
		words: [
			[
				"stand up",
				"🧍",
				"ayağa qalx"
			],
			[
				"sit down",
				"🪑",
				"otur"
			],
			[
				"listen",
				"👂",
				"qulaq as"
			],
			[
				"look",
				"👀",
				"bax"
			],
			[
				"say",
				"💬",
				"de"
			],
			[
				"read",
				"📖",
				"oxu"
			],
			[
				"write",
				"✍️",
				"yaz"
			],
			[
				"count",
				"🔢",
				"say"
			]
		]
	}, {
		id: "emr2",
		title: "Class Instructions 2",
		about: "Hərəkət sözləri",
		sentence: ["Don’t shout, please!", "Zəhmət olmasa, qışqırma!"],
		words: [
			[
				"touch",
				"👆",
				"toxun"
			],
			[
				"open",
				"{open}",
				"aç"
			],
			[
				"walk",
				"🚶",
				"yeri"
			],
			[
				"close",
				"{close}",
				"bağla"
			],
			[
				"shout",
				"📢",
				"qışqır"
			],
			[
				"eat",
				"😋🍴",
				"ye"
			]
		]
	}],
	"Unit 3": [
		{
			id: "beden",
			title: "Parts of the Body",
			about: "Başdan ayağa",
			sentence: ["This is my head. These are my arms.", "Bu mənim başımdır. Bunlar mənim qollarımdır."],
			words: [
				[
					"head",
					"{head}",
					"baş"
				],
				[
					"tummy",
					"{tummy}",
					"qarın"
				],
				[
					"arms",
					"{arms}",
					"qollar"
				],
				[
					"hands",
					"{hands}",
					"əllər"
				],
				[
					"legs",
					"{legs}",
					"qıçlar"
				],
				[
					"feet",
					"{feet}",
					"ayaqlar"
				]
			]
		},
		{
			id: "uz",
			title: "Parts of the Face",
			about: "Güzgüdəki üz",
			sentence: ["I have brown hair.", "Mənim qəhvəyi saçım var."],
			words: [
				[
					"eyes",
					"{eyes}",
					"gözlər"
				],
				[
					"hair",
					"{hair}",
					"saç"
				],
				[
					"eyebrows",
					"{eyebrows}",
					"qaşlar"
				],
				[
					"ears",
					"{ears}",
					"qulaqlar"
				],
				[
					"teeth",
					"{teeth}",
					"dişlər"
				],
				[
					"chin",
					"{chin}",
					"çənə"
				]
			]
		},
		{
			id: "geyim",
			title: "Clothes",
			about: "Geyimlərin adları",
			sentence: ["My cap is red.", "Mənim kepkam qırmızıdır."],
			words: [
				[
					"shirt",
					"👕",
					"köynək"
				],
				[
					"shoes",
					"👟",
					"ayaqqabı"
				],
				[
					"jacket",
					"🧥",
					"gödəkçə"
				],
				[
					"dress",
					"👗",
					"don"
				],
				[
					"socks",
					"🧦",
					"corab"
				],
				[
					"gloves",
					"🧤",
					"əlcək"
				],
				[
					"scarf",
					"🧣",
					"şərf"
				],
				[
					"cap",
					"🧢",
					"kepka"
				]
			]
		}
	],
	"Unit 4": [{
		id: "pese1",
		title: "Professions 1",
		about: "İnsanlara kim kömək edir?",
		sentence: ["He’s a pilot. He isn’t a vet.", "O, pilotdur. O, baytar deyil."],
		words: [
			[
				"doctor",
				"👨‍⚕️",
				"həkim"
			],
			[
				"nurse",
				"👩‍⚕️💉",
				"tibb bacısı"
			],
			[
				"dentist",
				"👨‍⚕️🦷",
				"diş həkimi"
			],
			[
				"teacher",
				"👩‍🏫",
				"müəllim"
			],
			[
				"firefighter",
				"👨‍🚒",
				"yanğınsöndürən"
			],
			[
				"police officer",
				"👮",
				"polis"
			],
			[
				"vet",
				"👩‍⚕️🐶",
				"baytar"
			],
			[
				"pilot",
				"👨‍✈️",
				"pilot"
			]
		]
	}, {
		id: "pese2",
		title: "Professions 2",
		about: "Böyüyəndə kim olacaqsan?",
		sentence: ["I want to be a chef.", "Mən aşpaz olmaq istəyirəm."],
		words: [
			[
				"chef",
				"👨‍🍳",
				"aşpaz"
			],
			[
				"singer",
				"👩‍🎤",
				"müğənni"
			],
			[
				"scientist",
				"👩‍🔬",
				"alim"
			],
			[
				"artist",
				"👨‍🎨",
				"rəssam"
			],
			[
				"dancer",
				"💃",
				"rəqqas"
			],
			[
				"actor",
				"🎭",
				"aktyor"
			]
		]
	}],
	"Unit 5": [{
		id: "heyvan",
		title: "Animals",
		about: "Zooparka gedək",
		sentence: ["A lion has four legs.", "Şirin dörd ayağı var."],
		words: [
			[
				"elephant",
				"🐘",
				"fil"
			],
			[
				"lion",
				"🦁",
				"şir"
			],
			[
				"hippo",
				"🦛",
				"begemot"
			],
			[
				"giraffe",
				"🦒",
				"zürafə"
			],
			[
				"crocodile",
				"🐊",
				"timsah"
			],
			[
				"bat",
				"🦇",
				"yarasa"
			],
			[
				"sloth",
				"🦥",
				"tənbəl heyvan"
			],
			[
				"monkey",
				"🐒",
				"meymun"
			]
		]
	}, {
		id: "sifet",
		title: "Adjectives",
		about: "Böyük, kiçik, sürətli",
		sentence: ["Is it fast? No, it isn’t.", "O, sürətlidir? Xeyr."],
		words: [
			[
				"fat",
				"{fat}",
				"kök"
			],
			[
				"thin",
				"{thin}",
				"arıq"
			],
			[
				"big",
				"{big}",
				"böyük"
			],
			[
				"small",
				"{small}",
				"kiçik"
			],
			[
				"fast",
				"🚀",
				"sürətli"
			],
			[
				"slow",
				"🐌",
				"yavaş"
			]
		]
	}],
	"Unit 6": [{
		id: "fenn",
		title: "School Subjects",
		about: "Dərslərimizin adları",
		sentence: ["My favourite class is maths.", "Sevimli dərsim riyaziyyatdır."],
		words: [
			[
				"maths",
				"🧮",
				"riyaziyyat"
			],
			[
				"English",
				"🔤",
				"ingilis dili"
			],
			[
				"science",
				"🔬",
				"təbiət elmləri"
			],
			[
				"history",
				"🏰",
				"tarix"
			],
			[
				"geography",
				"🌍",
				"coğrafiya"
			],
			[
				"music",
				"🎵",
				"musiqi"
			],
			[
				"art",
				"🎨",
				"təsviri incəsənət"
			],
			[
				"gym",
				"🤸",
				"idman"
			]
		]
	}, {
		id: "mesgul",
		title: "School Activities",
		about: "Nə etməyi sevirsən?",
		sentence: ["Do you like reading? Yes, I do.", "Oxumağı sevirsən? Bəli."],
		words: [
			[
				"writing",
				"✍️",
				"yazmaq"
			],
			[
				"singing",
				"🎤",
				"mahnı oxumaq"
			],
			[
				"drawing",
				"🖍️",
				"şəkil çəkmək"
			],
			[
				"reading",
				"📖",
				"oxumaq"
			],
			[
				"playing soccer",
				"⚽",
				"futbol oynamaq"
			],
			[
				"doing experiments",
				"🧪",
				"təcrübə aparmaq"
			]
		]
	}],
	"Unit 7": [{
		id: "seher",
		title: "Places in Town",
		about: "Şəhəri gəzək",
		sentence: ["The park is behind the school.", "Park məktəbin arxasındadır."],
		words: [
			[
				"hospital",
				"🏥",
				"xəstəxana"
			],
			[
				"school",
				"🏫",
				"məktəb"
			],
			[
				"park",
				"🌳⛲",
				"park"
			],
			[
				"supermarket",
				"🛒",
				"supermarket"
			],
			[
				"bookstore",
				"📚💵",
				"kitab mağazası"
			],
			[
				"library",
				"📚🤫",
				"kitabxana"
			],
			[
				"movie theatre",
				"🎬🍿",
				"kinoteatr"
			],
			[
				"firehouse",
				"🚒🏠",
				"yanğınsöndürmə məntəqəsi"
			]
		]
	}, {
		id: "duserge",
		title: "Places at Camp",
		about: "Yay düşərgəsində",
		sentence: ["The pool is next to the lake.", "Hovuz gölün yanındadır."],
		words: [
			[
				"cafeteria",
				"🍽️",
				"yeməkxana"
			],
			[
				"lake",
				"🏞️",
				"göl"
			],
			[
				"health lodge",
				"⛑️🏠",
				"tibb evi"
			],
			[
				"pool",
				"🏊",
				"hovuz"
			],
			[
				"boathouse",
				"⛵🏠",
				"qayıqxana"
			],
			[
				"cabin",
				"🌲🏠",
				"taxta evcik"
			]
		]
	}],
	"Unit 8": [{
		id: "hava",
		title: "Weather Adjectives",
		about: "Bu gün hava necədir?",
		sentence: ["What’s the weather like? It’s sunny.", "Hava necədir? Günəşlidir."],
		words: [
			[
				"sunny",
				"☀️",
				"günəşli"
			],
			[
				"cloudy",
				"☁️",
				"buludlu"
			],
			[
				"windy",
				"🌬️",
				"küləkli"
			],
			[
				"rainy",
				"🌧️",
				"yağışlı"
			],
			[
				"snowy",
				"❄️",
				"qarlı"
			],
			[
				"hot",
				"{hot}",
				"çox isti"
			],
			[
				"cold",
				"{cold}",
				"soyuq"
			],
			[
				"warm",
				"{warm}",
				"ilıq"
			]
		]
	}, {
		id: "fesil",
		title: "Seasons and Times of Day",
		about: "Fəsillər, səhər və axşam",
		sentence: ["It’s cold in the winter.", "Qışda soyuqdur."],
		words: [
			[
				"summer",
				"🏖️",
				"yay"
			],
			[
				"spring",
				"🌷",
				"yaz"
			],
			[
				"winter",
				"⛄",
				"qış"
			],
			[
				"fall",
				"🍂",
				"payız"
			],
			[
				"morning",
				"🌅",
				"səhər"
			],
			[
				"evening",
				"🌆",
				"axşam"
			]
		]
	}]
};
function wordCards({ words, perCard = 1, sentence: [en, az] }) {
	const cards = [];
	for (let i = 0; i < words.length; i += perCard) {
		const w = words.slice(i, i + perCard);
		const names = w.map((x) => x[0]).join(", ");
		cards.push({
			...card(names, w.map((x) => x[1]).join(" "), w.map((x) => perCard > 1 ? `${x[0]}: ${x[2]}` : x[2]).join(", "), names),
			big: true
		});
	}
	return [...cards, card("Bir cümlə", en, az, en.replace(/[“”]/g, ""))];
}
var lesson$3 = lessonsOfSubject("ing");
var ENGLISH = Object.fromEntries(Object.entries(UNITS).map(([unit, list]) => [unit, list.map((l) => lesson$3(l.id, l.title, l.about, ...wordCards(l)))]));
var WORD_LISTS = Object.values(UNITS).flat().map((l) => [`ing-3-${l.id}`, l.words]);
// src/utils/questions.ts
/** Same seed, same questions: a Məşq can be rebuilt and checked, also on a server later */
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
/** The question without its examples and numbers: # is a quoted example or a word with a gap, 0 a number, @ a drawing */
function shapeOf(q) {
	const text = q.q.toLocaleLowerCase("az").replace(/["“][^"”]*["”]|\p{L}*…\p{L}*/gu, " # ").replace(/\{\w+\}/g, " @ ").replace(/= \?/g, " neçədir ").replace(/\d[\d ]*/g, " 0 ");
	return {
		words: new Set((text.match(/\p{L}+|[#@0]/gu) ?? []).map((w) => w.slice(0, 5))),
		signs: [...new Set(text.match(/[+−·:<>▢=≈]|(?<!\p{L})(?:mm|sm|dm|km|m|kq|q|t|ml|l)(?!\p{L})/gu) ?? [])].sort().join(),
		example: text.includes("#")
	};
}
/** Do two questions ask the child the same thing, only with another example, number or wording? */
function alike$1(a, b) {
	const x = shapeOf(a), y = shapeOf(b);
	if (x.signs !== y.signs) return false;
	if (a.t === "choice" && b.t === "choice" && x.example && y.example && [...a.o].sort().join("|") === [...b.o].sort().join("|")) return true;
	const common = [...x.words].filter((w) => y.words.has(w)).length;
	return common / (x.words.size + y.words.size - common) >= (a.t === b.t && x.words.has("0") && y.words.has("0") ? .58 : .65);
}
function answerText(q) {
	switch (q.t) {
		case "choice": return q.o[q.a];
		case "number": return String(q.a);
		case "order": return q.w.join(" ");
		case "match": return q.p.map((p) => p.join(" → ")).join(", ");
	}
}
// src/content/grade-3/kit.ts
/** 4007 → 4 007 */
var f = (n) => n > 999 ? `${Math.floor(n / 1e3)} ${String(n % 1e3).padStart(3, "0")}` : String(n);
/** Everything the makers below need for one set of questions */
function kit(b, r) {
	const int = r.int, one = (list) => list[int(0, list.length - 1)], flip = () => int(0, 1) === 1;
	/** Choice with wrong numbers near the answer; usual mistakes can be given first */
	const near = (q, a, e, x = {}) => {
		const s = x.step ?? 1, all = [...x.traps ?? [], ...r.shuffle([
			a - 2 * s,
			a - s,
			a + s,
			a + 2 * s,
			a + 3 * s
		])].filter((y) => y >= 0 && y !== a);
		return b.c(q, f(a), [...new Set(all)].slice(0, 3).map(f), e, {
			v: x.v,
			big: x.big
		});
	};
	const n = (q, a, e, x = {}) => b.n(q, a, e, x);
	const c = (q, right, wrong, e, x = {}) => b.c(q, right, [...new Set(wrong)].filter((w) => w !== right), e, x);
	const sign = (l, m, left = f(l), right = f(m), e = "") => c(`Hansı işarə uyğundur? ${left} ... ${right}`, l > m ? ">" : l < m ? "<" : "=", [
		">",
		"<",
		"="
	], e || `${left} ${l > m ? ">" : l < m ? "<" : "="} ${right}.`);
	/** Makes one question after another; the same question never comes twice in a set */
	const set = (...tasks) => {
		const out = [];
		for (const t of tasks) {
			let q = t();
			for (let i = 0; i < 200 && out.some((o) => o.q === q.q); i++) q = t();
			out.push(q);
		}
		return out;
	};
	/** Pairs with different left and right sides */
	const pairs = (q, k, make, e) => {
		const p = [];
		for (let i = 0; i < 300 && p.length < k; i++) {
			const x = make();
			if (!p.some((y) => y[0] === x[0] || y[1] === x[1])) p.push(x);
		}
		return b.m(q, p, e);
	};
	return {
		b,
		r,
		int,
		one,
		flip,
		near,
		n,
		c,
		sign,
		set,
		pairs,
		m: b.m,
		o: b.o
	};
}
var task = (practice, quiz) => ({
	practice: (b, r) => {
		const k = kit(b, r);
		return k.set(...practice(k));
	},
	quiz: (b, r) => {
		const k = kit(b, r);
		return k.set(...quiz(k));
	}
});
// src/content/grade-3/logic-kit.ts
var lastVowel = (w) => w.toLocaleLowerCase("az").match(/[aıoueəiöü]/g).at(-1);
var back$1 = (w) => "aıou".includes(lastVowel(w));
var open$1 = (w) => /[aıoueəiöü]$/i.test(w);
var high = (w) => ({
	a: "ı",
	ı: "ı",
	o: "u",
	u: "u",
	e: "i",
	ə: "i",
	i: "i",
	ö: "ü",
	ü: "ü"
})[lastVowel(w)];
/** Aysudan, Lalədən */
var from = (w) => w + (back$1(w) ? "dan" : "dən");
/** Aysunun, Turalın */
var of = (w) => `${w}${open$1(w) ? "n" : ""}${high(w)}n`;
var said$1 = (n) => {
	const [t, o] = [Math.floor(n / 10) % 10, n % 10];
	return o ? [
		"",
		"bir",
		"iki",
		"üç",
		"dörd",
		"beş",
		"altı",
		"yeddi",
		"səkkiz",
		"doqquz"
	][o] : t ? [
		"",
		"on",
		"iyirmi",
		"otuz",
		"qırx",
		"əlli",
		"altmış",
		"yetmiş",
		"səksən",
		"doxsan"
	][t] : n % 1e3 ? "yüz" : n ? "min" : "sıfır";
};
/** 40-dan, 6-ya, 20-ci, 9-dur */
var nFrom = (n) => `${n}-${back$1(said$1(n)) ? "dan" : "dən"}`;
var nTo = (n) => `${n}-${open$1(said$1(n)) ? "y" : ""}${back$1(said$1(n)) ? "a" : "ə"}`;
var nTh = (n) => `${n}-c${high(said$1(n))}`;
var nIs = (n) => `${n}-d${high(said$1(n))}r`;
var up = (w) => w.toLocaleUpperCase("az");
var cap = (w) => up(w[0]) + w.slice(1);
var NAMES$1 = [
	"Aysu",
	"Tural",
	"Lalə",
	"Orxan",
	"Nigar",
	"Kənan",
	"Zəhra",
	"Murad"
];
var ABC = [..."ABCÇDEƏFGĞHXIİJKQLMNOÖPRSŞTUÜVYZ"];
var COLOR = {
	r: "qırmızı",
	b: "göy",
	g: "yaşıl",
	y: "sarı",
	p: "bənövşəyi",
	o: "narıncı"
};
var SHAPE = {
	c: "dairə",
	s: "kvadrat",
	t: "üçbucaq",
	d: "romb",
	u: "ulduz",
	h: "ürək"
};
/** {sira_cr0_q}: things in a row */
var row = (...t) => `{sira_${t.join("_")}}`;
var scale = (...t) => `{ceki_${t.join("_")}}`;
/** Things with different shapes and different colours */
var things = (k, n) => {
	const s = k.r.shuffle(Object.keys(SHAPE)), c = k.r.shuffle(Object.keys(COLOR));
	return s.slice(0, n).map((x, i) => `${x}${c[i]}0`);
};
var named = (t) => `${COLOR[t[1]]} ${SHAPE[t[0]]}`;
/** Tries again until the puzzle is good */
function until(make) {
	for (let i = 0; i < 5e3; i++) {
		const x = make();
		if (x) return x;
	}
	throw new Error("no puzzle");
}
/** Clues that leave only the truth. None of them can be left out. Nothing when the truth cannot be told apart. */
function clues(k, all, truth, pool, max = 4, min = 2) {
	for (let i = 0; i < 40; i++) {
		let left = all, out = [];
		for (const c of k.r.shuffle(pool)) {
			if (!c[1](truth)) continue;
			const next = left.filter(c[1]);
			if (next.length < left.length) {
				left = next;
				out.push(c);
			}
			if (left.length === 1) break;
		}
		if (left.length !== 1) continue;
		for (const c of [...out]) {
			const rest = out.filter((x) => x !== c);
			if (all.filter((x) => rest.every((y) => y[1](x))).length === 1) out = rest;
		}
		if (out.length <= max && out.length >= min) return out.map((c) => c[0]).join(" ");
	}
}
var orders = (list) => list.length < 2 ? [list] : list.flatMap((x, i) => orders([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r]));
var some = (k, list, n) => k.r.shuffle(list).slice(0, n);
/** Task that takes a random entry of a list */
var from1 = (k, list, make) => () => make(k.one(list));
var OPENERS = [
	"Ofi soruşur:",
	"Detektiv üçün sual:",
	"Kosmosdan məktub:",
	"Xəzinə sandığından:",
	"Dəniz quldurunun sualı:",
	"Bayquşun sualı:",
	"Sehrli qapının sualı:",
	"Robotlar ölkəsindən:"
];
var same$1 = (q) => [
	q.q,
	q.v,
	answerText(q)
].join("|");
/** Different puzzles in one set. When the words repeat, somebody else asks them. */
function puzzles(k, tasks, count) {
	const out = [], names = k.r.shuffle(OPENERS);
	for (let i = 0; i < count; i++) {
		let q = tasks[i % tasks.length]();
		for (let t = 0; t < 300 && out.some((o) => same$1(o) === same$1(q)); t++) q = tasks[i % tasks.length]();
		out.push(q);
	}
	return out.map((q, i) => out.some((o, j) => j < i && o.q === q.q) ? {
		...q,
		q: `${names.pop()} ${q.q}`
	} : q);
}
var questionsOf = (l) => ({
	practice: (b, r) => {
		const k = kit(b, r);
		return puzzles(k, l.make(k), 4);
	},
	quiz: (b, r) => {
		const k = kit(b, r);
		return puzzles(k, k.r.shuffle(l.make(k)), 5);
	}
});
/** The trick, then one solved puzzle */
function lessonOf(l, i) {
	const r = rng(11), q = l.make(kit(builders(r), r))[0](), a = q.t === "order" ? q.w.join(" → ") : answerText(q), drawn = a.includes("{");
	return {
		id: `men-3-${l.id}`,
		title: `${i + 1}. ${l.title}`,
		about: i < 3 ? "🌱 İsinmə" : i < 7 ? "🔥 Qızışırıq" : "🏆 Çempionlar üçün",
		cards: [{
			title: "Sirr budur",
			visual: l.see,
			text: l.tip
		}, {
			title: "Birlikdə həll edək",
			visual: [q.v, drawn || !q.v ? a : ""].filter(Boolean).join("\n"),
			text: `${q.q} ${drawn ? "Cavab şəklin sonundadır." : `Cavab: ${a}.`} ${q.e}`
		}]
	};
}
// src/content/grade-3/logic-1.ts
var series = (l) => [...l, "❓"].join(", ");
var PATTERNS = [
	{
		id: "qanun",
		title: "Rəngli muncuqlar",
		see: "{sira_cr0_cr0_sb0_cr0_cr0_sb0_cr0_q}",
		tip: "Təkrarlanan hissəni tap. Burada iki dairə və bir kvadrat təkrarlanır. Hissəni barmağınla ayır, sonra davam etdir.",
		make: (k) => [() => {
			const [a, b, c, x] = things(k, 4), unit = k.one([
				[
					a,
					b,
					c
				],
				[
					a,
					a,
					b
				],
				[
					a,
					b,
					b
				],
				[
					a,
					b,
					a,
					c
				],
				[
					a,
					a,
					b,
					b
				]
			]), len = unit.length * 2 + k.int(0, unit.length === 3 ? 2 : 1), at = (i) => unit[i % unit.length];
			return k.c("Muncuqları davam etdir. Növbəti hansıdır?", row(at(len)), [
				a,
				b,
				c,
				x
			].map((t) => row(t)), `Bu hissə təkrarlanır: ${unit.map(named).join(", ")}.`, { v: row(...Array.from({ length: len }, (_, i) => at(i)), "q") });
		}]
	},
	{
		id: "addim",
		title: "Ədəd pillələri",
		see: "24, 31, 38, 45, ❓",
		tip: "Qonşu ədədlərin fərqini tap. Burada hər addım 7-dir: 45 + 7 = 52. Sıra azala da bilər, onda çıxırıq.",
		make: (k) => [() => {
			const d = k.one([
				4,
				6,
				7,
				8,
				9,
				11,
				12,
				15,
				25
			]), a = k.int(12, 90);
			return k.n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır: ${a + 3 * d} + ${d} = ${a + 4 * d}.`, { v: series([
				0,
				1,
				2,
				3
			].map((i) => a + i * d)) });
		}, () => {
			const d = k.one([
				4,
				6,
				7,
				8,
				9,
				11,
				12,
				15
			]), a = k.int(70, 200);
			return k.n("Sıra enir. Növbəti ədəd neçədir?", a - 4 * d, `Hər ədəd ${d} azalır: ${a - 3 * d} − ${d} = ${a - 4 * d}.`, { v: series([
				0,
				1,
				2,
				3
			].map((i) => a - i * d)) });
		}]
	},
	{
		id: "itmis",
		title: "Ortadan itən ədəd",
		see: "15, 23, ❓, 39, 47",
		tip: "Əvvəlcə yanaşı duran iki ədədə bax: 15 və 23, fərq 8-dir. Sonra yoxla: 23 + 8 = 31, 31 + 8 = 39. Alındı!",
		make: (k) => [() => {
			const down = k.flip(), d = k.int(4, 15) * (down ? -1 : 1), a = down ? k.int(75, 150) : k.int(8, 80), at = k.int(1, 3), l = [
				0,
				1,
				2,
				3,
				4
			].map((i) => a + i * d);
			return k.n("Hansı ədəd itib?", l[at], `Addım ${Math.abs(d)} ${down ? "azalır" : "artır"}: ${l.join(", ")}.`, { v: l.map((x, i) => i === at ? "❓" : x).join(", ") });
		}]
	},
	{
		id: "oxlar",
		title: "Fırlanan oxlar",
		see: "{sira_ap0_ap2_ap4_ap6_q}",
		tip: "Ox hər dəfə eyni qədər fırlanır. Burada hər dəfə saat əqrəbi kimi dörddəbir dövr edir. Növbəti ox yenə yuxarı baxacaq.",
		make: (k) => [() => {
			const s = k.one(["a", "f"]), c = k.one(Object.keys(COLOR)), d = k.one([
				1,
				2,
				3,
				5,
				6,
				7
			]), a = k.int(0, 7), at = (i) => `${s}${c}${(a + i * d) % 8}`, right = at(4);
			const wrong = some(k, [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7
			].map((i) => `${s}${c}${i}`).filter((x) => x !== right), 3);
			return k.c("Fiqur hər dəfə eyni qədər fırlanır. Növbəti hansıdır?", row(right), wrong.map((x) => row(x)), `Fiqur hər dəfə ${d < 5 ? "saat əqrəbi istiqamətində" : "saat əqrəbinin əksinə"} ${[
				"",
				"səkkizdəbir",
				"dörddəbir",
				"səkkizdə üç"
			][Math.min(d, 8 - d)]} dövr edir.`, { v: row(at(0), at(1), at(2), at(3), "q") });
		}]
	},
	{
		id: "herf",
		title: "Tullanan hərflər",
		see: "A, C, D, Ə, ❓\nA B C Ç D E Ə F G Ğ",
		tip: "Hərflər əlifbada tullana-tullana gedir. Əlifbanı pıçılda və neçə hərf ötürüldüyünü say. Burada hər dəfə bir hərf ötürülür, növbəti G-dir.",
		make: (k) => [() => {
			const d = k.int(2, 3), a = k.int(0, 31 - 4 * d), l = [
				0,
				1,
				2,
				3
			].map((i) => ABC[a + i * d]), i = a + 4 * d;
			return k.c("Hərflər əlifba ilə tullanır. Növbəti hansıdır?", ABC[i], [
				ABC[i - 1],
				ABC[i + 1] ?? ABC[i - 2],
				ABC[i - 3]
			], `Hər dəfə ${d - 1} hərf ötürülür: ${ABC.slice(i - d, i + 1).join(", ")}.`, { v: series(l) });
		}]
	},
	{
		id: "boyuyen",
		title: "Böyüyən addım",
		see: "3, 5, 8, 12, ❓",
		tip: "Bəzən addımın özü də dəyişir. Burada +2, +3, +4 gedir, növbəti addım +5-dir: 12 + 5 = 17. Ədədlər çox sürətlə böyüyürsə, vurmanı yoxla.",
		make: (k) => [() => {
			const a = k.int(2, 20), s = k.int(2, 5), g = k.int(1, 3), l = [a];
			for (let i = 0; i < 4; i++) l.push(l[i] + s + i * g);
			return k.n("Addım böyüyür. Növbəti ədəd neçədir?", l[4], `Addımlar: +${s}, +${s + g}, +${s + 2 * g}, sonra +${s + 3 * g}. ${l[3]} + ${s + 3 * g} = ${l[4]}.`, { v: series(l.slice(0, 4)) });
		}, () => {
			const m = k.int(2, 3), a = k.int(2, m === 2 ? 12 : 5), l = [
				0,
				1,
				2,
				3,
				4
			].map((i) => a * m ** i);
			return k.flip() ? k.n("Ədədlər sürətlə böyüyür! Növbəti neçədir?", l[4], `Hər ədəd əvvəlkindən ${m} dəfə böyükdür: ${l[3]} · ${m} = ${l[4]}.`, { v: series(l.slice(0, 4)) }) : k.n("Ədədlər sürətlə kiçilir! Növbəti neçədir?", l[0], `Hər ədəd əvvəlkindən ${m} dəfə kiçikdir: ${l[1]} : ${m} = ${l[0]}.`, { v: series(l.slice(1).reverse()) });
		}]
	},
	{
		id: "cutsira",
		title: "İki sıra bir yerdə",
		see: "5, 40, 8, 36, 11, 32, ❓",
		tip: "Ədədlər gah böyük, gah kiçikdirsə, deməli iki sıra qarışıb. Ədədlərə birdən-birə yox, bir-birini ötürərək bax: 5, 8, 11, sonra 14.",
		make: (k) => [() => {
			const a = k.int(2, 15), d = k.int(2, 6), b = k.int(50, 80), e = k.int(2, 9), more = k.flip(), l = [
				0,
				1,
				2,
				3
			].flatMap((i) => [a + i * d, b - i * e]), n = more ? 7 : 6;
			return k.n("Burada iki sıra qarışıb. Növbəti ədədi tap.", l[n], `Birinci sıra: ${[
				0,
				2,
				4,
				6
			].map((i) => l[i]).join(", ")}. İkinci sıra: ${[
				1,
				3,
				5,
				7
			].slice(0, more ? 4 : 3).map((i) => l[i]).join(", ")}.`, { v: series(l.slice(0, n)) });
		}]
	},
	{
		id: "rengforma",
		title: "Rəng və forma",
		see: "{sira_cr0_sb0_tr0_cb0_sr0_q}",
		tip: "Rəngə və formaya ayrı-ayrı bax. Rənglər: qırmızı, göy, qırmızı, göy... Formalar: dairə, kvadrat, üçbucaq... Sonra ikisini birləşdir: göy üçbucaq!",
		make: (k) => [() => {
			const s = some(k, Object.keys(SHAPE), 3), c = some(k, Object.keys(COLOR), 3), two = k.flip(), at = (i) => two ? `${s[i % 3]}${c[i % 2]}0` : `${s[i % 2]}${c[i % 3]}0`, right = at(5);
			return k.c("Rəngin öz sırası var, formanın öz sırası. Növbəti hansıdır?", row(right), some(k, [
				at(0),
				at(1),
				at(2),
				at(3),
				at(4)
			], 3).map((x) => row(x)), `Növbəti forma ${SHAPE[right[0]]}, növbəti rəng ${COLOR[right[1]]} olmalıdır.`, { v: row(at(0), at(1), at(2), at(3), at(4), "q") });
		}]
	},
	{
		id: "uzaq",
		title: "Uzaqdakı muncuq",
		see: "{sira_cr0_sb0_ty0_cr0_sb0_ty0} ...",
		tip: "20-ci muncuğu tapmaq üçün hamısını çəkmək lazım deyil. Hissədə 3 muncuq var. 20 : 3 = 6 (qalıq 2). Qalıq 2-dirsə, cavab hissənin 2-ci muncuğudur. Qalıq yoxdursa, axırıncıdır.",
		make: (k) => [() => {
			const len = k.int(3, 5), u = things(k, len), n = k.int(len * 3, 40), q = Math.floor(n / len), m = n % len;
			return k.c(`Sıra belə davam edir. ${nTh(n)} fiqur hansıdır?`, row(u[(n - 1) % len]), some(k, u.filter((_, i) => i !== (n - 1) % len), 3).map((x) => row(x)), m ? `${n} : ${len} = ${q} (qalıq ${m}). Hissənin ${nTh(m)} fiquru.` : `${n} : ${len} = ${q}, qalıq yoxdur. Hissənin axırıncı fiquru.`, { v: `${row(...u)} ${row(...u)} ...` });
		}]
	},
	{
		id: "masin",
		title: "Sehrli maşın",
		see: "⚙️\n2 → 7\n3 → 10\n5 → 16",
		tip: "Maşına ədəd atırsan, başqa ədəd çıxır. Əvvəl vurmanı yoxla, sonra düzəliş et: 2 · 3 + 1 = 7, 3 · 3 + 1 = 10, 5 · 3 + 1 = 16. Qayda bütün sətirlərə uyğun olmalıdır.",
		make: (k) => [() => {
			const m = k.int(2, 6), d = k.one([
				-3,
				-2,
				-1,
				1,
				2,
				3,
				4,
				5
			]), xs = some(k, [
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10
			], 4), g = (x) => x * m + d, [a, b, c] = xs.slice(0, 3).sort((x, y) => x - y), rule = `· ${m} ${d < 0 ? "−" : "+"} ${Math.abs(d)}`;
			return k.n("Maşının qaydasını tap. Sual işarəsinin yerində hansı ədəd olmalıdır?", g(xs[3]), `Qayda: ədəd ${rule}. ${xs[3]} ${rule} = ${g(xs[3])}.`, { v: [
				a,
				b,
				c
			].map((x) => `${x} → ${g(x)}`).join("\n") + `\n${xs[3]} → ?` });
		}]
	}
];
var KIDS$1 = [
	"Aysu",
	"Tural",
	"Lalə"
];
var RELATION = [
	[
		"ağırdır",
		"yüngüldür",
		"ağır",
		"yüngül"
	],
	[
		"hündürdür",
		"alçaqdır",
		"hündür",
		"alçaq"
	],
	[
		"sürətlidir",
		"yavaşdır",
		"sürətli",
		"yavaş"
	],
	[
		"güclüdür",
		"zəifdir",
		"güclü",
		"zəif"
	]
];
var BEASTS = [
	"Fil",
	"Ayı",
	"At",
	"Canavar",
	"Tülkü",
	"Dovşan",
	"Kirpi",
	"Siçan"
];
/** Clues of a line: every neighbour pair, told from either side */
var chain = (k, l, r) => k.r.shuffle(l.slice(1).map((b, i) => k.flip() ? `${l[i]} ${from(b.toLowerCase())} ${r[0]}.` : `${b} ${from(l[i].toLowerCase())} ${r[1]}.`)).join(" ");
var BOXES$1 = [
	["Qırmızı", "🔴"],
	["Göy", "🔵"],
	["Sarı", "🟡"]
];
/** Three speakers, one of the three is the answer and exactly one speaks the truth */
var truth = (k, who, say) => until(() => {
	const s = [
		0,
		1,
		2
	].map((me) => ({
		me,
		about: k.int(0, 2),
		yes: k.flip()
	})), fits = [
		0,
		1,
		2
	].map((x) => s.filter((c) => c.about === x === c.yes)), good = [
		0,
		1,
		2
	].filter((x) => fits[x].length === 1);
	return good.length === 1 && new Set(s.map((c) => c.about)).size > 1 && {
		lines: s.map((c) => say(c.me, c.about, c.yes)),
		at: good[0],
		honest: who[fits[good[0]][0].me]
	};
});
var CHOICES = [
	{
		all: "Hərə bir heyvan saxlayır.",
		one: [
			"pişik",
			"it",
			"dovşan"
		],
		art: [
			"🐱",
			"🐶",
			"🐰"
		],
		yes: "saxlayır",
		no: "saxlamır"
	},
	{
		all: "Hərə bir meyvə yeyir.",
		one: [
			"alma",
			"armud",
			"banan"
		],
		art: [
			"🍎",
			"🍐",
			"🍌"
		],
		yes: "yeyir",
		no: "yemir"
	},
	{
		all: "Hərə bir oyun oynayır.",
		one: [
			"şahmat",
			"futbol",
			"tennis"
		],
		art: [
			"♟️",
			"⚽",
			"🎾"
		],
		yes: "oynayır",
		no: "oynamır"
	},
	{
		all: "Hərə bir şey sürür.",
		one: [
			"velosiped",
			"skuter",
			"maşın"
		],
		art: [
			"🚲",
			"🛴",
			"🚗"
		],
		yes: "sürür",
		no: "sürmür"
	},
	{
		all: "Hərə bir alətdə çalır.",
		one: [
			"tar",
			"piano",
			"skripka"
		],
		art: [
			"🎵",
			"🎹",
			"🎻"
		],
		yes: "çalır",
		no: "çalmır"
	}
];
var digits$1 = (x) => [Math.floor(x / 10), x % 10];
var TWO = Array.from({ length: 90 }, (_, i) => i + 10);
var DETECTIVE = [
	{
		id: "sira3",
		title: "Meşə yarışı",
		see: "🐘 > 🐻 > 🐭",
		tip: "İpuclarını qısa yaz: fil > ayı, ayı > siçan. Deməli fil > ayı > siçan. İndi hər suala cavab verə bilərsən!",
		make: (k) => [() => {
			const l = some(k, BEASTS, 3), r = k.one(RELATION), low = k.flip();
			return k.c(`Bu nağılda hər şey ola bilər! ${chain(k, l, r)} Ən ${low ? r[3] : r[2]} kimdir?`, l[low ? 2 : 0], l, `Sıra belədir: ${l.join(", ")} (ən ${r[2]} olandan ən ${r[3]} olana).`);
		}]
	},
	{
		id: "secim",
		title: "Gizlənən fiqur",
		see: "{sira_cr0_cb0k_sr0k_tb0}",
		tip: "Hər ipucu nəyisə silir. \"Dairə deyil\" deyilirsə, bütün dairələri sil. Axırda bir fiqur qalır, odur!",
		make: (k) => [() => until(() => {
			const s = some(k, Object.keys(SHAPE), 3), c = some(k, Object.keys(COLOR), 3), all = until(() => {
				const l = [
					0,
					1,
					2,
					3
				].map(() => `${k.one(s)}${k.one(c)}0${k.one(["", "k"])}`);
				return new Set(l).size === 4 && l;
			}), t = k.one(all);
			const text = clues(k, all, t, [
				...s.map((x) => [`${cap(SHAPE[x])} deyil.`, (y) => y[0] !== x]),
				...c.map((x) => [`${cap(COLOR[x])} deyil.`, (y) => y[1] !== x]),
				["Kiçikdir.", (y) => y.endsWith("k")],
				["Böyükdür.", (y) => !y.endsWith("k")]
			]);
			return !!text && k.c(`Ofi bir fiquru gizlədib. ${text} Hansıdır?`, row(t), all.map((x) => row(x)), "Uyğun olmayanları bir-bir silirik, yalnız biri qalır.", { v: row(...all) });
		})]
	},
	{
		id: "sira4",
		title: "Dördünü düz",
		see: "A > B, B > C, C > D",
		tip: "Əvvəl ən böyüyü tap: heç kim ondan böyük deyil. Sonra onun ardınca gələni axtar. Cümlələr qarışıq gələ bilər, tələsmə.",
		make: (k) => [() => {
			const l = some(k, BEASTS, 4), r = k.one(RELATION);
			return k.o(`Nağıl meşəsində: ${chain(k, l, r)} Ən ${r[2]} olandan ən ${r[3]} olana düz.`, l, `Düzgün sıra: ${l.join(", ")}.`);
		}]
	},
	{
		id: "kimin",
		title: "Kimə nə düşdü?",
		see: "🐱 🐶 🐰",
		tip: "Əvvəl haqqında ən çox şey bilinən uşaqdan başla. Ona iki şey uyğun deyilsə, üçüncü onundur. Qalan iki uşaq üçün iş asanlaşır.",
		make: (k) => [() => {
			const s = k.one(CHOICES), [a, b, c] = some(k, NAMES$1, 3), [x, y, z] = k.r.shuffle([
				0,
				1,
				2
			]), w = (i) => s.one[i], hint = k.r.shuffle([`${a} nə ${w(y)}, nə də ${w(z)} ${s.yes}.`, `${b} ${w(z)} ${s.no}.`]).join(" ");
			return k.m(`${s.all} ${hint} Birləşdir!`, k.r.shuffle([
				[a, x],
				[b, y],
				[c, z]
			]).map(([n, i]) => [n, `${s.art[i]} ${w(i)}`]), `${a}: ${w(x)}. ${b}: ${w(y)}. ${c}: ${w(z)}.`);
		}]
	},
	{
		id: "gizliaded",
		title: "Gizli ədəd",
		see: "24 ❌ 35 ❌ 48 ✅",
		tip: "Hər cavabı ipucları ilə yoxla. Biri belə uyğun gəlmirsə, o ədədi sil. Yalnız bir ədəd bütün ipuclarına uyğundur.",
		make: (k) => [() => {
			const x = k.int(21, 89), [t, o] = digits$1(x), even = x % 2 === 0, s = t + o, lim = Math.max(10, (t - k.int(0, 1)) * 10 - 1), all = [
				[`${nFrom(lim)} böyükdür`, (y) => y > lim],
				[even ? "cütdür" : "təkdir", (y) => y % 2 === x % 2],
				[`rəqəmlərinin cəmi ${nIs(s)}`, (y) => digits$1(y)[0] + digits$1(y)[1] === s]
			];
			const wrong = all.map((c) => {
				const l = TWO.filter((y) => !c[1](y) && all.every((d) => d === c || d[1](y)));
				return l.length ? k.one(l) : k.one(TWO.filter((y) => !c[1](y)));
			});
			return k.c(`Mən ikirəqəmli ədədəm. Bu ədəd ${all.map((c) => c[0]).join(", ")}. Mən kiməm?`, String(x), wrong.map(String), `${t} + ${o} = ${s}, ${x} > ${lim} və ${x} ${even ? "cütdür" : "təkdir"}.`);
		}]
	},
	{
		id: "cedvel",
		title: "Detektiv cədvəli",
		see: "{ipucu_0_ynnnqqnqq}",
		tip: "✕ \"yox\", ✓ \"hə\" deməkdir. Bir uşağın iki ✕ işarəsi varsa, üçüncü onundur. Onda həmin sütunda o biri uşaqlara ✕ qoyuruq.",
		make: (k) => [() => {
			const set = k.int(0, 3), cols = [
				[
					"🐱",
					"🐶",
					"🐰"
				],
				[
					"🍎",
					"🍌",
					"🍇"
				],
				[
					"⚽",
					"🎨",
					"🎹"
				],
				[
					"🚲",
					"🛴",
					"🛹"
				]
			][set], has = k.r.shuffle([
				0,
				1,
				2
			]), [a, b, c] = k.r.shuffle([
				0,
				1,
				2
			]), marks = Array(9).fill("q");
			marks[a * 3 + has[b]] = marks[a * 3 + has[c]] = "n";
			marks[b * 3 + has[c]] = "n";
			const ask = k.one([b, c]);
			return k.c(`Hər uşağın seçimi başqadır. ${of(KIDS$1[ask])} seçimi hansıdır?`, cols[has[ask]], cols, `${KIDS$1[a]}: ${cols[has[a]]}. ${KIDS$1[b]}: ${cols[has[b]]}. ${KIDS$1[c]}: ${cols[has[c]]}.`, { v: `{ipucu_${set}_${marks.join("")}}` });
		}]
	},
	{
		id: "oturmaq",
		title: "Kim harada oturub?",
		see: "🪑 🪑 🪑 🪑",
		tip: "Dörd xana çək. Əvvəl yeri dəqiq bilinəni yaz. \"Düz sağında\" yanaşı oturur deməkdir. Sonra qalanlar öz yerini tapır.",
		make: (k) => {
			const make = () => until(() => {
				const l = some(k, NAMES$1, 4), pool = l.flatMap((a) => [
					[`${a} ən solda oturub.`, (p) => p[0] === a],
					[`${a} ən sağda oturub.`, (p) => p[3] === a],
					...l.filter((b) => b !== a).flatMap((b) => [[`${a} ${of(b)} düz sağında oturub.`, (p) => p.indexOf(a) === p.indexOf(b) + 1], [`${a} ${b} ilə yanaşı deyil.`, (p) => Math.abs(p.indexOf(a) - p.indexOf(b)) > 1]])
				]);
				const text = clues(k, orders(l), l, pool, 4);
				return !!text && {
					l,
					text
				};
			});
			return [() => {
				const { l, text } = make();
				return k.o(`${text} Uşaqları soldan sağa düz.`, l, `Soldan sağa: ${l.join(", ")}.`);
			}, () => {
				const { l, text } = make(), i = k.int(0, 3);
				return k.c(`Dörd dost sıra ilə oturub. ${text} Soldan ${nTh(i + 1)} kimdir?`, l[i], l, `Soldan sağa: ${l.join(", ")}.`);
			}];
		}
	},
	{
		id: "yazi",
		title: "Yalançı yazılar",
		see: "🔴 🔵 🟡\n🗝️",
		tip: "Üç yazıdan yalnız biri doğrudur. Fərz et ki, xəzinə qırmızı qutudadır, və doğru yazıları say. Say 1 çıxsa, tapdın! Çıxmasa, növbəti qutunu yoxla.",
		make: (k) => [() => {
			const w = BOXES$1.map((b) => b[0]), t = truth(k, w, (me, a, yes) => `${BOXES$1[me][1]} "Xəzinə ${me === a ? `burada${yes ? "dır" : " deyil"}` : `${w[a].toLowerCase()} qutuda${yes ? "dır" : " deyil"}`}"`);
			return k.c("Üç yazıdan yalnız biri doğrudur. Xəzinə hansı qutudadır?", w[t.at], w, `Xəzinə ${w[t.at].toLowerCase()} qutudadırsa, yalnız ${t.honest.toLowerCase()} qutunun yazısı doğrudur. Başqa qutuda belə alınmır.`, { v: t.lines.join("\n") });
		}]
	},
	{
		id: "ededdetektiv",
		title: "Ədəd detektivi",
		see: "🔎 7 3",
		tip: "Ən güclü ipucudan başla: hansı ən az ədəd saxlayır? Məsələn, rəqəmlərinin cəmi 10 olanları yaz: 19, 28, 37, 46... Sonra o biri ipucları ilə sil.",
		make: (k) => [() => until(() => {
			const x = k.int(12, 98), [t, o] = digits$1(x), a = Math.floor(x / 10) * 10 - k.int(1, 9), z = Math.min(99, a + k.int(14, 25));
			if (t === o || !o || a < 10) return;
			const text = clues(k, TWO, x, [
				[`Rəqəmlərimin cəmi ${nIs(t + o)}.`, (y) => digits$1(y)[0] + digits$1(y)[1] === t + o],
				t > o ? [`Onluğum təkliyimdən ${t - o} çoxdur.`, (y) => digits$1(y)[0] - digits$1(y)[1] === t - o] : [`Təkliyim onluğumdan ${o - t} çoxdur.`, (y) => digits$1(y)[1] - digits$1(y)[0] === o - t],
				["Cütəm.", (y) => y % 2 === 0],
				["Təkəm.", (y) => y % 2 === 1],
				[`${nTo(5)} bölünürəm.`, (y) => y % 5 === 0],
				[`${nTo(3)} bölünürəm.`, (y) => y % 3 === 0],
				[`${a} ilə ${z} arasındayam.`, (y) => y > a && y < z]
			], 4, 3);
			return !!text && k.n(`Mən ikirəqəmli ədədəm. ${text} Məni tap!`, x, `Bütün ipuclarına yalnız ${x} uyğundur: rəqəmləri ${t} və ${o}, cəmi ${t + o}.`);
		})]
	},
	{
		id: "tort",
		title: "Tortu kim yeyib?",
		see: "🍰 ❓ 🕵️",
		tip: "Üç dostdan yalnız biri düz deyir. Hər dəfə fərz et: \"Bəlkə bunu Aysu edib?\" və düz danışanları say. Düz bir nəfər qalırsa, sirr açıldı!",
		make: (k) => [() => {
			const w = some(k, NAMES$1, 3), [what, did, didnt, i, inot] = k.one([
				[
					"Tortu kim yeyib?",
					"yeyib",
					"yeməyib",
					"yemişəm",
					"yeməmişəm"
				],
				[
					"Topu kim gizlədib?",
					"gizlədib",
					"gizlətməyib",
					"gizlətmişəm",
					"gizlətməmişəm"
				],
				[
					"Pəncərəni kim açıb?",
					"açıb",
					"açmayıb",
					"açmışam",
					"açmamışam"
				],
				[
					"Şəkli kim çəkib?",
					"çəkib",
					"çəkməyib",
					"çəkmişəm",
					"çəkməmişəm"
				]
			]);
			const t = truth(k, w, (me, a, yes) => `${w[me]}: "${me === a ? `Mən ${yes ? i : inot}` : `${w[a]} ${yes ? did : didnt}`}"`);
			return k.c(`${what} Üç dostdan yalnız biri düz deyir.`, w[t.at], w, `Bunu ${w[t.at]} edibsə, yalnız ${t.honest} düz deyir. Başqa cür ya iki nəfər düz deyir, ya da heç kim.`, { v: t.lines.join("\n") });
		}]
	}
];
var GROUPS = [
	["meyvədir", [
		"alma",
		"armud",
		"gilas",
		"banan",
		"nar"
	]],
	["tərəvəzdir", [
		"kök",
		"kartof",
		"kələm",
		"soğan",
		"turp"
	]],
	["ev heyvanıdır", [
		"inək",
		"qoyun",
		"keçi",
		"camış"
	]],
	["vəhşi heyvandır", [
		"canavar",
		"ayı",
		"tülkü",
		"şir",
		"pələng"
	]],
	["quşdur", [
		"sərçə",
		"qartal",
		"leylək",
		"göyərçin"
	]],
	["nəqliyyatdır", [
		"avtobus",
		"qatar",
		"gəmi",
		"təyyarə"
	]],
	["fəsildir", [
		"yaz",
		"yay",
		"payız",
		"qış"
	]],
	["musiqi alətidir", [
		"tar",
		"kamança",
		"saz",
		"piano"
	]],
	["həşəratdır", [
		"arı",
		"qarışqa",
		"kəpənək",
		"milçək"
	]],
	["peşədir", [
		"həkim",
		"aşpaz",
		"rəssam",
		"dərzi"
	]],
	["geyimdir", [
		"köynək",
		"şalvar",
		"papaq",
		"palto"
	]],
	["mebeldir", [
		"stol",
		"stul",
		"şkaf",
		"divan"
	]]
];
var PROPS = [
	[
		"cütdür",
		"təkdir",
		(x) => x % 2 === 0
	],
	[
		"təkdir",
		"cütdür",
		(x) => x % 2 === 1
	],
	[
		"5-ə bölünür",
		"5-ə bölünmür",
		(x) => x % 5 === 0
	],
	[
		"3-ə bölünür",
		"3-ə bölünmür",
		(x) => x % 3 === 0
	],
	[
		"birrəqəmlidir",
		"ikirəqəmlidir",
		(x) => x < 10
	],
	[
		"ikirəqəmlidir",
		"birrəqəmlidir",
		(x) => x > 9
	],
	[
		"eyni rəqəmlərlə yazılır",
		"fərqli rəqəmlərlə yazılır",
		(x) => x > 9 && x % 11 === 0
	],
	[
		"9-a bölünür",
		"9-a bölünmür",
		(x) => x % 9 === 0
	],
	[
		"7-yə bölünür",
		"7-yə bölünmür",
		(x) => x % 7 === 0
	]
];
var LIKES = [
	[
		"futbol",
		"futbolu",
		"şahmat",
		"şahmatı"
	],
	[
		"rəqs",
		"rəqsi",
		"musiqi",
		"musiqini"
	],
	[
		"alma",
		"almanı",
		"banan",
		"bananı"
	],
	[
		"pişik",
		"pişikləri",
		"it",
		"itləri"
	],
	[
		"dəniz",
		"dənizi",
		"dağ",
		"dağları"
	]
];
var RULES = [
	[
		"cüt ədədlər",
		"cütdür",
		(x) => x % 2 === 0
	],
	[
		"5-ə bölünənlər",
		"5-ə bölünür",
		(x) => x % 5 === 0
	],
	[
		"3-ə bölünənlər",
		"3-ə bölünür",
		(x) => x % 3 === 0
	],
	[
		"30-dan böyüklər",
		"30-dan böyükdür",
		(x) => x > 30
	],
	[
		"9-a bölünənlər",
		"9-a bölünür",
		(x) => x % 9 === 0
	],
	[
		"50-dən kiçiklər",
		"50-dən kiçikdir",
		(x) => x < 50
	]
];
var isColor = {
	r: "qırmızıdır",
	b: "göydür",
	g: "yaşıldır",
	y: "sarıdır",
	p: "bənövşəyidir",
	o: "narıncıdır"
};
var plural = {
	c: "dairələr",
	s: "kvadratlar",
	t: "üçbucaqlar",
	d: "romblar",
	u: "ulduzlar",
	h: "ürəklər"
};
var FANTASY = [
	[
		"zumzumlar",
		"zumzumdur",
		"zumzum"
	],
	[
		"pupular",
		"pupudur",
		"pupu"
	],
	[
		"tintinlər",
		"tintindir",
		"tintin"
	],
	[
		"balballar",
		"balbaldır",
		"balbal"
	]
];
var PETS = [
	"Pipi",
	"Kiki",
	"Momo",
	"Zuzu"
];
var DOES = [
	["göydür", "göy deyil"],
	["uçur", "uçmur"],
	["mahnı oxuyur", "mahnı oxumur"],
	["dondurma sevir", "dondurma sevmir"],
	["suda yaşayır", "suda yaşamır"]
];
var VENN = [
	{
		id: "artiq",
		title: "Artıq olanı tap",
		see: "🍎 🍐 🍌 🥕",
		tip: "Əvvəlcə soruş: bunların üçünü nə birləşdirir? Alma, armud və banan meyvədir, kök isə tərəvəzdir. Fikrini həmişə \"çünki\" ilə izah et.",
		make: (k) => [() => {
			const [a, b] = some(k, GROUPS, 2), w = some(k, a[1], 3), x = k.one(b[1]);
			return k.c("Artıq olanı tap.", x, w, `${cap(w.join(", "))}: hamısı ${a[0]}. ${cap(x)} isə ${b[0]}.`);
		}]
	},
	{
		id: "artiqeded",
		title: "Yad ədəd",
		see: "12, 18, 25, 36",
		tip: "Suallar ver: cütdür, yoxsa tək? 5-ə bölünür? Neçə rəqəmi var? Üç ədəd eyni cavabı verirsə, dördüncü yaddır. Burada 25 tək ədəddir.",
		make: (k) => [() => until(() => {
			const p = k.one(PROPS), good = TWO.concat([
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			]).filter((x) => x < 80 && p[2](x)), bad = TWO.concat([
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			]).filter((x) => x < 80 && !p[2](x)), l = some(k, good, 3), x = k.one(bad), all = [...l, x];
			if (PROPS.some((o) => {
				const yes = all.filter(o[2]);
				return yes.length === 1 && yes[0] !== x || yes.length === 3 && !yes.every((y) => y !== x);
			})) return;
			return k.c("Bir ədəd bu qrupa yaddır. Hansı?", String(x), l.map(String), `${l.join(", ")}: hər biri ${p[0]}. ${x} isə ${p[1]}.`);
		})]
	},
	{
		id: "qrup",
		title: "Sirli klub",
		see: "{sira_cr0_sr0_tr0}",
		tip: "Klubun üzvləri nə ilə oxşardır: rəngi, forması, yoxsa ölçüsü? Burada hamısı qırmızıdır, deməli kluba yalnız qırmızı fiqur girə bilər.",
		make: (k) => [() => {
			const s = k.r.shuffle(Object.keys(SHAPE)), c = k.r.shuffle(Object.keys(COLOR)), by = k.int(0, 2);
			const [club, right, wrong, why] = by === 0 ? [
				[
					0,
					1,
					2
				].map((i) => `${s[i]}${c[0]}0`),
				`${s[3]}${c[0]}0`,
				[
					`${s[0]}${c[1]}0`,
					`${s[1]}${c[2]}0`,
					`${s[4]}${c[3]}0`
				],
				`Üzvlərin hamısı ${COLOR[c[0]]} rəngdədir.`
			] : by === 1 ? [
				[
					0,
					1,
					2
				].map((i) => `${s[0]}${c[i]}0`),
				`${s[0]}${c[3]}0`,
				[
					`${s[1]}${c[0]}0`,
					`${s[2]}${c[1]}0`,
					`${s[3]}${c[2]}0`
				],
				`Üzvlərin hamısı eyni formadadır: ${SHAPE[s[0]]}.`
			] : [
				[
					0,
					1,
					2
				].map((i) => `${s[i]}${c[i]}0k`),
				`${s[3]}${c[3]}0k`,
				[
					`${s[0]}${c[0]}0`,
					`${s[1]}${c[2]}0`,
					`${s[4]}${c[4]}0`
				],
				"Üzvlərin rəngi və forması müxtəlifdir, amma hamısı kiçikdir."
			];
			return k.c("Bunlar bir klubun üzvləridir. Kluba daha kim girə bilər?", row(right), wrong.map((x) => row(x)), why, { v: row(...club) });
		}]
	},
	{
		id: "venn",
		title: "Venn dairələri",
		see: "{venn_5_3_4}",
		tip: "Ortadakı 3 uşaq hər iki dairəyə aiddir. Qırmızı dairədə cəmi 5 + 3 = 8 uşaq var, göydə isə 3 + 4 = 7. Sağ və sol hissələr \"yalnız\" deməkdir.",
		make: (k) => [() => {
			const [a, b, c] = [
				k.int(4, 15),
				k.int(2, 9),
				k.int(4, 15)
			], [x, xi, y, yi] = k.one(LIKES), [q, n, e] = k.one([
				[
					`${cap(xi)} cəmi neçə uşaq sevir?`,
					a + b,
					`Bütün qırmızı dairə: ${a} + ${b} = ${a + b}.`
				],
				[
					`${cap(yi)} cəmi neçə uşaq sevir?`,
					b + c,
					`Bütün göy dairə: ${b} + ${c} = ${b + c}.`
				],
				[
					`Yalnız ${xi} neçə uşaq sevir?`,
					a,
					"Qırmızı dairənin göy dairəyə girməyən hissəsinə bax."
				],
				[
					"Dairələrdə cəmi neçə uşaq var?",
					a + b + c,
					`${a} + ${b} + ${c} = ${a + b + c}.`
				],
				[
					"Yalnız birini neçə uşaq sevir?",
					a + c,
					`Ortanı saymırıq: ${a} + ${c} = ${a + c}.`
				]
			]);
			return k.n(`Qırmızı dairə: ${x}. Göy dairə: ${y}. ${q}`, n, e, { v: `{venn_${a}_${b}_${c}}` });
		}]
	},
	{
		id: "bolme",
		title: "Hansı bölməyə?",
		see: "{venn_0_q_0}",
		tip: "İki sual ver: qırmızıya uyğundur? Göyə uyğundur? İki \"hə\" ortadır. Bir \"hə\" yalnız bir dairədir. İki \"yox\" isə dairələrin kənarıdır.",
		make: (k) => [() => until(() => {
			const [a, b] = some(k, RULES, 2), want = k.int(0, 3), x = some(k, TWO, 90).find((y) => Number(a[2](y)) + 2 * Number(b[2](y)) === want), o = [
				"Dairələrin kənarına",
				"Yalnız qırmızıya",
				"Yalnız göyə",
				"Ortaya"
			];
			return !!x && k.c(`Qırmızı dairə: ${a[0]}. Göy dairə: ${b[0]}. ${x} hara yazılır?`, o[want], o, `Qırmızıya ${a[2](x) ? "uyğundur" : "uyğun deyil"}, göyə ${b[2](x) ? "uyğundur" : "uyğun deyil"}.`, { v: "{venn_0_0_0}" });
		})]
	},
	{
		id: "butun",
		title: "Bütün, bəzi, heç bir",
		see: "{sira_cr0_cb0_sb0_sb0}",
		tip: "\"Bütün kvadratlar göydür\" doğrudur. \"Bütün dairələr göydür\" yalandır, çünki biri qırmızıdır. \"Bəzi dairələr göydür\" isə doğrudur.",
		make: (k) => [() => until(() => {
			const s = some(k, Object.keys(SHAPE), 2), c = some(k, Object.keys(COLOR), 2), l = Array.from({ length: 6 }, (_, i) => `${s[i % 2]}${k.one(c)}0`), pool = s.flatMap((x) => c.flatMap((y) => {
				const m = l.filter((t) => t[0] === x), n = m.filter((t) => t[1] === y).length;
				return [
					[`Bütün ${plural[x]} ${isColor[y]}`, n === m.length],
					...n === m.length ? [] : [[`Bəzi ${plural[x]} ${isColor[y]}`, n > 0]],
					[`Heç bir ${SHAPE[x]} ${COLOR[y]} deyil`, n === 0]
				];
			}));
			const yes = pool.filter((p) => p[1]), no = pool.filter((p) => !p[1]);
			if (!yes.length || no.length < 3) return;
			const right = k.one(yes)[0];
			return k.c("Şəklə bax. Hansı cümlə doğrudur?", right, some(k, no, 3).map((p) => p[0]), "Hər cümlə üçün yalnız adı çəkilən fiqurlara bax və rənglərini yoxla.", { v: row(...k.r.shuffle(l)) });
		})]
	},
	{
		id: "ikisert",
		title: "İki şərt birdən",
		see: "✅ + ✅",
		tip: "\"Həm..., həm də...\" deyiləndə hər iki şərt ödənməlidir. Yalnız birinə uyğun olan ədəd bizi aldatmaq istəyir!",
		make: (k) => [() => until(() => {
			const [a, b] = some(k, RULES, 2), all = some(k, TWO, 90), both = all.find((x) => a[2](x) && b[2](x)), l = all.find((x) => a[2](x) && !b[2](x)), r = all.find((x) => !a[2](x) && b[2](x)), l2 = all.find((x) => x !== l && a[2](x) && !b[2](x));
			if (!both || !l || !r || !l2) return;
			return k.c(`Hansı ədəd həm ${a[1]}, həm də ${b[1]}?`, String(both), [
				l,
				r,
				l2
			].map(String), `${both} hər iki şərtə uyğundur, qalanları yalnız birinə.`);
		})]
	},
	{
		id: "ucelamet",
		title: "Üç əlamət",
		see: "{sira_cb0k_cb0_sb0k_cr0k}",
		tip: "Göy, kiçik və dairə olan fiquru axtarırıq. Birinci əlamətlə yoxla, uyğun olmayanı sil. Sonra ikinci və üçüncü ilə.",
		make: (k) => [() => {
			const [s, s2, s3] = some(k, Object.keys(SHAPE), 3), [c, c2] = some(k, Object.keys(COLOR), 2), z = k.one(["", "k"]), z2 = z ? "" : "k", size = z ? "kiçikdir" : "böyükdür";
			if (k.flip()) return k.c(`Fiqur ${isColor[c].replace(/d[ıiuü]r$/, "")} rəngdədir, ${size} və ${SHAPE[s]} deyil. Hansıdır?`, row(`${s2}${c}0${z}`), [
				`${s}${c}0${z}`,
				`${s2}${c}0${z2}`,
				`${s3}${c2}0${z}`
			].map((x) => row(x)), `${cap(COLOR[c])}, ${z ? "kiçik" : "böyük"} və ${SHAPE[s]} olmayan yalnız bir fiqur var.`);
			return k.c(`Fiqur ${SHAPE[s]} formasındadır, ${size} və ${COLOR[c]} deyil. Hansıdır?`, row(`${s}${c2}0${z}`), [
				`${s}${c}0${z}`,
				`${s}${c2}0${z2}`,
				`${s2}${c2}0${z}`
			].map((x) => row(x)), `Forma: ${SHAPE[s]}. Ölçü: ${z ? "kiçik" : "böyük"}. Rəng: ${COLOR[c]} olmamalıdır.`);
		}]
	},
	{
		id: "vennhesab",
		title: "Venn hesabı",
		see: "{venn_8_q_6}",
		tip: "Sinifdə 18 uşaq var. 12-si futbolu, 10-u şahmatı sevir. 12 + 10 = 22, bu 18-dən 4 çoxdur. Deməli 4 uşaq iki dəfə sayılıb: onlar ikisini də sevir!",
		make: (k) => [
			() => {
				const [a, b, c] = [
					k.int(4, 12),
					k.int(2, 7),
					k.int(4, 12)
				], [, xi, , yi] = k.one(LIKES);
				return k.n(`Qrupda ${a + b + c} uşaq var. ${a + b} uşaq ${xi}, ${b + c} uşaq ${yi} sevir. Hər uşaq heç olmasa birini sevir. İkisini də neçə uşaq sevir?`, b, `${a + b} + ${b + c} = ${a + 2 * b + c}. Bu, ${nFrom(a + b + c)} ${b} çoxdur, çünki ${b} uşaq iki dəfə sayılıb.`, { v: `{venn_0_q_0}` });
			},
			() => {
				const [a, b, c] = [
					k.int(4, 12),
					k.int(2, 7),
					k.int(4, 12)
				], [, xi, , yi] = k.one(LIKES);
				return k.n(`${a + b} uşaq ${xi}, ${b + c} uşaq ${yi} sevir. Onlardan ${b} uşaq ikisini də sevir. Cəmi neçə uşaq var?`, a + b + c, `Ortadakılar iki dəfə sayılıb: ${a + b} + ${b + c} − ${b} = ${a + b + c}.`, { v: `{venn_0_${b}_0}` });
			},
			() => {
				const [a, b, c, d] = [
					k.int(4, 10),
					k.int(2, 6),
					k.int(4, 10),
					k.int(2, 6)
				], [, xi, , yi] = k.one(LIKES);
				return k.n(`Sinifdə ${a + b + c + d} uşaq var. Yalnız ${xi} ${a}, yalnız ${yi} ${c}, ikisini də ${b} uşaq sevir. Heç birini sevməyən neçə uşaq var?`, d, `${a} + ${b} + ${c} = ${a + b + c}. ${a + b + c + d} − ${a + b + c} = ${d}.`, { v: `{venn_${a}_${b}_${c}}` });
			}
		]
	},
	{
		id: "netice",
		title: "Uydurma planet",
		see: "👽 🪐",
		tip: "\"Bütün zumzumlar göydür\" deyiləndə bilirik ki, hər zumzum göydür. Amma göy olan hər şey zumzum deyil! Dəqiq bilinmirsə, elə də de: bilmək olmur.",
		make: (k) => {
			const pick = () => ({
				f: k.one(FANTASY),
				p: k.one(PETS),
				d: k.one(DOES),
				idk: "Dəqiq bilmək olmur"
			});
			return [
				() => {
					const { f, p, d, idk } = pick();
					return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${f[1]}. Deməli...`, `${p} ${d[0]}`, [`${p} ${d[1]}`, idk], `Qayda bütün ${f[0]} üçündür, ${p} də onlardan biridir.`, { v: "👽" });
				},
				() => {
					const { f, p, d, idk } = pick();
					return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${d[0]}. Deməli...`, idk, [`${p} ${f[1]}`, `${p} ${f[2]} deyil`], `Başqaları da belə ola bilər. ${p} ${f[2]} ola da bilər, olmaya da.`, { v: "🛸" });
				},
				() => {
					const { f, p, d, idk } = pick();
					return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${d[1]}. Deməli...`, `${p} ${f[2]} deyil`, [`${p} ${f[1]}`, idk], `${p} ${f[2]} olsaydı, qaydaya uyğun gələrdi.`, { v: "👾" });
				},
				() => {
					const { f, p, d, idk } = pick();
					return k.c(`Bəzi ${f[0]} ${d[0]}. ${p} ${f[1]}. Deməli...`, idk, [`${p} ${d[0]}`, `${p} ${d[1]}`], `"Bəzi" hamısı demək deyil, ona görə ${p} haqqında əmin ola bilmərik.`, { v: "🪐" });
				}
			];
		}
	}
];
var HOMES = {
	why: "Birinci söz heyvan, ikinci söz onun evidir.",
	list: [
		[
			"arı",
			"pətək",
			"bal"
		],
		[
			"quş",
			"yuva",
			"qanad"
		],
		[
			"inək",
			"tövlə",
			"süd"
		],
		[
			"toyuq",
			"hin",
			"yumurta"
		],
		[
			"ayı",
			"mağara",
			"meşə"
		],
		[
			"balıq",
			"akvarium",
			"üzgəc"
		]
	]
};
var BABIES = {
	why: "İkinci söz heyvanın balasıdır.",
	list: [
		[
			"inək",
			"buzov",
			"süd"
		],
		[
			"qoyun",
			"quzu",
			"yun"
		],
		[
			"toyuq",
			"cücə",
			"yumurta"
		],
		[
			"it",
			"küçük",
			"sümük"
		],
		[
			"at",
			"dayça",
			"yəhər"
		],
		[
			"keçi",
			"çəpiş",
			"buynuz"
		]
	]
};
var VOICES = {
	why: "İkinci söz heyvanın səsini bildirir.",
	list: [
		[
			"it",
			"hürür",
			"qaçır"
		],
		[
			"pişik",
			"miyoldayır",
			"yatır"
		],
		[
			"inək",
			"böyürür",
			"otlayır"
		],
		[
			"at",
			"kişnəyir",
			"çapır"
		],
		[
			"xoruz",
			"banlayır",
			"dənləyir"
		],
		[
			"qoyun",
			"mələyir",
			"gəzir"
		]
	]
};
var USES = {
	why: "İkinci söz əşyanın nə üçün lazım olduğunu bildirir.",
	list: [
		[
			"qayçı",
			"kəsmək",
			"kağız"
		],
		[
			"qələm",
			"yazmaq",
			"dəftər"
		],
		[
			"süpürgə",
			"süpürmək",
			"toz"
		],
		[
			"iynə",
			"tikmək",
			"sap"
		],
		[
			"eynək",
			"görmək",
			"göz"
		],
		[
			"stul",
			"oturmaq",
			"stol"
		],
		[
			"çarpayı",
			"yatmaq",
			"yastıq"
		],
		[
			"telefon",
			"danışmaq",
			"nömrə"
		],
		[
			"sabun",
			"yumaq",
			"köpük"
		]
	]
};
var OPPOSITE = {
	why: "Sözlər əks mənalıdır.",
	list: [
		[
			"böyük",
			"kiçik",
			"nəhəng"
		],
		[
			"isti",
			"soyuq",
			"ilıq"
		],
		[
			"gecə",
			"gündüz",
			"ay"
		],
		[
			"uzun",
			"qısa",
			"ip"
		],
		[
			"sevinc",
			"kədər",
			"gülüş"
		],
		[
			"ağır",
			"yüngül",
			"daş"
		],
		[
			"sürətli",
			"yavaş",
			"maşın"
		],
		[
			"dost",
			"düşmən",
			"yoldaş"
		],
		[
			"yuxarı",
			"aşağı",
			"dam"
		],
		[
			"əvvəl",
			"sonra",
			"indi"
		],
		[
			"dərin",
			"dayaz",
			"dəniz"
		],
		[
			"yaş",
			"quru",
			"su"
		]
	]
};
var ALIKE = {
	why: "Sözlər yaxın mənalıdır.",
	list: [
		[
			"böyük",
			"iri",
			"kiçik"
		],
		[
			"gözəl",
			"göyçək",
			"çirkin"
		],
		[
			"həkim",
			"təbib",
			"xəstə"
		],
		[
			"qoca",
			"yaşlı",
			"cavan"
		],
		[
			"igid",
			"qəhrəman",
			"qorxaq"
		],
		[
			"cəld",
			"çevik",
			"yavaş"
		]
	]
};
var PARTS$1 = {
	why: "Birinci söz hissə, ikinci söz bütövdür.",
	list: [
		[
			"barmaq",
			"əl",
			"üzük"
		],
		[
			"yarpaq",
			"ağac",
			"payız"
		],
		[
			"təkər",
			"maşın",
			"yol"
		],
		[
			"səhifə",
			"kitab",
			"oxumaq"
		],
		[
			"hərf",
			"söz",
			"qələm"
		],
		[
			"dəqiqə",
			"saat",
			"zəng"
		],
		[
			"gün",
			"həftə",
			"səhər"
		],
		[
			"dam",
			"ev",
			"yağış"
		],
		[
			"üzgəc",
			"balıq",
			"dəniz"
		],
		[
			"qanad",
			"quş",
			"uçmaq"
		],
		[
			"ləçək",
			"gül",
			"ətir"
		],
		[
			"misra",
			"şeir",
			"şair"
		]
	]
};
var TOOLS = {
	why: "Birinci söz peşə, ikinci söz onun iş alətidir.",
	list: [
		[
			"aşpaz",
			"qazan",
			"yemək"
		],
		[
			"rəssam",
			"fırça",
			"şəkil"
		],
		[
			"bərbər",
			"daraq",
			"saç"
		],
		[
			"dərzi",
			"iynə",
			"paltar"
		],
		[
			"bağban",
			"bel",
			"çiçək"
		],
		[
			"dülgər",
			"mişar",
			"taxta"
		],
		[
			"balıqçı",
			"tor",
			"balıq"
		],
		[
			"müğənni",
			"mikrofon",
			"mahnı"
		],
		[
			"şagird",
			"dərslik",
			"sinif"
		]
	]
};
var CAUSES = {
	why: "Birinci söz səbəb, ikinci söz nəticədir.",
	list: [
		[
			"yağış",
			"gölməçə",
			"bulud"
		],
		[
			"od",
			"tüstü",
			"su"
		],
		[
			"şaxta",
			"buz",
			"papaq"
		],
		[
			"zarafat",
			"gülüş",
			"dost"
		],
		[
			"toxum",
			"cücərti",
			"torpaq"
		],
		[
			"zəhmət",
			"uğur",
			"gün"
		]
	]
};
var analogy = (k, ...banks) => banks.map((b) => () => {
	const [x, y, z] = some(k, b.list, 3);
	return k.c("Sözlər arasında eyni əlaqəni tap.", y[1], [
		y[2],
		x[1],
		z[1]
	], `${b.why} ${cap(x[0])} → ${x[1]}, ${y[0]} → ${y[1]}.`, { v: `${x[0]} → ${x[1]}\n${y[0]} → ❓` });
});
var twin = (k, bank) => () => {
	const [x, y, z, w] = some(k, bank.list, 4);
	return k.c(`"${cap(x[0])} – ${x[1]}" cütünə bənzər cütü tap.`, `${y[0]} – ${y[1]}`, [
		`${z[0]} – ${z[2]}`,
		`${w[0]} – ${w[2]}`,
		`${y[0]} – ${y[2]}`
	], `${bank.why} ${cap(y[0])} → ${y[1]} də belədir.`);
};
var SECRETS = [
	["Rəqəmləri toplayırıq", (x) => digits$1(x)[0] + digits$1(x)[1]],
	["Rəqəmlərin yerini dəyişirik", (x) => digits$1(x)[1] * 10 + digits$1(x)[0]],
	["Rəqəmləri bir-birinə vururuq", (x) => digits$1(x)[0] * digits$1(x)[1]],
	["Böyük rəqəmdən kiçiyi çıxırıq", (x) => Math.abs(digits$1(x)[0] - digits$1(x)[1])]
];
var ANALOGIES = [
	{
		id: "ana-heyvan",
		title: "Heyvanlar aləmi",
		see: "arı → pətək\nquş → yuva",
		tip: "Əvvəl birinci cütü bir cümlə ilə de: \"Arı pətəkdə yaşayır.\" Sonra həmin cümləni ikinci cüt üçün təkrarla: \"Quş yuvada yaşayır.\"",
		make: (k) => analogy(k, HOMES, BABIES, VOICES)
	},
	{
		id: "ana-is",
		title: "Bu nəyə lazımdır?",
		see: "✂️ → kəsmək\n✏️ → yazmaq",
		tip: "Qayçı ilə kəsirik, qələmlə yazırıq. Oxşayan sözlər səni aldatmasın: kağız da qayçı ilə bağlıdır, amma o, iş deyil.",
		make: (k) => analogy(k, USES)
	},
	{
		id: "ana-eks",
		title: "Əks, yoxsa yaxın?",
		see: "böyük → kiçik\nböyük → iri",
		tip: "Əvvəl bil: birinci cütdəki sözlər əks mənalıdır, yoxsa yaxın mənalı? İkinci cüt də elə olmalıdır.",
		make: (k) => analogy(k, OPPOSITE, ALIKE)
	},
	{
		id: "ana-hisse",
		title: "Hissə və bütöv",
		see: "🍃 → 🌳",
		tip: "Yarpaq ağacın hissəsidir. Barmaq əlin hissəsidir. Bir hissə, bir bütöv: sıranı qarışdırma!",
		make: (k) => analogy(k, PARTS$1)
	},
	{
		id: "ana-eded",
		title: "Ədəd cütləri",
		see: "3 → 12\n5 → 20",
		tip: "Bir cütə baxıb tələsmə: 3 → 12 həm + 9, həm də · 4 ola bilər. İkinci cütlə yoxla: 5 · 4 = 20. Deməli qayda vurmaqdır.",
		make: (k) => [() => {
			const [a, b, c] = some(k, [
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			], 3), times = k.flip(), m = times ? k.int(3, 9) : k.int(11, 40), g = (x) => times ? x * m : x + m, s = times ? "·" : "+";
			return k.n("Qaydanı tap və sonuncu cütü tamamla.", g(c), `Qayda: ${s} ${m}. ${c} ${s} ${m} = ${g(c)}.`, { v: `${a} → ${g(a)}\n${b} → ${g(b)}\n${c} → ?` });
		}, () => {
			const [a, b, c] = some(k, [
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			], 3), m = k.int(3, 9);
			return k.n("Bu dəfə ədədlər kiçilir. Sonuncu cütü tamamla.", c, `Qayda: ${nTo(m)} bölürük. ${c * m} : ${m} = ${c}.`, { v: `${a * m} → ${a}\n${b * m} → ${b}\n${c * m} → ?` });
		}]
	},
	{
		id: "ana-fiqur",
		title: "Fiqurlar çevrilir",
		see: "{sira_cr0_o_cr0k_n_sb0_o_q}",
		tip: "Birinci sətirdə nə dəyişdi: ölçü, rəng, yoxsa forma? İkinci fiqurda da yalnız onu dəyiş, qalanı olduğu kimi saxla.",
		make: (k) => [() => {
			const [s, s2, s3] = some(k, Object.keys(SHAPE), 3), [c, c2, c3] = some(k, Object.keys(COLOR), 3), by = k.int(0, 3);
			const [a, b, x, y, wrong, why] = by === 0 ? [
				`${s}${c}0`,
				`${s}${c}0k`,
				`${s2}${c2}0`,
				`${s2}${c2}0k`,
				[
					`${s2}${c}0k`,
					`${s}${c2}0k`,
					`${s2}${c2}0`
				],
				"Yalnız ölçü dəyişir: fiqur kiçilir."
			] : by === 1 ? [
				`${s}${c}0`,
				`${s}${c2}0`,
				`${s2}${c}0`,
				`${s2}${c2}0`,
				[
					`${s2}${c}0`,
					`${s}${c2}0`,
					`${s2}${c3}0`
				],
				`Yalnız rəng dəyişir: ${COLOR[c]} yerinə ${COLOR[c2]}.`
			] : by === 2 ? [
				`${s}${c}0`,
				`${s2}${c}0`,
				`${s}${c2}0`,
				`${s2}${c2}0`,
				[
					`${s}${c2}0`,
					`${s2}${c}0`,
					`${s3}${c2}0`
				],
				`Yalnız forma dəyişir: ${SHAPE[s]} yerinə ${SHAPE[s2]}.`
			] : [
				`${s}${c}0`,
				`${s}${c2}0k`,
				`${s2}${c}0`,
				`${s2}${c2}0k`,
				[
					`${s2}${c2}0`,
					`${s2}${c}0k`,
					`${s}${c2}0k`
				],
				"İki şey dəyişir: həm rəng, həm də ölçü."
			];
			return k.c("İkinci sətirdə də eyni dəyişiklik olmalıdır. Hansı uyğundur?", row(y), wrong.map((w) => row(w)), why, { v: row(a, "o", b, "n", x, "o", "q") });
		}]
	},
	{
		id: "ana-pese",
		title: "Kim nə ilə işləyir?",
		see: "👨‍🍳 → 🍳\n🎨 → 🖌️",
		tip: "Diqqət: \"aşpaz → yemək\" aşpazın hazırladığı şeydir, \"aşpaz → qazan\" isə iş alətidir. Birinci cütdə hansı əlaqə var?",
		make: (k) => [...analogy(k, TOOLS), twin(k, TOOLS)]
	},
	{
		id: "ana-sirr",
		title: "İkirəqəmlinin sirri",
		see: "23 → 5\n41 → 5",
		tip: "Bəzən ədədin rəqəmləri ilə oynayırıq. 2 + 3 = 5, 4 + 1 = 5. Rəqəmləri toplamağı, vurmağı, çıxmağı və yerini dəyişməyi yoxla.",
		make: (k) => [() => until(() => {
			const s = k.one(SECRETS), [a, b, c] = some(k, TWO.filter((x) => x % 10 && x % 11), 3);
			if (SECRETS.some((o) => o !== s && o[1](a) === s[1](a) && o[1](b) === s[1](b))) return;
			return k.n("Rəqəmlərin sirrini tap və sonuncu cütü tamamla.", s[1](c), `${s[0]}: ${c} → ${s[1](c)}.`, { v: `${a} → ${s[1](a)}\n${b} → ${s[1](b)}\n${c} → ?` });
		})]
	},
	{
		id: "ana-firla",
		title: "Fırlanan cütlər",
		see: "{sira_ar0_o_ar2_n_fb0_o_q}",
		tip: "Birinci sətirdə ox saat əqrəbi kimi dörddəbir dövr edib. İkinci fiquru da xəyalında elə fırlat. Rəng və ölçü də dəyişə bilər, diqqətli ol!",
		make: (k) => [() => {
			const [s, s2] = k.r.shuffle(["a", "f"]), [c, c2] = some(k, Object.keys(COLOR), 2), a = k.one([
				0,
				2,
				4,
				6
			]), b = k.one([
				0,
				2,
				4,
				6
			]), d = k.one([
				2,
				4,
				6
			]), z = k.one(["", "k"]), y = (t, w = z) => `${s2}${c2}${(b + t) % 8}${w}`;
			return k.c("İkinci sətirdə də eyni dəyişiklik olmalıdır. Hansı uyğundur?", row(y(d)), [
				2,
				4,
				6,
				8
			].filter((t) => t !== d).map((t) => row(y(t))), `Fiqur ${d === 4 ? "yarım dövr" : d === 2 ? "saat əqrəbi istiqamətində dörddəbir dövr" : "saat əqrəbinin əksinə dörddəbir dövr"} edir${z ? " və kiçilir" : ""}.`, { v: row(`${s}${c}${a}`, "o", `${s}${c}${(a + d) % 8}${z}`, "n", y(0, ""), "o", "q") });
		}]
	},
	{
		id: "ana-ekiz",
		title: "Əkiz cütlər",
		see: "🌧️ → 💦\n🔥 → 💨",
		tip: "İndi əlaqəni özün tapırsan: səbəb və nəticə? Hissə və bütöv? Əşya və işi? Bir cümlə qur və onu hər cavab üçün yoxla.",
		make: (k) => [
			twin(k, CAUSES),
			twin(k, PARTS$1),
			twin(k, HOMES),
			twin(k, USES),
			twin(k, BABIES)
		]
	}
];
var mirror = (b) => b.map((r) => [...r].reverse().join(""));
var turn = (b) => [...b[0]].map((_, x) => b.map((r) => r[x]).reverse().join(""));
var half = (b) => turn(turn(b));
var left = (b) => turn(half(b));
var art = (b) => `{tor_${b.join("_")}}`;
/** A board that looks different after every turn and in the mirror */
var board = (k, size = 3, colors = 2) => until(() => {
	const n = size * size, fill = k.int(size === 2 ? 2 : 3, size === 2 ? 4 : 5), on = some(k, Array.from({ length: n }, (_, i) => i), fill), b = Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => on.includes(y * size + x) ? k.int(1, colors) : 0).join("")), m = mirror(b);
	return new Set([
		b,
		turn(b),
		half(b),
		left(b),
		m,
		turn(m),
		half(m),
		left(m)
	].map((x) => x.join())).size === 8 && b;
});
var TURNS = [
	"Şimal",
	"Şərq",
	"Cənub",
	"Qərb"
];
var LOGIC_1 = [
	["Qanunauyğunluqlar 🧩", PATTERNS],
	["Detektiv ipucları 🔎", DETECTIVE],
	["Qruplar və Venn dairələri ⭕", VENN],
	["Analogiyalar 🔗", ANALOGIES],
	["Fırlat və qatla 🔄", [
		{
			id: "dondur",
			title: "Oxu fırlat",
			see: "{sira_ab0_o_ab2_o_ab4}",
			tip: "Sağa fırlatmaq saat əqrəbi istiqamətidir. Dörddəbir dövr bir küncdür, yarım dövr isə tam əks tərəfdir.",
			make: (k) => [() => {
				const c = k.one(Object.keys(COLOR)), a = k.int(0, 7), s = k.one(["a", "f"]), [text, d] = k.one([
					["sağa dörddəbir dövr", 2],
					["sola dörddəbir dövr", 6],
					["yarım dövr", 4],
					["sağa dörddə üç dövr", 6]
				]);
				return k.c(`Fiquru ${text} fırlat. Necə görünəcək?`, row(`${s}${c}${(a + d) % 8}`), [
					2,
					4,
					6,
					8
				].filter((x) => x !== d).map((x) => row(`${s}${c}${(a + x) % 8}`)), d === 4 ? "Yarım dövrdən sonra fiqur tam əks tərəfə baxır." : `${d === 2 ? "Saat əqrəbi istiqamətində" : "Saat əqrəbinin əksinə"} bir künc qədər dönür.`, { v: row(`${s}${c}${a}`) });
			}]
		},
		{
			id: "guzgu",
			title: "Güzgüdə",
			see: "{tor_120_100_100} | {tor_021_001_001}",
			tip: "Güzgüdə sol və sağ yerini dəyişir, yuxarı və aşağı isə dəyişmir. Hər sətri tərsinə oxu, güzgüdəki şəkli alarsan.",
			make: (k) => [() => {
				const b = board(k);
				return k.c("Güzgü lövhənin sağ tərəfindədir. Güzgüdə nə görünür?", art(mirror(b)), [
					b,
					half(b),
					mirror(half(b))
				].map(art), "Sol sütun sağa keçir, sağ sütun sola. Sətirlər yerində qalır.", { v: `${art(b)} | ❓` });
			}]
		},
		{
			id: "lovhe",
			title: "Lövhəni çevir",
			see: "{tor_110_000_000} → {tor_001_001_000}",
			tip: "Lövhəni sağa dörddəbir dövr fırladanda yuxarı sətir sağ sütun olur. Bir rəngli xananı seç və onun hara getdiyini izlə.",
			make: (k) => [() => {
				const b = board(k), r = k.flip();
				return k.c(`Lövhəni ${r ? "sağa" : "sola"} dörddəbir dövr fırlat.`, art(r ? turn(b) : left(b)), [
					r ? left(b) : turn(b),
					half(b),
					mirror(b)
				].map(art), r ? "Yuxarı sətir sağ sütuna keçir." : "Yuxarı sətir sol sütuna keçir.", { v: art(b) });
			}]
		},
		{
			id: "parca",
			title: "İtən parça",
			see: "{tor_1221_2112_2112_1221}",
			tip: "Naxışın sol yarısı sağ yarısının güzgüsüdür, yuxarısı da aşağısının güzgüsüdür. İtən parçanın qonşusuna güzgü kimi bax.",
			make: (k) => [() => {
				const b = until(() => {
					const x = Array.from({ length: 2 }, () => `${k.int(1, 4)}${k.int(1, 4)}`);
					return new Set([
						x,
						mirror(x),
						half(x),
						mirror(half(x))
					].map((y) => y.join())).size === 4 && x;
				}), full = [...b.map((r, i) => r + mirror(b)[i]), ...[...b].reverse().map((r, i) => r + half(b)[i])], at = k.int(0, 3), [y0, x0] = [at > 1 ? 2 : 0, at % 2 ? 2 : 0];
				const piece = [0, 1].map((y) => full[y0 + y].slice(x0, x0 + 2)), hole = full.map((r, y) => [...r].map((c, x) => y >= y0 && y < y0 + 2 && x >= x0 && x < x0 + 2 ? "q" : c).join(""));
				return k.c("Naxış hər tərəfə güzgü kimidir. Hansı parça itib?", art(piece), [
					mirror(piece),
					half(piece),
					mirror(half(piece))
				].map(art), "Yanındakı parçanın güzgüsünü götür: ortaya yaxın xanalar yanaşı durur.", { v: art(hole) });
			}]
		},
		{
			id: "delik",
			title: "Deşik-deşik kağız",
			see: "{delik_1_2}",
			tip: "Kağızı bir dəfə qatlayanda iki qat olur. Bir deşik açsan, iki deşik alınar. İki dəfə qatlayanda dörd qat olur: hər deşik dörd dənə olur!",
			make: (k) => [() => {
				const f = k.int(1, 2), h = k.int(1, 6), m = 2 ** f;
				return k.n(`Kağız ${f === 1 ? "bir" : "iki"} dəfə qatlanıb və deşilib. Açanda neçə deşik görəcəyik?`, h * m, `Kağız ${m} qatdır: ${h} · ${m} = ${h * m}.`, { v: `{delik_${f}_${h}}` });
			}, () => {
				const f = k.int(1, 3), h = k.int(2, 5), m = 2 ** f;
				return k.n(`Kağız ${[
					"",
					"bir",
					"iki",
					"üç"
				][f]} dəfə yarıya qatlandı və deşildi. Açanda ${h * m} deşik göründü. Qatlanmış kağızda neçə deşik açılmışdı?`, h, `Kağız ${m} qat idi: ${h * m} : ${m} = ${h}.`, { v: "✂️ 📄" });
			}]
		},
		{
			id: "kompas",
			title: "Kompaslı robot",
			see: "🧭\nŞimal → Şərq → Cənub → Qərb",
			tip: "Sağa dönəndə sıra belədir: şimal, şərq, cənub, qərb və yenə şimal. Sola dönəndə tərsinə gedirik. Bir sağ və bir sol bir-birini silir!",
			make: (k) => [() => {
				const a = k.int(0, 3), t = Array.from({ length: k.int(3, 4) }, () => k.one([
					1,
					1,
					3,
					3,
					2
				])), end = (a + t.reduce((x, y) => x + y, 0)) % 4, way = [a];
				t.forEach((x) => way.push((way.at(-1) + x) % 4));
				return k.c(`Robot əvvəl ${[
					"şimala",
					"şərqə",
					"cənuba",
					"qərbə"
				][a]} baxırdı. Dönüşləri izlə. İndi hara baxır?`, TURNS[end], TURNS, `Yol: ${way.map((i) => TURNS[i].toLowerCase()).join(" → ")}.`, { v: `🤖 ${t.map((x) => [
					"",
					"sağa",
					"geriyə",
					"sola"
				][x]).join(", ")}` });
			}]
		},
		{
			id: "eynifiqur",
			title: "Fırladılıb, yoxsa güzgüdür?",
			see: "{tor_110_010_000} {tor_010_110_000}",
			tip: "Güzgüdəki fiquru nə qədər fırlatsan da, əvvəlki alınmır. Bir küncdən başla və rənglərin saat əqrəbi üzrə sırasını yoxla.",
			make: (k) => [() => {
				const b = board(k), m = mirror(b), right = k.one([
					turn,
					half,
					left
				])(b);
				return k.c("Hansı lövhə bunun fırladılmış şəklidir? Qalanları güzgüdəndir.", art(right), some(k, [
					m,
					turn(m),
					half(m),
					left(m)
				], 3).map(art), "Lövhəni fırlatmaqla yalnız bu şəkil alınır. Qalanlarında sağ və sol yer dəyişib.", { v: art(b) });
			}]
		},
		{
			id: "say",
			title: "Gizli fiqurları say",
			see: "{yelpik_3}",
			tip: "Təkcə kiçikləri yox, birləşənləri də say! Burada 3 kiçik, 2 dənə ikili və 1 böyük üçbucaq var: 3 + 2 + 1 = 6.",
			make: (k) => [
				() => {
					const n = k.int(2, 5), l = Array.from({ length: n }, (_, i) => n - i);
					return k.n("Şəkildə cəmi neçə üçbucaq var?", n * (n + 1) / 2, `Kiçikdən böyüyə say: ${l.join(" + ")} = ${n * (n + 1) / 2}.`, { v: `{yelpik_${n}}` });
				},
				() => {
					const n = k.int(3, 6), l = Array.from({ length: n }, (_, i) => n - i);
					return k.n("Şəkildə cəmi neçə düzbucaqlı var? Kvadratları da say.", n * (n + 1) / 2, `Bir xanalı, iki xanalı və daha uzunları: ${l.join(" + ")} = ${n * (n + 1) / 2}.`, { v: `{tor_${Array.from({ length: n }, () => k.int(1, 4)).join("")}}` });
				},
				() => {
					const [w, h, a, e] = k.one([
						[
							2,
							2,
							5,
							"4 kiçik, 1 böyük"
						],
						[
							3,
							3,
							14,
							"9 kiçik, 4 orta, 1 böyük"
						],
						[
							3,
							2,
							8,
							"6 kiçik, 2 böyük"
						],
						[
							4,
							2,
							11,
							"8 kiçik, 3 böyük"
						]
					]);
					return k.n("Şəkildə cəmi neçə kvadrat var? Böyükləri də say.", a, `${e}: cəmi ${a}.`, { v: `{tor_${Array(h).fill("0".repeat(w)).join("_")}}` });
				}
			]
		},
		{
			id: "ustuste",
			title: "Şüşə lövhələr",
			see: "{tor_100_010_000} + {tor_000_010_001}",
			tip: "İki şüşəni üst-üstə qoyanda bütün rəngli xanalar görünür. Sehrli şüşədə isə başqa qayda var: iki rəngli xana üst-üstə düşsə, yox olur!",
			make: (k) => {
				const two = () => until(() => {
					const mk = () => Array.from({ length: 9 }, () => k.int(0, 9) < 4 ? 1 : 0), a = mk(), b = mk(), or = a.map((x, i) => x | b[i]), xor = a.map((x, i) => x ^ b[i]), and = a.map((x, i) => x & b[i]), not = or.map((x, i) => i === or.indexOf(1) ? 0 : x), cut = (l) => [
						0,
						3,
						6
					].map((i) => l.slice(i, i + 3).join(""));
					return new Set([
						or,
						xor,
						a,
						b,
						not,
						and
					].map((l) => l.join())).size === 6 && and.some(Boolean) && {
						a: cut(a),
						b: cut(b),
						or: cut(or),
						xor: cut(xor),
						not: cut(not)
					};
				});
				return [() => {
					const t = two();
					return k.c("Şüşələri üst-üstə qoy. Nə görünəcək?", art(t.or), [
						t.xor,
						t.not,
						t.a
					].map(art), "Heç olmasa birində rəngli olan xana rəngli görünür.", { v: `${art(t.a)} + ${art(t.b)}` });
				}, () => {
					const t = two();
					return k.c("Bu şüşələr sehrlidir: iki rəngli xana üst-üstə düşsə, ağ olur. Nə görünəcək?", art(t.xor), [
						t.or,
						t.a,
						t.b
					].map(art), "Yalnız bir şüşədə rəngli olan xanalar qalır.", { v: `${art(t.a)} + ${art(t.b)}` });
				}];
			}
		},
		{
			id: "ikihereket",
			title: "İki sehrli hərəkət",
			see: "↔️ 🔄",
			tip: "Hərəkətləri bir-bir et. Əvvəl birincini təsəvvür et və ya kağızda çək, sonra ikincini. Tələsən səhv edir!",
			make: (k) => [() => {
				const b = board(k), m = mirror(b), [text, f, bad] = k.one([
					[
						"Sağ tərəfə güzgü qoy. Güzgüdəki şəkli sağa dörddəbir dövr fırlat.",
						turn(m),
						[
							left(m),
							turn(b),
							m
						]
					],
					[
						"Sağ tərəfə güzgü qoy. Güzgüdəki şəkli yarım dövr fırlat.",
						half(m),
						[
							m,
							half(b),
							turn(m)
						]
					],
					[
						"Sağa dörddəbir dövr fırlat, sonra sağ tərəfə güzgü qoy. Güzgüdə nə görünür?",
						mirror(turn(b)),
						[
							turn(b),
							turn(m),
							m
						]
					],
					[
						"Yarım dövr fırlat, sonra sağa dörddəbir dövr də fırlat.",
						left(b),
						[
							turn(b),
							half(b),
							left(m)
						]
					]
				]);
				return k.c(`İki hərəkət et. ${text}`, art(f), bad.map(art), "Əvvəl birinci hərəkətin nəticəsini tap, sonra onunla ikincini et.", { v: art(b) });
			}]
		}
	]]
];
// src/content/grade-3/logic-2.ts
var low = (t) => SHAPE[t[0]];
var sumOf = (l) => l.reduce((a, b) => a + b, 0);
/** Words of three letters that differ a little, so that the answer has to be decoded */
var FAMILIES = [
	[
		"qar",
		"qaz",
		"nar",
		"saz"
	],
	[
		"bal",
		"bel",
		"dil",
		"gil"
	],
	[
		"quş",
		"qış",
		"qaş",
		"daş"
	],
	[
		"göl",
		"gül",
		"kül",
		"kol"
	],
	[
		"toz",
		"duz",
		"buz",
		"qız"
	],
	[
		"top",
		"tor",
		"kol",
		"yol"
	],
	[
		"dəniz",
		"bəniz",
		"dəmir",
		"dəvət"
	],
	[
		"balıq",
		"qalıq",
		"banan",
		"bahar"
	]
];
var TRIPLES = Array.from({ length: 900 }, (_, i) => i + 100).map((x) => [
	Math.floor(x / 100),
	Math.floor(x / 10) % 10,
	x % 10
]).filter(([a, b, c]) => a !== b && b !== c && a !== c);
var CIPHERS = [
	{
		id: "acar",
		title: "Rəngli açar",
		see: "{sira_cr0_e_3_n_sb0_e_5}",
		tip: "Hər fiqur bir ədədi gizlədir. Fiqurun yerinə ədədini yaz və hesabla: dairə + kvadrat = 3 + 5 = 8.",
		make: (k) => [() => {
			const [a, b, c] = things(k, 3), [x, y, z] = some(k, [
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			], 3), key = [
				a,
				"e",
				x,
				"n",
				b,
				"e",
				y,
				"n",
				c,
				"e",
				z,
				"n"
			];
			const [t, v, e] = k.one([
				[
					[
						a,
						"p",
						b,
						"p",
						c
					],
					x + y + z,
					`${x} + ${y} + ${z}`
				],
				[
					[
						a,
						"v",
						b,
						"p",
						c
					],
					x * y + z,
					`${x} · ${y} + ${z}`
				],
				[
					[
						a,
						"p",
						b,
						"v",
						c
					],
					x + y * z,
					`${x} + ${y} · ${z}. Əvvəl vurma`
				],
				[
					[
						a,
						"v",
						b,
						"p",
						a
					],
					x * y + x,
					`${x} · ${y} + ${x}`
				]
			]);
			return k.n("Açara bax və hesabla.", v, `${e}: cavab ${v}.`, { v: row(...key, ...t, "e", "q") });
		}]
	},
	{
		id: "gizlifiqur",
		title: "Fiqurun altında nə var?",
		see: "{sira_cr0_p_cr0_e_10_n_cr0_p_sb0_e_12}",
		tip: "Eyni fiqurlardan başla. İki dairə 10 edirsə, bir dairə 5-dir. İndi ikinci sətir asandır: 5 + 7 = 12, kvadrat 7-dir.",
		make: (k) => [() => {
			const [a, b] = things(k, 2), x = k.int(3, 15), y = k.int(2, 20), m = k.int(2, 3), minus = y < x && k.flip();
			return k.n(`Gizli ədədləri tap. ${cap(named(b))} neçədir?`, y, `Bir ${low(a)}: ${m * x} : ${m} = ${x}. ${minus ? `${x} − ${y} = ${x - y}` : `${x} + ${y} = ${x + y}`}, deməli ${low(b)} ${nIs(y)}.`, { v: row(...m === 2 ? [
				a,
				"p",
				a
			] : [
				a,
				"p",
				a,
				"p",
				a
			], "e", m * x, "n", a, minus ? "m" : "p", b, "e", minus ? x - y : x + y) });
		}]
	},
	{
		id: "sozsifre",
		title: "Casus məktubu",
		see: "🕵️ Q = 1, A = 2, R = 3\n1 2 3 → QAR",
		tip: "Hər ədədin altında bir hərf var. Şifrəni açardakı hərflərlə bir-bir əvəz et, söz özü görünəcək.",
		make: (k) => [() => {
			const l = k.one(FAMILIES), w = k.one(l), set = [...new Set(l.join(""))].sort(), code = k.r.shuffle(set.map((_, i) => i + 1)), of = (x) => [...x].map((c) => code[set.indexOf(c)]).join(" ");
			const key = set.map((c, i) => `${up(c)}\u00a0=\u00a0${code[i]}`).join(", ");
			return k.flip() ? k.c("Şifrəni aç: hansı söz gizlənib?", w, l, `${of(w)} → ${up(w)}.`, { v: `${key}\n🔐 ${of(w)}` }) : k.c(`"${up(w)}" sözünü şifrələ.`, of(w), l.map(of), `Hər hərfi açardakı ədədlə əvəz et: ${up(w)} → ${of(w)}.`, { v: `🔑 ${key}` });
		}]
	},
	{
		id: "cemferq",
		title: "Cəm və fərq",
		see: "{sira_cr0_p_sb0_e_14_n_cr0_m_sb0_e_4}",
		tip: "Cəmi 14, fərqi 4 olan iki ədəd axtarırıq. Cəmdən fərqi çıx: 14 − 4 = 10. Yarısı kiçik ədəddir: 5. Böyük ədəd 5 + 4 = 9.",
		make: (k) => [() => {
			const [a, b] = things(k, 2), y = k.int(2, 14), d = k.int(1, 9), x = y + d, big = k.flip();
			return k.n(`${cap(named(big ? a : b))} hansı ədəddir?`, big ? x : y, `${x} + ${y} = ${x + y} və ${x} − ${y} = ${d}.`, { v: row(a, "p", b, "e", x + y, "n", a, "m", b, "e", d) });
		}, () => {
			const [a, b] = things(k, 2), y = k.int(2, 9), m = k.int(2, 4), x = y * m;
			return k.n(`${cap(named(a))} hansı ədəddir?`, x, `${cap(low(a))} ${m} dənə ${low(b)} qədərdir. Cəmi ${m + 1} hissə: ${x + y} : ${m + 1} = ${y}, ${y} · ${m} = ${x}.`, { v: row(a, "p", b, "e", x + y, "n", a, "e", m, "v", b) });
		}]
	},
	{
		id: "itmisreqem",
		title: "İtmiş rəqəm",
		see: "4▢ + 25 = 72",
		tip: "Tərs əməl kömək edir: 72 − 25 = 47. Deməli itən rəqəm 7-dir. Cavabı yerinə yazıb mütləq yoxla.",
		make: (k) => [() => {
			const plus = k.flip(), three = k.flip(), a = three ? k.int(112, 689) : k.int(14, 79), b = plus ? three ? k.int(112, 299) : k.int(14, 89) : k.int(11, a - 2), r = plus ? a + b : a - b, parts = [
				a,
				b,
				r
			].map(String), w = k.int(0, 2), at = k.int(0, parts[w].length - 1), digit = Number(parts[w][at]);
			const s = parts.map((x, i) => i === w ? x.slice(0, at) + "▢" + x.slice(at + 1) : x);
			return k.c("Misaldan bir rəqəm qaçıb. Onu tap!", String(digit), some(k, [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			].filter((x) => x !== digit), 3).map(String), `Tam misal: ${a} ${plus ? "+" : "−"} ${b} = ${r}.`, { v: `${s[0]} ${plus ? "+" : "−"} ${s[1]} = ${s[2]}` });
		}]
	},
	{
		id: "suruscen",
		title: "Sürüşən hərflər",
		see: "QAR → LBS\nA → B, Q → L, R → S",
		tip: "Bu şifrədə hər hərf əlifbadakı qonşusu ilə dəyişib. Oxumaq üçün geri qayıt: B hərfindən əvvəl A gəlir, L hərfindən əvvəl Q. Əlifba dairə kimidir: Z hərfindən sonra yenidən A gəlir.",
		make: (k) => [() => {
			const l = k.one(FAMILIES), w = k.one(l), next = k.flip(), code = [...up(w)].map((c) => ABC[(ABC.indexOf(c) + (next ? 1 : 31)) % 32]).join("");
			return k.c(`Hər hərfin yerinə əlifbada ondan ${next ? "sonrakı" : "əvvəlki"} hərf yazılıb. Hansı sözdür?`, w, l, `${[...code].map((c, i) => `${c} → ${up(w)[i]}`).join(", ")}.`, { v: `🔐 ${code}\n${ABC.slice(0, 16).join(" ")}\n${ABC.slice(16).join(" ")}` });
		}]
	},
	{
		id: "klm",
		title: "KLM ədədi",
		see: "K = 4\nL = K + 2\nM = L − 5",
		tip: "KLM üçrəqəmli ədəddir: K yüzlük, L onluq, M təklikdir. Burada K = 4, L = 6, M = 1. Deməli KLM = 461.",
		make: (k) => [() => {
			const [a, b, c] = k.one(TRIPLES), step = (n, x, p, y) => `${n} = ${p} ${x > y ? "+" : "−"} ${Math.abs(x - y)}`;
			return k.n("KLM üçrəqəmli ədəddir. Hərflərin yerinə rəqəmləri qoy. KLM neçədir?", a * 100 + b * 10 + c, `K = ${a}, L = ${b}, M = ${c}. Ədəd: ${a}${b}${c}.`, { v: k.one([
				[
					`K = ${a}`,
					step("L", b, "K", a),
					step("M", c, "L", b)
				],
				[
					`M = ${c}`,
					step("K", a, "M", c),
					step("L", b, "K", a)
				],
				[
					`L = ${b}`,
					step("M", c, "L", b),
					`K + L + M = ${a + b + c}`
				]
			]).join("\n") });
		}]
	},
	{
		id: "zencir",
		title: "Üç gizli fiqur",
		see: "{sira_cr0_p_cr0_e_8_n_cr0_p_sb0_e_9_n_sb0_p_ty0_e_7}",
		tip: "Zəncirin asan halqasından başla. Dairə 4-dür. Onda kvadrat 9 − 4 = 5, üçbucaq isə 7 − 5 = 2. Hər halqa növbətini açır.",
		make: (k) => [() => {
			const [a, b, c] = things(k, 3), [x, y, z] = some(k, [
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10
			], 3), last = k.flip();
			return k.n(last ? "Üç fiqurun cəmi neçədir?" : `${cap(named(c))} hansı ədəddir?`, last ? x + y + z : z, `${cap(low(a))} ${x}, ${low(b)} ${y}, ${low(c)} ${z}${last ? `. ${x} + ${y} + ${z} = ${x + y + z}` : ""}.`, { v: row(a, "p", a, "e", 2 * x, "n", a, "p", b, "e", x + y, "n", ...k.flip() ? [
				b,
				"p",
				c,
				"e",
				y + z
			] : [
				b,
				"v",
				c,
				"e",
				y * z
			], ...last ? [
				"n",
				a,
				"p",
				b,
				"p",
				c,
				"e",
				"q"
			] : []) });
		}]
	},
	{
		id: "kk",
		title: "Bir hərf, bir rəqəm",
		see: "KK + K = 36",
		tip: "KK ədədi 11, 22, 33... ola bilər, çünki eyni hərf eyni rəqəmdir. Rəqəmləri sına: 22 + 2 = 24, azdır. 33 + 3 = 36, tapdıq! K = 3.",
		make: (k) => [() => {
			const x = k.int(2, 9), d = k.int(1, 9), t = k.int(1, 5), [s, v] = k.one([
				["KK + K", 12 * x],
				["KK − K", 10 * x],
				["KK + KK", 22 * x],
				[`K${d} + K`, 11 * x + d],
				[`${t}K + K`, 10 * t + 2 * x],
				[`K${d} + ${t}K`, 11 * x + d + 10 * t],
				["KK + K + K", 13 * x]
			]);
			return k.n("K hərfinin altında hansı rəqəm gizlənib?", x, `Yoxlayaq: ${s.replace(/K/g, String(x))} = ${v}. Deməli K = ${x}.`, { v: `${s} = ${v}` });
		}]
	},
	{
		id: "mexfi",
		title: "Məxfi KL",
		see: "KL + L = 46\nK + L = 7",
		tip: "Əvvəl K + L = 7 olan cütləri yaz: 1 və 6, 2 və 5, 3 və 4, 4 və 3... Sonra hər birini birinci misalda yoxla: 43 + 3 = 46. KL = 43!",
		make: (k) => [() => until(() => {
			const A = [
				["KL + L", ([a, b]) => 10 * a + 2 * b],
				["KL + K", ([a, b]) => 11 * a + b],
				["KL + LK", ([a, b]) => 11 * (a + b)],
				["KL − K", ([a, b]) => 9 * a + b],
				["KK + L", ([a, b]) => 11 * a + b]
			], B = [
				["K + L", ([a, b]) => a + b],
				["K − L", ([a, b]) => a - b],
				["L − K", ([a, b]) => b - a],
				["K · L", ([a, b]) => a * b]
			];
			const p = k.one(A), q = k.one(B), t = [k.int(1, 9), k.int(1, 9)], all = Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9) + 1, i % 9 + 1]).filter(([a, b]) => a !== b);
			if (t[0] === t[1] || q[1](t) < 1 || all.filter((x) => p[1](x) === p[1](t) && q[1](x) === q[1](t)).length !== 1) return;
			const put = (s) => s.replace(/K/g, String(t[0])).replace(/L/g, String(t[1]));
			return k.n("KL ikirəqəmli ədəddir. K və L fərqli rəqəmlərdir. KL neçədir?", t[0] * 10 + t[1], `Yoxlayaq: ${put(p[0])} = ${p[1](t)} və ${put(q[0])} = ${q[1](t)}.`, { v: `${p[0]} = ${p[1](t)}\n${q[0]} = ${q[1](t)}` });
		})]
	}
];
var FACTS = [
	"Bir həftədə yeddi gün var",
	"Bakı Azərbaycanın paytaxtıdır",
	"Hörümçəyin səkkiz ayağı var",
	"Buz əriyəndə su olur",
	"Üçbucağın üç bucağı var",
	"Yarasa məməli heyvandır",
	"Bir saat 60 dəqiqədir",
	"Pinqvin quşdur, amma uçmur",
	"Yer Günəşin ətrafında dolanır",
	"Arılar bal hazırlayır",
	"Novruz bayramı yazda qeyd olunur",
	"Xəzər dünyanın ən böyük gölüdür"
];
var VIEWS = [
	"Bazar həftənin ən gözəl günüdür",
	"Pişiklər itlərdən şirindir",
	"Şokoladlı dondurma ən dadlısıdır",
	"Qışda gəzmək çox darıxdırıcıdır",
	"Göy rəng yaşıldan yaxşıdır",
	"Riyaziyyat ən maraqlı fəndir",
	"Yağışlı hava kədərlidir",
	"Futbol tennisdən əyləncəlidir",
	"Nağıllar şeirlərdən maraqlıdır",
	"Dəniz dağdan gözəldir",
	"Tut mürəbbəsi baldan dadlıdır",
	"Bu rəsm çox qəşəngdir"
];
var CLAIMS = [
	[
		"Bütün quşlar uçur",
		false,
		"Pinqvin və dəvəquşu uça bilmir.",
		"🐦"
	],
	[
		"Bütün kvadratların dörd bucağı var",
		true,
		"Hər kvadratın 4 düz bucağı var.",
		"🟦"
	],
	[
		"Suda yaşayan hər heyvan balıqdır",
		false,
		"Delfin suda yaşayır, amma məməlidir.",
		"🌊"
	],
	[
		"Bəzi göbələklər zəhərlidir",
		true,
		"Ona görə tanımadığın göbələyə toxunmamalısan.",
		"🍄"
	],
	[
		"Ağır olan hər şey suda batır",
		false,
		"Böyük gəmi çox ağırdır, amma üzür.",
		"⚓"
	],
	[
		"Hər cüt ədəd 2-yə bölünür",
		true,
		"Cüt ədədlər elə 2-yə bölünən ədədlərdir.",
		"🔢"
	],
	[
		"İki tək ədədin cəmi həmişə cütdür",
		true,
		"Məsələn, 3 + 5 = 8, 7 + 9 = 16.",
		"➕"
	],
	[
		"Böyük heyvan həmişə kiçikdən sürətlidir",
		false,
		"Dovşan fildən sürətli qaçır.",
		"🐘"
	],
	[
		"Heç bir ilan ayaqla gəzmir",
		true,
		"İlanların ayağı yoxdur, onlar sürünür.",
		"🐍"
	],
	[
		"Qışda bütün ağaclar yarpağını tökür",
		false,
		"Şam və küknar qışda da yaşıldır.",
		"🍂"
	],
	[
		"Bir ayda həmişə 30 gün olur",
		false,
		"Fevralda 28 və ya 29, yanvarda 31 gün var.",
		"📅"
	],
	[
		"Bəzi günlər həm günəşli, həm də soyuq olur",
		true,
		"Qışda günəşli şaxtalı günlər olur.",
		"🌤️"
	],
	[
		"5-ə bölünən hər ədəd 0 ilə bitir",
		false,
		"15 və 25 də 5-ə bölünür, amma 5 ilə bitir.",
		"🖐️"
	]
];
var PROOF = [
	[
		"Gecə yağış yağıb",
		"Bütün küçələr və damlar yaşdır",
		"Bu gün bazar günüdür",
		"Çətirim qırmızıdır"
	],
	[
		"Pişik balığı yeyib",
		"Pişiyin bığında balıq pulu var",
		"Pişik çox qəşəngdir",
		"Balıq dənizdə yaşayır"
	],
	[
		"Aysu kitabı axıra qədər oxuyub",
		"Aysu sonluğu dəqiq danışır",
		"Kitabın üz qabığı gözəldir",
		"Aysu kitabxananı sevir"
	],
	[
		"Evdə heç kim yoxdur",
		"Zəngə heç kim cavab vermir və işıqlar sönülüdür",
		"Evin damı qırmızıdır",
		"Ev beşmərtəbədir"
	],
	[
		"Bu bitkiyə su lazımdır",
		"Torpaq quruyub, yarpaqlar sallanıb",
		"Dibçək yaşıldır",
		"Bitki pəncərədədir"
	],
	[
		"Tural yarışda birinci olub",
		"Finiş xəttinin şəklində Tural hamıdan öndədir",
		"Turalın ayaqqabısı təzədir",
		"Tural qaçmağı sevir"
	],
	[
		"Bu yumurtadan bu gün cücə çıxacaq",
		"Qabığı çatlayıb və içindən səs gəlir",
		"Yumurta ağdır",
		"Toyuq dən yeyir"
	],
	[
		"Su qaynayır",
		"Suda qabarcıqlar var və buxar qalxır",
		"Qazan böyükdür",
		"Mətbəx təmizdir"
	],
	[
		"Çay çox isti idi",
		"Termometr 85 dərəcə göstərdi",
		"Fincan göy rəngdədir",
		"Mən çayı limonla sevirəm"
	]
];
var IFS = [
	[
		"yağış yağırsa",
		"Yağış yağır",
		"Yağış yağmır",
		"Ofi çətir götürür",
		"Ofi çətir götürmür",
		"☔"
	],
	[
		"bayram günüdürsə",
		"Bayram günüdür",
		"Bayram günü deyil",
		"nənə paxlava bişirir",
		"Nənə paxlava bişirmir",
		"🍯"
	],
	[
		"zəng çalınırsa",
		"Zəng çalınır",
		"Zəng çalınmır",
		"uşaqlar həyətə çıxır",
		"Uşaqlar həyətə çıxmır",
		"🔔"
	],
	[
		"pişik acdırsa",
		"Pişik acdır",
		"Pişik ac deyil",
		"o, miyoldayır",
		"O, miyoldamır",
		"🐱"
	],
	[
		"qar yağırsa",
		"Qar yağır",
		"Qar yağmır",
		"biz qar adamı düzəldirik",
		"Biz qar adamı düzəltmirik",
		"⛄"
	],
	[
		"işıq qırmızıdırsa",
		"İşıq qırmızıdır",
		"İşıq qırmızı deyil",
		"maşınlar dayanır",
		"Maşınlar dayanmır",
		"🚦"
	],
	[
		"Lalə sevinirsə",
		"Lalə sevinir",
		"Lalə sevinmir",
		"o, mahnı oxuyur",
		"O, mahnı oxumur",
		"🎤"
	],
	[
		"robotun batareyası boşdursa",
		"Batareya boşdur",
		"Batareya boş deyil",
		"robot yatır",
		"Robot yatmır",
		"🤖"
	]
];
var REASONS = [
	[
		"Velosiped sürəndə dəbilqə taxmaq lazımdır",
		"yıxılanda başımızı qoruyur",
		"dəbilqələr rəngli olur",
		"dostum da taxır"
	],
	[
		"Yatmazdan əvvəl diş yumaq vacibdir",
		"gecə dişlərdə mikroblar çoxalır",
		"diş fırçam təzədir",
		"məcun çilək dadır"
	],
	[
		"Sinfimizə güzgü yox, kitab rəfi almalıyıq",
		"rəf olsa, hamı hər gün kitab oxuya bilər",
		"rəf taxtadandır",
		"mən rəf görmüşəm"
	],
	[
		"Kiçik itə şokolad vermək olmaz",
		"şokolad itləri zəhərləyir",
		"şokolad bahadır",
		"it onsuz da oynayır"
	],
	[
		"Suyu boş yerə axıtmamalıyıq",
		"içməli su azdır və hamıya lazımdır",
		"su şəffafdır",
		"kran parıldayır"
	],
	[
		"Ekskursiyaya muzeyə getməliyik",
		"orada keçdiyimiz mövzunu öz gözümüzlə görərik",
		"muzeyin qapısı böyükdür",
		"avtobus sarıdır"
	],
	[
		"Hər gün hərəkət etmək lazımdır",
		"əzələlər və ürək güclənir",
		"idman forması gözəldir",
		"qonşumuz qaçır"
	],
	[
		"Quşlar üçün qışda yem qoymalıyıq",
		"qar altında yem tapmaq çətindir",
		"quşlar kiçikdir",
		"yem torbası yüngüldür"
	],
	[
		"Kitabxanada sakit danışmalıyıq",
		"başqaları oxuyur və diqqəti yayınır",
		"kitablar çoxdur",
		"kitabxana köhnədir"
	],
	[
		"Yayda papaq taxmaq yaxşıdır",
		"başımızı isti günəşdən qoruyur",
		"papağım göydür",
		"papaq asılqanda durur"
	]
];
var STORIES = [
	[
		"Nigar qapını açdı. Çətirindən su damcılayırdı.",
		"Çöldə hava necədir?",
		"Yağışlı",
		"Günəşli",
		"Çətirdəki su yağışdan xəbər verir."
	],
	[
		"Orxan əsnədi, kitabı bağladı və işığı söndürdü.",
		"Orxan nə edəcək?",
		"Yatacaq",
		"Qaçışa gedəcək",
		"Əsnəmək və işığı söndürmək yatmağa hazırlıqdır."
	],
	[
		"Lalənin tortunda doqquz şam yanırdı. Hamı əl çalırdı.",
		"Nə baş verir?",
		"Lalənin ad günüdür",
		"İşıqlar sönüb",
		"Tort və şamlar ad gününü bildirir."
	],
	[
		"Tural çantasına üzgüçülük eynəyi və dəsmal qoydu.",
		"Tural hara gedir?",
		"Hovuza",
		"Kinoya",
		"Üzgüçülük eynəyi və dəsmal hovuzda lazım olur."
	],
	[
		"Məstan masanın altına qaçdı. Yerdə qırılmış güldan var idi.",
		"Məstan niyə gizləndi?",
		"Güldanı salmışdı",
		"Yatmaq istəyirdi",
		"Qırılmış güldan Məstanın günahına işarədir."
	],
	[
		"Zəhra əlini qarnına qoydu və soyuducunu açdı.",
		"Zəhra nə istəyir?",
		"Yemək",
		"Oynamaq",
		"Soyuducuda yemək axtarırlar."
	],
	[
		"Bağda yarpaqlar sarı idi. Uşaqlar təzə dərsliklərini açdı.",
		"Hansı fəsildir?",
		"Payız",
		"Yaz",
		"Sarı yarpaq və yeni dərs ili payızı göstərir."
	],
	[
		"Murad biletini göstərdi, yerini tapdı. İşıqlar söndü, böyük ekran yandı.",
		"Murad haradadır?",
		"Kinoteatrda",
		"Qatarda",
		"Bilet, qaranlıq zal və böyük ekran kinodur."
	],
	[
		"Kənanın dizi yaşıl ot ləkəsi idi. Əlində top var idi.",
		"Kənan nə edirdi?",
		"Futbol oynayırdı",
		"Şəkil çəkirdi",
		"Top və ot ləkəsi oyundan xəbər verir."
	],
	[
		"Aysu pıçıldadı: \"Sakit ol, körpə təzəcə yatdı.\"",
		"Aysu niyə pıçıldayır?",
		"Körpəni oyatmamaq üçün",
		"Səsi batdığı üçün",
		"Körpənin yatdığını özü deyir."
	]
];
var COUNTER = [
	[
		"Bütün quşlar uçur",
		"Dəvəquşu",
		"Qartal",
		"Sərçə",
		"Dəvəquşu quşdur, amma uçmur."
	],
	[
		"Dənizdə yaşayan hər heyvan balıqdır",
		"Delfin",
		"Akula",
		"Skumbriya",
		"Delfin məməlidir, amma dənizdə yaşayır."
	],
	[
		"Bütün meyvələr şirindir",
		"Limon",
		"Üzüm",
		"Armud",
		"Limon meyvədir, amma turşdur."
	],
	[
		"Bütün ağaclar qışda yarpaqsız qalır",
		"Şam",
		"Tut",
		"Alma ağacı",
		"Şam ağacı qışda da yaşıldır."
	],
	[
		"Hər ayda 31 gün var",
		"Aprel",
		"Yanvar",
		"May",
		"Aprel ayında 30 gün var."
	],
	[
		"Dörd ayaqlı hər şey heyvandır",
		"Stol",
		"İnək",
		"Pişik",
		"Stolun dörd ayağı var, amma heyvan deyil."
	],
	[
		"Təkərli hər nəqliyyatın dörd təkəri var",
		"Velosiped",
		"Taksi",
		"Minik maşını",
		"Velosipedin iki təkəri var."
	],
	[
		"3-ə bölünən hər ədəd təkdir",
		"12",
		"9",
		"15",
		"12 ədədi 3-ə bölünür, amma cütdür."
	],
	[
		"Hər ikirəqəmli ədəd 20-dən böyükdür",
		"14",
		"35",
		"48",
		"14 ikirəqəmlidir, amma 20-dən kiçikdir."
	],
	[
		"Uçan hər heyvan quşdur",
		"Yarasa",
		"Qaranquş",
		"Göyərçin",
		"Yarasa uçur, amma məməlidir."
	],
	[
		"Bütün dördbucaqlılar kvadratdır",
		"Uzun düzbucaqlı",
		"Şahmat xanası",
		"Tərəfləri bərabər düzbucaqlı",
		"Uzun düzbucaqlının tərəfləri bərabər deyil."
	]
];
var KNOWN = [
	["Aysunun iki pişiyi var. Biri ağdır.", [
		["Aysunun heyvanı var", "Doğru"],
		["Aysunun yalnız bir pişiyi var", "Yalan"],
		["İkinci pişik qaradır", "Bilinmir"]
	]],
	["Tural bazardan 3 alma və 2 armud aldı.", [
		["Tural 5 meyvə aldı", "Doğru"],
		["Armudlar almalardan çoxdur", "Yalan"],
		["Almalar qırmızıdır", "Bilinmir"]
	]],
	["Sinifdə 20 uşaq var. Onların 12-si qızdır.", [
		["Sinifdə 8 oğlan var", "Doğru"],
		["Oğlanlar qızlardan çoxdur", "Yalan"],
		["Müəllim qadındır", "Bilinmir"]
	]],
	["Qatar saat 9-da yola düşdü və 2 saat getdi.", [
		["Qatar saat 11-də çatdı", "Doğru"],
		["Qatar axşam yola düşüb və səhər çatıb", "Yalan"],
		["Qatarda 100 nəfər var idi", "Bilinmir"]
	]],
	["Lalə hər çərşənbə rəqsə gedir. Bu gün çərşənbədir.", [
		["Bu gün Lalənin rəqs günüdür", "Doğru"],
		["Lalə heç vaxt rəqs etmir", "Yalan"],
		["Lalə ən yaxşı rəqs edəndir", "Bilinmir"]
	]],
	["Qutuda yalnız qırmızı və göy karandaşlar var.", [
		["Qutuda yaşıl karandaş yoxdur", "Doğru"],
		["Qutu boşdur", "Yalan"],
		["Göy karandaşlar daha çoxdur", "Bilinmir"]
	]]
];
var ARGUE = [
	{
		id: "fakt",
		title: "Fakt, yoxsa rəy?",
		see: "🔬 💭",
		tip: "Faktı yoxlamaq olar: saymaq, ölçmək, kitabdan baxmaq. Rəy isə kiminsə düşüncəsidir, başqası razı olmaya bilər. \"Ən gözəl\", \"dadlı\", \"darıxdırıcı\" sözləri rəyə işarədir.",
		make: (k) => [from1(k, FACTS, (x) => k.c(`"${x}." Bu nədir?`, "Fakt", ["Rəy"], "Bunu yoxlamaq olar, ona görə faktdır.", { v: "🔬 💭" })), from1(k, VIEWS, (x) => k.c(`"${x}." Bu nədir?`, "Rəy", ["Fakt"], "Bu, kiminsə düşüncəsidir. Başqası razı olmaya bilər.", { v: "🔬 💭" }))]
	},
	{
		id: "dogru",
		title: "Doğru, yoxsa yalan?",
		see: "✅ ❌",
		tip: "\"Bütün\", \"hər\", \"həmişə\" sözlərinə diqqət et! Bircə uyğun gəlməyən nümunə tapsan, belə fikir yalandır. \"Bəzi\" sözü üçün isə bir uyğun nümunə kifayətdir.",
		make: (k) => [from1(k, CLAIMS, ([q, yes, e, v]) => k.c(`"${q}." Bu fikir doğrudur?`, yes ? "Doğru" : "Yalan", ["Doğru", "Yalan"], e, { v }))]
	},
	{
		id: "reytap",
		title: "Gizlənən rəy",
		see: "🔬 🔬 🔬 💭",
		tip: "Hər cümlə üçün soruş: \"Bunu yoxlaya bilərəm?\" Üçünə \"hə\", birinə \"yox\" deyirsənsə, rəyi tapdın.",
		make: (k) => [() => {
			const x = k.one(VIEWS);
			return k.c("Üç cümlə faktdır, biri rəydir. Rəyi tap.", x, some(k, FACTS, 3), `"${x}" yoxlanmır, bu, düşüncədir.`, { v: "💭" });
		}, () => {
			const x = k.one(FACTS);
			return k.c("Üç cümlə rəydir, biri faktdır. Faktı tap.", x, some(k, VIEWS, 3), `"${x}": bunu yoxlamaq olar.`, { v: "🔬" });
		}]
	},
	{
		id: "subut",
		title: "Sübut axtarırıq",
		see: "🔎 🐾",
		tip: "Yaxşı sübut fikirlə birbaşa bağlıdır. Doğru cümlə hələ sübut deyil! Soruş: \"Bu, fikri təsdiqləyir, yoxsa sadəcə maraqlıdır?\"",
		make: (k) => [from1(k, PROOF, ([q, a, b, c]) => k.c(`"${q}." Bunu hansı daha yaxşı sübut edir?`, a, [b, c], "Qalan cümlələr doğru ola bilər, amma fikri sübut etmir.", { v: "🔎" }))]
	},
	{
		id: "eger",
		title: "Əgər..., onda...",
		see: "🌧️ → ☔",
		tip: "Əgər yağış yağırsa, Ofi çətir götürür. Ofi çətir götürməyib? Deməli yağış yağmır. Amma çətir götürübsə, bu hələ yağış demək deyil: bəlkə çətiri dostuna aparır!",
		make: (k) => [
			from1(k, IFS, ([w, is, , t, no, v]) => k.c(`Əgər ${w}, ${t}. İndi ${is.replace(/^İ/, "i").replace(/^[A-Z](?!alə)/, (c) => c.toLowerCase())}. Deməli...`, cap(t), [no, "Dəqiq bilmək olmur"], "Şərt ödənib, deməli nəticə də olacaq.", { v })),
			from1(k, IFS, ([w, is, not, t, no, v]) => k.c(`Əgər ${w}, ${t}. Ofi görür: "${no}." Deməli...`, not, [is, "Dəqiq bilmək olmur"], "Şərt ödənsəydi, nəticə də olardı. Nəticə yoxdur, deməli şərt də yoxdur.", { v })),
			from1(k, IFS, ([w, is, not, t, , v]) => k.c(`Əgər ${w}, ${t}. Ofi görür: "${cap(t)}." Deməli...`, "Dəqiq bilmək olmur", [is, not], "Bunun başqa səbəbi də ola bilər.", { v }))
		]
	},
	{
		id: "cunki",
		title: "Çünki...",
		see: "💬 → 💡",
		tip: "Güclü səbəb fikrin niyə düzgün olduğunu izah edir. \"Dostum da belə edir\" və ya \"rəngi gözəldir\" zəif səbəbdir.",
		make: (k) => [from1(k, REASONS, ([q, a, b, c]) => k.c(`${q}, çünki... Ən güclü səbəbi seç.`, a, [b, c], "Bu səbəb faydanı izah edir. Qalanları fikrə kömək etmir.", { v: "💡" }))]
	},
	{
		id: "setir",
		title: "Sətirlərin arasında",
		see: "👀 + 🧠",
		tip: "Mətndə hər şey yazılmır. İpuclarını topla və özün nəticə çıxar. Hər nəticə üçün mətndən bir işarə göstər.",
		make: (k) => [() => {
			const s = k.one(STORIES);
			return k.c(`${s[0]} ${s[1]}`, s[2], [s[3], "Mətndən heç nə bilinmir"], s[4], { v: "🕵️" });
		}]
	},
	{
		id: "numune",
		title: "Bir nümunə bəsdir",
		see: "🐧 ⚡",
		tip: "\"Bütün quşlar uçur\" fikrini bir pinqvin yıxır! Elə nümunə axtar ki, birinci hissəyə uyğun olsun, ikinciyə isə yox.",
		make: (k) => [from1(k, COUNTER, ([q, a, b, c, e]) => k.c(`"${q}." Bu fikrin yalan olduğunu hansı nümunə göstərir?`, a, [b, c], e, { v: "⚡" }))]
	},
	{
		id: "bilinmir",
		title: "Doğru, yalan, bilinmir",
		see: "✅ ❌ 🤷",
		tip: "Yalnız mətndə yazılana inan. Mətn təsdiq edirsə, doğrudur. Mətnə ziddirsə, yalandır. Mətndə bu haqda heç nə yoxdursa, bilinmir.",
		make: (k) => [
			0,
			1,
			2
		].map((i) => from1(k, KNOWN, ([t, l]) => k.c(`${t} Fikir: "${l[i][0]}."`, l[i][1], [
			"Doğru",
			"Yalan",
			"Bilinmir"
		], l[i][1] === "Bilinmir" ? "Mətndə bu haqda heç nə deyilmir." : l[i][1] === "Doğru" ? "Bu, mətndən aydın olur." : "Bu, mətnə ziddir.", { v: "📖" })))
	},
	{
		id: "arasdirma",
		title: "Böyük araşdırma",
		see: "🕵️ 👣 🧣",
		tip: "Hər ipucu ilə şübhəlilərin siyahısını qısalt. Uyğun gəlməyənin üstündən xətt çək. Axırda bir nəfər qalmalıdır.",
		make: (k) => [() => until(() => {
			const who = some(k, NAMES$1, 4), pets = [
				["pişik", "🐱"],
				["it", "🐶"],
				["tutuquşu", "🦜"]
			], cols = [
				["qırmızı", "🔴"],
				["göy", "🔵"],
				["sarı", "🟡"]
			];
			const ps = until(() => {
				const l = who.map(() => ({
					p: k.int(0, 2),
					c: k.int(0, 2),
					s: k.int(32, 35)
				}));
				return new Set(l.map((x) => JSON.stringify(x))).size === 4 && l;
			}), t = k.one(ps);
			const text = clues(k, ps, t, [
				...pets.map((x, i) => [`Yerdə ${x[0]} tükü var.`.replace("tutuquşu tükü", "tutuquşu lələyi"), (y) => y.p === i]),
				...cols.map((x, i) => [`Şərfi ${x[0]} deyil.`, (y) => y.c !== i]),
				...cols.map((x, i) => [`Şərfindən ${x[0]} sap qalıb.`, (y) => y.c === i]),
				["İz 34 ölçüdən kiçikdir.", (y) => y.s < 34],
				["İz 33 ölçüdən böyükdür.", (y) => y.s > 33]
			], 3, 3);
			return !!text && k.c(`Xəzinə xəritəsini kim götürüb? ${text}`, who[ps.indexOf(t)], who, `Bütün ipuclarına yalnız ${who[ps.indexOf(t)]} uyğundur.`, { v: ["Ad 🧣 👟 🐾", ...ps.map((x, i) => `${who[i]} ${cols[x.c][1]} ${x.s} ${pets[x.p][1]}`)].join("\n") });
		})]
	}
];
var SCALES = [
	{
		id: "taraz",
		title: "Tarazlıq",
		see: "{ceki_cr0_3_e_8}",
		tip: "Tərəzi düzdürsə, sol və sağ bərabərdir. Solda dairə və 3 kq, sağda 8 kq var. Deməli dairə 8 − 3 = 5 kq-dır.",
		make: (k) => [() => {
			const [a] = things(k, 1), x = k.int(3, 40), p = k.int(4, 30), l = k.r.shuffle([a, String(p)]);
			return k.n(`${cap(named(a))} neçə kiloqramdır?`, x, `${x + p} − ${p} = ${x}.`, { v: k.flip() ? scale(...l, "e", x + p) : scale(x + p, "e", ...l) });
		}]
	},
	{
		id: "eyni",
		title: "Əkiz fiqurlar",
		see: "{ceki_cr0_cr0_2_e_12}",
		tip: "Əvvəl tək qalan daşı götür: 12 − 2 = 10. İki eyni dairə 10 kq-dırsa, biri 5 kq-dır.",
		make: (k) => [() => {
			const [a] = things(k, 1), m = k.int(2, 3), x = k.int(3, 12), p = k.int(0, 1) * k.int(2, 9), twins = Array(m).fill(a);
			return k.n(`Eyni fiqurların çəkisi də eynidir. Bir ${low(a)} neçə kiloqramdır?`, x, p ? `${m * x + p} − ${p} = ${m * x}, ${m * x} : ${m} = ${x}.` : `${m * x} : ${m} = ${x}.`, { v: scale(...twins, ...p ? [p] : [], "e", m * x + p) });
		}]
	},
	{
		id: "agir",
		title: "Kim daha ağırdır?",
		see: "{ceki_cr0_h_sb0}",
		tip: "Ağır tərəf aşağı düşür. Burada dairə kvadratdan ağırdır. İki tərəzini müqayisə et və zəncir qur: ən ağır, orta, ən yüngül.",
		make: (k) => [() => {
			const l = things(k, 3), light = k.flip(), v = k.r.shuffle([scale(l[0], "h", l[1]), scale(l[1], "h", l[2])]);
			return k.c(`Ən ${light ? "yüngül" : "ağır"} fiqur hansıdır?`, row(l[light ? 2 : 0]), l.map((x) => row(x)), `Ağırdan yüngülə: ${l.map(named).join(", ")}.`, { v: v.join(" ") });
		}, () => {
			const l = things(k, 4), v = k.r.shuffle([
				scale(l[0], "h", l[1]),
				scale(l[1], "h", l[2]),
				scale(l[2], "h", l[3])
			]);
			return k.c("Üç tərəziyə bax. Hansı fiqur ağırlığına görə ikincidir?", row(l[1]), l.map((x) => row(x)), `Ağırdan yüngülə: ${l.map(named).join(", ")}.`, { v: v.join(" ") });
		}]
	},
	{
		id: "evez",
		title: "Əvəz et",
		see: "{ceki_uy0_e_cr0_cr0}",
		tip: "Bir ulduz iki dairəyə bərabərdirsə, hər ulduzun yerinə iki dairə qoya bilərsən. Üç ulduz: 3 · 2 = 6 dairə.",
		make: (k) => [() => {
			const [a, b] = things(k, 2), m = k.int(2, 4), n = k.int(2, 5), p = k.int(0, 3);
			return k.n(`${n} dənə ${low(a)}${p ? ` və ${p} dənə ${low(b)}` : ""} neçə ${low(b)} ilə tarazlaşar?`, m * n + p, `Hər ${low(a)} ${m} dənə ${low(b)} edir: ${n} · ${m}${p ? ` + ${p}` : ""} = ${m * n + p}.`, { v: scale(a, "e", ...Array(m).fill(b)) });
		}]
	},
	{
		id: "ikiterezi",
		title: "İki tərəzi",
		see: "{ceki_cr0_cr0_e_10} {ceki_cr0_sb0_e_12}",
		tip: "Birinci tərəzi dairəni verir: 10 : 2 = 5. İkinci tərəzidə dairənin yerinə 5 yaz: 5 və kvadrat 12-dir, deməli kvadrat 7 kq-dır.",
		make: (k) => [() => {
			const [a, b] = things(k, 2), x = k.int(3, 12), y = k.int(2, 15);
			return k.n(`${cap(named(b))} neçə kiloqramdır?`, y, `Bir ${low(a)}: ${2 * x} : 2 = ${x}. Bir ${low(b)}: ${x + y} − ${x} = ${y}.`, { v: `${scale(a, a, "e", 2 * x)} ${scale(a, b, "e", x + y)}` });
		}, () => {
			const [a, b] = things(k, 2), x = k.int(3, 9), y = k.int(2, 9);
			return k.n(`${cap(named(b))} neçə kiloqramdır?`, y, `Bir ${low(a)}: ${2 * x} : 2 = ${x}. İki ${low(b)}: ${x + 2 * y} − ${x} = ${2 * y}. Biri: ${y}.`, { v: `${scale(a, a, "e", 2 * x)} ${scale(a, b, b, "e", x + 2 * y)}` });
		}]
	},
	{
		id: "gotur",
		title: "Hər iki tərəfdən götür",
		see: "{ceki_cr0_cr0_3_e_cr0_8}",
		tip: "Hər iki tərəfdən eyni şeyi götürsən, tərəzi düz qalır. Bir dairə götür: solda dairə və 3, sağda 8 qalır. Dairə 5 kq-dır.",
		make: (k) => [() => {
			const [a] = things(k, 1), n = k.int(1, 2), d = k.int(1, 2), x = k.int(2, 9), p = k.int(1, 9), t = (m) => Array(m).fill(a);
			return k.n(`Bir ${low(a)} neçə kiloqramdır?`, x, `Hər tərəfdən ${n} dənə ${low(a)} götür. Qalır: ${d === 2 ? `iki ${low(a)}` : low(a)} və ${p} = ${d * x + p}. ${d === 2 ? `İkisi ${2 * x}, biri ${x}.` : `${x + p} − ${p} = ${x}.`}`, { v: scale(...t(n + d), p, "e", ...t(n), d * x + p) });
		}]
	},
	{
		id: "zencirceki",
		title: "Çəki zənciri",
		see: "{ceki_uy0_e_hp0_hp0} {ceki_hp0_e_cr0_cr0_cr0}",
		tip: "Bir ulduz 2 ürəkdir, bir ürək 3 dairədir. Deməli bir ulduz 2 · 3 = 6 dairədir. Zəncirlə get, halqa ötürmə!",
		make: (k) => [() => {
			const [a, b, c] = things(k, 3), m = k.int(2, 3), n = k.int(2, 4), t = k.int(1, 3);
			return k.n(`${t} dənə ${low(a)} neçə ${low(c)} ilə tarazlaşar?`, t * m * n, `Bir ${low(a)}: ${m} · ${n} = ${m * n} ${low(c)}.${t > 1 ? ` ${t} dənəsi: ${t} · ${m * n} = ${t * m * n}.` : ""}`, { v: `${scale(a, "e", ...Array(m).fill(b))} ${scale(b, "e", ...Array(n).fill(c))}` });
		}]
	},
	{
		id: "ikisirr",
		title: "İki sirli çəki",
		see: "{ceki_cr0_e_sb0_4} {ceki_cr0_sb0_e_14}",
		tip: "Dairə kvadratdan 4 kq ağırdır, birlikdə 14 kq-dırlar. Artıq 4 kq-ı götür: 10 qalır, bu iki kvadratdır. Kvadrat 5, dairə 9 kq-dır.",
		make: (k) => [() => {
			const [a, b] = things(k, 2), y = k.int(2, 12), d = k.int(1, 9), big = k.flip();
			return k.n(`${cap(named(big ? a : b))} neçə kiloqramdır?`, big ? y + d : y, `${2 * y + d} − ${d} = ${2 * y}, ${2 * y} : 2 = ${y}. ${cap(low(b))} ${y}, ${low(a)} ${y + d} kq.`, { v: `${scale(a, "e", b, d)} ${scale(a, b, "e", 2 * y + d)}` });
		}]
	},
	{
		id: "sikke",
		title: "Saxta sikkə",
		see: "{ceki_1_h_2}",
		tip: "Saxta sikkə yüngüldür, ona görə onun olduğu tərəf qalxır. Tərəzi düzdürsə, bu sikkələrin hamısı əsldir, saxta kənardadır!",
		make: (k) => [() => {
			const n = [
				1,
				2,
				3,
				4,
				5,
				6
			], fake = k.int(1, 6), v = until(() => {
				const w = [some(k, n, 4), some(k, n, 4)].map((x) => x.indexOf(fake) >= 0 && x.indexOf(fake) < 2 ? [...x.slice(2), ...x.slice(0, 2)] : x), ok = (f) => w.every((x) => {
					const [l, r] = [x.slice(0, 2), x.slice(2)];
					return x.includes(fake) ? r.includes(f) && !l.includes(f) : !x.includes(f);
				});
				return n.filter(ok).length === 1 && w;
			});
			return k.c("6 sikkədən biri saxtadır və yüngüldür. İki çəkiyə bax: saxta hansıdır?", `${nTh(fake)} sikkə`, some(k, n.filter((x) => x !== fake), 3).map((x) => `${nTh(x)} sikkə`), `Yüngül tərəfdə olan və ya heç çəkilməyən sikkələri tut. Hər iki çəkiyə yalnız ${nTh(fake)} uyğundur.`, { v: v.map((x) => scale(...x.slice(0, 2), x.includes(fake) ? "h" : "e", ...x.slice(2))).join(" ") });
		}, () => {
			const stones = [
				1,
				2,
				4,
				8,
				16
			], t = k.int(5, 30), mine = [...stones].reverse().filter((s) => t & s), say = (x) => [...stones].reverse().filter((s) => x & s).join(" + ");
			return k.c(`Hər daşdan yalnız biri var: 1, 2, 4, 8 və 16 kq. ${t} kq-lıq yükü hansı daşlarla çəkmək olar?`, say(t), some(k, [
				t - 2,
				t - 1,
				t + 1,
				t ^ 4,
				t ^ 8
			].filter((x) => x > 0 && x < 32 && x !== t), 3).map(say), `${mine.join(" + ")} = ${t}.`, { v: "⚖️" });
		}]
	},
	{
		id: "boyukterezi",
		title: "Üç sirli fiqur",
		see: "{ceki_sb0_e_cr0_cr0} {ceki_ty0_e_sb0_cr0} {ceki_cr0_ty0_e_16}",
		tip: "Hər şeyi dairə ilə yaz: kvadrat 2 dairə, üçbucaq 3 dairədir. Dairə və üçbucaq 4 dairə edir, bu 16 kq-dır. Dairə 4 kq-dır!",
		make: (k) => [() => {
			const [a, b, c] = things(k, 3), x = k.int(2, 9), m = k.int(2, 3), j = k.int(1, 2), T = m + j, last = k.int(0, 2), total = (1 + T) * x, t = (n) => Array(n).fill(a), ans = [
				x,
				m * x,
				T * x
			][last];
			return k.n(`${cap(named([
				a,
				b,
				c
			][last]))} neçə kiloqramdır?`, ans, `${cap(low(b))} ${m}, ${low(c)} ${T} dənə ${low(a)} qədərdir. ${1 + T} dənə ${low(a)} ${total} kq-dır, biri ${x} kq.${last ? ` Cavab: ${last === 1 ? m : T} · ${x} = ${ans}.` : ""}`, { v: `${scale(b, "e", ...t(m))} ${scale(c, "e", b, ...t(j))} ${scale(a, c, "e", total)}` });
		}]
	}
];
/** Towers that never hide each other: heights do not grow towards the front */
var towers = (k, rows, cols, max, least) => until(() => {
	const h = [];
	for (let y = 0; y < rows; y++) {
		h.push([]);
		for (let x = 0; x < cols; x++) h[y].push(k.int(0, Math.min(max, y ? h[y - 1][x] : max, x ? h[y][x - 1] : max)));
	}
	const l = h.flat();
	return h[0][0] === max && l.filter(Boolean).length >= least && new Set(l).size > 1 && h;
});
var cubes = (h) => `{kublar_${h.map((r) => r.join("")).join("_")}}`;
var plan = (h) => `{kv_${h[0].length}_${h.map((r) => r.join("")).join("")}}`;
var CELLS = [..."abcde"].flatMap((c) => [
	1,
	2,
	3,
	4,
	5
].map((y) => c + y));
var steps = (a, b) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(Number(a[1]) - Number(b[1]));
/** All ways to fill a 4 × 4 square with every number once in each row and column */
var LATIN = (() => {
	const rows = [];
	for (const a of "1234") for (const b of "1234") for (const c of "1234") for (const d of "1234") if ((/* @__PURE__ */ new Set([
		a,
		b,
		c,
		d
	])).size === 4) rows.push(a + b + c + d);
	const fits = (x, y) => [...x].every((c, i) => c !== y[i]), out = [];
	for (const a of rows) for (const b of rows) if (fits(a, b)) {
		for (const c of rows) if (fits(a, c) && fits(b, c)) {
			for (const d of rows) if (fits(a, d) && fits(b, d) && fits(c, d)) out.push(a + b + c + d);
		}
	}
	return out;
})();
var CUBES = [
	{
		id: "kubsay",
		title: "Kubları say",
		see: "{kublar_22_10}",
		tip: "Kubları qüllə-qüllə say. Arxada iki qüllə var, hər biri 2 kub. Öndə bir kub. Cəmi 2 + 2 + 1 = 5. Üst kubun altında da kub var, unutma!",
		make: (k) => [() => {
			const h = towers(k, 2, k.int(2, 3), k.int(2, 3), 3), l = h.flat().filter(Boolean);
			return k.n("Burada cəmi neçə kub var?", sumOf(l), `Qüllələr: ${l.join(" + ")} = ${sumOf(l)}.`, { v: cubes(h) });
		}]
	},
	{
		id: "gizlikub",
		title: "Gizlənən kublar",
		see: "{kublar_321_210_100}",
		tip: "Hündür qüllələrin altındakı kublar görünmür. Hər qüllənin üstünə bax və hündürlüyünü tap: 3 + 2 + 1 + 2 + 1 + 1 = 10.",
		make: (k) => [() => {
			const h = towers(k, 3, 3, 3, 5), l = h.flat().filter(Boolean);
			return k.n("Gizli kubları da say. Cəmi neçə kub var?", sumOf(l), `Qüllələrin hündürlüyü: ${l.join(" + ")} = ${sumOf(l)}.`, { v: cubes(h) });
		}]
	},
	{
		id: "xerite",
		title: "Xəritədə axtarış",
		see: "{xerite_b2_uy0_d4_hr0}",
		tip: "Əvvəl aşağıdakı hərfi, sonra soldakı ədədi oxu. Ulduz B2 xanasında, ürək D4 xanasındadır.",
		make: (k) => [() => {
			const t = things(k, 4), c = some(k, CELLS, 4), i = k.int(0, 3), v = `{xerite_${t.map((x, j) => `${c[j]}_${x}`).join("_")}}`, at = c[i].toUpperCase();
			if (k.flip()) return k.c(`${at} xanasında hansı fiqur gizlənib?`, row(t[i]), t.map((x) => row(x)), `${at[0]} sütunu ilə ${at[1]} sətri kəsişən yerə bax.`, { v });
			const swap = `${"ABCDE"[Number(at[1]) - 1]}${"ABCDE".indexOf(at[0]) + 1}`;
			return k.c(`${cap(named(t[i]))} hansı xanadadır?`, at, [swap, ...c.map((x) => x.toUpperCase())].filter((x) => x !== at).slice(0, 3), `Hərf: ${at[0]}, ədəd: ${at[1]}.`, { v });
		}]
	},
	{
		id: "robotyol",
		title: "Robotun yolu",
		see: "{xerite_b2_ap0}\n⬆️ 2, ➡️ 1",
		tip: "Robot B2 xanasındadır. İki xana yuxarı: B4. Bir xana sağa: C4. Hər addımda barmağını xəritədə gəzdir.",
		make: (k) => [() => until(() => {
			const s = k.one(CELLS), mv = Array.from({ length: k.int(3, 4) }, () => [k.int(0, 3), k.int(1, 3)]), way = [s];
			for (const [i, d] of mv) {
				const [x, y] = ["abcde".indexOf(way.at(-1)[0]) + [
					0,
					1,
					0,
					-1
				][i] * d, Number(way.at(-1)[1]) + [
					1,
					0,
					-1,
					0
				][i] * d];
				if (x < 0 || x > 4 || y < 1 || y > 5) return;
				way.push("abcde"[x] + y);
			}
			if (mv.some((m, i) => i && m[0] % 2 === mv[i - 1][0] % 2) || new Set(way).size < way.length) return;
			const end = way.at(-1), near = CELLS.filter((c) => c !== end && steps(c, end) <= 2);
			return k.c("Robot ulduzdan yola çıxır. Hansı xanaya çatacaq?", end.toUpperCase(), some(k, near, 3).map((x) => x.toUpperCase()), `Yol: ${way.map((x) => x.toUpperCase()).join(" → ")}.`, { v: `{xerite_${s}_uy0}\n🤖 ${mv.map(([i, d]) => `${[
				"⬆️",
				"➡️",
				"⬇️",
				"⬅️"
			][i]} ${d}`).join(", ")}` });
		})]
	},
	{
		id: "plan",
		title: "Quş baxışı",
		see: "{kublar_32_10} → {kv_2_3210}",
		tip: "Quş yuxarıdan yalnız xanalar görür. Planda hər xanada qüllənin hündürlüyü yazılır. Qüllələrin sayını və hündürlüyünü bir-bir tutuşdur.",
		make: (k) => [() => until(() => {
			const h = towers(k, 2, k.int(2, 3), 3, 3), key = (x) => [...x.flat()].sort().join(""), bad = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7
			].map(() => {
				const c = h.map((r) => [...r]), y = k.int(0, 1), x = k.int(0, h[0].length - 1);
				c[y][x] = Math.max(0, Math.min(4, c[y][x] + k.one([-1, 1])));
				return c;
			}), seen = /* @__PURE__ */ new Set([key(h)]), w = bad.filter((b) => !seen.has(key(b)) && seen.add(key(b)));
			return w.length > 2 && k.c("Bu tikilinin planı hansıdır? Ədəd qüllənin hündürlüyüdür.", plan(h), w.slice(0, 3).map(plan), `Qüllələr arxadan önə: ${h.map((r) => r.join(", ")).join("; ")}. Boş xanada kub yoxdur.`, { v: cubes(h) });
		})]
	},
	{
		id: "tamamla",
		title: "Böyük kubu tamamla",
		see: "{kublar_22_21}",
		tip: "2 · 2 · 2 ölçülü kubda 8 kiçik kub olur. Burada 7 kub var. Çatışmayan: 8 − 7 = 1.",
		make: (k) => [() => {
			const [r, c, z] = k.one([
				[
					2,
					2,
					2
				],
				[
					2,
					3,
					2
				],
				[
					3,
					3,
					2
				],
				[
					2,
					2,
					3
				],
				[
					2,
					3,
					3
				],
				[
					3,
					3,
					3
				]
			]), h = towers(k, r, c, z, r * c - 1), s = sumOf(h.flat()), v = r * c * z;
			return k.n(`Bu tikilini eni ${c}, uzunluğu ${r}, hündürlüyü ${z} kub olan tam qutuya çevir. Neçə kub çatmır?`, v - s, `Tam qutu: ${r} · ${c} · ${z} = ${v}. İndi ${s} kub var. ${v} − ${s} = ${v - s}.`, { v: cubes(h) });
		}]
	},
	{
		id: "zer",
		title: "Zərin sirri",
		see: "{zer_5} ⬇️ {zer_2}",
		tip: "Zərin sirri budur: qarşı-qarşıya duran üzlərin cəmi həmişə 7-dir. Üstdə 5 görünürsə, altda 2 var.",
		make: (k) => [() => {
			const d = Array.from({ length: k.int(2, 3) }, () => k.int(1, 6)), s = sumOf(d);
			return k.n("Zərlərin altındakı xalların cəmi neçədir?", d.length * 7 - s, `Altda: ${d.map((x) => 7 - x).join(" + ")} = ${d.length * 7 - s}.`, { v: d.map((x) => `{zer_${x}}`).join(" ") });
		}, () => {
			const t = k.int(1, 6), n = k.int(2, 3);
			return k.n(`${n} zər üst-üstə qoyulub. Ən üstdə ${t} xal görünür. Zərlərin gizli qalan üst və alt üzlərindəki xalların cəmi neçədir?`, 7 * n - t, `${n} zərin üst və alt üzləri cəmi ${n} · 7 = ${7 * n}. Görünən ${t} xalı çıx: ${7 * n - t}.`, { v: `{zer_${t}}` });
		}]
	},
	{
		id: "enqisa",
		title: "Ən qısa yol",
		see: "{xerite_a1_uy0_c4_hr0}",
		tip: "Xəritədə yalnız yan və yuxarı-aşağı gedirik, çəpinə yox. Ulduzdan ürəyə 2 xana sağa, 3 xana yuxarı: cəmi 5 addım.",
		make: (k) => [() => {
			const [a, b, c] = until(() => {
				const l = some(k, CELLS, 3);
				return steps(l[0], l[1]) > 1 && steps(l[1], l[2]) > 1 && l;
			}), x = steps(a, b), y = steps(b, c);
			return k.n("Ulduzdan çıx, əvvəl ürəyə, sonra romba get. Ən azı neçə addım lazımdır? Çəpinə getmək olmaz.", x + y, `Ürəyə ${x}, sonra romba ${y} addım: ${x} + ${y} = ${x + y}.`, { v: `{xerite_${a}_uy0_${b}_hr0_${c}_db0}` });
		}]
	},
	{
		id: "kvadrat",
		title: "Rəngli sudoku",
		see: "{kv_4_1234341221434321}",
		tip: "Hər sətirdə və hər sütunda 1, 2, 3, 4 yalnız bir dəfə yazılır. Üç ədədi məlum olan sətir və ya sütundan başla.",
		make: (k) => [() => until(() => {
			const full = k.one(LATIN), at = k.int(0, 15), gaps = new Set(some(k, Array.from({ length: 16 }, (_, i) => i), 8));
			gaps.add(at);
			const shown = [...full].map((c, i) => i === at ? "q" : gaps.has(i) ? "0" : c), fit = LATIN.filter((l) => shown.every((c, i) => c === "q" || c === "0" || c === l[i]));
			const around = new Set([...full].filter((_, i) => i !== at && !gaps.has(i) && (i % 4 === at % 4 || Math.floor(i / 4) === Math.floor(at / 4))));
			return new Set(fit.map((l) => l[at])).size === 1 && around.size < 3 && k.c("Hər sətirdə və sütunda 1, 2, 3, 4 bir dəfə olmalıdır. Sual xanasında hansı ədəd var?", full[at], [
				"1",
				"2",
				"3",
				"4"
			], `Tam kvadrat: ${[
				0,
				4,
				8,
				12
			].map((i) => full.slice(i, i + 4)).join(", ")}.`, { v: `{kv_4_${shown.join("")}}` });
		})]
	},
	{
		id: "piramida",
		title: "Ədəd piramidası",
		see: "{daslar_21_12_9_5_7_2}",
		tip: "Hər daş altındakı iki daşın cəmidir: 5 + 7 = 12, 7 + 2 = 9, 12 + 9 = 21. Aşağı düşəndə isə çıxırıq: 12 − 5 = 7.",
		make: (k) => [() => {
			const [c, d, e] = [
				k.int(2, 15),
				k.int(2, 15),
				k.int(2, 15)
			], a = c + d, b = d + e, t = a + b;
			const [cells, ans, why] = k.one([
				[
					[
						"q",
						0,
						0,
						c,
						d,
						e
					],
					t,
					`${c} + ${d} = ${a}, ${d} + ${e} = ${b}, ${a} + ${b} = ${t}`
				],
				[
					[
						"q",
						a,
						0,
						c,
						0,
						e
					],
					t,
					`${a} − ${c} = ${d}, ${d} + ${e} = ${b}, ${a} + ${b} = ${t}`
				],
				[
					[
						t,
						a,
						0,
						c,
						0,
						"q"
					],
					e,
					`${t} − ${a} = ${b}, ${a} − ${c} = ${d}, ${b} − ${d} = ${e}`
				],
				[
					[
						t,
						0,
						b,
						"q",
						0,
						e
					],
					c,
					`${t} − ${b} = ${a}, ${b} − ${e} = ${d}, ${a} − ${d} = ${c}`
				],
				[
					[
						t,
						0,
						0,
						c,
						"q",
						e
					],
					d,
					`Ortadakı daş iki dəfə sayılır: ${t} − ${c} − ${e} = ${2 * d}, ${2 * d} : 2 = ${d}`
				]
			]);
			return k.n("Hər daş altındakı iki daşın cəmidir. Sual işarəsinin yerində nə olmalıdır?", ans, `${why}.`, { v: `{daslar_${cells.join("_")}}` });
		}]
	}
];
var JUMBLE = [
	["heyvan", [
		"balıq",
		"inək",
		"qoyun",
		"keçi",
		"ilan",
		"siçan",
		"dovşan",
		"ördək",
		"toyuq",
		"ayı",
		"şir"
	]],
	["meyvə", [
		"armud",
		"gilas",
		"heyva",
		"ərik",
		"limon",
		"nar"
	]],
	["məktəb", [
		"kitab",
		"lövhə",
		"məktub",
		"sinif",
		"dəftər",
		"qələm"
	]]
];
var HIDDEN = [
	["kitabxana", "kitab"],
	["qaranquş", "quş"],
	["gündüz", "düz"],
	["yaylaq", "yay"],
	["qarpız", "qar"],
	["almaz", "alma"],
	["qazan", "qaz"],
	["qışlaq", "qış"],
	["çaydan", "çay"],
	["daşqın", "daş"],
	["atlas", "at"],
	["balqabaq", "bal"],
	["dəmiryolu", "yol"],
	["narıncı", "nar"]
];
var SWAP = [
	[
		"qar",
		"suda üzən, uzunboyun quş",
		"qaz",
		"dar"
	],
	[
		"daş",
		"gözün üstündə olur",
		"qaş",
		"yaş"
	],
	[
		"gül",
		"oddan sonra qalır",
		"kül",
		"göl"
	],
	[
		"buz",
		"yeməyə dad verir",
		"duz",
		"bız"
	],
	[
		"top",
		"balıqçı onunla balıq tutur",
		"tor",
		"toz"
	],
	[
		"nar",
		"qışda göydən yağır",
		"qar",
		"dar"
	],
	[
		"fil",
		"ağzımızın içindədir",
		"dil",
		"pil"
	],
	[
		"at",
		"inək onu yeyir",
		"ot",
		"ad"
	],
	[
		"qız",
		"ən soyuq fəsildir",
		"qış",
		"qıf"
	],
	[
		"bal",
		"bağban onunla torpaq qazır",
		"bel",
		"bol"
	],
	[
		"kol",
		"bədən üzvüdür, əl onun ucundadır",
		"qol",
		"yol"
	],
	[
		"diz",
		"əyri sözünün əksidir",
		"düz",
		"duz"
	]
];
var RIDDLES = [
	[
		"Yerə düşür, səsi çıxmır. Ağdır, amma pambıq deyil. İsti görəndə ağlayır.",
		"Qar",
		"Daş",
		"Yarpaq",
		"Qar isti olanda əriyib su olur."
	],
	[
		"Dili yoxdur, amma hamıya nağıl danışır.",
		"Kitab",
		"Radio",
		"Tutuquşu",
		"Kitabda nağıllar yazılıb."
	],
	[
		"Dişləri çoxdur, heç nə yemir. Saçlarla dostdur.",
		"Daraq",
		"Mişar",
		"Timsah",
		"Darağın dişləri ilə saç darayırıq."
	],
	[
		"İki əli var, barmağı yoxdur. Gecə-gündüz gedir, yerindən tərpənmir.",
		"Saat",
		"Robot",
		"Çay",
		"Saatın əlləri əqrəblərdir."
	],
	[
		"Mən gedirəm, o da gedir. Dayanıram, dayanır. Qaranlıqda isə itir.",
		"Kölgə",
		"Velosiped",
		"Qatar",
		"Kölgə üçün işıq lazımdır."
	],
	[
		"Nə qədər çox götürsən, o qədər böyüyür.",
		"Çuxur",
		"Alma səbəti",
		"Xəmir",
		"Çuxurdan torpaq götürdükcə o böyüyür."
	],
	[
		"Üstündə şəhər var, ev yoxdur. Dəniz var, su yoxdur.",
		"Xəritə",
		"Ada",
		"Akvarium",
		"Xəritədə şəhərlər və dənizlər çəkilib."
	],
	[
		"Səndədir, amma onu başqaları səndən çox işlədir.",
		"Adın",
		"Burnun",
		"Çantan",
		"Adını ən çox başqaları deyir."
	],
	[
		"Qanadı var, quş deyil. Yaz gələndə gülləri gəzir, əvvəllər isə sürünürdü.",
		"Kəpənək",
		"Təyyarə",
		"Külək",
		"Kəpənək əvvəl tırtıl olur."
	],
	[
		"Yaş olduqca səni qurudur.",
		"Dəsmal",
		"Çətir",
		"Yağış",
		"Dəsmal suyu özünə çəkir."
	],
	[
		"Evi belindədir, heç yerə tələsmir.",
		"Tısbağa",
		"Dovşan",
		"Quş",
		"Tısbağa çanağını özü ilə gəzdirir."
	],
	[
		"Boynu var, başı yoxdur. İçi doludur, ağzı bağlıdır.",
		"Butulka",
		"Zürafə",
		"Çanta",
		"Butulkanın boğazına boyun deyirik."
	]
];
var SYLLABLES = [
	"kə-pə-nək",
	"te-le-fon",
	"kom-pü-ter",
	"ve-lo-si-ped",
	"qa-ran-quş",
	"gü-nə-ba-xan",
	"ba-dım-can",
	"mü-əl-lim",
	"təy-ya-rə",
	"xə-ri-tə",
	"ki-tab-xa-na",
	"A-zər-bay-can",
	"çi-yə-lək",
	"o-yun-caq",
	"də-niz-çi",
	"po-mi-dor"
];
var BACK = [
	"balıq",
	"qələm",
	"dəniz",
	"günəş",
	"çanta",
	"robot",
	"limon",
	"zürafə",
	"bulud",
	"pəncərə",
	"armud",
	"meydan",
	"çiçək",
	"dəftər"
];
var BOTH_WAYS = [
	"ana",
	"ata",
	"səs",
	"kök",
	"qabaq",
	"kəpək",
	"küçük",
	"qazaq",
	"kələk"
];
var ONE_WAY = [
	"baba",
	"nənə",
	"alma",
	"anar",
	"kitab",
	"papaq",
	"çörək",
	"kömək",
	"qapaq",
	"bəbək",
	"kürək",
	"çiçək"
];
var SHELF = [
	"alma",
	"armud",
	"ayı",
	"bal",
	"balıq",
	"bulud",
	"cücə",
	"çanta",
	"çiçək",
	"dəniz",
	"dovşan",
	"ev",
	"əl",
	"fil",
	"gül",
	"günəş",
	"heyva",
	"xoruz",
	"inək",
	"it",
	"kitab",
	"kölgə",
	"qar",
	"qələm",
	"limon",
	"lalə",
	"maşın",
	"nar",
	"ox",
	"ördək",
	"pişik",
	"robot",
	"saat",
	"siçan",
	"şir",
	"top",
	"toyuq",
	"ulduz",
	"üzüm",
	"vağzal",
	"yarpaq",
	"zürafə"
];
var place = (w) => [...up(w)].map((c) => String(ABC.indexOf(c)).padStart(2, "0")).join("");
var byABC = (l) => [...l].sort((a, b) => place(a) < place(b) ? -1 : 1);
var HALVES$1 = [
	["kitab", "xana"],
	["ayaq", "qabı"],
	["bal", "qabaq"],
	["günə", "baxan"],
	["qaran", "quş"],
	["dəmir", "yolu"],
	["ağac", "dələn"],
	["tıs", "bağa"]
];
var mix = (k, w) => until(() => {
	const s = up(k.r.shuffle([...w]).join(""));
	return s !== up(w) && s;
});
var LOGIC_2 = [
	["Şifrələr və KLM 🔐", CIPHERS],
	["Fakt, yoxsa rəy? 💬", ARGUE],
	["Tərəzilər ⚖️", SCALES],
	["Kublar və şəbəkələr 🧊", CUBES],
	["Söz tapmacaları 🔤", [
		{
			id: "anaqram",
			title: "Qarışıq hərflər",
			see: "Q I L A B → BALIQ",
			tip: "Əvvəl saitləri tap: A, I. Söz çox vaxt samitlə başlayır. Bir neçə başlanğıc sına: QA..., LA..., BA... BALIQ!",
			make: (k) => [() => {
				const [kind, words] = k.one(JUMBLE.slice(0, 2)), w = k.one(words);
				return k.o(`Hərfləri düz, ${kind} adı alınsın.`, [...up(w)], `Bu, ${w} sözüdür.`);
			}]
		},
		{
			id: "gizlisoz",
			title: "Söz içində söz",
			see: "QARPIZ → QAR",
			tip: "Uzun sözü hissə-hissə oxu. QARPIZ sözünün əvvəlində QAR gizlənib. Bəzən gizli söz ortada və ya axırda olur.",
			make: (k) => [() => {
				const [w, h] = k.one(HIDDEN), bad = [...new Set(HIDDEN.map((x) => x[1]))].filter((x) => !w.includes(x));
				return k.c(`"${cap(w)}" sözünün içində hansı söz gizlənib?`, h, some(k, bad, 3), `${up(w).replace(up(h), ` ${up(h)} `).trim()}: burada "${h}" var.`, { v: "🔍" });
			}]
		},
		{
			id: "birherf",
			title: "Bir hərfi dəyiş",
			see: "QAR → QAZ",
			tip: "Yalnız bir hərf dəyişir, qalanları yerində qalır. Hər hərfin yerinə başqasını sına və ipucuna uyğun sözü tap.",
			make: (k) => [from1(k, SWAP, ([w, clue, a, b]) => k.c(`"${up(w)}" sözündə bir hərfi dəyiş. İpucu: ${clue}.`, a, [b, ...some(k, SWAP.map((x) => x[2]).filter((x) => x !== a && x !== b), 2)], `${up(w)} → ${up(a)}.`, { v: up(w) }))]
		},
		{
			id: "tapmaca",
			title: "Tapmacalar",
			see: "❓ 🤔 💡",
			tip: "Tapmacadakı sözləri həmişə hərfi mənada anlama! Saatın \"əli\" əqrəbdir, darağın \"dişi\" var. Cavabı tapmacanın hər cümləsi ilə yoxla.",
			make: (k) => [from1(k, RIDDLES, ([q, a, b, c, e]) => k.c(q, a, [b, c], e, { v: "🤔" }))]
		},
		{
			id: "heca",
			title: "Heca qatarı",
			see: "nək + kə + pə → kəpənək",
			tip: "Hecaları pıçıldaya-pıçıldaya müxtəlif sıra ilə de. Tanış söz eşidəndə dayan!",
			make: (k) => [() => {
				const w = k.one(SYLLABLES).split("-");
				return k.o("Hecaları düz, söz alınsın.", w, `Söz: ${w.join("")}.`);
			}]
		},
		{
			id: "gizliheyvan",
			title: "Heyvan hansıdır?",
			see: "NƏKİ → İNƏK",
			tip: "Hər qarışıq sözü aç. Biri heyvandır, qalanları başqa şeydir. Qısa sözlərdən başla.",
			make: (k) => [() => {
				const g = k.int(0, 1), all = [k.one(JUMBLE[g][1]), ...some(k, [...JUMBLE[1 - g][1], ...JUMBLE[2][1]].filter((x) => x !== "sinif"), 3)].map((w) => [w, mix(k, w)]);
				return k.c(`Hansı qarışıq sözdə ${JUMBLE[g][0]} adı gizlənib?`, all[0][1], all.slice(1).map((x) => x[1]), `${all.map(([w, m]) => `${m} → ${w}`).join(", ")}.`, { v: g ? "🍎" : "🐾" });
			}]
		},
		{
			id: "tersine",
			title: "Tərsinə oxu",
			see: "QILAB ← BALIQ",
			tip: "Axırıncı hərfdən başla və geriyə oxu. Bəzi sözlər isə hər iki tərəfdən eyni oxunur: ANA, KÖK, QABAQ.",
			make: (k) => [() => {
				const w = k.one(BACK), rev = [...up(w)].reverse().join(""), swap = (i) => {
					const c = [...rev];
					[c[i], c[i + 1]] = [c[i + 1], c[i]];
					return c.join("");
				};
				return k.c(`"${up(w)}" sözünün tərsinə yazılışı hansıdır?`, rev, [
					swap(0),
					swap(1),
					swap(2),
					swap(rev.length - 2)
				].filter((x, i, l) => x !== rev && l.indexOf(x) === i).slice(0, 3), `${[...up(w)].join(" ")} → ${[...rev].join(" ")}.`, { v: "⬅️" });
			}, () => {
				const w = k.one(BOTH_WAYS);
				return k.c("Hansı söz tərsinə də eyni oxunur?", w, some(k, ONE_WAY.filter((x) => x !== [...x].reverse().join("")), 3), `${[...up(w)].join(" ")}: hər iki tərəfdən eynidir.`, { v: "↔️" });
			}]
		},
		{
			id: "luget",
			title: "Lüğət ustası",
			see: "alma, armud, ayı",
			tip: "Lüğətdə sözlər əlifba sırası ilə düzülür. Birinci hərflər eynidirsə, ikinciyə bax: alma və armud. L hərfi R-dən əvvəldir, deməli alma öndədir.",
			make: (k) => [() => {
				const w = byABC(until(() => {
					const l = some(k, SHELF, 4), f = new Set(l.map((x) => x[0]));
					return f.size < 4 && f.size > 1 && l;
				}));
				return k.o("Sözləri lüğətdəki kimi, əlifba sırası ilə düz.", w, `Düzgün sıra: ${w.join(", ")}.`);
			}]
		},
		{
			id: "yarim",
			title: "Söz yarımları",
			see: "kitab + xana",
			tip: "Bəzi sözlər iki hissədən düzəlib. Hissələri bir-birinə yaxınlaşdır və səslə oxu: hansı cüt tanış söz verir?",
			make: (k) => [() => {
				const l = some(k, HALVES$1, 4);
				return k.m("Yarımları birləşdir, sözlər alınsın.", l, `Sözlər: ${l.map((x) => x.join("")).join(", ")}.`);
			}]
		},
		{
			id: "sozdetektiv",
			title: "Söz detektivi",
			see: "Qələm, Ayı, Robot → QAR",
			tip: "Hər sözdən yalnız bir hərf götürürük. Sualda deyilir: birinci, ikinci, yoxsa axırıncı. Hərfləri sıra ilə yaz və oxu.",
			make: (k) => [() => until(() => {
				const l = k.one(FAMILIES), w = k.one(l), at = k.int(0, 2), pick = (x) => at === 2 ? x.at(-1) : x[at], used = [];
				for (const c of w) {
					const f = [...SHELF, ...BACK].filter((x) => pick(x) === c && !used.includes(x));
					if (!f.length) return;
					used.push(k.one(f));
				}
				return k.c(`Hər sözün ${[
					"birinci",
					"ikinci",
					"axırıncı"
				][at]} hərfini götür. Hansı söz alınır?`, w, l, `Hərflər: ${[...up(w)].join(", ")}. Söz: ${w}.`, { v: used.join(", ") });
			})]
		}
	]]
];
// src/content/grade-3/mentiq.ts
/** Ten topics of ten logic tests, from easier to harder. There is no school book for this subject: the puzzles are our own. */
var LOGIC = [...LOGIC_1, ...LOGIC_2];
var mentiq = {
	id: "mentiq",
	name: "Məntiq",
	about: "Tapmacalar, şifrələr və ağıllı düşüncə",
	topics: LOGIC.map(([title, levels]) => ({
		title,
		lessons: levels.map(lessonOf)
	}))
};
var LOGIC_QUESTIONS = Object.fromEntries(LOGIC.flatMap(([, levels]) => levels.map((l) => [`men-3-${l.id}`, questionsOf(l)])));
// src/content/grade-3/musiqi.ts
var lesson$2 = lessonsOfSubject("mus");
/** Card with a short tune of our own to listen to */
var heard = (tune, c) => ({
	...c,
	tune
});
var withBars = (c) => ({
	...c,
	bars: true
});
/** Tunes used in both the lessons and the exercises */
var TUNES = {
	march: "100: k t k t k t*.5 t*.5 k*2",
	dance: "190: k t t k t t k t t k*2",
	A: "metal 150: c e g e c e g*2",
	B: "metal 150 p: a4 g f d a4 g f*2",
	C: "metal 150: c5 b c5 b c5 g e*2",
	happy: "metal 130: c e g c5 g e c*2",
	sad: "nefes 80: a3 c e a e c a3*2",
	up: "metal 160: c d e f g a b c5*2",
	down: "metal 160: c5 b a g f e d c*2",
	low: "kaman 80 f: c2 d2 c2 g2 c2*2",
	high: "nefes 170: c6 d6 e6 d6 c6 e6 g6*2"
};
var [A, B, C] = [
	TUNES.A,
	TUNES.B,
	TUNES.C
].map((t) => t.split(": ")[1]);
var FORMS = {
	A: `metal 150: ${A}`,
	AB: `metal 150: ${A} - ${B}`,
	ABA: `metal 150: ${A} - ${B} - ${A}`,
	ABACA: `metal 170: ${A} - ${B} - ${A} - ${C} - ${A}`
};
/** Musiqi lessons by unit of the school book. The explanations and tunes are our own; byBook puts them in the order of the book. */
var MUSIC = {
	"Bayram musiqisi": [
		lesson$2("sulh", "Sülhün carçıları", "Mahnı da sülhə çağırır", card("Sülh Günü", "🕊️ 21 sentyabr", "21 sentyabr Beynəlxalq Sülh Günüdür. Sülh dinclik və dostluq deməkdir. Carçı isə xəbəri hamıya çatdıran adamdır."), card("Sülh mahnıları", "☀️ 🎶 🌍", "Bəstəkarlar sülh haqqında çoxlu mahnı yazıblar. Arkadi Ostrovskinin “Qoy həmişə günəş olsun!” mahnısında uşaq arzu edir ki, günəş, səma və anası həmişə olsun."), card("Mahnını təqdim edək", "ad → müəllif → əhval → fikir", "Mahnının adını de. Musiqisini və sözlərini kimin yazdığını söylə. Sonra onun əhvalını və səndə yaratdığı hissi danış.")),
		lesson$2("muellim", "Əziz müəllim", "Məktəb mahnıları və dirijor", card("Müəllimlər Günü", "💐 5 oktyabr", "5 oktyabr Beynəlxalq Müəllimlər Günüdür. Həmin gün müəllimlərə gül, şeir və mahnı bağışlayırıq."), card("Mahnının xarakteri", "şən · lirik · təntənəli", "Məktəb haqqında mahnılar fərqli olur. Biri tənəffüs kimi şəndir, biri təşəkkür kimi incə və lirikdir, biri isə bayram kimi təntənəlidir."), heard("80: k t k t k t k t", card("Dirijor kimi", "↓ bir · ↑ iki", "Dirijor əlinin hərəkəti ilə hamını bir yerdə çalmağa çağırır. İki vuruşlu ölçüdə “bir” deyəndə əl aşağı, “iki” deyəndə yuxarı gedir. Zərbləri dinlə və əlinlə göstər!"))),
		lesson$2("musteqil", "Müstəqil Azərbaycan", "Vətən mahnıları", card("Müstəqilliyin Bərpası Günü", "{flag} 18 oktyabr", "18 oktyabr Müstəqilliyin Bərpası Günüdür. Müstəqil ölkə öz işlərinə özü qərar verir. Bu sevinci şair və bəstəkarlar mahnılarda da deyirlər."), heard(`metal 150: ${A} - ${C} - ${B} - ${C}`, card("Bənd və nəqərat", "1-ci bənd → nəqərat → 2-ci bənd → nəqərat", "Mahnının bəndlərində sözlər dəyişir. Nəqərat isə hər bənddən sonra eyni cür qayıdır, ona görə tez yadda qalır.")), card("“Azərbaycanım” və Xarıbülbül", "🎤 🌺", "“Azərbaycanım” mahnısının musiqisini Rauf Hacıyev yazıb. Şuşada isə “Xarıbülbül” musiqi festivalı keçirilir. Xarıbülbül Şuşanın simvolu olan nadir çiçəkdir."))
	],
	"Mahnıların ritmik müşayiəti": [
		lesson$2("elbilir", "“El bilir ki, sən mənimsən”", "Rəqs kimi oynaq ritm", heard(TUNES.dance, card("Ritmik müşayiət", "🎤 + 👏 🥁", "Mahnı oxunanda onun ritmini əl çalmaqla, addımla və ya zərb aləti ilə göstəririk. Buna ritmik müşayiət deyilir. Ritmi dinlə və sən də əl çal!")), card("Aşıq mahnısı", "🎶 saz", "“El bilir ki, sən mənimsən” sətri Səməd Vurğunun “Azərbaycan” şeirindəndir. Bu şeirə aşıq mahnısı da qoşulub. Aşıq sazı sinəsinə basıb həm çalır, həm də oxuyur."), card("Əl çal, rəqs et", "👏 💃 👏 💃", "Bəzi mahnılar ritminə görə rəqsi xatırladır. Belə mahnıda bir dəfə əl çalıb, bir dəfə rəqs hərəkəti etmək olar. Müşayiət mahnının xarakterinə uyğun olmalıdır.")),
		lesson$2("bayraq", "“Azərbaycan bayrağı”", "Mahnı-marş", heard(TUNES.march, card("Mahnı-marş", "bir, iki, bir, iki", "Marş ritmində oxunan mahnıya mahnı-marş deyilir. Onun zərbləri aydın və bərabərdir. Dinlə və yerində addımla!")), card("Bayraq haqqında mahnı", "{flag}", "“Azərbaycan bayrağı” mahnısının musiqisini Nailə Mirməmmədli yazıb. Belə mahnını qürurla, qaməti düz tutaraq oxuyuruq."), heard("150: k t k t - k*.5 t*.5 t k*.5 t*.5 t k*2", card("Marş, yoxsa rəqs?", "🥾 və ya 💃", "Marşda zərblər bərabərdir, ayaqlar addımlamaq istəyir. Rəqsdə ritm oynaqdır, bədən fırlanmaq istəyir. Dinlə: əvvəl marş, sonra oynaq ritm səslənir."))),
		lesson$2("veten", "Vətən sağ olsun!", "Əsgər mahnıları və pauza", card("Əsgər mahnıları", "🎖️ 🥁", "Bəzi mahnılar Vətəni qoruyan igidlərdən danışır. Onlar paradda və yürüşdə səslənir. “Əsgər marşı” mahnısının musiqisini Cavanşir Quliyev bəstələyib."), heard("110: k k k - k k k -", card("Pauza", "👏 👏 👏 🤫", "Musiqidə səssizlik də lazımdır. Ona pauza deyilir. Pauzada əl çalmırıq, amma içimizdə saymağa davam edirik: bir, iki, üç, sus!")), card("Kiçik zərb orkestri", "🥁 1 2 3 4 · 🔔 2 4", "Baraban hər vuruşda, zəng isə yalnız “iki” və “dörd”də səslənə bilər. Hərə öz növbəsini gözləyəndə gözəl müşayiət alınır."))
	],
	"Musiqi forması": [
		lesson$2("forma", "Sadə musiqi formaları", "Mahnı necə qurulur?", heard(FORMS.AB, card("Bir və iki hissə", "A · A-B", "Musiqi əsərinin quruluşuna forma deyilir. Hissələri hərflərlə işarə edirik. A bir hissəli, A-B iki fərqli hissəli əsərdir. Dinlə: ikinci hissə başqa cürdür.")), heard(FORMS.ABA, card("Üç hissə", "A-B-A", "Üç hissəli formada üçüncü hissə birinciyə oxşayır, ortadakı isə fərqlənir. Elə bil evdən çıxırsan, gəzirsən və yenə evə qayıdırsan.")), heard("metal 120: c e g e c*2 - - c eb g eb c*2", card("Major və minor", "😊 major · 😔 minor", "Lad musiqinin əhvalını dəyişir. Major adətən işıqlı və şən, minor isə qəmli və fikirli səslənir. Dinlə: əvvəl major, sonra minor."))),
		lesson$2("daire", "“Musiqili dairə”", "Rondo dönüb qayıdır", heard(FORMS.ABACA, card("Rondo", "A-B-A-C-A", "Rondo sözü dairə ilə bağlıdır. Əsas hissə hər dəfə geri qayıdır. Dinlə və tanış melodiyanı hər eşidəndə əlini qaldır!")), card("Refren və epizod", "🟣 🟡 🟣 🔵 🟣", "Qayıdan hissəyə refren deyilir, o, ən azı üç dəfə səslənir. Refrenlərin arasındakı fərqli hissələr epizoddur."), card("Dairə oyunu", "🟡 🐰 🟡 🐺 🟡 🐻 🟡", "Dostlarınla dairə qurun. Refren səslənəndə “qoğal” gəzir, epizodlarda növbə ilə dovşan, canavar və ayı oynayır. Qoğal hər dəfə qayıdır, deməli, o, refrendir!")),
		lesson$2("variasiya", "Variasiya", "Eyni melodiya, yeni paltar", heard("metal 130: c c g g a a g*2 f f e e d d c*2", card("Əsas mövzu", "A", "Variasiya əsas mövzu ilə başlayır. Bu, sadə və yadda qalan melodiyadır. Burada qədim fransız xalq mahnısının melodiyası səslənir. Tanıdın?")), heard("metal 260: c d c d g a g a a b a b g*4 f g f g e f e f d e d e c*4", card("Dəyişən mövzu", "A → A₁ → A₂ → A₃", "Variasiya “dəyişiklik” deməkdir. Melodiya tanınır, amma bəzəklənir. Bu dəfə həmin mahnı daha çox və daha xırda səslərlə çalınır.")), heard("nefes 80 p: c c g g ab ab g*2 f f eb eb d d c*2", card("Nə dəyişə bilər?", "melodiya · temp · lad", "Temp, lad, ritm və ya alət dəyişəndə eyni mövzu başqa əhval alır. İndi o, asta və minorda səslənir. Motsart bu mövzuya 12 variasiya yazıb!")))
	],
	"Musiqi təəssüratları": [
		lesson$2("obraz", "Musiqidə müxtəlif obrazlar", "Səslə şəkil çəkmək", card("Musiqi obrazı", "🎶 → 🌧️ 🐻 🎅", "Musiqi sözsüz də nağıl danışa bilər. Dinləyəndə gözümüzün önünə yağış, ayı və ya Şaxta baba gəlir. Bu, musiqi obrazıdır."), heard("kaman 100 f: c2 c2 g2 c2*2 - - - c2 d2 c2*2", card("Bu kimdir?", "🐻", "Aşağı, güclü və asta səslər iri ayını xatırladır. Dinlə və ayı kimi yeri. Bəs sərçəni necə səsləndirərdin? Yuxarı və cəld səslərlə!")), card("Bəstəkarın boyaları", "melodiya · ritm · temp · lad", "Rəssam boya ilə, bəstəkar isə musiqi ifadə vasitələri ilə işləyir. Bunlar melodiya, ritm, temp, dinamika, lad, registr və tembrdir.")),
		lesson$2("bayram", "Bayram ovqatı", "Şən musiqi, şən ürək", heard(TUNES.happy, card("Bayramda musiqi", "🎉 🎶 💃", "Bayramda kimi oxuyur, kimi oynayır, kimi də dinləyir. Belə günlərdə şən, oynaq və ritmik musiqi sevilir. Musiqi əhvalımızı dəyişə bilir.")), withBars(card("Metallofon", "do re mi fa sol lya si do", "Metallofonun metal lövhələrinə çubuqla vururlar. Uzun lövhə aşağı, qısa lövhə yuxarı səs verir. Lövhələrə toxun və özün çal!")), card("Bayram rəqsləri", "💃 🕺", "“Qəşəngi” Azərbaycan xalq rəqsidir. Rəqs edəndə tempə qulaq asırıq: musiqi tezləşirsə, hərəkətimiz də tezləşir.")),
		lesson$2("gozel", "“Gözəl Vətən”", "Melodiyanın yolu", heard("metal 130: c d e f g*2 - g f e d c*2 - e e e e*2", card("Melodik xətt", "↗️ ↘️ ➡️", "Melodiya yol kimidir: yuxarı qalxır, aşağı enir və ya düz gedir. Dinlə: əvvəl qalxır, sonra enir, axırda yerində qalır.")), heard("metal 80: c c*2 - c d*2 - c e*2", card("İnterval", "do, do = 1\ndo, re = 2\ndo, mi = 3", "İki səs arasındakı məsafə intervaldır. Eyni səs prima, qonşu səs sekunda, bir səs ötürəndə isə tersiya alınır.")), withBars(card("İntervalları çal", "🎼 1 · 2 · 3", "İki dəfə “sol” çal: prima. “Fa” və “sol” çal: sekunda. “Sol” və “si” çal: tersiya. Hansı daha çox xoşuna gəldi?"))),
		lesson$2("igid", "“El igidləri ilə tanınar”", "Qəhrəmani mahnılar", card("Qəhrəmani mahnılar", "🛡️ 🎶", "Xalqımız igidləri haqqında çox qədimdən mahnı qoşur. Bu mahnılar cəsarətdən, dostluqdan və Vətən sevgisindən danışır."), card("Aşıq və Koroğlu", "🐎 saz", "Aşıqlar el məclislərində saz çalıb dastan danışırlar. “Koroğlu” dastanının qəhrəmanı özü də saz çalır, Qırat adlı ata minir."), heard("mizrab 110 f: k g3 c*2 g3 c e*2 c e g*2 g c5*2", card("İgid səsi necə olar?", "f · marş · ↗️", "Qəhrəmani musiqi çox vaxt güclü səslənir, ritmi aydındır, melodiyası yuxarı qalxır. Dinləyəndə adam qamətini düzəltmək istəyir.")))
	],
	"Musiqi alətləri": [
		lesson$2("zerb", "Zərb alətləri", "Vur, silkələ, səslənsin!", card("Necə çalınır?", "🥁 🔔", "Zərb alətlərini vuraraq və ya silkələyərək çalırıq. Nağara, qoşanağara, dəf, baraban, zəng və şaxşax belə alətlərdir. Onlar ən qədim alətlərdəndir."), heard("120: k k k k - t t t t", card("Tembr", "🥁 dum · 🔔 zınq", "Dostunu görmədən səsindən tanıyırsan. Alətin də öz səsi var, buna tembr deyilir. Tembr alətin materialından, formasından və necə vurulmasından asılıdır.")), heard("100: k t t t k t t t", card("Dörd vuruş", "↓ bir · ← iki · → üç · ↑ dörd", "Dörd vuruşlu ölçüdə dirijorun əli aşağı, içəri, kənara və yuxarı gedir. Birinci vuruş ən güclüdür. Dinlə və say!"))),
		lesson$2("nefes", "Nəfəs alətləri", "Üfür, oxusun!", card("Necə çalınır?", "🌬️ 🎶", "Nəfəs alətlərini üfürərək çalırıq. Tütək, ney, balaban və zurna milli alətlərimizdir. Fleyta və truba isə başqa xalqlarda yaranıb."), heard("nefes 90: e g a g e d e*2 - g a c5 a g*3", card("Çoban tütəyi", "🐑 🌳 🎶", "Çoban sürünü otaranda tütək çalırdı. Tütəyin deşiklərini barmaqla açıb-bağlayanda səsin yüksəkliyi dəyişir. Kompüterin səsi əsl tütəyə bir az oxşayır.")), heard("nefes 100: c3 e3 c3*2 - c e c*2 - c6 e6 c6*2", card("Üç registr", "aşağı · orta · yuxarı", "Səslər yüksəkliyinə görə üç registrə bölünür. Aşağı registrdə səslər bəm, yuxarıda zil olur. Ayının səsi aşağı, bülbülün səsi yuxarı registrdədir."))),
		lesson$2("simli", "Simli alətlər", "Kaman və mizrab", heard("kaman 80: g3 c eb d c*2 - eb d c d*3", card("Kamanla", "🎻 kamança · skripka", "Kamanı simlərin üstündə sürtəndə uzun, oxuyan səs alınır. Kamança bizim, skripka və kontrabas isə Avropa alətidir.")), heard("mizrab 150: c d eb d c d eb f g*2 f eb d c*2", card("Mizrabla", "🎸 tar · saz · gitara", "Mizrab simə toxunan kiçik lövhəcikdir. Onunla qısa və cingiltili səslər alınır. Tar, saz və gitara belə çalınır.")), heard("kaman 90: c2 g2 c2*2 - - c5 g5 c6*2", card("Böyük və kiçik", "kontrabas bəm · skripka zil", "İri kontrabas aşağı, balaca skripka yuxarı registrdə səslənir. Ona görə kontrabas ayıya, skripka isə quşa daha çox yaraşır."))),
		lesson$2("dartim", "Simli-dartımlı alətlər", "Çəng, qanun və arfa", card("Qədim alətlərimiz", "çəng · qanun", "Çəng və qanun Azərbaycanın qədim alətləridir. Çəngin simlərini barmaqla dartırlar. Qanun masanın və ya dizin üstünə qoyulur və mizrabla çalınır."), card("Arfa", "çəng ↔ arfa", "Arfa Avropa alətidir və çəngə bənzəyir, amma ondan xeyli böyükdür. İfaçı arfanı çiyninə söykəyib iki əli ilə simləri dartır."), heard("mizrab 300 p: c d e g a c5 d5 e5 g5 a5 c6*2 a5 g5 e5 d5 c5 a g e d c*3", card("Təbiətin səsi", "💧 🌊 🍃", "Bu alətlərdə səslər su damlaları kimi axır. Ona görə bəstəkarlar arfa ilə bulağı, yağışı və küləyi təsvir edirlər. Dinlə: su necə qalxıb enir?"))),
		lesson$2("alet", "Musiqi ansamblı", "Birlikdə daha gözəl", card("Ansambl nədir?", "👩‍🎤 🎻 🥁", "Birlikdə çıxış edən musiqiçilər dəstəsinə ansambl deyilir. Bu söz “birgə” deməkdir. Ansamblda hamı bir-birini dinləməlidir."), card("Kimlərdən ibarətdir?", "2 duet · 3 trio · 4 kvartet", "Ansamblda oxuyanlar, çalğıçılar və ya rəqs edənlər ola bilər. İki nəfər duet, üç nəfər trio, dörd nəfər kvartetdir. Muğam üçlüyündə tar, kamança və xanəndə olur."), card("Yallı", "🧍🧍🧍🧍", "Yallı qədim xalq rəqsimizdir. Hamı əl-ələ tutub bir sırada, eyni ritmlə addımlayır. Yallı gedənlər də bir ansambldır."))
	],
	"Kino musiqisi": [
		lesson$2("ezabli", "“Əzablı yollar” filmi", "Musiqi filmə necə kömək edir?", card("Kinoda musiqi", "🎬 + 🎶", "Musiqi filmdəki hadisəni daha təsirli edir. Qorxulu yerdə gərgin, sevincli yerdə şən musiqi səslənir. Bəzən qəhrəmanı musiqisindən tanıyırıq."), card("Filmin hekayəsi", "🍎 🐲 🤴", "Div sehrli almaları oğurlayır. Şah öz oğullarını onları tapmağa göndərir. Məlikməmməd və qardaşları çətin yoldan keçib güclü və xeyirxah olurlar."), heard("nefes 100 f: a3 c d e*2 d e g a*3", card("Tofiq Quliyev", "↗️ f 🎼", "Filmin musiqisini Tofiq Quliyev yazıb. O, çoxlu kinofilmə mahnı bəstələyib. Yola çıxan qəhrəmanlara yuxarı qalxan, güclü melodiya yaraşır. Dinlə: belə melodiyanı biz də düzəltdik."))),
		lesson$2("qerib", "“Qərib cinlər diyarında” filmi", "Vətən hər şeydən əzizdir", card("Filmin hekayəsi", "🏠 → 👺 → 🏠", "Qərib adlı gənc varlanmaq istəyir və cinlərin sarayına düşür. Orada başa düşür ki, Vətəndən əziz yer yoxdur. Axırda evinə qayıdır."), card("Arif Məlikov", "🎼 🎬", "Filmin musiqisini Arif Məlikov yazıb. O, həm də “Məhəbbət əfsanəsi” baletinin müəllifidir. Bu balet çox ölkədə göstərilib."), heard("nefes 110 p: c d e c - - - e f g e", card("Piano və forte", "p 🤫 → f 📣", "Eyni melodiya astadan səslənəndə sirli, güclü səslənəndə cəsarətli olur. Filmdə səsin gücü dəyişəndə biz də həyəcanlanırıq. Bu melodiya piano çalınır, sən onu forte oxu!"))),
		lesson$2("xalat", "“Sehrli xalat” filmi", "Musiqi ilə kosmosa", card("Filmin hekayəsi", "🧙 🚀 🏰", "Uşaqların bayramına bir sehrbaz gəlir və onlara sehrli xalat verir. Xalatın köməyi ilə uşaqlar keçmişə və gələcəyə səyahət edirlər."), heard("metal 240: c5 c5 - g5 g5 - c5 c5 - g5 g5 - e5 g5 c6*4", card("Kosmosun səsi", "🚀 ⭐ bip-bip", "Kosmosu heç kim eşitmir, amma musiqi onu təsəvvür etməyə kömək edir. Yuxarı, cingiltili və təkrarlanan səslər peykin siqnalına oxşayır.")), card("Oxşar və fərqli", "film ⭐ mahnı", "Filmin musiqisini Arif Məlikov, “Bip-bipin nəğməsi” mahnısını isə Fikrət Əmirov yazıb. Hər ikisində kosmos var, amma mahnıda sözlər də kömək edir.")),
		lesson$2("qala", "“Bir qalanın sirri” filmi", "Xeyir şərə qalib gəlir", card("Filmin hekayəsi", "🏰 💧", "Qəddar hökmdar Simnar xalqın torpağını və suyunu əlindən alıb. Bilikli Eldostu, Elşən və Mətanət birləşir və pisliyə qalib gəlirlər."), card("Rauf Hacıyev", "🎼 🎬", "Filmin musiqisini Rauf Hacıyev yazıb. Onun “Azərbaycanım” mahnısını birinci bölmədən tanıyırsan."), heard("kaman 200 f: k a2 a2 t a2 c3 k a2 a2 t d3 c3 k a2 a2 t e3 e3*2", card("Döyüş səhnəsi", "tez · f · 🥁", "Döyüşü göstərmək üçün temp sürətlənir, səs güclənir, zərblər çoxalır. Lad çox vaxt minor olur. Dinlə: ürəyin tez döyünür?")))
	],
	"Konsert zalında": [
		lesson$2("sevimli", "Sevimli Vətən", "Konsertə gedirik", card("Konsert nömrələri", "🎤 → 💃 → 🎻", "Konsertdə hər çıxış bir nömrədir. Mahnı, rəqs və çalğı bir-birinin ardınca səslənir, ona görə darıxmırsan."), card("Zalda özümüzü necə aparırıq?", "📵 🤫 👏", "Vaxtında gəlirik, telefonu səssiz edirik, sakit dinləyirik. Nömrə bitəndə isə əl çalırıq. Bu, ifaçıya “sağ ol” deməkdir."), withBars(card("Öz nömrəni hazırla", "do mi sol mi", "Metallofonda “do, mi, sol, mi” çal. Sonra başqa sıra tap. Bəyəndiyin melodiyanı yadda saxla, bu, sənin konsert nömrən olsun!"))),
		lesson$2("afisa", "Afişa", "Konsertin elanı", card("Afişa nədir?", "🎫 📅 📍", "Afişa konsert haqqında elandır. Onu konsertdən bir neçə gün əvvəl asırlar ki, hamı xəbər tutsun. Parlaq şəkil və iri yazı diqqəti çəkir."), card("Nə yazılır?", "ad · vaxt · yer · ifaçılar", "Afişada konsertin adı, günü, saatı, yeri, ifaçılar və repertuar göstərilir. Repertuar ifa olunacaq əsərlərin siyahısıdır."), heard("nefes 110: c d e*2 e f g*2 - g e c*2", card("İkisəsli oxuma", "1-ci səs + 2-ci səs", "İki dəstə eyni vaxtda fərqli səslər oxuyur: biri mahnını, o biri “la-la”nı. Melodiyanı dinlə, sən “la-la” oxu, bax, ikisəsli alındı!"))),
		lesson$2("hazirliq", "Konsertə hazırlıq", "Məşq edən bacarır", card("Repetisiya", "🔁 🎶", "Konsertdən əvvəlki məşqə repetisiya deyilir. Musiqiçilər əsəri dəfələrlə təkrar edirlər. Səhv etmək burada olar, çünki məşq bunun üçündür!"), card("Düzgün oxuyaq", "🧍 👃 😮", "Qamətini düz tut. Nəfəsi burnunla al, ağzınla yavaş-yavaş ver. Sözləri aydın de və mahnını hisslə oxu."), card("Dostuna kömək et", "👍 → 💡", "Dostunun çıxışına baxanda əvvəlcə nəyi yaxşı etdiyini de. Sonra nəyi daha yaxşı edə biləcəyini mehribanlıqla söylə.")),
		lesson$2("konsert", "Bayram konserti", "Səhnə sənindir!", card("Proqram", "1 🎤 · 2 💃 · 3 🎤 · 4 💃", "Mahnı və rəqs növbələşəndə konsert maraqlı olur. Nömrələri aparıcı elan edir. Son nömrə çox vaxt ən şən nömrə olur."), heard(FORMS.ABACA.replace("170", "190"), card("Hərə öz işində", "🎤 🥁 🎻 💃", "Kimi oxuyur, kimi çalır, kimi oynayır, kimi də dekorasiya düzəldir. Bir nəfər çatmasa, konsert yarımçıq qalar. Komanda belə olur!")), card("Həyəcanlısan?", "😟 → 😊", "Səhnəyə çıxanda böyük musiqiçilər də həyəcanlanır. Dərin nəfəs al, dostuna gülümsə və başla. Kiçik səhvdə dayanma, davam et!"))
	]
};
// src/content/grade-3/riyaziyyat.ts
var lesson$1 = lessonsOfSubject("riy");
/** Riyaziyyat lessons by unit of the school book. Explanations, numbers and drawings are our own; names in braces are drawings from MathDrawings.tsx. byBook puts the lessons in the order of the book. */
var MATHS = {
	"Ədədlər (1000-ə qədər)": [
		lesson$1("ucreqem", "Üçrəqəmli ədədlər", "Yüzlük, onluq, təklik", card("Üç mərtəbə", "{blok_3_2_4}", "Bu kublar 324 ədədini göstərir: 3 yüzlük, 2 onluq və 4 təklik. Sağdan birinci rəqəm təkliklər, ikinci onluqlar, üçüncü yüzlüklər mərtəbəsidir."), card("Hər mərtəbə 10 dəfə böyükdür", "10 təklik = 1 onluq\n10 onluq = 1 yüzlük", "On təkliyi bir onluğa, on onluğu bir yüzlüyə dəyişmək olar. 10 yüzlük isə 1000 edir."), card("Rəqəmin yeri vacibdir", "4 7 4", "474 ədədində iki dənə 4 var. Soldakı 4 dörd yüzü, sağdakı 4 isə cəmi dördü göstərir. Buna rəqəmin mərtəbə qiyməti deyilir."), card("Sıfır nə deyir?", "{blok_2_0_5}", "205 ədədində onluq yoxdur. Yerini boş qoymuruq, 0 yazırıq. 0 olmasaydı, 25 alınardı!")),
		lesson$1("forma", "Ədədin yazılış formaları", "Bir ədəd, üç görünüş", card("Üç cür yazırıq", "624\naltı yüz iyirmi dörd\n600 + 20 + 4", "Ədədi rəqəmlərlə, sözlərlə və açıq şəkildə yazmaq olar. Açıq şəkil mərtəbə qiymətlərinin cəmidir."), card("0 olanda", "508 = 500 + 8", "508 ədədində onluq yoxdur, ona görə açıq şəkildə də onluq yazmırıq. Oxunuşu: beş yüz səkkiz."), card("Kubları dəyişək", "{blok_1_2_3}\n1 yüzl. + 1 onl. + 13 təkl.", "123 ədədində bir onluğu 10 təkliyə dəyişsək, 1 yüzlük, 1 onluq və 13 təklik olar. Ədəd dəyişmir!")),
		lesson$1("muqayise", "Ədədlərin müqayisəsi və sıralama", "Hansı böyükdür?", card("Yüzlükdən başla", "521 > 435", "Əvvəlcə yüzlüklərə baxırıq. 5 yüzlük 4 yüzlükdən çoxdur, deməli 521 böyükdür."), card("Yüzlük eynidirsə", "642 > 637\n763 > 761", "Yüzlüklər bərabərdirsə, onluqlara bax. Onlar da bərabərdirsə, təkliklər həll edir."), card("Ədəd oxunda", "{ox_900_1000_970}", "Ədəd oxunda sağdakı ədəd həmişə soldakından böyükdür. 970 ədədi 1000-in solundadır, deməli ondan kiçikdir."), card("Sıralama", "597 < 611 < 619", "Kiçikdən böyüyə düzsək, artan sıra alınır. Böyükdən kiçiyə düzsək, azalan sıra olur.")),
		lesson$1("yuvarlaq", "Yuvarlaqlaşdırma", "Təxminən neçə?", card("Niyə yuvarlaqlaşdırırıq?", "77 ≈ 80", "Bəzən dəqiq ədəd lazım olmur. \"Təxminən 80 kitabım var\" demək daha asandır. ≈ işarəsi \"təqribən bərabərdir\" deməkdir."), card("Onluğa qədər", "{ox_70_80_77}", "Təkliyə bax. 0, 1, 2, 3, 4 olsa, onluq dəyişmir. 5, 6, 7, 8, 9 olsa, onluq 1 vahid artır. Təkliyin yerinə 0 yazılır."), card("Yüzlüyə qədər", "{ox_400_500_478}", "İndi onluğa bax. 478 ədədində onluq 7-dir, ona görə yüzlük artır: 478 ≈ 500. 629 ədədində isə onluq 2-dir: 629 ≈ 600."), card("5 yuxarı gedir", "65 ≈ 70, 450 ≈ 500", "Düz ortadadırsa, böyük tərəfə yuvarlaqlaşdırırıq. Belə razılaşıblar."))
	],
	"Toplama (1000-ə qədər)": [
		lesson$1("top", "Üçrəqəmli ədədlərin toplanması", "Alt-alta yazırıq", card("Mərtəbələr alt-alta", "{alth_a_324_213_537}", "Təkliyi təkliyin, onluğu onluğun, yüzlüyü yüzlüyün altına yazırıq. Əvvəl təklikləri, sonra onluqları, axırda yüzlükləri toplayırıq."), card("Addım-addım", "4 + 3 = 7\n20 + 10 = 30\n300 + 200 = 500", "324 + 213: təkliklər 7, onluqlar 3, yüzlüklər 5 oldu. Cavab 537-dir."), card("Rəqəmləri sürüşdürmə", "{alth_a_504_4_508}", "Birrəqəmli ədədi toplayanda onu düz təkliyin altına yaz. Yoxsa 4 təklik 4 yüzlük olar!")),
		lesson$1("top_onluq", "Üçrəqəmli ədədlərin toplanması (yeni onluğun yaranması)", "10 təklik yığılanda", card("Təkliklər çox oldu", "5 + 7 = 12", "245 + 127 misalında təkliklərin cəmi 12-dir. 12 təklik 1 onluq və 2 təklik deməkdir."), card("Bir onluq yadda saxla", "{alth_a_245_127_372}", "2 təkliyi yazırıq, 1 onluğu yadda saxlayırıq. Onluqlar: 4 + 2 + 1 = 7. Yüzlüklər: 2 + 1 = 3. Cavab 372."), card("Unutma!", "{alth_a_318_6_324}", "Yadda saxladığın 1-i onluqların üstündə kiçik rəqəmlə yaz. Beləcə onu unutmazsan.")),
		lesson$1("top_yuzluk", "Üçrəqəmli ədədlərin toplanması (yeni yüzlüyün yaranması)", "10 onluq yığılanda", card("Onluqlar çox oldu", "7 onl. + 6 onl. = 13 onl.", "13 onluq 1 yüzlük və 3 onluq deməkdir. Deməli, yeni yüzlük yarandı."), card("Bir yüzlük yadda saxla", "{alth_a_372_163_535}", "Onluqların altına 3 yazırıq, 1 yüzlüyü yadda saxlayırıq. Yüzlüklər: 3 + 1 + 1 = 5."), card("İkirəqəmli ədədlərdə də", "{alth_a_54_82_136}", "54 + 82 misalında onluqların cəmi 13-dür. İki ikirəqəmli ədəddən üçrəqəmli ədəd alındı!")),
		lesson$1("top_iki", "Üçrəqəmli ədədlərin toplanması (yeni onluq və yüzlüyün yaranması)", "İki dəfə yadda saxlayırıq", card("Hər iki mərtəbə dolur", "{alth_a_375_148_523}", "Təkliklər: 5 + 8 = 13, 3 yaz, 1 yadda. Onluqlar: 7 + 4 + 1 = 12, 2 yaz, 1 yadda. Yüzlüklər: 3 + 1 + 1 = 5."), card("97-yə 5 əlavə edək", "{alth_a_97_5_102}", "Təkliklər 12 edir, onluqlar 9 + 1 = 10 olur. Birdən-birə həm yeni onluq, həm də yeni yüzlük yarandı."), card("Özünü yoxla", "375 + 148 ≈ 400 + 100", "Cavabın ağlabatan olduğunu təxminlə yoxla. 523 ədədi 500-ə yaxındır, deməli hər şey qaydasındadır.")),
		lesson$1("top_uc", "Üç və daha çox ədədin toplanması", "Dostları birləşdir", card("Üç ədəd alt-alta", "{alth_a_258_419_164_841}", "Təkliklər: 8 + 9 + 4 = 21. 1 yazırıq, 2 yadda saxlayırıq. Bəli, bəzən 2 də yadda qalır!"), card("Sıra vacib deyil", "137 + 118 + 13 = 150 + 118", "Toplananların yerini dəyişsək, cəm dəyişmir. 137 ilə 13 dostdur: birlikdə düz 150 edirlər."), card("Yuvarlaq cütləri tap", "4 + 26 = 30\n70 + 130 = 200", "4 + 70 + 26 + 130 misalında əvvəl dostları topla: 30 + 200 = 230. Dəftərsiz də alınır!")),
		lesson$1("top_usul", "Toplamanın digər üsulları", "Fikrimizdə toplayırıq", card("Mərtəbələrə ayır", "267 + 128 =\n300 + 80 + 15 = 395", "Yüzlükləri ayrı, onluqları ayrı, təklikləri ayrı toplayırıq. Sonra hamısını birləşdiririk."), card("Yuvarlaq et", "297 + 15 = 300 + 12", "297-yə 3 çatmır ki, 300 olsun. 3-ü 15-dən götürüb ona veririk. Cavab 312-dir, çox asan!"), card("Biri artır, o biri azalır", "246 + 38 = 250 + 34", "Bir toplanana nə qədər əlavə edirsənsə, o birindən o qədər çıx. Onda cəm dəyişmir."))
	],
	"Çıxma (1000-ə qədər)": [
		lesson$1("cix", "Üçrəqəmli ədədlərin çıxılması", "Mərtəbə-mərtəbə", card("Alt-alta çıxırıq", "{alth_s_578_143_435}", "Təklikdən təkliyi, onluqdan onluğu, yüzlükdən yüzlüyü çıxırıq. Yenə də sağdan başlayırıq."), card("Adlarını bil", "578 − 143 = 435", "578 azalan, 143 çıxılan, 435 isə fərqdir. Fərq böyük ədədin kiçikdən nə qədər çox olduğunu göstərir."), card("Toplama ilə yoxla", "435 + 143 = 578", "Fərqin üstünə çıxılanı gəl. Azalan alındısa, düz hesablamısan!")),
		lesson$1("cix_onluq", "Üçrəqəmli ədədlərin çıxılması (onluğun ayrılması)", "Onluqdan borc alırıq", card("Təklik çatmır", "542 − 124", "2 təklikdən 4 təklik çıxmaq olmur. Onda qonşudan, onluqdan kömək istəyirik."), card("Bir onluq ayır", "{alth_s_542_124_418}", "4 onluqdan birini ayırıb təkliklərə veririk: 12 − 4 = 8. Onluqlardan 3 qaldı: 3 − 2 = 1. Yüzlüklər: 5 − 1 = 4."), card("Onluq azaldı!", "4 → 3", "Ən çox edilən səhv onluğun azaldığını unutmaqdır. 4-ün üstündən xətt çək, üstünə 3 yaz.")),
		lesson$1("cix_yuzluk", "Üçrəqəmli ədədlərin çıxılması (yüzlüyün ayrılması)", "Yüzlükdən borc alırıq", card("Onluq çatmır", "628 − 246", "Təkliklər: 8 − 6 = 2. Amma 2 onluqdan 4 onluq çıxmaq olmur. Kömək yüzlükdən gəlir."), card("Bir yüzlük ayır", "{alth_s_628_246_382}", "1 yüzlük 10 onluqdur. Onluqlar 12 olur: 12 − 4 = 8. Yüzlüklərdən 5 qaldı: 5 − 2 = 3."), card("Yoxla", "382 + 246 = 628", "Fərqlə çıxılanı topla. Azalan alınmalıdır.")),
		lesson$1("cix_iki", "Üçrəqəmli ədədlərin çıxılması (onluq və yüzlüyün ayrılması)", "İki dəfə borc alırıq", card("Həm onluq, həm yüzlük", "{alth_s_525_149_376}", "15 − 9 = 6. Onluqlardan 1 qaldı, yüzlükdən 10 onluq aldıq: 11 − 4 = 7. Yüzlüklər: 4 − 1 = 3."), card("Onluqda 0 varsa", "{alth_s_205_98_107}", "0 onluqdan heç nə ayırmaq olmur. Əvvəl yüzlükdən 10 onluq alırıq, sonra onlardan birini təkliyə veririk. Onluqda 9 qalır."), card("Yüzlükdən çıxaq", "{alth_s_300_27_273}", "300 ədədində həm onluq, həm təklik 0-dır. Qayda eynidir: 2 yüzlük, 9 onluq və 10 təklik.")),
		lesson$1("cix_usul", "Çıxmanın digər üsulları", "Asan yolu seç", card("Hər ikisini artır", "173 − 46 = 177 − 50", "Azalana və çıxılana eyni ədədi əlavə etsək, fərq dəyişmir. 46-ya 4 gəl, 50 olsun. 173 də 177 olur. Cavab 127!"), card("Çıxılanı parçala", "316 − 56 =\n316 − 16 − 40 = 260", "56-nı 16 və 40 kimi iki yerə ayır. Əvvəl 16-nı çıx, 300 qalır. Sonra 40-ı çıx."), card("Yaş fərqi dəyişmir", "🎂", "Atan səndən 28 yaş böyükdürsə, 10 ildən sonra da 28 yaş böyük olacaq. Hər ikiniz eyni qədər böyüyürsünüz. Çıxma da belədir.")),
		lesson$1("teqribi", "Təqribi toplama və çıxma", "Təxminən hesablayırıq", card("Əvvəl yuvarlaqlaşdır", "608 + 271 ≈ 600 + 300", "Dəqiq cavab lazım deyilsə, ədədləri yuvarlaqlaşdır, sonra topla. Təxminən 900."), card("Onluqla daha dəqiq", "608 + 271 ≈ 610 + 270", "Onluğa qədər yuvarlaqlaşdırsaq, 880 alınır. Dəqiq cavab 879-dur. Onluq dəqiq cavaba daha yaxındır!"), card("Mağazada", "🛒 337 + 418 ≈ 700", "Pulun çatıb-çatmadığını tez bilmək üçün təxmin et. Sonra dəqiq hesabla: 755."))
	],
	"Vurma və bölmə": [
		lesson$1("cedvel", "6-ya və 7-yə vurma", "Altılar və yeddilər", card("Vurma nədir?", "6 + 6 + 6 = 3 · 6 = 18", "Vurma eyni ədədi təkrar toplamaqdır. Vurma işarəsi nöqtədir (·), alt-alta yazanda isə ×. Vurduğumuz ədədlər vuruq, cavab hasil adlanır."), card("Böl və topla", "{cerge_8_6_5}", "8 · 6 çətindirsə, sıraları ayır: 5 sıra və 3 sıra. 5 · 6 = 30, 3 · 6 = 18. Cəmi 48."), card("Yeddilər", "7, 14, 21, 28, 35, 42, 49, 56, 63, 70", "Yeddi-yeddi say. Vuruqların yerini dəyişsən, hasil dəyişmir: 7 · 4 də, 4 · 7 də 28 edir.")),
		lesson$1("vurma8", "8, 9 və 10-a vurma", "9-un sirri", card("Səkkizlər", "{cerge_9_8_4}", "9 · 8 = 4 · 8 + 5 · 8 = 32 + 40 = 72. Çətin misalı iki asan misala ayır."), card("9-un fəndi", "9 · 7 = 70 − 7 = 63", "9-a vurmaq üçün ədədi 10-a vur, sonra həmin ədədi bir dəfə çıx."), card("9-un başqa sirri", "18, 27, 36, 45, 54", "9-un hasillərində rəqəmləri topla: 1 + 8 = 9, 2 + 7 = 9, 3 + 6 = 9. Həmişə 9!"), card("10 ən asanıdır", "6 · 10 = 60", "10-a vuranda ədədin sağına bir 0 yaz.")),
		lesson$1("bolme2", "2, 3, 4 və 5-ə bölmə", "Vurmanın tərsi", card("Bərabər paylaşırıq", "12 : 3 = 4\n{cerge_3_4}", "12 dairəni 3 sıraya bərabər düzsək, hər sırada 4 dairə olar. 12 bölünən, 3 bölən, 4 isə qismətdir."), card("Vurmadan soruş", "14 : 2 = ?\n2 · 7 = 14", "14-ü 2-yə bölmək üçün düşün: 2-ni neçəyə vursam, 14 olar? 7-yə! Deməli, 14 : 2 = 7."), card("Ədəd üçbucağı", "{aile_15_3_5}", "Üç ədəd bir ailədir: 3 · 5 = 15, 5 · 3 = 15, 15 : 3 = 5, 15 : 5 = 3."), card("0-a bölmək olmaz", "0 : 7 = 0", "Heç nəyi 7 yerə bölsək, hərəyə 0 düşər. Amma 0-a bölmək olmaz!")),
		lesson$1("bolme6", "6-ya və 7-yə bölmə", "Cədvəl kömək edir", card("6-ya bölmə", "18 : 6 = 3\n6 · 3 = 18", "6-nı hansı ədədə vursam, 18 alınar? 3-ə! Vurma cədvəlini bilən bölməni də bilir."), card("7-yə bölmə", "{aile_28_7_4}", "7 · 4 = 28, deməli 28 : 7 = 4 və 28 : 4 = 7."), card("Geri addımla", "42 → 35 → 28 → 21 → 14 → 7 → 0", "42-dən 7-7 geri say. 6 addıma 0-a çatdıq: 42 : 7 = 6.")),
		lesson$1("bolme8", "8, 9 və 10-a bölmə", "Böyük ədədlər də asandır", card("8-ə bölmə", "{aile_24_8_3}", "8 · 3 = 24, deməli 24 : 8 = 3."), card("9-a bölmə", "36 : 9 = 4", "9 · 4 = 36. Yoxla: qismət 4-dür, 36-nın onluğundan (3) bir vahid çoxdur. 54 : 9 = 6 misalında da elədir!"), card("10-a bölmə", "80 : 10 = 8", "Sonu 0 olan ədədi 10-a böləndə sondakı 0-ı atırıq.")),
		lesson$1("mechul", "Məchulun tapılması", "Gizli ədədi axtarırıq", card("Məchul vuruq", "5 · ? = 35\n35 : 5 = 7", "Bir vuruq gizlənibsə, hasili o biri vuruğa böl."), card("Məchul bölən", "35 : ? = 5\n35 : 5 = 7", "Bölən gizlənibsə, bölünəni qismətə böl."), card("Məchul bölünən", "? : 7 = 5\n5 · 7 = 35", "Bölünən gizlənibsə, qisməti bölənə vur."), card("Üçbucaq xatırladır", "{aile_0_5_7}", "Yuxarıdakı ədəd axtarılırsa, vur. Aşağıdakı axtarılırsa, böl."))
	],
	"Riyazi ifadələr. Tənlik": [
		lesson$1("ardicil", "Əməllər ardıcıllığı", "Əvvəl nə, sonra nə?", card("Soldan sağa", "25 − 5 + 12 = 32", "Yalnız toplama və çıxma varsa, soldan sağa hesabla. Yalnız vurma və bölmə olanda da belədir."), card("Vurma və bölmə qabaqdadır", "12 + 8 : 4 = 12 + 2 = 14", "Toplama ilə bölmə yan-yanadırsa, əvvəl bölməni et. Vurma və bölmə növbədə birincidir."), card("Mötərizə ən vacibdir", "5 · (53 − 44) = 5 · 9 = 45", "Mötərizə varsa, əvvəlcə onun içini hesabla."), card("Yadda saxla", "1. ( )\n2. · və :\n3. + və −", "Eyni ədədlər, fərqli sıra, fərqli cavab: 3 + 2 · 4 = 11, amma (3 + 2) · 4 = 20.")),
		lesson$1("deyisen", "Dəyişəni olan ifadələr", "Hərfin arxasında ədəd var", card("Hərf nə edir?", "5 + a", "Bankada 5 kürəcik var. Neçəsini əlavə edəcəyimizi hələ bilmirik, ona görə a yazırıq. Belə hərfə dəyişən deyilir."), card("Yerinə qoy", "a = 4 olsa,\n5 + a = 5 + 4 = 9", "Dəyişənin qiymətini hərfin yerinə yaz və hesabla."), card("Robot maşını", "a → 5 · a\n3 → 15, 7 → 35", "Robota hansı ədədi versən, o, 5-ə vurub qaytarır. Dəyişən dəyişəndə cavab da dəyişir.")),
		lesson$1("tenlik", "Tənlik", "Tərəzini bərabərləşdir", card("Tənlik nədir?", "{terezi_x_3_e_10}", "Bilmədiyimiz ədədi x (iks) ilə işarə edirik. Məsələn: x + 3 = 10. Burada x məchul, yəni bilinməyən ədəd, yazılan bərabərlik isə tənlikdir."), card("Hər iki tərəfdən çıx", "x + 3 = 5\n{tenlik_1}\nx + 3 − 3 = 5 − 3\n{tenlik_2}\nx = 2\n{tenlik_3}", "Tənlikdə bərabərliyin hər iki tərəfinə eyni ədədi əlavə etmək və ya çıxmaq olar. Bu zaman bərabərlik pozulmur və cavab dəyişmir. Məsələn, x + 3 = 5 tənliyində məchulun üzərinə əlavə olunan ədədi bərabərliyin hər iki tərəfindən çıxmaqla məchulu tapmaq olar."), card("Toplananı tapırıq", "{qayda_1}\nx + 4 = 6\nx = 6 − 4\nx = 2", "Hansı ədədin üzərinə 4 əlavə etdikdə 6 alınar? Burada x və 4 toplananlar, 6 isə cəmdir. Qayda: məchul toplananı tapmaq üçün cəmdən məlum toplananı çıxırıq."), card("Azalanı tapırıq", "{qayda_2}\nx − 5 = 2\nx = 2 + 5\nx = 7", "Hansı ədəddən 5 çıxdıqda 2 alınar? Burada x azalan, 5 çıxılan, 2 isə fərqdir. Qayda: məchul azalanı tapmaq üçün fərqin üzərinə çıxılanı əlavə edirik."), card("Çıxılanı tapırıq", "{qayda_3}\n10 − x = 3\nx = 10 − 3\nx = 7", "10-dan hansı ədədi çıxdıqda 3 alınar? Burada 10 azalan, x çıxılan, 3 isə fərqdir. Qayda: məchul çıxılanı tapmaq üçün azalandan fərqi çıxırıq."))
	],
	"Həndəsi fiqurlar": [
		lesson$1("xetler", "Kəsişən və paralel düz xətlər", "Yollar görüşürmü?", card("Paralel", "{duz_paralel}", "Paralel düz xətlər heç vaxt kəsişmir. Dəmir yolunun relsləri kimi!"), card("Kəsişən", "{duz_kesisen}", "Bu düz xətlər bir nöqtədə görüşür. Həmin nöqtə kəsişmə nöqtəsidir."), card("Perpendikulyar", "{duz_perpen}", "Kəsişəndə düz bucaq yaranırsa, xətlər perpendikulyardır. Künclüyün kənarları belədir."), card("Adlandırırıq", "A nöqtəsi, MN parçası,\nABC üçbucağı", "Fiqurlara latın hərfləri ilə ad veririk. Üçbucağın təpələri A, B, C-dirsə, tərəfləri AB, BC və AC parçalarıdır.")),
		lesson$1("mustevi", "Müstəvi fiqurlar", "Üçbucaqlar və dördbucaqlılar", card("Tərəflərinə görə", "{uc_beraber} {uc_yanli} {uc_muxtelif}", "Bərabərtərəfli üçbucaqda üç tərəf, bərabəryanlıda iki tərəf bərabərdir. Müxtəliftərəflidə hamısı fərqlidir."), card("Bucaqlarına görə", "{uc_duz} {uc_iti} {uc_kor}", "Bir bucağı düz olan üçbucaq düzbucaqlı, bütün bucaqları iti olan itibucaqlı, bir bucağı kor olan korbucaqlıdır."), card("Trapesiya", "{f_trapesiya}", "Trapesiyanın yalnız iki tərəfi paraleldir. Ətək və ya vedrə şəklinə bənzəyir."), card("Dördbucaqlı dostlar", "{f_paralel} {f_romb} {f_duzbucaqli} {f_kvadrat}", "Paraleloqramın, rombun, düzbucaqlının və kvadratın qarşı tərəfləri paraleldir. Rombun və kvadratın bütün tərəfləri bərabərdir.")),
		lesson$1("simmetriya", "Simmetriya və yerdəyişmə", "Güzgüdəki fiqur", card("Simmetriya oxu", "{ox_urek}", "Fiquru bir düz xətt üzrə qatlayanda iki tərəfi tam üst-üstə düşürsə, fiqur simmetrikdir. Həmin xətt simmetriya oxudur."), card("Çox oxlu fiqur", "{ox_kvadrat}", "Kvadratın 4 simmetriya oxu var. Dairənin isə saysız-hesabsız!"), card("Güzgü əksi", "{guzgu}", "Güzgüdə sağ ilə sol yerini dəyişir, amma ölçü dəyişmir."), card("Yerdəyişmə", "{yerdeyisme}", "Fiquru çevirmədən sürüşdürsək, yalnız yeri dəyişir. Şahmat taxtasındakı top kimi.")),
		lesson$1("feza", "Fəza fiqurları", "Piramida və prizma", card("Piramida", "{pir_dord}", "Piramidanın altında oturacaq, yanlarında üçbucaqlar var. Yan üzlər yuxarıda bir təpədə birləşir."), card("Oturacaq ad verir", "{pir_uc} {pir_dord} {pir_bes}", "Oturacağı üçbucaq olan üçbucaqlı, dördbucaq olan dördbucaqlı, beşbucaq olan beşbucaqlı piramidadır."), card("Prizma", "{pr_uc} {kuboid} {pr_bes}", "Prizmanın iki eyni oturacağı var. Kuboid də prizmadır: bütün üzləri düzbucaqlıdır."), card("Üz, til, təpə", "{kub}", "Kubun 6 üzü, 12 tili və 8 təpəsi var. Til iki üzün, təpə isə tillərin kəsişdiyi yerdir.")),
		lesson$1("elaqe", "Müstəvi və fəza fiqurlarının əlaqəsi", "Hər tərəfdən baxırıq", card("İz buraxırıq", "{silindr} → {f_daire}", "Silindri boyaya batırıb kağıza bassan, dairə izi qalar. Çünki onun oturacağı dairədir."), card("Prizmanın üzləri", "{pr_uc}", "Üçbucaqlı prizmanın 2 oturacağı üçbucaq, 3 yan üzü düzbucaqlıdır. Kəsib açsaq, 5 müstəvi fiqur alınar."), card("Haradan baxırsan?", "{konus} → {f_daire} {f_ucbucaq}", "Konusa üstdən baxanda dairə, yandan baxanda üçbucaq görünür."), card("Kub hər yerdən kvadratdır", "{kub} → {f_kvadrat}", "Kuba üstdən, öndən, yandan bax: hər dəfə kvadrat görəcəksən."))
	],
	"Vurma və bölmə. 2-ci hissə": [
		lesson$1("xasse", "Vurmanın xassələri", "Mötərizə ilə oyun", card("Paylama", "(3 + 9) · 5 = 3 · 5 + 9 · 5", "Cəmi ədədə vurmaq üçün hər toplananı ayrıca vur, sonra topla: 15 + 45 = 60. Çıxmada da belədir: (8 − 3) · 4 = 32 − 12."), card("Qruplaşdırma", "(4 · 2) · 3 = 4 · (2 · 3)", "Üç ədədi vuranda istədiyin ikisindən başla. 5 · 2 · 7 üçün əvvəl 5 · 2 = 10, sonra 70!"), card("Onluqlar", "3 · 20 = 60", "3 dəfə 2 onluq 6 onluqdur. Rəqəmləri vur, sağına 0 yaz."), card("Yüzlüklər", "2 · 400 = 800", "2 dəfə 4 yüzlük 8 yüzlükdür. Bu dəfə sağına iki 0 yazırıq.")),
		lesson$1("vur2", "İkirəqəmli ədədin birrəqəmli ədədə vurulması", "Əvvəl təklik, sonra onluq", card("Alt-alta vuraq", "{alth_m_32_4_128}", "4-ü əvvəlcə təkliyə vur: 4 · 2 = 8. Sonra onluğa: 4 · 3 = 12 onluq. Cavab 128."), card("Yadda saxlayırıq", "{alth_m_36_4_144}", "4 · 6 = 24. 4 yazırıq, 2 onluğu yadda saxlayırıq. 4 · 3 = 12, üstəgəl 2 = 14 onluq. Cavab 144."), card("Ayırıb yoxla", "36 · 4 = 30 · 4 + 6 · 4", "120 + 24 = 144. Eyni cavab alındı!")),
		lesson$1("vur3", "Üçrəqəmli ədədin birrəqəmli ədədə vurulması", "Üç addımda", card("Üç mərtəbə, üç addım", "{alth_m_234_2_468}", "Təkliyi vur, onluğu vur, yüzlüyü vur. 2 · 4 = 8, 2 · 3 = 6, 2 · 2 = 4."), card("Yadda saxla, sonra əlavə et", "{alth_m_157_5_785}", "5 · 7 = 35: 5 yaz, 3 yadda. 5 · 5 = 25, üstəgəl 3 = 28: 8 yaz, 2 yadda. 5 · 1 = 5, üstəgəl 2 = 7."), card("Ortada 0 varsa", "{alth_m_207_4_828}", "4 · 0 = 0, amma yadda saxladığın 2-ni unutma. Onluğa 2 yazılır.")),
		lesson$1("bolme", "Qalıqlı bölmə", "Artıq qalanlar", card("Qalıq", "13 : 3 = 4 (q 1)\n{cerge_4_3} + {cerge_1_1_0}", "13 keksi 3-3 qablara yığsaq, 4 qab dolar və 1 keks artıq qalar. Qalıq qısaca q hərfi ilə yazılır."), card("Qalıq kiçik olmalıdır", "1 < 3", "Qalıq həmişə böləndən kiçikdir. Böyükdürsə, deməli bir qrup da düzəltmək olar!"), card("Yoxla", "4 · 3 + 1 = 13", "Qisməti bölənə vur, qalığı əlavə et. Bölünən alınmalıdır."), card("Bölmədən bil", "2-yə: 0, 2, 4, 6, 8\n5-ə: 0 və 5", "Sonu 0, 2, 4, 6, 8 olan ədəd 2-yə, sonu 0 və 5 olan ədəd 5-ə qalıqsız bölünür. Rəqəmlərinin cəmi 3-ə bölünən ədəd 3-ə bölünür: 27, 2 + 7 = 9.")),
		lesson$1("bol2", "İkirəqəmli ədədin birrəqəmli ədədə bölünməsi", "Sütun şəklində bölürük", card("Əvvəl onluqlar", "{bolme_76_2}", "7 onluğu 2-yə bölürük: 3 onluq, 1 onluq qalır. Qalan onluq 6 təkliklə birlikdə 16 olur. 16 : 2 = 8. Cavab 38."), card("Qalıq da ola bilər", "{bolme_58_4}", "5 onluq 4-ə bölünəndə 1 onluq qalır, 18 təklik olur. 18 : 4 = 4, qalıq 2. Cavab 14 (q 2)."), card("Sıfırı yazmağı unutma", "{bolme_53_5}", "5 onluq : 5 = 1. 3 təklik isə 5-ə bölünmür, qismətdə 0 yazırıq: 10 (q 3).")),
		lesson$1("bol3", "Üçrəqəmli ədədin birrəqəmli ədədə bölünməsi", "Yüzlükdən başlayırıq", card("Üç addım", "{bolme_732_3}", "Əvvəl yüzlüklər, sonra onluqlar, axırda təkliklər bölünür. Hər dəfə qalan növbəti rəqəmin yanına keçir. Cavab 244."), card("Ortada 0", "{bolme_324_3}", "2 onluq 3-ə bölünmür, ona görə qismətin ortasında 0 yazırıq. Cavab 108."), card("Yüzlük çatmasa", "{bolme_215_5}", "2 yüzlük 5-ə bölünmür. Onda 21 onluqdan başlayırıq. Qismət ikirəqəmli alınır: 43."), card("Vurma ilə yoxla", "43 · 5 = 215", "Qisməti bölənə vur. Bölünən alındısa, düzdür!")),
		lesson$1("vb_usul", "Vurma və bölmənin digər üsulları", "Ağıllı fəndlər", card("Cəm kimi yaz", "52 · 9 = 50 · 9 + 2 · 9", "450 + 18 = 468. Böyük ədədi asan hissələrə ayır."), card("Fərq kimi yaz", "39 · 6 = 40 · 6 − 6", "39 az qala 40-dır. 240-dan bir dənə 6 çıx: 234."), card("Bölməni də ayır", "104 : 8 = 80 : 8 + 24 : 8", "10 + 3 = 13. Elə hissələr seç ki, hər biri asan bölünsün."), card("Təxmin et", "22 · 3 ≈ 20 · 3 = 60\n57 : 3 ≈ 60 : 3 = 20", "Yaxın və rahat ədədlə əvəz edib cavabın təxminən neçə olacağını bil. Vuruqlardan biri 0-dırsa, hasil həmişə 0-dır!"))
	],
	"Kəsrlər": [
		lesson$1("kesr", "Tam və bərabər hissələr. Kəsr", "Pizza dilimləri", card("Bərabər hissələr", "{kesr_1_2} {kesr_1_3} {kesr_1_4}", "Bütöv pizza tamdır. Onu 2, 3 və ya 4 bərabər hissəyə bölək. Rəngli hissələr yarım, üçdə bir və dörddə birdir."), card("Kəsr necə yazılır?", "{k_2_5} {kesr_2_5}", "Xəttin altındakı ədəd məxrəcdir: tam neçə bərabər hissəyə bölünüb. Üstdəki surətdir: neçə hissə götürülüb. Oxunuşu: beşdə iki."), card("Kəsr xətti", "2/5", "Kəsri sətirdə belə də yazmaq olar: 2/5. Tapşırıqlarda ona tez-tez rast gələcəksən."), card("Hissələr bərabər olmalıdır", "🍕", "Pizzanı bir böyük, bir kiçik parçaya kəssən, bu, yarım deyil. Yarım o deməkdir ki, iki hissə tam eynidir.")),
		lesson$1("hisse", "Ədədin hissəsi", "Neçəsi qırmızıdır?", card("Qrupun hissəsi", "{qrup_2_5}", "5 dairə var, 2-si narıncıdır. Narıncılar bütün dairələrin 2/5 hissəsidir."), card("Bir hissəni tap", "12 : 3 = 4", "12 ədədinin 1/3 hissəsini tapmaq üçün 12-ni 3-ə böl. Cavab 4."), card("Bir neçə hissə", "12 : 3 = 4\n4 · 2 = 8", "2/3 hissə isə iki belə hissədir: məxrəcə böl, surətə vur. 12 ədədinin 2/3 hissəsi 8-dir.")),
		lesson$1("kesr_muq", "Kəsrlərin müqayisəsi", "Hansı dilim böyükdür?", card("Məxrəc eynidirsə", "{zolaq_5_6}\n{zolaq_2_6}", "Hissələr eyni ölçüdədir. Kim çox hissə götürübsə, onunku böyükdür: 5/6 > 2/6."), card("Surət 1-dirsə", "{zolaq_1_2}\n{zolaq_1_4}", "Tamı çox adama bölsən, hərəyə az düşər. Ona görə 1/2 > 1/4."), card("Bərabər kəsrlər", "{zolaq_1_3}\n{zolaq_2_6}", "Rəngli hissələr eynidir: 1/3 = 2/6. Ədədlər fərqlidir, amma miqdar eynidir."), card("Tam", "{kesr_4_4}", "Bütün hissələri götürsən, tam alınar: 4/4 = 1."))
	],
	"Ədədlər (10 000-ə qədər). Pullar": [
		lesson$1("minlik", "Dördrəqəmli ədədlər", "Minliklərlə tanış ol", card("Minlik", "10 yüzlük = 1 minlik", "Sağdan dördüncü rəqəm minliklər mərtəbəsidir. Minlikdən sonra kiçik ara buraxırıq: 2 324."), card("Oxu və yaz", "2 324 = 2 000 + 300 + 20 + 4", "Oxunuşu: iki min üç yüz iyirmi dörd."), card("Sıfırlara diqqət", "4 007", "Dörd min yeddi. Yüzlük və onluq yoxdur, yerlərində 0 yazırıq."), card("Müqayisə", "4 466 > 3 724", "Əvvəl minliklərə bax. Bərabərdirsə, yüzlüklərə, sonra onluqlara və təkliklərə.")),
		lesson$1("pul", "Pullarla hesablamalar", "Manat və qəpik", card("1 manat", "1 man = 100 qəp", "2 manat 68 qəpik 268 qəpikdir: 200 + 68."), card("Toplayırıq", "7 man 60 qəp +\n8 man 80 qəp", "Manatları ayrı, qəpikləri ayrı topla: 15 manat 140 qəpik. 140 qəpik 1 manat 40 qəpikdir. Cəmi 16 manat 40 qəpik."), card("Çıxırıq", "6 man 15 qəp −\n4 man 50 qəp", "15 qəpikdən 50 qəpik çıxmır. 1 manatı 100 qəpiyə xırdala: 5 manat 115 qəpik. Fərq 1 manat 65 qəpikdir."), card("Pulun qalığı", "10 man −\n7 man 30 qəp =\n2 man 70 qəp", "Satıcının neçə qaytaracağını əvvəlcədən hesabla. Çox faydalıdır!")),
		lesson$1("gelir", "Gəlir, xərc, qazanc", "Kiçik limonad dükanı", card("Gəlir", "🍋 10 · 2 man = 20 man", "10 stəkan limonadın hərəsini 2 manata satdın. Əldə etdiyin 20 manat gəlirdir."), card("Xərc", "🍋 + 🧃 = 12 man", "Limon, şəkər və stəkan almaq üçün 12 manat verdin. Bu, xərcdir."), card("Qazanc", "20 − 12 = 8 man", "Gəlirdən xərci çıx, qazanc qalar. Ailədə gəlirlə xərcin fərqinə yığım deyilir."))
	],
	"Ölçmə": [
		lesson$1("uzunluq", "Uzunluq", "Millimetrdən kilometrə", card("Millimetr", "{xetkes_5_4}", "Xətkeşdəki ən kiçik bölgü 1 millimetrdir. 1 sm = 10 mm. Bu karandaşın uzunluğu 5 sm 4 mm, yəni 54 mm-dir."), card("Ölçü ailəsi", "1 dm = 10 sm\n1 m = 10 dm = 100 sm", "2 m 20 sm neçə santimetrdir? 200 + 20 = 220 sm."), card("Kilometr", "1 km = 1 000 m", "Şəhərlər arasındakı yolu kilometrlə ölçürük. 2 km 752 m = 2 752 m. Yarım kilometr 500 metrdir."), card("Hansı ölçü?", "🐜 mm, ✏️ sm, 🏠 m, 🚗 km", "Qarışqanı millimetrlə, karandaşı santimetrlə, evi metrlə, yolu kilometrlə ölçmək rahatdır.")),
		lesson$1("perimetr", "Perimetr və sahə", "Hasar və xalça", card("Perimetr", "{olcu_6_3}", "Bütün tərəflərin cəmi perimetrdir, bağın hasarı kimi. 6 + 3 + 6 + 3 = 18 sm."), card("Sahə", "{dama_4_3}", "Fiqurun içinə sığan vahid kvadratların sayı onun sahəsidir. Burada 3 sırada 4 kvadrat var: 12 vahid kvadrat."), card("Düzbucaqlının sahəsi", "{olcu_8_4}", "Uzunluğu eninə vur: 8 · 4 = 32 kvadrat santimetr (sm²)."), card("Kvadrat", "{olcu_5_5}", "Tərəfi 5 sm olan kvadratın perimetri 4 · 5 = 20 sm, sahəsi isə 5 · 5 = 25 sm²-dir.")),
		lesson$1("kutle", "Kütlə", "Tərəzi nə deyir?", card("Qram və kiloqram", "1 kq = 1 000 q", "Yüngül şeyləri qramla, ağır şeyləri kiloqramla ölçürük. Yarım kiloqram 500 qramdır."), card("Çeviririk", "2 kq 350 q = 2 350 q", "Kiloqramı 1000 qrama çevir, qalan qramları əlavə et."), card("Ton", "1 t = 1 000 kq", "Fil, yük maşını və gəmi çox ağırdır. Onları tonla ölçürük."), card("Hansı ölçü?", "✏️ q, 🍉 kq, 🐘 t", "Qələm qramla, qarpız kiloqramla, fil tonla ölçülür.")),
		lesson$1("tutum", "Tutum", "Neçə litr sığar?", card("Millilitr", "1 l = 1 000 ml", "Balaca qabların tutumunu millilitrlə ölçürük. Bir çay qaşığı təxminən 5 ml-dir."), card("Ölçü qabı", "{qab_300}", "Suyun səviyyəsinin hansı xətdə durduğuna bax. Hər xətt 100 ml-dir. Burada 300 ml su var."), card("Çeviririk", "2 l 500 ml = 2 500 ml", "Yarım litr 500 ml-dir. Deməli, iki litr yarım 2500 ml edir."), card("Diqqətli ol", "🥛 🏺", "Dar qabda su hündür, enli qabda alçaq durur. Miqdar isə eyni ola bilər!")),
		lesson$1("saat", "Saat", "Dəqiqə, saniyə, sutka", card("Əqrəblər", "{saat_7_20}", "Qısa əqrəb saatı, uzun əqrəb dəqiqəni göstərir. Bu saat 7:20-ni göstərir. Uzun əqrəb hər rəqəmdə 5 dəqiqə keçir."), card("Rəqəmsal saat", "15:30 = günorta 3:30", "Günorta 12-dən sonra saymağa davam edirik: 13, 14, 15... Adi saatla tapmaq üçün 12 çıx: 15 − 12 = 3."), card("Nə qədər vaxt keçib?", "7:00 → 13:20", "Saatları və dəqiqələri ayrı çıx: 13 − 7 = 6 saat, 20 − 0 = 20 dəqiqə. Cavab: 6 saat 20 dəqiqə."), card("Vaxt vahidləri", "1 dəq = 60 san\n1 saat = 60 dəq\n1 gün = 24 saat", "1 həftədə 7 gün, 1 ildə 12 ay və 365, bəzən 366 gün var."))
	],
	"Məlumatların təsviri. Hadisələr": [
		lesson$1("diaqram", "Xətti diaqram", "Nöqtələri birləşdir", card("Xətti diaqram", "{xetti_20_40_50_20_10}", "Nəyin isə günbəgün necə dəyişdiyini göstərir. Aşağıda günlər, solda say yazılır. Nöqtələr xətlə birləşir."), card("Necə oxuyaq?", "{xetti_10_30_20_40}", "Günü tap, nöqtəyə qalx, sonra sola bax. C.a. (cümə axşamı) günü 40-dır."), card("Xətt danışır", "↗ artır, ↘ azalır, → dəyişmir", "Xətt yuxarı qalxırsa, say artır, aşağı enirsə, azalır. Düz gedirsə, dəyişmir."), card("Sütunlu diaqram", "{sutun_10_30_20_40}", "Eyni məlumatı sütunlarla da göstərmək olar. Ən hündür sütun ən böyük ədəddir.")),
		lesson$1("hadise", "Hadisələr", "Mütləq, yoxsa mümkün deyil?", card("Mütləq olacaq", "{torba_6}", "Torbada yalnız qırmızı toplar var. Baxmadan çıxarsan, top mütləq qırmızı olacaq. Göy top çıxması isə mümkün deyil."), card("Çox güman ki", "{torba_7_1}", "7 qırmızı, 1 sarı top var. Çox güman ki, qırmızı çıxacaq. Sarının çıxması çətindir, amma ola bilər."), card("Dörd söz", "mümkün deyil → çətin ki →\nçox güman ki → mütləq", "Bu sözlər hadisənin baş verməsinə nə qədər əmin olduğumuzu göstərir."), card("Həyatda", "☀️ 🌙", "Gecədən sonra səhər mütləq açılacaq. Balığın ağaca dırmaşması mümkün deyil.")),
		lesson$1("melumat", "Məlumatların təsviri. Praktik dərs", "Balaca tədqiqatçı", card("Məlumat topla", "🔍 📋", "Müşahidə et, ölç, dostlarından soruş. Məsələn, sinifdə kim hansı meyvəni sevir? Cavabları cədvəldə yaz."), card("Temperatur", "{termo_25}", "Havanın istiliyini termometrlə ölçürük. Burada 25 °C-dir (Selsi dərəcəsi). Su 0 °C-də donur, 100 °C-də qaynayır."), card("Göstər", "{sutun_20_15_10_15_20}", "Hər gün eyni saatda temperaturu yaz, sonra diaqram qur. Ən soyuq gün dərhal görünür: Ç. (çərşənbə)."), card("Nəticə çıxar", "20 − 10 = 10 °C", "Ən isti və ən soyuq günün fərqini tap. Diaqram suallara cavab verməyə kömək edir."))
	]
};
// src/content/grade-3/texnologiya.ts
var lesson = lessonsOfSubject("tex");
/** Card whose picture is shown large. Names in braces are drawings from CraftDrawings.tsx */
var seen = (title, visual, text) => ({
	...card(title, visual, text),
	big: true
});
/** Texnologiya lessons by unit of the school book. The explanations and drawings are our own; byBook puts them in the order of the book. */
var CRAFT = {
	"Texnoloji vasitələr": [
		lesson("alet", "Texnologiya bizim əhatəmizdə. Əmək alətləri", "Ustanın köməkçiləri", card("Texnologiya nədir?", "🌾 → 🍞", "Buğdadan çörək, taxtadan stul, parçadan paltar düzəlir. İnsanın bir şeyi başqa, faydalı şeyə çevirmək yolu texnologiyadır."), card("Hər işin öz aləti", "📏 ✂️ 🔨", "Alət işimizi asanlaşdırır. Xətkeşlə ölçürük, qayçı ilə kəsirik, çəkiclə mismar vururuq, mişarla taxta kəsirik."), card("Əl və elektrik alətləri", "🔨 · 🔌", "Çəkic və mişar əlimizin gücü ilə işləyir. Elektrik burğusu isə cərəyanla işləyir, ona görə işi daha tez görür. Belə alətlərdən yalnız böyüklər istifadə edir."), card("Əmək", "👩‍🍳 👷 👩‍⚕️", "Aşpaz, bənna, həkim, müəllim – hər biri öz əməyi ilə insanlara kömək edir. Dərsə hazırlaşmaq da əməkdir!")),
		lesson("kesici", "Kəsici və deşici alətlərlə iş", "Qayçı, iynə, biz və yapışqan", card("Qayçı ilə iş", "✂️", "Qayçını yoldaşına ağzı bağlı, dəstəyi ona tərəf ver. Qayçı ilə yerimə və onu açıq qoyma."), card("Necə kəsək?", "⭕ ✂️", "Düz xətti kəsəndə qayçı düzünə gedir. Dairə kəsəndə isə qayçını yox, kağızı yavaş-yavaş fırladırıq."), card("İynə və biz", "🧵", "İynəni iynə qabında saxla, ağzına alma və paltara sancma. Biz qalın materialda deşik açan iti alətdir. Onunla taxta altlıq üzərində və böyüklərin yanında işlə."), card("Yapışqan", "🧴 → 🧼", "Yapışqanı fırça ilə nazik yax. Gözünə düşsə, dərhal çoxlu su ilə yu və böyüklərə de. İşin sonunda əllərini və fırçanı yu.")),
		lesson("nisan", "Detalları nişanlama qaydaları. Pərgar vasitəsilə nişanlama", "Ölç, çək, sonra kəs", card("Nişanlama", "✏️ 📏", "Kəsməzdən əvvəl detalın yerini karandaşla çəkirik. Buna nişanlama deyilir. Xətkeşlə, trafaretlə və ya ülgü ilə nişanlamaq olar."), seen("Pərgar", "{compass}", "Pərgarın bir ayağında iynə, o birində qrifel var. İynə mərkəzdə durur, qrifel isə fırlanıb dairə çəkir. Pərgarı işdən sonra qutusuna qoy."), seen("Radius", "{radius}", "Dairənin mərkəzindən kənarına qədər olan məsafəyə radius deyilir. Pərgarın ayaqlarını 3 sm açsan, radiusu 3 sm olan dairə alınar."), seen("Dairəni bölək", "{parts2} {parts4} {parts8}", "Kağız dairəni yarıya qatlasan, 2 bərabər hissə alınar. Bir də qatlasan 4, daha bir dəfə qatlasan 8 hissə olar."))
	],
	"Məişət mədəniyyəti": [
		lesson("meiset", "Özünəxidmət. Sanitariya-gigiyena qaydaları", "Öz işimi özüm görürəm", card("Özünəxidmət", "🛏️ 🎒 👟", "Yatağını yığmaq, çantanı hazırlamaq, ayaqqabını silmək – bunlar özünəxidmətdir. Öz işini özün görəndə daha müstəqil olursan."), card("Təmizlik", "🦷 🧼", "Dişlərini səhər və yatmazdan əvvəl fırçala. Yeməkdən əvvəl və gəzintidən qayıdanda əllərini sabunla yu. Mikroblar təmizliyi sevmir!"), card("Səliqə", "🧦 💇 🧹", "Corabı hər gün dəyiş, saçını hər gün dara, dırnaqların uzananda tutulsun. Otağın və partan da təmiz olsun.")),
		lesson("bitki", "Bitkilər və onların insan sağlamlığında rolu", "Yaşıl dostlarımız", seen("Təmiz hava", "🌳 🌲", "Bitkilər nəfəs almağımız üçün lazım olan oksigeni havaya buraxır. Ağaclar tozu və səsi də azaldır. Ona görə parkda rahat nəfəs alırıq."), card("Bitki nə verir?", "🍎 💊 👕 🪑", "Bitkilərdən yemək, dərman, parça və taxta alınır. Pambıqdan sap əyirilir, çobanyastığından isə çay dəmlənir."), card("Meyvələr", "🍐 · 🍒 · 🍓", "Alma və armud toxumlu meyvələrdir. Gilas, ərik və şaftalı çəyirdəklidir. Çiyələk və moruq isə giləmeyvədir."), card("Diqqətli ol!", "🌿 ❓", "Tanımadığın bitkini və giləmeyvəni dadma, zəhərli ola bilər. Əvvəlcə böyüklərdən soruş.")),
		lesson("seher", "Səhər süfrəsi. Nahar süfrəsi", "Süfrəni özüm düzürəm", card("Səhər yeməyi", "🥚 🧀 🍞 🍵", "Səhər yeməyi günə güc verir. Süfrəyə çörək, yağ, pendir, yumurta, bal və çay qoyuruq."), seen("Nə harada olur?", "{cover_good}", "Boşqab ortada durur. Çəngəl solda, bıçaq və qaşıq sağda olur. Bıçağın ağzı boşqaba tərəf baxır."), card("Nahar süfrəsi", "🍲 🥗 🥤", "Əvvəlcə dayaz boşqab, üstünə dərin boşqab qoyulur. Dərin boşqab şorba üçündür. Su stəkanını və salfeti də unutma."), card("Salfet", "🔺", "Salfeti iki dəfə yarıya qatla – kvadrat alınar. Küncdən-küncə qatlasan, üçbucaq olar. Süfrə dərhal bayram görkəmi alır!")),
		lesson("sam", "Şam süfrəsi. Yemək masası arxasında davranış qaydaları", "Süfrədə nəzakət", card("Yüngül şam", "🥗 🐟 🍎", "Şam yeməyi yüngül olmalıdır. Yatmazdan 2–3 saat əvvəl yeyirik ki, yemək rahat həzm olunsun."), card("Süfrədə davranış", "🤫 🍽️", "Kiçik tikələrlə, səssiz ye. Ağzında yemək olanda danışma. Telefonu və kitabı süfrədən kənarda saxla."), card("Xahiş et", "🧂 🙂", "Uzaqdakı qabı götürmək üçün dartınma. \"Zəhmət olmasa, duzu verin\" de. Verənə təşəkkür et."), card("Çörəyin əməyi", "🌾 → 🍞", "Çörəyi yeyə biləcəyin qədər götür. Onu əkən, biçən, üyüdən və bişirən insanlar çox zəhmət çəkib."))
	],
	"Plastilindən yapma işləri": [
		lesson("ilbiz", "Plastilindən səkkizayaqlı ilbiz", "Dənizin ağıllı sakini", seen("Bu kimdir?", "{octopus}", "Səkkizayaqlı ilbiz dənizdə yaşayır. Ona ahtapot da deyirlər. Ayaqlarındakı sormaclarla əşyalardan bərk-bərk yapışır."), seen("1. Kürəciklər", "{oct_balls}", "Qəhvəyi plastilini 5 hissəyə böl: biri böyük, dördü kiçik olsun. Hər birini ovcunda yuvarlayıb kürəcik düzəlt."), seen("2. Ayaqlar", "{oct_star}", "4 kiçik kürəciyi uzun bağ kimi yay və hər birini yarı böl. 8 ayaq oldu! Onları ulduz kimi birləşdir, üstünə ağ nöqtələr düz."), card("3. Baş", "👀", "Böyük kürəciyi armud kimi uzat – bu, başdır. Ağ və qara plastilindən göz yapışdır, başı ayaqların ortasına bərkit. Hazırdır!")),
		lesson("tank", "Plastilindən tank", "Üç hissədən bir model", seen("Tankın hissələri", "{tank}", "Tankın altında tırtıllar, ortada gövdə, üstdə isə topu olan qala var. Tırtıl palçıqda və qumda batmamağa kömək edir."), seen("1. Tırtıllar", "{track}", "Qəhvəyi kürəcikləri yastıla və yan-yana düz – bunlar təkərlərdir. Ətrafına nazik lent dola. Belə tırtıldan 2 ədəd lazımdır."), card("2. Gövdə və qala", "🟩 + 🟢", "Yaşıl plastilindən yastı gövdə düzəlt və iki tırtılın arasına bərkit. Üstünə yarımdairə qala qoy, qabağına nazik çubuqdan top tax."), card("Özün fikirləş", "🚜", "Tırtıl yalnız tankda olmur. Buldozer və ekskavator da tırtılla gedir. Eyni üsulla özün buldozer düzəlt!")),
		lesson("zebr", "Plastilindən zebr", "Zolaqlı dost", seen("Zebr", "🦓", "Zebr Afrikada yaşayır və atın qohumudur. Hər zebrin zolaqları özünəməxsusdur, sənin barmaq izin kimi."), card("1. Gövdə və baş", "⚪", "Ağ plastilindən qalın bir bağ yay və bir ucunu yuxarı əy: gövdə və boyun alındı. Kiçik kürəcikdən baş düzəlt, boyuna bərkit."), card("2. Zolaqlar", "⚫⚪⚫⚪", "Qara plastilindən nazik bağlar yay və gövdəyə yapışdır. Qulaqları, yalı, gözləri və quyruğu da unutma."), card("3. Ayaqlar", "🦓", "4 eyni qalınlıqda bağ hazırla, gövdəyə bərkit. Ayaqlar çox nazik olsa, zebr yıxılar. Narıncı plastilinlə eyni üsulla pələng yapmaq olar!"))
	],
	"Aplikasiya işləri": [
		lesson("cicek", "Kağız zolaqlardan çiçək aplikasiyası", "Zolaqdan üzük, ilgək, ürək", seen("Zolaq nəyə çevrilir?", "{ring} {drop} {strip_heart}", "Nazik kağız zolağı əyib uclarını yapışdırırıq. Üzük, ilgək və ya ürək alınır. Bunlar çiçəyimizin hissələridir."), card("Necə kəsək?", "📏 ✂️", "Rəngli kağızda eni 2 sm olan zolaqlar çək və kəs. Zolaqların eni eyni olsun, onda çiçək səliqəli görünər."), seen("Çiçəyi yığaq", "{strip_flower}", "6 ilgək hazırla, uclarını ortada birləşdir – ləçəklər oldu. Ortasına sarı üzük, altına yaşıl gövdə və yarpaq yapışdır."), card("Hədiyyə et", "🎁 🌸", "Çiçəyi boş konfet qutusunun içinə yapışdırsan, çərçivəli hədiyyə alınar. Onu kimə bağışlayardın?")),
		lesson("panda", "Heyvan siluetləri. Panda", "Qara fonda ağ fiqur", seen("Siluet", "{panda_cut}", "Əşyanın bir rəngli, içi göstərilməyən təsviri siluet adlanır. Qara kağızda ağ panda fiquru çox aydın görünür."), seen("Panda", "🐼", "Panda Çində, bambuk meşələrində yaşayır və əsasən bambuk yeyir. Pandalar azdır, ona görə onları qoruyurlar."), card("Necə düzəldək?", "✏️ → ✂️ → 🧴", "Pandanı ağ kağıza çək və kontur üzrə kəs. Qara kağıza yapışdır. Gözlərini, burnunu və qulaqlarını qara flomasterlə tamamla.")),
		lesson("simmetrik", "Simmetrik naxışkəsmə", "Yarısını kəs, bütövünü al", seen("Simmetriya", "🦋", "Kəpənəyin sağ və sol qanadı eynidir. Onu ortadan qatlasan, iki yarı üst-üstə düşər. Bu qat xətti simmetriya oxudur."), seen("Yarısını çək", "{half_heart}", "Kağızı yarıya qatla. Qat xəttinə söykənən yarım fiqur çək və yalnız onu kəs. Qat xəttini kəsmə, yoxsa fiqur iki yerə ayrılar."), seen("İndi aç!", "{full_heart}", "Kağızı açanda bütöv ürək alınır və iki tərəfi tam eyni olur. Bu üsulla küknar, güldan və kəpənək də kəsmək olar.")),
		lesson("qar", "Qar dənəciyi aplikasiyasının hazırlanması", "Qışın naxışı", seen("Altı guşə", "❄️", "Qar dənəciyi kiçik buz kristalıdır. Onun adətən 6 guşəsi olur. Hər qar dənəciyinin naxışı fərqlidir."), card("Nazik kağız", "📄 → 🔺", "Kağızı bir neçə dəfə qatlayıb kəsirik. Qalın kağız qatlananda çətin kəsilir. Salfet və ya nazik kağız götür, ucu düz qayçı ilə işlə."), {
			...card("Özün kəs", "✂️ ❄️", "Qatlanmış kağızda istədiyin yerləri kəs, sonra kağızı aç. Hər dəfə başqa qar dənəciyi alınacaq!"),
			tool: "snow"
		}),
		lesson("kopek", "Həndəsi fiqurlardan aplikasiya. Məzəli köpək", "Dairə və yarımdairə", seen("Fiqurlardan köpək", "{dog}", "Bu köpəyin başı dairə, gövdəsi yarımdairədir. Sadə fiqurlardan az qala hər şeyi yığmaq olar."), seen("Hissələri kəsək", "{dog_parts}", "Pərgarla böyük və kiçik dairələr çək, kəs. Dairəni ortadan kəssən, 2 yarımdairə alınar: gövdə və qulaqlar üçün."), card("Yapışdıraq", "🧴 🐶", "Əvvəlcə gövdəni, sonra başı, axırda qulaqları və quyruğu yapışdır. Tükləri kağızdan nazik zolaq kimi kəs. Gözləri və burnu flomasterlə çək."))
	],
	"Mozaika işləri": [
		lesson("bayraq", "Rəngli kağızlardan Azərbaycan bayrağı mozaikası", "Üç rəng, aypara və ulduz", seen("Bayrağımız", "{flag}", "Bayrağımızda yuxarıdan aşağı üç zolaq var: mavi, qırmızı, yaşıl. Ortada ağ aypara və səkkizguşəli ulduz yerləşir."), card("Mozaika nədir?", "🟦🟥🟩", "Çoxlu kiçik hissəni yan-yana düzüb bir şəkil yaratmaq mozaikadır. Hissələr kağız, plastilin, muncuq və ya daş ola bilər."), seen("Bayrağı yığaq", "{flag_dots}", "Bayrağı ağ kartona çək. Deşikaçanla rəngli kağızlardan dairəciklər kəs. Zolaqları bir-bir yapışqanla və düz: əvvəl mavi, sonra qırmızı, sonda yaşıl.")),
		lesson("xari", "Plastilindən xarıbülbül mozaikası", "Şuşanın gülü", seen("Xarıbülbül", "{xari}", "Xarıbülbül Qarabağın, Şuşanın rəmzidir. Çiçəyi bülbülə oxşayır, adı da buradandır."), card("Kürəciklər", "🟣 🟢 🟣", "Açıq-bənövşəyi, tünd-bənövşəyi və yaşıl plastilindən nazik bağlar yay. Onları kiçik doğra, hər hissəni yuvarla."), card("Mozaikanı yığaq", "✏️ → 🟣", "Çiçəyin konturunu kartona çək. Kürəcikləri rənglərin yerinə görə, bir-birinə yaxın düz və yüngülcə bas. Qoru: canlı xarıbülbülü dərmək olmaz!")),
		lesson("tovuz", "Muncuqdan tovuzquşu mozaikası", "Rəngarəng quyruq", seen("Tovuzquşu", "🦚", "Tovuzquşunun gözəl uzun quyruğu var. Onu yelpik kimi açan erkək quşdur. Lələklərindəki naxışlar gözə oxşayır."), card("Muncuğu hazırla", "🔵 🟢 🟡", "Muncuqları rənglərinə görə ayrı qablara yığ. Onda işləyəndə axtarmırsan və yerə dağılmır. Muncuğu ağzına, burnuna salmaq olmaz!"), card("Mozaikanı yığaq", "🧴 → 🦚", "Quşu kartona çək. Yapışqanı hissə-hissə yax ki, qurumasın. Muncuqları mərkəzdən başlayıb kənara doğru düz.")),
		lesson("quzu", "Pambıqlı çöplərdən quzu mozaikası", "Yumşaq yun", seen("Quzu", "🐑", "Quzu qoyunun balasıdır. Onun yumşaq yunu var. Pambıq da yuna oxşayır, ona görə bu işə çox yaraşır."), card("Hazırlıq", "✂️ ☁️", "Quzunu mavi kartona çək. Pambıqlı çöplərin pambıq uclarını qayçı ilə kəs. Çöp qulağa soxmaq üçün deyil!"), card("Yunu düzək", "🧴 → 🐑", "Gövdəyə yapışqan yax və pambıq uclarını kənardan ortaya, sıx düz. Üzünü və ayaqlarını qara flomasterlə çək. Sarı boya ilə cücə də düzəltmək olar!"))
	],
	"Kağızqatlama": [
		lesson("firlangic", "Kağız fırlanğıc", "Küləklə oynayan oyuncaq", seen("Fırlanğıc", "{pinwheel}", "Külək fırlanğıcın qanadlarına dəyir və onu fırladır. Böyük külək turbinləri də belə fırlanır və elektrik verir."), seen("1. Qatla və kəs", "{pin_cut}", "Kvadrat kağızı küncdən-küncə iki dəfə qatla və aç. Qat xətləri ilə mərkəzə doğru kəs, amma mərkəzə çatma!"), card("2. Yığ", "📌", "Hər ikinci ucu mərkəzə gətir, 4 qanad alınar. Ortadan başı kürəcikli iynə keçir və çöpə bərkit. İynə işini böyüklərlə birlikdə gör.")),
		lesson("cerciva", "Kağız modullardan ürəkşəkilli çərçivə", "Kiçikdən böyüyə", seen("Modul nədir?", "{module}", "Modul bir-birinə keçən eyni kiçik hissədir. Kağızı qatlayıb üçbucaqlı modul düzəldirik. Modulun iki cibi və iki küncü var."), card("Modulu qatla", "📄 → ▭ → 🔺", "Kiçik düzbucaqlı kağızı yarıya qatla. İki tərəfini ortaya endir. Alt kənarları yuxarı qaldır və üçbucağı yarıya bük."), seen("Çərçivəni yığ", "{heart_frame}", "Bir modulun künclərini o birinin ciblərinə tax. 24 qırmızı və 24 ağ modulu növbə ilə düz və ürək kimi əy. İçinə sevdiyin şəkli qoy!")),
		lesson("mamont", "Kağızı qatlayırıq və kəsirik. Mamont fiquru", "Buz dövrünün fili", seen("Mamont", "{mammoth}", "Mamont filin qədim qohumu idi. Uzun tükləri və əyri dişləri vardı. Mamontlar indi yaşamır, nəsli kəsilib."), card("Qatla", "◻️ → 🔺", "Kvadrat kağızı küncdən-küncə qatla və aç. İki yan kənarı ortadakı xəttə gətir. Ucu qatlayanda baş və xortum alınır. Hər qatı dırnağınla sığalla."), card("Kəs və çək", "✂️ ✏️", "Xortumun yanından nazik hissə kəssən, dişlər ayrılar. Arxadan kiçik quyruq kəs. Sonda gözünü flomasterlə çək."))
	],
	"İpliklə iş": [
		lesson("tikis", "“Kənar” və “ilgək” tikişləri", "Parçanın qırağını qoruyuruq", seen("Kənar tikişi", "{stitch_edge}", "Sap parçanın qırağından çəp-çəp keçir. Bu tikiş qırağı möhkəm saxlayır ki, parça sökülməsin."), seen("İlgək tikişi", "{stitch_loop}", "Hər dəfə iynə sapın ilgəyindən keçir. Parçanın qırağında düz bir xətt yaranır. Salfetin kənarını belə bəzəyirlər."), card("Səliqəli tikək", "🧵", "Sapı çox uzun götürmə, dolaşar. Tikişlərin arası və hündürlüyü eyni olsun. Sonda sapı düyünlə bağla."), card("Düyməni tikək", "👕 🔘", "Düymə düşübsə, tikməyi öyrən! Sapı deşiklərdən bir neçə dəfə keçir və arxa tərəfdən bağla. İynəni sonra iynə qabına qoy.")),
		lesson("aslan", "İplikdən “Şən aslan” oyuncağı", "Yumşaq yallı dost", seen("Şən aslan", "🦁", "Erkək aslanın başında sıx yal olur. Biz bu yalı yumşaq yun ipdən düzəldəcəyik."), seen("İplik topası", "{pompon}", "İpi dörd barmağına 80–100 dəfə dola. Dolağı ehtiyatla çıxar, sapla möhkəm bağla və ilgəkləri kəs. Ucları hər tərəfə aç."), card("Aslanı yığ", "❤️ + 🧶 + 🟡", "Kartondan ürək kəs və topanı onun üstünə yapışdır. Üstünə aslanın üzünü, altına sarı kartondan gövdəni bərkit. Quyruğun ucuna da ip tax.")),
		lesson("ayi", "Hərəkətli detalları olan oyuncaqlar. Şən ayı balası", "Sapı çək, ayı rəqs etsin!", seen("Necə hərəkət edir?", "{bear_toy}", "Ayının pəncələri gövdəyə tərpənən şəkildə bağlanıb. Arxadakı sapı çəkəndə pəncələr qalxır. Belə hissəyə hərəkətli detal deyilir."), seen("Hissələr", "{bear_parts}", "Kartondan 5 hissə kəsirik: başla birlikdə gövdə və 4 pəncə. Pəncələri eyni ülgü ilə çəksək, eyni ölçüdə olar."), card("Yığaq", "🧸 🧵", "Birləşmə yerlərində deşik açırıq, bu işi böyüklər görsün. Pəncələri bərkidirik, arxadan sapla cüt-cüt bağlayırıq. Uzun sapı da onlara düyünləyirik."))
	],
	"Texnoloji maşınlar və nəqliyyat vasitələri": [
		lesson("neqliyyat", "Texnoloji maşınlar. Yerüstü və yeraltı nəqliyyat vasitələri", "Dəzgahdan metroya", card("Maşın nədir?", "⚙️", "Maşın insanın işini yüngülləşdirən qurğudur. Avtomobil də, tikiş maşını da, kompüter də maşındır."), card("Dəzgahlar", "🏭", "Zavodda detalları dəzgahlar hazırlayır. Biri taxtanı kəsir, biri şüşəni, başqası dəmiri əyir. Dəzgah eyni işi tez və dəqiq görür."), card("Yerüstü və yeraltı", "🚌 🚆 · 🚇", "Avtobus, qatar və yük maşını yerin üstü ilə gedir. Metro qatarları isə əsasən yerin altı ilə hərəkət edir."), card("Yolda", "🚸 🚦", "Yolu yalnız piyada keçidindən və yaşıl işıqda keç. Avtomobildə kəməri həmişə tax.")),
		lesson("havasu", "Nəqledici maşınlar. Hava nəqliyyatı. Su nəqliyyatı", "Qaldırır, uçur, üzür", seen("Nəqledici maşınlar", "🏗️ {digger}", "Kran ağır yükü hündürə qaldırır. Ekskavator torpağı qazır. Eskalator isə metroda insanları yuxarı və aşağı aparır."), card("Havada", "✈️ 🚁 🎈", "Təyyarə və vertolyot mühərriklə uçur. Hava şarını isə isti hava qaldırır, çünki isti hava soyuqdan yüngüldür."), card("Suda", "🚢 ⛵ 🛶", "İlk insanlar sal və qayıqla üzürdülər. Yelkənlini külək aparır. Tanker neft daşıyan gəmidir."), card("Forma vacibdir", "🐟 → 🚢", "Gəminin burnu balıq kimi uzunsov və itidir. Ona görə suyu asan yarır və cəld üzür.")),
		lesson("avadanliq", "Məişət avadanlığı. Elektron maşınlar", "Evdəki köməkçilər", seen("Evdəki köməkçilər", "{fridge} {washer} {vacuum}", "Soyuducu yeməyi xarab olmaqdan qoruyur, paltaryuyan paltarları yuyur, tozsoran tozu yığır."), card("Təhlükəsizlik", "🔌 🚫 💧", "Elektrik cihazına yaş əllə toxunma. Ştekeri naqildən yox, özündən tutub çıxar. Cihaz xarabdırsa, böyüklərə de."), card("Elektron maşınlar", "🖥️ 💻 📱", "Kompüter, planşet və telefon elektron maşınlardır. Onlar məlumatı saxlayır, göndərir və hesablayır. Kompüter sözünün mənası \"hesablayıcı\"dır."), card("Qənaət edək", "💡 🌍", "Otaqdan çıxanda işığı söndür. Soyuducunun qapısını çox açıq saxlama. Belə etsən, elektrik enerjisinə qənaət olunar."))
	]
};
// src/content/grade-3/book.ts
/** Units and topics exactly as in the contents pages (Mündəricat) of the grade 3 school books. The Azərbaycan dili book lists only its stories there, so its topics are the names of its rules. */
var BOOKS = {
	riyaziyyat: [
		["Ədədlər (1000-ə qədər)", [
			"Üçrəqəmli ədədlər",
			"Ədədin yazılış formaları",
			"Ədədlərin müqayisəsi və sıralama",
			"Yuvarlaqlaşdırma"
		]],
		["Toplama (1000-ə qədər)", [
			"Üçrəqəmli ədədlərin toplanması",
			"Üçrəqəmli ədədlərin toplanması (yeni onluğun yaranması)",
			"Üçrəqəmli ədədlərin toplanması (yeni yüzlüyün yaranması)",
			"Üçrəqəmli ədədlərin toplanması (yeni onluq və yüzlüyün yaranması)",
			"Üç və daha çox ədədin toplanması",
			"Toplamanın digər üsulları"
		]],
		["Çıxma (1000-ə qədər)", [
			"Üçrəqəmli ədədlərin çıxılması",
			"Üçrəqəmli ədədlərin çıxılması (onluğun ayrılması)",
			"Üçrəqəmli ədədlərin çıxılması (yüzlüyün ayrılması)",
			"Üçrəqəmli ədədlərin çıxılması (onluq və yüzlüyün ayrılması)",
			"Çıxmanın digər üsulları",
			"Təqribi toplama və çıxma"
		]],
		["Vurma və bölmə", [
			"6-ya və 7-yə vurma",
			"8, 9 və 10-a vurma",
			"2, 3, 4 və 5-ə bölmə",
			"6-ya və 7-yə bölmə",
			"8, 9 və 10-a bölmə",
			"Məchulun tapılması"
		]],
		["Riyazi ifadələr. Tənlik", [
			"Əməllər ardıcıllığı",
			"Dəyişəni olan ifadələr",
			"Tənlik"
		]],
		["Həndəsi fiqurlar", [
			"Kəsişən və paralel düz xətlər",
			"Müstəvi fiqurlar",
			"Simmetriya və yerdəyişmə",
			"Fəza fiqurları",
			"Müstəvi və fəza fiqurlarının əlaqəsi"
		]],
		["Vurma və bölmə. 2-ci hissə", [
			"Vurmanın xassələri",
			"İkirəqəmli ədədin birrəqəmli ədədə vurulması",
			"Üçrəqəmli ədədin birrəqəmli ədədə vurulması",
			"Qalıqlı bölmə",
			"İkirəqəmli ədədin birrəqəmli ədədə bölünməsi",
			"Üçrəqəmli ədədin birrəqəmli ədədə bölünməsi",
			"Vurma və bölmənin digər üsulları"
		]],
		["Kəsrlər", [
			"Tam və bərabər hissələr. Kəsr",
			"Ədədin hissəsi",
			"Kəsrlərin müqayisəsi"
		]],
		["Ədədlər (10 000-ə qədər). Pullar", [
			"Dördrəqəmli ədədlər",
			"Pullarla hesablamalar",
			"Gəlir, xərc, qazanc"
		]],
		["Ölçmə", [
			"Uzunluq",
			"Perimetr və sahə",
			"Kütlə",
			"Tutum",
			"Saat"
		]],
		["Məlumatların təsviri. Hadisələr", [
			"Xətti diaqram",
			"Hadisələr",
			"Məlumatların təsviri. Praktik dərs"
		]]
	],
	azdili: [
		["Fərd və toplum", [
			"Sözlərdə saitlərin yazılışı",
			"Epizod, xarakter, ideya",
			"Sözlərdə samitlərin yazılışı",
			"Sözün tərkibi",
			"Sadə və düzəltmə sözlər",
			"İki və dörd cür yazılan şəkilçilər",
			"Ssenari və köhnəlmiş sözlər"
		]],
		["Dünyamızı tanıyaq", [
			"Söz, anlayış",
			"İsim – ad bildirən söz",
			"Ümumi və xüsusi isimlər",
			"Söz və söz birləşməsi",
			"Ölkə və xalq adları",
			"İnformativ mətn"
		]],
		["Qəribə heyvanlar", [
			"Söz ortasında k, t, p, q samitlərinin yazılışı",
			"Söz, söz birləşməsi, cümlə",
			"Cümlənin məqsədə görə növləri",
			"Sifət",
			"Yarımbaşlıq, haşiyə, şərh"
		]],
		["Təbii fəlakətlər", [
			"Mürəkkəb sözlər",
			"Mürəkkəb sözlərin yazılışı",
			"Mürəkkəb sözlərdə eyni sözün təkrarı",
			"Təxəyyül və fakt",
			"Xəbər və istinad",
			"Qafiyə və ritm",
			"Xüsusi isimlərin yaranması"
		]],
		["İxtiralar", [
			"Söz sonunda “k” samitinin yazılışı",
			"Söz sonunda “q” samitinin yazılışı",
			"“L” samiti ilə başlanan şəkilçilər",
			"Say",
			"Sayın yazılış formaları"
		]],
		["Unudulmaz qəhrəmanlar", [
			"Köməkçi sözlər",
			"Mürəkkəb cümlə",
			"Mürəkkəb cümlədə vergül və bağlayıcılar",
			"Bağlayıcıların növləri",
			"Bağlayıcıların bir-birini əvəz etməsi"
		]],
		["Odlar yurdu", [
			"Şəxs əvəzliyi",
			"Feil nədir?",
			"Bənzətmə",
			"Sözün həqiqi və məcazi mənası",
			"Feilin şəxsə görə dəyişməsi",
			"Feilin zamanları",
			"Feilin şəxsə və zamana görə dəyişməsi"
		]],
		["Hikmət xəzinəsi", [
			"Samitlərin yazılışı",
			"Sözün tərkibi. Təkrar",
			"Əsas və köməkçi sözlər",
			"Söz birləşməsi. Cümlə",
			"Atalar sözləri, hikmət, aforizm",
			"Dastan, əfsanə, rəvayət, təmsil, lətifə"
		]]
	],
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
/** Adds the lessons written for the book units, puts a subject's topics in the order of the book and lists the book topics that have no lesson of that name yet */
function byBook(subject, more = {}) {
	const book = BOOKS[subject.id];
	if (!book) return subject;
	const own = (title) => [...subject.topics.find((t) => t.title === title)?.lessons ?? [], ...more[title] ?? []];
	const units = book.map(([title, names]) => {
		const place = (l) => (names.indexOf(l.title) + names.length + 1) % (names.length + 1);
		const lessons = own(title).sort((a, b) => place(a) - place(b));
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
// src/content/grade-3/deeper.ts
/** Extra pages for the harder lessons: worked examples and usual mistakes. They come after the lesson's own cards. */
var DEEPER = {
	"riy-3-yuvarlaq": [card("Addım-addım yuvarlaqlaşdıraq", "346 ≈ 350", "Onluğa qədər yuvarlaqlaşdırırıq, ona görə təkliyə baxırıq. Təklik 6-dır, deməli onluq artır: 4 əvəzinə 5. Təkliyin yerinə 0 yazırıq."), card("Bir ədəd, iki cavab", "346 ≈ 350 (onluq)\n346 ≈ 300 (yüzlük)", "Yüzlüyə qədər yuvarlaqlaşdıranda onluğa baxırıq. Onluq 4-dür, yüzlük dəyişmir. Əvvəlcə sualı diqqətlə oxu!")],
	"riy-3-top_iki": [card("Birlikdə toplayaq", "{alth_a_286_457_743}", "6 + 7 = 13: 3 yaz, 1 yadda. 8 + 5 + 1 = 14: 4 yaz, 1 yadda. 2 + 4 + 1 = 7. Cavab 743."), card("Səhvi tap", "286 + 457 = 633 ❌", "Burada yadda saxlanan 1-lər unudulub. Hər dəfə 1-i növbəti mərtəbənin üstündə yaz, sonra mütləq əlavə et. Düzgün cavab 743-dür.")],
	"riy-3-top_uc": [card("Addım-addım toplayaq", "{alth_a_136_245_378_759}", "6 + 5 + 8 = 19: 9 yaz, 1 yadda. 3 + 4 + 7 + 1 = 15: 5 yaz, 1 yadda. 1 + 2 + 3 + 1 = 7. Cavab 759."), card("10 verən cütlər", "1 və 9 · 2 və 8 · 3 və 7\n4 və 6 · 5 və 5", "Təklikləri toplayanda əvvəl 10 verən cütü axtar. 7 + 8 + 3 misalında 7 ilə 3 dostdur: 10 + 8 = 18.")],
	"riy-3-top_usul": [card("Bir də birlikdə", "398 + 256 =\n400 + 254 = 654", "398-ə 2 çatmır ki, 400 olsun. 2-ni 256-dan götürürük, 254 qalır. İndi toplamaq asandır!"), card("Hansı üsulu seçim?", "398 → yuvarlaq et\n243 + 125 → ayır", "Ədəd yüzlüyə çox yaxındırsa, onu yuvarlaq et. Yaxın deyilsə, mərtəbələrə ayır: 300 + 60 + 8 = 368.")],
	"riy-3-cix_onluq": [card("Birlikdə çıxaq", "{alth_s_673_238_435}", "3-dən 8 çıxmır. 7 onluqdan birini götürürük: 13 − 8 = 5. Onluqlardan 6 qaldı: 6 − 3 = 3. Yüzlüklər: 6 − 2 = 4. Cavab 435."), card("Səhvi tap", "673 − 238 = 445 ❌", "Onluğun azaldığı unudulub: 7 − 3 = 4 yazılıb. Bir onluğu təkliyə vermişdik, ona görə 6 − 3 = 3 olmalıdır. Düzgün cavab 435-dir.")],
	"riy-3-cix_yuzluk": [card("Birlikdə çıxaq", "{alth_s_749_382_367}", "9 − 2 = 7. 4 onluqdan 8 onluq çıxmır, bir yüzlük götürürük: 14 − 8 = 6. Yüzlüklərdən 6 qaldı: 6 − 3 = 3. Cavab 367."), card("Əvvəlcədən bil", "749 − 382\n4 < 8", "Onluqları müqayisə et. Yuxarıdakı onluq kiçikdirsə, yüzlükdən kömək alacaqsan. Kiçik deyilsə, kömək lazım deyil.")],
	"riy-3-cix_iki": [card("Birlikdə çıxaq", "{alth_s_634_278_356}", "14 − 8 = 6. Onluqlardan 2 qaldı, yüzlükdən 10 onluq götürürük: 12 − 7 = 5. Yüzlüklərdən 5 qaldı: 5 − 2 = 3. Cavab 356."), card("İki sıfır, bir qayda", "{alth_s_400_136_264}", "400-ü belə düşün: 3 yüzlük, 9 onluq, 10 təklik. İndi hər şey çıxır: 10 − 6 = 4, 9 − 3 = 6, 3 − 1 = 2. Cavab 264.")],
	"riy-3-cix_usul": [card("Yüzlüyə çatdır", "452 − 98 =\n454 − 100 = 354", "98-ə 2 əlavə etsək, 100 olar. 452-yə də 2 əlavə edirik ki, fərq dəyişməsin."), card("İrəli say", "287 → 290 → 300\n3 + 10 = 13", "Ədədlər yaxındırsa, kiçikdən böyüyə qədər say. 287-dən 290-a 3, 290-dan 300-ə 10 addımdır. Deməli, 300 − 287 = 13.")],
	"riy-3-mechul": [card("Birlikdə tapaq", "? · 6 = 42\n42 : 6 = 7", "Vuruq gizlənib, hasil məlumdur. Hasili o biri vuruğa bölürük. Yoxla: 7 · 6 = 42."), card("Vur, yoxsa böl?", "? : 8 = 3 → vur\n24 : ? = 8 → böl", "Birincidə bölünən, yəni ən böyük ədəd gizlənib: 3 · 8 = 24. İkincidə bölən gizlənib: 24 : 8 = 3.")],
	"riy-3-ardicil": [card("Uzun misal", "40 − 6 · 3 + 5\n40 − 18 + 5\n22 + 5 = 27", "Əvvəl vurma: 6 · 3 = 18. Sonra soldan sağa: 40 − 18 = 22, 22 + 5 = 27. Hər addımı yeni sətirdə yazsan, çaşmazsan."), card("Mötərizə nəyi dəyişir?", "36 : 4 + 5 = 14\n36 : (4 + 5) = 4", "Birincidə əvvəl bölürük: 9 + 5 = 14. İkincidə əvvəl mötərizəni hesablayırıq: 36 : 9 = 4. Ədədlər eynidir, cavablar başqa!")],
	"riy-3-deyisen": [card("İki əməl varsa", "n = 6 olsa,\n3 · n + 4 = 18 + 4 = 22", "Əvvəl n-in yerinə 6 yazırıq. Sonra əməllər ardıcıllığını xatırlayırıq: vurma birinci, toplama ikinci."), card("Sözdən ifadəyə", "📚 x − 3", "Rəfdə x kitab vardı, 3-ü götürüldü. Qalan kitablar: x − 3. Rəfdə 10 kitab olsaydı, 10 − 3 = 7 kitab qalardı.")],
	"riy-3-feza": [card("Piramidanı sayaq", "{pir_dord}", "Üzlər: 1 oturacaq və 4 yan üz, cəmi 5. Tillər: 4-ü altda, 4-ü yanda, cəmi 8. Təpələr: 4-ü altda, 1-i yuxarıda, cəmi 5."), card("Prizmanı sayaq", "{pr_uc}", "Üzlər: 2 oturacaq və 3 yan üz, cəmi 5. Tillər: 3 + 3 + 3 = 9. Təpələr: 3 + 3 = 6. Qırıq xətt arxadakı tili göstərir, onu da say!")],
	"riy-3-xasse": [card("Böyük vuruğu parçala", "7 · 14 = 7 · 10 + 7 · 4\n70 + 28 = 98", "14-ü 10 və 4 kimi ayırırıq. Hər hissəni 7-yə vurub toplayırıq. Dəftərsiz də hesablamaq olar!"), card("Dostları tap", "5 · 9 · 2 = 10 · 9 = 90", "Soldan başlamaq məcburi deyil. 5 ilə 2 dostdur, hasili 10 edir. Sonra 10-u 9-a vurmaq çox asandır.")],
	"riy-3-vur2": [card("Birlikdə vuraq", "{alth_m_47_6_282}", "6 · 7 = 42: 2 yaz, 4 yadda. 6 · 4 = 24, üstəgəl 4 = 28. Cavab 282."), card("Səhvi tap", "47 · 6 = 242 ❌", "Yadda saxlanan 4 unudulub: 24 yazılıb, 28 yox. Əvvəl vur, sonra yadda saxladığını əlavə et. Düzgün cavab 282-dir.")],
	"riy-3-vur3": [card("Birlikdə vuraq", "{alth_m_268_3_804}", "3 · 8 = 24: 4 yaz, 2 yadda. 3 · 6 = 18, üstəgəl 2 = 20: 0 yaz, 2 yadda. 3 · 2 = 6, üstəgəl 2 = 8. Cavab 804."), card("Təxminlə yoxla", "268 · 3 ≈ 300 · 3 = 900", "804 ədədi 900-ə yaxındır, deməli cavab ağlabatandır. 84 alınsaydı, harada səhv etdiyini axtarardın.")],
	"riy-3-bolme": [card("Birlikdə bölək", "29 : 4 = 7 (q 1)", "4-4 say: 4, 8, 12, 16, 20, 24, 28. 29-u keçməyən ən böyük ədəd 28-dir. 28 : 4 = 7, 29 − 28 = 1. Qalıq 1-dir."), card("Qalıq da vacibdir", "🚣 23 : 4 = 5 (q 3)", "23 uşaq 4 yerlik qayıqlara minir. 5 qayıq dolur, 3 uşaq qalır. Hamı minsin deyə 6 qayıq lazımdır! Sualda nə soruşulduğuna bax.")],
	"riy-3-bol2": [card("Birlikdə bölək", "{bolme_84_3}", "8 onluq : 3 = 2, 2 onluq qalır. 4 təkliyi yanına endiririk, 24 olur. 24 : 3 = 8. Cavab 28."), card("Dörd addım", "böl → vur → çıx → endir\n{bolme_91_7}", "9 : 7 = 1. 1 · 7 = 7. 9 − 7 = 2. 1-i endir: 21. İndi yenidən: 21 : 7 = 3. Cavab 13.")],
	"riy-3-bol3": [card("Birlikdə bölək", "{bolme_584_4}", "5 : 4 = 1, qalıq 1. 8-i endir: 18 : 4 = 4, qalıq 2. 4-ü endir: 24 : 4 = 6. Cavab 146."), card("Neçə rəqəm olacaq?", "648 : 2 → 3 rəqəm\n148 : 2 → 2 rəqəm", "6 yüzlük 2-yə bölünür, cavab üçrəqəmlidir: 324. 1 yüzlük isə 2-yə çatmır, cavab ikirəqəmlidir: 74. Bunu bölməzdən əvvəl bilmək olar!")],
	"riy-3-vb_usul": [card("Vurmada fənd", "48 · 5 = 50 · 5 − 2 · 5\n250 − 10 = 240", "48 əvəzinə 50 götürdük, bu, 2 dənə artıqdır. Ona görə 2 · 5 = 10 çıxırıq."), card("Bölmədə fənd", "96 : 4 = 80 : 4 + 16 : 4\n20 + 4 = 24", "96-nı 90 və 6 kimi ayırsaq, 4-ə bölmək çətin olar. 80 və 16 isə 4-ə rahat bölünür. Hissələri ağılla seç!")],
	"riy-3-kesr": [card("Birlikdə yazaq", "{zolaq_3_8}\n{k_3_8}", "Zolaq 8 bərabər hissəyə bölünüb, 8 məxrəcdir. 3 hissə rənglidir, 3 surətdir. Rəngsiz hissələr isə 5/8-dir."), card("Tamı düzəldək", "{kesr_5_6}", "Dairənin 5/6 hissəsi rənglidir, 1/6 hissəsi ağdır. Birlikdə 6/6, yəni tam dairə edir.")],
	"riy-3-hisse": [card("Birlikdə tapaq", "20 ədədinin 3/4 hissəsi\n20 : 4 = 5\n5 · 3 = 15", "Əvvəl məxrəcə bölüb bir hissəni tapırıq: 5. Bizə 3 belə hissə lazımdır, ona görə 3-ə vururuq."), card("Şəkildə görək", "{qrup_4_12}", "12 dairəni 3 bərabər qrupa bölsək, hər qrupda 4 dairə olar. 4 narıncı dairə hamısının 1/3 hissəsidir.")],
	"riy-3-kesr_muq": [card("Tələyə düşmə!", "{zolaq_1_3}\n{zolaq_1_8}", "8 ədədi 3-dən böyükdür, amma 1/8 kəsri 1/3-dən kiçikdir. Çox hissəyə bölünəndə hər hissə kiçilir."), card("Yarımla müqayisə et", "{zolaq_1_4}\n{zolaq_2_4}\n{zolaq_3_4}", "2/4 düz yarımdır. 1/4 yarımdan azdır, 3/4 isə yarımdan çoxdur. Yarım yaxşı köməkçidir!")],
	"riy-3-minlik": [card("Birlikdə müqayisə edək", "5 382 < 5 391", "Minliklər eynidir: 5. Yüzlüklər də eynidir: 3. Onluqlara baxırıq: 8 onluq 9 onluqdan azdır. Təkliklərə baxmağa ehtiyac yoxdur."), card("Növbəti ədəd", "3 999 + 1 = 4 000", "9 təklik üstəgəl 1 yeni onluq yaradır, o, yeni yüzlük, o da yeni minlik yaradır. Hamısı bir-birinin ardınca dəyişir!")],
	"riy-3-pul": [card("Birlikdə çıxaq", "9 man 20 qəp −\n3 man 75 qəp", "20 qəpikdən 75 qəpik çıxmır. 1 manatı xırdalayırıq: 8 manat 120 qəpik. 120 − 75 = 45, 8 − 3 = 5. Cavab 5 manat 45 qəpik."), card("Bir neçə dənə alanda", "3 · 1 man 40 qəp", "Manatları vur: 3 manat. Qəpikləri vur: 120 qəpik, yəni 1 manat 20 qəpik. Cəmi 4 manat 20 qəpik.")],
	"riy-3-gelir": [card("Birlikdə hesablayaq", "🍪 15 · 2 = 30 man\n30 − 13 = 17 man", "15 peçenyenin hərəsini 2 manata satdın: gəlir 30 manat. Un və şəkərə 13 manat verdin: bu, xərcdir. Qazanc 17 manatdır."), card("Xərc gizlənibsə", "xərc = gəlir − qazanc\ngəlir = xərc + qazanc", "Gəlir 50 manat, qazanc 18 manatdırsa, xərc 50 − 18 = 32 manatdır. Gəlir üçündən ən böyüyüdür.")],
	"riy-3-uzunluq": [card("Böyükdən kiçiyə", "4 m 35 sm\n400 sm + 35 sm = 435 sm", "Əvvəl metri santimetrə çevir: 4 · 100 = 400. Sonra qalan santimetrləri əlavə et."), card("Kiçikdən böyüyə", "76 mm = 7 sm 6 mm\n3 250 m = 3 km 250 m", "76 mm-də 7 dənə 10 mm var, 6 mm qalır. 3 250 m-də 3 dənə 1 000 m var, 250 m qalır.")],
	"riy-3-perimetr": [card("Hansını soruşurlar?", "hasar → perimetr, sm\nxalça → sahə, sm²", "Kənar boyunca gediriksə, perimetrdir: tərəfləri topla. İçini örtürüksə, sahədir: uzunluğu eninə vur. Ölçü vahidləri də fərqlidir."), card("Gizli tərəf", "perimetr 20 sm, uzunluq 6 sm\n20 : 2 = 10\n10 − 6 = 4 sm", "Perimetrin yarısı bir uzunluq və bir endir. Ondan uzunluğu çıxsaq, en qalır. Yoxla: 6 + 4 + 6 + 4 = 20.")],
	"riy-3-kutle": [card("Sıfırı unutma", "3 kq 40 q = 3 040 q", "3 kq 3 000 qramdır. Üstünə 40 əlavə edirik: 3 040. 340 yazmaq səhv olardı!"), card("Birlikdə toplayaq", "1 kq 700 q + 600 q", "700 + 600 = 1 300 q, bu da 1 kq 300 q deməkdir. Cəmi 2 kq 300 q. Qramlar 1 000-ə çatanda yeni kiloqram yaranır.")],
	"riy-3-tutum": [card("Sıfırı unutma", "3 l 50 ml = 3 050 ml", "3 l 3 000 ml-dir. 50 ml əlavə edirik: 3 050 ml."), card("Nə qədər qaldı?", "1 l − 350 ml\n1 000 − 350 = 650 ml", "Litrdən millilitr çıxmaq üçün əvvəl litri millilitrə çevir. Vahidlər eyni olanda hesablamaq asandır.")],
	"riy-3-saat": [card("Dəqiqə çatmasa", "8:45 → 9:00 → 10:00 → 10:20", "Hissə-hissə say: 9:00-a qədər 15 dəqiqə, 10:00-a qədər 1 saat, sonra 20 dəqiqə. Cəmi 1 saat 35 dəqiqə keçib."), card("Günortadan sonra", "{saat_4_40}\n16:40", "Günortadan sonra əqrəbli saat 4:40 göstərirsə, rəqəmsal saat 16:40 yazır: 4 + 12 = 16. Səhər isə hər ikisi 4:40 göstərir.")],
	"riy-3-diaqram": [card("Birlikdə oxuyaq", "{xetti_10_30_20_40}", "Ən böyük say C.a. günündədir: 40. Ən kiçik say B.e. günündədir: 10. Ç.a. günü Ç. günündən 30 − 20 = 10 çoxdur.")],
	"az-3-samit": [card("Birlikdə yoxlayaq", "corab → corabı\narmud → armudu", "\"Corap\", \"armut\" eşidirik. Sonuna sait artıranda b və d aydın eşidilir. Deməli, corab və armud yazırıq.")],
	"az-3-terkib": [card("Birlikdə ayıraq", "kitablar → kitab + lar\nçiçəkçi → çiçək + çi", "Əvvəl ən kiçik mənalı hissəni tap. Bu, kökdür. Ondan sonra gələn hər şey şəkilçidir."), card("Tələyə düşmə!", "🐟 balıq · 🍯 bal", "Balıq sözünün içində \"bal\" eşidilir, amma balığın bala heç bir dəxli yoxdur. Kökün mənası sözün mənası ilə bağlı olmalıdır.")],
	"az-3-sade": [card("Məna dəyişdi?", "duz → duzlu: yeni söz\nduz → duzlar: eyni söz", "Duzlu artıq duz deyil, dad bildirir: yeni söz yarandı, düzəltmədir. Duzlar isə yenə duzdur, yeni söz yaranmadı."), card("Söz düzəldən şəkilçilər", "arı → arıçı\ndad → dadlı\ndost → dostluq\nev → evsiz", "-çı⁴, -lı⁴, -lıq⁴, -sız⁴ yeni söz yaradır. Bu şəkilçiləri tanısan, düzəltmə sözü tez taparsan.")],
	"az-3-sekilci": [card("Birlikdə yazaq", "göl: göllər, göldə\nbulud: buludlar, buludlu", "Göl sözündə sait ö incədir: -lər, -də. Bulud sözündə son sait u qalındır: -lar. Dörd cür yazılan şəkilçi isə u ilə yazılır: -lu."), card("Yalnız son sait", "telefon → telefonlar", "Sözdə bir neçə sait ola bilər: e, e, o. Biz ancaq sonuncuya baxırıq. O qalındır, ona görə -lar yazırıq.")],
	"az-3-xususi": [card("Cümlədə axtaraq", "Toplan Kür çayına baxdı. 🐕", "Toplan itin adıdır, Kür çayın adıdır: xüsusi isimlərdir. \"Çay\" isə bütün çaylara aiddir, ona görə kiçik hərflə yazılıb.")],
	"az-3-birlesme": [card("Cümlədən seçək", "Balaca pişik isti süd içdi. 🐱", "Hansı pişik? Balaca pişik. Necə süd? İsti süd. Bir-birini izah edən belə sözlər söz birləşməsi yaradır."), card("Birlikdə düzəldək", "məktəb + həyət\nməktəbin həyəti", "İki sözü yan-yana qoymaq azdır. Birinciyə -in, ikinciyə -i artırdıq və onlar bağlandı.")],
	"az-3-orta": [card("Hecalara böl", "sək-kiz · toq-qa\ntap-pıl-tı", "Qoşa samitli sözü hecalara ayır. Eyni hərfin biri bir hecada, o biri növbəti hecada qalır. Beləcə heç birini unutmazsan."), card("Birlikdə düzəldək", "səkgiz ❌ səkkiz ✅\nisdi ❌ isti ✅\nhəfdə ❌ həftə ✅", "Eşitdiyimizi yox, qayda ilə yazırıq. Səhv yazılan hərfi tap və düzgün sözü ucadan oxu.")],
	"az-3-novler": [card("Üç cür deyək", "Sən kitab oxuyursan.\nSən kitab oxuyursan?\nKitab oxu.", "Birinci cümlə məlumat verir, ikinci soruşur, üçüncü buyurur. Sözlər oxşardır, məqsəd başqadır."), card("Sualı tanıdan sözlər", "kim · nə · hara · niyə · nə vaxt\nGəldinmi?", "Sual cümləsində çox vaxt sual sözü və ya -mı⁴ şəkilçisi olur. Bəzən isə sualı yalnız səs tonu bildirir.")],
	"az-3-sifet": [card("Birlikdə tapaq", "Balaca pişik yumşaq xalçada yatdı.", "Necə pişik? Balaca. Necə xalça? Yumşaq. Sifəti tapmaq üçün əvvəl ismi tap, sonra ona \"necə?\" sualını ver.")],
	"az-3-murekkeb": [card("Düzəltmə, yoxsa mürəkkəb?", "dəmir + çi · dəmir + yol", "\"-çi\" tək işlənmir, o, şəkilçidir: dəmirçi düzəltmə sözdür. \"Yol\" isə ayrıca sözdür: dəmiryol mürəkkəb sözdür.")],
	"az-3-defis": [card("Birlikdə yoxlayaq", "ata-ana · böyük-kiçik\ngünəbaxan 🌻", "Ata və ana yaxın mənalıdır, böyük və kiçik əks mənalıdır: defis qoyuruq. Günəbaxan isə bir bitkinin adıdır: bitişik yazırıq.")],
	"az-3-tekrar": [card("Müqayisə edək", "addım-addım\naddım + ba + addım = addımbaaddım", "Birincidə söz sadəcə təkrar olunub: defis. İkincidə ortaya \"ba\" girib: bitişik yazılır.")],
	"az-3-sonk": [card("Birlikdə yazaq", "ürək + im → ürəyim\nürək + lər → ürəklər\nürək + də → ürəkdə", "Şəkilçinin ilk hərfinə bax. Saitdirsə, k hərfi y olur. Samitdirsə, k qalır."), card("Geriyə qayıdaq", "çörəyi → çörək\nbiləyim → bilək", "Sözün sonunda k, yoxsa y yazıldığını bilmirsən? Şəkilçini at: çörək, bilək. Tək qalanda k yazırıq.")],
	"az-3-sonq": [card("Birlikdə yazaq", "qonaq + ı → qonağı\nqonaq + lar → qonaqlar\nqonaq + dan → qonaqdan", "Şəkilçinin ilk hərfinə bax. Saitdirsə, q hərfi ğ olur. Samitdirsə, q qalır."), card("Geriyə qayıdaq", "yarpağı → yarpaq\nayağım → ayaq", "Şəkilçini atanda ğ yenidən q olur. Sözün sonunda \"yarpax\" və ya \"yarpağ\" yazmırıq.")],
	"az-3-say": [card("Birlikdə seçək", "Üçüncü sinifdə iyirmi şagird var.", "Neçənci sinif? Üçüncü: sıra sayıdır. Neçə şagird? İyirmi: miqdar sayıdır."), card("Sıra sayı düzəldək", "beş → beşinci\nüç → üçüncü\naltı → altıncı\niki → ikinci", "Şəkilçi son saitə uyğunlaşır. Say saitlə bitirsə, şəkilçi qısalır: altı + ncı.")],
	"az-3-yazilis": [card("Roma rəqəmini oxuyaq", "XIV = 10 + 4 = 14\nXIX = 10 + 9 = 19", "Əvvəl X-i ayır: 10. Sonra qalanı oxu: IV 4-dür, IX 9-dur. İkisini topla."), card("Özümüz yazaq", "17 = 10 + 5 + 1 + 1\nX + V + I + I = XVII", "Ədədi 10, 5 və 1-lərə ayır. Böyükdən kiçiyə düz və hərfləri yan-yana yaz.")],
	"az-3-komekci": [card("Cümlədə axtaraq", "Kaş qar yağsın, amma külək əsməsin!", "Qar – nə? Külək – nə? Onlar suala cavab verir. \"Kaş\" və \"amma\" sözlərinə isə sual tapmaq olmur: köməkçi sözlərdir.")],
	"az-3-mcumle": [card("Fikirləri sayaq", "Zəng çalındı, uşaqlar həyətə çıxdı.", "Nə oldu? Zəng çalındı. Daha nə oldu? Uşaqlar həyətə çıxdı. İki fikir var: mürəkkəb cümlədir."), card("Vergül aldada bilər", "Bağda alma, armud, nar bitir.", "Burada iki vergül var, amma fikir birdir: bağda meyvələr bitir. Vergülləri yox, fikirləri say!")],
	"az-3-vergul": [card("Birlikdə qoyaq", "Hava soyuqdur, amma günəş çıxıb.\nHava soyuqdur və külək əsir.", "Birinci cümlədə \"amma\" var, ondan əvvəl vergül qoyuruq. İkincidə \"və\" var, vergül lazım deyil.")],
	"az-3-bnov": [card("Hansını seçək?", "Çətir götürdüm, çünki yağış yağır.\nYağış yağır, amma çətirim yoxdur.", "Birincidə səbəb deyirik: çünki. İkincidə gözlənilməz iş olur: amma. Yerlərini dəyişsən, cümlə qəribə səslənər.")],
	"az-3-bevez": [card("Birlikdə yoxlayaq", "qələm və dəftər →\nqələm ilə dəftər ✅", "Burada \"və\" iki sözü bağlayır, əvəz etmək olar. \"Külək əsdi və yağış yağdı\" cümləsində isə iki fikir bağlanıb, əvəz etmək olmaz.")],
	"az-3-evezlik": [card("Birlikdə əvəz edək", "Aysel → o\nAysel və mən → biz\nAysel və sən → siz", "Özün də varsansa, biz deyirik. Danışdığın adam varsa, siz deyirik. Heç biri yoxdursa, o və ya onlar deyirik.")],
	"az-3-feil": [card("İnkar düzəldək", "qaç → qaçma\nqaçdı → qaçmadı\nqaçır → qaçmır", "Hissəcik kökdən dərhal sonra gəlir. Bircə balaca hissəcik bütün mənanı əksinə çevirir!"), card("Feil, yoxsa isim?", "yazır ✏️ · yazı 📄", "Yazır – nə edir? Hərəkətdir, feildir. Yazı – nə? Addır, isimdir. Sözlər oxşardır, sualları fərqlidir.")],
	"az-3-mecaz": [card("Cütləri müqayisə edək", "acı bibər 🌶️ · acı söz\niti bıçaq · iti ağıl", "Bibəri dadıb acı olduğunu bilirik: həqiqi məna. Sözü isə dadmaq olmur, o, ürəyi incidir: məcazi məna.")],
	"az-3-sexs": [card("Bir feil, altı forma", "mən oxuyuram\nsən oxuyursan\no oxuyur\nbiz oxuyuruq\nsiz oxuyursunuz\nonlar oxuyurlar", "Sətir-sətir ucadan oxu. Kök eyni qalır, yalnız sonluq dəyişir."), card("Gizli əvəzliyi tap", "Sabah gələcəyik. → biz\nNə edirsən? → sən", "Əvəzlik yazılmayıb, amma feilin sonu onu göstərir: -ik biz, -sən isə sən deməkdir.")],
	"az-3-zaman": [card("Bir feil, üç zaman", "oxudu · oxuyur · oxuyacaq", "Oxudu: artıq bitib. Oxuyur: indi oxuyur. Oxuyacaq: hələ başlamayıb. Feilin məsdər forması: Oxumaq (nə etmək?)"), card("Birlikdə tapaq", "Uşaqlar qar adamı düzəltdi. ⛄", "Feili tap: düzəltdi. Sual ver: nə etdi? Hərəkət baş verib, deməli keçmiş zamandır.")],
	"az-3-sexszaman": [card("Birlikdə quraq", "gəl + di + k = gəldik\ngəl + ir + ik = gəlirik", "Kök həmişə birincidir. Sonra zaman gəlir: -di keçmiş, -ir indiki. Axırda şəxs gəlir: biz."), card("Feili sökək", "gül + dü + n = güldün", "Gül kökdür. -dü keçmiş zamanı bildirir. -n sən deməkdir. Deməli: sən, keçmiş zaman.")],
	"az-3-samit2": [card("Birlikdə düzəldək", "pələnk ❌ pələng ✅\nçörəy ❌ çörək ✅\nqızdar ❌ qızlar ✅", "Pələngi deyəndə g aydın eşidilir. Çörək tək qalanda k ilə yazılır. Cəm şəkilçisi həmişə l ilə başlayır.")],
	"az-3-terkib2": [card("Addım-addım sökək", "balıqçılıq → balıqçı → balıq", "Əvvəl -lıq, sonra -çı şəkilçisini atırıq. \"Balıq\" sözünü daha bölmək olmur: kökə çatdıq!"), card("Bir kök, üç növ", "gül · gülçü · qızılgül 🌹", "Gül sadə sözdür. Gülçü = gül + çü: düzəltmədir. Qızılgül = qızıl + gül: iki söz birləşib, mürəkkəbdir.")],
	"az-3-esas": [card("Sualla tanı", "kim? nə? → isim\nnecə? → sifət\nneçə? → say\nnə edir? → feil", "Sözün adını unutsan, ona sual ver. Hansı suala cavab verirsə, o nitq hissəsidir."), card("Birlikdə ayıraq", "Mən üç qırmızı alma yığdım, amma yemədim.", "Mən – əvəzlik, üç – say, qırmızı – sifət, alma – isim, yığdım və yemədim – feil, amma – köməkçi söz.")],
	"az-3-cumle2": [card("Birləşmədən cümləyə", "hündür ağac 🌳 → Ağac hündürdür.", "\"Hündür ağac\" deyəndə davamını gözləyirik. \"Ağac hündürdür\" deyəndə isə fikir bitir. Bu, cümlədir.")],
	"az-3-janr": [card("Birlikdə tanıyaq", "danışan tülkü → təmsil\ngülməli sonluq → lətifə\nmöcüzə → əfsanə", "Əsəri oxuyanda ipucu axtar. İgidin döyüşlərindən uzun-uzadı danışılırsa, bu, qəhrəmanlıq dastanıdır.")]
};
// src/content/grade-3/languages.ts
/** All its lessons are in azdili.ts */
var azdili = {
	id: "azdili",
	name: "Azərbaycan dili",
	about: "Dil qaydaları və düzgün yazı",
	topics: []
};
var ingilis = {
	id: "ingilis",
	name: "İngilis dili",
	about: "Yeni sözlər və şəkillər",
	topics: [{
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
	}, {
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
	}]
};
// src/content/grade-3/numbers.ts
/** All its lessons are in riyaziyyat.ts */
var riyaziyyat = {
	id: "riyaziyyat",
	name: "Riyaziyyat",
	about: "Ədədlər, əməllər və fiqurlar",
	topics: []
};
var informatika = {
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
						visual: "💧 → 🦷 → 💦"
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
};
// src/content/grade-3/world.ts
/** People, health, nature and safety. Lesson ids keep their old prefixes (hey, teb) so earlier results still count. */
var heyat = {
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
};
// src/content/grade-3/index.ts
/** Lessons written for the units of the school books */
var MORE = {
	azdili: LANGUAGE,
	riyaziyyat: MATHS,
	heyat: LIFE,
	informatika: TECH,
	ingilis: ENGLISH,
	musiqi: MUSIC,
	incesenet: ART,
	texnologiya: CRAFT
};
var withDeeper = (s) => ({
	...s,
	topics: s.topics.map((t) => ({
		...t,
		lessons: t.lessons.map((l) => DEEPER[l.id] ? {
			...l,
			cards: [...l.cards, ...DEEPER[l.id]]
		} : l)
	}))
});
/** To add a subject: extend SubjectId, write its topics and add it here. */
var SUBJECTS = [
	azdili,
	riyaziyyat,
	ingilis,
	heyat,
	informatika,
	mentiq,
	musiqi,
	incesenet,
	texnologiya
].map((s) => withDeeper(byBook(s, MORE[s.id])));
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
	}
};
// src/content/grade-3/questions-azdili.ts
/** Word lists are written as one string, "kitab, qələm"; sentences with commas inside are written as arrays */
var list = (x) => typeof x === "string" ? x.split(", ") : x;
/** Missing letters: "kita[b|p]" shows kita… and the right letter comes first */
var gaps = ({ c }, r, words, k, hint = "") => r.shuffle(list(words)).slice(0, k).map((w) => {
	const [, inside] = /\[(.+)\]/.exec(w), [right, ...wrong] = inside.split("|");
	return c(`Hansı hərf düşüb? ${w.replace(/\[.+\]/, "…")}`, right, wrong, `Düzgün yazılış: ${w.replace(/\[.+\]/, right)}. ${hint}`.trim());
});
/** Pairs "right/wrong" */
var pairs$1 = (r, words) => r.shuffle(list(words).map((w) => w.split("/")));
var good = ({ c }, r, words) => {
	const p = pairs$1(r, words);
	return c("Hansı söz düzgün yazılıb?", p[0][0], [p[1][1], p[2][1]], `Düzgün: ${p[0][0]}, ${p[1][0]}, ${p[2][0]}.`);
};
var bad = ({ c }, r, words) => {
	const p = pairs$1(r, words);
	return c("Hansı söz səhv yazılıb?", p[0][1], [p[1][0], p[2][0]], `Düzgün yazılış: ${p[0][0]}.`);
};
/** To which group does the word belong? The options are the names of the groups. */
var sort = ({ c }, r, ask, groups, k, why = (w, g) => `${w} – ${g}.`) => {
	const names = Object.keys(groups), words = names.map((g) => r.shuffle(list(groups[g]))), order = r.shuffle(names.map((_, i) => i));
	return Array.from({ length: k }, (_, i) => {
		const g = order[i % names.length], w = words[g][Math.floor(i / names.length)];
		return c(ask(w), names[g], names.filter((_, j) => j !== g), why(w, names[g]));
	});
};
/** Which of three belongs to the group? */
var pick$1 = ({ c }, r, q, groups, name, e) => {
	const right = r.shuffle(list(groups[name]))[0];
	return c(q, right, r.shuffle(Object.keys(groups).filter((g) => g !== name).flatMap((g) => list(groups[g]))).slice(0, 2), e ?? `Doğru cavab: ${right}.`);
};
var match = ({ m }, r, q, all, k, e) => m(q, r.shuffle(list(all).map((x) => x.split("="))).slice(0, k), e);
var quote = (w) => `"${w}"`;
var last = (w) => [...w].filter((x) => "aıoueəiöü".includes(x)).at(-1);
var back = (w) => "aıou".includes(last(w));
var two = (w) => back(w) ? "a" : "ə";
var four = (w) => ({
	a: "ı",
	ı: "ı",
	o: "u",
	u: "u",
	e: "i",
	ə: "i",
	i: "i",
	ö: "ü",
	ü: "ü"
})[last(w)];
var SUFFIX2 = [
	"l_r",
	"d_",
	"d_n"
];
var SUFFIX4 = ["l_", "s_z"];
/** Adds a suffix that is written in two or four ways */
var add = ({ c }, r, words, ways, k) => r.shuffle(list(words)).slice(0, k).map((w) => {
	const s = ways === 2 ? SUFFIX2[r.int(0, 2)] : SUFFIX4[r.int(0, 1)], v = ways === 2 ? two(w) : four(w), all = ways === 2 ? ["a", "ə"] : [
		"ı",
		"i",
		"u",
		"ü"
	];
	return c(`${quote(w)} sözünə hansı şəkilçi uyğundur?`, `-${s.replace("_", v)}`, all.filter((x) => x !== v).map((x) => `-${s.replace("_", x)}`), `Son sait ${last(w)}-dır, ona görə: ${w}${s.replace("_", v)}.`.replace(/([eəiöü])-dır/, "$1-dir"));
});
var WHO = [
	"mən",
	"sən",
	"o",
	"biz",
	"siz",
	"onlar"
];
var TENSES = [
	"keçmiş",
	"indiki",
	"gələcək"
];
/** Forms of a verb whose stem ends in a consonant: yaz → yazıram, yazacağıq */
function form$1(stem, tense, who) {
	const h = four(stem), a = two(stem), hard = back(stem), lar = hard ? "lar" : "lər";
	if (tense === "keçmiş") return stem + "d" + h + [
		"m",
		"n",
		"",
		hard ? "q" : "k",
		`n${h}z`,
		lar
	][who];
	if (tense === "indiki") return stem + h + "r" + [
		`${a}m`,
		`s${a}n`,
		"",
		`${h}${hard ? "q" : "k"}`,
		`s${h}n${h}z`,
		lar
	][who];
	const i = hard ? "ı" : "i";
	return stem + `${a}c${a}` + [
		hard ? "ğam" : "yəm",
		hard ? "qsan" : "ksən",
		hard ? "q" : "k",
		hard ? "ğıq" : "yik",
		`${hard ? "q" : "k"}s${i}n${i}z`,
		`${hard ? "q" : "k"}${lar}`
	][who];
}
var STEMS = "yaz, bax, qaç, gəl, gül, ver, sev, üz, tut, sil, kəs, aç, qoş, düş";
var verbs = (r, k) => r.shuffle(list(STEMS)).slice(0, k).map((s) => ({
	s,
	t: TENSES[r.int(0, 2)],
	p: r.int(0, 5)
}));
var others = (r, p) => r.shuffle([
	0,
	1,
	2,
	3,
	4,
	5
].filter((x) => x !== p)).slice(0, 2);
var whoDoes = ({ c }, r, k) => verbs(r, k).map(({ s, t, p }) => c(`Hansı əvəzlik uyğundur? "... ${form$1(s, t, p)}."`, WHO[p], others(r, p).map((x) => WHO[x]), `${WHO[p]} ${form$1(s, t, p)}.`));
var endOf = ({ c }, r, k) => verbs(r, k).map(({ s, t, p }) => c(`Cümləni tamamla: "${WHO[p][0].toLocaleUpperCase("az")}${WHO[p].slice(1)} ..." (${s}${back(s) ? "maq" : "mək"}, ${t} zaman)`, form$1(s, t, p), others(r, p).map((x) => form$1(s, t, x)), `${WHO[p]} ${form$1(s, t, p)}.`));
var tenseOf = ({ c }, r, k) => verbs(r, k).map(({ s, t, p }) => c(`${quote(form$1(s, t, p))} hansı zamandır?`, t, TENSES.filter((x) => x !== t), {
	keçmiş: "Nə etdi? Hərəkət artıq baş verib.",
	indiki: "Nə edir? Hərəkət indi baş verir.",
	gələcək: "Nə edəcək? Hərəkət sonra baş verəcək."
}[t]));
var VOWELS$1 = "ail[ə|a], da[i|yi]rə, m[ü|u]əllim, həy[ə|a]can, n[ü|u]munə, k[o|a]mpüter, k[o|a]nsert, z[ü|u]rafə, m[ü|u]bahisə, avt[o|a]mobil, m[ü|u]dafiə, k[o|a]mpot, ş[ə|a]rait, m[ü|u]barək";
var VOWEL_PAIRS = "kompot/kampot, konsert/kansert, zürafə/zurafə, dairə/dayirə, ailə/ayilə, müəllim/məllim, saat/sahat, nümunə/numunə, avtomobil/avtamobil, kolbasa/kalbasa, stadion/stadyon";
var ENDS = "kita[b|p], bulu[d|t], pələn[g|k], çəki[c|ç], kən[d|t], məktu[b|p], ahən[g|k], rəqi[b|p], sevin[c|ç], söyü[d|t], şagir[d|t], məktə[b|p], zən[g|k], ağa[c|ç], dör[d|t], cora[b|p], pola[d|t], qılın[c|ç]";
var END_PAIRS = "kitab/kitap, bulud/bulut, pələng/pələnk, çəkic/çəkiç, kənd/kənt, məktub/məktup, zəng/zənk, ağac/ağaç, şagird/şagirt, söyüd/söyüt, corab/corap, qılınc/qılınç";
var MIDDLE = "sə[kk|kg]iz, do[qq|qğ]uz, to[qq|kq]a, əlbə[tt|td]ə, bit[k|g]i, is[t|d]i, mə[q|k]səd, şaf[t|d]alı, həf[t|d]ə, rə[q|k]s, dəf[t|d]ər, it[k|g]i, düs[t|d]ur, as[t|d]a, nö[q|k]san";
var MIDDLE_PAIRS = "səkkiz/səkgiz, doqquz/doqğuz, toqqa/tokqa, əlbəttə/əlbətdə, bitki/bitgi, isti/isdi, məqsəd/məksəd, şaftalı/şafdalı, həftə/həfdə, dəftər/dəfdər, itki/itgi, tappıltı/tapbıltı, seçki/seçgi";
var L_PAIRS = "qızlar/qızdar, oğlanlar/oğlannar, narlar/narrar, qazlar/qazdar, duzlu/duzdu, canlı/cannı, ətirli/ətirri, şadlıq/şaddıq, bazarlıq/bazarrıq, yollar/yoldar, günlər/günnər, şəhərlər/şəhərrər, düzlük/düzdük";
var K_PAIRS = "ürək/ürəy, bilik/biliy, çörək/çörəy, çiçək/çiçəy, inək/inəy, kəpənək/kəpənəy, ördək/ördəy, köynək/köynəy";
var Q_PAIRS = "otaq/otağ, qonaq/qonax, ocaq/ocax, uşaq/uşax, yarpaq/yarpağ, bulaq/bulax, torpaq/torpax, papaq/papağ, balıq/balıx";
var K_CHANGE = "ürək, çörək, çiçək, inək, kəpənək, ördək, köynək, leylək, ləçək, ələk";
var Q_CHANGE = "otaq, qonaq, ocaq, uşaq, yarpaq, bulaq, torpaq, papaq, balıq, qulaq, barmaq, qayıq";
/** k → y and q → ğ before a vowel */
var soften = ({ c }, r, words, k) => r.shuffle(list(words)).slice(0, k).map((w) => {
	const stem = w.slice(0, -1), hard = w.endsWith("q"), v = four(w), right = stem + (hard ? "ğ" : "y") + v;
	return c(`Kimi, yoxsa nəyi görürük? "Mən ... görürəm." (${w})`, right, [w + v, w], `${w} → ${right}: ${hard ? "q hərfi ğ" : "k hərfi y"} ilə əvəz olunur.`);
});
var KINDS = {
	varlıq: "kitab, açar, gəmi, qaşıq, şəhər, dəniz, stol",
	hərəkət: "yazmaq, qaçmaq, oxudu, üzür, güldü, tikmək",
	əlamət: "hündür, yaşıl, şirin, balaca, gözəl, soyuq",
	say: "üç, onuncu, xeyli, yeddi, iyirmi, beşinci"
};
var NOUN = {
	"Kim?": "həkim, baba, idmançı, müəllim, Aysel, aşpaz",
	"Nə?": "pişik, medal, qələm, delfin, bayraq, bülbül",
	"Hara?": "Gəncə, məktəb, kənd, Şuşa, park, meşə"
};
var CONCRETE = {
	konkret: "ağac, bayraq, dəniz, kitab, dağ, alma",
	mücərrəd: "sevinc, qorxu, fikir, dostluq, həyəcan, yaxşılıq"
};
var NAMES = {
	ümumi: "çay, şəhər, göl, qız, ölkə, pişik, kənd, dağ",
	xüsusi: "Kür, Bakı, Göygöl, Leyla, Türkiyə, Məstan, Şahdağ, Xəzər"
};
var PHRASE = {
	söz: "kitab, dəniz, bayraq, tələbə, meşə",
	"söz birləşməsi": "maraqlı kitab, mavi dəniz, ağacın yarpağı, dadlı alma, məktəbin həyəti",
	cümlə: [
		"Kitab maraqlıdır.",
		"Dəniz dalğalanır.",
		"Yarpaqlar saraldı.",
		"Alma dadlıdır.",
		"Biz məktəbə gedirik."
	]
};
var AIM = {
	nəqli: [
		"Uşaqlar həyətdə oynayır.",
		"Leyla üçüncü sinifdə oxuyur.",
		"Qar yağdı.",
		"Balıqlar suda üzür.",
		"Nənəm çay süzdü."
	],
	sual: [
		"Aysel nə vaxt gələcək",
		"Sən harada yaşayırsan",
		"Kim qapını döydü",
		"Bu kitab kimindir",
		"Saat neçədir"
	],
	əmr: [
		"Kitabın vərəqlərini əzmə.",
		"Pəncərəni aç.",
		"Dərsə gecikməyin.",
		"Mənə su ver.",
		"Yolda diqqətli ol."
	]
};
var QUALITY = {
	əlamət: "iri, yaşıl, yumru, qırmızı, uzun, hündür, ağ",
	keyfiyyət: "ağıllı, xeyirxah, cəsarətli, savadlı, mehriban, çalışqan, düzgün"
};
var DASH = {
	defislə: "gecə-gündüz, söz-söhbət, qohum-qardaş, az-çox, gül-çiçək, səhər-axşam, dost-tanış",
	bitişik: "dəvəquşu, günorta, çobanyastığı, tozsoran, dördkünc, günəbaxan, ağacdələn"
};
var FACT = {
	fakt: [
		"Yer Günəşin ətrafında fırlanır.",
		"Bir həftədə yeddi gün var.",
		"Bakı Azərbaycanın paytaxtıdır.",
		"Su 0 dərəcədə donur.",
		"Balina suda yaşayır."
	],
	təxəyyül: [
		"Pişik ayla söhbət etdi.",
		"Xalça buludların üstündə uçdu.",
		"Ağac öz nağılını danışdı.",
		"Tülkü eynək taxıb məktub yazdı.",
		"Ulduz pəncərədən içəri girdi."
	]
};
var COUNT = {
	"miqdar sayı": "bir, iyirmi, çox, otuz, min, on səkkiz, yüzlərlə",
	"sıra sayı": "birinci, onuncu, yüzüncü, üçüncü, doqquzuncu, iyirminci, altıncı"
};
var ALMOST = {
	dəqiq: "yeddi kitab, on şagird, üç alma, iyirmi manat, iki pişik",
	təxmini: "xeyli kitab, çoxlu ağac, beş-altı nəfər, yüzlərlə insan, bir az su"
};
var HELPER = {
	"əsas söz": "ana, cəsur, yeddi, yazır, gözəl, qələm, biz, güldü",
	"köməkçi söz": "və, amma, çünki, lakin, bəh-bəh, uf, ura, kaş"
};
var COMPLEX = {
	sadə: [
		"Məktəbdə hamı tədbirə hazırlaşırdı.",
		"Sevinc, Kamran və Tural məktəbə tələsirdilər.",
		"Mən alma və armud sevirəm.",
		"Balaca pişik isti süd içdi.",
		"Uşaqlar həyətdə top oynayırlar."
	],
	mürəkkəb: [
		"Yaz gəldi, bağçada güllər açdı.",
		"Müəllim danışır, şagirdlər dinləyir.",
		"Anar çağırdı, amma Nihad eşitmədi.",
		"Zəng çalındı və dərs başladı.",
		"Külək əsir, yarpaqlar tökülür."
	]
};
var LINKS = [
	["Payız gəldi ... yarpaqlar saraldı.", "və"],
	["Göy guruldadı, ... yağış yağmadı.", "amma"],
	["Aysel evdə qaldı, ... xəstə idi.", "çünki"],
	["Hava soyuq idi, ... biz üşümədik.", "amma"],
	["Tural sevinirdi, ... yarışda qalib gəlmişdi.", "çünki"],
	["Qapı açıldı ... nənəm içəri girdi.", "və"],
	["Çox çalışdıq, ... tapmacanı tapa bilmədik.", "amma"],
	["Lalə çətir götürdü, ... yağış yağırdı.", "çünki"]
];
var WHY = {
	və: "Fikirlər bir-birinin davamıdır: və.",
	amma: "Fikirlər qarşılaşdırılır: amma.",
	çünki: "İkinci fikir səbəbi deyir: çünki."
};
var link = ({ c }, r, k) => r.shuffle(LINKS).slice(0, k).map(([s, right]) => c(`Uyğun bağlayıcını seç: "${s}"`, right, [
	"və",
	"amma",
	"çünki"
].filter((x) => x !== right), WHY[right]));
var PRONOUN = "mən=1-ci şəxs təki, sən=2-ci şəxs təki, biz=1-ci şəxs cəmi, siz=2-ci şəxs cəmi, onlar=3-cü şəxs cəmi";
var REAL = {
	həqiqi: "uşağın ayağı, dəmir qapı, qızıl üzük, yumşaq yastıq, itin ağzı, dərin quyu, uşağın gözü",
	məcazi: "stolun ayağı, dəmir iradə, qızıl əllər, yumşaq xasiyyət, qapının ağzı, dərin fikir, bulağın gözü"
};
var SPEECH = {
	isim: "kitab, dəniz, məktəb, alma, bacı",
	sifət: "gözəl, hündür, ağıllı, şirin, qırmızı",
	say: "beş, onuncu, xeyli, iki, yüz",
	əvəzlik: "mən, biz, onlar, siz, sən",
	feil: "yazır, güldü, gedəcək, oxudu, qaçır",
	bağlayıcı: "və, amma, çünki, lakin, ancaq"
};
var BUILT = {
	sadə: "duz, bağ, balıq, dəniz, daş, su",
	düzəltmə: "duzlu, bağban, balıqçı, dənizçi, daşlı, susuz",
	mürəkkəb: "günorta, dəvəquşu, qohum-qardaş, tozsoran, üzbəüz, tez-tez"
};
var ROOTS = "dadlı=dad, dükançı=dükan, uşaqlar=uşaq, bağban=bağ, evdən=ev, meşəlik=meşə, qələmlər=qələm, meyvəli=meyvə, dənizçi=dəniz, duzlu=duz, dostluq=dost, susuz=su, daşlı=daş, işçi=iş";
var rootOf = ({ c }, r, k) => r.shuffle(list(ROOTS)).slice(0, k).map((x) => {
	const [w, root] = x.split("="), s = w.slice(root.length);
	return c(`${quote(w)} sözünün kökü hansıdır?`, root, [w, `-${s}`], `${root} + ${s}. ${root[0].toLocaleUpperCase("az")}${root.slice(1)} ayrılıqda işlənə bilir.`);
});
var ROMAN = [
	"",
	"I",
	"II",
	"III",
	"IV",
	"V",
	"VI",
	"VII",
	"VIII",
	"IX",
	"X"
];
var roman = (n) => "X".repeat(Math.floor(n / 10)) + ROMAN[n % 10];
var toRoman = ({ c }, r, from, to) => {
	const n = r.int(from, to);
	return c(`${n} ədədi Roma rəqəmi ilə necə yazılır?`, roman(n), [roman(n + 1), roman(n + 2)], `${n} = ${roman(n)}.`);
};
var fromRoman = ({ n: num }, r, from, to) => {
	const n = r.int(from, to);
	return num(`${roman(n)} hansı ədəddir?`, n, `${roman(n)} = ${n}. X – 10, V – 5, I – 1.`, { v: roman(n) });
};
/** Exercises and tests of the Azərbaycan dili lessons in azdili.ts. Words are drawn anew each time. */
var LANGUAGE_QUESTIONS = {
	"az-3-sait": {
		practice: (b, r) => [
			...gaps(b, r, VOWELS$1, 2),
			good(b, r, VOWEL_PAIRS),
			b.c("Sözün yazılışını haradan yoxlayaq?", "Orfoqrafiya lüğətindən", ["Saatdan", "Təqvimdən"], "Lüğətdə sözlərin düzgün yazılışı verilir.", { v: "📖" })
		],
		quiz: (b, r) => [
			...gaps(b, r, VOWELS$1, 3),
			good(b, r, VOWEL_PAIRS),
			bad(b, r, VOWEL_PAIRS)
		]
	},
	"az-3-epizod": {
		practice: ({ c, m }) => [
			m("Uyğunlaşdır.", [
				["epizod", "bir hadisə"],
				["xarakter", "necə adam olması"],
				["ideya", "əsas fikir"]
			], "Bu üç söz hekayəni anlamağa kömək edir."),
			c("Nihad yaralı quşu evə aparıb qayğısına qaldı. O necə uşaqdır?", "Mərhəmətli", ["Acgöz", "Tənbəl"], "Xarakteri hərəkətlər göstərir.", { v: "🐦" }),
			c("Ən vacib hadisə hansı epizodda olur?", "Əsas epizodda", ["Köməkçi epizodda", "Heç birində"], "Köməkçi epizodlar əsas epizodu tamamlayır."),
			c("İdeya hansıdır?", "Dost dar gündə tanınar", ["Uşaqlar parka getdi", "Qapı döyüldü"], "İdeya müəllifin demək istədiyi fikirdir, hadisə deyil.", { v: "💡" })
		],
		quiz: ({ c }) => [
			c("Mətndə bir hadisəni göstərən bitkin hissə necə adlanır?", "Epizod", ["Qafiyə", "Haşiyə"], "Epizod film səhnəsi kimidir.", { v: "🎬" }),
			c("Qəhrəmanın xarakterini nədən bilirik?", "Hərəkətlərindən", ["Paltarının rəngindən", "Kitabın qiymətindən"], "Nə etdiyi onun necə adam olduğunu göstərir."),
			c("Hansı söz xarakter bildirir?", "Məsuliyyətli", ["Sarışın", "Ucaboy"], "Sarışın və ucaboy xarici görünüşdür."),
			c("Uşaq səhvini boynuna aldı. Bu, nəyi göstərir?", "Dürüstlüyü", ["Qorxaqlığı", "Tənbəlliyi"], "Düzünü demək cəsarət və dürüstlükdür."),
			c("İdeya nəyi bildirir?", "Əsərin əsas fikrini", ["Səhifələrin sayını", "Müəllifin adını"], "Özündən soruş: müəllif mənə nə demək istəyir?")
		]
	},
	"az-3-samit": {
		practice: (b, r) => [
			...gaps(b, r, ENDS, 2, "Saitlə başlanan hissəcik artırıb yoxla."),
			good(b, r, END_PAIRS),
			b.c("\"Buludu\" deyəndə hansı hərf aydın eşidilir?", "d", ["t", "k"], "Deməli, bulud yazırıq.", { v: "☁️" })
		],
		quiz: (b, r) => [
			...gaps(b, r, ENDS, 2),
			...gaps(b, r, "plane[t|d], konfe[t|d], rake[t|d], mana[t|d]", 1, "Yoxla: saitlə başlanan hissəcik artıranda t eşidilir."),
			good(b, r, END_PAIRS),
			bad(b, r, END_PAIRS)
		]
	},
	"az-3-terkib": {
		practice: (b, r) => [
			...rootOf(b, r, 2),
			match(b, r, "Kökü şəkilçi ilə birləşdir.", "duz=lu, balıq=çı, meşə=lik, uşaq=lar", 3, "Duzlu, balıqçı, meşəlik, uşaqlar."),
			b.c("Hansı hissə ayrılıqda işlənə bilir?", "Kök", ["Şəkilçi", "Heç biri"], "Uşaq deyə bilərik, amma tək \"lar\" demirik.")
		],
		quiz: (b, r) => [
			...rootOf(b, r, 3),
			b.c("\"Gülxana, güllər, güllü\" sözlərinin kökü nədir?", "gül", ["güllə", "xana"], "Üçündə də eyni hissə var: gül.", { v: "🌷" }),
			b.c("Kökə artırılan hissəcik necə adlanır?", "Şəkilçi", ["Cümlə", "Mətn"], "Məsələn: -lar, -lı, -çı.")
		]
	},
	"az-3-sade": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} necə sözdür?`, {
				sadə: BUILT.sadə,
				düzəltmə: BUILT.düzəltmə
			}, 2, (w, g) => g === "sadə" ? `${quote(w)} yalnız kökdən ibarətdir.` : `${quote(w)} sözündə yeni söz yaradan şəkilçi var.`),
			match(b, r, "Kim nə edir?", "balıqçı=balıq tutur, dənizçi=dənizdə üzür, bağban=bağa baxır, dəmirçi=dəmir döyür", 3, "-çı⁴, -ban kimi şəkilçilər peşə adı düzəldir."),
			b.c("Hansı şəkilçi yeni söz yaradır?", "dost + luq", ["dost + lar", "dost + a"], "Dostluq yeni mənalı sözdür.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} sadədir, yoxsa düzəltmə?`, {
				sadə: BUILT.sadə,
				düzəltmə: BUILT.düzəltmə
			}, 2, (w, g) => `${quote(w)} ${g} sözdür.`),
			b.c("Bağa qulluq edən adam kimdir?", "Bağban", ["Bağlı", "Bağlar"], "bağ + ban = bağban.", { v: "🌳" }),
			b.c("\"Duz\" sözündən düzəltmə söz hansıdır?", "duzlu", ["duzu", "duzdan"], "Duzlu yeni mənalıdır: duzu olan.", { v: "🧂" }),
			b.c("\"Balığı\" və \"balıq\": məna dəyişibmi?", "Xeyr, eyni varlıqdır", ["Bəli, adam oldu", "Bəli, yer oldu"], "-ı şəkilçisi yalnız sözləri bağlayır.", { v: "🐟" })
		]
	},
	"az-3-sekilci": {
		practice: (b, r) => [
			...add(b, r, "quş, gül, maşın, evlər, bulud, qələm, dost", 2, 1),
			...add(b, r, "yağ, süd, qum, dəniz, buz, güc, ot, şəkər", 4, 2),
			b.c("Tərkibində a, ə olan şəkilçi neçə cür yazılır?", "2", ["3", "4"], "-lar və -lər, -da və -də.")
		],
		quiz: (b, r) => [
			...add(b, r, "kitab, dəftər, stol, göl, dağ, çiçək", 2, 2),
			...add(b, r, "duz, bal, ət, söz, toz, külək", 4, 2),
			b.c("-lı⁴ yazılışında 4 rəqəmi nəyi göstərir?", "Dörd cür yazıldığını", ["Dörd hərf olduğunu", "Dördüncü dərsi"], "-lı, -li, -lu, -lü.")
		]
	},
	"az-3-ssenari": {
		practice: ({ c, m }) => [
			m("Ssenaridə nə nədir?", [
				["Aysel, Tural", "rollar"],
				["(sevinclə)", "hiss"],
				["Parkda", "məkan"]
			], "Ssenari aktyorlara hər şeyi göstərir."),
			c("Mətn: \"Tural (gülərək): Mən hazıram!\" Aktyor nəyi demir?", "gülərək", ["Mən hazıram", "Heç nə demir"], "Mötərizədəki söz necə oynamaq lazım olduğunu göstərir.", { v: "🎭" }),
			c("Ssenari nə üçün yazılır?", "Tamaşa və film üçün", ["Hesablamaq üçün", "Yemək bişirmək üçün"], "Aktyorlar rollarını ssenaridən öyrənir."),
			c("İndi işlənməyən, nağıllarda qalan söz hansıdır?", "abbası", ["qəpik", "manat"], "Abbası köhnə pul adıdır.", { v: "💰" })
		],
		quiz: ({ c, n }) => [
			c("Tamaşa üçün yazılan mətn necə adlanır?", "Ssenari", ["Lüğət", "Elan"], "Ssenaridə rollar və hərəkətlər yazılır.", { v: "🎬" }),
			c("Ssenaridə mötərizədə nə yazılır?", "Hərəkət və hiss", ["Kitabın qiyməti", "Səhifənin sayı"], "Məsələn: (kədərlə), (qaçaraq)."),
			c("Köhnəlmiş sözlərə daha çox harada rast gəlirik?", "Nağıllarda", ["Hava proqnozunda", "Reklamda"], "Nağıllar keçmişdən danışır.", { v: "📜" }),
			n("Bir abbası 20 qəpikdir. İki abbası neçə qəpikdir?", 40, "20 + 20 = 40 qəpik."),
			c("Rolu səhnədə kim oynayır?", "Aktyor", ["Bağban", "Sürücü"], "Aktyor qəhrəmanı canlandırır.")
		]
	},
	"az-3-anlayis": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} nəyi bildirir?`, KINDS, 2),
			match(b, r, "Yaxın mənalı sözləri birləşdir.", "gözəl=qəşəng, hasar=çəpər, demək=söyləmək, çox=xeyli, eynək=gözlük", 3, "Bir anlayışı müxtəlif sözlərlə demək olar."),
			b.m("Sual nəyi soruşur?", [
				["nə?", "varlıq"],
				["necə?", "əlamət"],
				["neçə?", "say"]
			], "Sual ver, sözün nə bildirdiyini bil.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} hansı anlayışı bildirir?`, KINDS, 3),
			b.c("\"Üzmək\" sözünə hansı sualı veririk?", "nə etmək?", ["necə?", "neçə?"], "Üzmək hərəkətdir.", { v: "🏊" }),
			b.c("Hansı sözlər yaxın mənalıdır?", "gözəl, qəşəng", ["böyük, kiçik", "isti, soyuq"], "O biri cütlər əks mənalıdır.")
		]
	},
	"az-3-isim": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} sözünə hansı sual verilir?`, NOUN, 2, (w, g) => `${w} – ${g.toLocaleLowerCase("az")}`),
			pick$1(b, r, "Hansı söz isimdir?", KINDS, "varlıq"),
			...sort(b, r, (w) => `${quote(w)} konkret isimdir, yoxsa mücərrəd?`, CONCRETE, 1, (_, g) => g === "konkret" ? "Onu görmək olur, deməli, konkretdir." : "Onu görmək olmur, yalnız hiss edirik.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} hansı suala cavab verir?`, NOUN, 2, (w, g) => `${w} – ${g.toLocaleLowerCase("az")}`),
			pick$1(b, r, "Hansı isim mücərrəddir?", CONCRETE, "mücərrəd", "Mücərrəd varlığı gözlə görmək olmur."),
			b.c("\"Çiçək\" sözünün cəmi hansıdır?", "çiçəklər", ["çiçəklar", "çiçəkler"], "Son sait ə incədir: -lər.", { v: "🌸" }),
			b.n("Cümlədə neçə isim var? \"Quş budağa qondu.\"", 2, "Quş və budaq isimdir, \"qondu\" isə hərəkətdir.", { v: "🐦" })
		]
	},
	"az-3-xususi": {
		practice: (b, r) => [
			...sort(b, r, (w) => `"${w}" hansı isimdir?`, NAMES, 2, (w, g) => g === "xüsusi" ? `${w} yalnız birinin adıdır.` : `${w} eyni cinsdən olan hamıya aiddir.`),
			match(b, r, "Ümumi ismi xüsusi isimlə birləşdir.", "çay=Kür, şəhər=Gəncə, dəniz=Xəzər, ölkə=Türkiyə, qız=Leyla", 3, "Xüsusi ad yalnız birinə aiddir."),
			b.c("Hansı cümlədə \"aslan\" böyük hərflə yazılmalıdır?", "Dostum aslan gəldi.", ["Meşədə aslan nərildədi.", "Zooparkda aslan yatırdı."], "Dostun adı xüsusi isimdir: Aslan.", { v: "🦁" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `"${w}" ümumidir, yoxsa xüsusi?`, NAMES, 2, (w, g) => `${w} – ${g} isim.`),
			b.c("Hansı söz böyük hərflə yazılmalıdır?", "gəncə", ["küçə", "məktəb"], "Gəncə şəhərin adıdır."),
			b.c("Hansı cümlə düzgün yazılıb?", "Biz Şəkiyə getdik.", ["Biz şəkiyə getdik.", "biz Şəkiyə getdik."], "Cümlə də, şəhər adı da böyük hərflə başlayır."),
			pick$1(b, r, "Hansı söz xüsusi isimdir?", NAMES, "xüsusi")
		]
	},
	"az-3-birlesme": {
		practice: (b, r) => [
			match(b, r, "Söz birləşməsi düzəlt.", "dadlı=paxlava, dəcəl=uşaq, dairəvi=stol, qalın=kitab, mavi=dəniz", 4, "Hər sifət öz ismini tapdı."),
			...sort(b, r, (w) => `${quote(w)} nədir?`, {
				söz: PHRASE.söz,
				"söz birləşməsi": PHRASE["söz birləşməsi"]
			}, 2),
			b.c("Hansı daha dəqiqdir?", "atamın qırmızı maşını", ["maşın", "qırmızı maşın"], "Sözlər çoxaldıqca anlayış dəqiqləşir.", { v: "🚗" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Bu, sözdür, yoxsa söz birləşməsi: ${quote(w)}?`, {
				söz: PHRASE.söz,
				"söz birləşməsi": PHRASE["söz birləşməsi"]
			}, 2),
			b.c("Düzgün birləşmə hansıdır?", "ağacın yarpağı", ["ağac yarpağın", "ağaca yarpaqdan"], "Sözləri -ın və -ı şəkilçiləri bağlayır.", { v: "🍃" }),
			b.n("\"Orxanın maraqlı kitabı\" birləşməsində neçə söz var?", 3, "Orxanın, maraqlı, kitabı."),
			b.c("Tamamla: \"məktəbin ...\"", "həyəti", ["həyətin", "həyətdən"], "Məktəbin həyəti.", { v: "🏫" })
		]
	},
	"az-3-olke": {
		practice: (b, r) => [
			match(b, r, "Xalqı ölkəsi ilə birləşdir.", "gürcü=Gürcüstan, yapon=Yaponiya, alman=Almaniya, özbək=Özbəkistan, türk=Türkiyə, ispan=İspaniya", 4, "Ölkə adları -stan və ya -iya ilə düzəlir."),
			b.c("\"Qazax\" xalq adından ölkə adını düzəlt.", "Qazaxıstan", ["Qazaxstan", "Qazaxiya"], "Samitdən sonra araya sait gəlir."),
			b.c("Çində yaşayan xalq necə adlanır?", "çinli", ["çiniya", "çinstan"], "Çin + li = çinli."),
			b.c("Hansı düzgün yazılıb?", "Türkiyə, türk", ["türkiyə, Türk", "Türkiyə, Türk"], "Ölkə böyük, xalq kiçik hərflə yazılır.")
		],
		quiz: ({ c }) => [
			c("Gürcü xalqının ölkəsi hansıdır?", "Gürcüstan", ["Gürcüiya", "Gürcülü"], "gürcü + stan."),
			c("Özbəklərin ölkəsi hansıdır?", "Özbəkistan", ["Özbəkstan", "Özbəkiya"], "Özbək samitlə bitir, ona görə i əlavə olunur."),
			c("Meksikada yaşayan adama nə deyirik?", "meksikalı", ["meksikastan", "meksikaiya"], "Meksika + lı."),
			c("Xalq adı cümlənin ortasında hansı hərflə başlayır?", "Kiçik", ["Böyük", "Fərqi yoxdur"], "Məsələn: O, alman dilini öyrənir."),
			c("Səhvi olmayan cümlə hansıdır?", "Biz Yaponiyaya getdik.", ["Biz yaponiyaya getdik.", "Biz Yaponstana getdik."], "Ölkə adı böyük hərflə yazılır.", { v: "✈️" })
		]
	},
	"az-3-informativ": {
		practice: ({ c, m, o }) => [
			o("Mətnin hissələrini sıra ilə düz.", [
				"giriş",
				"əsas hissə",
				"sonluq"
			], "Hər mətn girişlə başlayır, sonluqla bitir."),
			m("Hissədə nə olur?", [
				["giriş", "mövzu ilə tanışlıq"],
				["əsas hissə", "faktlar"],
				["sonluq", "nəticə"]
			], "Hər hissənin öz işi var."),
			c("Hansı informativ mətndir?", "Pinqvinlər haqqında məqalə", ["Cırtdanın nağılı", "Payız haqqında şeir"], "İnformativ mətn faktlar verir.", { v: "🐧" }),
			c("Hələ sübut olunmamış fikir necə adlanır?", "Mülahizə", ["Qafiyə", "Epizod"], "Alimlər bir sual haqqında fərqli mülahizələr söyləyə bilər.", { v: "🤔" })
		],
		quiz: ({ c, n }) => [
			c("İnformativ mətn bizə nə verir?", "Məlumat", ["Yalnız gülüş", "Musiqi"], "Ondan yeni faktlar öyrənirik."),
			n("İnformativ mətn neçə hissədən ibarətdir?", 3, "Giriş, əsas hissə və sonluq."),
			c("Nəticə harada yazılır?", "Sonluqda", ["Girişdə", "Başlıqda"], "Sonda bütün deyilənlər yekunlaşır."),
			c("Faktların çoxu hansı hissədədir?", "Əsas hissədə", ["Girişdə", "Sonluqda"], "Əsas hissə mövzunu ətraflı açır."),
			c("Hansı cümlə informativ mətnə uyğundur?", "Delfin suda yaşayan məməlidir.", ["Delfin ulduzlarla rəqs etdi.", "Biri vardı, biri yoxdu."], "Bu, yoxlanıla bilən məlumatdır.", { v: "🐬" })
		]
	},
	"az-3-orta": {
		practice: (b, r) => [...gaps(b, r, MIDDLE.replace("", ""), 3), good(b, r, MIDDLE_PAIRS)],
		quiz: (b, r) => [
			...gaps(b, r, MIDDLE.replace("", ""), 3),
			good(b, r, MIDDLE_PAIRS),
			bad(b, r, MIDDLE_PAIRS)
		]
	},
	"az-3-cumle": {
		practice: (b, r) => [
			...sort(b, r, (w) => `Bu nədir? "${w}"`, PHRASE, 2, (_, g) => ({
				söz: "Bir söz bir anlayış bildirir.",
				"söz birləşməsi": "Birləşmə dəqiq anlayış bildirir, amma fikir bitmir.",
				cümlə: "Fikir tamamdır, deməli, cümlədir."
			})[g]),
			b.o("Sözlərdən cümlə qur.", [
				"Aqil",
				"pəncərədən",
				"baxır"
			], "Aqil pəncərədən baxır."),
			b.c("Cümlə nə bildirir?", "Bitmiş fikir", ["Yalnız bir ad", "Bir hərf"], "Söz anlayış, cümlə fikir bildirir.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `"${w}" – söz, birləşmə, yoxsa cümlə?`, PHRASE, 3),
			b.o("Cümlə qur.", [
				"Nənəm",
				"bizə",
				"nağıl",
				"danışır"
			], "Nənəm bizə nağıl danışır."),
			b.c("Tamamla: \"Pişik ... düşdü.\"", "ağacdan", ["ağac", "ağacı"], "-dan şəkilçisi sözləri bağlayır.", { v: "🐱" })
		]
	},
	"az-3-novler": {
		practice: (b, r) => [
			...sort(b, r, (w) => `Bu hansı cümlədir? "${w}"`, AIM, 2, (_, g) => ({
				nəqli: "Məlumat verir: nəqli cümlə.",
				sual: "Cavab istəyir: sual cümləsi.",
				əmr: "Tapşırıq və ya xahiş bildirir: əmr cümləsi."
			})[g]),
			b.m("Cümlə nə edir?", [
				["nəqli", "məlumat verir"],
				["sual", "cavab istəyir"],
				["əmr", "tapşırıq verir"]
			], "Cümlənin növü danışanın məqsədindən asılıdır."),
			b.c("Hansı işarə lazımdır? \"Sən hara gedirsən\"", "?", [".", ","], "Bu, sual cümləsidir.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Cümlənin növünü tap: "${w}"`, AIM, 3),
			b.c("Əmr cümləsi hansıdır?", "İşığı söndür.", ["İşıq söndü.", "İşığı kim söndürdü?"], "Söndür: bu, tapşırıqdır.", { v: "💡" }),
			b.c("Nəqli cümlənin sonunda nə qoyulur?", "Nöqtə", ["Sual işarəsi", "Vergül"], "Məlumat bitir, nöqtə qoyuruq.")
		]
	},
	"az-3-sifet": {
		practice: (b, r) => [
			pick$1(b, r, "Hansı söz sifətdir?", KINDS, "əlamət", "Sifət necə? sualına cavab verir."),
			b.m("Sifətləri uyğun isimlərlə birləşdir.", [
				["turş", "limon"],
				["iti", "bıçaq"],
				["tüklü", "dovşan"],
				["ulduzlu", "səma"]
			], "Hər sifət öz ismini təsvir edir."),
			...sort(b, r, (w) => `${quote(w)} nəyi bildirir?`, QUALITY, 1, (_, g) => g === "əlamət" ? "Bunu gözlə görürük: əlamət." : "Bunu gözlə görmürük: keyfiyyət."),
			b.c("Sifəti tap: \"Qırmızı şar göyə uçdu.\"", "qırmızı", ["şar", "göyə"], "Necə şar? Qırmızı şar.", { v: "🎈" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} əlamətdir, yoxsa keyfiyyət?`, QUALITY, 2),
			b.c("Sifət hansı suala cavab verir?", "necə?", ["kim?", "nə etdi?"], "Sifət necə?, nə cür?, hansı? suallarına cavab verir."),
			b.n("Cümlədə neçə sifət var? \"Balaca pişik isti süd içdi.\"", 2, "Necə pişik? Balaca. Necə süd? İsti.", { v: "🐱" }),
			b.c("\"Hündür\" sözünün əksi hansıdır?", "alçaq", ["uca", "geniş"], "Hündür və alçaq əks mənalı sifətlərdir.")
		]
	},
	"az-3-hasiye": {
		practice: ({ c, m }) => [
			m("Nə nəyə kömək edir?", [
				["yarımbaşlıq", "tez tapmağa"],
				["şərh", "sözü başa düşməyə"],
				["cədvəl", "müqayisə etməyə"]
			], "Bu köməkçilər mətni asanlaşdırır."),
			c("Sözün yanında * işarəsi var. Nə edirik?", "Haşiyəyə baxırıq", ["Kitabı bağlayırıq", "Sözü pozuruq"], "Ulduzun yanındakı sözün izahı mətnin kənarında verilir.", { v: "kobra*" }),
			c("\"Koala harada yaşayır?\" yarımbaşlığı altında nə oxuyacağıq?", "Koalanın yaşadığı yer", ["Koalanın yeməyi", "Koalanın çəkisi"], "Yarımbaşlıq hissənin mövzusunu deyir.", { v: "🐨" }),
			c("Fil və zürafəni müqayisə edirik. Nə çəkmək yaxşıdır?", "Cədvəl", ["Not sətri", "Saat"], "Cədvəldə oxşar və fərqli cəhətlər yan-yana durur.", { v: "🐘 🦒" })
		],
		quiz: ({ c }) => [
			c("Mətnin bir hissəsinin kiçik başlığı necə adlanır?", "Yarımbaşlıq", ["Haşiyə", "Misra"], "O, hissənin nədən danışdığını göstərir."),
			c("Haşiyə harada olur?", "Mətnin kənarında", ["Kitabın adında", "Cildin üstündə"], "Orada əlavə məlumat və izahlar verilir."),
			c("Çətin sözün izahı necə adlanır?", "Şərh", ["Ritm", "Rol"], "Şərh sözü başa düşməyə kömək edir."),
			c("Hər şey haqqında dəqiq məlumat verən kitab hansıdır?", "Ensiklopediya", ["Nağıl kitabı", "Rəsm dəftəri"], "Ensiklopediyada şəkillər də çox olur.", { v: "📚" }),
			c("Müqayisə cədvəlində nə yazırıq?", "Oxşar və fərqli cəhətləri", ["Yalnız adımızı", "Şeir"], "Beləcə iki varlığın fərqi dərhal görünür.")
		]
	},
	"az-3-murekkeb": {
		practice: (b, r) => [
			match(b, r, "Mürəkkəb söz düzəlt.", "dörd=künc, gün=orta, toz=soran, dəvə=quşu, ağac=dələn", 4, "Dördkünc, günorta, tozsoran, dəvəquşu, ağacdələn."),
			pick$1(b, r, "Hansı söz mürəkkəbdir?", BUILT, "mürəkkəb", "Mürəkkəb söz iki və daha çox sözdən yaranır."),
			b.c("\"Kələ-kötür\" sözünün hansı hissəsi ayrılıqda işlənmir?", "kələ", ["kötür", "hər ikisi işlənir"], "\"Kələ\" tək heç nə bildirmir."),
			b.n("\"Əlüzyuyan\" sözü neçə sözdən yaranıb?", 3, "əl + üz + yuyan.", { v: "🧼" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} necə sözdür?`, {
				sadə: BUILT.sadə,
				mürəkkəb: BUILT.mürəkkəb
			}, 2, (w, g) => `${quote(w)} ${g} sözdür.`),
			b.c("\"Günorta\" hansı sözlərdən yaranıb?", "gün və orta", ["günor və ta", "gü və norta"], "gün + orta."),
			b.c("Hansı sözdə mənasız hissə var?", "kağız-kuğuz", ["gecə-gündüz", "qohum-qardaş"], "\"Kuğuz\" ayrılıqda işlənmir."),
			b.c("Mürəkkəb söz nədir?", "İki və daha çox sözün birləşməsi", ["Çox uzun hərf", "Bir şəkilçi"], "Məsələn: dəvəquşu.")
		]
	},
	"az-3-defis": {
		practice: (b, r) => [
			...sort(b, r, (w) => `Necə yazılır: ${quote(w.replace("-", " + "))}?`, {
				...DASH,
				bitişik: "dəvə + quşu, gün + orta, çoban + yastığı, toz + soran, dörd + künc, ağac + dələn"
			}, 2, (_, g) => g === "defislə" ? "Hissələr yaxın və ya əks mənalıdır: defis lazımdır." : "Hissələrin mənası müxtəlifdir: bitişik yazılır."),
			b.m("Əks mənalı cütləri birləşdir.", [
				["gecə", "gündüz"],
				["az", "çox"],
				["böyük", "kiçik"]
			], "Belə sözlərin arasına defis qoyuruq."),
			good(b, r, "gecə-gündüz/gecəgündüz, dəvəquşu/dəvə-quşu, günorta/gün-orta, söz-söhbət/sözsöhbət, tozsoran/toz-soran, az-çox/azçox")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Defislə, yoxsa bitişik: ${quote(w.replace("-", " + "))}?`, {
				...DASH,
				bitişik: "dəvə + quşu, gün + orta, çoban + yastığı, toz + soran, dörd + künc, ağac + dələn"
			}, 3, (_, g) => `Bu söz ${g} yazılır.`),
			good(b, r, "qohum-qardaş/qohumqardaş, çobanyastığı/çoban-yastığı, dost-tanış/dosttanış, dördkünc/dörd-künc, günəbaxan/günə-baxan"),
			b.c("Yaxın mənalı sözlərin arasına nə qoyulur?", "Defis (-)", ["Nöqtə (.)", "Heç nə"], "Məsələn: söz-söhbət.")
		]
	},
	"az-3-tekrar": {
		practice: (b, r) => [
			good(b, r, "tez-tez/teztez, günbəgün/gün-bə-gün, asta-asta/astaasta, üzbəüz/üz-bə-üz, gülə-gülə/güləgülə, dalbadal/dal-ba-dal"),
			bad(b, r, "isti-isti/istiisti, taybatay/tay-ba-tay, qaça-qaça/qaçaqaça, başabaş/baş-a-baş, danışa-danışa/danışadanışa"),
			b.c("\"Üzbəüz\" niyə bitişik yazılır?", "Ortada bə hissəciyi var", ["Çox qısadır", "Rəng bildirir"], "a, ha, ba, bə hissəciyi olanda bitişik yazırıq."),
			b.c("Tamamla: \"Qoca ... yeriyirdi.\"", "asta-asta", ["astaasta", "asta asta"], "Təkrar olunan sözün arasına defis qoyulur.", { v: "👴" })
		],
		quiz: (b, r) => [
			...gaps(b, r, "gün[bə|ha]gün, dal[ba|ha]dal, get[ha|bə]get, üz[bə|ha]üz, tay[ba|ha]tay, baş[a|ba]baş", 2).map((q) => ({
				...q,
				q: q.q.replace("Hansı hərf düşüb?", "Hansı hissəcik düşüb?")
			})),
			good(b, r, "tez-tez/teztez, günbəgün/gün-bə-gün, qaça-qaça/qaçaqaça, üzbəüz/üz-bə-üz, isti-isti/istiisti"),
			b.c("Hansı söz defislə yazılır?", "gülə + gülə", ["gün + bə + gün", "dal + ba + dal"], "Ortada hissəcik yoxdursa, defis qoyulur."),
			b.c("\"Addımbaaddım\" sözündə hansı hissəcik var?", "ba", ["ha", "bə"], "addım + ba + addım.", { v: "👣" })
		]
	},
	"az-3-fakt": {
		practice: (b, r) => [...sort(b, r, (w) => `Bu nədir? "${w}"`, FACT, 3, (_, g) => g === "fakt" ? "Bunu kitabda yoxlamaq olar." : "Həqiqətdə belə olmur, bu, müəllifin xəyalıdır."), b.m("Harada nə çoxdur?", [["nağıl", "təxəyyül"], ["dərslik", "fakt"]], "Bədii mətndə təxəyyül, elmi mətndə fakt olur.")],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Fakt, yoxsa təxəyyül? "${w}"`, FACT, 3, (_, g) => `Bu, ${g === "fakt" ? "faktdır" : "təxəyyüldür"}.`),
			b.c("Faktı haradan yoxlamaq olar?", "Ensiklopediyadan", ["Yuxudan", "Nağıldan"], "Ensiklopediyada dəqiq məlumat verilir.", { v: "🔍" }),
			b.c("Elmi mətn nəyə əsaslanır?", "Faktlara", ["Xəyala", "Qafiyəyə"], "Elmdə hər fikir yoxlanılır.")
		]
	},
	"az-3-xeber": {
		practice: ({ c, m, o }) => [
			o("Xəbərin hissələrini sıra ilə düz.", [
				"başlıq",
				"giriş",
				"əsas hissə",
				"sonluq"
			], "Xəbər hadisənin adı ilə başlayır."),
			m("Xəbərdən sual tap.", [
				["Bakıda", "harada?"],
				["dünən", "nə vaxt?"],
				["yarış keçirildi", "nə oldu?"]
			], "Yaxşı xəbər bu suallara cavab verir."),
			c("Hansı cümlə xəbərə uyğundur?", "Dünən məktəbimizdə şahmat yarışı oldu.", ["Bir gün şahmat atı uçdu.", "Ay, gözəl şahmat!"], "Xəbər real hadisə haqqındadır.", { v: "♟️" }),
			c("Fikrimizi sübut etmək üçün mənbəyə müraciət etmək nədir?", "İstinad", ["Qafiyə", "Lətifə"], "Məsələn: \"Ensiklopediyaya görə...\"")
		],
		quiz: ({ c }) => [
			c("Xəbər nə haqqında olur?", "Baş vermiş hadisə", ["Uydurma əhvalat", "Tapmaca"], "Xəbərdə faktlar verilir.", { v: "📰" }),
			c("Xəbərin başlığı nəyi deyir?", "Hadisənin adını", ["Müxbirin yaşını", "Səhifənin sayını"], "Başlığı oxuyan mövzunu dərhal bilir."),
			c("Hansı cümlədə istinad var?", "Lüğətə görə, bu söz belə yazılır.", ["Mənə elə gəlir ki, belə yazılır.", "Gəl belə yazaq."], "Fikir lüğətlə sübut olunur."),
			c("Hansı mənbəyə istinad etmək daha yaxşıdır?", "Ensiklopediyaya", ["Nağıla", "Yuxuya"], "Mənbə etibarlı olmalıdır."),
			c("\"Harada?\" sualına hansı söz cavab verir?", "Gəncədə", ["dünən", "beş nəfər"], "Gəncədə yer bildirir.")
		]
	},
	"az-3-qafiye": {
		practice: (b, r) => [
			match(b, r, "Qafiyələnən sözləri birləşdir.", "dağda=bağda, səhər=şəhər, quşlar=daşlar, çiçək=göyçək, gəldi=bildi", 4, "Bu sözlərin sonu oxşar səslənir."),
			b.c("\"Baharda\" sözünə hansı söz qafiyədir?", "bazarda", ["çiçək", "meyvə"], "Baharda – bazarda: sonluqları oxşar səslənir.", { v: "🌸" }),
			b.n("\"Bənövşə\" sözündə neçə heca var?", 3, "Bə-növ-şə.", { v: "👏" }),
			b.m("Uyğunlaşdır.", [
				["qafiyə", "oxşar sonluq"],
				["ritm", "bərabər hecalar"],
				["misra", "şeirin sətri"]
			], "Bunlar şeiri nağıldan fərqləndirir.")
		],
		quiz: ({ c, n }) => [
			c("Şeirdə misraların sonunun oxşar səslənməsi necə adlanır?", "Qafiyə", ["Haşiyə", "Fakt"], "Məsələn: dağda – bağda."),
			c("Hansı sözlər qafiyələnir?", "dəniz – təmiz", ["dəniz – gəmi", "dəniz – su"], "Hər ikisi oxşar bitir.", { v: "🌊" }),
			n("\"Kəpənək\" sözündə neçə heca var?", 3, "Kə-pə-nək.", { v: "🦋" }),
			c("Şeirin bir sətri necə adlanır?", "Misra", ["Bənd", "Epizod"], "Misralar birləşib bənd yaradır."),
			c("Şeirdə ritmi nə yaradır?", "Hecaların bərabər sayı", ["Şəkillərin çoxluğu", "Uzun başlıq"], "Əl çalıb hecaları sayanda ritm hiss olunur.")
		]
	},
	"az-3-adlar": {
		practice: ({ c, m }) => [
			m("Ad hansı növ sözdən yaranıb?", [
				["Lalə", "çiçək"],
				["Aslan", "heyvan"],
				["Mehriban", "keyfiyyət"]
			], "Adların çoxunun gözəl mənası var."),
			c("Cümləni tamamla: \"Sinif yoldaşım ... şəkil çəkir.\"", "Nərgiz", ["nərgiz", "NƏRgiz"], "İnsan adı böyük hərflə başlayır.", { v: "🎨" }),
			c("Hansı söz ad da ola bilər?", "dəniz", ["dəftər", "daraq"], "Dəniz həm təbiət, həm də insan adıdır.", { v: "🌊" }),
			c("\"Bağçada qırmızı ... açdı.\" Hansı düzdür?", "lalə", ["Lalə", "LALƏ"], "Burada çiçəkdən danışılır: ümumi isim.", { v: "🌷" })
		],
		quiz: ({ c, n }) => [
			c("\"Aslan\" adı hansı sözdən yaranıb?", "aslan heyvanından", ["asmaq sözündən", "alma sözündən"], "Aslan güc və cəsarət rəmzidir.", { v: "🦁" }),
			c("Hansı ad sifətdən yaranıb?", "Gözəl", ["Lalə", "Dəniz"], "Gözəl necə? sualına cavab verir."),
			c("Hansı cümlə düzgündür?", "Lalə bağdan lalə dərdi.", ["lalə bağdan Lalə dərdi.", "lalə bağdan lalə dərdi."], "Qızın adı böyük, çiçək kiçik hərflə yazılır."),
			n("Neçə söz həm də insan adı ola bilər? kitab, nərgiz, stol, arzu", 2, "Nərgiz və Arzu."),
			c("Xüsusi isimlərin çoxu nədən yaranıb?", "Ümumi isimlərdən", ["Rəqəmlərdən", "Durğu işarələrindən"], "Məsələn: aslan – Aslan.")
		]
	},
	"az-3-sonk": {
		practice: (b, r) => [
			...soften(b, r, K_CHANGE, 2),
			good(b, r, K_PAIRS),
			b.c("\"Yük\" sözünə -ü artır.", "yükü", ["yüyü", "yük"], "Bəzi sözlərdə k dəyişmir.", { v: "📦" })
		],
		quiz: (b, r) => [
			...soften(b, r, K_CHANGE, 2),
			bad(b, r, K_PAIRS),
			b.c("Hansı sözdə k hərfi y-ya çevrilmir?", "türk → türkü", ["ürək → ürəyi", "inək → inəyi"], "Türk, yük, təbrik kimi sözlərdə k qalır."),
			b.c("\"Çiçək\" sözünün cəmi necə yazılır?", "çiçəklər", ["çiçəylər", "çiçəyələr"], "Şəkilçi samitlə başlayır, k qalır.", { v: "🌼" })
		]
	},
	"az-3-sonq": {
		practice: (b, r) => [
			...soften(b, r, Q_CHANGE, 2),
			good(b, r, Q_PAIRS),
			b.c("\"Vərəq\" sözünə -i artır.", "vərəqi", ["vərəği", "vərəxi"], "Bəzi sözlərdə q dəyişmir.", { v: "📄" })
		],
		quiz: (b, r) => [
			...soften(b, r, Q_CHANGE, 2),
			bad(b, r, Q_PAIRS),
			b.c("Hansı sözdə q hərfi ğ-ya çevrilmir?", "xalq → xalqı", ["otaq → otağı", "balıq → balığı"], "Xalq, vərəq kimi sözlərdə q qalır."),
			b.c("Tamamla: \"Uşaqlar ... oynayır.\" (otaq)", "otaqda", ["otağda", "otaxda"], "-da samitlə başlayır, q qalır.", { v: "🧸" })
		]
	},
	"az-3-lsamit": {
		practice: (b, r) => [
			...gaps(b, r, "qız[l|d]ar, nar[l|r]ar, oğlan[l|n]ar, duz[l|d]u, can[l|n]ı, bazar[l|r]ıq, gün[l|n]ər, şad[l|d]ıq", 2, "Şəkilçidə l qalır."),
			good(b, r, L_PAIRS),
			match(b, r, "Sözü şəkilçisi ilə birləşdir.", "qız=lar, gül=lər, duz=lu, dost=luq", 3, "Qızlar, güllər, duzlu, dostluq.")
		],
		quiz: (b, r) => [
			...gaps(b, r, "qaz[l|d]ar, ətir[l|r]i, düşmən[l|n]ər, toz[l|d]u, qar[l|r]ı, sərin[l|n]ik, ilan[l|n]ar", 2),
			good(b, r, L_PAIRS),
			bad(b, r, L_PAIRS),
			b.c("\"Qoşunlar\" sözünü necə yazırıq?", "qoşun + lar", ["qoşun + nar", "qoşul + lar"], "Eşidilən n olsa da, l yazırıq.")
		]
	},
	"az-3-say": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} hansı saydır?`, COUNT, 2, (_, g) => g === "sıra sayı" ? "Neçənci? sualına cavab verir." : "Neçə? və ya nə qədər? sualına cavab verir."),
			match(b, r, "Miqdar sayını sıra sayı ilə birləşdir.", "bir=birinci, üç=üçüncü, altı=altıncı, on=onuncu, min=mininci", 4, "-ıncı⁴ şəkilçisi sıra sayı düzəldir."),
			...sort(b, r, (w) => `${quote(w)}: miqdar dəqiqdir, yoxsa təxmini?`, ALMOST, 1, (_, g) => `Bu miqdar ${g === "dəqiq" ? "dəqiqdir" : "təxminidir"}.`)
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} miqdar sayıdır, yoxsa sıra sayı?`, COUNT, 2),
			b.c("\"Yüz\" sayından sıra sayı düzəlt.", "yüzüncü", ["yüzıncı", "yüzinci"], "Son sait ü olduğu üçün: -üncü."),
			b.c("Sıra sayı hansı suala cavab verir?", "neçənci?", ["necə?", "kim?"], "Beşinci gün – neçənci gün?"),
			pick$1(b, r, "Hansı birləşmədə say təxminidir?", ALMOST, "təxmini", "Dəqiq rəqəm bilinmirsə, say təxminidir.")
		]
	},
	"az-3-yazilis": {
		practice: (b, r) => [
			toRoman(b, r, 2, 8),
			fromRoman(b, r, 9, 20),
			b.m("Eyni sayları birləşdir.", [
				["V", "beş"],
				["X", "on"],
				["I", "bir"]
			], "Bu üç rəqəmi yadda saxla."),
			b.c("\"XII\" hansı sıra sayıdır?", "12-ci", ["22-ci", "7-ci"], "X + II = 12. Roma rəqəmində şəkilçi yazılmır.")
		],
		quiz: (b, r) => [
			toRoman(b, r, 9, 18),
			fromRoman(b, r, 4, 8),
			b.c("Hansı yazılış düzgündür?", "V sinif", ["V-ci sinif", "5 ci sinif"], "Roma rəqəmindən sonra şəkilçi yazılmır."),
			b.c("\"Üç yüz əlli altı\" rəqəmlə necə yazılır?", "356", ["3056", "365"], "3 yüzlük, 5 onluq, 6 təklik."),
			b.c("\"Onuncu\" ərəb rəqəmi ilə necə yazılır?", "10-cu", ["10-ci", "10"], "Onuncu: son sait u, ona görə -cu.")
		]
	},
	"az-3-komekci": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} necə sözdür?`, HELPER, 2, (_, g) => g === "köməkçi söz" ? "Ona sual vermək olmur." : "Suala cavab verir, anlayış bildirir."),
			b.c("Tamamla: \"..., gülün nə gözəl ətri var!\"", "Bəh-bəh", ["Uf", "Çünki"], "Bəh-bəh bəyənəndə deyilir.", { v: "🌹" }),
			b.c("Köməkçi sözü tap: \"Yaşar və Gülnar gəldi.\"", "və", ["Yaşar", "gəldi"], "Və iki adı bağlayır.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} əsas sözdür, yoxsa köməkçi?`, HELPER, 2),
			b.c("Köməkçi söz suala cavab verirmi?", "Xeyr", ["Bəli, kim? sualına", "Bəli, neçə? sualına"], "O, anlayış bildirmir, yalnız kömək edir."),
			b.c("Köməkçi sözü tap: \"Uf, ayağım ağrıyır!\"", "uf", ["ayağım", "ağrıyır"], "Uf ağrı hissini bildirir."),
			b.c("Tamamla: \"... mən də quş kimi uça biləydim!\"", "Kaş", ["Və", "Amma"], "Kaş arzu bildirir.", { v: "🕊️" })
		]
	},
	"az-3-mcumle": {
		practice: (b, r) => [
			...sort(b, r, (w) => `Sadə, yoxsa mürəkkəb? "${w}"`, COMPLEX, 2, (_, g) => g === "mürəkkəb" ? "Cümlədə iki fikir var." : "Cümlədə bir fikir var."),
			b.m("Mürəkkəb cümlə düzəlt.", [
				["Qar yağdı,", "yerlər ağardı."],
				["Zəng çalındı,", "dərs başladı."],
				["Günəş çıxdı,", "hava isindi."]
			], "İki fikir bir cümlədə birləşdi."),
			b.n("Neçə fikir var? \"Külək əsir, yarpaqlar tökülür.\"", 2, "Külək əsir. Yarpaqlar tökülür.", { v: "🍂" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Bu cümlə sadədir, yoxsa mürəkkəb? "${w}"`, COMPLEX, 3, (_, g) => `Bu, ${g} cümlədir.`),
			b.c("Mürəkkəb cümlədə neçə fikir olur?", "Bir neçə", ["Heç biri", "Yalnız bir"], "Məsələn: Yaz gəldi, güllər açdı."),
			b.c("Davamını seç: \"İşıqforun yaşıl işığı yandı, ...\"", "maşınlar hərəkət etdi.", ["qırmızı.", "böyük küçə."], "İkinci hissə də fikir bildirməlidir.", { v: "🚦" })
		]
	},
	"az-3-vergul": {
		practice: (b, r) => [
			...link(b, r, 2),
			b.c("Vergül harada düzgün qoyulub?", "Hava soyuqdur, amma günəş çıxıb.", ["Hava soyuqdur amma, günəş çıxıb.", "Hava, soyuqdur amma günəş çıxıb."], "Vergül amma sözündən əvvəl qoyulur."),
			b.c("Hansı bağlayıcıdan əvvəl vergül qoyulmur?", "və", ["çünki", "lakin"], "Və vergülsüz işlənir.")
		],
		quiz: (b, r) => [
			...link(b, r, 2),
			b.c("Hansı cümlədə vergül lazım deyil?", "Qapı açıldı və uşaqlar girdi.", ["Çağırdım amma eşitmədi.", "Getmədim çünki xəstə idim."], "Və sözündən əvvəl vergül qoyulmur."),
			b.c("Mürəkkəb cümlənin hissələrini bağlayan köməkçi söz necə adlanır?", "Bağlayıcı", ["Şəkilçi", "Sifət"], "Və, amma, çünki bağlayıcıdır."),
			b.c("Vergülün yerini tap: \"Göy guruldadı yağış yağdı.\"", "guruldadı sözündən sonra", ["göy sözündən sonra", "yağış sözündən sonra"], "Göy guruldadı, yağış yağdı.", { v: "⛈️" })
		]
	},
	"az-3-bnov": {
		practice: (b, r) => [b.m("Bağlayıcı nə edir?", [
			["və", "birləşdirir"],
			["amma", "qarşılaşdırır"],
			["çünki", "səbəbini deyir"]
		], "Hər bağlayıcının öz işi var."), ...link(b, r, 3)],
		quiz: (b, r) => [
			...link(b, r, 3),
			b.c("Hansı bağlayıcı səbəb bildirir?", "çünki", ["və", "lakin"], "Niyə? Çünki..."),
			b.c("Hansı cümlədə səhv var?", "Arzu üşüdü, çünki hava isti idi.", ["Arzu üşüdü, çünki hava soyuq idi.", "Hava soyuq idi, amma Arzu üşümədi."], "İsti hava üşümənin səbəbi ola bilməz.", { v: "🥶" })
		]
	},
	"az-3-bevez": {
		practice: ({ c, m }) => [
			m("Yaxın mənalı bağlayıcıları birləşdir.", [
				["amma", "lakin"],
				["çünki", "ona görə ki"],
				["və", "ilə"]
			], "Onlar bir-birini əvəz edə bilər."),
			c("\"Nənə və nəvə söhbət edir\" cümləsinə bərabər cümlə hansıdır?", "Nənə ilə nəvə söhbət edir.", ["Nənə, amma nəvə söhbət edir.", "Nənə, çünki nəvə söhbət edir."], "Və iki sözü bağlayır, onu ilə əvəz edir.", { v: "👵👧" }),
			c("\"Ancaq\" sözünü hansı bağlayıcı əvəz edir?", "lakin", ["çünki", "və"], "Ancaq, amma, lakin qarşılaşdırır."),
			c("\"Ona görə ki\" sözünü nə əvəz edir?", "çünki", ["amma", "ilə"], "İkisi də səbəb bildirir.")
		],
		quiz: ({ c }) => [
			c("Hansı cümlədə və sözünü ilə əvəz etmək olar?", "Arif və Sabir dostdur.", ["Zəng çalındı və dərs başladı.", "Külək əsdi və qapı örtüldü."], "Burada və iki sözü bağlayır, fikirləri yox."),
			c("Yaxın mənalı bağlayıcılar hansılardır?", "amma, lakin", ["amma, çünki", "və, çünki"], "Hər ikisi qarşılaşdırır."),
			c("\"Göy guruldadı, amma yağış yağmadı.\" Mənasını dəyişmədən yaz.", "Göy guruldadı, ancaq yağış yağmadı.", ["Göy guruldadı, çünki yağış yağmadı.", "Göy guruldadı və yağış yağdı."], "Amma = ancaq.", { v: "🌩️" }),
			c("Tamamla: \"Qalib gəldik, ... çox çalışmışdıq.\"", "ona görə ki", ["lakin", "ancaq"], "Səbəbi deyirik.", { v: "🏆" }),
			c("\"Məryəm ... Tural yarışa getdi.\" Hansı uyğundur?", "ilə", ["çünki", "lakin"], "İlə iki adı bağlayır.")
		]
	},
	"az-3-evezlik": {
		practice: (b, r) => [
			match(b, r, "Əvəzliyi şəxsi ilə birləşdir.", PRONOUN, 3, "Danışan 1-ci, dinləyən 2-ci, haqqında danışılan 3-cü şəxsdir."),
			b.c("\"Fərhad gəldi. ... yorulmuşdu.\" Hansı əvəzlik uyğundur?", "O", ["Sən", "Biz"], "O sözü Fərhadın yerinə işlənir."),
			...sort(b, r, (w) => `${quote(w)} neçənci şəxsdir?`, {
				"1-ci şəxs": "mən, biz",
				"2-ci şəxs": "sən, siz",
				"3-cü şəxs": "o, onlar"
			}, 2)
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} əvəzliyi hansı şəxsi bildirir?`, {
				"1-ci şəxs": "mən, biz",
				"2-ci şəxs": "sən, siz",
				"3-cü şəxs": "o, onlar"
			}, 2),
			b.c("\"Mən\" əvəzliyinin cəmi hansıdır?", "biz", ["siz", "onlar"], "Mən – biz, sən – siz, o – onlar."),
			b.c("\"Uşaqlar mağazaya getdi. ... qələm aldılar.\"", "Onlar", ["O", "Sən"], "Uşaqlar çoxdur: onlar."),
			b.c("Əvəzlik nə üçün lazımdır?", "Adı təkrar etməmək üçün", ["Sual vermək üçün", "Saymaq üçün"], "Aysel, Aysel, Aysel əvəzinə: Aysel, o, o.")
		]
	},
	"az-3-feil": {
		practice: (b, r) => [
			pick$1(b, r, "Hansı söz feildir?", KINDS, "hərəkət", "Feil hərəkət bildirir."),
			b.m("Təsdiqi inkarla birləşdir.", [
				["danışır", "danışmır"],
				["gəldi", "gəlmədi"],
				["yazacaq", "yazmayacaq"]
			], "İnkarda -ma, -mə, -mır, -mir hissəciyi olur."),
			b.c("Feili tap: \"Uşaqlar həyətdə oynayır.\"", "oynayır", ["uşaqlar", "həyətdə"], "Uşaqlar nə edir? Oynayır.", { v: "⚽" }),
			b.c("\"Gülür\" feili lüğətdə necə yazılır?", "gülmək", ["güldü", "gülüş"], "Lüğətdə feil -maq, -mək ilə verilir.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} təsdiqdədir, yoxsa inkarda?`, {
				təsdiqdə: "oxudu, gəlir, yazacaq, bildi",
				inkarda: "oxumadı, gəlmir, yazmayacaq, bilmədi"
			}, 2, (w, g) => `${quote(w)} ${g} olan feildir.`),
			b.c("Hansı söz feil deyil?", "qaçış", ["qaçır", "güldü"], "Qaçış nə? sualına cavab verir, o, isimdir."),
			b.c("Feili tap: \"Bağban ağacları suladı.\"", "suladı", ["bağban", "ağacları"], "Bağban nə etdi? Suladı.", { v: "🌳" }),
			b.c("Feil hansı suala cavab verir?", "nə edir?", ["necə?", "neçənci?"], "Feil hərəkət bildirir.")
		]
	},
	"az-3-benzetme": {
		practice: (b, r) => [
			match(b, r, "Bənzətməni tamamla.", "bal kimi=şirin, buz kimi=soyuq, qar kimi=ağ, tük kimi=yüngül, daş kimi=bərk", 4, "Bənzətmə sözü canlandırır."),
			b.c("Hansı cümlədə bənzətmə var?", "Lalə quş kimi uçurdu.", ["Lalə quşa dən verdi.", "Lalə quş şəkli çəkdi."], "Lalə quşa bənzədilir.", { v: "🐦" }),
			b.c("\"Körpənin saçları ipək kimidir.\" Saçlar nəyə bənzədilir?", "ipəyə", ["körpəyə", "yastığa"], "İpək yumşaq və parlaqdır."),
			b.c("Bənzətmədə çox vaxt hansı söz olur?", "kimi", ["çünki", "beş"], "Məsələn: günəş kimi parlaq.")
		],
		quiz: ({ c }) => [
			c("\"Dəniz güzgü kimi parıldayır.\" Bənzədilən nədir?", "güzgü", ["dəniz", "parıldayır"], "Dəniz bənzəyir, güzgü bənzədilir.", { v: "🌊" }),
			c("\"Aslan kimi ...\" Hansı söz yaraşır?", "cəsur", ["qorxaq", "şirin"], "Aslan cəsarət rəmzidir.", { v: "🦁" }),
			c("Saat kimi dəqiq adam necədir?", "Heç gecikmir", ["Çox yatır", "Bərk qaçır"], "Saat vaxtı düz göstərir.", { v: "⏰" }),
			c("Bənzətmə nə üçündür?", "Daha gözəl təsvir etmək", ["Hesablamaq", "Sual vermək"], "Bənzətmə oxucunun gözündə şəkil yaradır."),
			c("Hansı bənzətmədir?", "buz kimi soyuq su", ["çox soyuq su", "bir stəkan su"], "\"Kimi\" sözü kömək edir.")
		]
	},
	"az-3-mecaz": {
		practice: (b, r) => [...sort(b, r, (w) => `${quote(w)}: hansı mənadır?`, REAL, 3, (_, g) => g === "həqiqi" ? "Söz ilk mənasında işlənib." : "Söz oxşarlığa görə başqa mənada işlənib."), b.c("\"Vaxt uçur\" nə deməkdir?", "Vaxt tez keçir", ["Saatın qanadı var", "Saat pəncərədən düşdü"], "Uçur sözü burada məcazidir.", { v: "⏳" })],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} həqiqi mənadadır, yoxsa məcazi?`, REAL, 3),
			b.c("\"Dəmir iradə\" nə deməkdir?", "Çox möhkəm iradə", ["Dəmirdən qapı", "Ağır əşya"], "Dəmir möhkəmdir, iradə də ona bənzədilir."),
			b.c("\"Baş həkim\" kimdir?", "Həkimlərin rəhbəri", ["Başı böyük həkim", "Baş ağrıdan həkim"], "Baş sözü burada məcazidir: rəhbər.", { v: "🏥" })
		]
	},
	"az-3-sexs": {
		practice: (b, r) => [
			...whoDoes(b, r, 2),
			b.m("Əvəzliyi feili ilə birləşdir.", [
				["mən", "gəzdim"],
				["sən", "gəzdin"],
				["biz", "gəzdik"],
				["onlar", "gəzdilər"]
			], "Feilin sonu şəxsi göstərir."),
			b.c("\"Yazırsınız\" – kim yazır?", "siz", ["biz", "sən"], "-sınız şəkilçisi 2-ci şəxsin cəmidir.")
		],
		quiz: (b, r) => [
			...whoDoes(b, r, 3),
			b.c("Hansı cümlə düzgündür?", "Biz kitab oxuyuruq.", ["Biz kitab oxuyursan.", "Biz kitab oxuyuram."], "Biz – oxuyuruq.", { v: "📖" }),
			b.c("\"O\" əvəzliyi ilə hansı feil uyğundur?", "qaçır", ["qaçıram", "qaçırıq"], "3-cü şəxsin təkində şəxs şəkilçisi olmur.")
		]
	},
	"az-3-zaman": {
		practice: (b, r) => [
			...tenseOf(b, r, 2),
			b.m("Sözü zamanla birləşdir.", [
				["dünən", "yazdı"],
				["indi", "yazır"],
				["sabah", "yazacaq"]
			], "Belə sözlər zamanı göstərir."),
			b.c("Cümləni tamamla: \"Sabah biz muzeyə ...\"", "gedəcəyik", ["getdik", "gedirdik"], "Sabah gələcək zamanı göstərir.", { v: "🏛️" })
		],
		quiz: (b, r) => [
			...tenseOf(b, r, 3),
			b.c("Cümləni tamamla: \"Dünən yağış ...\"", "yağdı", ["yağacaq", "yağır"], "Dünən keçmiş zamanı göstərir.", { v: "🌧️" }),
			b.c("Gələcək zaman hansı suala cavab verir?", "nə edəcək?", ["nə etdi?", "nə edir?"], "Hərəkət hələ baş verməyib.")
		]
	},
	"az-3-sexszaman": {
		practice: (b, r) => [
			...endOf(b, r, 2),
			b.o("\"Çalışırsınız\" feilinin hissələrini düz.", [
				"çalış",
				"ır",
				"sınız"
			], "Kök, zaman şəkilçisi, şəxs şəkilçisi."),
			b.m("Hissə nəyi göstərir? yaz-acaq-san", [
				["yaz", "kök"],
				["acaq", "zaman"],
				["san", "şəxs"]
			], "Əvvəlcə zaman, sonra şəxs şəkilçisi gəlir.")
		],
		quiz: (b, r) => [
			...endOf(b, r, 2),
			...tenseOf(b, r, 1),
			b.c("\"Gəldik\" feilində şəxs şəkilçisi hansıdır?", "-k", ["-di", "gəl"], "gəl – kök, -di – zaman, -k – şəxs."),
			b.c("Hansı feildə şəxs şəkilçisi yoxdur?", "o çalışdı", ["mən çalışdım", "biz çalışdıq"], "3-cü şəxsin təkində şəxs şəkilçisi olmur.")
		]
	},
	"az-3-samit2": {
		practice: (b, r) => [
			...gaps(b, r, ENDS, 1),
			...gaps(b, r, "sə[kk|kg]iz, həf[t|d]ə, bit[k|g]i, mə[q|k]səd, əlbə[tt|td]ə", 1),
			...gaps(b, r, "ota[q|x], qona[q|x], ürə[k|y], çörə[k|y], torpa[q|x]", 1),
			good(b, r, `${END_PAIRS}, ${MIDDLE_PAIRS}, ${L_PAIRS}`)
		],
		quiz: (b, r) => [
			...gaps(b, r, ENDS, 1),
			...gaps(b, r, "to[qq|kq]a, is[t|d]i, şaf[t|d]alı, nö[q|k]san, dəf[t|d]ər", 1),
			...soften(b, r, `${K_CHANGE}, ${Q_CHANGE}`, 1),
			good(b, r, `${END_PAIRS}, ${MIDDLE_PAIRS}, ${L_PAIRS}`),
			bad(b, r, `${K_PAIRS}, ${Q_PAIRS}, ${MIDDLE_PAIRS}`)
		]
	},
	"az-3-terkib2": {
		practice: (b, r) => [...sort(b, r, (w) => `${quote(w)} hansı növ sözdür?`, BUILT, 3, (w, g) => `${quote(w)} ${g} sözdür.`), ...rootOf(b, r, 1)],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)}: sadə, düzəltmə, yoxsa mürəkkəb?`, BUILT, 3, (w, g) => `${quote(w)} ${g} sözdür.`),
			...rootOf(b, r, 1),
			b.c("Hansı söz bitişik yazılır?", "göy + qurşağı", ["dərə + təpə", "gec + tez"], "Hissələrin mənası müxtəlifdir: göyqurşağı.", { v: "🌈" })
		]
	},
	"az-3-esas": {
		practice: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} hansı nitq hissəsidir?`, {
				isim: SPEECH.isim,
				sifət: SPEECH.sifət,
				feil: SPEECH.feil
			}, 2),
			match(b, r, "Sözü nitq hissəsi ilə birləşdir.", "kitab=isim, gözəl=sifət, yeddi=say, onlar=əvəzlik, yazır=feil, çünki=bağlayıcı", 4, "Sual ver və nitq hissəsini tap."),
			b.c("Cümləni genişləndir: \"Ana ... alma aldı.\" (say)", "beş", ["dadlı", "və"], "Beş neçə? sualına cavab verir.", { v: "🍎" })
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `${quote(w)} nitq hissəsini tap.`, {
				say: SPEECH.say,
				əvəzlik: SPEECH.əvəzlik,
				bağlayıcı: SPEECH.bağlayıcı
			}, 2),
			...sort(b, r, (w) => `${quote(w)} isimdir, sifətdir, yoxsa feil?`, {
				isim: SPEECH.isim,
				sifət: SPEECH.sifət,
				feil: SPEECH.feil
			}, 2),
			b.n("Cümlədə neçə feil var? \"Aysel oxudu, Tural yazdı.\"", 2, "Oxudu və yazdı.")
		]
	},
	"az-3-cumle2": {
		practice: (b, r) => [
			...sort(b, r, (w) => `Söz birləşməsidir, yoxsa cümlə? "${w}"`, {
				"söz birləşməsi": PHRASE["söz birləşməsi"],
				cümlə: PHRASE.cümlə
			}, 1),
			...sort(b, r, (w) => `Cümlənin növü nədir? "${w}"`, AIM, 1),
			b.o("Cümlə qur.", [
				"Çalışqan",
				"şagird",
				"iki",
				"kitab",
				"oxudu"
			], "Çalışqan şagird iki kitab oxudu."),
			match(b, r, "Söz birləşməsi düzəlt.", "bayram=xonçası, yaz=fəsli, vətən=sevgisi, dadlı=paxlava", 3, "Bayram xonçası, yaz fəsli, vətən sevgisi, dadlı paxlava.")
		],
		quiz: (b, r) => [
			...sort(b, r, (w) => `Bu, birləşmədir, yoxsa cümlə? "${w}"`, {
				"söz birləşməsi": PHRASE["söz birləşməsi"],
				cümlə: PHRASE.cümlə
			}, 1),
			...sort(b, r, (w) => `Sadədir, yoxsa mürəkkəb? "${w}"`, COMPLEX, 1),
			...sort(b, r, (w) => `Hansı növ cümlədir? "${w}"`, AIM, 1),
			...link(b, r, 1),
			b.o("Sözlərdən cümlə düzəlt.", [
				"Bağban",
				"bağdan",
				"dadlı",
				"almalar",
				"yığdı"
			], "Bağban bağdan dadlı almalar yığdı.", { v: "🍎" })
		]
	},
	"az-3-atalar": {
		practice: ({ c, m }) => [
			m("Atalar sözünü tamamla.", [
				["Yüz ölç,", "bir biç."],
				["Tək əldən", "səs çıxmaz."],
				["Doğru söz", "acı olar."]
			], "Atalar sözləri qısa və müdrikdir."),
			c("\"Tək əldən səs çıxmaz\" bizə nə deyir?", "Birlikdə güclüyük", ["Əl çalma", "Səs salma"], "Fikir dolayı yolla deyilib.", { v: "👏" }),
			c("\"Yüz ölç, bir biç\" bizə nə öyrədir?", "Düşünüb iş görməyi", ["Yalnız dərziliyi", "Tələsməyi"], "Əvvəl fikirləş, sonra et.", { v: "✂️" }),
			c("Kimin dediyi məlum olan müdrik fikir necə adlanır?", "Aforizm", ["Atalar sözü", "Tapmaca"], "Atalar sözünü isə xalq yaradıb.")
		],
		quiz: ({ c }) => [
			c("Atalar sözlərini kim yaradıb?", "Xalq", ["Bir yazıçı", "Bir müğənni"], "Onlar nəsildən-nəslə keçib."),
			c("\"Dost dostun eybini üzünə deyər\" nə deməkdir?", "Əsl dost düzünü deyir", ["Dostlar dalaşmalıdır", "Dostunla danışma"], "Yaxşı dost səhvini sənə özü deyər."),
			c("\"Hikmət\" sözü nə deməkdir?", "Müdrik fikir", ["Gülməli söz", "Uzun yol"], "Hikmətli sözdə dərin məna olur.", { v: "🦉" }),
			c("\"Çəkilən zəhmət hədər getməz\" nə vaxt yerinə düşür?", "Çalışıb nəticə alanda", ["Yatanda", "Oyuncaq itəndə"], "Zəhmət mütləq bəhrə verir.", { v: "🏅" }),
			c("Atalar sözünü tamamla: \"Qışda işlə, yayda ...\"", "dişlə", ["qışla", "yaz"], "İşləyən adamın yeməyi də olar.")
		]
	},
	"az-3-janr": {
		practice: ({ c, m }) => [
			m("Əsəri təsviri ilə birləşdir.", [
				["lətifə", "gülməli əhvalat"],
				["təmsil", "danışan heyvanlar"],
				["əfsanə", "möcüzəli hadisə"],
				["dastan", "igidlərin hekayəsi"]
			], "İndi hansı əsəri oxuduğunu bilirsən."),
			c("Tülkü və xoruz danışır, sonda ibrət var. Bu nədir?", "Təmsil", ["Xəbər", "Lüğət"], "Təmsildə heyvanlar insan kimi davranır.", { v: "🦊🐓" }),
			c("\"Koroğlu\" nədir?", "Dastan", ["Lətifə", "Təmsil"], "Koroğlu qəhrəmanlıq dastanıdır.", { v: "⚔️" }),
			c("Molla Nəsrəddin haqqında ən çox nə danışılır?", "Lətifə", ["Dastan", "Xəbər"], "Molla bizi həm güldürür, həm düşündürür.", { v: "😄" })
		],
		quiz: ({ c }) => [
			c("Əfsanəni rəvayətdən nə fərqləndirir?", "Möcüzə", ["Uzunluq", "Şəkil"], "Əfsanədə möcüzə var, rəvayət isə tarixi yer və ya şəxs haqqındadır."),
			c("Lətifənin ən maraqlı yeri harada olur?", "Sonunda", ["Başlığında", "Ortasında"], "Sonda hamı gülür.", { v: "😄" }),
			c("\"Deyilənə görə, bu qalanı bir xan tikdirib.\" Bu nəyə oxşayır?", "Rəvayətə", ["Təmsilə", "Tapmacaya"], "Tarixi yerdən danışılır.", { v: "🏰" }),
			c("Təmsildə kimlər danışır?", "Heyvanlar və əşyalar", ["Yalnız alimlər", "Heç kim"], "Onların xasiyyəti insana bənzəyir."),
			c("\"Kitabi-Dədə Qorqud\" hansı əsərdir?", "Dastan", ["Lətifə", "Aforizm"], "Oğuz igidlərinin qəhrəmanlığından danışır.", { v: "🏹" })
		]
	}
};
// src/content/grade-3/questions-heyat.ts
/** Exercises and tests of the Həyat bilgisi lessons in heyat.ts */
var LIFE_QUESTIONS = {
	"hey-3-huquq": {
		practice: ({ c, m }) => [
			m("Hüququ uyğun nümunə ilə birləşdir.", [
				["Təhsil", "məktəbə getmək"],
				["Sağlamlıq", "həkimə müraciət etmək"],
				["İstirahət", "oyun oynamaq"]
			], "Hər hüquq həyatımızın bir hissəsini qoruyur."),
			c("Hansı halda uşağın hüququ pozulur?", "Onu işləməyə görə məktəbə buraxmırlar", ["Ona ev tapşırığı verirlər", "Ona vaxtında yatmağı deyirlər"], "Hər uşağın təhsil almaq hüququ var."),
			c("Kitab oxumaq üçün kitabxanaya getmək hansı hüquqa aiddir?", "Təhsil hüququna", ["Sağlamlıq hüququna", "Heç bir hüquqa"], "Kitabxana öyrənməyə kömək edir.", { v: "📚" }),
			c("Dərslərini oxumaq sənin nəyindir?", "Vəzifən", ["Bayramın", "Mükafatın"], "Hüquqların yanında vəzifələrimiz də var.")
		],
		quiz: ({ c }) => [
			c("Hüquq nədir?", "İnsana məxsus olan haqq", ["Oyunda qazanılan xal", "Yalnız böyüklərə verilən hədiyyə"], "Hüquqlar hamıya, uşaqlara da aiddir."),
			c("Hüququn pozulsa, nə etməlisən?", "Etibar etdiyim böyüyə danışmalıyam", ["Heç kimə deməməliyəm", "Başqasını incitməliyəm"], "Susma, kömək istəmək düzgündür."),
			c("Sinif yoldaşını incidirlər. Hansı addım düzgündür?", "Müəllimə xəbər vermək", ["Görməzlikdən gəlmək", "Kənardan gülmək"], "Başqalarının hüququna da laqeyd qalmırıq."),
			c("Peyvənd olunmaq hansı hüquqa kömək edir?", "Sağlamlığı qorumaq", ["Oyun oynamaq", "Səyahət etmək"], "Peyvənd bizi bəzi xəstəliklərdən qoruyur.", { v: "🏥" }),
			c("Uşaqların oynamaq hüququ varmı?", "Bəli, hər uşağın var", ["Xeyr, yalnız böyüklərin var", "Yalnız əlaçıların var"], "Oyun və istirahət hər uşağın haqqıdır.", { v: "⚽" })
		]
	},
	"hey-3-keyfiyyet": {
		practice: ({ c, m, o }) => [
			m("Keyfiyyəti davranışla birləşdir.", [
				["Səbirli", "növbəsini gözləyir"],
				["Cəsarətli", "səhvini boynuna alır"],
				["Təvazökar", "uğuru ilə öyünmür"],
				["Mehriban", "yoldaşına kömək edir"]
			], "Keyfiyyətimiz hərəkətimizdə görünür."),
			o("Hirslənəndə nə edək? Sıra ilə düz.", [
				"Dayan",
				"Dərindən nəfəs al",
				"Sakit danış"
			], "Əvvəl sakitləş, sonra danış."),
			c("Azər yarışda qalib gəldi və dedi: “Komandam çox yaxşı oynadı”. O necə uşaqdır?", "Təvazökar", ["Lovğa", "Səbirsiz"], "Azər uğurunu komandası ilə bölüşdü.", { v: "🏆" }),
			c("Güldanı təsadüfən sındırdın. Nə edərsən?", "Olanı düzgün danışaram", ["Pişiyin üstünə ataram", "Qırıqları gizlədərəm"], "Səhvi boynuna almaq cəsarətdir.")
		],
		quiz: ({ c }) => [
			c("Hansı müsbət keyfiyyətdir?", "Səmimilik", ["Lovğalıq", "Kobudluq"], "Səmimi insan ürəkdən və düzgün danışır."),
			c("Lovğa insan nə edir?", "Özünü hamıdan üstün sayır", ["Dostlarını tərifləyir", "Kömək təklif edir"], "Lovğalıq insanları bizdən uzaqlaşdırır."),
			c("Dostunun sözünü tez-tez kəsən uşağa nə çatmır?", "Səbir", ["Güc", "Cəsarət"], "Səbirli insan danışanı axıra qədər dinləyir."),
			c("Yeni gələn şagird tək dayanıb. Mehriban uşaq nə edər?", "Onu oyuna çağırar", ["Ona gülər", "Üzünü çevirər"], "Bir dəvət yeni dostluğa yol açar."),
			c("Səbirli olmağa nə kömək edir?", "Dərindən nəfəs almaq", ["Qışqırmaq", "Tələsmək"], "Nəfəs məşqi sakitləşdirir.")
		]
	},
	"hey-3-dinlemek": {
		practice: ({ c, m, o }) => [
			c("Leyla mahnının sözlərinə diqqət edir və mənasını anlayır. O nə edir?", "Dinləyir", ["Yalnız eşidir", "Yatır"], "Dinləyəndə diqqət edir və anlayırıq.", { v: "🎵" }),
			m("Cümlələri tamamla.", [
				["Danışana", "baxırıq"],
				["Sözünü", "kəsmirik"],
				["Anlamayanda", "sual veririk"]
			], "Bunlar yaxşı dinləyicinin qaydalarıdır."),
			o("Müzakirənin düzgün gedişini düz.", [
				"Yoldaşını axıra qədər dinlə",
				"Anlamadığını soruş",
				"Öz fikrini de"
			], "Əvvəl anla, sonra cavab ver."),
			c("Dostunla razı deyilsən. Necə demək yaxşıdır?", "“Mən başqa cür düşünürəm”", ["“Sən heç nə bilmirsən”", "“Səninlə danışmıram”"], "Fikrə etiraz et, insanı incitmə.")
		],
		quiz: ({ c }) => [
			c("Eşitməklə dinləməyin fərqi nədir?", "Dinləyəndə mənaya diqqət edirik", ["Heç bir fərqi yoxdur", "Eşidəndə həmişə sual veririk"], "Dinləmək diqqət istəyir."),
			c("Başqasının fikrini dinləmək o deməkdir ki,...", "ona hörmət edirik", ["mütləq razılaşmalıyıq", "öz fikrimiz olmamalıdır"], "Dinləyib sonra yenə öz fikrində qala bilərsən."),
			c("Müzakirədə hansı sual faydalıdır?", "Niyə belə düşünürsən?", ["Nə vaxt susacaqsan?", "Sənə nə var?"], "“Niyə?” sualı fikri anlamağa kömək edir."),
			c("Yoldaşın danışanda nə etmək düzgün deyil?", "Sözünü kəsmək", ["Ona baxmaq", "Başını tərpədib təsdiqləmək"], "Növbə ilə danışanda hamı eşidilir."),
			c("Fərqli fikirlərə hörmət nəyi qoruyur?", "Dostluğu", ["Səssizliyi", "Mübahisəni"], "Hörmət olan yerdə insanlar birgə işləyə bilir.")
		]
	},
	"hey-3-dost": {
		practice: ({ c, m, o }) => [
			m("Atalar sözünü tamamla.", [
				["Dost dar gündə", "tanınar"],
				["Dostunu mənə göstər,", "sənin kim olduğunu deyim"],
				["Dost yolunda", "boran da olar, qar da"]
			], "Atalar sözləri əsl dostluğu öyrədir."),
			c("Hansı əsl dostun hərəkəti deyil?", "Səni aldatmaq", ["Səni dinləmək", "Sənə kömək etmək"], "Dostluğun əsası düzlükdür."),
			o("Dostunla barışmaq üçün addımları düz.", [
				"Sakitləş",
				"Onu dinlə",
				"Üzr istə",
				"Yenidən birlikdə oynayın"
			], "Söhbət küsülülüyü həll edir."),
			c("Dostun misalı başa düşmür. Əsl kömək hansıdır?", "Həll yolunu izah etmək", ["Cavabı onun yerinə yazmaq", "Ona gülmək"], "İzah etsən, növbəti dəfə özü həll edəcək.")
		],
		quiz: ({ c }) => [
			c("Küçədə görüb salamlaşdığın, az tanıdığın insan kimdir?", "Tanış", ["Ən yaxın dost", "Qardaş"], "Tanışımız çox, yaxın dostumuz isə az olur.", { v: "👋" }),
			c("Dostunun səhvini görsən, nə edərsən?", "Mehribanlıqla ona deyərəm", ["Hamının içində ona gülərəm", "Səhvini gizlətməyə kömək edərəm"], "Dost düzünü deyir, amma incitmir."),
			c("Sədaqətli dost necədir?", "Çətin gündə də yanındadır", ["Yalnız bayramda gəlir", "Yalnız hədiyyə alanda gəlir"], "Sədaqət çətin gündə bilinir."),
			c("Dostunun qələmi yoxdur, səndə ikisi var. Nə edərsən?", "Birini ona verərəm", ["Qələmləri gizlədərəm", "Müəllimə şikayət edərəm"], "Dostlar bölüşməyi bacarır.", { v: "✏️" }),
			c("Dostun sirr kimi dedi ki, onu incidirlər. Nə etmək düzgündür?", "Böyükdən kömək istəmək", ["Heç kimə deməmək", "Bunu zarafata çevirmək"], "Təhlükəli sirr saxlanmır. Kömək istəmək sədaqətsizlik deyil.")
		]
	},
	"hey-3-birge": {
		practice: ({ c, m, n }, r) => {
			const k = r.int(3, 6), each = r.int(3, 8);
			return [
				n(`${k} dost birlikdə həyətdə ağac əkdi. Hərəsi ${each} ağac əkdi. Cəmi neçə ağac oldu?`, k * each, `${k} · ${each} = ${k * each}. Birlikdə nə qədər iş görmək olar!`, { v: "🌳" }),
				m("Yeri oradakı ümumi işlə birləşdir.", [
					["Sinif", "birlikdə öyrənmək"],
					["Komanda", "birlikdə oynamaq"],
					["Ailə", "bir evdə yaşamaq"]
				], "İnsanları ümumi iş və məqsəd birləşdirir."),
				c("“Tək əldən səs çıxmaz” nə deməkdir?", "Birlikdə iş daha yaxşı alınır", ["Əl çalmaq olmaz", "Tək qalmaq yaxşıdır"], "Bir əllə əl çala bilmirik, iki əl lazımdır.", { v: "👏" }),
				c("Sinif təmizliyində ən yaxşı yol hansıdır?", "İşi hamı arasında bölmək", ["Hər şeyi bir nəfərə tapşırmaq", "Heç nə etməmək"], "Bölünən iş tez bitir.")
			];
		},
		quiz: ({ c }) => [
			c("Cəmiyyət nədir?", "Birgə yaşayan və fəaliyyət göstərən insanlar", ["Tək yaşayan bir insan", "Boş bir küçə"], "Bizi ümumi məqsədlər və qaydalar birləşdirir."),
			c("Qarışqalar iri yemi yuvaya necə aparır?", "Birlikdə çəkərək", ["Ən kiçiyinə tapşıraraq", "Külək gözləyərək"], "Qüvvələr birləşəndə ağır yük də tərpənir.", { v: "🐜" }),
			c("Avtobus dayanacağında hansı davranış düzgündür?", "Növbəni gözləmək", ["Hamını itələmək", "Yolun ortasında durmaq"], "Ümumi qaydalar hamının rahatlığı üçündür.", { v: "🚌" }),
			c("Hansı ümumi mülkiyyətdir?", "Parkdakı oturacaq", ["Sənin diş fırçan", "Dostunun gündəliyi"], "Ümumi əşyanı hamı qorumalıdır."),
			c("Yaşlı qonşu ağır çanta aparır. Nə edərsən?", "Kömək təklif edərəm", ["Yolumu dəyişərəm", "Kənardan baxaram"], "Bir-birinə kömək cəmiyyəti möhkəm edir.")
		]
	},
	"hey-3-milli": {
		practice: ({ c, m, o }) => [
			m("Tarixi bayramla birləşdir.", [
				["17 noyabr", "Milli Dirçəliş Günü"],
				["8 noyabr", "Zəfər Günü"],
				["9 noyabr", "Dövlət Bayrağı Günü"]
			], "Noyabr ayında üç əlamətdar günümüz var."),
			o("Atalar sözünü qur.", [
				"El",
				"bir olsa,",
				"dağ oynadar",
				"yerindən."
			], "Birlik insanlara böyük güc verir."),
			c("1988-ci ildə xalq Bakının hansı yerinə toplaşdı?", "Mərkəzi meydana", ["Hava limanına", "Dəniz vağzalına"], "Həmin meydan indi Azadlıq meydanı adlanır."),
			c("“Dəmir yumruq” nəyin rəmzidir?", "Birliyin və gücün", ["İdman zalının", "Tənbəlliyin"], "Beş barmaq birləşəndə yumruq olur.", { v: "✊" })
		],
		quiz: ({ c, n }) => [
			c("Milli birlik nədir?", "Xalqın bir məqsəd üçün birləşməsi", ["Hərənin yalnız özünü düşünməsi", "Bir idman yarışı"], "Birlik çətin gündə xalqa güc verir."),
			c("Milli Dirçəliş Günü nə vaxtdır?", "17 noyabr", ["1 iyun", "31 dekabr"], "Bu gün 1988-ci ilin hadisələrini xatırladır."),
			c("İnsanlar 1988-ci ildə meydanda nə tələb edirdi?", "Azadlıq", ["Yeni oyuncaq", "Uzun tətil"], "Meydanda “Azadlıq” və “Müstəqillik” sözləri səslənirdi."),
			n("Vətən müharibəsində Zəfər neçənci ildə qazanıldı?", 2020, "Zəfər 2020-ci ildə qazanıldı."),
			c("Topxana meşəsi hansı şəhərin yaxınlığındadır?", "Şuşanın", ["Lənkəranın", "Sumqayıtın"], "Topxana meşəsi Şuşa yaxınlığındadır.", { v: "🌲" })
		]
	},
	"hey-3-fosil": {
		practice: ({ c, m }) => [
			m("Həyati prosesi nümunə ilə birləşdir.", [
				["Qidalanma", "inək ot yeyir"],
				["Böyümə", "tumurcuq ağac olur"],
				["Çoxalma", "toyuğun cücəsi çıxır"],
				["Hərəkət", "balıq üzür"]
			], "Bu proseslər canlıları cansızlardan ayırır."),
			c("Hansı canlıdır?", "Kaktus", [
				"Daş",
				"Oyuncaq ayı",
				"Bulud"
			], "Kaktus qidalanır, böyüyür və çoxalır.", { v: "🌵" }),
			c("Küsdüm gülünə toxunanda nə baş verir?", "Yarpaqları yığılır", ["Rəngi dərhal qaralır", "Uçub gedir"], "Bitki də ətrafdakı dəyişikliyə cavab verir."),
			c("Dinozavrlar haqqında nədən öyrənirik?", "Fosillərdən", ["Köhnə fotoşəkillərdən", "Videolardan"], "Dinozavrlar yaşayanda hələ insan yox idi.", { v: "🦖" })
		],
		quiz: ({ c }) => [
			c("Fosil nədir?", "Qədim canlının qalığı və ya izi", ["Yeni əkilmiş toxum", "Rəngli plastilin"], "Fosillər keçmişdən xəbər verir.", { v: "🐚" }),
			c("Canlılar nəfəs alanda havadan nə götürür?", "Oksigen", ["Tüstü", "Toz"], "Oksigen yaşamaq üçün lazımdır."),
			c("Səhrada balıq fosili tapıldı. Bu nəyi göstərir?", "Orada nə vaxtsa su olub", ["Balıqlar qumda yaşayır", "Balığı külək gətirib"], "Balıq suda yaşayır, deməli, əvvəllər orada su var idi.", { v: "🐟" }),
			c("Robot hərəkət edir. O canlıdırmı?", "Xeyr, o böyümür və çoxalmır", ["Bəli, çünki hərəkət edir", "Bəli, çünki danışır"], "Canlıda bütün həyati proseslər olur.", { v: "🤖" }),
			c("Heyvanlara hərəkət nə üçün lazımdır?", "Qida tapmaq və təhlükədən qaçmaq üçün", ["Rəngini dəyişmək üçün", "Daşa çevrilmək üçün"], "Hərəkət onlara yaşamağa kömək edir.")
		]
	},
	"hey-3-skelet": {
		practice: ({ c, m }) => [
			m("Sümükləri qoruduğu orqanla birləşdir.", [
				["Kəllə", "beyin"],
				["Qabırğalar", "ürək və ağciyərlər"],
				["Onurğa", "onurğa beyni"]
			], "Skelet içimizdəki zərif orqanlara qalxan olur."),
			c("Skelet nədən təşkil olunub?", "Sümüklərdən", ["Əzələlərdən", "Damarlardan"], "Sümüklər birləşib skeleti yaradır.", { v: "🦴" }),
			c("Qolumuzu bükəndə nə baş verir?", "Bir əzələ yığılır, o biri boşalır", ["Sümük əyilir", "Bütün əzələlər itir"], "Əzələlər növbə ilə işləyir.", { v: "💪" }),
			c("Velosiped sürəndə başımızı nə qoruyur?", "Dəbilqə", ["Əlcək", "Eynək"], "Kəllə möhkəmdir, amma dəbilqə onu güclü zərbədən qoruyur.", { v: "🚲" })
		],
		quiz: ({ c }) => [
			c("Skelet olmasaydı, nə olardı?", "Bədən dik dura bilməzdi", ["Daha sürətli qaçardıq", "Saçımız uzanmazdı"], "Skelet bədənin dayağıdır."),
			c("Sümükləri nə hərəkət etdirir?", "Əzələlər", ["Dırnaqlar", "Saçlar"], "Əzələ yığılanda sümüyü çəkir."),
			c("Hansı orqan əzələlidir və dayanmadan işləyir?", "Ürək", ["Diş", "Kəllə"], "Ürək yığılıb boşalaraq qanı qovur.", { v: "❤️" }),
			c("Sümüklərin möhkəm olmasına nə kömək edir?", "Süd məhsulları və hərəkət", ["Çoxlu konfet", "Bütün günü uzanmaq"], "Süd, pendir və qatıqda sümüyə lazım olan kalsium var.", { v: "🥛" }),
			c("Uşaq böyüdükcə sümükləri necə dəyişir?", "Böyüyür", ["Kiçilir", "Yox olur"], "Sümüklər uzandıqca boyumuz da artır.")
		]
	},
	"hey-3-qidalanma": {
		practice: ({ c, m, n }, r) => {
			const days = r.int(3, 9);
			return [
				m("Qidanı qrupu ilə birləşdir.", [
					["Alma", "meyvə"],
					["Yerkökü", "tərəvəz"],
					["Pendir", "süd məhsulu"],
					["Makaron", "taxıl məhsulu"]
				], "Hər gün müxtəlif qruplardan yemək faydalıdır."),
				n(`Aysel dişlərini gündə 2 dəfə fırçalayır. ${days} gündə neçə dəfə fırçalayar?`, 2 * days, `2 · ${days} = ${2 * days}.`, { v: "🦷" }),
				c("Qida piramidasının ən üstündə nə var?", "Yağlı və şirin qidalar", ["Tərəvəzlər", "Taxıl məhsulları"], "Üst hissə dardır, deməli, onlardan az yeyirik."),
				c("Hansı qəlyanaltı daha faydalıdır?", "Alma və qoz", ["Çips və qazlı su", "Bir qutu konfet"], "Meyvə və qoz bədənə lazımi maddələr verir.", { v: "🍎" })
			];
		},
		quiz: ({ c }) => [
			c("Bədənimizi ən çox enerji ilə təmin edən qrup hansıdır?", "Çörək və taxıl məhsulları", ["Duz və ədviyyat", "Su və buz"], "Taxıl məhsulları bədənin yanacağıdır.", { v: "🍞" }),
			c("Süd məhsulları nə üçün vacibdir?", "Sümük və dişlər üçün", ["Dırnaqları boyamaq üçün", "Yuxunu qaçırmaq üçün"], "Onlarda kalsium var."),
			c("Dişlərin çürüməsinə nə səbəb ola bilər?", "Çox şirniyyat yemək", ["Dişləri fırçalamaq", "Su içmək"], "Şəkər dişlərə zərər verən bakteriyaları qidalandırır.", { v: "🍭" }),
			c("Dişləri nə vaxt fırçalamaq lazımdır?", "Səhər və axşam", ["Həftədə bir dəfə", "Yalnız bayramda"], "Gündə ən azı iki dəfə."),
			c("İsti havada niyə çox su içirik?", "Tərlə su itiririk", ["Su bizi ağırlaşdırır", "Yemək yeməmək üçün"], "İtirdiyimiz suyu yerinə qaytarmalıyıq.", { v: "💧" })
		]
	},
	"hey-3-qida": {
		practice: ({ c, m, n }, r) => {
			const day = r.int(2, 12), keep = r.int(5, 14);
			return [
				n(`Yoğurt mayın ${day}-də hazırlanıb və ${keep} gün yararlıdır. Son istifadə günü mayın neçəsidir?`, day + keep, `${day} + ${keep} = ${day + keep}. Bu gündən sonra onu yemirik.`, { v: "📅" }),
				m("Məhsulu saxlanma yeri ilə birləşdir.", [
					["Süd", "soyuducu"],
					["Dondurma", "dondurucu"],
					["Un", "quru, sərin rəf"]
				], "Düzgün saxlanan qida daha gec xarab olur."),
				c("Yoğurtun tarixi keçməyib, amma üstündə kif var. Nə edək?", "Yeməyək və böyüklərə deyək", ["Qarışdırıb yeyək", "Kifi götürüb qalanını yeyək"], "Kifin gözlə görünməyən hissəsi dərinə yayıla bilər."),
				c("Hansı məhsulu almaq olar?", "Qabı bütöv, vaxtı keçməmiş", ["Qapağı açıq", "Qutusu şişmiş"], "Şişmiş və açıq qablar təhlükəlidir.")
			];
		},
		quiz: ({ c }) => [
			c("Yararlılıq müddəti nəyi bildirir?", "Məhsulu nə vaxta qədər yemək olar", ["Məhsul nə qədər ağırdır", "Məhsul neçəyədir"], "Bu müddət bitəndən sonra məhsul təhlükəli ola bilər."),
			c("Qida zəhərlənməsinin əlaməti hansıdır?", "Ürəkbulanma və qarın ağrısı", ["Yaxşı əhval", "Aclıq"], "Belə olanda dərhal böyüklərə de, həkim lazımdır.", { v: "🤢" }),
			c("Qidanı yuyucu maddənin yanında niyə saxlamırıq?", "Zərərli maddə qidaya qarışa bilər", ["Qida soyuyar", "Rəngləri uyğun gəlməz"], "Kimyəvi maddələr ayrıca yerdə saxlanır.", { v: "🧴" }),
			c("Süd isti yerdə çox qalsa, nə olar?", "Turşuyar", ["Daha təzə olar", "Suya çevrilər"], "İstidə bakteriyalar tez çoxalır.", { v: "🥛" }),
			c("Günəşin altında çox qalmış plastik qabdakı suyu içmək olarmı?", "Yaxşısı budur, içməyək", ["Bəli, daha dadlıdır", "Bəli, istənilən qədər"], "İsti plastikdən suya zərərli maddələr keçə bilər.")
		]
	},
	"hey-3-xestelik": {
		practice: ({ c, m, o }) => [
			o("Əllərini necə yuyursan? Sıra ilə düz.", [
				"Əlləri islat",
				"Sabunla sürt",
				"Su ilə yaxala",
				"Dəsmalla qurula"
			], "Sabunla ən azı 20 saniyə sürtmək lazımdır."),
			m("Cümlənin davamını tap.", [
				["Asqıranda", "ağzını və burnunu ört"],
				["Hərarətin olanda", "böyüklərə de"],
				["Çöldən gələndə", "əllərini yu"]
			], "Kiçik vərdişlər böyük qoruyucudur."),
			c("Hərarəti nə ilə ölçürük?", "Termometrlə", ["Xətkeşlə", "Tərəzi ilə"], "Sağlam insanın hərarəti təxminən 36–37 dərəcə olur.", { v: "🌡️" }),
			c("Boğazın ağrıyır, halsızsan. Nə edərsən?", "Evdə böyüklərə deyərəm", ["Özüm dərman seçib içərəm", "Heç kimə deməyib qaçışaram"], "Dərmanı yalnız böyüklər, həkimin məsləhəti ilə verir.")
		],
		quiz: ({ c }) => [
			c("Mikroblar necədir?", "Gözlə görünməyəcək qədər kiçik", ["Pişik boyda", "Yalnız qışda yaşayan"], "Onları mikroskopla görmək olur.", { v: "🔬" }),
			c("Salfet yoxdursa, nəyin içinə asqırmaq düzgündür?", "Dirsəyinin", ["Ovcunun", "Dostunun kürəyinin"], "Ovcunla sonra qapıya, qələmə toxunursan, dirsəyinlə isə yox.", { v: "🤧" }),
			c("Hansı xəstəliyin əlaməti ola bilər?", "Yüksək hərarət", ["Gülmək", "Yaxşı iştaha"], "Hərarət bədənin mikroblarla mübarizəsini göstərir."),
			c("Xəstələnməmək üçün hansı vərdiş faydalıdır?", "Havaya uyğun geyinmək", ["Gecə yatmamaq", "Başqasının stəkanından içmək"], "Yuxu, qida, təmizlik və geyim bizi qoruyur."),
			c("Müalicəni kim təyin edir?", "Həkim", ["Sinif yoldaşı", "Satıcı"], "Həkim xəstəliyin səbəbini tapıb yol göstərir.")
		]
	},
	"hey-3-firlanma": {
		practice: ({ c, m, n }, r) => {
			const h = r.int(8, 15), days = r.int(2, 4);
			return [
				m("Sözü mənası ilə birləşdir.", [
					["Xəyali ox", "Yerin mərkəzindən keçən düz xətt"],
					["Sutka", "gecə və gündüz birlikdə"],
					["Gündüz", "Yerin Günəşə baxan tərəfi"]
				], "Yerin fırlanması bu üç sözlə izah olunur."),
				n(`${days} sutka neçə saatdır?`, 24 * days, `24 · ${days} = ${24 * days}.`, { v: "⏰" }),
				n(`Tokio vaxtı Bakıdan 5 saat irəlidir. Bakıda saat ${h}:00-dırsa, Tokioda saat neçədir?`, h + 5, `${h} + 5 = ${h + 5}.`, { v: "🗼" }),
				c("Fənər yandırılmış qaranlıq otaqda qlobusu fırladırıq. İşıq düşən tərəf nəyi göstərir?", "Gündüzü", ["Gecəni", "Qışı"], "Fənər Günəşin, qlobus Yerin modelidir.", { v: "🔦" })
			];
		},
		quiz: ({ c }) => [
			c("Gecə ilə gündüzün növbələşməsinin səbəbi nədir?", "Yerin öz oxu ətrafında fırlanması", ["Buludların hərəkəti", "Günəşin sönüb-yanması"], "Günəş həmişə parlayır, Yer isə fırlanır."),
			c("Yer öz oxu ətrafında bir dövrü nə qədər vaxta başa vurur?", "Təxminən 24 saata", ["Təxminən bir aya", "Təxminən bir ilə"], "Bu müddət bir sutkadır."),
			c("Səhər harada tez açılır?", "Tokioda", ["Bakıda", "Hər ikisində eyni anda"], "Tokio Bakıdan şərqdədir, Günəş orada tez doğur.", { v: "🌅" }),
			c("Yerin oxunu görmək olarmı?", "Xeyr, o xəyalidir", ["Bəli, o dəmirdəndir", "Yalnız gecə görünür"], "Ox yalnız fırlanmanı izah etmək üçün təsəvvür olunur."),
			c("Bayquş gecə ova çıxır. Bu nəyə nümunədir?", "Gecə-gündüzə uyğunlaşmağa", ["Yerin forması", "Fəsillərin adına"], "Canlılar gecə və gündüzə uyğun yaşayır.", { v: "🦉" })
		]
	},
	"hey-3-kolge": {
		practice: ({ c, m }) => [
			m("Materialı işıqla davranışı ilə birləşdir.", [
				["Təmiz şüşə", "işığı keçirir"],
				["Taxta", "işığın yolunu kəsir"],
				["Güzgü", "işığı əks etdirir"]
			], "Kölgə işığın yolu kəsiləndə yaranır."),
			c("Əlini fənərə yaxınlaşdırdın. Divardakı kölgə necə dəyişdi?", "Böyüdü", ["Kiçildi", "Rəngləndi"], "İşıq mənbəyinə yaxın əşya işığı daha çox kəsir.", { v: "🔦" }),
			c("Hansı əşyanın tünd kölgəsi olar?", "Kitabın", ["Təmiz pəncərə şüşəsinin", "Havanın"], "Kitab qeyri-şəffafdır.", { v: "📖" }),
			c("İşıq sol tərəfdən düşürsə, kölgə hansı tərəfdə olar?", "Sağda", ["Solda", "Yuxarıda"], "Kölgə işığın əks tərəfinə düşür.")
		],
		quiz: ({ c }) => [
			c("Kölgə nə vaxt yaranır?", "Əşya işığın yolunu kəsəndə", ["İşıq olmayanda", "Yalnız yağış yağanda"], "Kölgə üçün işıq və qeyri-şəffaf əşya lazımdır."),
			c("Akvariumda balığı niyə görürük?", "Şüşə və su şəffafdır", ["Balıq işıq saçır", "Şüşə qeyri-şəffafdır"], "Şəffaf material işığı keçirir.", { v: "🐠" }),
			c("Hansı qeyri-şəffafdır?", "Karton", ["Təmiz su", "Pəncərə şüşəsi"], "Karton işığı keçirmir, arxasını görmürük."),
			c("Qaranlıq otaqda kölgən niyə yoxdur?", "İşıq yoxdur", ["Otaq kiçikdir", "Sən şəffafsan"], "Kölgə üçün mütləq işıq mənbəyi olmalıdır."),
			c("Pərdəni qeyri-şəffaf parçadan niyə tikirlər?", "Günəş işığını saxlamaq üçün", ["Səs çıxarmaq üçün", "Suyu keçirmək üçün"], "Belə pərdə otağı kölgəli edir.")
		]
	},
	"hey-3-kolgeyeri": {
		practice: ({ c, m, o }) => [
			m("Vaxtı kölgə ilə birləşdir.", [
				["Səhər", "uzun, bir tərəfdə"],
				["Günorta", "ən qısa"],
				["Axşamüstü", "uzun, o biri tərəfdə"]
			], "Günəş nə qədər alçaqdadırsa, kölgə bir o qədər uzundur."),
			c("Ağacın kölgəsi niyə yerini dəyişir?", "Yer fırlanır, işıq başqa tərəfdən düşür", ["Ağac yavaş-yavaş gəzir", "Külək kölgəni aparır"], "Ağac yerindədir, Günəşə görə vəziyyəti dəyişir.", { v: "🌳" }),
			o("Günəş saatını düzəldək. Sıra ilə düz.", [
				"Dairənin ortasına çubuq bərkit",
				"Günəşli yerə qoy",
				"Hər saat kölgənin yerini işarələ"
			], "Sabah işarələrə baxıb vaxtı bilə bilərsən."),
			c("Səhər oturduğunuz kölgəlikdə bir saat sonra gün var. Səbəb nədir?", "Kölgə yerini dəyişib", ["Günəş yerə yaxınlaşıb", "Ağac kiçilib"], "Kölgə gün ərzində yerini dəyişir.", { v: "🧺" })
		],
		quiz: ({ c }) => [
			c("Kölgə nə vaxt ən qısa olur?", "Günorta", ["Səhər tezdən", "Axşamüstü"], "Günorta Günəş ən yüksəkdə olur.", { v: "☀️" }),
			c("Günəş saatında vaxtı nə göstərir?", "Çubuğun kölgəsi", ["Batareya", "Suyun səsi"], "Kölgə dairənin üstündə yerini dəyişir."),
			c("Günəş saatı nə vaxt işləmir?", "Gecə", ["Günorta", "Günəşli səhər"], "Gecə Günəş işığı yoxdur, çubuğun kölgəsi düşmür.", { v: "🌙" }),
			c("Günəş göydə alçaqdadır. Kölgən necədir?", "Uzun", ["Çox qısa", "Mavi"], "İşıq yandan düşəndə kölgə uzanır."),
			c("Səhər kölgə evin bir tərəfində idi. Axşamüstü harada olacaq?", "Əks tərəfində", ["Eyni yerdə", "Damın içində"], "İşığın gəldiyi tərəf dəyişir, kölgə də əksinə keçir.", { v: "🏠" })
		]
	},
	"hey-3-xasse": {
		practice: ({ c, m }) => [
			m("Xassəni nümunə ilə birləşdir.", [
				["Elastik", "rezin bant"],
				["Kövrək", "şüşə stəkan"],
				["Plastik xassəli", "plastilin"]
			], "Dartılır, sınır və ya yeni formada qalır: xassələr fərqlidir."),
			c("Rezin bandı dartıb buraxdın. Nə olar?", "Əvvəlki formasına qayıdar", ["Uzun qalar", "Parça-parça sınar"], "Bu xassə elastiklikdir."),
			c("Hansı əşya yerə düşəndə daha tez sınar?", "Keramik fincan", ["Metal qaşıq", "Rezin top"], "Keramika kövrəkdir.", { v: "☕" }),
			c("Mis məftili əydin və o elə qaldı. Bu hansı xassədir?", "Plastiklik", ["Kövrəklik", "Şəffaflıq"], "Plastik xassəli material yeni formasını saxlayır.")
		],
		quiz: ({ c }) => [
			c("Elastiklik nədir?", "Dartılıb yenidən əvvəlki formasına qayıtmaq", ["Zərbədən sınmaq", "Suda həll olmaq"], "Rezin elastik materialdır."),
			c("Stəkan sındı. Nə etmək lazımdır?", "Toxunmayıb böyükləri çağırmaq", ["Qırıqları əllə yığmaq", "Üstündən keçmək"], "Şüşə qırıqları çox kəsicidir."),
			c("Yağışda islanan kağız niyə yararsız olur?", "Suyu hopdurur və cırılır", ["Şüşəyə çevrilir", "Elastik olur"], "Kağız suya davamlı deyil.", { v: "📄" }),
			c("Zərbədən sınmayan, amma əyilən material hansıdır?", "Alüminium folqa", ["Şüşə", "Saxsı"], "Alüminium metaldır və plastik xassəlidir."),
			c("Rezin əşyanı oddan niyə uzaq saxlayırıq?", "İstidən əriyir və yanır", ["Oddan bərk donur", "Səs çıxarır"], "Rezin istiliyə davamsızdır.", { v: "🔥" })
		]
	},
	"hey-3-istifade": {
		practice: ({ c, m }) => [
			m("Əşyanı materialı ilə birləşdir.", [
				["Pəncərə", "şüşə"],
				["Köynək", "parça"],
				["Dəftər", "kağız"],
				["Tava", "metal"]
			], "Hər material öz işinə uyğundur."),
			c("Yağış çəkməsi üçün hansı material uyğundur?", "Rezin", ["Kağız", "Yun"], "Rezin su keçirmir və yumşaqdır.", { v: "🌧️" }),
			c("Salfet hansı xassəsinə görə masanı qurudur?", "Suyu hopdurur", ["Şəffafdır", "Bərkdir"], "Kağız salfet suyu özünə çəkir."),
			c("Boş plastik butulkanı nə edək?", "Təkrar emal qutusuna ataq", ["Çaya ataq", "Meşədə qoyaq"], "Plastik təbiətdə çox uzun müddət qalır.", { v: "♻️" })
		],
		quiz: ({ c }) => [
			c("Eynək üçün hansı xassə vacibdir?", "Şəffaflıq", ["Suyu hopdurmaq", "Tez yanmaq"], "Eynəyin arxasından görməliyik.", { v: "👓" }),
			c("Çətiri kağızdan düzəltsək, nə olar?", "Yağışda islanıb cırılar", ["Daha möhkəm olar", "Bizi isidər"], "Çətir üçün su keçirməyən material lazımdır.", { v: "☂️" }),
			c("Plastik qabın şüşə qabdan üstünlüyü nədir?", "Yüngüldür və asan sınmır", ["İstiyə daha davamlıdır", "Təbiətdə tez yox olur"], "Amma plastik istiyə davamsızdır və təbiəti çirkləndirir."),
			c("Saç bağı niyə rezindən olur?", "Elastikdir", ["Kövrəkdir", "Şəffafdır"], "Rezin dartılır, sonra yığılıb saçı saxlayır."),
			c("Tava niyə kağızdan deyil?", "Kağız odda yanır", ["Kağız ağırdır", "Kağız bərkdir"], "Bişirmək üçün istiyə davamlı metal lazımdır.", { v: "🍳" })
		]
	},
	"hey-3-istilik": {
		practice: ({ c, m, n }, r) => {
			const a = r.int(12, 18), up = r.int(3, 9);
			return [
				n(`Səhər hava ${a} °C idi. Günortaya ${up} dərəcə isindi. İndi neçə dərəcədir?`, a + up, `${a} + ${up} = ${a + up} °C.`, { v: "🌡️" }),
				m("Temperaturu uyğun halla birləşdir.", [
					["0 °C", "su donur"],
					["100 °C", "su qaynayır"],
					["36–37 °C", "sağlam insanın bədəni"]
				], "Bu ədədləri yadda saxlamaq faydalıdır."),
				c("Hansı yanacaqdır?", "Odun", ["Daş", "Su"], "Odun yananda istilik və işıq verir.", { v: "🔥" }),
				c("Kibrit tapdın. Nə edərsən?", "Böyüyə verərəm", ["Yandırıb baxaram", "Cibimdə gizlədərəm"], "Od oyuncaq deyil.")
			];
		},
		quiz: ({ c, n }, r) => {
			const hot = r.int(60, 80), drop = r.int(15, 30);
			return [
				c("Temperaturu hansı cihaz ölçür?", "Termometr", ["Tərəzi", "Saat"], "Termometr dərəcəni göstərir."),
				c("“°C” necə oxunur?", "Dərəcə Selsi", ["Santimetr", "Saniyə"], "Temperaturun vahididir."),
				n(`Çay ${hot} °C idi, soyuyanda ${drop} dərəcə azaldı. Neçə dərəcə oldu?`, hot - drop, `${hot} − ${drop} = ${hot - drop} °C.`, { v: "☕" }),
				c("Şam yananda ətrafa nə yayılır?", "İşıq və istilik", ["Yalnız soyuq", "Su"], "Yanan maddə həm işıq, həm istilik verir."),
				c("Hansı su daha istidir?", "45 °C", ["20 °C", "10 °C"], "Dərəcə böyükdürsə, su daha istidir.")
			];
		}
	},
	"hey-3-kecirme": {
		practice: ({ c, m }) => [
			m("Əşyanı uyğun izahla birləşdir.", [
				["Metal qazan", "istiliyi yeməyə ötürür"],
				["Taxta qulp", "əli yanmaqdan qoruyur"],
				["Yun şərf", "bədənin istiliyini saxlayır"]
			], "Hər işə uyğun material seçirik."),
			c("İsti çaya metal və taxta qaşıq qoyduq. Hansının sapı tez qızar?", "Metal qaşığın", ["Taxta qaşığın", "Heç birinin"], "Metal istiliyi yaxşı keçirir.", { v: "🥄" }),
			c("Soyuducudan çıxan şirəni masaya qoyduq. Bir saat sonra nə olar?", "İsinər", ["Donar", "Qaynayar"], "Otağın havası şirədən istidir, istilik şirəyə keçir.", { v: "🧃" }),
			c("Hansı material istiliyi pis keçirir?", "Taxta", ["Mis", "Dəmir"], "Mis və dəmir metaldır, istiliyi yaxşı keçirir.")
		],
		quiz: ({ c }) => [
			c("İsti və soyuq əşya uzun müddət toxunsa, nə olar?", "Temperaturları bərabərləşər", ["İsti daha da qızar", "Soyuq daha da soyuyar"], "İstilik istidən soyuğa keçir."),
			c("Qazanın özü niyə metaldan olur?", "Tez qızsın və yemək bişsin", ["Yüngül və yumşaq olsun", "Şəffaf olsun"], "Metal ocağın istiliyini yeməyə keçirir."),
			c("Qışda yun papaq niyə isti saxlayır?", "İstiliyi pis keçirir", ["Özü od kimi yanır", "Metaldandır"], "Bədənin istiliyi çölə tez çıxmır.", { v: "🧣" }),
			c("Bütün gün eyni otaqda qalan karandaş və qaşığın temperaturu necədir?", "Təxminən eynidir", ["Qaşıq qat-qat istidir", "Karandaş buz kimidir"], "Hər ikisi otağın temperaturunu alır."),
			c("Metal niyə əlimizə taxtadan soyuq gəlir?", "Əlimizin istiliyini tez aparır", ["Həmişə buzdan düzəlir", "Taxta yanır"], "Temperaturları eynidir, amma metal istiliyi tez keçirir.")
		]
	},
	"hey-3-bayram": {
		practice: ({ c, m, n, o }) => [
			m("Tapmacanı cavabı ilə birləşdir.", [
				["Yaşıl saçlı, qırmızı kəmərli", "səməni"],
				["Boyanıb döyüşdürülən", "yumurta"],
				["Üstündən atılırıq, isidir", "tonqal"]
			], "Bunların hamısı Novruz bayramındandır."),
			n("Novruzdan əvvəl neçə çərşənbə qeyd olunur?", 4, "Su, od, yel və torpaq çərşənbələri."),
			o("Çərşənbələri sıra ilə düz.", [
				"Su",
				"Od",
				"Yel",
				"Torpaq"
			], "Su, od, yel, torpaq: təbiət yavaş-yavaş oyanır."),
			c("Novruzda qapı-qapı gəzib pay yığan şən qəhrəman kimdir?", "Kosa", ["Şaxta baba", "Cırtdan"], "Kosa ilə Keçəl hamını güldürür.", { v: "🎭" })
		],
		quiz: ({ c }) => [
			c("Novruz hansı fəslin gəlişini bildirir?", "Yazın", ["Payızın", "Qışın"], "Novruzda gecə ilə gündüz təxminən bərabər olur.", { v: "🌱" }),
			c("Oruc tutulan aydan sonra hansı bayram gəlir?", "Ramazan bayramı", ["Pasxa", "Novruz"], "Ramazan ayında oruc tutanlar gün batana qədər yemir və içmir.", { v: "🌙" }),
			c("Pasxa kimlərin bayramıdır?", "Xristianların", ["Yəhudilərin", "Müsəlmanların"], "Pasxada kulic adlı şirin kökə bişirilir."),
			c("Roş ha-Şana bayramında almanı nəyə batırırlar?", "Bala", ["Duza", "Suya"], "Bu, ilin şirin keçməsi arzusudur.", { v: "🍎" }),
			c("Bayramları nə birləşdirir?", "Sevinc, barış və paylaşmaq", ["Yalnız hədiyyə almaq", "Məktəbə getməmək"], "Fərqli bayramların mənası oxşardır.")
		]
	},
	"hey-3-may28": {
		practice: ({ c, m, n }, r) => {
			const y = r.int(2026, 2030);
			return [
				n(`Cümhuriyyət 1918-ci ildə qurulub. ${y}-ci ilin 28 mayında bundan neçə il keçmiş olacaq?`, y - 1918, `${y} − 1918 = ${y - 1918}.`, { v: "🎂" }),
				m("Himnimizi və Cümhuriyyəti yaradanları tanı.", [
					["Üzeyir Hacıbəyli", "himnin musiqisi"],
					["Əhməd Cavad", "himnin sözləri"],
					["Məhəmməd Əmin Rəsulzadə", "Cümhuriyyətin qurucularından biri"]
				], "Bu insanları hörmətlə xatırlayırıq."),
				c("Müstəqil dövlət nə deməkdir?", "Qərarlarını özü verən dövlət", ["Başqa dövlətin idarə etdiyi ölkə", "Çox böyük şəhər"], "Müstəqillik azadlıq deməkdir."),
				c("Hansı üçü dövlət rəmzləridir?", "Bayraq, gerb, himn", ["Kitab, qələm, dəftər", "Dağ, çay, meşə"], "Dövlət rəmzlərinə hörmət edirik.")
			];
		},
		quiz: ({ c, n }) => [
			c("28 mayda hansı bayramı qeyd edirik?", "Müstəqillik Gününü", ["Novruzu", "Bilik Gününü"], "28 may Cümhuriyyətin qurulduğu gündür."),
			n("Azərbaycan Xalq Cümhuriyyəti neçənci ildə qurulub?", 1918, "1918-ci il mayın 28-də."),
			c("Cümhuriyyətin qurucularından biri kimdir?", "Fətəli xan Xoyski", ["Nizami Gəncəvi", "Koroğlu"], "Xoyski Cümhuriyyətin ilk hökumətinə başçılıq edib."),
			c("Bugünkü Azərbaycan Cümhuriyyətin nəyidir?", "Varisi", ["Qonşusu", "Paytaxtı"], "Varis onun işini davam etdirən deməkdir."),
			c("Himn səslənəndə necə davranırıq?", "Ayağa qalxıb hörmətlə dinləyirik", ["Oturub söhbət edirik", "Qaçıb oynayırıq"], "Himn Vətənimizin mahnısıdır.", { v: "🎵" })
		]
	},
	"hey-3-ehtiyac": {
		practice: ({ c, m, n }, r) => {
			const save = r.int(2, 5), weeks = r.int(4, 8);
			return [
				n(`Hər həftə ${save} manat yığırsan. ${weeks} həftəyə neçə manatın olar?`, save * weeks, `${save} · ${weeks} = ${save * weeks} manat.`, { v: "💰" }),
				c("Hansı ehtiyacdır?", "İçməli su", ["Yeni oyun", "Parıltılı stiker"], "Susuz yaşamaq olmaz.", { v: "💧" }),
				m("Nəyə necə qənaət edək?", [
					["Su", "kranı bağlayıram"],
					["İşıq", "çıxanda söndürürəm"],
					["Kağız", "vərəqin iki üzünə yazıram"],
					["Yemək", "yeyəcəyim qədər götürürəm"]
				], "Kiçik vərdişlər böyük qənaət edir."),
				c("Hansı israfdır?", "Yarıyazılı dəftəri atıb təzəsini almaq", ["Köhnə şəkil vərəqinin arxasına yazmaq", "Kiçilmiş paltarı başqasına vermək"], "İşə yarayan əşyanı atmaq israfdır.")
			];
		},
		quiz: ({ c }) => [
			c("Ehtiyacla istəyin fərqi nədir?", "Ehtiyac olmadan yaşamaq çətindir", ["İstək həmişə ucuz olur", "Fərqi yoxdur"], "Əvvəlcə ehtiyaclar, sonra istəklər."),
			c("Hansı istəkdir?", "İkinci oyuncaq maşın", ["Qış paltosu", "Çörək"], "Onsuz da rahat yaşaya bilərik.", { v: "🚗" }),
			c("Qənaətcil insan necədir?", "Hər şeyi qədərində işlədir", ["Heç nə yemir", "Hər şeyi iki dənə alır"], "Qənaət xəsislik deyil, ağıllı istifadədir."),
			c("Saatlarla telefonda oynamaq nəyi israf edir?", "Vaxtı", ["Kağızı", "Çörəyi"], "Vaxt da qiymətli sərvətdir.", { v: "⏰" }),
			c("Pulun az, istədiyin çoxdur. Nədən başlayarsan?", "Lazım olandan", ["Ən bahalıdan", "Reklamda görünəndən"], "Əvvəlcə ehtiyacı düşünmək ağıllı seçimdir.")
		]
	},
	"hey-3-felaket": {
		practice: ({ c, m, o }) => [
			m("Hadisəni izahı ilə birləşdir.", [
				["Külək", "havanın hərəkəti"],
				["Dolu", "göydən düşən buz dənələri"],
				["İldırım", "Yerə düşən elektrik boşalması"]
			], "Hadisəni tanısaq, özümüzü yaxşı qoruyarıq."),
			o("Çöldə tufan başladı. Sıra ilə düz.", [
				"Ağacdan uzaqlaş",
				"Yaxın binaya gir",
				"Pəncərələri bağla"
			], "Bina ən təhlükəsiz yerdir."),
			c("Tufanda harada dayanmaq olmaz?", "Tək hündür ağacın altında", ["Binanın içində", "Evin dəhlizində"], "İldırım çox vaxt hündür yerlərə düşür.", { v: "🌳" }),
			c("Əvvəl nə baş verir: işığı görürük, yoxsa gurultunu eşidirik?", "Əvvəl işığı görürük", ["Əvvəl gurultunu eşidirik", "Heç biri olmur"], "İşıq səsdən çox-çox sürətlidir.", { v: "⚡" })
		],
		quiz: ({ c }) => [
			c("Dolu yağışdan nə ilə fərqlənir?", "Buz dənələri kimi düşür", ["Həmişə isti olur", "Yerdən göyə qalxır"], "Su damlaları buludda donaraq dolu olur."),
			c("Dənizdə çimirsən və şimşək çaxdı. Nə edərsən?", "Dərhal sudan çıxaram", ["Daha dərinə üzərəm", "Suda gözləyərəm"], "Su elektriki keçirir, bu, çox təhlükəlidir.", { v: "🌊" }),
			c("Güclü külək nəyə səbəb ola bilər?", "Ağacların aşmasına", ["Gecənin gəlməsinə", "Kölgənin itməsinə"], "Ona görə küləkdə ağac və xətlərdən uzaq dururuq.", { v: "🌪️" }),
			c("Küləkdə pəncərədən niyə uzaq dururuq?", "Şüşə sına bilər", ["Mənzərə darıxdırır", "Otaq qaranlıq olar"], "Şüşə qırıqları yaralaya bilər."),
			c("Yerdə qırılmış elektrik məftili gördün. Nə edərsən?", "Uzaqlaşıb böyüklərə xəbər verərəm", ["Ayağımla kənara itələyərəm", "Əlimlə götürərəm"], "Qırılmış məftildə elektrik ola bilər. Heç vaxt yaxınlaşma!")
		]
	},
	"hey-3-ehtiyat": {
		practice: ({ c, m }) => [
			m("Təhlükəni düzgün hərəkətlə birləşdir.", [
				["Su basması", "hündür yerə qalx"],
				["Çöldə zəhərli tüstü", "pəncərələri bağla"],
				["Tikinti tozu", "maska tax"]
			], "Hər təhlükənin öz qaydası var."),
			c("Təcili çantaya nə qoyarsan?", "Su, fənər və dərman", ["Oyun lövhəsi və top", "Dondurma"], "Çantada ən vacib şeylər olmalıdır.", { v: "🎒" }),
			c("Havanı nə çirkləndirir?", "Zavodun tüstüsü", ["Ağacların yarpaqları", "Göy qurşağı"], "Tüstüdə zərərli hissəciklər olur.", { v: "🏭" }),
			c("Evdə qaz iyi gəlir. İlk növbədə nə edərsən?", "Heç nəyi yandırmadan çıxıb böyüklərə deyərəm", ["İşığı yandırıb axtararam", "Kibrit yandıraram"], "Kiçik qığılcım belə qazı alışdıra bilər.")
		],
		quiz: ({ c }) => [
			c("Hidrodinamik qəza nədir?", "Su bəndi dağılır və su ərazini basır", ["Uzun müddət yağış yağmır", "Maşın dayanır"], "Belə qəzada güclü su axını yaranır."),
			c("Su basanda hara getmək lazımdır?", "Hündür yerə", ["Zirzəmiyə", "Çayın kənarına"], "Su əvvəlcə alçaq yerlərə dolur.", { v: "⛰️" }),
			c("Zəhərli qaz çöldə yayılıbsa, pəncərəni nə edirik?", "Bağlayırıq", ["Açırıq", "Çıxarırıq"], "Bağlı pəncərə qazın içəri girməsini azaldır."),
			c("Küçədən sürətlə su axır, dizinə çatır. Keçmək olarmı?", "Xeyr, su məni apara bilər", ["Bəli, qaçaraq", "Bəli, gözüyumulu"], "Dayaz görünən axın da insanı yıxa bilər.", { v: "🌊" }),
			c("Təmiz hava kimə lazımdır?", "Bütün canlılara", ["Yalnız quşlara", "Yalnız böyüklərə"], "Ağaclar havanın təmizlənməsinə kömək edir.", { v: "🌳" })
		]
	},
	"hey-3-nisan": {
		practice: ({ c, m, o }) => [
			m("Rəngi mənası ilə birləşdir.", [
				["Sarı nişan", "ehtiyatlı ol"],
				["Qırmızı nişan", "qadağandır"],
				["Yaşıl nişan", "təhlükəsiz çıxış"]
			], "Rəng bizə uzaqdan xəbər verir."),
			o("Naməlum dəmir əşya gördün. Nə edərsən?", [
				"Dayan",
				"Toxunma",
				"Uzaqlaş",
				"Böyüklərə xəbər ver"
			], "Əşya partlaya bilər, onu heç vaxt götürmə."),
			c("Top hasarın arxasına, tikinti sahəsinə düşdü. Nə edərsən?", "Böyükdən kömək istəyərəm", ["Hasardan aşaram", "Gizlicə girərəm"], "Tikintidə yıxılmaq və zədə almaq asandır.", { v: "🏗️" }),
			c("Üstündə şimşək şəkli olan sarı üçbucaq nəyi bildirir?", "Elektrik təhlükəsi var", ["Hava yağışlıdır", "Burada lampa satılır"], "Belə qutuya və qapıya toxunma.", { v: "⚡" })
		],
		quiz: ({ c }) => [
			c("Qadağan nişanı hansı rəngdə olur?", "Qırmızı", ["Yaşıl", "Göy"], "Qırmızı rəng “olmaz” deyir.", { v: "🚫" }),
			c("Xəbərdarlıq nişanı nə deyir?", "Diqqətli ol, təhlükə var", ["Buyur, qaç", "Burada oyun var"], "Nişanı görəndə yavaşla və ətrafa bax.", { v: "⚠️" }),
			c("“MİNA” yazılmış nişan gördün. Nə edərsən?", "Yaxınlaşmaram, böyüklərə deyərəm", ["İçəri girib baxaram", "Nişanı evə apararam"], "Belə əraziyə girmək həyat üçün təhlükəlidir."),
			c("Coşqun çayın kənarında niyə qaçmırıq?", "Sürüşüb suya düşmək olar", ["Su səs salır", "Balıqlar yuxudadır"], "Yaş daşlar çox sürüşkən olur.", { v: "🌊" }),
			c("Hansı yer oyun üçün təhlükəsizdir?", "Uşaq meydançası", ["Tikinti sahəsi", "Su kanalının kənarı"], "Meydança uşaqlar üçün hazırlanıb.", { v: "⚽" })
		]
	},
	"hey-3-danisan": {
		practice: ({ c, m, o }) => [
			m("Nişanın formasını mənası ilə birləşdir.", [
				["Göy dördbucaq", "məlumat verir"],
				["Qırmızı haşiyəli dairə", "qadağan edir"],
				["Qırmızı haşiyəli üçbucaq", "xəbərdarlıq edir"]
			], "Əvvəl forma və rəngə bax, sonra şəklə."),
			o("Yolu necə keçirsən? Sıra ilə düz.", [
				"Piyada keçidində dayan",
				"Yaşıl işığı gözlə",
				"Sola və sağa bax",
				"Sakit addımlarla keç"
			], "Yaşıl yananda da maşınların dayandığına əmin ol."),
			c("Qırmızı dairənin içində velosiped var. Bu nə deməkdir?", "Velosipedlə keçmək olmaz", ["Velosiped satılır", "Velosiped dayanacağıdır"], "Qırmızı haşiyəli dairə qadağandır.", { v: "🚲" }),
			c("Avtobus dayanacağını hansı nişan göstərir?", "Göy dördbucaq", ["Qırmızı üçbucaq", "Qırmızı dairə"], "O, məlumatverici nişandır.", { v: "🚌" })
		],
		quiz: ({ c }) => [
			c("Üçbucaq nişanda qaçan uşaqlar çəkilib. Bu, sürücüyə nə deyir?", "Yavaşla, uşaqlar yola çıxa bilər", ["Sürəti artır", "Burada uşaqlar yarışır"], "Belə nişan məktəb yaxınlığında olur.", { v: "🔺" }),
			c("Dəmir yolunu harada keçmək olar?", "Yalnız xüsusi keçiddə", ["İstənilən yerdə", "Qatarın altından"], "Qatar dərhal dayana bilmir.", { v: "🚆" }),
			c("Platformada qatarı harada gözləyirik?", "Xəttin arxasında", ["Platformanın kənarında", "Relslərin üstündə"], "Kənardan uzaq dur, qatar sürətlə keçə bilər."),
			c("Piyadalar üçün qırmızı işıq yanır, maşın yoxdur. Nə edərsən?", "Yaşılı gözləyərəm", ["Tez qaçaram", "Gözümü yumub keçərəm"], "Maşın qəfil çıxa bilər.", { v: "🚦" }),
			c("Yol nişanları nə üçün lazımdır?", "Yolda hamının təhlükəsizliyi üçün", ["Küçəni bəzəmək üçün", "Yalnız sürücüləri yormaq üçün"], "Nişanlar sözsüz danışır.")
		]
	}
};
// src/content/grade-3/questions-ingilis.ts
var VOWELS = [..."aeiou"];
var CONSONANTS = [..."bcdfghklmnprstvw"];
/** The picture and the word without one letter; the child picks the letter */
function missing({ c }, r, [en, picture, az]) {
	const places = [...en].map((ch, i) => i > 0 && /[a-z]/.test(ch) ? i : -1).filter((i) => i > 0);
	const at = places[r.int(0, places.length - 1)], letter = en[at];
	return c("Hansı hərf çatışmır?", letter, r.shuffle((VOWELS.includes(letter) ? VOWELS : CONSONANTS).filter((x) => x !== letter)).slice(0, 3), `${en}: ${az}.`, {
		v: `${picture}\n${en.slice(0, at)}_${en.slice(at + 1)}`,
		say: en
	});
}
var pairs = (words) => words.map(([en, picture]) => [picture, en]);
/** Tasks made from a word list: other words and other letters each time */
var wordTasks = (words) => ({
	practice: (b, r) => {
		const w = r.shuffle(words);
		return [
			b.m("Şəkli sözlə birləşdir.", pairs(w.slice(0, 4)), "Sözləri ucadan oxu, daha yaxşı yadda qalar."),
			missing(b, r, w[0]),
			b.m("İndi bu şəkilləri sözlərlə birləşdir.", pairs(w.length >= 8 ? w.slice(4, 8) : w.slice(-4)), "Bütün cütləri tapdın!"),
			missing(b, r, w[w.length - 1])
		];
	},
	quiz: (b, r) => {
		const [first, second, third, fourth] = r.shuffle(words);
		const wrong = (not) => r.shuffle(words.filter((x) => x !== not)).slice(0, 3);
		return [
			missing(b, r, first),
			b.c("Şəkildəki sözü tap.", second[0], wrong(second).map((x) => x[0]), `${second[0]}: ${second[2]}.`, {
				v: second[1],
				big: true
			}),
			b.m("Şəkli sözlə birləşdir.", pairs(r.shuffle(words).slice(0, 4)), "Hər sözün öz şəkli var."),
			missing(b, r, third),
			b.c(`“${fourth[0]}” hansı şəkildir?`, fourth[1], wrong(fourth).map((x) => x[1]), `${fourth[0]}: ${fourth[2]}.`, { say: fourth[0] })
		];
	}
});
var ENGLISH_QUESTIONS = Object.fromEntries(WORD_LISTS.map(([id, words]) => [id, wordTasks(words)]));
// src/content/grade-3/questions-incesenet.ts
var MIX = [
	[
		"sarı",
		"göy",
		"Yaşıl"
	],
	[
		"sarı",
		"qırmızı",
		"Narıncı"
	],
	[
		"qırmızı",
		"göy",
		"Bənövşəyi"
	]
];
var mixing = ({ c }, r) => {
	const [a, b, right] = MIX[r.int(0, 2)];
	return c(`Boyaları qarışdır: ${a} + ${b} = ?`, right, MIX.map((x) => x[2]).filter((x) => x !== right), `${a} və ${b} boyadan ${right.toLocaleLowerCase("az")} alınır.`, { v: "🎨" });
};
/** What comes next in a pattern of two or three repeated figures */
var pattern = ({ c }, r) => {
	const set = r.shuffle([
		"🔴",
		"🔵",
		"🟡",
		"🟢"
	]).slice(0, 3), k = r.int(2, 3), n = k === 2 ? 5 : r.int(4, 5);
	const at = (i) => set[i % k];
	return c("Ornamenti davam etdir. Növbəti nədir?", at(n), set.filter((x) => x !== at(n)), "Əvvəlcə təkrarlanan hissəni tap. Bu, rəng ritmidir.", { v: `${Array.from({ length: n }, (_, i) => at(i)).join("")}❓` });
};
var SHADOWS = [
	["{sil_cat}", "Pişik"],
	["{sil_fish}", "Balıq"],
	["{sil_rabbit}", "Dovşan"],
	["{sil_duck}", "Ördək"],
	["{sil_elephant}", "Fil"],
	["{sil_butterfly}", "Kəpənək"]
];
var shadow = ({ c }, r) => {
	const s = r.shuffle(SHADOWS).slice(0, 4);
	return c("Bu siluet kimindir?", s[0][1], s.slice(1).map((x) => x[1]), "Siluetdə yalnız forma görünür, amma o da bəs edir.", {
		v: s[0][0],
		big: true
	});
};
var shadowPairs = ({ m }, r) => m("Silueti adı ilə birləşdir.", r.shuffle(SHADOWS).slice(0, 4).map(([v, name]) => [v, name]), "Hər canlını formasından tanıdın!");
var KNOTS = ({ n }, r) => {
	const a = r.int(4, 9), b = r.int(3, 6);
	return n(`Naxışın bir sırasında ${a} ilmə var. ${b} belə sırada neçə ilmə olar?`, a * b, `${a} · ${b} = ${a * b}.`, { v: "🧶" });
};
/** Exercises and tests of the Təsviri incəsənət lessons in incesenet.ts */
var ART_QUESTIONS = {
	"inc-3-reng": {
		practice: (b, r) => [
			mixing(b, r),
			b.m("Rəngləri qarışdır.", [
				["sarı + göy", "yaşıl"],
				["sarı + qırmızı", "narıncı"],
				["qırmızı + göy", "bənövşəyi"]
			], "İki əsas rəngdən bir qarışıq rəng alınır."),
			b.c("Hansı əsas rəngdir?", "Qırmızı", ["Yaşıl", "Narıncı"], "Əsas rənglər sarı, qırmızı və göydür."),
			b.c("Çəhrayı almaq üçün qırmızıya nə qataq?", "Ağ", ["Qara", "Göy"], "Ağ boya rəngi açır.", { v: "🌸" })
		],
		quiz: ({ c, n }) => [
			n("Neçə əsas rəng var?", 3, "Sarı, qırmızı və göy.", { v: "🎨" }),
			c("Yaşıl almaq üçün hansı rəngləri qarışdıraq?", "Sarı və göy", ["Sarı və qırmızı", "Qırmızı və göy"], "Sarı və göydən yaşıl alınır.", { v: "🟢" }),
			c("Hansı qarışıq rəngdir?", "Bənövşəyi", ["Sarı", "Göy"], "Bənövşəyi qırmızı və göydən yaranır."),
			c("Göy boyanı tündləşdirmək üçün nə qatırıq?", "Bir az qara", ["Çoxlu ağ", "Çoxlu sarı"], "Qara rəngi tündləşdirir, ağ isə açır.", { v: "🔵" }),
			c("Rəssam rəngləri ən çox nədən öyrənir?", "Təbiətdən", ["Saatdan", "Hesab maşınından"], "Çiçəklər, quşlar və səma rənglərlə doludur.", { v: "🦋" })
		]
	},
	"inc-3-agqara": {
		practice: ({ c, m }) => [
			m("Canlını rəngi ilə birləşdir.", [
				["qu quşu", "ağ"],
				["qarğa", "qara"],
				["zebr", "ağ-qara"]
			], "Təbiət bəzən hər iki rəngi yan-yana qoyur."),
			c("Hansı adətən ağ olur?", "Pambıq", ["Kömür", "Qarğa"], "Kömür və qarğa qaradır.", { v: "⬜" }),
			c("Ağ və qaranı qarışdırsaq, hansı rəng alınar?", "Boz", ["Yaşıl", "Narıncı"], "Boz rəng sakit görünür.", { v: "⬜ + ⬛" }),
			m("Rəngi əhvalla birləşdir.", [
				["ağ", "incə, yüngül"],
				["qara", "sərt, sirli"],
				["boz", "sakit"]
			], "Hər rəng rəsmə öz əhvalını gətirir.")
		],
		quiz: ({ c }) => [
			c("Hansı heyvanda ağ və qara yan-yanadır?", "Panda", ["Tülkü", "Timsah"], "Zebr və pinqvin də belədir."),
			c("Qar dənəsi hansı kağızda daha yaxşı görünər?", "Qara", ["Ağ", "Açıq mavi"], "Ağ ləkə tünd fonda seçilir.", { v: "❄️" }),
			c("Rəsmdə qara çox olanda o necə görünür?", "Sərt və sirli", ["Çox yüngül", "Şəffaf"], "Qara rəng ağırlıq yaradır.", { v: "⬛" }),
			c("Ağ kağızda ağ qu quşunu necə göstərək?", "Ətrafını tünd boyayarıq", ["Heç nə çəkmərik", "Kağızı bükərik"], "Tünd fonda ağ quş görünəcək.", { v: "🦢" }),
			c("Gecə mənzərəsi üçün hansı rəng daha çox lazımdır?", "Qara və tünd göy", ["Sarı və çəhrayı", "Açıq yaşıl"], "Gecə rənglər tündləşir.", { v: "🌃" })
		]
	},
	"inc-3-kolorit": {
		practice: ({ c, m }) => [
			c("Hansı mənzərə isti koloritdədir?", "{warm_scene}", ["{cold_scene}"], "Orada narıncı, sarı və qırmızı çoxdur."),
			m("Rəngi qrupla birləşdir.", [
				["narıncı", "isti"],
				["göy", "soyuq"],
				["ağ-qara", "rəngsiz"]
			], "İsti rənglər odu, soyuq rənglər buzu xatırladır."),
			c("Qürub çağını çəkirsən. Hansı boyalar lazımdır?", "Qırmızı və narıncı", ["Göy və bənövşəyi", "Yalnız ağ"], "Batan günəş səmanı isti rəngə boyayır.", { v: "🌇" }),
			c("Rəsmdə əsas təsvirin arxasında qalan hissə nədir?", "Fon", ["Çərçivə", "Fırça"], "Fon rəsmə dərinlik verir.", { v: "🖼️" })
		],
		quiz: ({ c }) => [
			c("Bu mənzərənin koloriti necədir?", "Soyuq", ["İsti"], "Göy və mavi rənglər çoxdur.", {
				v: "{cold_scene}",
				big: true
			}),
			c("Hansı isti rəngdir?", "Sarı", ["Göy", "Bənövşəyi"], "Sarı günəşi xatırladır."),
			c("Rəsmdəki rənglərin uyğunluğu necə adlanır?", "Kolorit", ["Siluet", "Pyedestal"], "Kolorit isti və ya soyuq ola bilər."),
			c("Qışın şaxtasını hansı rənglərlə çəkərsən?", "Göy və mavi", ["Qırmızı və narıncı", "Sarı və qəhvəyi"], "Soyuq rənglər buzu xatırladır.", { v: "❄️" }),
			c("Hansı fəsildə yarpaqlar isti rəngə boyanır?", "Payızda", ["Yazda", "Qışda"], "Yarpaqlar sarı, narıncı və qırmızı olur.", { v: "🍂" })
		]
	},
	"inc-3-kontrast": {
		practice: ({ c, m }) => [
			m("Kontrast cütləri tap.", [
				["qırmızı", "yaşıl"],
				["sarı", "bənövşəyi"],
				["göy", "narıncı"]
			], "Bu rənglər rəng dairəsində üz-üzə durur."),
			c("Dairədə göyün qarşısında hansı rəng durur?", "Narıncı", ["Yaşıl", "Bənövşəyi"], "Göy və narıncı kontrastdır.", {
				v: "{wheel}",
				big: true
			}),
			c("Hansı cütdə ton kontrastı var?", "Açıq mavi və tünd göy", ["Tünd göy və qara", "Ağ və açıq sarı"], "Ton kontrastı açıq və tünd rəngin fərqidir."),
			c("Dostunu izdihamda tez tapmaq istəyirsən. Yaşıl parkda o nə geyinsin?", "Qırmızı papaq", ["Yaşıl papaq", "Tünd yaşıl papaq"], "Yaşılın içində qırmızı dərhal seçilir.", { v: "🌳🧢🌳" })
		],
		quiz: ({ c }) => [
			c("Bir-birindən kəskin fərqlənən rənglər necə adlanır?", "Kontrast", ["Solğun", "Şəffaf"], "Kontrast “əks” deməkdir."),
			c("Qırmızı gül hansı rəngin yanında ən parlaq görünər?", "Yaşıl", ["Narıncı", "Çəhrayı"], "Qırmızı və yaşıl kontrast rənglərdir.", { v: "🌹" }),
			c("Kontrast rənglər rəng dairəsində necə yerləşir?", "Üz-üzə", ["Yan-yana", "Üst-üstə"], "Qarşı tərəfdəki rəng ən fərqli rəngdir."),
			c("Ay gecə səmasında niyə aydın görünür?", "Səma tünddür", ["Ay böyüyür", "Ay yaxınlaşır"], "Açıq Ay ilə tünd səma ton kontrastı yaradır.", { v: "🌕" }),
			c("Sarının kontrastı hansıdır?", "Bənövşəyi", ["Narıncı", "Yaşıl"], "Narıncı və yaşılın içində sarı var, ona görə yaxındırlar.", { v: "🟡" })
		]
	},
	"inc-3-ovqat": {
		practice: ({ c, m }) => [
			c("Hansı mənzərədə tufan yaxınlaşır?", "{storm_scene}", ["{happy_scene}"], "Tünd və boz rənglər həyəcan yaradır."),
			m("Havanı əhvalla birləşdir.", [
				["☀️", "şən"],
				["🌧️", "kədərli"],
				["🌪️", "həyəcanlı"]
			], "Təbiətin də əhvalı dəyişir."),
			c("Rəsmi daha gümrah etmək üçün boyalara nə qatarsan?", "Sarı", ["Qara", "Boz"], "Sarı rəsmə günəş gətirir.", { v: "🎨" }),
			c("Sakit göl kənarını hansı rənglər göstərər?", "Yumşaq mavi və yaşıl", ["Kəskin qırmızı və qara", "Yalnız qara"], "Yumşaq rənglər dinclik verir.", { v: "🏞️" })
		],
		quiz: ({ c }) => [
			c("Bu mənzərənin əhvalı necədir?", "Şən", ["Qorxulu", "Kədərli"], "Parlaq səma və günəş sevinc yaradır.", {
				v: "{happy_scene}",
				big: true
			}),
			c("Boyalara çox qara qatsaq, rəsm necə olar?", "Zəhmli", ["Gümrah", "Şəffaf"], "Tünd rənglər ağır əhval yaradır."),
			c("Yağışlı payız gününü hansı rənglərlə çəkərsən?", "Boz və qəhvəyi", ["Parlaq çəhrayı", "Parlaq sarı"], "Tutqun rənglər kədəri göstərir.", { v: "🌧️" }),
			c("Rəssam rənglərlə nəyi göstərə bilər?", "Hisslərini", ["Saatın neçə olduğunu", "Kağızın qiymətini"], "Rəngin də əhvalı var."),
			c("Eyni evi iki dəfə çəkdin: biri sarı, biri tünd boz tonda. Nə dəyişdi?", "Əhval", ["Evin ünvanı", "Otaqların sayı"], "Rəng əhvalı dəyişir.", { v: "🏠" })
		]
	},
	"inc-3-bezek": {
		practice: ({ c, o, m }) => [
			o("Zərgər necə işləyir? Sırala.", [
				"canlıya baxır",
				"rəsmini çəkir",
				"material seçir",
				"bəzəyi düzəldir"
			], "Əvvəlcə müşahidə, sonra iş."),
			m("Bəzəyi ilham verən varlıqla birləşdir.", [
				["qırmızı daşlı sırğa", "nar"],
				["xallı sancaq", "parabüzən"],
				["rəngli lələk boyunbağı", "tovuzquşu"]
			], "Zərgər fikri təbiətdən götürür."),
			c("Qədim insanlar bəzəyi nədən düzəldə bilərdi?", "Balıqqulağından", ["Plastikdən", "Batareyadan"], "Plastik o vaxt yox idi.", { v: "🐚" }),
			c("Döyüş üçün hansı dəbilqə yaxşıdır?", "Sadə və möhkəm", ["Şüşədən", "Kağızdan"], "Bəzəkli dəbilqəni mərasimdə geyinirdilər.", { v: "🛡️" })
		],
		quiz: ({ c }) => [
			c("Qiymətli metal və daşlardan bəzək düzəldən usta kimdir?", "Zərgər", ["Memar", "Bağban"], "Zərgər üzük, sırğa və boyunbağı düzəldir.", { v: "💍" }),
			c("Bəzək düzəltməzdən əvvəl nə edirlər?", "Rəsmini çəkirlər", ["Satırlar", "Qırırlar"], "Rəsm işin planıdır.", { v: "✏️" }),
			c("Bəzəkli qalxan daha çox harada lazım olurdu?", "Təntənəli mərasimdə", ["Bağda", "Mətbəxdə"], "Döyüşdə isə möhkəmlik vacib idi."),
			c("Qırmızı daşlardan nar düzəltdilər. Daşlar nəyi göstərir?", "Nar dənələrini", ["Yarpaqları", "Torpağı"], "Rəng və forma narı xatırladır."),
			c("Zərgər fikri haradan ala bilər?", "Təbiətdən", ["Yalnız mağazadan", "Heç yerdən"], "Çiçəklər, quşlar və həşəratlar hazır nümunədir.", { v: "🦋" })
		]
	},
	"inc-3-xalca": {
		practice: (b, r) => [
			b.m("Sözü mənası ilə birləşdir.", [
				["hana", "xalça dəzgahı"],
				["əriş", "uzununa ip"],
				["ilmə", "kiçik düyün"]
			], "Hanada ərişə ilmələr vurulur."),
			pattern(b, r),
			KNOTS(b, r),
			b.c("Təkrarlanan naxışlardan nə yaranır?", "Ornament", ["Portret", "Heykəl"], "Naxış ardıcıl təkrarlananda ornament olur.")
		],
		quiz: ({ c, o }) => [
			c("Lətif Kərimov kim idi?", "Xalçaçı-rəssam", ["Bəstəkar", "Kosmonavt"], "O, çoxlu xalça naxışı yaradıb."),
			c("Xalça hansı dəzgahda toxunur?", "Hanada", ["Pərgarda", "Pyedestalda"], "Hana xalça toxumaq üçün dəzgahdır."),
			c("Naxışda forma və rənglərin növbələşməsi nədir?", "Ritm", ["Fon", "Kölgə"], "Ritm həm musiqidə, həm də naxışda var."),
			c("Xalça, əsasən, nədən toxunur?", "Yun iplərdən", ["Kağızdan", "Şüşədən"], "Yun ip möhkəm və istidir."),
			o("Yeni xalça necə yaranır? Sıra ilə düz.", [
				"naxışı çəkirlər",
				"ərişi hanaya çəkirlər",
				"ilmələri vururlar",
				"xalça hazırdır"
			], "Əvvəlcə naxış düşünülür, sonra toxunur.")
		]
	},
	"inc-3-dekor": {
		practice: (b, r) => [
			b.m("Sənəti materialla birləşdir.", [
				["oyma", "ağac və daş"],
				["keramika", "gil"],
				["döymə", "metal"]
			], "Hər sənətin öz materialı var."),
			pattern(b, r),
			b.c("Hansı dekorativ-tətbiqi sənət nümunəsidir?", "Naxışlı boşqab", ["Bulud", "Dağ"], "Boşqab həm lazımlıdır, həm də bəzəklidir.", { v: "🍽️" }),
			b.c("Dekor üçün hansı iki rəng ən kontrastdır?", "Sarı və bənövşəyi", ["Sarı və narıncı", "Göy və mavi"], "Bunlar rəng dairəsində üz-üzədir.")
		],
		quiz: ({ c }) => [
			c("Bişmiş gildən düzəldilən məmulat necə adlanır?", "Keramika", ["Oyma", "Akvarel"], "Fincan və küp keramika ola bilər.", { v: "🏺" }),
			c("Oyma nədir?", "Üzərində oyulmuş naxış", ["Boya ilə çəkilmiş portret", "Hörülmüş ip"], "Oyma ağac, daş və sümük üzərində olur."),
			c("Metal üzərinə naxış vurmaq necə adlanır?", "Döymə", ["Yapma", "Hörmə"], "Usta xüsusi alətlərlə vurur."),
			c("Bu sənətin əşyaları nə ilə seçilir?", "Həm gözəl, həm lazımlıdır", ["Yalnız muzeydə olur", "Heç nəyə yaramır"], "Onlardan hər gün istifadə edirik."),
			c("Evdə dekorativ sənət nümunəsi hansıdır?", "Naxışlı pərdə", ["Kran suyu", "Pəncərədən gələn işıq"], "Parçanın üzərində dekor var.")
		]
	},
	"inc-3-qab": {
		practice: ({ c, o, m }) => [
			o("Gil küp necə yaranır?", [
				"gili yoğururlar",
				"forma verirlər",
				"sobada bişirirlər",
				"naxışlayırlar"
			], "Bişəndən sonra gil bərkiyir."),
			m("Qabı materialla birləşdir.", [
				["vaza", "şüşə"],
				["fincan", "keramika"],
				["qaşıq", "ağac"],
				["qazan", "mis"]
			], "Hər materialın öz üstünlüyü var."),
			c("Şüşəüfürən nə edir?", "Qızmar şüşəni üfürür", ["Gili yoğurur", "Ağacı yonur"], "Üfürəndə şüşə şar kimi böyüyür.", { v: "🌬️" }),
			c("Hansı qab yerə düşəndə tez qırılar?", "Şüşə", ["Ağac", "Mis"], "Şüşə kövrəkdir, ona ehtiyatla yanaşırıq.")
		],
		quiz: ({ c }) => [
			c("Gil sobada bişəndən sonra necə olur?", "Bərk", ["Maye", "Şəffaf"], "Ona görə fincana çay tökmək olur.", { v: "🔥" }),
			c("Ağacdan qaşığı necə düzəldirlər?", "Yonurlar", ["Üfürürlər", "Əridirlər"], "Yonanda artıq hissələr götürülür.", { v: "🥄" }),
			c("Vazanın formasını rəssam haradan götürə bilər?", "Laləyə baxıb", ["Heç nəyə baxmadan", "Saatın səsindən"], "Təbiətdə hazır gözəl formalar var.", { v: "🌷" }),
			c("Hansı material şəffafdır?", "Şüşə", ["Gil", "Mis"], "Şüşənin içindən baxmaq olur."),
			c("Qaynar çayı hansı stəkanla götürmək əlimizi az yandırar?", "Qulplu fincanla", ["Nazik mis qabla", "Qulpsuz şüşə ilə"], "Forma həm gözəl, həm rahat olmalıdır.", { v: "☕" })
		]
	},
	"inc-3-forma": {
		practice: ({ c, m, n }) => [
			n("Maşında neçə dairə var?", 2, "Təkərlər dairədir.", {
				v: "{shapes}",
				big: true
			}),
			m("Əşyanı fiquru ilə birləşdir.", [
				["🏀", "dairə"],
				["🍕", "üçbucaq"],
				["📺", "düzbucaqlı"]
			], "Əşyaların içində fiqurlar gizlənib."),
			c("Ev çəkmək üçün hansı fiqurlar bəs edər?", "Kvadrat və üçbucaq", ["İki dairə", "Bir ulduz"], "Kvadrat divar, üçbucaq damdır.", { v: "🏠" }),
			c("Qar adamı hansı fiqurlardan qurulur?", "Dairələrdən", ["Üçbucaqlardan", "Kvadratlardan"], "Üst-üstə iki-üç dairə çəkirik.", { v: "⛄" })
		],
		quiz: ({ c }) => [
			c("Əşyanın hissələrdən ibarət quruluşu necə adlanır?", "Konstruksiya", ["Kolorit", "Repetisiya"], "Konstruksiyanı bilsək, çəkmək asanlaşır."),
			c("Hansı sadə formadır?", "Top", ["Velosiped", "Qatar"], "Top bir formadan ibarətdir."),
			c("Pişiyin qulaqlarını hansı fiqurla başlamaq olar?", "Üçbucaqla", ["Dairə ilə", "Kvadratla"], "Sonra xətləri yumşaldırıq.", { v: "🐱" }),
			c("Çətin bir şeyi çəkməyə necə başlayaq?", "Sadə fiqurlara ayırarıq", ["Dərhal boyayarıq", "Vaz keçərik"], "Rəssamlar da belə edir.", { v: "✏️" }),
			c("Dondurma hansı iki fiqurdan qurulub?", "Dairə və üçbucaq", ["İki kvadrat", "Ulduz və kvadrat"], "Yuxarıda dairə, aşağıda üçbucaq.", { v: "🍦" })
		]
	},
	"inc-3-yaxin": {
		practice: ({ c, m, o }) => [
			c("Şəkildə hansı ağac bizə ən yaxındır?", "Ən böyük", ["Ən kiçik", "Ən solğun"], "Yaxındakı böyük və aydın görünür.", {
				v: "{near_far}",
				big: true
			}),
			m("Əşyanı necə çəkərsən?", [["yaxındakı", "böyük və aydın"], ["uzaqdakı", "kiçik və solğun"]], "Məsafə artdıqca ölçü kiçilir."),
			o("Gəmi uzaqlaşır. Necə görünür? Sırala.", [
				"böyük gəmi",
				"orta gəmi",
				"kiçik gəmi",
				"nöqtə"
			], "Uzaqlaşdıqca kiçilir."),
			c("Ev ağacın bir hissəsini örtüb. Hansı daha yaxındır?", "Ev", ["Ağac", "Eyni yerdədir"], "Yaxındakı uzaqdakını örtür.")
		],
		quiz: ({ c }) => [
			c("İki eyni evdən biri rəsmdə daha böyükdür. O haradadır?", "Yaxında", ["Uzaqda", "Göydə"], "Yaxındakı əşya daha böyük görünür.", { v: "🏠" }),
			c("Uzaq dağları hansı rənglə çəkək?", "Solğun mavi", ["Parlaq qırmızı", "Tünd qara"], "Uzaqdakı rənglər solğunlaşır.", { v: "⛰️" }),
			c("Uzaqda yerdə duran ağacı vərəqdə harada çəkirik?", "Bir az yuxarıda", ["Ən aşağıda", "Vərəqin arxasında"], "Uzaq yer üfüqə yaxındır."),
			c("Təyyarə göydə niyə balaca görünür?", "Çox uzaqdadır", ["Əslində oyuncaqdır", "Havada kiçilir"], "Onun ölçüsü dəyişmir.", { v: "✈️" }),
			c("Yaxın və uzağı düzgün çəksək, rəsm necə olar?", "Dərin və həqiqi", ["Yastı", "Boş"], "Adama elə gəlir ki, rəsmin içinə girmək olar.")
		]
	},
	"inc-3-komp": {
		practice: ({ c, m, o }) => [
			c("Hansı alma vərəqdə düzgün yerləşib?", "{place_good}", [
				"{place_small}",
				"{place_side}",
				"{place_big}"
			], "O, nə çox kiçik, nə çox böyükdür, həm də ortadadır."),
			m("Rəsmi səhvi ilə birləşdir.", [
				["{place_small}", "çox kiçikdir"],
				["{place_big}", "vərəqə sığmır"],
				["{place_side}", "küncə sürüşüb"]
			], "Belə səhvləri eskizdə görmək asandır."),
			o("Rəssam necə işləyir? Sırala.", [
				"fikirləşir",
				"eskiz çəkir",
				"böyük rəsmi çəkir",
				"boyayır"
			], "Eskiz böyük rəsmin planıdır."),
			c("Hündür zürafəni çəkirsən. Vərəqi necə tutarsan?", "Şaquli", ["Üfüqi"], "Hündür əşya üçün hündür vərəq rahatdır.", { v: "🦒" })
		],
		quiz: ({ c }) => [
			c("Rəsmin hissələrini vərəqdə düzgün yerləşdirmək nədir?", "Kompozisiya", ["Kolorit", "Keramika"], "Yaxşı kompozisiyada əsas şey dərhal görünür."),
			c("Əsərin ilk qaralaması necə adlanır?", "Eskiz", ["Ekspozisiya", "Əriş"], "Eskizi tez və yüngülcə çəkirlər.", { v: "✏️" }),
			c("Bu rəsmdə səhv nədir?", "Alma küncə sürüşüb", ["Alma qırmızıdır", "Kağız ağdır"], "Almanı ortaya çəkmək lazımdır.", {
				v: "{place_side}",
				big: true
			}),
			c("Uzun qatarı çəkmək üçün hansı vərəq rahatdır?", "Üfüqi", ["Şaquli"], "Enli əşya enli vərəqə yaxşı yerləşir.", { v: "🚂" }),
			c("Əşyaya baxa-baxa öyrənmək üçün çəkilən rəsm nədir?", "Etüd", ["Afişa", "Naxış"], "Etüd naturadan çəkilir.")
		]
	},
	"inc-3-rengkar": {
		practice: ({ c, m }) => [
			m("Boyanı xüsusiyyəti ilə birləşdir.", [["akvarel", "şəffaf, çox su"], ["quaş", "qatı, az su"]], "İkisi də su ilə işləyən boyadır."),
			c("Akvareldə buludu necə ağ saxlayaq?", "O yeri boyamarıq", ["Qara çəkərik", "Kağızı kəsərik"], "Vərəqin özü ağdır.", { v: "☁️" }),
			c("Tünd fonun üstünə ağ ulduz çəkəcəksən. Hansı boya uyğundur?", "Quaş", ["Akvarel"], "Quaş qatıdır, alt rəngi örtür.", { v: "⭐" }),
			c("Fırçanı rəng dəyişəndə nə edirik?", "Suda yuyuruq", ["Atırıq", "Kəsirik"], "Yoxsa rənglər bulanar.", { v: "🖌️" })
		],
		quiz: ({ c }) => [
			c("Boyalarla yaradılan təsviri sənət növü hansıdır?", "Rəngkarlıq", ["Qrafika", "Memarlıq"], "Rəngkarlığın əsas vasitəsi rəngdir."),
			c("Toğrul Nərimanbəyov ən çox hansı meyvəni çəkib?", "Nar", ["Banan", "Ananas"], "Nar Azərbaycanın sevilən meyvəsidir."),
			c("Akvarellə işləyəndə nə çox lazımdır?", "Su", ["Yapışqan", "Qum"], "Akvarel şəffaf, sulu boyadır.", { v: "🎨" }),
			c("Rəssamlar yağlı boya ilə çox vaxt nəyin üzərində çəkirlər?", "Kətanın", ["Suyun", "Buzun"], "Kətan çərçivəyə çəkilir.", { v: "🖼️" }),
			c("Toğrul Nərimanbəyovun rəngləri necədir?", "Parlaq və əlvan", ["Yalnız ağ-qara", "Görünməz"], "Onun rəsmləri bayram kimidir.")
		]
	},
	"inc-3-qrafika": {
		practice: ({ c, m }) => [
			m("Şəkli adı ilə birləşdir.", [
				["{line}", "xətt"],
				["{hatch}", "ştrix"],
				["{tone}", "ton"]
			], "Bunlar qrafikanın əsas vasitələridir."),
			c("Karandaşı daha bərk bassan, ton necə olar?", "Tünd", ["Açıq", "Rəngli"], "Yavaş basanda isə açıq olur.", { v: "✏️" }),
			c("Kölgəni necə tündləşdirək?", "Ştrixləri sıx çəkərik", ["Ştrixləri silərik", "Kağızı çeviririk"], "Üstünə bir qat da ştrix çəkmək olar."),
			c("Hansı qrafika aləti deyil?", "Plastilin", ["Karandaş", "Kömür"], "Plastilindən həcmli fiqur yapırıq.")
		],
		quiz: ({ c }) => [
			c("Karandaş və kömürlə çəkilən əsər necə adlanır?", "Qrafika", ["Rəngkarlıq", "Heykəltəraşlıq"], "Qrafikada xətt, ştrix və ton əsasdır."),
			c("Ştrix nədir?", "Qısa xətt", ["Boya qabı", "Şəkil çərçivəsi"], "Ştrixlər düz, maili və çarpaz ola bilər."),
			c("Əşyanın formasını nə göstərir?", "Xətt", ["Qiymət", "Səs"], "Xətt əşyanın kənarlarını çəkir.", {
				v: "{line}",
				big: true
			}),
			c("Ton necə dəyişir?", "Açıqdan tündə", ["Uzundan qısaya", "Yüngüldən ağıra"], "Bu, karandaşı necə basmağımızdan asılıdır.", {
				v: "{tone}",
				big: true
			}),
			c("İlk eskizi necə çəkmək yaxşıdır?", "Zəif xətlərlə", ["Çox bərk basaraq", "Dərhal flomasterlə"], "Zəif xətti silib düzəltmək asandır.")
		]
	},
	"inc-3-qara": {
		practice: ({ c, m }) => [
			m("Rəssamı mövzusu ilə birləşdir.", [
				["Ələkbər Rzaquliyev", "ağ-qara qədim Bakı"],
				["Toğrul Nərimanbəyov", "əlvan narlar"],
				["Lətif Kərimov", "xalça naxışları"]
			], "Hər rəssamın öz sevimli mövzusu var."),
			c("Ağ-qara rəsmdə günəşli divarı necə göstərərik?", "Ağ saxlayarıq", ["Tamam qara edərik", "Kəsib atarıq"], "Ağ yer işıqdır.", { v: "☀️" }),
			c("Bu bina hansıdır?", "Qız qalası", ["Hava limanı", "Metro"], "Ələkbər Rzaquliyev onu da çəkib.", {
				v: "{tower}",
				big: true
			}),
			c("Qala divarının kölgə tərəfini nə ilə tündləşdirək?", "Ştrixlə", ["Silgi ilə", "Su ilə"], "Sıx ştrixlər kölgə yaradır.")
		],
		quiz: ({ c }) => [
			c("Ələkbər Rzaquliyev əsasən hansı rənglərlə işləyib?", "Ağ və qara", ["Çəhrayı və mavi", "Sarı və yaşıl"], "O, qrafika ustası idi."),
			c("O, ən çox hansı şəhərin qədim həyatını çəkib?", "Bakının", ["Parisin", "Londonun"], "Köhnə küçələri və bazarları təsvir edib."),
			c("Ağ-qara rəsmdə qara ləkə çox vaxt nəyi göstərir?", "Kölgəni", ["İşığı", "Küləyi"], "Ağ yerlər isə işıqlıdır.", { v: "⬛" }),
			c("Rəng olmayanda nəyi daha yaxşı görürük?", "Forma və işığı", ["Qoxunu", "Qiyməti"], "Diqqətimiz rəngə getmir."),
			c("Karvansara nə üçün idi?", "Yolçular dincəlsin deyə", ["Gəmi düzəltmək üçün", "Kino göstərmək üçün"], "Karvanlar orada gecələyirdi.", { v: "🐪" })
		]
	},
	"inc-3-siluet": {
		practice: (b, r) => [
			shadow(b, r),
			b.o("Kağız silueti düzəlt. Sırala.", [
				"kənar xətti çək",
				"qayçı ilə kəs",
				"ağ kağıza yapışdır"
			], "Qayçı ilə ehtiyatlı ol."),
			shadowPairs(b, r),
			b.c("Kölgə teatrı üçün nə lazımdır?", "İşıq və divar", ["Su və sabun", "Çəkic və mismar"], "Əlin işığın qabağını kəsir və kölgə yaranır.", { v: "🔦" })
		],
		quiz: (b, r) => [
			shadow(b, r),
			b.c("Siluetdə nə görünmür?", "Göz və naxışlar", ["Forma", "Kənar xətt"], "Siluet bir rəngdədir."),
			b.c("Qara silueti hansı kağıza yapışdıraq?", "Ağ", ["Qara", "Tünd göy"], "Ağ fonda qara aydın görünür."),
			b.c("İnsan üzünün silueti hansı tərəfdən yaxşı tanınır?", "Yandan", ["Arxadan", "Yuxarıdan"], "Yandan burun və çənə görünür.", { v: "👤" }),
			b.c("Siluet nəyə oxşayır?", "Kölgəyə", ["Göy qurşağına", "Güzgüyə"], "Kölgənin də yalnız forması var.")
		]
	},
	"inc-3-illustr": {
		practice: ({ c, m }) => [
			m("Sözü mənası ilə birləşdir.", [
				["illüstrasiya", "kitabdakı şəkil"],
				["miniatür", "əlyazmada kiçik rəsm"],
				["üz qabığı", "kitabın “geyimi”"]
			], "Bunların hamısı kitabı bəzəyir."),
			c("“Şəngülüm, Şüngülüm, Məngülüm” nağılına hansı şəkil uyğundur?", "🐐🐺", ["🚀🌙", "🐳🌊"], "Nağılda keçi, balaları və canavar var.", { v: "📖" }),
			c("Kitabın üz qabığında nə mütləq olmalıdır?", "Kitabın adı", ["Oxucunun adı", "Hava proqnozu"], "Addan kitabın nə haqda olduğu bilinir.", { v: "📕" }),
			c("Dərslikdəki şəkil necə olmalıdır?", "Sadə və aydın", ["Qarışıq və görünməz", "Mövzuya aid olmayan"], "O, dərsi başa düşməyə kömək edir.")
		],
		quiz: ({ c }) => [
			c("Kitaba şəkil çəkən sənətkar kimdir?", "Rəssam-illüstrator", ["Dirijor", "Misgər"], "O, əvvəlcə kitabı oxuyur."),
			c("Nizami Gəncəvinin tanınmış obrazını kim çəkib?", "Qəzənfər Xalıqov", ["Lətif Kərimov", "Üzeyir Hacıbəyli"], "O, kitab qrafikası ustası idi."),
			c("Qədim kitablardakı kiçik, incə rəngli rəsmlər necə adlanır?", "Miniatür", ["Siluet", "Maket"], "Azərbaycan miniatürləri məşhurdur."),
			c("İllüstrasiya bizə nədə kömək edir?", "Hadisəni təsəvvür etməkdə", ["Kitabı itirməkdə", "Hərfləri silməkdə"], "Şəkil sözü canlandırır.", { v: "📖" }),
			c("İllüstrator işə nədən başlayır?", "Mətni oxumaqdan", ["Kitabı satmaqdan", "Vərəqləri cırmaqdan"], "Nə baş verdiyini bilmədən çəkmək olmaz.")
		]
	},
	"inc-3-portret": {
		practice: ({ c, m, o }) => [
			m("Əşyadan peşəni tap.", [
				["🎨", "rəssam"],
				["🍳", "aşpaz"],
				["🚀", "kosmonavt"],
				["💉", "həkim"]
			], "Portretdəki əşyalar insan haqqında danışır."),
			o("Üzü yuxarıdan aşağı düz.", [
				"qaşlar",
				"gözlər",
				"burun",
				"ağız",
				"çənə"
			], "Gözlər üzün ortasındadır."),
			c("Hansı portretdir?", "Nənənin üzü", ["Dağ və çay", "Vazada güllər"], "Portretdə insan təsvir olunur."),
			c("Gözləri üzün harasında çəkirik?", "Ortasında", ["Ən yuxarıda", "Çənədə"], "Alın və saç üçün də yer lazımdır.", { v: "👀" })
		],
		quiz: ({ c }) => [
			c("İnsanı təsvir edən əsər necə adlanır?", "Portret", ["Natürmort", "Mənzərə"], "Portret insanın xarakterini də göstərir."),
			c("Portretdəki geyim və əşyalar nə üçündür?", "İnsanın kim olduğunu göstərir", ["Boş yeri doldurur", "Rəsmi ağırlaşdırır"], "Rəssam onları diqqətlə seçir."),
			c("Şən insanın ağzını necə çəkərsən?", "Uclarını yuxarı", ["Uclarını aşağı", "Heç çəkmərəm"], "Təbəssüm üzü dəyişir.", { v: "😊" }),
			c("Özünü çəkmək üçün nə lazımdır?", "Güzgü", ["Xəritə", "Termometr"], "Özünü çəkən rəssam avtoportret yaradır."),
			c("Yaxşı portret nəyi göstərir?", "Xarakteri", ["Telefon nömrəsini", "Evin ünvanını"], "Baxanda insanı hiss edirik.")
		]
	},
	"inc-3-meiset": {
		practice: ({ c, m }) => [
			m("Rəsmi növü ilə birləşdir.", [
				["ailə çay içir", "məişət"],
				["qarlı dağlar", "mənzərə"],
				["babanın üzü", "portret"],
				["mis səhəng və nar", "natürmort"]
			], "Rəsmin mövzusu onun növünü göstərir."),
			c("Hansı məişət mövzusudur?", "Ana çörək bişirir", ["Ay və ulduzlar", "Boş dəniz"], "Məişət rəsmi gündəlik həyatı göstərir.", { v: "🍞" }),
			c("Rəsmdə iki uşaq qartopu oynayır. Süjet nədir?", "Qartopu oyunu", ["Ağ boya", "Rəssamın adı"], "Süjet rəsmdə baş verən hadisədir.", { v: "❄️" }),
			c("Süjetli rəsm hansı suala cavab verir?", "Nə baş verir?", ["Saat neçədir?", "Neçəyədir?"], "Baxanda hadisəni başa düşürük.")
		],
		quiz: ({ c }) => [
			c("Gündəlik həyatı göstərən əsərlər necə adlanır?", "Məişət mövzulu", ["Kosmik", "Boş"], "Adi günlər də maraqlıdır."),
			c("Rəsmdə baş verən hadisə necə adlanır?", "Süjet", ["Fon", "Ton"], "Süjet kiçik hekayədir."),
			c("Süjetli rəsm portretdən nə ilə fərqlənir?", "Orada hadisə var", ["Orada insan olmur", "O həmişə ağ-qaradır"], "Portretdə əsas insanın özüdür."),
			c("Köhnə məişət rəsmindən nə öyrənirik?", "Əvvəllər necə yaşadıqlarını", ["Sabahkı havanı", "Vurma cədvəlini"], "Geyim, qab və evlər keçmişi göstərir.", { v: "🏺" }),
			c("Çayçı, bağban və balıqçı şəkli hansı mövzuya aiddir?", "Məişətə", ["Natürmorta", "Ornamentə"], "Rəssam insanları iş başında göstərir.")
		]
	},
	"inc-3-mis": {
		practice: ({ c, m, o, n }, r) => {
			const a = r.int(3, 6), b = r.int(2, 5);
			return [
				m("Mis qabı işi ilə birləşdir.", [
					["səhəng", "su gətirmək"],
					["sərnic", "süd sağmaq"],
					["qazan", "yemək bişirmək"]
				], "Əvvəllər hər evdə mis qab olardı."),
				o("Natürmortu necə çəkirik? Sırala.", [
					"yerini işarələyirik",
					"formanı çəkirik",
					"boyayırıq",
					"parıltını qoyuruq"
				], "Əvvəl ümumi, sonra xırda hissələr."),
				n(`Rəfdə ${a} mis kasa və ${b} səhəng var. Cəmi neçə qab var?`, a + b, `${a} + ${b} = ${a + b}.`, {
					v: "{jug}",
					big: true
				}),
				c("Mis qabın parıldadığını necə göstərək?", "Açıq ləkə qoyarıq", ["Qara boyayarıq", "Silərik"], "Açıq ləkə işığın əks olunduğu yerdir.", { v: "✨" })
			];
		},
		quiz: ({ c }) => [
			c("Əşya və meyvələrin təsviri necə adlanır?", "Natürmort", ["Portret", "Siluet"], "Bu söz “cansız təbiət” deməkdir.", {
				v: "{still}",
				big: true
			}),
			c("Mis qab düzəldən usta kimdir?", "Misgər", ["Dülgər", "Bərbər"], "Lahıc misgərləri ilə məşhurdur."),
			c("Misə forma vermək üçün əvvəlcə nə edirlər?", "Qızdırırlar", ["Dondururlar", "Suda isladırlar"], "Qızanda metal yumşalır.", { v: "🔥" }),
			c("Hansı natürmort üçün uyğundur?", "Nar və səhəng", ["Qaçan at", "Üzən balıq"], "Natürmortda hərəkətsiz əşyalar olur."),
			c("Bayram əhvallı natürmort üçün hansı rənglər seçilər?", "Əlvan", ["Yalnız boz", "Yalnız qara"], "Rənglər rəsmin əhvalını yaradır.")
		]
	},
	"inc-3-seher": {
		practice: ({ c, m }) => [
			c("Bu hansı abidədir?", "Qız qalası", ["Eyfel qülləsi", "Filarmoniya"], "Qız qalası Bakının rəmzidir.", {
				v: "{tower}",
				big: true
			}),
			m("Kim nə yaradır?", [
				["memar", "bina"],
				["heykəltəraş", "heykəl"],
				["xalçaçı", "xalça"]
			], "Hər sənətkarın öz işi var."),
			c("Şirvanşahlar sarayı Bakının hansı yerindədir?", "İçərişəhərdə", ["Hava limanında", "Dənizin ortasında"], "Qız qalası da oradadır.", { v: "🏰" }),
			c("Qalanın divarında eyni çıxıntılar təkrarlanır. Bu nə yaradır?", "Ritm", ["Səs", "Kölgə teatrı"], "Naxışda olduğu kimi, binada da ritm var.")
		],
		quiz: ({ c }) => [
			c("Paytaxtımızın rəmzi sayılan qala hansıdır?", "Qız qalası", ["Əlincə qalası", "Gülüstan qalası"], "Qız qalası Bakıdadır."),
			c("Binanın görünüşünü kim düşünür?", "Memar", ["Dirijor", "Bağban"], "Memar binanın planını çəkir.", { v: "📐" }),
			c("İçərişəhərə girən qoşa qapının adı nədir?", "Qoşa qala qapısı", ["Bulvar qapısı", "Muzey qapısı"], "Onun üstündə heyvan fiqurları var."),
			c("Köhnə binaları niyə qoruyuruq?", "Tariximizi göstərirlər", ["Çox balacadırlar", "Heç kim baxmır"], "Onlar bizə keçmişdən danışır."),
			c("Azərbaycanın paytaxtı hansı şəhərdir?", "Bakı", ["Gəncə", "Şəki"], "Memarlıq incilərinin çoxu Bakıdadır.", { v: "🏙️" })
		]
	},
	"inc-3-teatr": {
		practice: ({ c, m, o }) => [
			m("Sözü mənası ilə birləşdir.", [
				["dekorasiya", "səhnənin bəzəyi"],
				["maket", "kiçik nümunə"],
				["kostyum", "aktyorun geyimi"]
			], "Teatr rəssamı bunların hamısını düşünür."),
			c("Bu kukla necə hərəkət edir?", "İplə", ["Batareya ilə", "Küləklə"], "Belə kuklaya marionet deyilir.", {
				v: "{puppet}",
				big: true
			}),
			o("Əlcək kuklanı düzəlt. Sırala.", [
				"kuklanı kağızda çək",
				"parçanı kəs",
				"tik və bəzə",
				"ələ geyinib oynat"
			], "Əvvəlcə plan, sonra iş."),
			c("“Qırmızıpapaq” tamaşasına hansı dekorasiya lazımdır?", "Meşə", ["Kosmos", "Səhra"], "Qız meşədən keçib nənəsinə gedir.", { v: "🌲" })
		],
		quiz: ({ c }) => [
			c("Səhnədəki saray və ağaclar necə adlanır?", "Dekorasiya", ["Eksponat", "Afişa"], "Dekorasiya hadisənin yerini göstərir.", { v: "🎭" }),
			c("Ələ geyilən kukla hansıdır?", "Əlcək kukla", ["Marionet", "Heykəl"], "Onu barmaqlarla oynadırlar."),
			c("Tahir Salahov hansı opera üçün eskiz çəkib?", "“Koroğlu”", ["“Şelkunçik”", "“Qırmızıpapaq”"], "Koroğlu xalq qəhrəmanıdır."),
			c("Maket nə üçündür?", "Səhnəni əvvəlcədən görmək üçün", ["Bilet satmaq üçün", "Zalı süpürmək üçün"], "Kiçik nümunədə səhvi düzəltmək asandır."),
			c("Teatrda işıqlar sönür, pərdə açılır. Nə başlayır?", "Tamaşa", ["Dərs", "Yarış"], "Sakit oturub baxırıq.", { v: "🎭" })
		]
	},
	"inc-3-fener": {
		practice: (b, r) => [
			b.m("Fənəri oxşadığı şeylə birləşdir.", [
				["zəng formalı", "🔔"],
				["damcı formalı", "💧"],
				["çiçək formalı", "🌷"],
				["ulduz formalı", "⭐"]
			], "Fənərin forması çox vaxt təbiətdən gəlir."),
			b.c("Fənər harada asıla bilər?", "Divarda", ["Buludda", "Suyun altında"], "Fənər dirəkdə, divarda və körpüdə olur.", {
				v: "{lantern}",
				big: true
			}),
			pattern(b, r),
			b.c("Fənərin işığını rəsmdə necə göstərək?", "Ətrafını açıq sarı edərik", ["Ətrafını qaraldarıq", "Fənəri silərik"], "Tünd gecədə sarı işıq parlaq görünər.", { v: "🌃" })
		],
		quiz: ({ c }) => [
			c("Fənərlər nə vaxt yanır?", "Axşam", ["Günorta", "Səhər günəşli olanda"], "Onlar qaranlıqda yolu işıqlandırır.", { v: "🌙" }),
			c("Gündüz fənər nəyə xidmət edir?", "Küçəni bəzəyir", ["Küçəni süpürür", "Mahnı oxuyur"], "Gözəl fənər sənət əsəridir."),
			c("Fənərin formasını kim düşünür?", "Sənətkar", ["Sürücü", "Həkim"], "Dizayner əvvəlcə onun rəsmini çəkir."),
			c("Laləyə oxşayan fənərin forması haradan götürülüb?", "Təbiətdən", ["Hesab kitabından", "Televizordan"], "İnsan təbiətdən öyrənir.", { v: "🌷" }),
			c("Körpüdəki fənər niyə vacibdir?", "Yolu göstərir", ["Suyu qızdırır", "Balıq tutur"], "Həm də körpünü yaraşıqlı edir.", { v: "🌉" })
		]
	},
	"inc-3-heykel": {
		practice: ({ c, m }) => [
			c("Heykəlin narıncı hissəsi necə adlanır?", "Pyedestal", ["Hana", "Eskiz"], "Heykəl pyedestalın üstündə durur.", {
				v: "{statue}",
				big: true
			}),
			m("Materialı xüsusiyyəti ilə birləşdir.", [
				["gil", "yumşaq, əllə yapılır"],
				["mərmər", "bərk daş"],
				["tunc", "metal qarışığı"]
			], "Küçədəki heykəllər möhkəm materialdan olur."),
			c("Heykələ necə baxmaq yaxşıdır?", "Hər tərəfdən", ["Yalnız öndən", "Gözüyumulu"], "O, həcmlidir, arxası da var.", { v: "👀" }),
			c("Plastilindən it yapırsan. Yıxılmasın deyə nə edərsən?", "Ayaqlarını yoğun edərəm", ["Başını çox böyüdərəm", "Bir ayaq qoyaram"], "Heykəl möhkəm durmalıdır.", { v: "🐕" })
		],
		quiz: ({ c }) => [
			c("Tarixi şəxsə həsr olunan heykəl nədir?", "Abidə", ["Fənər", "Natürmort"], "Abidə tarixi şəxsi xatırladır."),
			c("Heykəl şəkildən nə ilə fərqlənir?", "Həcmlidir", ["Həmişə yaşıldır", "Yalnız kağızda olur"], "Heykələ hər tərəfdən baxmaq olar.", { v: "🗿" }),
			c("Heykəl yaradan sənətkar kimdir?", "Heykəltəraş", ["Bəstəkar", "Dərzi"], "Fuad Əbdürrəhmanov məşhur heykəltəraşdır."),
			c("Küçə heykəli üçün hansı material uyğun deyil?", "Kağız", ["Tunc", "Qranit"], "Yağış kağızı korlayar.", { v: "🌧️" }),
			c("Bakıdakı Nizami heykəlinin müəllifi kimdir?", "Fuad Əbdürrəhmanov", ["Toğrul Nərimanbəyov", "Rauf Hacıyev"], "Toğrul Nərimanbəyov rəssam, Rauf Hacıyev bəstəkardır.")
		]
	},
	"inc-3-park": {
		practice: ({ c, m, o }) => [
			o("Yeni park necə yaranır? Sırala.", [
				"planını çəkirlər",
				"yolları salırlar",
				"ağac əkirlər",
				"uşaqlar oynayır"
			], "Əvvəlcə hər şey kağızda düşünülür."),
			m("Parkın hissəsini işi ilə birləşdir.", [
				["cığır", "gəzmək"],
				["oturacaq", "dincəlmək"],
				["fəvvarə", "sərinlik vermək"]
			], "Parkda hər şey insan üçündür."),
			c("Bağban koldan nə düzəldə bilər?", "Yaşıl şar", ["Metal körpü", "Şüşə vaza"], "Kolu qayçılayıb forma verirlər.", { v: "✂️🌳" }),
			c("Şəkildə göy hissə nədir?", "Fəvvarə", ["Cığır", "Ağac"], "Su yuxarı qalxıb aşağı tökülür.", {
				v: "{park}",
				big: true
			})
		],
		quiz: ({ c }) => [
			c("Park meşədən nə ilə fərqlənir?", "Onu insan yaradır", ["Orada ağac olmur", "O həmişə qaranlıqdır"], "Parkın planını əvvəlcədən çəkirlər.", { v: "🌳" }),
			c("Dənizkənarı bulvar hansı dənizin sahilindədir?", "Xəzərin", ["Qara dənizin", "Aralıq dənizinin"], "Bakı Xəzər sahilindədir.", { v: "🌊" }),
			c("Park şəhərə nə verir?", "Təmiz hava və istirahət", ["Tıxac", "Səs-küy"], "Ağaclar havanı təmizləyir."),
			c("Parkda zibili hara atırıq?", "Zibil qutusuna", ["Çəmənliyə", "Fəvvarəyə"], "Təmiz park hamını sevindirir.", { v: "🗑️" }),
			c("Kolları niyə qayçılayırlar?", "Gözəl forma vermək üçün", ["Qurusun deyə", "Quşlar gəlməsin deyə"], "Bu, yaşıl heykəltəraşlıqdır.")
		]
	},
	"inc-3-muzey": {
		practice: ({ c, m }) => [
			m("Sözü mənası ilə birləşdir.", [
				["eksponat", "göstərilən əşya"],
				["ekspozisiya", "əşyaların düzülüşü"],
				["muzey", "dəyərli əşyalar evi"]
			], "Bu üç sözü muzeydə eşidəcəksən."),
			m("Əşyanı muzeyi ilə birləşdir.", [
				["qədim xalça", "Xalça Muzeyi"],
				["rəsm əsəri", "İncəsənət Muzeyi"],
				["köhnə gəlincik", "Oyuncaq muzeyi"]
			], "Hər muzeyin öz mövzusu var."),
			c("Eksponata toxunmaq olar?", "Xeyr", ["Bəli", "Yalnız bir dəfə"], "Toxunsaq, nadir əşyalar korlana bilər.", { v: "🖐️" }),
			c("Evdə kiçik muzey qurursan. Rəfdə nə yazarsan?", "Hər əşyanın adını", ["Vurma cədvəlini", "Heç nə"], "Qonaq nəyə baxdığını biləcək.", { v: "🧸" })
		],
		quiz: ({ c }) => [
			c("Muzeydə göstərilən əşyaya nə deyilir?", "Eksponat", ["Refren", "Trafaret"], "Eksponatlar muzeydə qorunur."),
			c("Muzeydə necə davranırıq?", "Sakit danışırıq", ["Qaçırıq", "Bərkdən mahnı oxuyuruq"], "Belə davransaq, hamı əsərlərə rahat baxar."),
			c("Xalça Muzeyinin binası nəyə oxşayır?", "Bükülmüş xalçaya", ["Gəmiyə", "Topa"], "Bina Bakıda, bulvardadır.", { v: "🏛️" }),
			c("Muzey əşyaları niyə saxlayır?", "Gələcək nəsillər də görsün", ["Heç kim görməsin", "Yer tutsun"], "Onlar tariximizi qoruyur."),
			c("Rəsm və heykəllərə baxmaq üçün hansı muzeyə gedərsən?", "İncəsənət Muzeyinə", ["Fənər muzeyinə", "Qab-qacaq muzeyinə"], "Orada rəssam və heykəltəraşların əsərləri var.", { v: "🖼️" })
		]
	}
};
// src/content/grade-3/questions-musiqi.ts
var pick = (r, list) => list[r.int(0, list.length - 1)];
var claps = ({ c }, r) => {
	const k = r.int(3, 6);
	return c("Dinlə və say: neçə zərb səsləndi?", k, [
		k - 1,
		k + 1,
		k + 2
	], `${k} zərb səsləndi. Bir də dinləyib barmaqla saya bilərsən.`, {
		v: "👂 🥁",
		tune: `90: ${Array(k).fill("k").join(" ")}`
	});
};
var way = ({ c }, r) => {
	const up = pick(r, [true, false]);
	return c("Dinlə: melodiya hansı tərəfə gedir?", up ? "Yuxarı qalxır" : "Aşağı enir", [up ? "Aşağı enir" : "Yuxarı qalxır", "Yerində qalır"], up ? "Səslər getdikcə yuxarı oldu." : "Səslər getdikcə aşağı oldu.", {
		v: "👂 ↗️ ➡️ ↘️",
		tune: up ? TUNES.up : TUNES.down
	});
};
var register = ({ c }, r) => {
	const low = pick(r, [true, false]);
	return c("Dinlə: bu səslər kimə yaraşır?", low ? "Ayıya" : "Sərçəyə", [low ? "Sərçəyə" : "Ayıya"], low ? "Səslər aşağı və ağırdır, iri ayını xatırladır." : "Səslər yuxarı və cəlddir, balaca sərçəni xatırladır.", {
		v: "👂 🐻 🐦",
		tune: low ? TUNES.low : TUNES.high
	});
};
var marchOrDance = ({ c }, r) => {
	const march = pick(r, [true, false]);
	return c("Dinlə: bu ritmdə nə etmək istəyirsən?", march ? "Addımlamaq" : "Rəqs etmək", [march ? "Rəqs etmək" : "Addımlamaq"], march ? "Zərblər “bir, iki, bir, iki” gedir, bu, marşdır." : "Hər güclü zərbdən sonra iki yüngül zərb gəlir, bu, oynaq rəqs ritmidir.", {
		v: "👂 🥾 💃",
		tune: march ? "100: k t k t k t k t k*2" : TUNES.dance
	});
};
var lad = ({ c }, r) => {
	const major = pick(r, [true, false]);
	return c("Dinlə: bu melodiya hansı laddadır?", major ? "Major" : "Minor", [major ? "Minor" : "Major"], major ? "Melodiya işıqlı və şəndir." : "Melodiya qəmli və fikirlidir.", {
		v: "👂 😊 😔",
		tune: major ? "metal 120: c e g c5 g e c*2" : "metal 100: c eb g c5 g eb c*2"
	});
};
var form = ({ c }, r) => {
	const right = pick(r, [
		"A-B",
		"A-B-A",
		"A-B-A-C-A"
	]);
	const tune = {
		"A-B": FORMS.AB,
		"A-B-A": FORMS.ABA,
		"A-B-A-C-A": FORMS.ABACA
	}[right];
	return c("Dinlə: bu hansı formadır?", right, [
		"A-B",
		"A-B-A",
		"A-B-A-C-A"
	].filter((x) => x !== right), "Hissələrin arasında qısa sükut var. Eyni melodiya qayıdanda yenə A deyirik.", {
		v: "👂 A B C",
		tune
	});
};
var whichRegister = ({ c }, r) => {
	const f = pick(r, [true, false]);
	return c("Dinlə: ikinci dəfə melodiya necə çalındı?", f ? "Yuxarı registrdə" : "Aşağı registrdə", [f ? "Aşağı registrdə" : "Yuxarı registrdə", "Eyni yerdə"], f ? "İkinci dəfə səslər zil oldu." : "İkinci dəfə səslər bəm oldu.", {
		v: "👂 1 → 2",
		tune: `nefes 110: c d e c - - ${f ? "c6 d6 e6 c6" : "c3 d3 e3 c3"}`
	});
};
var speed = ({ c }, r) => {
	const fast = pick(r, [true, false]);
	const m = "c e g e c e g e c", n = (x) => m.split(" ").map((w) => `${w}*${x}`).join(" ");
	return c("Dinlə: ikinci dəfə temp necə dəyişdi?", fast ? "Tezləşdi" : "Yavaşladı", [fast ? "Yavaşladı" : "Tezləşdi", "Dəyişmədi"], fast ? "Eyni melodiya daha cəld çalındı." : "Eyni melodiya daha asta çalındı.", {
		v: "👂 🐢 🐇",
		tune: `metal 160: ${n(fast ? "1.6" : ".7")} - - ${n(fast ? ".6" : "1.8")}`
	});
};
var interval = ({ c }, r) => {
	const i = r.int(0, 2), names = [
		"Prima",
		"Sekunda",
		"Tersiya"
	], notes = [
		"do",
		"re",
		"mi"
	];
	return c(`Metallofonda “do” və “${notes[i]}” çaldıq. Bu hansı intervaldır?`, names[i], names.filter((_, k) => k !== i), [
		"Eyni səs iki dəfə çalınıb.",
		"Do və re qonşu səslərdir.",
		"Do ilə mi arasında bir səs ötürülüb."
	][i], {
		v: `do → ${notes[i]}`,
		tune: `metal 80: c ${[
			"c",
			"d",
			"e"
		][i]}*2`
	});
};
/** Exercises and tests of the Musiqi lessons in musiqi.ts */
var MUSIC_QUESTIONS = {
	"mus-3-sulh": {
		practice: ({ c, m, o, n }) => [
			n("Beynəlxalq Sülh Günü sentyabrın neçəsidir?", 21, "Hər il 21 sentyabr Sülh Günüdür.", { v: "🕊️" }),
			m("Sözü mənası ilə birləşdir.", [
				["sülh", "dinclik və dostluq"],
				["carçı", "xəbər çatdıran"],
				["bəstəkar", "musiqi yazan"]
			], "Sülhün carçıları sülh xəbərini hamıya çatdırır."),
			o("Mahnının təqdimatını sıraya düz.", [
				"mahnının adı",
				"müəllifləri",
				"əhvalı",
				"mənim fikrim"
			], "Əvvəlcə mahnını tanıdırıq, sonra fikrimizi deyirik."),
			c("Sülh haqqında mahnıya hansı şəkil uyğundur?", "🕊️", ["🧹", "🚜"], "Göyərçin sülhün simvoludur.")
		],
		quiz: ({ c }) => [
			c("Sülhün simvolu hansı quşdur?", "Göyərçin", ["Qartal", "Bayquş"], "Ağ göyərçin sülh deməkdir."),
			c("“Qoy həmişə günəş olsun!” mahnısı nəyi arzulayır?", "Sülhü", ["Qarı", "Dondurmanı"], "Uşaq istəyir ki, hamı dinc yaşasın.", { v: "☀️" }),
			c("Carçı kimdir?", "Xəbəri hamıya çatdıran adam", ["Musiqi aləti düzəldən adam", "Bilet yoxlayan adam"], "Carçı xəbəri ucadan elan edərdi."),
			c("Mahnını təqdim edəndə birinci nə deyirik?", "Mahnının adını", ["Səsimizin gücünü", "Zalın rəngini"], "Dinləyici əvvəlcə hansı mahnıdan danışdığını bilməlidir."),
			c("Sülh Günü hansı aydadır?", "Sentyabrda", ["Fevralda", "İyulda"], "21 sentyabrda.", { v: "📅" })
		]
	},
	"mus-3-muellim": {
		practice: (b) => [
			b.n("Müəllimlər Günü oktyabrın neçəsidir?", 5, "5 oktyabr Beynəlxalq Müəllimlər Günüdür.", { v: "💐" }),
			b.c("Dinlə: ölçü “bir, iki, bir, iki” gedir. Neçə dəfə “bir” deyildi?", 4, [
				2,
				3,
				6
			], "Güclü zərb dörd dəfə səsləndi.", {
				v: "👂 ↓ ↑",
				tune: "80: k t k t k t k t"
			}),
			b.m("Xarakteri izahı ilə birləşdir.", [
				["şən", "gülmək istəyirsən"],
				["lirik", "incə və mehriban"],
				["təntənəli", "bayram kimi əzəmətli"]
			], "Mahnının xarakteri onun yaratdığı hissdir."),
			b.c("İki vuruşlu ölçüdə “iki” deyəndə dirijorun əli hara gedir?", "Yuxarı", ["Aşağı", "Arxaya"], "“Bir”də aşağı, “iki”də yuxarı.", { v: "↓ ↑" })
		],
		quiz: ({ c }) => [
			c("Dirijor nə edir?", "Musiqiçilərə əli ilə yol göstərir", ["Bilet satır", "Alətləri təmir edir"], "Dirijorun hərəkəti ilə hamı bir yerdə çalır."),
			c("“Bir” vuruşunda dirijorun əli necə hərəkət edir?", "Aşağı", ["Yuxarı", "Dairəvi"], "Birinci, güclü vuruş aşağı göstərilir.", { v: "bir və" }),
			c("Müəllimlər Günü nə vaxtdır?", "5 oktyabr", ["1 yanvar", "18 sentyabr"], "18 sentyabr Milli Musiqi Günüdür."),
			c("Müəllimə təşəkkür edən incə mahnı hansı xarakterdədir?", "Lirik", ["Qorxulu", "Döyüşkən"], "Lirik musiqi incə hisslərdən danışır.", { v: "💐" }),
			c("Tənəffüs haqqında mahnı necə səslənər?", "Şən və cəld", ["Qəmli və asta", "Yuxulu"], "Tənəffüsdə uşaqlar oynayır və gülür.", { v: "🏃‍♀️" })
		]
	},
	"mus-3-musteqil": {
		practice: ({ c, o, n, m }) => [
			n("Müstəqilliyin Bərpası Günü oktyabrın neçəsidir?", 18, "18 oktyabr Müstəqilliyin Bərpası Günüdür.", { v: "{flag}" }),
			o("Mahnını düzgün sırala.", [
				"1-ci bənd",
				"nəqərat",
				"2-ci bənd",
				"yenə nəqərat"
			], "Nəqərat hər bənddən sonra qayıdır."),
			c("Mahnıda hər dəfə eyni qayıdan hissə hansıdır?", "Nəqərat", ["Bənd", "Afişa"], "Nəqərat tez yadda qalır, çünki təkrarlanır."),
			m("Tarixi günlə birləşdir.", [
				["18 sentyabr", "Milli Musiqi Günü"],
				["21 sentyabr", "Sülh Günü"],
				["18 oktyabr", "Müstəqilliyin Bərpası Günü"]
			], "Bu bölmənin üç bayramını artıq tanıyırsan.")
		],
		quiz: ({ c, n }) => [
			c("“Azərbaycanım” mahnısının musiqisini kim yazıb?", "Rauf Hacıyev", ["Volfqanq Motsart", "Səməd Vurğun"], "Mahnının sözlərini isə Ənvər Əlibəyli yazıb."),
			c("“Xarıbülbül” musiqi festivalı harada keçirilir?", "Şuşada", ["Parisdə", "Naxçıvanda"], "Xarıbülbül Şuşanın simvoludur.", { v: "🌺" }),
			c("Mahnının bəndlərində nə dəyişir?", "Sözlər", ["Mahnının adı", "Müəllif"], "Hər bənd yeni sözlərlə davam edir."),
			n("Mahnıda 3 bənd var, hər bənddən sonra nəqərat oxunur. Nəqərat neçə dəfə səslənər?", 3, "Hər bənddən sonra bir dəfə, yəni üç dəfə."),
			c("Vətən haqqında mahnını necə oxuyuruq?", "Qürurla", ["Tələsik", "Əsnəyə-əsnəyə"], "Belə mahnı hörmət və sevgi ilə oxunur.", { v: "{flag}" })
		]
	},
	"mus-3-elbilir": {
		practice: (b, r) => [
			claps(b, r),
			b.m("Hərəkəti işarə ilə birləşdir.", [
				["👏", "əl çalmaq"],
				["💃", "rəqs etmək"],
				["🥁", "zərb aləti çalmaq"]
			], "Ritmi müxtəlif yollarla göstərmək olar."),
			marchOrDance(b, r),
			b.c("Növbəti hərəkət hansıdır?", "👏", ["💃", "🤫"], "Hərəkətlər növbə ilə təkrarlanır: əl çal, rəqs et.", { v: "👏 💃 👏 💃 ❓" })
		],
		quiz: ({ c }) => [
			c("Mahnı oxunanda ritmi əl çalmaqla göstəririk. Bu necə adlanır?", "Ritmik müşayiət", ["Afişa", "Pauza"], "Müşayiət mahnıya “yoldaşlıq” edir.", { v: "👏" }),
			c("Aşıq hansı alətdə çalır?", "Sazda", ["Pianoda", "Arfada"], "Aşıq saz çala-çala oxuyur."),
			c("“Azərbaycan” şeirini kim yazıb?", "Səməd Vurğun", ["Tofiq Quliyev", "Arif Məlikov"], "“El bilir ki, sən mənimsən” həmin şeirdəndir."),
			c("Oynaq mahnıya hansı müşayiət yaraşır?", "Şən əl çalmaq", ["Asta laylay", "Tam sükut"], "Müşayiət mahnının xarakterinə uyğun olmalıdır.", { v: "💃" }),
			c("Hansı ritmik müşayiət deyil?", "Şəkil çəkmək", ["Ayaq döyəcləmək", "Nağara vurmaq"], "Ritmi səslə və hərəkətlə göstəririk.")
		]
	},
	"mus-3-bayraq": {
		practice: (b, r) => [
			marchOrDance(b, r),
			b.m("Musiqini hərəkətlə birləşdir.", [
				["marş", "addımlamaq"],
				["rəqs", "fırlanmaq"],
				["layla", "yatmaq"]
			], "Hər musiqi başqa hərəkət istəyir."),
			b.c("Marşı necə sayırıq?", "Bir, iki, bir, iki", ["Bir, iki, üç, dörd, beş", "Saymırıq"], "Sol ayaq, sağ ayaq: iki vuruş.", { v: "🥾" }),
			claps(b, r)
		],
		quiz: ({ c }) => [
			c("Mahnı-marş nədir?", "Marş ritmində oxunan mahnı", ["Sözsüz layla", "Çox asta rəqs"], "Onu oxuya-oxuya addımlamaq olar."),
			c("Bayraq haqqında mahnını oxuyanda necə dururuq?", "Qamətimizi düz tuturuq", ["Divana uzanırıq", "Arxamızı çeviririk"], "Bayraq dövlət rəmzidir, ona hörmət edirik.", { v: "{flag}" }),
			c("Marşın zərbləri necədir?", "Aydın və bərabər", ["Qarışıq və səssiz", "Hər dəfə başqa"], "Ona görə hamı bir yerdə addımlaya bilir."),
			c("“Azərbaycan bayrağı” mahnısının musiqisini kim yazıb?", "Nailə Mirməmmədli", ["Üzeyir Hacıbəyli", "Fransua Kuperen"], "Üzeyir Hacıbəyli himnimizin musiqisini yazıb."),
			c("Marş harada daha çox səslənir?", "Paradda", ["Yataq otağında", "Kitabxanada"], "Əsgərlər marşla addımlayır.", { v: "🎖️" })
		]
	},
	"mus-3-veten": {
		practice: (b, r) => [
			b.c("Dinlə: “bir, iki, üç”dən sonra nə gəldi?", "Pauza", ["Dördüncü zərb", "Mahnı"], "Dördüncü vuruşda sükut oldu, bu, pauzadır.", {
				v: "👂 👏 👏 👏 ❓",
				tune: "110: k k k - k k k -"
			}),
			b.n("Neçə dəfə əl çalmaq lazımdır?", 5, "🤫 pauzadır, orada əl çalmırıq.", { v: "👏 👏 🤫 👏 👏 👏 🤫" }),
			claps(b, r),
			b.n("Zəng yalnız “iki” və “dörd” vuruşunda səslənir. “Bir, iki, üç, dörd” iki dəfə sayılsa, zəng neçə dəfə səslənər?", 4, "Hər dörd vuruşda iki dəfə: 2 + 2 = 4.", { v: "🔔" })
		],
		quiz: ({ c }) => [
			c("Pauza nədir?", "Musiqidə sükut", ["Ən güclü səs", "Mahnının adı"], "Pauzada susuruq, amma saymağa davam edirik.", { v: "🤫" }),
			c("Əsgər mahnıları nədən danışır?", "İgidlərdən və Vətəndən", ["Şirniyyatdan", "Dəniz balıqlarından"], "Bu mahnılar bizi qürurlandırır.", { v: "🎖️" }),
			c("Zərb orkestrində hamı gözəl çalmaq üçün nə etməlidir?", "Öz növbəsini gözləməlidir", ["Ən bərk vurmalıdır", "Gözünü yummalıdır"], "Bir-birini dinləyəndə ritm pozulmur.", { v: "🥁" }),
			c("Pauzada nə edirik?", "İçimizdə sayırıq", ["Daha bərk oxuyuruq", "Zaldan çıxırıq"], "Saymasaq, növbəti zərbə gecikərik."),
			c("Əsgər marşı necə səslənir?", "Aydın ritmlə və güclü", ["Pıçıltı ilə", "Layla kimi"], "Belə ritmdə addımlamaq asandır.")
		]
	},
	"mus-3-forma": {
		practice: (b, r) => [
			form(b, r),
			lad(b, r),
			b.m("Formanı misalla birləşdir.", [
				["A", "🍎"],
				["A-B", "🍎🍌"],
				["A-B-A", "🍎🍌🍎"]
			], "Eyni meyvə eyni hissə deməkdir."),
			b.n("A-B-A forması neçə hissədən ibarətdir?", 3, "A, B və yenə A: üç hissə.")
		],
		quiz: ({ c }) => [
			c("Musiqi əsərinin quruluşuna nə deyilir?", "Forma", ["Tembr", "Repertuar"], "Forma hissələrin necə düzüldüyünü göstərir."),
			c("A-B-A formasında hansı hissələr oxşardır?", "Birinci və üçüncü", ["Birinci və ikinci", "İkinci və üçüncü"], "Eyni hərf eyni musiqi deməkdir."),
			c("İki fərqli hissəli əsəri necə işarə edirik?", "A-B", ["A", "A-A"], "Fərqli hissələrə fərqli hərf qoyuruq."),
			c("Şən və işıqlı səslənən lad hansıdır?", "Major", ["Minor", "Pauza"], "Minor isə qəmli səslənir.", { v: "😊" }),
			c("Bu düzülüş hansı formaya oxşayır?", "A-B-A", ["A-B", "A"], "Ev, park və yenə ev.", { v: "🏠 🌳 🏠" })
		]
	},
	"mus-3-daire": {
		practice: (b, r) => [
			form(b, r),
			b.o("Rondonu düz: refrendən başla, epizodları sıra ilə qoy.", [
				"refren",
				"1-ci epizod",
				"yenə refren",
				"2-ci epizod",
				"sonda refren"
			], "Refren hər epizoddan sonra qayıdır: A-B-A-C-A."),
			b.n("Bu rondoda refren neçə dəfə səslənir?", 3, "🟡 refrendir, o, üç dəfə qayıdır.", { v: "🟡 🐰 🟡 🐺 🟡" }),
			b.c("Boş yerdə nə olmalıdır?", "A", ["B", "C"], "Epizoddan sonra refren qayıdır.", { v: "A-B-❓-C-A" })
		],
		quiz: ({ c, n }) => [
			c("Rondoda qayıdan əsas hissə necə adlanır?", "Refren", ["Epizod", "Pauza"], "Refren ən azı üç dəfə səslənir."),
			c("Refrenlərin arasında nə səslənir?", "Epizod", ["Afişa", "Alqış"], "Epizodlar bir-birindən fərqlənir."),
			c("Rondo sözü nə ilə bağlıdır?", "Dairə", ["Üçbucaq", "Pilləkən"], "Dairədə olduğu kimi, hər dəfə əvvələ qayıdırıq.", { v: "🔄" }),
			c("Hansı sxem rondodur?", "A-B-A-C-A", ["A-B", "A-B-C"], "A hər dəfə geri qayıdır."),
			n("A-B-A-C-A rondosunda neçə epizod var?", 2, "Epizodlar B və C hissələridir.")
		]
	},
	"mus-3-variasiya": {
		practice: (b, r) => [
			speed(b, r),
			b.o("Variasiya formasını sırala.", [
				"əsas mövzu",
				"I variasiya",
				"II variasiya",
				"III variasiya"
			], "Əvvəlcə mövzunu eşidirik, sonra o dəyişir."),
			lad(b, r),
			b.m("Dəyişikliyi izahla birləşdir.", [
				["temp", "tez və ya asta"],
				["lad", "major və ya minor"],
				["dinamika", "güclü və ya zəif"]
			], "Variasiyada bunların hər biri dəyişə bilər.")
		],
		quiz: ({ c }) => [
			c("“Variasiya” sözü nə deməkdir?", "Dəyişiklik", ["Sükut", "Dairə"], "Eyni mövzu dəyişə-dəyişə təkrarlanır."),
			c("Variasiya nə ilə başlayır?", "Əsas mövzu ilə", ["Alqışla", "Pauza ilə"], "Mövzunu tanımasaq, dəyişikliyi hiss etmərik."),
			c("Hansı sxem variasiyadır?", "A → A₁ → A₂", ["A → B → A", "A → B → C"], "Hərf eynidir, yəni mövzu eynidir, amma bir az dəyişir."),
			c("Fransız mahnısı mövzusuna 12 variasiyanı kim yazıb?", "Motsart", ["Tofiq Quliyev", "Arif Məlikov"], "Volfqanq Amadey Motsart dünyaca məşhur bəstəkardır.", { v: "🎼" }),
			c("Şən mövzunu asta və minorda çalsaq, nə olar?", "Əhvalı qəmli olar", ["Səsi tamam itər", "Rondoya çevrilər"], "Temp və lad melodiyanın əhvalını dəyişir.")
		]
	},
	"mus-3-obraz": {
		practice: (b, r) => [
			register(b, r),
			b.m("Obrazı səslə birləşdir.", [
				["🐻", "bəm və ağır"],
				["🐦", "zil və cəld"],
				["🐍", "sürüşən, uzun"]
			], "Bəstəkar obraza uyğun səs seçir."),
			speed(b, r),
			b.c("Yağış damlalarını necə səsləndirərsən?", "Qısa, yüngül səslərlə", ["Bir uzun bəm səslə", "Heç bir səslə"], "Damlalar qısa-qısa düşür.", { v: "🌧️" })
		],
		quiz: ({ c }) => [
			c("Musiqi obrazı nədir?", "Musiqinin gözümüzdə canlandırdığı şəkil", ["Alətin qiyməti", "Zalın divarındakı rəsm"], "Dinləyəndə təsəvvürümüz işləyir."),
			c("Bəstəkarın “boyaları” hansıdır?", "Melodiya, ritm və temp", ["Fırça və kağız", "Bilet və afişa"], "Bunlar musiqi ifadə vasitələridir.", { v: "🎼" }),
			c("İri ayını hansı səslər yaxşı təsvir edir?", "Aşağı və asta", ["Yuxarı və cəld", "Pıçıltılı və zil"], "Ayı ağır-ağır yeriyir.", { v: "🐻" }),
			c("Musiqinin sürəti necə adlanır?", "Temp", ["Tembr", "Lad"], "Tembr alətin öz səsi, lad isə major və ya minordur."),
			c("Mahnıda saçı qar kimi ağ olan qonaq kimdir?", "Şaxta baba", ["Koroğlu", "Dirijor"], "Şaxta baba qış obrazıdır.", { v: "❄️" })
		]
	},
	"mus-3-bayram": {
		practice: (b, r) => [
			lad(b, r),
			b.o("Metallofonun səslərini aşağıdan yuxarı düz.", [
				"do",
				"re",
				"mi",
				"fa",
				"sol"
			], "Do, re, mi, fa, sol, lya, si və yenə do."),
			way(b, r),
			b.c("Boş yerdə hansı səs olmalıdır?", "lya", ["re", "fa"], "Sol ilə si arasında lya var.", { v: "sol · ❓ · si" })
		],
		quiz: ({ c, n }) => [
			c("Bayramda insanlar daha çox hansı musiqini sevir?", "Şən və oynaq", ["Qəmli və asta", "Qorxulu"], "Şən musiqi bayram ovqatı yaradır.", { v: "🎉" }),
			c("Metallofonun lövhələri nədəndir?", "Metaldan", ["Kağızdan", "Şüşədən"], "Adı da buradandır: “metal”."),
			c("“Qəşəngi” nədir?", "Azərbaycan xalq rəqsi", ["Nəfəs aləti", "Kinofilm"], "Onu tempinə uyğun oynayırlar.", { v: "💃" }),
			n("Do, re, mi, fa, sol, lya, si. Neçə fərqli not adı var?", 7, "Səkkizinci lövhə yenə “do” adlanır."),
			c("Musiqi tezləşəndə rəqsimiz necə olmalıdır?", "Daha cəld", ["Daha asta", "Dayanmalıdır"], "Rəqs edən tempə qulaq asır.")
		]
	},
	"mus-3-gozel": {
		practice: (b, r) => [
			way(b, r),
			interval(b, r),
			b.m("İntervalı səslərlə birləşdir.", [
				["prima (1)", "sol – sol"],
				["sekunda (2)", "fa – sol"],
				["tersiya (3)", "sol – si"]
			], "Eyni səs prima, qonşu səs sekunda, bir səs ötürsək, tersiyadır."),
			b.c("Bu melodik xətt necə gedir?", "Qalxır, sonra enir", ["Ancaq enir", "Yerində durur"], "Mi, sol, sonra yenə mi.", { v: "do ↗️ mi ↗️ sol ↘️ mi" })
		],
		quiz: ({ c }) => [
			c("İki səs arasındakı məsafə necə adlanır?", "İnterval", ["Temp", "Refren"], "Prima, sekunda və tersiya intervaldır."),
			c("“Re – re” hansı intervaldır?", "Prima", ["Sekunda", "Tersiya"], "Səs dəyişməyib.", { v: "re → re" }),
			c("“Mi – fa” hansı intervaldır?", "Sekunda", ["Prima", "Tersiya"], "Mi və fa qonşu səslərdir.", { v: "mi → fa" }),
			c("“Re – fa” hansı intervaldır?", "Tersiya", ["Sekunda", "Prima"], "Arada mi səsi ötürülüb.", { v: "re → fa" }),
			c("Do, re, mi, fa ardıcıllığında melodiya hara gedir?", "Yuxarı", ["Aşağı", "Yerində qalır"], "Hər səs əvvəlkindən yüksəkdir.")
		]
	},
	"mus-3-igid": {
		practice: (b, r) => [
			way(b, r),
			b.m("Sözü izahla birləşdir.", [
				["aşıq", "saz çalıb-oxuyan"],
				["dastan", "qəhrəman haqqında uzun nağıl"],
				["Qırat", "Koroğlunun atı"]
			], "Aşıqlar dastanları nəsildən-nəslə çatdırıb."),
			b.c("Hansı söz qəhrəmani mahnıya uyğundur?", "cəsur", ["yuxulu", "tənbəl"], "Qəhrəmani mahnı igidlikdən danışır.", { v: "🛡️" }),
			marchOrDance(b, r)
		],
		quiz: ({ c }) => [
			c("Qəhrəmani mahnı necə səslənir?", "Güclü və qürurlu", ["Yavaş və yuxulu", "Pıçıltı ilə"], "O, cəsarətdən danışır.", { v: "🛡️" }),
			c("Koroğlunun atının adı nədir?", "Qırat", ["Qarabala", "Boz dayça"], "Qırat dastanda Koroğlunun sədaqətli dostudur.", { v: "🐎" }),
			c("Dastanı el məclislərində kim danışır?", "Aşıq", ["Dirijor", "Suflyor"], "Aşıq həm danışır, həm çalıb-oxuyur."),
			c("“El igidləri ilə tanınar” nə deməkdir?", "Xalqı qəhrəmanları məşhur edir", ["Hər kəs mahnı oxumalıdır", "El çox böyükdür"], "İgidlərin adı xalqın adını ucaldır."),
			c("Notda “f” yazılıb. Mahnını necə oxuyuruq?", "Güclü", ["Zəif", "Çox asta"], "f “forte”, yəni güclü deməkdir.", { v: "f" })
		]
	},
	"mus-3-zerb": {
		practice: (b, r) => [
			b.c("Dinlə: birinci dörd zərb necə səsləndi?", "Bəm", ["Zil", "Səssiz"], "Əvvəl iri, sonra kiçik nağara kimi səsləndi.", {
				v: "👂 🥁",
				tune: "120: k k k k - t t t t"
			}),
			claps(b, r),
			b.m("Alətin necə çalındığını tap.", [
				["nağara", "vururuq"],
				["şaxşax", "silkələyirik"],
				["tütək", "üfürürük"]
			], "Vurulan və silkələnən alətlər zərb alətləridir."),
			b.o("Dörd vuruşlu ölçüdə dirijorun əlini izlə.", [
				"aşağı",
				"içəri",
				"kənara",
				"yuxarı"
			], "Birinci vuruş aşağı, dördüncü yuxarıdır.")
		],
		quiz: ({ c }) => [
			c("Hansı zərb alətidir?", "Dəf", ["Kamança", "Fleyta"], "Dəfi əllə vururlar."),
			c("Alətin özünəməxsus səsi necə adlanır?", "Tembr", ["Temp", "Pauza"], "Tembrinə görə aləti görmədən tanıyırıq."),
			c("Nağara ilə zəng niyə fərqli səslənir?", "Materialı və forması fərqlidir", ["Rəngi fərqlidir", "Adı fərqlidir"], "Biri dəri və ağacdan, biri metaldandır.", { v: "🥁 🔔" }),
			c("Dörd vuruşlu ölçüdə ən güclü vuruş hansıdır?", "Birinci", ["İkinci", "Dördüncü"], "Birinci vuruş həmişə seçilir.", { v: "1 2 3 4" }),
			c("Stolu barmaqla döyəcləyirsən. Bu hansı alətə oxşayır?", "Nağaraya", ["Tütəyə", "Arfaya"], "Hər ikisində səs zərbədən yaranır.")
		]
	},
	"mus-3-nefes": {
		practice: (b, r) => [
			whichRegister(b, r),
			b.m("Səsi registrlə birləşdir.", [
				["🐻", "aşağı registr"],
				["👧", "orta registr"],
				["🐦", "yuxarı registr"]
			], "Ayının səsi bəm, quşun səsi zildir."),
			b.c("Hansı alət bu qrupa aid deyil?", "Nağara", ["Zurna", "Ney"], "Nağara zərb alətidir, o birilər nəfəs alətidir.", { v: "🌬️" }),
			register(b, r)
		],
		quiz: ({ c }) => [
			c("Nəfəs alətlərini necə çalırıq?", "Üfürərək", ["Silkələyərək", "Kamanla"], "Səs alətin içindəki havadan yaranır.", { v: "🌬️" }),
			c("Hansı milli nəfəs alətimizdir?", "Balaban", ["Fleyta", "Tar"], "Tar milli alətdir, amma simlidir. Fleyta isə nəfəs alətidir, amma milli deyil."),
			c("Ən zil səslər hansı registrdədir?", "Yuxarı", ["Aşağı", "Orta"], "Bəm səslər isə aşağı registrdədir.", { v: "🐦" }),
			c("Tütəyin deşikləri nə üçündür?", "Səsin yüksəkliyini dəyişmək üçün", ["Aləti asmaq üçün", "Alət yüngül olsun deyə"], "Barmaqlar deşikləri açıb-bağlayır."),
			c("Üfürməyi dayandırsaq, hansı alət susar?", "Tütək", ["Nağara", "Saz"], "Tütək nəfəslə səslənir.")
		]
	},
	"mus-3-simli": {
		practice: (b, r) => [
			b.m("Aləti çalınma üsulu ilə birləşdir.", [
				["kamança", "kaman"],
				["tar", "mizrab"],
				["balaban", "nəfəs"]
			], "Kamança və tar simli, balaban isə nəfəs alətidir."),
			register(b, r),
			b.c("Dinlə: hansı alətin səsi buna oxşayır?", "Mizrabla çalınan", ["Kamanla çalınan"], "Səslər qısa və cingiltilidir, mizrabla belə alınır.", {
				v: "👂 🎻 🎸",
				tune: "mizrab 140: c d eb f g f eb d c*2"
			}),
			b.c("Hansı kamanla çalınır?", "Skripka", ["Gitara", "Saz"], "Gitara və saz mizrabla çalınır.")
		],
		quiz: ({ c }) => [
			c("Tar nə ilə çalınır?", "Mizrabla", ["Kamanla", "Çubuqla"], "Mizrab simə toxunan kiçik lövhəcikdir."),
			c("Kamança nə ilə çalınır?", "Kamanla", ["Mizrabla", "Nəfəslə"], "Skripka kimi kamança da kamanla çalınır."),
			c("Hansı alət ən bəm səslənir?", "Kontrabas", ["Skripka", "Kamança"], "Kontrabas ən irisidir, ona görə səsi aşağıdır.", { v: "🎻" }),
			c("Hansı Azərbaycan alətidir?", "Kamança", ["Gitara", "Kontrabas"], "Gitara və kontrabas Avropa alətləridir."),
			c("Uzun, oxuyan səs necə alınır?", "Kamanı sim üstündə çəkəndə", ["Mizrabla bir dəfə vuranda", "Aləti silkələyəndə"], "Kaman simi dayanmadan səsləndirir.")
		]
	},
	"mus-3-dartim": {
		practice: (b, r) => [
			b.m("Aləti izahla birləşdir.", [
				["qanun", "dizin üstündə, mizrabla"],
				["arfa", "çiyinə söykənən böyük alət"],
				["çəng", "arfaya bənzəyən milli alət"]
			], "Üçünün də çoxlu simi var."),
			way(b, r),
			b.c("Hansı alət bu qrupa aid deyil?", "Zurna", ["Çəng", "Arfa"], "Zurna nəfəs alətidir, onun simi yoxdur."),
			b.c("Bulağın səsini hansı alətlə təsvir edərsən?", "Arfa ilə", ["Baraban ilə", "Zəng ilə"], "Arfanın səsləri su damlaları kimi axır.", { v: "💧" })
		],
		quiz: ({ c }) => [
			c("Çəngə bənzəyən Avropa aləti hansıdır?", "Arfa", ["Fleyta", "Baraban"], "Arfa çəngdən böyükdür."),
			c("Simli-dartımlı alətdə səs necə alınır?", "Simi dartanda", ["Üfürəndə", "Silkələyəndə"], "Dartılan sim titrəyir və səslənir."),
			c("Hansı qədim Azərbaycan alətidir?", "Qanun", ["Arfa", "Gitara"], "Qanun və çəng qədim milli alətlərimizdir."),
			c("Qanunu nə ilə çalırlar?", "Mizrabla", ["Kamanla", "Çubuqla"], "Çəngdə isə simləri barmaqla dartırlar."),
			c("Arfaçı aləti necə tutur?", "Çiyninə söykəyir", ["Başının üstündə tutur", "Cibinə qoyur"], "Arfa çox böyük alətdir.")
		]
	},
	"mus-3-alet": {
		practice: ({ c, m, n }) => [
			m("İfaçıların sayını adla birləşdir.", [
				["2 nəfər", "duet"],
				["3 nəfər", "trio"],
				["4 nəfər", "kvartet"]
			], "Ansamblın adı ifaçıların sayından asılı ola bilər."),
			m("Aləti növü ilə birləşdir.", [
				["nağara", "zərb"],
				["tütək", "nəfəs"],
				["kamança", "simli"]
			], "Ansamblda müxtəlif növ alətlər birlikdə səslənir."),
			n("Duetə bir ifaçı da qoşuldu. İndi neçə nəfərdirlər?", 3, "2 + 1 = 3, artıq triodur.", { v: "🎤 🎤 + 🎻" }),
			c("Ansamblda bir dost tez, biri asta çalır. Nə etməliyik?", "Bir-birimizi dinləməliyik", ["Hamıdan bərk çalmalıyıq", "Çalmağı atmalıyıq"], "Ansambl birgə ifadır.")
		],
		quiz: ({ c }) => [
			c("Birlikdə çıxış edən musiqiçilər dəstəsi nədir?", "Ansambl", ["Afişa", "Epizod"], "Ansambl “birgə” deməkdir."),
			c("Üç nəfərlik ansambl necə adlanır?", "Trio", ["Duet", "Kvartet"], "Duet iki, kvartet dörd nəfərdir.", { v: "🎤 🎻 🥁" }),
			c("Yallını necə oynayırlar?", "Əl-ələ tutub birlikdə", ["Hərə ayrı otaqda", "Oturaraq"], "Yallı kollektiv xalq rəqsidir."),
			c("Muğam üçlüyündə hansı alətlər var?", "Tar və kamança", ["Fleyta və arfa", "Gitara və truba"], "Üçüncü ifaçı xanəndədir."),
			c("Ansamblda ən vacib nədir?", "Birlikdə, bir ritmdə ifa etmək", ["Hamıdan əvvəl bitirmək", "Ən hündür olmaq"], "Hamı bir komandadır.")
		]
	},
	"mus-3-ezabli": {
		practice: (b, r) => [
			b.m("Səhnəyə musiqi seç.", [
				["div gəlir", "gərgin, bəm"],
				["toy məclisi", "şən, oynaq"],
				["körpə yatır", "asta, piano"]
			], "Musiqi səhnəni daha təsirli edir."),
			way(b, r),
			b.o("Nağılın hadisələrini sırala.", [
				"Div almaları oğurlayır",
				"Qardaşlar yola çıxır",
				"Çətinlikləri keçirlər",
				"Xeyir qalib gəlir"
			], "Yol uzun olsa da, sonu yaxşıdır."),
			b.c("Qəhrəman uzaq yola çıxır. Hansı melodiya uyğundur?", "Yuxarı qalxan, güclü", ["Qırıq-qırıq, zəif", "Heç bir səs"], "Belə melodiya cəsarət verir.", { v: "🤴 ⛰️" })
		],
		quiz: ({ c }) => [
			c("“Əzablı yollar” filminin musiqisini kim yazıb?", "Tofiq Quliyev", ["Motsart", "Üzeyir Hacıbəyli"], "Tofiq Quliyev çoxlu kinofilmə musiqi bəstələyib.", { v: "🎬" }),
			c("Kinoda musiqi nə üçündür?", "Hadisəni daha təsirli etmək üçün", ["Film tez bitsin deyə", "Zal işıqlı olsun deyə"], "Musiqi hissləri gücləndirir."),
			c("Div nəyi oğurlayır?", "Sehrli almaları", ["Metallofonu", "Bayrağı"], "Qardaşlar almaları tapmağa gedirlər.", { v: "🐲" }),
			c("Qorxulu səhnədə hansı musiqi səslənər?", "Gərgin və bəm", ["Şən rəqs", "Doğum günü mahnısı"], "Biz səhnəni görmədən də təhlükəni hiss edirik."),
			c("Məlikməmməd və qardaşlarını hansı musiqi yaxşı təsvir edir?", "Forte, qalxan melodiya", ["Piano, enən layla", "Zil quş səsləri"], "Onlar güclü və cəsurdur.")
		]
	},
	"mus-3-qerib": {
		practice: (b, r) => [
			b.o("Qəribin hekayəsini sırala.", [
				"Varlanmaq istəyir",
				"Cinlərin sarayına düşür",
				"Evi üçün darıxır",
				"Vətənə qayıdır"
			], "Qərib başa düşür ki, Vətən hər şeydən əzizdir."),
			b.m("İşarəni mənası ilə birləşdir.", [
				["p", "zəif"],
				["f", "güclü"],
				["🤫", "sükut"]
			], "p piano, f forte deməkdir."),
			whichRegister(b, r),
			b.c("Cin barmaqlarının ucunda gizlicə gəlir. Musiqi necə olar?", "Piano", ["Forte"], "Zəif səs sirli görünür.", { v: "👺 🤫" })
		],
		quiz: ({ c }) => [
			c("“Qərib cinlər diyarında” filminin musiqisini kim yazıb?", "Arif Məlikov", ["Rauf Hacıyev", "Səməd Vurğun"], "O, “Məhəbbət əfsanəsi” baletinin də müəllifidir.", { v: "🎬" }),
			c("Qərib axırda nəyi başa düşür?", "Vətəndən əziz yer yoxdur", ["Ən vacib şey qızıldır", "Evə qayıtmaq lazım deyil"], "Ona görə yaxınlarının yanına qayıdır.", { v: "🏠" }),
			c("“Piano” sözü səs haqqında nə deyir?", "Zəif", ["Güclü", "Tez"], "Piano həm də musiqi alətinin adıdır.", { v: "p" }),
			c("Səsin güclü və zəif olması necə adlanır?", "Dinamika", ["Forma", "Repertuar"], "Forte və piano dinamikanın sözləridir."),
			c("Musiqi getdikcə güclənir. Tamaşaçı nə hiss edir?", "Həyəcan artır", ["Heç nə dəyişmir", "Film bitib"], "Güclənən səs vacib bir hadisədən xəbər verir.", { v: "p → f" })
		]
	},
	"mus-3-xalat": {
		practice: (b, r) => [
			b.c("Dinlə: bu səslər nəyə oxşayır?", "Peykin siqnalına", ["Ayının yerişinə", "Dəniz dalğasına"], "Yuxarı, qısa və təkrarlanan səslər “bip-bip” kimidir.", {
				v: "👂 ⭐",
				tune: "metal 240: c6 c6 - c6 c6 - g5 g5 - g5 g5 - c6 c6*2"
			}),
			b.m("Yeri musiqi ilə birləşdir.", [
				["🚀 kosmos", "cingiltili, zil"],
				["🏰 keçmiş", "qədim saz səsi"],
				["🌊 dəniz", "axan, dalğalı"]
			], "Hər yerin öz musiqi rəngi var."),
			claps(b, r),
			b.c("Bu ritmdə neçə “bip” var?", 4, [
				2,
				3,
				6
			], "İki dəfə “bip-bip”: dörd.", { v: "bip-bip, bip-bip" })
		],
		quiz: ({ c }) => [
			c("Sehrli xalat uşaqlara nədə kömək edir?", "Keçmişə və gələcəyə getməkdə", ["Yemək bişirməkdə", "Üzməyi öyrənməkdə"], "Filmdə uşaqlar zamanda səyahət edirlər.", { v: "🧙" }),
			c("Xalatı uşaqlara kim verir?", "Sehrbaz", ["Dirijor", "Aşıq"], "Sehrbaz uşaqların bayramına gəlir."),
			c("“Bip-bipin nəğməsi” mahnısının musiqisi kimindir?", "Fikrət Əmirovun", ["Arif Məlikovun", "Əhməd Cavadın"], "Arif Məlikov “Sehrli xalat” filminin musiqisini yazıb."),
			c("Kosmosu təsvir etmək üçün hansı səslər uyğundur?", "Yuxarı və cingiltili", ["Bəm və xırıltılı", "At ayağı səsi"], "Belə səslər ulduzların parıltısını xatırladır.", { v: "⭐" }),
			c("Mahnının film musiqisindən fərqi nə ola bilər?", "Mahnının sözləri var", ["Mahnının ritmi yoxdur", "Mahnını dinləmək olmur"], "Mahnıda sözlər də hekayə danışır.")
		]
	},
	"mus-3-qala": {
		practice: (b, r) => [
			speed(b, r),
			b.m("Vasitəni döyüş səhnəsinə uyğunlaşdır.", [
				["temp", "tez"],
				["dinamika", "forte"],
				["lad", "minor"]
			], "Bunlar birlikdə gərginlik yaradır."),
			b.m("Qəhrəmanı izahla birləşdir.", [
				["Simnar", "qəddar hökmdar"],
				["Eldostu", "bilikli müəllim"],
				["Elşən və Mətanət", "cəsur şagirdlər"]
			], "Birləşəndə onlar pisliyə qalib gəlirlər."),
			b.c("Döyüşdə hansı alət daha çox eşidilər?", "Baraban", ["Çəng", "Arfa"], "Zərb alətləri gərginlik yaradır.", { v: "🏰" })
		],
		quiz: ({ c }) => [
			c("“Bir qalanın sirri” filminin musiqisini kim yazıb?", "Rauf Hacıyev", ["Tofiq Quliyev", "Motsart"], "O, “Azərbaycanım” mahnısının da müəllifidir.", { v: "🎬" }),
			c("Döyüş səhnəsinin tempi necə olur?", "Tez", ["Çox asta", "Layla kimi"], "Tez temp həyəcanı artırır.", { v: "⚔️" }),
			c("Simnar xalqın nəyini əlindən almışdı?", "Torpağını və suyunu", ["Mahnılarını", "Kitablarını"], "Ona görə xalq mübarizə aparır.", { v: "💧" }),
			c("Qələbədən sonra hansı musiqi səslənər?", "Şən, majorda", ["Qorxulu, minorda", "Yalnız pauza"], "Major işıqlı və sevincli səslənir.", { v: "🎉" }),
			c("Qəhrəmanlar necə qalib gəldilər?", "Birləşərək", ["Gizlənərək", "Qaçaraq"], "Birlik və bilik onlara güc verdi.")
		]
	},
	"mus-3-sevimli": {
		practice: (b, r) => [
			b.c("Konsert başlayır, telefonun əlindədir. Nə edirsən?", "Səssiz edirəm", ["Mahnı qoyuram", "Zəng edirəm"], "Səs ifaçıya və dinləyicilərə mane olur.", { v: "📱" }),
			way(b, r),
			b.m("Çıxışı işarə ilə birləşdir.", [
				["🎤", "mahnı"],
				["💃", "rəqs"],
				["🎻", "çalğı"]
			], "Konsertdə müxtəlif nömrələr olur."),
			interval(b, r)
		],
		quiz: ({ c }) => [
			c("Konsertdəki hər çıxış necə adlanır?", "Konsert nömrəsi", ["Bilet", "Bənd"], "Nömrələr bir-birinin ardınca gəlir."),
			c("Nə vaxt əl çalırıq?", "Nömrə bitəndə", ["Mahnının ortasında", "Heç vaxt"], "Alqış ifaçıya təşəkkürdür.", { v: "👏" }),
			c("Zalda dostuna söz demək istəyirsən. Nə edərsən?", "Fasiləni gözləyərəm", ["Ucadan deyərəm", "Ona zəng edərəm"], "Musiqi səslənəndə sakit dinləyirik.", { v: "🤫" }),
			c("Konsertə nə vaxt gəlmək yaxşıdır?", "Başlamazdan əvvəl", ["Yarısında", "Bitəndən sonra"], "Geciksən, başqalarına mane olarsan.", { v: "🕕" }),
			c("Niyə konsertdə müxtəlif nömrələr olur?", "Daha maraqlı olsun deyə", ["Zal boş qalsın deyə", "Hamı yatsın deyə"], "Mahnı, rəqs və çalğı növbələşir.")
		]
	},
	"mus-3-afisa": {
		practice: ({ c, m, n }, r) => {
			const h = r.int(3, 5), songs = r.int(3, 5), dances = r.int(2, 4);
			return [
				m("Afişadakı yazını növü ilə birləşdir.", [
					["25 may", "gün"],
					["16:00", "saat"],
					["məktəbin akt zalı", "yer"],
					["3-cü sinif xoru", "ifaçı"]
				], "Bu məlumatlar olmasa, konsertə gəlmək çətindir."),
				n(`Repertuarda ${songs} mahnı və ${dances} rəqs var. Cəmi neçə nömrə var?`, songs + dances, `${songs} + ${dances} = ${songs + dances}.`, { v: "🎤 💃" }),
				c("Afişada nə çatmır: “Bayram konserti, 25 may, akt zalı”?", "Saat", ["Yer", "Ad"], "Nə vaxt gələcəyimizi bilmək üçün saat da lazımdır.", { v: "🎫" }),
				n(`Konsert saat ${h}-də başlayır və 2 saat çəkir. Saat neçədə bitər?`, h + 2, `${h} + 2 = ${h + 2}.`, { v: "🕒" })
			];
		},
		quiz: ({ c }) => [
			c("Afişa nədir?", "Konsert haqqında elan", ["Musiqi aləti", "Xalq rəqsi"], "Afişadan konsertin vaxtını və yerini öyrənirik.", { v: "🎫" }),
			c("Repertuar nədir?", "İfa olunacaq əsərlərin siyahısı", ["Səhnənin pərdəsi", "Biletin qiyməti"], "Repertuarda mahnı və rəqslərin adları olur."),
			c("Afişanı nə vaxt asırlar?", "Konsertdən bir neçə gün əvvəl", ["Konsertdən sonra", "Konsertin ortasında"], "Hamı vaxtında xəbər tutmalıdır."),
			c("Afişanı nə maraqlı edir?", "Rəngli şəkil və iri yazı", ["Boş ağ kağız", "Çox xırda hərflər"], "Uzaqdan da görünməlidir.", { v: "🎨" }),
			c("İkisəsli oxuma nədir?", "İki dəstənin eyni vaxtda fərqli səslər oxuması", ["Bir mahnını iki gün oxumaq", "İki nəfərin susması"], "Səslər birləşəndə mahnı zənginləşir.")
		]
	},
	"mus-3-hazirliq": {
		practice: (b, r) => [
			b.o("Konsertə hazırlığı sırala.", [
				"Mahnı seçirik",
				"Məşq edirik",
				"Geyimi hazırlayırıq",
				"Səhnəyə çıxırıq"
			], "Məşqsiz səhnəyə çıxmaq çətindir."),
			b.c("Dostun ritmi qarışdırdı. Nə deyərsən?", "Gəl birlikdə bir də sayaq", ["Sən bacarmırsan", "Get evə"], "Mehriban söz kömək edir.", { v: "🤝" }),
			claps(b, r),
			b.m("Oxuma qaydasını tamamla.", [
				["qamət", "düz"],
				["nəfəs", "burunla alınır"],
				["sözlər", "aydın deyilir"]
			], "Belə oxuyanda səs gözəl çıxır.")
		],
		quiz: ({ c }) => [
			c("Konsertdən əvvəlki məşqə nə deyilir?", "Repetisiya", ["Afişa", "Rondo"], "Repetisiyada əsər dəfələrlə təkrar olunur.", { v: "🔁" }),
			c("Oxuyanda nəfəsi necə alırıq?", "Burunla", ["Qulaqla", "Heç almırıq"], "Burunla alıb ağızla yavaş-yavaş veririk.", { v: "👃" }),
			c("Məşqdə səhv etdin. Nə edirsən?", "Bir də təkrar edirəm", ["Mahnını atıram", "Başqasını günahlandırıram"], "Məşq elə bunun üçündür."),
			c("Oxuyanda necə durmaq yaxşıdır?", "Dik", ["Əyilərək", "Uzanaraq"], "Dik duranda nəfəs almaq asandır.", { v: "🧍" }),
			c("Dostunun çıxışı haqqında əvvəlcə nə deyirik?", "Nəyi yaxşı etdiyini", ["Bütün səhvlərini", "Heç nə"], "Xoş söz ona güc verir.", { v: "👍" })
		]
	},
	"mus-3-konsert": {
		practice: (b, r) => [
			b.m("Kim nə edir?", [
				["aparıcı", "nömrəni elan edir"],
				["dirijor", "ifaçılara yol göstərir"],
				["tamaşaçı", "dinləyib əl çalır"]
			], "Konsertdə hər kəsin öz işi var."),
			b.c("Proqramda növbəti nə olmalıdır?", "💃", ["🎤", "🎫"], "Mahnı və rəqs növbələşir.", { v: "🎤 💃 🎤 💃 🎤 ❓" }),
			form(b, r),
			b.o("Konserti sırala.", [
				"Zal dolur",
				"Aparıcı salamlayır",
				"Nömrələr səslənir",
				"Hamı alqışlayır"
			], "Alqış konsertin ən şirin anıdır.")
		],
		quiz: ({ c }) => [
			c("Nömrələri kim elan edir?", "Aparıcı", ["Bəstəkar", "Rəssam"], "Aparıcı tamaşaçıları salamlayır və nömrələri təqdim edir.", { v: "🎤" }),
			c("Səhnədə bir sözü unutdun. Nə edirsən?", "Davam edirəm", ["Ağlayıb qaçıram", "Dostumu danlayıram"], "Kiçik səhvi heç kim hiss etməyə bilər."),
			c("Həyəcanlananda nə kömək edir?", "Dərin nəfəs almaq", ["Qışqırmaq", "Tələsmək"], "Sakit nəfəs ürəyi də sakitləşdirir.", { v: "😊" }),
			c("Bayram konsertində hansı musiqi çox olmalıdır?", "Şən və oynaq", ["Yuxulu", "Qorxulu"], "Şən musiqi bayram ovqatı yaradır.", { v: "🎉" }),
			c("Konserti uğurlu edən nədir?", "Birgə iş", ["Bir nəfərin səsi", "Zalın rəngi"], "Oxuyan, çalan, oynayan və hazırlayan bir komandadır.")
		]
	}
};
// src/content/grade-3/questions-riyaziyyat.ts
var ONES = [
	"",
	"bir",
	"iki",
	"üç",
	"dörd",
	"beş",
	"altı",
	"yeddi",
	"səkkiz",
	"doqquz"
];
var TENS = [
	"",
	"on",
	"iyirmi",
	"otuz",
	"qırx",
	"əlli",
	"altmış",
	"yetmiş",
	"səksən",
	"doxsan"
];
/** Number in words */
var words = (n) => {
	const [t, h, d, o] = [
		Math.floor(n / 1e3),
		Math.floor(n / 100) % 10,
		Math.floor(n / 10) % 10,
		n % 10
	];
	return [
		t > 1 ? ONES[t] : "",
		t ? "min" : "",
		h > 1 ? ONES[h] : "",
		h ? "yüz" : "",
		TENS[d],
		ONES[o]
	].filter(Boolean).join(" ");
};
var open = (n) => [
	Math.floor(n / 1e3) * 1e3,
	Math.floor(n / 100) % 10 * 100,
	Math.floor(n / 10) % 10 * 10,
	n % 10
].filter(Boolean).map(f).join(" + ");
var digits = (n) => [
	Math.floor(n / 100),
	Math.floor(n / 10) % 10,
	n % 10
];
var round = (n, to) => Math.floor((n + to / 2) / to) * to;
/** 2/5 → beşdə iki */
var IN = [
	"",
	"",
	"ikidə",
	"üçdə",
	"dörddə",
	"beşdə",
	"altıda",
	"yeddidə",
	"səkkizdə",
	"doqquzda",
	"onda"
];
var said = (k, n) => `${IN[n]} ${ONES[k]}`;
var time = (h, m) => `${h}:${String(m).padStart(2, "0")}`;
/** Two numbers whose sum needs exactly this kind of carrying */
function addends({ int }, kind) {
	for (;;) {
		const x = int(112, 780), y = int(105, 780), o = x % 10 + y % 10 > 9, d = Math.floor(x / 10) % 10 + Math.floor(y / 10) % 10 + (o ? 1 : 0) > 9;
		if (x + y < 1e3 && o === (kind === "onluq" || kind === "iki") && d === (kind === "yüzlük" || kind === "iki")) return [x, y];
	}
}
var THINGS = [
	[
		"kitabxanada",
		"kitab",
		"📚"
	],
	[
		"anbarda",
		"qutu",
		"📦"
	],
	[
		"bağda",
		"alma",
		"🍎"
	],
	[
		"mağazada",
		"top",
		"⚽"
	],
	[
		"bankada",
		"kürəcik",
		"🔮"
	]
];
var sum = (k, kind, look = "alt") => () => {
	const [x, y] = addends(k, kind), a = x + y, e = `${x} + ${y} = ${a}.`, t = k.one(THINGS);
	if (look === "alt") return k.n(`Cəmi tap: ${x} + ${y}`, a, e, { v: `{alt_a_${x}_${y}}` });
	if (look === "sətir") return k.n(`${x} + ${y} = ?`, a, e);
	if (look === "seç") return k.near(`${x} + ${y} neçədir?`, a, e, {
		step: 10,
		traps: kind === "yox" ? [] : [a - (kind === "yüzlük" ? 100 : 10), kind === "iki" ? a - 110 : a + 100]
	});
	if (look === "boş") return k.n(`? + ${y} = ${a}. Gizli ədəd hansıdır?`, x, `${a} − ${y} = ${x}.`);
	return k.n(`Səhər ${t[0]} ${x} ${t[1]} var idi. Daha ${y} ${t[1]} gətirdilər. Cəmi neçə ${t[1]} oldu?`, a, e, { v: t[2] });
};
var minus = (k, kind, look = "alt") => () => {
	const [d, y] = addends(k, kind), x = d + y, e = `${x} − ${y} = ${d}.`, t = k.one(THINGS);
	if (look === "alt") return k.n(`Fərqi tap: ${x} − ${y}`, d, `${e} Yoxla: ${d} + ${y} = ${x}.`, { v: `{alt_s_${x}_${y}}` });
	if (look === "sətir") return k.n(`${x} − ${y} = ?`, d, e);
	if (look === "seç") return k.near(`${x} − ${y} neçədir?`, d, e, {
		step: 10,
		traps: kind === "yox" ? [] : [d + (kind === "yüzlük" ? 100 : 10), kind === "iki" ? d + 110 : d - 100]
	});
	if (look === "yoxla") return k.c(`${x} − ${y} = ${d} misalını necə yoxlayarıq?`, `${d} + ${y}`, [`${x} + ${y}`, `${x} + ${d}`], `${d} + ${y} = ${x}. Azalan alındı, deməli düzdür.`);
	return k.n(`Səhər ${t[0]} ${x} ${t[1]} var idi. Axşama qədər ${y} ${t[1]} aparıldı. Neçə ${t[1]} qaldı?`, d, e, { v: t[2] });
};
var times = (k, list, look = "n") => () => {
	const x = k.one(list), y = k.int(3, 9), [a, b] = k.flip() ? [x, y] : [y, x], e = `${a} · ${b} = ${a * b}.`;
	return look === "n" ? k.n(`${a} · ${b} = ?`, a * b, e) : k.near(`${a} · ${b} neçədir?`, a * b, e, { step: x });
};
var share = (k, list, look = "n") => () => {
	const y = k.one(list), q = k.int(2, 9), a = y * q, e = `${y} · ${q} = ${a}, deməli ${a} : ${y} = ${q}.`;
	if (look === "aile") return k.n(`Sual işarəsinin yerində hansı ədəd olmalıdır? (${a} və ${y})`, q, e, { v: `{aile_${a}_${y}_0}` });
	return look === "n" ? k.n(`${a} : ${y} = ?`, q, e) : k.near(`${a} : ${y} neçədir?`, q, e);
};
var matchTimes = (k, list) => () => k.pairs("Misalları cavabları ilə birləşdir.", 4, () => {
	const x = k.one(list), y = k.int(2, 9);
	return [`${x} · ${y}`, String(x * y)];
}, "Vurma cədvəlini tez-tez təkrarla, tezliklə əzbər biləcəksən.");
var matchShare = (k, list) => () => k.pairs("Bölmə misallarını cavabları ilə birləşdir.", 4, () => {
	const x = k.one(list), y = k.int(2, 9);
	return [`${x * y} : ${x}`, String(y)];
}, "Hər bölməni vurma ilə yoxla.");
var BOXES = [
	[
		"qutunun",
		"karandaş",
		"✏️"
	],
	[
		"vazanın",
		"gül",
		"🌷"
	],
	[
		"səbətin",
		"yumurta",
		"🥚"
	],
	[
		"rəfin",
		"kitab",
		"📚"
	]
];
var boxes = (k, list) => () => {
	const x = k.int(3, 9), y = k.one(list), t = k.one(BOXES);
	return k.n(`${x} ${t[0]} hər birində ${y} ${t[1]} var. Cəmi neçə ${t[1]} var?`, x * y, `${x} · ${y} = ${x * y}.`, { v: t[2] });
};
var KIDS = [
	[
		"konfeti",
		"konfet",
		"🍬"
	],
	[
		"stikeri",
		"stiker",
		"⭐"
	],
	[
		"almanı",
		"alma",
		"🍎"
	]
];
var shared = (k, list) => () => {
	const y = k.one(list), q = k.int(2, 9), t = k.one(KIDS);
	return k.n(`${y * q} ${t[0]} ${y} uşağa bərabər payladılar. Hər uşağa neçə ${t[1]} düşdü?`, q, `${y * q} : ${y} = ${q}.`, { v: t[2] });
};
var written = (k, lo, hi, carry, look = "alt") => () => {
	let x = 0, y = 0;
	do {
		x = k.int(lo, hi);
		y = k.int(2, 9);
	} while (x * y > 999 || x % 10 === 0 || carry !== null && x % 10 * y > 9 !== carry);
	const a = x * y, e = `${open(x).split(" + ").map((p) => `${p} · ${y}`).join(" + ")} = ${a}.`;
	if (look === "alt") return k.n(`Hasili tap: ${x} · ${y}`, a, e, { v: `{alt_m_${x}_${y}}` });
	if (look === "seç") return k.near(`${x} · ${y} neçədir?`, a, e, { step: 10 });
	if (look === "yoxla") return k.c(`${x} · ${y} misalını necə ayırmaq olar?`, open(x).split(" + ").map((p) => `${p} · ${y}`).join(" + "), [open(x).split(" + ").map((p, i) => i ? p : `${p} · ${y}`).join(" + "), `${open(x)} + ${y}`], e);
	return k.n(`${x} · ${y} = ?`, a, e);
};
var divide = (k, lo, hi, rest, look = "n") => () => {
	let x = 0, y = 0;
	do {
		x = k.int(lo, hi);
		y = k.int(2, 9);
	} while (x / y < (lo > 99 ? 20 : 10) || x % y > 0 !== rest);
	const q = Math.floor(x / y), z = x % y, e = `${y} · ${q}${z ? ` + ${z}` : ""} = ${x}.`;
	if (look === "qalıq") return k.n(`${x} : ${y} bölməsində qalıq neçədir?`, z, `${x} : ${y} = ${q} (q ${z}). ${e}`);
	if (look === "sütun") return k.c(`${x} : ${y} neçədir?`, z ? `${q} (q ${z})` : String(q), z ? [`${q - 1} (q ${z})`, `${q} (q ${z === 1 ? 2 : z - 1})`] : [String(q + 1), String(q - 1)], e);
	return look === "n" ? k.n(`${x} : ${y} = ?`, q, `Yoxla: ${e}`) : k.near(`${x} : ${y} neçədir?`, q, e, { step: lo > 99 ? 10 : 1 });
};
var PLANE = [
	["f_kvadrat", "kvadrat"],
	["f_duzbucaqli", "düzbucaqlı"],
	["f_romb", "romb"],
	["f_trapesiya", "trapesiya"],
	["f_besbucaqli", "beşbucaqlı"],
	["f_ucbucaq", "üçbucaq"]
];
var SOLID = [
	["kub", "kub"],
	["kuboid", "kuboid"],
	["silindr", "silindr"],
	["konus", "konus"],
	["kure", "kürə"],
	["pir_dord", "piramida"]
];
var SIDES = [
	["uc_beraber", "bərabərtərəfli"],
	["uc_yanli", "bərabəryanlı"],
	["uc_muxtelif", "müxtəliftərəfli"]
];
var ANGLES = [
	["uc_duz", "düzbucaqlı"],
	["uc_iti", "itibucaqlı"],
	["uc_kor", "korbucaqlı"]
];
var LINES = [
	["duz_paralel", "paralel"],
	["duz_kesisen", "kəsişən, amma perpendikulyar deyil"],
	["duz_perpen", "perpendikulyar"]
];
/** A square is also a rhombus and a rectangle, and a cube is a cuboid, so they never stand side by side */
var alike = (a, b) => a === b || [a, b].sort().join() === "kub,kuboid" || (a === "kvadrat" || b === "kvadrat") && [a, b].some((x) => x === "romb" || x === "düzbucaqlı");
var see = (k, q, list, e) => () => {
	const [d, name] = k.one(list);
	return k.c(q, name, k.r.shuffle(list.filter((x) => !alike(x[1], name)).map((x) => x[1])).slice(0, 3), e(name), { v: `{${d}}` });
};
/** The same, but the child chooses among drawings */
var find = (k, list, what = "") => () => {
	const [d, name] = k.one(list);
	return k.c(`Hansı şəkildə ${name}${what} var?`, `{${d}}`, k.r.shuffle(list.filter((x) => !alike(x[1], name)).map((x) => `{${x[0]}}`)).slice(0, 3), `Burada ${name}${what} çəkilib.`);
};
var colored = (k, look) => () => {
	const n = k.int(3, 8), a = k.int(1, n - 1);
	return k.c(look === "qrup" ? "Narıncı dairələr bütün dairələrin hansı hissəsidir?" : look === "kesr" ? "Dairənin hansı hissəsi rənglidir?" : "Zolağın hansı hissəsi rənglidir?", `${a}/${n}`, [
		`${n - a}/${n}`,
		`${a}/${n + 1}`,
		`${n}/${a}`
	], `${n} bərabər hissədən ${a} hissə: ${said(a, n)}.`, { v: `{${look}_${a}_${n}}` });
};
var partOf = (k, top, look = "n") => () => {
	const n = k.int(top ? 3 : 2, 8), a = top ? k.int(2, n - 1) : 1, u = k.int(2, 9), e = `${n * u} : ${n} = ${u}${top ? `, ${u} · ${a} = ${u * a}` : ""}.`, q = `${n * u} ədədinin ${a}/${n} hissəsi neçədir?`;
	return look === "n" ? k.n(q, u * a, e) : k.near(q, u * a, e, { traps: top ? [u] : [n] });
};
var SAME = [
	["1/2", "2/4"],
	["1/2", "3/6"],
	["1/3", "2/6"],
	["2/3", "4/6"],
	["1/4", "2/8"],
	["3/4", "6/8"],
	["1/5", "2/10"]
];
var FIVE = [
	"bazar ertəsi",
	"çərşənbə axşamı",
	"çərşənbə",
	"cümə axşamı",
	"cümə"
];
var week = (k, step, lo, hi) => {
	for (;;) {
		const v = FIVE.map(() => k.int(lo, hi) * step);
		if (new Set(v).size === 5) return v;
	}
};
var readChart = (k, kind, ask) => () => {
	const v = week(k, 10, 1, 5), pic = { v: `{${kind}_${v.join("_")}}` }, i = k.int(0, 4), max = v.indexOf(Math.max(...v)), min = v.indexOf(Math.min(...v)), wrong = (d) => k.r.shuffle(FIVE.filter((_, j) => j !== d)).slice(0, 2);
	if (ask === "gün") return k.n(`Diaqram satılan biletlərin sayını göstərir. ${FIVE[i][0].toLocaleUpperCase("az")}${FIVE[i].slice(1)} günü neçə bilet satılıb?`, v[i], `Günü tap, sonra sola bax: ${v[i]}.`, pic);
	if (ask === "çox") return k.c("Ən çox bilet hansı gün satılıb?", FIVE[max], wrong(max), `Ən yüksək yer: ${v[max]} bilet.`, pic);
	if (ask === "az") return k.c("Ən az bilet hansı gün satılıb?", FIVE[min], wrong(min), `Ən aşağı yer: ${v[min]} bilet.`, pic);
	return k.n("Ən çox və ən az bilet satılan günlərin fərqi neçə biletdir?", v[max] - v[min], `${v[max]} − ${v[min]} = ${v[max] - v[min]}.`, pic);
};
var convert = (k, big1, small, by, hi, back = false) => () => {
	const x = k.int(2, hi);
	return back ? k.n(`${f(x * by)} ${small} neçə ${big1} edir?`, x, `${by === 1e3 ? "1 000" : by} ${small} = 1 ${big1}.`) : k.n(`${x} ${big1} neçə ${small} edir?`, x * by, `1 ${big1} = ${f(by)} ${small}, ona görə ${f(x * by)} ${small}.`);
};
var mixed = (k, big1, small, by, step = 1) => () => {
	const x = k.int(1, 8), y = k.int(1, by / step - 1) * step;
	return k.n(`${x} ${big1} ${y} ${small} neçə ${small} edir?`, x * by + y, `${f(x * by)} + ${y} = ${f(x * by + y)} ${small}.`);
};
var unit = (k, list, all, e) => () => {
	const [what, right, v] = k.one(list);
	return k.c(`${what} hansı vahidlə ölçmək rahatdır?`, right, all.filter((x) => x !== right).slice(0, 3), e, { v });
};
var BALLS = [
	"qırmızı",
	"sarı",
	"yaşıl",
	"göy"
];
var CHANCE = [
	"mütləq",
	"çox güman ki",
	"çətin ki",
	"mümkün deyil"
];
var chance = (k) => () => {
	const kind = k.int(0, 3), a = k.int(0, 1), o = 1 - a, bag = [0, 0];
	bag[a] = kind === 0 ? k.int(5, 8) : kind === 1 ? 7 : kind === 2 ? 1 : 0;
	bag[o] = kind === 0 ? 0 : kind === 1 ? 1 : kind === 2 ? 7 : k.int(5, 8);
	return k.c(`Torbadan baxmadan bir top çıxarırıq. ${BALLS[a][0].toLocaleUpperCase("az")}${BALLS[a].slice(1)} top çıxacaqmı?`, CHANCE[kind], CHANCE.filter((_, i) => i !== kind), [
		"Torbada yalnız belə toplar var.",
		"Belə toplar çoxdur.",
		"Belə top cəmi birdir.",
		"Torbada belə top yoxdur."
	][kind], { v: `{torba_${bag.join("_")}}` });
};
/** Exercises and tests of the Riyaziyyat lessons in riyaziyyat.ts. Numbers are drawn anew each time. */
var MATHS_QUESTIONS = {
	"riy-3-ucreqem": task((k) => [
		() => {
			const [h, t, o] = [
				k.int(1, 5),
				k.int(0, 7),
				k.int(1, 9)
			];
			return k.n("Kublar hansı ədədi göstərir?", h * 100 + t * 10 + o, `${h} yüzlük, ${t} onluq, ${o} təklik.`, { v: `{blok_${h}_${t}_${o}}` });
		},
		() => {
			const x = k.int(123, 987), d = digits(x), i = k.int(0, 2);
			return k.n(`${x} ədədində ${[
				"yüzlüklər",
				"onluqlar",
				"təkliklər"
			][i]} mərtəbəsində hansı rəqəm var?`, d[i], `${d[0]} yüzlük, ${d[1]} onluq, ${d[2]} təklik.`);
		},
		() => {
			const h = k.int(1, 9), t = k.int(1, 9), o = k.int(1, 9);
			return k.n(`${h} yüzlük, ${t} onluq və ${o} təklik hansı ədəddir?`, h * 100 + t * 10 + o, `${h * 100} + ${t * 10} + ${o}.`);
		},
		() => k.m("Bərabər olanları birləşdir.", [
			["10 təklik", "1 onluq"],
			["10 onluq", "1 yüzlük"],
			["10 yüzlük", "1 000"]
		], "Hər mərtəbə əvvəlkindən 10 dəfə böyükdür.")
	], (k) => [
		() => {
			let x = 0;
			do
				x = k.int(123, 987);
			while (new Set(digits(x)).size < 3 || digits(x).includes(0));
			const d = digits(x), i = k.int(0, 2), a = d[i] * [
				100,
				10,
				1
			][i];
			return k.c(`${x} ədədində ${d[i]} rəqəminin mərtəbə qiyməti neçədir?`, String(a), [
				100,
				10,
				1
			].map((w) => String(d[i] * w)), `${d[i]} rəqəmi ${[
				"yüzlüklər",
				"onluqlar",
				"təkliklər"
			][i]} mərtəbəsindədir: ${a}.`);
		},
		() => {
			const h = k.int(2, 9), o = k.int(1, 9);
			return k.near(`${h} yüzlük və ${o} təklik hansı ədəddir?`, h * 100 + o, "Onluq yoxdur, yerinə 0 yazırıq.", { traps: [h * 10 + o, h * 100 + o * 10] });
		},
		() => {
			const x = k.int(12, 98) * 10 + 9;
			return k.n(`${x} ədədindən sonra hansı ədəd gəlir?`, x + 1, `${x} + 1 = ${x + 1}.`);
		},
		() => {
			const s = k.int(1, 6) * 100 + 50;
			return k.n(`Sıranı davam etdir: ${s}, ${s + 50}, ${s + 100}, ...`, s + 150, "Hər ədəd 50 vahid artır.");
		},
		() => {
			const x = k.int(2, 9);
			return k.n(`${x} yüzlükdə neçə onluq var?`, x * 10, `1 yüzlük 10 onluqdur, ${x} yüzlük ${x * 10} onluq.`);
		}
	]),
	"riy-3-forma": task((k) => [
		() => {
			const x = k.int(121, 989);
			return k.n(`"${words(x)}" rəqəmlərlə necə yazılır?`, x, `${open(x)} = ${x}.`);
		},
		() => {
			const x = k.int(121, 989), d = digits(x);
			return k.c(`${x} ədədinin açıq şəkli hansıdır?`, open(x), [`${d[0]} + ${d[1]} + ${d[2]}`, open(d[0] * 100 + d[2] * 10 + d[1] + (d[1] === d[2] ? 1 : 0))], "Hər rəqəmin mərtəbə qiymətini yazırıq.");
		},
		() => {
			const h = k.int(1, 9), t = k.int(1, 9), o = k.int(1, 9);
			return k.n(`${h * 100} + ${t * 10} + ${o} = ?`, h * 100 + t * 10 + o, `${words(h * 100 + t * 10 + o)}.`);
		},
		() => k.pairs("Ədədi sözlərlə yazılışı ilə birləşdir.", 3, () => {
			const x = k.int(1, 9) * 100 + k.one([
				5,
				50,
				15
			]);
			return [String(x), words(x)];
		}, "0 rəqəmi oxunmur, amma yerini saxlayır.")
	], (k) => [
		() => {
			const h = k.int(2, 9), o = k.int(1, 9), x = h * 100 + o;
			return k.near(`"${words(x)}" hansı ədəddir?`, x, "Onluq yoxdur, yerinə 0 yazılır.", { traps: [h * 100 + o * 10, h * 10 + o] });
		},
		() => {
			const h = k.int(1, 8), t = k.int(1, 8), o = k.int(1, 9), x = h * 100 + t * 10 + 10 + o;
			return k.n(`${h} yüzlük, ${t} onluq və ${10 + o} təklik hansı ədəddir?`, x, `${10 + o} təklik 1 onluq və ${o} təklikdir: ${x}.`);
		},
		() => {
			const x = k.int(21, 98) * 10;
			return k.n(`${x} = ? onluq`, x / 10, `${x} : 10 = ${x / 10} onluq.`);
		},
		() => {
			const x = k.int(211, 989), h = Math.floor(x / 100) * 100;
			return k.n(`${x} = ${h} + ?`, x - h, `${x} − ${h} = ${x - h}.`);
		},
		() => {
			const x = k.int(121, 989);
			return k.c(`${x} necə oxunur?`, words(x), [words(x > 890 ? x - 100 : x + 100), words(x % 100 > 89 ? x - 10 : x + 10)], `${open(x)}.`);
		}
	]),
	"riy-3-muqayise": task((k) => [
		() => {
			const x = k.int(101, 989);
			return k.sign(x, k.int(101, 989));
		},
		() => {
			const h = k.int(1, 9) * 100, x = h + k.int(10, 99);
			return k.sign(x, h + k.int(10, 99), void 0, void 0, "Yüzlüklər eynidir, onluqlara və təkliklərə bax.");
		},
		() => {
			const p = /* @__PURE__ */ new Set();
			while (p.size < 4) p.add(k.int(120, 980));
			const s = [...p].sort((x, y) => x - y);
			return k.o("Artan sıra ilə düz: kiçikdən böyüyə.", s.map(String), `${s.join(" < ")}.`);
		},
		() => {
			const h = k.int(3, 8) * 100, x = h + k.int(2, 8) * 10;
			return k.c(`Oxda işarələnən ədəd ${h + 50 > x ? h + 50 : h + 10} ədədindən böyükdür, yoxsa kiçik?`, x > (h + 50 > x ? h + 50 : h + 10) ? "böyükdür" : "kiçikdir", ["böyükdür", "kiçikdir"], "Sağdakı ədəd həmişə böyükdür.", { v: `{ox_${h}_${h + 100}_${x}}` });
		}
	], (k) => [
		() => {
			const p = /* @__PURE__ */ new Set();
			while (p.size < 4) p.add(k.int(120, 980));
			const s = [...p].sort((x, y) => y - x);
			return k.c(`Ən böyük ədəd hansıdır? (${k.r.shuffle(s).join(", ")})`, String(s[0]), s.slice(1).map(String), "Əvvəlcə yüzlüklərə bax.");
		},
		() => {
			const p = /* @__PURE__ */ new Set(), h = k.int(2, 9) * 100;
			while (p.size < 4) p.add(h + k.int(1, 99));
			const s = [...p].sort((x, y) => y - x);
			return k.o("Azalan sıra ilə düz: böyükdən kiçiyə.", s.map(String), `${s.join(" > ")}.`);
		},
		() => {
			const t = k.int(11, 97) * 10, o = k.int(1, 4);
			return k.sign(t + o, t + o + k.int(-1, 1));
		},
		() => {
			const x = k.int(210, 880);
			return k.c(`Hansı ədəd ${x} ədədindən kiçikdir?`, String(x - k.int(1, 90)), [String(x + k.int(1, 40)), String(x + k.int(41, 90))], "Kiçik ədəd ədəd oxunda solda durur.");
		},
		() => {
			const d = k.r.shuffle([
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			]).slice(0, 3), s = [...d].sort((x, y) => y - x);
			return k.n(`${d.join(", ")} rəqəmlərindən düzələn ən böyük üçrəqəmli ədəd hansıdır?`, Number(s.join("")), "Ən böyük rəqəmi yüzlüklər mərtəbəsinə qoy.");
		}
	]),
	"riy-3-yuvarlaq": task((k) => [
		() => {
			let x = 0;
			do
				x = k.int(21, 98);
			while (x % 10 === 0);
			const a = round(x, 10), t = Math.floor(x / 10) * 10;
			return k.n(`${x} ədədini onluğa qədər yuvarlaqlaşdır.`, a, `Təklik ${x % 10}: ${x % 10 < 5 ? "5-dən kiçikdir, onluq dəyişmir" : "onluq 1 vahid artır"}. ${x} ≈ ${a}.`, { v: `{ox_${t}_${t + 10}_${x}}` });
		},
		() => {
			let x = 0;
			do
				x = k.int(121, 988);
			while (x % 10 === 0);
			return k.near(`${x} ədədini onluğa qədər yuvarlaqlaşdır.`, round(x, 10), `${x} ≈ ${round(x, 10)}.`, {
				step: 10,
				traps: [round(x, 10) === x - x % 10 ? x - x % 10 + 10 : x - x % 10, round(x, 100)]
			});
		},
		() => {
			let x = 0;
			do
				x = k.int(121, 988);
			while (x % 100 === 0);
			return k.n(`${x} ədədini yüzlüyə qədər yuvarlaqlaşdır.`, round(x, 100), `Onluq ${digits(x)[1]}: ${x} ≈ ${f(round(x, 100))}.`);
		},
		() => k.c("≈ işarəsi nə deməkdir?", "Təqribən bərabərdir", ["Böyükdür", "Bərabər deyil"], "77 ≈ 80: təxminən bərabərdir.")
	], (k) => [
		() => {
			let x = 0;
			do
				x = k.int(121, 988);
			while (x % 10 === 0);
			return k.n(`${x} ≈ ? (onluğa qədər)`, round(x, 10), `Təklik ${x % 10}, deməli ${round(x, 10)}.`);
		},
		() => {
			let x = 0;
			do
				x = k.int(121, 940);
			while (x % 100 === 0);
			return k.near(`${x} ≈ ? (yüzlüyə qədər)`, round(x, 100), `Onluğa bax: ${digits(x)[1]}.`, {
				step: 100,
				traps: [round(x, 10)]
			});
		},
		() => {
			const a = k.int(3, 9) * 10;
			return k.c(`Hansı ədəd onluğa qədər yuvarlaqlaşdırılanda ${a} alınır?`, String(a + k.one([
				-4,
				-3,
				2,
				4
			])), [String(a + 7), String(a - 8)], `${a - 5} ilə ${a + 4} arasındakı ədədlər ${a} olur.`);
		},
		() => {
			const t = k.int(2, 9) * 10 + 5;
			return k.n(`Sonu 5 ilə bitən ${t} ədədi onluğa qədər neçə olur?`, t + 5, "Təklik 5 olanda onluq artır.");
		},
		() => {
			const x = k.int(3, 8) * 100 + k.one([
				12,
				23,
				34,
				41
			]);
			return k.c(`Muzeyə ${x} nəfər gəldi. Təxminən neçə yüz nəfər?`, String(round(x, 100)), [String(round(x, 100) + 100), String(round(x, 100) - 100)], `${x} ≈ ${round(x, 100)}.`, { v: "🏛️" });
		}
	]),
	"riy-3-top": task((k) => [
		sum(k, "yox"),
		sum(k, "yox", "sətir"),
		sum(k, "yox", "seç"),
		sum(k, "yox", "hekayə")
	], (k) => [
		sum(k, "yox"),
		sum(k, "yox", "sətir"),
		sum(k, "yox", "seç"),
		sum(k, "yox", "boş"),
		() => {
			const h = k.int(2, 7), o = k.int(1, 4), y = k.int(1, 5);
			return k.near(`${h}0${o} + ${y} neçədir?`, h * 100 + o + y, "Təkliyi təkliyə əlavə edirik.", { traps: [h * 100 + o + y * 10, h * 100 + o + y * 100] });
		}
	]),
	"riy-3-top_onluq": task((k) => [
		sum(k, "onluq"),
		sum(k, "onluq"),
		sum(k, "onluq", "seç"),
		() => {
			const s = k.int(11, 18);
			return k.c(`${s} təklik nə qədərdir?`, `1 onluq ${s - 10} təklik`, [`${s - 10} onluq 1 təklik`, `1 yüzlük ${s - 10} təklik`], "10 təklik 1 onluqdur.");
		}
	], (k) => [
		sum(k, "onluq"),
		sum(k, "onluq", "sətir"),
		sum(k, "onluq", "seç"),
		sum(k, "onluq", "hekayə"),
		sum(k, "onluq", "boş")
	]),
	"riy-3-top_yuzluk": task((k) => [
		sum(k, "yüzlük"),
		sum(k, "yüzlük"),
		sum(k, "yüzlük", "seç"),
		() => {
			const s = k.int(11, 18);
			return k.n(`${s} onluq hansı ədəddir?`, s * 10, `10 onluq 100, ${s - 10} onluq ${(s - 10) * 10}.`);
		}
	], (k) => [
		sum(k, "yüzlük"),
		sum(k, "yüzlük", "sətir"),
		sum(k, "yüzlük", "seç"),
		sum(k, "yüzlük", "hekayə"),
		() => {
			const x = k.int(5, 9) * 10 + k.int(1, 4), y = k.int(6, 9) * 10 + k.int(1, 5);
			return k.n(`${x} + ${y} = ?`, x + y, `Onluqların cəmi 10-dan çoxdur: ${x + y}.`, { v: `{alt_a_${x}_${y}}` });
		}
	]),
	"riy-3-top_iki": task((k) => [
		sum(k, "iki"),
		sum(k, "iki"),
		sum(k, "iki", "seç"),
		() => {
			const x = k.int(92, 99), y = k.int(100 - x, 9);
			return k.n(`${x} + ${y} = ?`, x + y, `${x} + ${100 - x} = 100${y > 100 - x ? `, üstəgəl ${x + y - 100}` : ""}.`);
		}
	], (k) => [
		sum(k, "iki"),
		sum(k, "iki", "sətir"),
		sum(k, "iki", "seç"),
		sum(k, "iki", "hekayə"),
		sum(k, "iki", "boş")
	]),
	"riy-3-top_uc": task((k) => [
		() => {
			const x = [
				k.int(110, 330),
				k.int(110, 330),
				k.int(110, 330)
			], a = x[0] + x[1] + x[2];
			return k.n(`Cəmi tap: ${x.join(" + ")}`, a, `${x[0] + x[1]} + ${x[2]} = ${a}.`, { v: `{alt_a_${x.join("_")}}` });
		},
		() => {
			const o = k.int(1, 9), x = k.int(11, 18) * 10 + o, y = k.int(1, 4) * 10 + 10 - o, z = k.int(101, 199);
			return k.c(`${x} + ${z} + ${y}: əvvəl hansı ikisini toplamaq asandır?`, `${x} və ${y}`, [`${x} və ${z}`, `${z} və ${y}`], `${x} + ${y} = ${x + y}, yuvarlaq ədəd.`);
		},
		() => {
			const o = k.int(1, 9), x = k.int(2, 6) * 10 + o, y = k.int(1, 3) * 10 + 10 - o, z = k.int(1, 6) * 100;
			return k.n(`${x} + ${z} + ${y} = ?`, x + y + z, `${x} + ${y} = ${x + y}, sonra ${z} əlavə et.`);
		},
		() => {
			const x = [
				k.int(20, 60),
				k.int(20, 60),
				k.int(20, 60)
			];
			return k.n(`Üç gündə ${x[0]}, ${x[1]} və ${x[2]} səhifə oxudun. Cəmi neçə səhifə?`, x[0] + x[1] + x[2], `${x.join(" + ")} = ${x[0] + x[1] + x[2]}.`, { v: "📖" });
		}
	], (k) => [
		() => {
			const x = [
				k.int(110, 330),
				k.int(30, 99),
				k.int(110, 330)
			], a = x[0] + x[1] + x[2];
			return k.n(`Hesabla: ${x.join(" + ")}`, a, `${x[0] + x[1]} + ${x[2]} = ${a}.`, { v: `{alt_a_${x.join("_")}}` });
		},
		() => k.c("Toplananların yerini dəyişsək, cəm necə olar?", "Dəyişməz", ["Artar", "Azalar"], "2 + 3 də, 3 + 2 də 5 edir."),
		() => {
			const t = k.int(1, 9) * 10, z = k.int(2, 8) * 100;
			return k.near(`${t} + ${z} + ${100 - t} neçədir?`, z + 100, `${t} + ${100 - t} = 100.`, {
				step: 100,
				traps: [z + 90]
			});
		},
		() => {
			const x = [
				k.int(2, 9),
				k.int(2, 9),
				k.int(2, 9),
				k.int(2, 9)
			];
			return k.n(`${x.join(" + ")} = ?`, x.reduce((p, q) => p + q), "Cəmi 10 edən cütləri axtar.");
		},
		() => {
			const x = [
				k.int(98, 180),
				k.int(98, 180),
				k.int(98, 180)
			];
			return k.n(`Üç sinif paralelində ${x[0]}, ${x[1]} və ${x[2]} şagird var. Cəmi neçə şagird var?`, x[0] + x[1] + x[2], `${x.join(" + ")} = ${x[0] + x[1] + x[2]}.`, { v: "🏫" });
		}
	]),
	"riy-3-top_usul": task((k) => [
		() => {
			const h = k.int(1, 6) * 100, d = k.int(1, 4), y = k.int(11, 60);
			return k.n(`${h + 100 - d} + ${y} = ?`, h + 100 - d + y, `${h + 100} + ${y - d} = ${h + 100 + y - d}.`);
		},
		() => {
			const d = k.int(2, 4), x = k.int(12, 48) * 10 - d, y = k.int(21, 69);
			return k.c(`${x} + ${y} misalını necə asanlaşdırarıq?`, `${x + d} + ${y - d}`, [`${x + d} + ${y + d}`, `${x + d} + ${y}`], `Birinə ${d} əlavə etdik, o birindən ${d} çıxdıq.`);
		},
		() => {
			const [x, y] = addends(k, "onluq"), p = digits(x), q = digits(y);
			return k.n(`${(p[0] + q[0]) * 100} + ${(p[1] + q[1]) * 10} + ${p[2] + q[2]} = ?`, x + y, `Bu, ${x} + ${y} misalının mərtəbələrə ayrılmış cavabıdır: ${x + y}.`);
		},
		() => {
			const [x, y] = addends(k, "yox");
			return k.c(`${x} + ${y} misalını mərtəbələrə ayır.`, `${digits(x)[0] * 100 + digits(y)[0] * 100} + ${(digits(x)[1] + digits(y)[1]) * 10} + ${digits(x)[2] + digits(y)[2]}`, [`${digits(x)[0] + digits(y)[0]} + ${digits(x)[1] + digits(y)[1] + 10} + ${digits(x)[2] + digits(y)[2]}`, `${digits(x)[0] * 100 + digits(y)[0] * 100 + 100} + ${(digits(x)[1] + digits(y)[1]) * 10} + ${digits(x)[2] + digits(y)[2]}`], `Cavab ${x + y}.`);
		}
	], (k) => [
		() => {
			const d = k.int(1, 4), x = k.int(2, 7) * 100 - d, y = k.int(101, 250);
			return k.n(`Asan yolla hesabla: ${x} + ${y}`, x + y, `${x + d} + ${y - d} = ${x + y}.`);
		},
		() => {
			const d = k.int(1, 4), x = k.int(2, 8) * 100 - d;
			return k.n(`${x} ədədinə neçə əlavə etsək, ${x + d} olar?`, d, `${x + d} − ${x} = ${d}.`);
		},
		() => {
			const x = k.int(21, 79) * 10;
			return k.n(`${x} + ? = 1 000`, 1e3 - x, `1 000 − ${x} = ${1e3 - x}.`);
		},
		sum(k, "onluq", "seç"),
		sum(k, "iki", "sətir")
	]),
	"riy-3-cix": task((k) => [
		minus(k, "yox"),
		minus(k, "yox", "sətir"),
		() => k.m("578 − 143 = 435. Hansı necə adlanır?", [
			["578", "azalan"],
			["143", "çıxılan"],
			["435", "fərq"]
		], "Azalandan çıxılanı çıxırıq, fərq alınır."),
		minus(k, "yox", "hekayə")
	], (k) => [
		minus(k, "yox"),
		minus(k, "yox", "sətir"),
		minus(k, "yox", "seç"),
		minus(k, "yox", "yoxla"),
		minus(k, "yox", "hekayə")
	]),
	"riy-3-cix_onluq": task((k) => [
		minus(k, "onluq"),
		minus(k, "onluq"),
		minus(k, "onluq", "seç"),
		() => {
			const t = k.int(3, 8), o = k.int(1, 4);
			return k.c(`${t} onluq ${o} təklikdən 1 onluq ayırıb təkliklərə versək, nə alınar?`, `${t - 1} onluq ${o + 10} təklik`, [`${t} onluq ${o + 10} təklik`, `${t - 1} onluq ${o + 1} təklik`], "Onluq bir vahid azalır, təklik 10 vahid artır.");
		}
	], (k) => [
		minus(k, "onluq"),
		minus(k, "onluq", "sətir"),
		minus(k, "onluq", "seç"),
		minus(k, "onluq", "yoxla"),
		minus(k, "onluq", "hekayə")
	]),
	"riy-3-cix_yuzluk": task((k) => [
		minus(k, "yüzlük"),
		minus(k, "yüzlük"),
		minus(k, "yüzlük", "seç"),
		() => k.n("1 yüzlük neçə onluqdur?", 10, "100 = 10 onluq.", { v: "{blok_1_0_0}" })
	], (k) => [
		minus(k, "yüzlük"),
		minus(k, "yüzlük", "sətir"),
		minus(k, "yüzlük", "seç"),
		minus(k, "yüzlük", "yoxla"),
		minus(k, "yüzlük", "hekayə")
	]),
	"riy-3-cix_iki": task((k) => [
		minus(k, "iki"),
		minus(k, "iki"),
		minus(k, "iki", "seç"),
		() => {
			const x = k.int(2, 9) * 100, y = k.int(11, 89);
			return k.n(`${x} − ${y} = ?`, x - y, `Yoxla: ${x - y} + ${y} = ${x}.`, { v: `{alt_s_${x}_${y}}` });
		}
	], (k) => [
		minus(k, "iki"),
		minus(k, "iki", "sətir"),
		minus(k, "iki", "seç"),
		minus(k, "iki", "hekayə"),
		() => {
			const x = k.int(2, 8) * 100 + k.int(1, 5), y = k.int(16, 99);
			return k.n(`Diqqətli ol: ${x} − ${y} = ?`, x - y, `Onluqda 0 var, əvvəl yüzlükdən ayırırıq. Cavab ${x - y}.`, { v: `{alt_s_${x}_${y}}` });
		}
	]),
	"riy-3-cix_usul": task((k) => [
		() => {
			const d = k.int(1, 4), y = k.int(3, 8) * 10 - d, x = k.int(110, 190);
			return k.c(`${x} − ${y} misalını necə asanlaşdırarıq?`, `${x + d} − ${y + d}`, [`${x} − ${y + d}`, `${x - d} − ${y + d}`], `Hər ikisinə ${d} əlavə etsək, fərq dəyişmir.`);
		},
		() => {
			const d = k.int(1, 4), y = k.int(2, 5) * 100 - d, x = y + k.int(110, 300);
			return k.n(`Asan yolla hesabla: ${x} − ${y}`, x - y, `${x + d} − ${y + d} = ${x - y}.`);
		},
		() => {
			const o = k.int(11, 49), h = k.int(2, 8) * 100, m = k.int(2, 5) * 10;
			return k.n(`${h + o} − ${o} − ${m} = ?`, h - m, `${h + o} − ${o} = ${h}, ${h} − ${m} = ${h - m}.`);
		},
		() => {
			const a = k.int(8, 10), d = k.int(25, 31), y = k.int(3, 9);
			return k.n(`Qızın ${a}, atasının ${a + d} yaşı var. ${y} ildən sonra yaş fərqi neçə olacaq?`, d, "Hər ikisi eyni qədər böyüyür, fərq dəyişmir.", { v: "👨‍👧" });
		}
	], (k) => [
		() => {
			const d = k.int(1, 4), y = k.int(2, 6) * 100 - d, x = y + k.int(105, 290);
			return k.n(`${x} − ${y} = ?`, x - y, `${x + d} − ${y + d} = ${x - y}.`);
		},
		() => {
			const o = k.int(11, 49), h = k.int(2, 8) * 100, m = k.int(2, 4) * 10;
			return k.c(`${h + o} − ${o + m}: çıxılanı necə ayırmaq rahatdır?`, `${o} və ${m}`, [`${o + m - 1} və 1`, `${o + 5} və ${m - 5}`], `${h + o} − ${o} = ${h}, sonra ${m} çıx.`);
		},
		() => k.c("Azalana və çıxılana 5 əlavə etsək, fərq necə dəyişər?", "Dəyişməz", ["5 artar", "10 artar"], "Yaş fərqi kimi: hər ikisi eyni qədər böyüyür."),
		minus(k, "iki", "sətir"),
		minus(k, "onluq", "seç")
	]),
	"riy-3-teqribi": task((k) => [
		() => {
			const x = k.int(110, 480), y = k.int(110, 480);
			return k.n(`Yüzlüyə qədər yuvarlaqlaşdırıb topla: ${x} + ${y}`, round(x, 100) + round(y, 100), `${round(x, 100)} + ${round(y, 100)} = ${f(round(x, 100) + round(y, 100))}.`);
		},
		() => {
			const x = k.int(510, 940), y = k.int(110, 440);
			return k.n(`Yüzlüyə qədər yuvarlaqlaşdırıb çıx: ${x} − ${y}`, round(x, 100) - round(y, 100), `${round(x, 100)} − ${round(y, 100)}.`);
		},
		() => {
			const x = k.int(21, 88), y = k.int(21, 88);
			return k.n(`Onluğa qədər yuvarlaqlaşdırıb topla: ${x} + ${y}`, round(x, 10) + round(y, 10), `${round(x, 10)} + ${round(y, 10)}.`);
		},
		() => {
			const x = k.int(210, 390), y = k.int(210, 390), s = round(x + y, 100);
			return k.c(`Stol ${x} manat, şkaf ${y} manatdır. Təxminən neçə manat lazımdır?`, String(s), [String(s + 300), String(s - 300)], `Dəqiq cavab ${x + y}, bu da ${s} ədədinə yaxındır.`, { v: "🛒" });
		}
	], (k) => [
		() => {
			const x = k.int(110, 440), y = k.int(110, 440);
			return k.near(`${x} + ${y} təxminən neçədir? (yüzlüyə qədər)`, round(x, 100) + round(y, 100), `${round(x, 100)} + ${round(y, 100)}.`, { step: 100 });
		},
		() => {
			const x = k.int(510, 890), y = k.int(110, 390);
			return k.near(`${x} − ${y} təxminən neçədir? (onluğa qədər)`, round(x, 10) - round(y, 10), `${round(x, 10)} − ${round(y, 10)}.`, { step: 50 });
		},
		() => k.c("Hansı üsul dəqiq cavaba daha yaxın olur?", "Onluğa qədər yuvarlaqlaşdırma", ["Yüzlüyə qədər yuvarlaqlaşdırma", "Heç biri"], "Onluq kiçikdir, ona görə səhv də az olur."),
		() => {
			const x = k.int(210, 290), y = k.int(310, 390);
			return k.c(`${x} və ${y} manatlıq iki şey alırsan. 800 manat çatarmı?`, "Bəli", ["Xeyr"], `Ən çoxu 300 + 400 = 700 manat edər. Dəqiq: ${x + y}.`, { v: "💰" });
		},
		() => {
			const [x, y] = addends(k, "iki"), a = x + y, w = a > 500 ? a - 300 : a + 300;
			return k.c(`${x} + ${y} üçün hansı cavab ağlabatandır?`, String(a), [String(w), String(a + 1e3)], `Təxminən ${round(x, 100)} + ${round(y, 100)} = ${f(round(x, 100) + round(y, 100))}.`);
		}
	]),
	"riy-3-cedvel": task((k) => [
		times(k, [6, 7]),
		times(k, [6, 7], "seç"),
		matchTimes(k, [6, 7]),
		boxes(k, [6, 7])
	], (k) => [
		times(k, [6, 7]),
		times(k, [6, 7], "seç"),
		() => {
			const x = k.int(3, 9), y = k.one([6, 7]);
			return k.n(`▢ · ${y} = ${x * y}. Boş xanada hansı ədəd olmalıdır?`, x, `${x * y} : ${y} = ${x}.`);
		},
		boxes(k, [6, 7]),
		() => k.c("8 · 7 misalını necə hissələrə ayırmaq olar?", "8 · 5 və 8 · 2", ["8 · 5 və 8 · 3", "4 · 7 və 2 · 7"], "7 = 5 + 2, ona görə 40 + 16 = 56.")
	]),
	"riy-3-vurma8": task((k) => [
		times(k, [8, 9]),
		() => {
			const x = k.int(3, 9);
			return k.n(`Fəndlə hesabla: 9 · ${x}`, 9 * x, `${x * 10} − ${x} = ${9 * x}.`);
		},
		matchTimes(k, [
			8,
			9,
			10
		]),
		boxes(k, [
			8,
			9,
			10
		])
	], (k) => [
		times(k, [8, 9]),
		times(k, [8, 9], "seç"),
		() => {
			const x = k.int(2, 10);
			return k.n(`${x} · 10 = ?`, x * 10, "Sağına bir 0 yazırıq.");
		},
		() => {
			const x = k.int(3, 9);
			return k.n(`${x} hörümçəyin cəmi neçə ayağı var? (Bir hörümçəyin 8 ayağı var.)`, x * 8, `${x} · 8 = ${x * 8}.`, { v: "🕷️" });
		},
		() => {
			const x = k.int(4, 9);
			return k.c(`${x} · 9 hansına bərabərdir?`, `${x * 10} − ${x}`, [`${x * 10} − 9`, `${x * 10} + ${x}`], `9 = 10 − 1, ona görə bir dəfə ${x} çıxırıq.`);
		}
	]),
	"riy-3-bolme2": task((k) => [
		share(k, [
			2,
			3,
			4,
			5
		]),
		share(k, [
			2,
			3,
			4,
			5
		], "aile"),
		matchShare(k, [
			2,
			3,
			4,
			5
		]),
		shared(k, [
			2,
			3,
			4,
			5
		])
	], (k) => [
		share(k, [2, 3]),
		share(k, [4, 5], "seç"),
		share(k, [
			2,
			3,
			4,
			5
		], "aile"),
		shared(k, [
			2,
			3,
			4,
			5
		]),
		() => {
			const x = k.int(2, 9);
			return k.c(`0 : ${x} neçədir?`, "0", [String(x), "Bölmək olmaz"], "Heç nəyi paylasan, hərəyə 0 düşər. Yalnız 0-a bölmək olmaz.");
		}
	]),
	"riy-3-bolme6": task((k) => [
		share(k, [6, 7]),
		share(k, [6, 7], "aile"),
		matchShare(k, [6, 7]),
		shared(k, [6, 7])
	], (k) => [
		share(k, [6]),
		share(k, [7]),
		share(k, [6, 7], "seç"),
		shared(k, [6, 7]),
		() => {
			const x = k.int(2, 8);
			return k.n(`${x * 7} gün neçə həftədir?`, x, `1 həftə 7 gündür: ${x * 7} : 7 = ${x}.`, { v: "📅" });
		}
	]),
	"riy-3-bolme8": task((k) => [
		share(k, [8, 9]),
		share(k, [8, 9], "aile"),
		matchShare(k, [
			8,
			9,
			10
		]),
		shared(k, [8, 9])
	], (k) => [
		share(k, [8]),
		share(k, [9]),
		share(k, [8, 9], "seç"),
		() => {
			const x = k.int(3, 10);
			return k.n(`${x * 10} yumurtanı onluq qablara yığdılar. Neçə qab lazım oldu?`, x, `${x * 10} : 10 = ${x}.`, { v: "🥚" });
		},
		() => {
			const y = k.one([8, 9]), q = k.int(3, 9);
			return k.c(`${y * q} : ${y} = ${q} misalını necə yoxlayarıq?`, `${q} · ${y}`, [`${y * q} + ${y}`, `${y * q} − ${q}`], "Bölməni vurma ilə yoxlayırıq.");
		}
	]),
	"riy-3-mechul": task((k) => {
		const pair = () => [k.int(3, 9), k.int(3, 9)];
		return [
			() => {
				const [x, y] = pair();
				return k.n(`${x} · ? = ${x * y}`, y, `${x * y} : ${x} = ${y}.`);
			},
			() => {
				const [x, y] = pair();
				return k.n(`? : ${x} = ${y}`, x * y, `Bölünəni tapmaq üçün vur: ${y} · ${x} = ${x * y}.`);
			},
			() => {
				const [x, y] = pair();
				return k.n(`${x * y} : ? = ${y}`, x, `${x * y} : ${y} = ${x}.`);
			},
			() => k.m("Nəyi necə tapırıq?", [
				["? · 5 = 35", "35 : 5"],
				["? : 5 = 7", "7 · 5"],
				["45 : ? = 9", "45 : 9"]
			], "Bölünən gizlidirsə, vururuq, qalan hallarda bölürük.")
		];
	}, (k) => {
		const pair = () => [k.int(3, 9), k.int(3, 9)];
		return [
			() => {
				const [x, y] = pair();
				return k.n(`? · ${x} = ${x * y}`, y, `${x * y} : ${x} = ${y}.`);
			},
			() => {
				const [x, y] = pair();
				return k.near(`? : ${x} = ${y}. Məchul neçədir?`, x * y, `${x} · ${y} = ${x * y}.`, {
					step: x,
					traps: [x + y]
				});
			},
			() => {
				const [x, y] = pair();
				return k.n(`${x * y} : ? = ${x}`, y, `${x * y} : ${x} = ${y}.`);
			},
			() => {
				const [x, y] = pair();
				return k.n(`Üçbucağın yuxarısında hansı ədəd gizlənib? (${x} və ${y})`, x * y, `${x} · ${y} = ${x * y}.`, { v: `{aile_0_${x}_${y}}` });
			},
			() => {
				const [x, y] = pair();
				return k.n(`Bir ədədi ${x} ədədinə böldüm, ${y} alındı. Hansı ədədi böldüm?`, x * y, `${y} · ${x} = ${x * y}.`, { v: "🤔" });
			}
		];
	}),
	"riy-3-ardicil": task((k) => {
		const abc = () => [
			k.int(2, 9),
			k.int(2, 9),
			k.int(2, 9)
		];
		return [
			() => {
				const [x, y, z] = abc();
				return k.n(`${x} + ${y} · ${z} = ?`, x + y * z, `Əvvəl vurma: ${y} · ${z} = ${y * z}, sonra ${x} + ${y * z}.`);
			},
			() => {
				const [x, y, z] = abc();
				return k.n(`(${x} + ${y}) · ${z} = ?`, (x + y) * z, `Əvvəl mötərizə: ${x + y}, sonra ${x + y} · ${z}.`);
			},
			() => {
				const [x, y, z] = abc(), a = x * 10;
				return k.n(`${a} − ${y} + ${z} = ?`, a - y + z, `Soldan sağa: ${a - y} + ${z}.`);
			},
			() => k.o("Əməllərin sırasını düz.", [
				"mötərizə",
				"vurma və bölmə",
				"toplama və çıxma"
			], "Mötərizə həmişə birincidir.")
		];
	}, (k) => {
		const abc = () => [
			k.int(2, 9),
			k.int(2, 9),
			k.int(2, 9)
		];
		return [
			() => {
				const [x, y, z] = abc();
				return k.near(`${x} + ${y} · ${z} neçədir?`, x + y * z, `Əvvəl ${y} · ${z} = ${y * z}.`, {
					step: 2,
					traps: [(x + y) * z]
				});
			},
			() => {
				const [x, y, z] = abc();
				return k.n(`${50 + x} − ${y * z} : ${z} = ?`, 50 + x - y, `Əvvəl bölmə: ${y * z} : ${z} = ${y}.`);
			},
			() => {
				const [x, y, z] = abc();
				return k.n(`${x} · (${y + z} − ${z}) = ?`, x * y, `Mötərizədə ${y} alınır, ${x} · ${y} = ${x * y}.`);
			},
			() => {
				const [x, y, z] = abc();
				return k.c(`${40 + x} − ${y} · ${z} ifadəsində hansı əməl birincidir?`, "vurma", ["çıxma", "fərqi yoxdur"], "Vurma çıxmadan qabaq gəlir.");
			},
			() => {
				const y = k.int(2, 5), x = k.int(2, 6);
				return k.n(`${x} qutunun hər birində ${y + 3} konfet var idi. ${y} konfet yedilər. Neçəsi qaldı?`, x * (y + 3) - y, `${x} · ${y + 3} − ${y} = ${x * (y + 3) - y}.`, { v: "🍬" });
			}
		];
	}),
	"riy-3-deyisen": task((k) => [
		() => {
			const x = k.int(5, 40), a = k.int(3, 20);
			return k.n(`a = ${a} olduqda ${x} + a neçədir?`, x + a, `${x} + ${a} = ${x + a}.`);
		},
		() => {
			const x = k.int(3, 9), b = k.int(3, 9);
			return k.n(`b = ${b} olduqda ${x} · b neçədir?`, x * b, `${x} · ${b} = ${x * b}.`);
		},
		() => {
			const s = k.int(3, 9), p = k.r.shuffle([
				2,
				4,
				5,
				7,
				10
			]).slice(0, 3);
			return k.m(`Robot hər ədədə ${s} əlavə edir. Nə çıxacaq?`, p.map((x) => [String(x), String(x + s)]), `Giriş a, çıxış a + ${s}.`);
		},
		() => k.c("Bankada 12 kürəcik var idi. Daha n kürəcik qoydular. İndi neçədir?", "12 + n", ["12 − n", "12 · n"], "Əlavə etdik, deməli toplayırıq.", { v: "🔮" })
	], (k) => [
		() => {
			const c = k.int(12, 40), x = k.int(50, 99);
			return k.n(`c = ${c} olduqda ${x} − c neçədir?`, x - c, `${x} − ${c} = ${x - c}.`);
		},
		() => {
			const y = k.int(2, 9), q = k.int(2, 9);
			return k.n(`d = ${y * q} olduqda d : ${y} neçədir?`, q, `${y * q} : ${y} = ${q}.`);
		},
		() => {
			const x = k.int(3, 9), a = k.int(2, 9), z = k.int(2, 20);
			return k.n(`a = ${a} olduqda ${x} · a + ${z} neçədir?`, x * a + z, `${x * a} + ${z} = ${x * a + z}.`);
		},
		() => {
			const s = k.int(3, 8);
			return k.c(`Robot 2 ədədini ${2 * s}, 5 ədədini ${5 * s} etdi. O nə edir?`, `${s} ədədinə vurur`, [`${s} əlavə edir`, `${2 * s - 2} əlavə edir`], `2 · ${s} = ${2 * s}, 5 · ${s} = ${5 * s}.`, { v: "🤖" });
		},
		() => k.c("30 güldən n dənəsi satıldı. Qalan güllər hansı ifadədir?", "30 − n", ["30 + n", "n − 30"], "Satılanı çıxırıq.", { v: "🌹" })
	]),
	"riy-3-tenlik": task((k) => [
		() => {
			const x = k.int(2, 9), y = k.int(2, 9);
			return k.n(`Tərəzi tarazlıqdadır: x + ${y} = ${x + y}. x neçədir?`, x, `x = ${x + y} − ${y} = ${x}. Cəmdən məlum toplananı çıxırıq.`, { v: `{terezi_x_${y}_e_${x + y}}` });
		},
		() => {
			const x = k.int(12, 60), y = k.int(3, 11);
			return k.n(`x − ${y} = ${x - y}. x neçədir?`, x, `x = ${x - y} + ${y} = ${x}. Fərqin üzərinə çıxılanı əlavə edirik.`);
		},
		() => {
			const x = k.int(3, 20), s = x + k.int(5, 30);
			return k.n(`${s} − x = ${s - x}. x neçədir?`, x, `x = ${s} − ${s - x} = ${x}. Azalandan fərqi çıxırıq.`);
		},
		() => k.c("Hansı tənlikdir?", "x + 8 = 15", ["7 + 8 = 15", "x + 8"], "Tənlikdə həm məchul, həm də bərabər işarəsi var.")
	], (k) => [
		() => {
			const x = k.int(15, 60), y = k.int(11, 40);
			return k.n(`x + ${y} = ${x + y}. x = ?`, x, `${x + y} − ${y} = ${x}. Cəmdən məlum toplananı çıxırıq.`);
		},
		() => {
			const x = k.int(20, 80), y = k.int(5, 19);
			return k.near(`y − ${y} = ${x - y}. y neçədir?`, x, `${x - y} + ${y} = ${x}. Fərqin üzərinə çıxılanı əlavə edirik.`, { traps: [Math.abs(x - 2 * y)] });
		},
		() => {
			const x = k.int(5, 30), y = k.int(31, 60);
			return k.c(`${y} − n = ${y - x} tənliyində n-i necə tapırıq?`, `${y} − ${y - x}`, [`${y} + ${y - x}`, `${y - x} + ${y - x}`], `n = ${x}. Azalandan fərqi çıxırıq.`);
		},
		() => {
			const x = k.int(4, 9), s = k.int(3, 9);
			return k.c(`Bir ədədə ${s} əlavə etdim, ${x + s} alındı. Uyğun tənlik hansıdır?`, `x + ${s} = ${x + s}`, [`x − ${s} = ${x + s}`, `${x + s} + x = ${s}`], `x = ${x}.`);
		},
		() => {
			const x = k.int(4, 12), g = k.int(13, 25);
			return k.n(`${g + x} stikerin vardı. Dostuna bir neçəsini verdin, ${g} qaldı. Neçəsini verdin?`, x, `${g + x} − x = ${g}, x = ${x}. Azalandan fərqi çıxırıq.`, { v: "⭐" });
		}
	]),
	"riy-3-xetler": task((k) => [
		see(k, "Şəkildəki düz xətlər necədir?", LINES, (n) => n === "paralel" ? "Onlar heç vaxt kəsişmir." : n === "perpendikulyar" ? "Düz bucaq yaranıb." : "Bir nöqtədə görüşürlər, amma bucaq düz deyil."),
		() => k.m("Əşyanı xətlərlə birləşdir.", [
			["dəmir yolu relsləri", "paralel"],
			["açıq qayçının ağızları", "iti bucaqla kəsişən"],
			["künclüyün kənarları", "düz bucaqla kəsişən"]
		], "Ətrafına bax, belə xətlər çoxdur!"),
		() => k.c("Paralel düz xətlərin şəklini tap.", "{duz_paralel}", ["{duz_kesisen}", "{duz_perpen}"], "Aralarındakı məsafə həmişə eynidir."),
		() => k.c("ABC üçbucağının tərəfləri hansılardır?", "AB, BC, AC", ["A, B, C", "AD, BD, CD"], "Tərəf iki təpəni birləşdirən parçadır.", { v: "{f_ucbucaq}" })
	], (k) => [
		see(k, "Bu düz xətlər necə adlanır?", LINES, (n) => `Düzgün cavab: ${n}.`),
		() => k.c("Perpendikulyar düz xətlər hansı bucağı əmələ gətirir?", "düz bucaq", ["iti bucaq", "kor bucaq"], "Kitabın küncü kimi.", { v: "📐" }),
		() => k.n("İki paralel düz xəttin neçə ortaq nöqtəsi var?", 0, "Paralel xətlər kəsişmir."),
		() => {
			const h = k.one([3, 9]);
			return k.c(`Saat tam ${h} olanda əqrəblər necə durur?`, "perpendikulyar", ["paralel", "üst-üstə"], "Aralarında düz bucaq yaranır.", { v: `{saat_${h}_0}` });
		},
		() => k.c("Bütün perpendikulyar xətlər kəsişirmi?", "Bəli", ["Xeyr"], "Perpendikulyar xətlər düz bucaq yaradaraq kəsişir.")
	]),
	"riy-3-mustevi": task((k) => [
		see(k, "Bu üçbucaq tərəflərinə görə necədir?", SIDES, (n) => `Bu, ${n} üçbucaqdır.`),
		see(k, "Bu üçbucaq bucaqlarına görə necədir?", ANGLES, (n) => `Bu, ${n} üçbucaqdır.`),
		find(k, PLANE),
		() => k.m("Fiquru təsviri ilə birləşdir.", [
			["kvadrat", "4 bərabər tərəf, 4 düz bucaq"],
			["trapesiya", "yalnız 2 tərəfi paralel"],
			["üçbucaq", "3 tərəf"]
		], "Fiquru tərəflərinə və bucaqlarına görə tanıyırıq.")
	], (k) => [
		see(k, "Bu fiqurun adı nədir?", PLANE, (n) => `Bu, ${n} fiqurudur.`),
		see(k, "Üçbucağın bucaqlarına bax. O necədir?", ANGLES, (n) => `Bu, ${n} üçbucaqdır.`),
		() => {
			const a = k.int(4, 9), t = k.int(0, 2), s = t === 0 ? [
				a,
				a,
				a
			] : t === 1 ? [
				a,
				a,
				a - 2
			] : [
				a,
				a - 1,
				a - 2
			];
			return k.c(`Tərəfləri ${s.join(" sm, ")} sm olan üçbucaq necədir?`, SIDES[t][1], SIDES.map((x) => x[1]), `Bərabər tərəflərin sayına bax: ${SIDES[t][1]}.`);
		},
		() => k.c("Yalnız iki tərəfi paralel olan dördbucaqlı hansıdır?", "trapesiya", ["romb", "kvadrat"], "O birilərin hər iki cüt tərəfi paraleldir."),
		() => k.c("Rombla kvadratın oxşarlığı nədir?", "Bütün tərəfləri bərabərdir", ["Bütün bucaqları düzdür", "Üç tərəfi var"], "Rombun bucaqları düz olmaya bilər.", { v: "{f_romb} {f_kvadrat}" })
	]),
	"riy-3-simmetriya": task((k) => [
		() => k.c("Qırıq xətt simmetriya oxudurmu?", "Bəli", ["Xeyr"], "Qatlasaq, iki tərəf üst-üstə düşər.", { v: "{ox_urek}" }),
		() => k.c("Düzbucaqlının küncdən-küncə çəkilən xətti simmetriya oxudurmu?", "Xeyr", ["Bəli"], "Kağız götür və qatla: tərəflər üst-üstə düşmür!", { v: "{ox_sehv}" }),
		() => k.flip() ? k.c("Bu nədir: güzgü əksi, yoxsa yerdəyişmə?", "güzgü əksi", ["yerdəyişmə"], "Fiqur çevrilib, sağ ilə sol yerini dəyişib.", { v: "{guzgu}" }) : k.c("Bu nədir: güzgü əksi, yoxsa yerdəyişmə?", "yerdəyişmə", ["güzgü əksi"], "Fiqur çevrilməyib, yalnız sürüşüb.", { v: "{yerdeyisme}" }),
		() => k.c("Simmetriya oxu olmayan fiquru tap.", "{simmetrik_deyil}", ["{f_kvadrat}", "{f_ucbucaq}"], "Onu heç bir xətt üzrə tən qatlamaq olmur.")
	], (k) => [
		() => k.n("Kvadratın neçə simmetriya oxu var?", 4, "İki orta xətt və iki diaqonal.", { v: "{ox_kvadrat}" }),
		() => k.c("Hansı hərf simmetrikdir?", k.one([
			"A",
			"M",
			"H",
			"O",
			"T"
		]), ["F", "R"], "Onu ortadan qatlamaq olar."),
		() => k.c("Yerdəyişmədə nə dəyişir?", "Yalnız fiqurun yeri", ["Fiqurun ölçüsü", "Fiqurun forması"], "Fiqur sürüşür, özü isə eyni qalır."),
		() => k.c("Hansı şəkildə güzgü əksi var?", "{guzgu}", ["{yerdeyisme}", "{duz_paralel}"], "Güzgüdəki kimi tərs dayanıb."),
		() => {
			const [v, a] = k.one([
				["🦋", "Bəli"],
				["❤️", "Bəli"],
				["🐌", "Xeyr"],
				["🐘", "Xeyr"]
			]);
			return k.c("Bu şəkil simmetrikdirmi?", a, ["Bəli", "Xeyr"], a === "Bəli" ? "Ortadan qatlasaq, tərəflər üst-üstə düşər." : "İki tərəfi fərqlidir.", { v });
		}
	]),
	"riy-3-feza": task((k) => [
		see(k, "Bu fəza fiqurunun adı nədir?", SOLID, (n) => `Bu, ${n} fiqurudur.`),
		see(k, "Piramidanın oturacağına bax. O hansıdır?", [
			["pir_uc", "üçbucaqlı piramida"],
			["pir_dord", "dördbucaqlı piramida"],
			["pir_bes", "beşbucaqlı piramida"]
		], (n) => `Bu, ${n}dır.`),
		() => k.m("Kubu sayaq.", [
			["üz", "6"],
			["til", "12"],
			["təpə", "8"]
		], "Bir oyun zərini götür və say."),
		() => k.c("Hansı fiqur prizmadır?", k.one([
			"{pr_uc}",
			"{pr_bes}",
			"{kuboid}"
		]), [
			"{pir_dord}",
			"{konus}",
			"{kure}"
		], "Prizmanın iki eyni oturacağı var.")
	], (k) => [
		see(k, "Fiquru tanı.", SOLID, (n) => `Bu, ${n} fiqurudur.`),
		() => {
			const [n, a] = k.one([
				["Üçbucaqlı", 4],
				["Dördbucaqlı", 5],
				["Beşbucaqlı", 6]
			]);
			return k.n(`${n} piramidanın neçə üzü var?`, a, `1 oturacaq və ${a - 1} yan üz.`, { v: `{pir_${{
				4: "uc",
				5: "dord",
				6: "bes"
			}[a]}}` });
		},
		() => {
			const [v, a] = k.one([
				["⚽", "kürə"],
				["🎲", "kub"],
				["🥫", "silindr"]
			]);
			return k.c("Bu əşya hansı fiqura bənzəyir?", a, [
				"kürə",
				"kub",
				"silindr"
			], `Bu əşya ${a} şəklindədir.`, { v });
		},
		() => k.c("Hansı fiqurun təpəsi yoxdur?", "{kure}", ["{kub}", "{pir_dord}"], "Kürə hər tərəfdən yumrudur."),
		() => k.c("Bütün üzləri kvadrat olan fiqur hansıdır?", "kub", ["kuboid", "konus"], "Kuboidin üzləri düzbucaqlıdır.")
	]),
	"riy-3-elaqe": task((k) => [
		() => k.m("Oturacağı hansı fiqurdur?", [
			["{silindr}", "dairə"],
			["{kub}", "kvadrat"],
			["{pr_uc}", "üçbucaq"]
		], "Boyaya batırıb kağıza bassan, bu izlər qalar."),
		() => {
			const [d, a] = k.one([
				["konus", "dairə"],
				["silindr", "dairə"],
				["kub", "kvadrat"],
				["kure", "dairə"]
			]);
			return k.c("Bu fiqura üstdən baxanda nə görərik?", a, [
				"dairə",
				"kvadrat",
				"üçbucaq"
			], `Üstdən ${a} görünür.`, { v: `{${d}}` });
		},
		() => k.n("Üçbucaqlı prizmanın neçə üçbucaq üzü var?", 2, "İki oturacağı üçbucaqdır.", { v: "{pr_uc}" }),
		() => k.c("Yandan üçbucaq kimi görünən fiqur hansıdır?", "{konus}", ["{silindr}", "{kub}"], "Konus yuxarıya doğru daralır.")
	], (k) => [
		() => {
			const [d, a] = k.one([
				["silindr", "düzbucaqlı"],
				["konus", "üçbucaq"],
				["kure", "dairə"],
				["kub", "kvadrat"]
			]);
			return k.c("Bu fiqura düz yandan baxanda nə görərik?", a, (a === "kvadrat" ? ["üçbucaq", "dairə"] : [
				"düzbucaqlı",
				"üçbucaq",
				"dairə"
			]).filter((x) => x !== a), `Yandan ${a} görünür.`, { v: `{${d}}` });
		},
		() => k.n("Dördbucaqlı piramidanın neçə üçbucaq üzü var?", 4, "4 yan üz üçbucaqdır, oturacaq isə dördbucaqlı.", { v: "{pir_dord}" }),
		() => k.c("Kub düzəltmək üçün hansı fiqurlar lazımdır?", "6 kvadrat", ["4 kvadrat", "6 üçbucaq"], "Kubun 6 üzü var, hamısı kvadratdır.", { v: "{kub}" }),
		() => k.c("4 üçbucaq və 1 kvadratdan nə düzəlir?", "{pir_dord}", ["{kub}", "{pr_uc}"], "Kvadrat oturacaq olur, üçbucaqlar yuxarıda birləşir."),
		() => k.c("Oturacaqları dairə olan fiqur hansıdır?", "silindr", ["prizma", "piramida"], "Silindrin üstü və altı dairədir.", { v: "🥁" })
	]),
	"riy-3-xasse": task((k) => [
		() => {
			const x = k.int(2, 5), y = k.int(6, 9), z = k.int(3, 6);
			return k.n(`(${x} + ${y}) · ${z} = ${x * z} + ?`, y * z, `İkinci toplananı da vururuq: ${y} · ${z} = ${y * z}.`);
		},
		() => {
			const x = k.int(2, 9), y = k.int(2, 9);
			return k.n(`${x} · ${y * 10} = ?`, x * y * 10, `${x} · ${y} = ${x * y}, sağına 0 yaz.`);
		},
		() => {
			const y = k.int(3, 9);
			return k.n(`Asan yolla vur: 5 · ${y} · 2`, 10 * y, `5 · 2 = 10, 10 · ${y} = ${10 * y}.`);
		},
		() => k.pairs("Bərabər olanları birləşdir.", 3, () => {
			const x = k.int(2, 4), y = k.int(2, 4) * 100;
			return [`${x} · ${y}`, f(x * y)];
		}, "Yüzlüklərin sayını vur, sağına iki 0 yaz.")
	], (k) => [
		() => {
			const x = k.int(2, 6), y = k.int(7, 9), z = k.int(3, 6);
			return k.c(`(${x} + ${y}) · ${z} hansına bərabərdir?`, `${x} · ${z} + ${y} · ${z}`, [`${x} + ${y} · ${z}`, `${x} · ${y} + ${z}`], `Hər toplananı ${z} dəfə götürürük.`);
		},
		() => {
			const x = k.int(2, 9), y = k.int(2, 9);
			return k.near(`${x * 10} · ${y} neçədir?`, x * y * 10, `${x} · ${y} = ${x * y}, sağına 0.`, {
				step: 10,
				traps: [x * y]
			});
		},
		() => {
			const x = k.int(2, 3), y = k.int(2, 3);
			return k.n(`${x} · ${y}00 = ?`, x * y * 100, `${x} · ${y} yüzlük = ${x * y} yüzlük.`);
		},
		() => {
			const x = k.int(6, 9), y = k.int(2, 5), z = k.int(3, 6);
			return k.n(`(${x} − ${y}) · ${z} = ?`, (x - y) * z, `${x * z} − ${y * z} = ${(x - y) * z}.`);
		},
		() => {
			const x = k.int(2, 4), y = k.int(2, 4), z = k.int(5, 9);
			return k.n(`${x} · ${y} · ${z} = ?`, x * y * z, `${x * y} · ${z} = ${x * y * z}.`);
		}
	]),
	"riy-3-vur2": task((k) => [
		written(k, 12, 48, false),
		written(k, 13, 89, true),
		written(k, 13, 89, true, "seç"),
		written(k, 21, 89, null, "yoxla")
	], (k) => [
		written(k, 12, 48, false),
		written(k, 13, 89, true),
		written(k, 13, 89, true, "sətir"),
		written(k, 13, 89, true, "seç"),
		() => {
			const x = k.int(12, 28), y = k.int(3, 8);
			return k.n(`Bir avtobusda ${x} uşaq var. ${y} belə avtobusda neçə uşaq olar?`, x * y, `${x} · ${y} = ${x * y}.`, { v: "🚌" });
		}
	]),
	"riy-3-vur3": task((k) => [
		written(k, 111, 333, false),
		written(k, 112, 333, true),
		written(k, 112, 333, null, "seç"),
		() => {
			const h = k.int(1, 3), o = k.int(3, 8), y = k.int(2, 3);
			return k.n(`Ortada 0 var: ${h}0${o} · ${y}`, (h * 100 + o) * y, `${h * 100 * y} + ${o * y} = ${(h * 100 + o) * y}.`, { v: `{alt_m_${h}0${o}_${y}}` });
		}
	], (k) => [
		written(k, 111, 333, false),
		written(k, 112, 333, true),
		written(k, 112, 333, true, "sətir"),
		written(k, 112, 333, null, "yoxla"),
		() => {
			const x = k.int(112, 240), y = k.int(2, 4);
			return k.n(`Bir bilet ${y} manatdır. ${x} bilet satıldı. Neçə manat yığıldı?`, x * y, `${x} · ${y} = ${x * y}.`, { v: "🎟️" });
		}
	]),
	"riy-3-bolme": task((k) => {
		const rest = () => {
			const y = k.int(3, 7), q = k.int(3, 8), z = k.int(1, y - 1);
			return {
				x: y * q + z,
				y,
				q,
				z
			};
		};
		return [
			() => {
				const { x, y, q, z } = rest();
				return k.n(`${x} : ${y} bölməsində qalıq neçədir?`, z, `${y} · ${q} = ${y * q}, üstəlik ${z} qalır.`);
			},
			() => {
				const { x, y, q, z } = rest();
				return k.c(`${x} : ${y} neçədir?`, `${q} (q ${z})`, [`${q + 1} (q ${z})`, `${q - 1} (q ${z})`], `${q} · ${y} + ${z} = ${x}.`);
			},
			() => {
				const { x, y, q, z } = rest();
				return k.n(`${x} topu ${y}-${y} qutulara yığırıq. Neçə qutu tam dolar?`, q, `${x} : ${y} = ${q} (q ${z}).`, { v: "🎾" });
			},
			() => k.c("Qalıq böləndən böyük ola bilərmi?", "Xeyr", ["Bəli"], "Böyükdürsə, bir qrup da düzəltmək olar.")
		];
	}, (k) => {
		const rest = () => {
			const y = k.int(4, 8), q = k.int(3, 8), z = k.int(1, y - 1);
			return {
				x: y * q + z,
				y,
				q,
				z
			};
		};
		return [
			() => {
				const { x, y, q, z } = rest();
				return k.n(`${x} : ${y} = ${q} (q ?)`, z, `${y} · ${q} = ${y * q}, ${x} − ${y * q} = ${z}.`);
			},
			() => {
				const { x, y, q, z } = rest();
				return k.n(`? : ${y} = ${q} (q ${z}). Bölünən neçədir?`, x, `${q} · ${y} + ${z} = ${x}.`);
			},
			() => {
				const t = k.int(2, 9) * 10;
				return k.c("Hansı ədəd 5-ə qalıqsız bölünür?", String(t + 5), [String(t + 3), String(t + 7)], "Sonu 0 və ya 5 olan ədəd 5-ə bölünür.");
			},
			() => {
				const t = k.int(2, 9) * 10;
				return k.c("Hansı ədəd 2-yə qalıqsız bölünmür?", String(t + 7), [String(t + 4), String(t + 8)], "Sonu 0, 2, 4, 6, 8 olmayan ədəd 2-yə bölünmür.");
			},
			() => {
				const { x, y, q, z } = rest();
				return k.n(`${x} stikeri ${y} uşağa bərabər payladılar. Neçə stiker artıq qaldı?`, z, `${x} : ${y} = ${q} (q ${z}).`, { v: "⭐" });
			}
		];
	}),
	"riy-3-bol2": task((k) => [
		divide(k, 24, 98, false),
		divide(k, 24, 98, true, "sütun"),
		divide(k, 24, 98, false, "seç"),
		divide(k, 24, 98, true, "qalıq")
	], (k) => [
		divide(k, 24, 98, false),
		divide(k, 24, 98, false, "seç"),
		divide(k, 24, 98, true, "sütun"),
		divide(k, 24, 98, true, "qalıq"),
		() => {
			const y = k.int(3, 6), q = k.int(11, 16);
			return k.n(`${y * q} kq almanı ${y} yeşiyə bərabər yığdılar. Bir yeşikdə neçə kiloqram var?`, q, `${y * q} : ${y} = ${q}.`, { v: "🍎" });
		}
	]),
	"riy-3-bol3": task((k) => [
		divide(k, 201, 989, false),
		divide(k, 201, 989, false, "seç"),
		divide(k, 201, 989, true, "qalıq"),
		() => {
			const y = k.int(2, 4), q = k.int(1, 2) * 100 + k.int(2, 9);
			return k.n(`Ortadakı sıfırı unutma: ${y * q} : ${y}`, q, `${q} · ${y} = ${y * q}.`);
		}
	], (k) => [
		divide(k, 201, 989, false),
		divide(k, 201, 989, false, "sütun"),
		divide(k, 201, 989, true, "sütun"),
		() => {
			const y = k.int(5, 9), q = k.int(21, 88);
			return k.c(`${y * q} : ${y} bölməsində qismət neçərəqəmlidir?`, y * q >= y * 100 ? "üçrəqəmli" : "ikirəqəmli", [
				"üçrəqəmli",
				"ikirəqəmli",
				"birrəqəmli"
			], `Yüzlük ${y} ədədinə bölünmür, onluqdan başlayırıq: ${q}.`);
		},
		() => {
			const y = k.int(3, 6), q = k.int(41, 140);
			return k.n(`${y * q} keksi ${y}-${y} qutulara yığdılar. Neçə qutu lazım oldu?`, q, `${y * q} : ${y} = ${q}.`, { v: "🧁" });
		}
	]),
	"riy-3-vb_usul": task((k) => [
		() => {
			const t = k.int(2, 7) * 10, y = k.int(3, 9);
			return k.n(`Asan yolla: ${t - 1} · ${y}`, (t - 1) * y, `${t} · ${y} − ${y} = ${t * y} − ${y}.`);
		},
		() => {
			const t = k.int(3, 7) * 10, y = k.int(3, 9);
			return k.c(`${t + 2} · ${y} hansına bərabərdir?`, `${t} · ${y} + 2 · ${y}`, [`${t} · ${y} + 2`, `${t} + 2 · ${y}`], `${t * y} + ${2 * y} = ${(t + 2) * y}.`);
		},
		() => {
			const y = k.int(4, 9), q = k.int(2, 9);
			return k.n(`${y * 10} : ${y} + ${y * q} : ${y} = ?`, 10 + q, `Bu, ${y * 10 + y * q} : ${y} misalıdır: 10 + ${q}.`);
		},
		() => {
			const t = k.int(3, 8) * 10, y = k.int(3, 9), d = k.one([
				-2,
				-1,
				1,
				2
			]);
			return k.n(`Təxmin et: ${t + d} · ${y} ≈ ${t} · ${y} = ?`, t * y, "Yaxın onluqla vurduq.");
		}
	], (k) => [
		() => {
			const x = k.int(11, 89), y = k.int(2, 9);
			return k.n(`${x} · ${y} · 0 = ?`, 0, "Vuruqlardan biri 0-dırsa, hasil 0-dır.");
		},
		() => {
			const t = k.int(2, 8) * 10, y = k.int(3, 9);
			return k.near(`${t - 1} · ${y} neçədir?`, (t - 1) * y, `${t * y} − ${y}.`, {
				step: y,
				traps: [t * y - 1]
			});
		},
		() => {
			const y = k.int(4, 9), q = k.int(2, 8), x = y * 10 + y * q;
			return k.c(`${x} : ${y} üçün hansı ayırma rahatdır?`, `${y * 10} : ${y} + ${y * q} : ${y}`, [`${y * 10 - 1} : ${y} + ${y * q + 1} : ${y}`, `${y * 10} + ${y * q} : ${y}`], `10 + ${q} = ${10 + q}.`);
		},
		() => {
			const y = k.int(3, 8), q = k.int(2, 6) * 10;
			return k.near(`${y * q - 1} : ${y} təxminən neçədir?`, q, `${y * q} : ${y} = ${q}.`, { step: 10 });
		},
		() => {
			const y = k.int(3, 8);
			return k.n(`Bir köynək 19 manatdır. ${y} köynək neçə manatdır?`, 19 * y, `20 · ${y} − ${y} = ${19 * y}.`, { v: "👕" });
		}
	]),
	"riy-3-kesr": task((k) => [
		colored(k, "kesr"),
		colored(k, "zolaq"),
		() => k.pairs("Kəsri oxunuşu ilə birləşdir.", 3, () => {
			const n = k.int(3, 9), a = k.int(1, n - 1);
			return [`${a}/${n}`, said(a, n)];
		}, "Əvvəl məxrəci, sonra surəti deyirik."),
		() => {
			const n = k.int(4, 9), a = k.int(1, n - 1);
			return k.n(`${a}/${n} kəsrinin məxrəci neçədir?`, n, "Məxrəc xəttin altındadır.", { v: `{k_${a}_${n}}` });
		}
	], (k) => [
		colored(k, "kesr"),
		() => {
			const n = k.int(4, 9), a = k.int(1, n - 1);
			return k.c(`"${said(a, n)[0].toLocaleUpperCase("az")}${said(a, n).slice(1)}" hansı kəsrdir?`, `${a}/${n}`, [
				`${n}/${a}`,
				`${n - a}/${n}`,
				`${a}/${n + 1}`
			], "Məxrəc altda, surət üstdədir.");
		},
		() => k.c("Kəsrin surəti nəyi göstərir?", "Neçə hissə götürülüb", ["Neçə hissəyə bölünüb", "Cəmi neçə dairə var"], "Məxrəc isə tamın neçə yerə bölündüyünü göstərir."),
		() => {
			const n = k.int(4, 8), a = k.int(1, n - 1);
			return k.n(`Pizzanı ${n} bərabər dilimə böldük, ${a} dilim yeyildi. Neçə dilim qaldı?`, n - a, `Qalan ${n - a}/${n} hissədir.`, { v: "🍕" });
		},
		colored(k, "zolaq")
	]),
	"riy-3-hisse": task((k) => [
		colored(k, "qrup"),
		partOf(k, false),
		partOf(k, true),
		() => {
			const n = k.int(3, 6), a = k.int(1, n - 1);
			return k.n(`Qabda ${n} meyvə var, onlardan ${a} dənəsi armuddur. Armudlar meyvələrin ?/${n} hissəsidir. Sualın yerində nə olmalıdır?`, a, `${a}/${n}: ${said(a, n)}.`, { v: "🍐🍎" });
		}
	], (k) => [
		colored(k, "qrup"),
		partOf(k, false),
		partOf(k, true),
		partOf(k, true, "seç"),
		() => {
			const n = k.int(3, 8), u = k.int(3, 6), a = k.int(1, 2);
			return k.n(`Sinifdə ${n * u} şagird var. Onların ${a}/${n} hissəsi şahmat oynayır. Neçə şagird şahmat oynayır?`, u * a, `${n * u} : ${n} · ${a} = ${u * a}.`, { v: "♟️" });
		}
	]),
	"riy-3-kesr_muq": task((k) => {
		const same = () => {
			const n = k.int(4, 9), a = k.int(1, n), b = k.int(1, n);
			return a === b ? same() : k.sign(a, b, `${a}/${n}`, `${b}/${n}`, "Məxrəclər eynidir, surətləri müqayisə et.");
		};
		return [
			same,
			() => {
				const a = k.int(2, 5), b = k.int(6, 9), [x, y] = k.flip() ? [a, b] : [b, a];
				return k.sign(1 / x, 1 / y, `1/${x}`, `1/${y}`, "Tam nə qədər çox hissəyə bölünsə, hər hissə o qədər kiçik olar.");
			},
			() => {
				const n = k.int(5, 8), a = k.int(1, 2), b = k.int(3, n - 1);
				return k.c("Hansı zolaqda rəngli hissə daha böyükdür?", `{zolaq_${b}_${n}}`, [`{zolaq_${a}_${n}}`], `${b}/${n} > ${a}/${n}.`);
			},
			() => {
				return k.m("Bərabər kəsrləri birləşdir.", k.r.shuffle([
					["1/2", "2/4"],
					["1/3", "2/6"],
					["3/4", "6/8"],
					["1/5", "2/10"]
				]).slice(0, 3), "Zolaqlarını çəksən, eyni uzunluqda olar.");
			}
		];
	}, (k) => {
		const same = () => {
			const n = k.int(4, 9), a = k.int(1, n), b = k.int(1, n);
			return a === b ? same() : k.sign(a, b, `${a}/${n}`, `${b}/${n}`, "Surəti böyük olan kəsr böyükdür.");
		};
		return [
			same,
			() => {
				const a = k.int(2, 5), b = k.int(6, 9);
				return k.c(`Eyni pizzadan hansı dilim böyükdür: 1/${a}, yoxsa 1/${b}?`, `1/${a}`, [`1/${b}`], "Az adama böləndə hərəyə çox düşür.", { v: "🍕" });
			},
			() => {
				const [x, y] = k.one(SAME);
				return k.c(`${x} hansı kəsrə bərabərdir?`, y, [
					"3/5",
					"5/6",
					"1/8"
				], `${x} = ${y}.`, { v: `{zolaq_${x.replace("/", "_")}}\n{zolaq_${y.replace("/", "_")}}` });
			},
			() => {
				const n = k.int(3, 9);
				return k.n(`?/${n} = 1. Surət neçə olmalıdır?`, n, "Bütün hissələri götürsək, tam alınar.");
			},
			() => {
				const n = k.int(7, 9), s = k.r.shuffle([
					1,
					2,
					3,
					4,
					5,
					6
				]).slice(0, 3).sort((x, y) => x - y).map((x) => `${x}/${n}`);
				return k.o("Kəsrləri artan sıra ilə düz.", s, `${s.join(" < ")}.`);
			}
		];
	}),
	"riy-3-minlik": task((k) => [
		() => {
			const x = k.int(1123, 9876);
			return k.n(`"${words(x)}" rəqəmlərlə necə yazılır?`, x, `${open(x)} = ${f(x)}.`);
		},
		() => {
			const x = k.int(1123, 9876), d = [Math.floor(x / 1e3), ...digits(x % 1e3)], i = k.int(0, 3);
			return k.n(`${f(x)} ədədində ${[
				"minliklər",
				"yüzlüklər",
				"onluqlar",
				"təkliklər"
			][i]} mərtəbəsində hansı rəqəm var?`, d[i], `${open(x)}.`);
		},
		() => {
			const x = k.int(1100, 9800), y = k.int(1100, 9800);
			return k.sign(x, y);
		},
		() => {
			const p = /* @__PURE__ */ new Set();
			while (p.size < 3) p.add(k.int(1100, 9800));
			const s = [...p].sort((x, y) => x - y).map(f);
			return k.o("Artan sıra ilə düz.", s, `${s.join(" < ")}.`);
		}
	], (k) => [
		() => {
			const t = k.int(2, 9), o = k.int(1, 9);
			return k.near(`"${words(t * 1e3 + o)}" hansı ədəddir?`, t * 1e3 + o, "Yüzlük və onluq yoxdur, yerlərinə 0 yazılır.", { traps: [
				t * 100 + o,
				t * 1e3 + o * 100,
				t * 1e3 + o * 10
			] });
		},
		() => {
			const x = k.int(1123, 9876), h = Math.floor(x / 1e3) * 1e3;
			return k.n(`${f(x)} = ${f(h)} + ?`, x - h, `${open(x)}.`);
		},
		() => {
			const x = k.int(1, 8) * 1e3 + 998;
			return k.n(`Sıranı davam etdir: ${f(x)}, ${f(x + 1)}, ...`, x + 2, "Hər dəfə 1 əlavə edirik.");
		},
		() => {
			const x = k.int(1100, 7800);
			return k.n(`${f(x)} ədədindən 2 000 vahid böyük ədəd hansıdır?`, x + 2e3, "Yalnız minlik dəyişir.");
		},
		() => k.c("1 minlik neçə yüzlükdür?", "10", ["100", "1 000"], "10 · 100 = 1 000.")
	]),
	"riy-3-pul": task((k) => {
		const q = () => k.int(1, 19) * 5;
		return [
			() => {
				const x = k.int(1, 9), y = q();
				return k.n(`${x} manat ${y} qəpik neçə qəpikdir?`, x * 100 + y, `${x * 100} + ${y} = ${x * 100 + y}.`, { v: "💰" });
			},
			() => {
				const x = k.int(1, 9), y = q();
				return k.c(`${x * 100 + y} qəpik nə qədərdir?`, `${x} man ${y} qəp`, [`${x + 1} man ${y} qəp`, `${y} man ${x} qəp`], "100 qəpik 1 manatdır.");
			},
			() => {
				const x = k.int(2, 7), a = k.int(12, 19) * 5, z = k.int(1, 5), b = k.int(12, 19) * 5, s = a + b;
				return k.c(`${x} man ${a} qəp + ${z} man ${b} qəp nə qədərdir?`, `${x + z + 1} man ${s - 100} qəp`, [`${x + z} man ${s - 100} qəp`, `${x + z + 2} man ${s - 100} qəp`], `${a} + ${b} = ${s} qəpik, yəni 1 manat ${s - 100} qəpik.`);
			},
			() => {
				const n = k.int(2, 6), c = k.one([
					10,
					20,
					50
				]);
				return k.n(`${n} dənə ${c} qəpiklik neçə qəpik edir?`, n * c, `${n} · ${c} = ${n * c}.`, { v: "💰" });
			}
		];
	}, (k) => {
		const q = () => k.int(1, 19) * 5;
		return [
			() => {
				const x = k.int(1, 9), y = q();
				return k.n(`${x} man ${y} qəp = ? qəpik`, x * 100 + y, `${x * 100} + ${y}.`);
			},
			() => {
				const p = k.int(2, 8), y = q();
				return k.c(`Alış-veriş ${p} manat ${y} qəpik oldu. 10 manat verdin. Neçə qaytaracaqlar?`, `${9 - p} man ${100 - y} qəp`, [`${10 - p} man ${100 - y} qəp`, `${10 - p} man ${y} qəp`], `10 man − ${p} man ${y} qəp = ${9 - p} man ${100 - y} qəp.`, { v: "🛒" });
			},
			() => {
				const n = k.int(3, 8), c = k.int(2, 9) * 10;
				return k.n(`Bir qələm ${c} qəpikdir. ${n} qələm neçə qəpikdir?`, n * c, `${n} · ${c} = ${n * c}.`, { v: "🖊️" });
			},
			() => {
				const x = k.int(5, 9), a = k.int(1, 8) * 5, z = k.int(1, 3), b = a + k.int(2, 9) * 5;
				return k.c(`${x} man ${a} qəp − ${z} man ${b} qəp nə qədərdir?`, `${x - z - 1} man ${100 + a - b} qəp`, [`${x - z} man ${100 + a - b} qəp`, `${x - z} man ${b - a} qəp`], "1 manatı 100 qəpiyə xırdalayırıq.");
			},
			() => {
				const n = k.one([
					2,
					4,
					5,
					10
				]);
				return k.c(`1 manatın 1/${n} hissəsi neçə qəpikdir?`, String(100 / n), [
					"50",
					"25",
					"20",
					"10"
				].filter((v) => v !== String(100 / n)).slice(0, 3), `100 : ${n} = ${100 / n}.`);
			}
		];
	}),
	"riy-3-gelir": task((k) => [
		() => {
			const n = k.int(5, 30), p = k.int(2, 5);
			return k.n(`Bir limonad ${p} manatdır, ${n} limonad satıldı. Gəlir neçə manatdır?`, n * p, `${n} · ${p} = ${n * p}.`, { v: "🍋" });
		},
		() => {
			const x = k.int(30, 90), y = k.int(10, 29);
			return k.n(`Gəlir ${x} manat, xərc ${y} manatdır. Qazanc neçə manatdır?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "💰" });
		},
		() => k.m("Limonad dükanında nə nədir?", [
			["satışdan gələn pul", "gəlir"],
			["limon almağa gedən pul", "xərc"],
			["sonda qalan pul", "qazanc"]
		], "Qazanc = gəlir − xərc."),
		() => {
			const x = k.int(15, 40), y = k.int(5, 20);
			return k.n(`Xərc ${x} manat, qazanc ${y} manatdır. Gəlir neçə manatdır?`, x + y, `Gəlir = xərc + qazanc: ${x} + ${y}.`);
		}
	], (k) => [
		() => {
			const x = k.int(200, 900), y = k.int(110, 199);
			return k.n(`Mağaza gün ərzində ${x} manat gəlir götürdü, ${y} manat xərclədi. Qazanc neçədir?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "🏪" });
		},
		() => {
			const a = k.int(20, 35), d = k.int(4, 9), n = k.int(2, 5);
			return k.n(`Oyuncaq ${a} manata alınıb, ${a + d} manata satılır. ${n} oyuncaqdan qazanc neçə manatdır?`, d * n, `Birindən ${d} manat, ${n} oyuncaqdan ${d * n} manat.`, { v: "🧸" });
		},
		() => k.c("Qazancı necə tapırıq?", "Gəlirdən xərci çıxırıq", ["Gəlirlə xərci toplayırıq", "Xərcdən gəliri çıxırıq"], "Əvvəl xərci ödəyirik, qalanı qazancdır."),
		() => {
			const x = k.int(40, 80), q = k.int(10, 30);
			return k.n(`Gəlir ${x} manat, qazanc ${q} manat oldu. Xərc neçə manatdır?`, x - q, `${x} − ${q} = ${x - q}.`);
		},
		() => k.c("Gəlirlə xərc bərabərdirsə, qazanc neçədir?", "0", ["Gəlir qədər", "Xərcdən 2 dəfə çox"], "Qalan pul yoxdur.")
	]),
	"riy-3-uzunluq": task((k) => [
		() => {
			const x = k.int(2, 8), y = k.int(1, 9);
			return k.n("Karandaşın uzunluğu neçə millimetrdir?", x * 10 + y, `${x} sm ${y} mm = ${x * 10 + y} mm.`, { v: `{xetkes_${x}_${y}}` });
		},
		mixed(k, "m", "sm", 100, 5),
		unit(k, [
			[
				"Qarışqanın uzunluğunu",
				"millimetr",
				"🐜"
			],
			[
				"Ağacın hündürlüyünü",
				"metr",
				"🌳"
			],
			[
				"İki şəhər arasındakı yolu",
				"kilometr",
				"🚗"
			],
			[
				"Dəftərin enini",
				"santimetr",
				"📓"
			]
		], [
			"millimetr",
			"kilometr",
			"metr",
			"santimetr"
		], "Kiçik şeylər üçün kiçik, böyük məsafə üçün böyük vahid seçirik."),
		() => k.m("Bərabər olanları birləşdir.", [
			["1 sm", "10 mm"],
			["1 m", "100 sm"],
			["1 km", "1 000 m"]
		], "Bu üç bərabərliyi yadda saxla.")
	], (k) => [
		mixed(k, "sm", "mm", 10),
		mixed(k, "km", "m", 1e3, 50),
		convert(k, "dm", "sm", 10, 9),
		() => {
			const x = k.int(2, 8), y = k.int(1, 9) * 10;
			return k.sign(x * 100, x * 100 + y - 50, `${x} m`, `${x * 100 + y - 50} sm`, `${x} m = ${x * 100} sm.`);
		},
		() => k.c("Yarım kilometr neçə metrdir?", "500", ["50", "5 000"], "1 000 : 2 = 500.", { v: "🏃" })
	]),
	"riy-3-perimetr": task((k) => [
		() => {
			const a = k.int(5, 9), b = k.int(2, 4);
			return k.n("Düzbucaqlının perimetri neçə santimetrdir?", 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)} sm.`, { v: `{olcu_${a}_${b}}` });
		},
		() => {
			const a = k.int(3, 7), b = k.int(2, 4);
			return k.n("Rəngli fiqurun sahəsi neçə vahid kvadratdır?", a * b, `${b} sırada ${a} kvadrat: ${a * b}.`, { v: `{dama_${a}_${b}}` });
		},
		() => {
			const a = k.int(5, 9), b = k.int(2, 4);
			return k.n("Düzbucaqlının sahəsi neçə sm²-dir?", a * b, `${a} · ${b} = ${a * b} sm².`, { v: `{olcu_${a}_${b}}` });
		},
		() => k.m("Nəyi tapırıq?", [["bağın hasarı", "perimetr"], ["otağın xalçası", "sahə"]], "Hasar kənardan keçir, xalça içini örtür.")
	], (k) => [
		() => {
			const x = k.int(2, 9);
			return k.n(`Kvadratın perimetri ${4 * x} sm-dir. Bir tərəfi neçə santimetrdir?`, x, `${4 * x} : 4 = ${x} sm.`);
		},
		() => {
			const a = k.int(3, 7);
			return k.n("Kvadratın sahəsi neçə sm²-dir?", a * a, `${a} · ${a} = ${a * a} sm².`, { v: `{olcu_${a}_${a}}` });
		},
		() => {
			const t = [
				k.int(3, 6),
				k.int(4, 7),
				k.int(5, 8)
			];
			return k.n(`Üçbucağın tərəfləri ${t.join(" sm, ")} sm-dir. Perimetri neçə santimetrdir?`, t[0] + t[1] + t[2], `${t.join(" + ")} = ${t[0] + t[1] + t[2]} sm.`, { v: "{f_ucbucaq}" });
		},
		() => {
			const a = k.int(4, 6), b = k.int(2, 3), z = k.int(1, 2);
			return k.n("Rəngli fiqurda neçə vahid kvadrat var?", a * b - z, `${a * b} − ${z} = ${a * b - z}.`, { v: `{dama_${a}_${b}_${z}}` });
		},
		() => {
			const a = k.int(6, 9), b = k.int(3, 5);
			return k.near(`Otağın uzunluğu ${a} m, eni ${b} m-dir. Döşəməyə neçə m² xalça lazımdır?`, a * b, `Sahə: ${a} · ${b} = ${a * b} m².`, {
				step: 2,
				traps: [2 * (a + b)]
			});
		}
	]),
	"riy-3-kutle": task((k) => [
		mixed(k, "kq", "q", 1e3, 50),
		convert(k, "t", "kq", 1e3, 9),
		unit(k, [
			[
				"Karandaşın kütləsini",
				"qram",
				"✏️"
			],
			[
				"Qarpızın kütləsini",
				"kiloqram",
				"🍉"
			],
			[
				"Filin kütləsini",
				"ton",
				"🐘"
			],
			[
				"Yük maşınının kütləsini",
				"ton",
				"🚚"
			]
		], [
			"qram",
			"kiloqram",
			"ton"
		], "Yüngül şeylər qramla, çox ağır şeylər tonla ölçülür."),
		() => k.m("Bərabər kütlələri birləşdir.", [
			["1 kq", "1 000 q"],
			["1 t", "1 000 kq"],
			["yarım kq", "500 q"]
		], "Min qram bir kiloqramdır.")
	], (k) => [
		mixed(k, "kq", "q", 1e3, 50),
		convert(k, "kq", "q", 1e3, 9, true),
		() => {
			const x = k.int(2, 8) * 100;
			return k.n(`Səbətdə ${x} q alma var. 1 kq olması üçün neçə qram lazımdır?`, 1e3 - x, `1 000 − ${x} = ${1e3 - x} q.`, { v: "🍎" });
		},
		() => {
			const x = k.int(2, 8);
			const y = x * 1e3 + k.one([
				-500,
				0,
				500
			]);
			return k.sign(x * 1e3, y, `${x} kq`, `${f(y)} q`, `${x} kq = ${f(x * 1e3)} q.`);
		},
		() => {
			const n = k.int(2, 6), m = k.int(2, 5);
			return k.n(`Hər biri ${m} kq olan ${n} paket un aldıq. Cəmi neçə kiloqramdır?`, n * m, `${n} · ${m} = ${n * m} kq.`, { v: "🛍️" });
		}
	]),
	"riy-3-tutum": task((k) => [
		() => {
			const x = k.int(2, 9) * 100;
			return k.n("Qabda neçə millilitr su var?", x, `Hər xətt 100 ml-dir: ${x} ml.`, { v: `{qab_${x}}` });
		},
		mixed(k, "l", "ml", 1e3, 50),
		() => k.m("Qaba uyğun tutumu seç.", [
			["çay qaşığı", "5 ml"],
			["stəkan", "200 ml"],
			["vedrə", "10 l"],
			["vanna", "150 l"]
		], "Əvvəl qabın böyüklüyünü gözünün önünə gətir."),
		() => {
			const x = k.int(2, 8) * 100;
			return k.n(`Qabda ${x} ml su var. 1 litr olması üçün neçə millilitr tökmək lazımdır?`, 1e3 - x, `1 000 − ${x} = ${1e3 - x} ml.`, { v: `{qab_${x}}` });
		}
	], (k) => [
		() => {
			const x = k.int(2, 9) * 100;
			return k.n("Suyun səviyyəsinə bax. Neçə millilitrdir?", x, `Hər xətt 100 ml: ${x} ml.`, { v: `{qab_${x}}` });
		},
		convert(k, "l", "ml", 1e3, 9),
		convert(k, "l", "ml", 1e3, 9, true),
		() => {
			const n = k.int(2, 5);
			return k.n(`Hər birinə 200 ml süd tutan ${n} stəkanı doldurduq. Neçə millilitr süd lazım oldu?`, 200 * n, `200 · ${n} = ${200 * n}.`, { v: "🥛" });
		},
		() => k.c("Yarım litr neçə millilitrdir?", "500", ["50", "250"], "1 000 : 2 = 500.")
	]),
	"riy-3-saat": task((k) => {
		const at = () => [k.int(1, 11), k.int(1, 11) * 5];
		return [
			() => {
				const [h, m] = at();
				return k.c("Saat neçəni göstərir?", time(h, m), [time(h === 11 ? 1 : h + 1, m), time(Math.max(1, Math.round(m / 5)), h * 5)].concat(time(h, (m + 10) % 60)), `Qısa əqrəb ${h} ədədini keçib, uzun əqrəb ${m / 5} üstündədir: ${m} dəqiqə.`, { v: `{saat_${h}_${m}}` });
			},
			() => {
				const h = k.int(13, 22);
				return k.n(`Rəqəmsal saatda ${h}:00 yazılıb. Əqrəbli saat neçəni göstərir?`, h - 12, `${h} − 12 = ${h - 12}.`);
			},
			() => {
				const h = k.int(7, 10), d = k.int(2, 5), m = k.int(1, 5) * 10;
				return k.c(`Gəzinti saat ${time(h, 0)} başladı, saat ${time(h + d, m)} bitdi. Nə qədər çəkdi?`, `${d} saat ${m} dəq`, [`${d + 1} saat ${m} dəq`, `${m} saat ${d} dəq`], `Saatlar: ${h + d} − ${h} = ${d}, dəqiqələr: ${m}.`, { v: "🚶" });
			},
			() => k.m("Bərabər vaxtları birləşdir.", [
				["1 dəqiqə", "60 saniyə"],
				["1 gün", "24 saat"],
				["1 həftə", "7 gün"],
				["1 il", "12 ay"]
			], "Vaxt vahidlərini yadda saxla.")
		];
	}, (k) => {
		const at = () => [k.int(1, 11), k.int(1, 11) * 5];
		return [
			() => {
				const [h, m] = at();
				return k.c("Əqrəblərə bax. Saat neçədir?", time(h, m), [
					time(h === 11 ? 1 : h + 1, m),
					time(h, (m + 10) % 60),
					time(h, (m + 30) % 60)
				], `Uzun əqrəb ${m} dəqiqəni göstərir.`, { v: `{saat_${h}_${m}}` });
			},
			() => {
				const x = k.int(2, 9);
				return k.n(`${x} saat neçə dəqiqədir?`, x * 60, `${x} · 60 = ${x * 60}.`);
			},
			() => {
				const x = k.int(2, 4);
				return k.n(`${x} gün neçə saatdır?`, x * 24, `${x} · 24 = ${x * 24}.`);
			},
			() => {
				const h = k.int(1, 9), m = k.int(1, 5) * 10;
				return k.c(`Günortadan sonra ${time(h, m)} rəqəmsal saatda necə yazılır?`, time(h + 12, m), [time(h + 10, m), time(h, m)], `${h} + 12 = ${h + 12}.`);
			},
			() => {
				const h = k.int(13, 18), m = k.int(2, 5) * 5, d = k.int(3, 6) * 5;
				return k.c(`Film saat ${time(h, m)} başlayır və ${d} dəqiqə davam edir. Nə vaxt bitir?`, time(h, m + d), [time(h + 1, m), time(h, m + d + 5 > 59 ? m : m + d + 5)], `${m} + ${d} = ${m + d} dəqiqə.`, { v: "🎬" });
			}
		];
	}),
	"riy-3-diaqram": task((k) => [
		readChart(k, "xetti", "gün"),
		readChart(k, "xetti", "çox"),
		readChart(k, "sutun", "az"),
		() => k.c("Xətti diaqramda xətt yuxarı qalxırsa, nə baş verir?", "Say artır", ["Say azalır", "Say dəyişmir"], "Xətt aşağı enəndə isə azalır.", { v: "📈" })
	], (k) => [
		readChart(k, "xetti", "gün"),
		readChart(k, "sutun", "çox"),
		readChart(k, "xetti", "az"),
		readChart(k, "xetti", "fərq"),
		() => k.c("Xətti diaqram nəyi yaxşı göstərir?", "Zamanla necə dəyişdiyini", ["Əşyanın rəngini", "Fiqurun sahəsini"], "Günləri və ya ayları ardıcıl görürük.")
	]),
	"riy-3-hadise": task((k) => [
		chance(k),
		chance(k),
		() => k.m("Hadisəni qiymətləndir.", [
			["Çərşənbədən sonra cümə axşamı gələcək", "mütləq"],
			["Balıq ağaca dırmaşacaq", "mümkün deyil"],
			["Avqustda Bakıda isti olacaq", "çox güman ki"]
		], "Nə qədər əminsən? Ona uyğun söz seç."),
		() => k.c("Hansı torbadan mütləq qırmızı top çıxar?", "{torba_6}", ["{torba_3_3}", "{torba_0_6}"], "Orada başqa rəng yoxdur.")
	], (k) => [
		chance(k),
		() => k.c("Zəri atırıq. 7 düşə bilərmi?", "mümkün deyil", ["çox güman ki", "mütləq"], "Zərdə yalnız 1-dən 6-ya qədər xallar var.", { v: "🎲" }),
		() => k.c("Zəri atırıq. 7-dən kiçik ədəd düşəcəkmi?", "mütləq", ["çətin ki", "mümkün deyil"], "Zərdəki bütün ədədlər 7-dən kiçikdir.", { v: "🎲" }),
		() => k.o("Sözləri ehtimalı artan sıra ilə düz.", [
			"mümkün deyil",
			"çətin ki",
			"çox güman ki",
			"mütləq"
		], "Sonuncu söz tam əminlik bildirir."),
		() => k.c("Hansı torbadan sarı top çıxması çətindir?", "{torba_7_1}", ["{torba_1_7}", "{torba_0_6}"], "Orada sarı top cəmi birdir.")
	]),
	"riy-3-melumat": task((k) => [
		() => {
			const t = k.int(1, 7) * 5;
			return k.n("Termometr neçə dərəcə göstərir?", t, `${t} °C.`, { v: `{termo_${t}}` });
		},
		() => k.m("Temperaturu birləşdir.", [
			["su donur", "0 °C"],
			["insanın bədəni", "36 °C"],
			["su qaynayır", "100 °C"]
		], "Bu üç ədədi yadda saxla."),
		() => {
			const s = k.int(3, 9), a = k.int(3, 9);
			return k.n(`Sorğuda ${s} uşaq alma, ${a} uşaq üzüm seçdi. Neçə uşaqdan soruşublar?`, s + a, `${s} + ${a} = ${s + a}.`, { v: "🍎 🍇" });
		},
		() => k.o("Tədqiqatın addımlarını düz.", [
			"sual ver",
			"məlumat topla",
			"diaqram qur",
			"nəticə çıxar"
		], "Alimlər də belə işləyir!")
	], (k) => [
		() => {
			const t = k.int(1, 7) * 5;
			return k.n("Havanın temperaturu neçə dərəcədir?", t, `${t} °C.`, { v: `{termo_${t}}` });
		},
		() => {
			const x = k.int(18, 30), y = k.int(5, 15);
			return k.n(`Gündüz ${x} °C, gecə ${y} °C idi. Fərq neçə dərəcədir?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "🌡️" });
		},
		() => {
			const v = week(k, 5, 1, 6), i = v.indexOf(Math.min(...v));
			return k.c("Diaqram havanın temperaturunu göstərir. Ən soyuq gün hansıdır?", FIVE[i], k.r.shuffle(FIVE.filter((_, j) => j !== i)).slice(0, 2), `Ən alçaq sütun: ${v[i]} °C.`, { v: `{sutun_${v.join("_")}}` });
		},
		() => k.c("Temperaturu hansı cihazla ölçürük?", "Termometr", ["Tərəzi", "Xətkeş"], "Dərəcə °C işarəsi ilə yazılır."),
		() => k.c("Bir həftə hər səhər temperaturu yazdıq. Dəyişməni nə yaxşı göstərər?", "Xətti diaqram", ["Şeir", "Vurma cədvəli"], "Xətt temperaturun necə dəyişdiyini göstərir.", { v: "📈" })
	])
};
// src/content/grade-3/questions-texnologiya.ts
var PARTS = [
	2,
	4,
	6,
	8
];
var parts = ({ n }, r) => {
	const k = PARTS[r.int(0, 3)];
	return n("Dairə neçə bərabər hissəyə bölünüb?", k, `Hissələri bir-bir say: ${k}.`, {
		v: `{parts${k}}`,
		big: true
	});
};
var HALVES = [
	["heart", "ürək"],
	["tree", "küknar"],
	["butterfly", "kəpənək"],
	["vase", "güldan"]
];
/** What comes out when the folded paper is opened */
var unfold = ({ c }, r) => {
	const h = r.shuffle(HALVES);
	return c("Kağızı kəsib açdıq. Nə alındı?", `{full_${h[0][0]}}`, h.slice(1, 3).map((x) => `{full_${x[0]}}`), `Açanda bütöv ${h[0][1]} alınır.`, {
		v: `{half_${h[0][0]}}`,
		big: true
	});
};
var halfPairs = ({ m }, r) => m("Yarım fiqurun bütövünü tap.", r.shuffle(HALVES).slice(0, 3).map(([id]) => [`{half_${id}}`, `{full_${id}}`]), "İkinci yarı birincinin güzgüdəki əksi kimidir.");
var clay = ({ m }) => m("Formanı adı ilə birləşdir.", [
	["{clay_ball}", "kürəcik"],
	["{clay_rope}", "bağ"],
	["{clay_disc}", "yastı dairə"]
], "Yuvarlasaq kürəcik, yaysaq bağ, bassaq yastı dairə alınır.");
/** Exercises and tests of the Texnologiya lessons in texnologiya.ts */
var CRAFT_QUESTIONS = {
	"tex-3-alet": {
		practice: ({ c, m }) => [
			m("Aləti işi ilə birləşdir.", [
				["📏", "ölçür"],
				["✂️", "kəsir"],
				["🔨", "mismar vurur"]
			], "Hər işin öz aləti var."),
			c("Buğdadan nə hazırlanır?", "Çörək", ["Stul", "Mismar"], "Buğda üyüdülür, un olur, undan çörək bişir.", { v: "🌾" }),
			c("Hansı alət elektriklə işləyir?", "Elektrik burğusu", ["Çəkic", "Xətkeş"], "Çəkic və xətkeşə cərəyan lazım deyil.", { v: "🔌" }),
			m("Kimə hansı alət lazımdır?", [
				["👩‍🍳", "qazan"],
				["💇", "daraq"],
				["👷", "çəkic"]
			], "Hər peşənin öz alətləri var.")
		],
		quiz: ({ c }) => [
			c("Mismarı nə ilə vururuq?", "Çəkiclə", ["Xətkeşlə", "İynə ilə"], "Çəkic zərbə alətidir."),
			c("Taxtanı nə ilə kəsirik?", "Mişarla", ["Karandaşla", "Fırça ilə"], "Mişarın iti dişləri var.", { v: "🌲" }),
			c("Texnologiya nə üçündür?", "Faydalı şeylər düzəltmək", ["Yalnız oyun oynamaq", "Heç nə etməmək"], "Çörək də, paltar da, ev də texnologiya ilə hazırlanır."),
			c("Elektrik burğusu ilə kim işləyir?", "Böyüklər", ["Körpələr", "Pişiklər"], "Elektrik alətləri uşaqlar üçün təhlükəlidir."),
			c("Paltarı kim tikir?", "Dərzi", ["Aşpaz", "Sürücü"], "Dərzi iynə, sap və tikiş maşını ilə işləyir.", { v: "👗" })
		]
	},
	"tex-3-kesici": {
		practice: ({ c, m }) => [
			c("Qayçını dostuna necə verirsən?", "Dəstəyi ona tərəf", ["Ucu ona tərəf", "Ataraq"], "Belə versən, heç kim əlini kəsməz.", { v: "✂️" }),
			c("İynəni harada saxlayırıq?", "İynə qabında", ["Ağzımızda", "Cibimizdə"], "İynə itsə, kiməsə bata bilər.", { v: "🧵" }),
			m("Nə ilə görürük?", [
				["kağız kəsmək", "qayçı"],
				["parça tikmək", "iynə"],
				["deşik açmaq", "biz"]
			], "Qayçı kəsici, iynə və biz deşici alətdir."),
			c("Dairə kəsəndə nəyi fırladırıq?", "Kağızı", ["Masanı", "Stulu"], "Qayçı yerində qalır, kağız yavaş-yavaş dönür.", { v: "⭕" })
		],
		quiz: ({ c, o }) => [
			c("Hansı hərəkət təhlükəlidir?", "Qayçı ilə qaçmaq", ["Masada oturub kəsmək", "Qayçını qutuya qoymaq"], "Yıxılsan, yaralana bilərsən."),
			c("Yapışqan gözə düşdü. Nə edək?", "Çoxlu su ilə yuyaq", ["Əllə ovuşduraq", "Gözləyək, quruyar"], "Dərhal su ilə yu və böyükləri çağır."),
			c("Hansı deşici alətdir?", "İynə", ["Xətkeş", "Fırça"], "İynənin ucu itidir."),
			o("İşin sırasını düz.", [
				"yapışqan yax",
				"yapışdır",
				"əllərini yu"
			], "Yapışqanla işin sonunda əllərimizi yuyuruq."),
			c("Biz ilə nəyin üstündə işləyirik?", "Taxta altlığın", ["Dizimizin", "Yatağın"], "Altlıq həm əli, həm masanı qoruyur.")
		]
	},
	"tex-3-nisan": {
		practice: (b, r) => {
			const a = r.int(2, 9);
			return [
				parts(b, r),
				b.c(`Pərgarın ayaqlarını ${a} sm açıb dairə çəkdik. Dairənin radiusu neçədir?`, `${a} sm`, [`${a * 2} sm`, `${a + 1} sm`], "Pərgarın açılışı dairənin radiusuna bərabərdir.", {
					v: "{compass}",
					big: true
				}),
				b.o("Əvvəl nə, sonra nə?", [
					"ölç",
					"çək",
					"kəs"
				], "Əvvəlcə ölçüb nişanlayırıq, sonra kəsirik."),
				b.m("Nəyi nə ilə çəkirik?", [
					["dairə", "pərgar"],
					["düz xətt", "xətkeş"],
					["hazır fiqur", "trafaret"]
				], "Düzgün alət işi dəqiq edir.")
			];
		},
		quiz: ({ c, n }, r) => {
			const a = r.int(2, 8);
			return [
				c("Bu alət nədir?", "Pərgar", ["Mişar", "Çəkic"], "Pərgarla dairə çəkirik.", {
					v: "{compass}",
					big: true
				}),
				c("Radius hansı məsafədir?", "Mərkəzdən kənara qədər", ["Dairənin ətrafı", "Vərəqin uzunluğu"], "Radius mərkəzi çevrə ilə birləşdirir.", {
					v: "{radius}",
					big: true
				}),
				n("Dairəni iki dəfə yarıya qatlayıb açdıq. Neçə hissə alındı?", 4, "Bir qat 2 hissə, iki qat 4 hissə verir."),
				n(`Dairənin radiusu ${a} sm-dir. Pərgarı neçə sm açaq?`, a, "Pərgarı radius qədər açırıq."),
				c("Nişanlama nə vaxt edilir?", "Kəsməzdən əvvəl", ["Kəsəndən sonra", "Yapışdırandan sonra"], "Xətt qayçıya yol göstərir.", { v: "✏️" })
			];
		}
	},
	"tex-3-meiset": {
		practice: ({ c, m, n }) => [
			n("Gündə ən azı neçə dəfə diş fırçalamaq lazımdır?", 2, "Səhər və yatmazdan əvvəl.", { v: "🦷" }),
			m("Nə ilə təmizləyirik?", [
				["dişlər", "diş fırçası"],
				["əllər", "sabun"],
				["döşəmə", "süpürgə"]
			], "Hər işin öz köməkçisi var."),
			c("Əlləri nə vaxt yuyuruq?", "Yeməkdən əvvəl", ["Yalnız bayramda", "Yalnız yayda"], "Yeməkdən əvvəl və gəzintidən sonra əlləri sabunla yuyuruq.", { v: "🧼" }),
			c("Çantanı nə vaxt hazırlasan, səhər tələsməzsən?", "Axşamdan", ["Zəng çalanda", "Dərsdən sonra"], "Axşamdan hazır olan çanta səhəri rahat edir.", { v: "🎒" })
		],
		quiz: ({ c }) => [
			c("Hansı iş özünəxidmətdir?", "Yatağını yığmaq", ["Televizora baxmaq", "Yatmaq"], "Öz işini özün görmək böyüməkdir.", { v: "🛏️" }),
			c("Əlimizi yumasaq, nə ola bilər?", "Xəstələnə bilərik", ["Boyumuz uzanar", "Heç nə"], "Mikroblar əldən ağıza keçir.", { v: "🦠" }),
			c("Corabı nə vaxt dəyişirik?", "Hər gün", ["Ayda bir dəfə", "İldə bir dəfə"], "Təmiz corab ayaqların sağlamlığıdır.", { v: "🧦" }),
			c("Hansı əşya yalnız özünün olmalıdır?", "Diş fırçası", ["Top", "Kitab"], "Başqasının diş fırçasından istifadə etmək olmaz."),
			c("Otağı yığışdırmaq niyə lazımdır?", "Təmiz və rahat olsun", ["Böyük olsun", "Soyuq olsun"], "Yığılmış otaqda hər şeyi asan tapırsan.", { v: "🧹" })
		]
	},
	"tex-3-bitki": {
		practice: ({ c, m }, r) => [
			c("Bitkilər havaya nə buraxır?", "Oksigen", ["Tüstü", "Toz"], "Oksigen nəfəs almaq üçün lazımdır.", { v: "🌳" }),
			m("Bitkidən nə alınır?", r.shuffle([
				["pambıq", "parça"],
				["buğda", "çörək"],
				["üzüm", "kişmiş"],
				["şam ağacı", "taxta"]
			]).slice(0, 3), "Bitkilər bizi yedirir, geyindirir və evlərimizi tikir."),
			m("Meyvəni qrupu ilə birləşdir.", [
				["🍐", "toxumlu"],
				["🍒", "çəyirdəkli"],
				["🍓", "giləmeyvə"]
			], "Armud toxumlu, gilas çəyirdəkli, çiyələk isə giləmeyvədir."),
			c("Meşədə tanımadığın giləmeyvə gördün. Nə edirsən?", "Dadmıram, böyüklərə göstərirəm", ["Bir az yeyirəm", "Dostuma verirəm"], "Bəzi giləmeyvələr zəhərlidir.")
		],
		quiz: ({ c }) => [
			c("Hansı meyvənin çəyirdəyi var?", "Şaftalı", ["Alma", "Çiyələk"], "Şaftalının içində bir iri çəyirdək olur.", { v: "🍑" }),
			c("Parça üçün sap hansı bitkidən alınır?", "Pambıqdan", ["Kartofdan", "Xiyardan"], "Pambığın yumşaq lifindən sap əyirilir.", { v: "👕" }),
			c("Şəhərdə ağaclar nəyi azaldır?", "Tozu və səsi", ["Havanı", "Günəşi"], "Yarpaqlar tozu tutur, səsi udur.", { v: "🌲" }),
			c("Hansı tərəvəzdir?", "Yerkökü", ["Armud", "Gilas"], "Yerkökünün kökünü yeyirik."),
			c("Çobanyastığından nə hazırlayırlar?", "Çay", ["Şüşə", "Mismar"], "Çobanyastığı çayı dərman kimi də içilir.", { v: "🌼" })
		]
	},
	"tex-3-seher": {
		practice: ({ c, m, o }) => [
			c("Hansı süfrə düzgün düzülüb?", "{cover_good}", ["{cover_bad}"], "Çəngəl solda, bıçaq və qaşıq sağda olur."),
			m("Süfrədə yerini tap.", [
				["çəngəl", "solda"],
				["bıçaq", "sağda"],
				["boşqab", "ortada"]
			], "Çəngəl solda, bıçaq sağda, boşqab ortada."),
			o("Nahar üçün qabları aşağıdan yuxarı düz.", [
				"dayaz boşqab",
				"dərin boşqab",
				"şorba"
			], "Dərin boşqab dayazın üstünə qoyulur."),
			c("Kvadrat salfeti küncdən-küncə qatladıq. Nə alındı?", "Üçbucaq", ["Dairə", "Ulduz"], "Kvadratın yarısı üçbucaqdır.", { v: "◻️ → ❓" })
		],
		quiz: ({ c, n }, r) => {
			const a = r.int(3, 7);
			return [
				c("Çəngəl boşqabın hansı tərəfinə qoyulur?", "Soluna", ["Sağına", "Altına"], "Çəngəl solda olur."),
				c("Səhər yeməyi niyə vacibdir?", "Günə güc verir", ["Yuxu gətirir", "Vacib deyil"], "Yeyib çıxanda dərsdə diqqətli oluruq.", { v: "🍳" }),
				n(`Süfrədə ${a} nəfər olacaq. Hərəyə 1 çəngəl və 1 qaşıq lazımdır. Cəmi neçə əşya qoyaq?`, a * 2, `${a} çəngəl və ${a} qaşıq: ${a * 2}.`, { v: "🍴" }),
				c("Dərin boşqab nə üçündür?", "Şorba üçün", ["Çay üçün", "Salfet üçün"], "Dərin boşqabdan sulu yemək tökülmür.", { v: "🍲" }),
				c("Bıçağın ağzı hara baxır?", "Boşqaba tərəf", ["Qonşuya tərəf", "Yuxarıya"], "Belə daha təhlükəsizdir.")
			];
		}
	},
	"tex-3-sam": {
		practice: ({ c, m }) => [
			c("Duz uzaqdadır. Nə edirsən?", "Xahiş edirəm, versinlər", ["Masanın üstündən dartınıram", "Qışqırıram"], "Nəzakətli xahiş hamının xoşuna gəlir.", { v: "🧂" }),
			c("Şam üçün hansı daha yaxşıdır?", "🥗", ["🍟", "🍰"], "Axşam yüngül yemək yaxşıdır."),
			m("Nə deyirik?", [
				["istəyəndə", "zəhmət olmasa"],
				["alanda", "təşəkkür edirəm"],
				["yeməkdən əvvəl", "nuş olsun"]
			], "Xoş sözlər süfrəni bəzəyir."),
			c("Şorba çox istidir. Nə edək?", "Gözləyək, soyusun", ["Bərkdən üfürək", "Tez içək"], "Üfürəndə şorba sıçraya bilər, isti yemək isə ağzı yandırar.", { v: "🍲" })
		],
		quiz: ({ c }) => [
			c("Ağzında yemək var, sənə sual verdilər. Nə edirsən?", "Əvvəlcə uduram", ["Dərhal danışıram", "Süfrədən qaçıram"], "Dolu ağızla danışmaq həm ədəbsizlik, həm də təhlükəlidir."),
			c("Şam yeməyini nə vaxt yeyirik?", "Yatmazdan 2–3 saat əvvəl", ["Yatanda", "Gecəyarısı"], "Yemək həzm olunmağa vaxt tapır.", { v: "🌙" }),
			c("Artıq qalan çörəyi nə edək?", "Saxlayıb sonra yeyək", ["Zibilə ataq", "Yerə ataq"], "Çörəkdə çox insanın əməyi var.", { v: "🍞" }),
			c("Yemək zamanı telefon harada olmalıdır?", "Süfrədən kənarda", ["Əlimizdə", "Boşqabda"], "Süfrədə bir-birimizlə vaxt keçiririk.", { v: "📵" }),
			c("Ümumi qabdan hansı tikəni götürürük?", "Bizə yaxın olanı", ["Ən uzaqdakını", "Hamısını"], "Qabı qarışdırıb seçmək nəzakətli deyil.")
		]
	},
	"tex-3-ilbiz": {
		practice: (b) => [
			clay(b),
			b.n("4 bağın hər birini yarı böldük. Neçə ayaq alındı?", 8, "4 · 2 = 8.", {
				v: "{oct_star}",
				big: true
			}),
			b.o("İşin sırasını düz.", [
				"kürəcik yuvarla",
				"ayaqları yay",
				"başı bərkit"
			], "Əvvəlcə kürəciklər, sonra ayaqlar, sonda baş."),
			b.c("Ayaqdakı ağ nöqtələr nədir?", "Sormaclar", ["Gözlər", "Dişlər"], "Sormaclarla əşyalardan yapışır.")
		],
		quiz: ({ c, n }, r) => {
			const k = r.int(2, 5);
			return [
				c("Bu heyvan harada yaşayır?", "Dənizdə", ["Meşədə", "Səhrada"], "Səkkizayaqlı ilbiz suda yaşayır.", { v: "🐙" }),
				n(`${k} səkkizayaqlı ilbiz düzəldirik. Neçə ayaq lazımdır?`, k * 8, `${k} · 8 = ${k * 8}.`),
				c("Kürəciyi necə düzəldirik?", "Ovcumuzda yuvarlayırıq", ["Qayçı ilə kəsirik", "Suya salırıq"], "Ovucların arasında dairəvi hərəkət edirik.", {
					v: "{clay_ball}",
					big: true
				}),
				c("Plastilinlə nəyin üstündə işləyirik?", "Altlığın", ["Xalçanın", "Yatağın"], "Altlıq masanı təmiz saxlayır."),
				c("Səkkizayaqlı ilbizin başqa adı nədir?", "Ahtapot", ["Tısbağa", "Delfin"], "İkisi də eyni heyvandır.")
			];
		}
	},
	"tex-3-tank": {
		practice: (b) => [
			b.c("Bu hissə necə adlanır?", "Tırtıl", ["Qala", "Top"], "Tırtıl təkərlərin ətrafına dolanan lentdir.", {
				v: "{track}",
				big: true
			}),
			b.o("Modelin sırasını düz.", [
				"tırtıllar",
				"gövdə",
				"qala",
				"top"
			], "Aşağıdan yuxarı yığırıq."),
			b.c("Kürəciyi təkərə necə çeviririk?", "Yastılayırıq", ["Uzadırıq", "İsladırıq"], "Basanda yastı dairə alınır.", {
				v: "{clay_disc}",
				big: true
			}),
			b.m("Hissəni yeri ilə birləşdir.", [
				["tırtıl", "altda"],
				["gövdə", "ortada"],
				["qala", "üstdə"]
			], "Hər hissənin öz yeri var.")
		],
		quiz: ({ c, n }) => [
			n("Tanka neçə tırtıl lazımdır?", 2, "Biri sağda, biri solda.", {
				v: "{tank}",
				big: true
			}),
			c("Tırtıl nəyə kömək edir?", "Palçıqda batmamağa", ["Uçmağa", "Üzməyə"], "Enli tırtıl yumşaq torpaqda batmır."),
			c("Topu hansı formadan düzəldirik?", "Nazik çubuqdan", ["Böyük kürəcikdən", "Yastı dairədən"], "Plastilini yayanda çubuq alınır."),
			c("Hansı maşın da tırtılla gedə bilər?", "Buldozer", ["Velosiped", "Avtobus"], "Buldozer yumşaq torpaqda işləyir."),
			c("Tankın qalası harada yerləşir?", "Gövdənin üstündə", ["Tırtılın altında", "Təkərin içində"], "Top qalaya bərkidilir.")
		]
	},
	"tex-3-zebr": {
		practice: ({ c, m, o }) => [
			c("Zebrin zolaqları üçün hansı forma lazımdır?", "Nazik bağ", ["Böyük kürəcik", "Kub"], "Nazik yayılmış plastilin zolaq olur.", { v: "🦓" }),
			o("İşin sırasını düz.", [
				"gövdə və baş",
				"zolaqlar",
				"ayaqlar"
			], "Əvvəlcə böyük hissə, sonra kiçiklər."),
			m("Hansı plastilin lazımdır?", [
				["🐘", "boz"],
				["🐸", "yaşıl"],
				["🦊", "narıncı"]
			], "Rəngi heyvana görə seçirik."),
			c("Zebr kimin qohumudur?", "Atın", ["Pişiyin", "Balığın"], "Zebr zolaqlı vəhşi ata oxşayır.", { v: "🐴" })
		],
		quiz: ({ c, n }) => [
			c("Zebr harada yaşayır?", "Afrikada", ["Şimal qütbündə", "Dənizdə"], "Zebrlər Afrikanın düzənliklərində yaşayır.", { v: "🌍" }),
			n("Zebr üçün neçə ayaq düzəldirik?", 4, "2 ön və 2 arxa ayaq."),
			c("Ayaqlar çox nazik olsa, nə olar?", "Zebr yıxılar", ["Zebr qaçar", "Zebr böyüyər"], "Ayaqlar gövdəni saxlamalıdır."),
			c("Zebrin zolaqları nəyə bənzədilir?", "Barmaq izinə", ["Saata", "Buluda"], "Hər zebrin naxışı özünəməxsusdur."),
			c("Zebrə hansı iki rəng lazımdır?", "Ağ və qara", ["Göy və sarı", "Yaşıl və qırmızı"], "Gövdə ağ, zolaqlar qara plastilindən.", { v: "🦓" })
		]
	},
	"tex-3-cicek": {
		practice: ({ c, m, o }) => [
			m("Kağız elementi adı ilə birləşdir.", [
				["{ring}", "üzük"],
				["{drop}", "ilgək"],
				["{strip_heart}", "ürək"]
			], "Hamısı bir kağız zolaqdan düzəlir."),
			c("Üzük almaq üçün zolağın nəyini yapışdırırıq?", "İki ucunu", ["Ortasını", "Heç nəyini"], "Uclar birləşəndə halqa alınır.", {
				v: "{ring}",
				big: true
			}),
			o("İşin sırasını düz.", [
				"zolaqları kəs",
				"ilgək düzəlt",
				"çiçəyi yığ"
			], "Hissələr hazır olandan sonra çiçəyi yığırıq."),
			c("Çiçəyin gövdəsi üçün hansı rəngi götürək?", "Yaşıl", ["Qara", "Bənövşəyi"], "Təbiətdə gövdə və yarpaq çox vaxt yaşıl olur.", { v: "🌷" })
		],
		quiz: ({ c, n }, r) => {
			const k = r.int(2, 6);
			return [
				n(`Bir çiçəyə 6 ilgək lazımdır. ${k} çiçəyə neçə ilgək lazımdır?`, k * 6, `${k} · 6 = ${k * 6}.`, {
					v: "{strip_flower}",
					big: true
				}),
				c("Zolaqların eni necə olmalıdır?", "Eyni", ["Hər biri fərqli", "Fərqi yoxdur"], "Eyni enli zolaqlardan səliqəli çiçək alınır."),
				c("Bu element necə adlanır?", "İlgək", ["Kvadrat", "Ulduz"], "İlgək damcıya oxşayır.", {
					v: "{drop}",
					big: true
				}),
				c("Zolağı kəsməzdən əvvəl nə edirik?", "Xətkeşlə çəkirik", ["Yapışqan yaxırıq", "Bükürük"], "Xətt üzrə kəsəndə zolaq düz olur.", { v: "📏" }),
				c("Hissələri fona yapışdırıb düzəldilən şəkil nədir?", "Aplikasiya", ["Musiqi", "Origami"], "Aplikasiyada hissələr fona yapışdırılır.")
			];
		}
	},
	"tex-3-panda": {
		practice: ({ c, m, o }) => [
			c("Panda əsasən nə yeyir?", "Bambuk", ["Balıq", "Pendir"], "Panda günün çox hissəsini bambuk yeməklə keçirir.", { v: "🐼" }),
			m("Silueti adı ilə birləşdir.", [
				["{sil_elephant}", "fil"],
				["{sil_rabbit}", "dovşan"],
				["{sil_duck}", "ördək"]
			], "Formaya baxıb heyvanı tanıyırıq."),
			o("İşin sırasını düz.", [
				"çək",
				"kəs",
				"yapışdır"
			], "Əvvəl kontur, sonra qayçı, sonda yapışqan."),
			c("Ağ fiqur hansı fonda daha aydın görünür?", "Qara", ["Ağ", "Açıq sarı"], "Ağ və qara bir-birini aydın göstərir.", { v: "🐼" })
		],
		quiz: ({ c }) => [
			c("Siluetdə nə görünür?", "Yalnız forma", ["Bütün rənglər", "Heyvanın səsi"], "Siluet bir rəngli təsvirdir.", {
				v: "{sil_cat}",
				big: true
			}),
			c("Panda hansı ölkədə yaşayır?", "Çində", ["Misirdə", "Azərbaycanda"], "Panda Çinin bambuk meşələrində yaşayır."),
			c("Pandaları niyə qoruyurlar?", "Sayları azdır", ["Çox qaçırlar", "Uça bilirlər"], "Nadir heyvanlara xüsusi qayğı lazımdır.", { v: "🐼" }),
			c("Fiqurun kənar xətti necə adlanır?", "Kontur", ["Radius", "Düyün"], "Kontur üzrə kəsirik.", { v: "✂️" }),
			c("Konturu niyə yavaş kəsirik?", "Səliqəli alınsın", ["Kağız uzansın", "Qayçı soyusun"], "Tələsəndə vacib hissə kəsilə bilər.")
		]
	},
	"tex-3-simmetrik": {
		practice: (b, r) => [
			unfold(b, r),
			halfPairs(b, r),
			b.c("Hansı fiqur simmetrikdir?", "🦋", ["🐌", "🔑"], "Kəpənəyin iki yarısı eynidir."),
			b.o("İşin sırasını düz.", [
				"qatla",
				"yarısını çək",
				"kəs",
				"aç"
			], "Kağızı sonda açanda bütöv fiqur görünür.")
		],
		quiz: ({ c, n }) => [
			c("Qat xəttini kəssək, nə olar?", "Fiqur iki yerə ayrılar", ["Fiqur böyüyər", "Heç nə dəyişməz"], "Qat xətti iki yarını birləşdirir."),
			c("Kəpənəyi iki eyni hissəyə bölən xətt nədir?", "Simmetriya oxu", ["Radius", "Tikiş"], "Bu xətt üzrə qatlayanda yarılar üst-üstə düşür.", { v: "🦋" }),
			n("Yarıya qatlanmış kağızda qıraqdan 1 deşik açdıq. Açanda neçə deşik olar?", 2, "Hər iki qatda bir deşik alınır.", { v: "📄" }),
			c("Bunu açsaq, nə alınar?", "Küknar", ["Balıq", "Top"], "Yarım küknar açılanda bütöv olur.", {
				v: "{half_tree}",
				big: true
			}),
			c("Kağızı yarıya qatlayıb niyə kəsirik?", "İki tərəf eyni olsun", ["Kağız qalınlaşsın", "Rəngi dəyişsin"], "Hər iki yarı birlikdə kəsilir.")
		]
	},
	"tex-3-qar": {
		practice: ({ c, n, o }, r) => {
			const k = r.int(2, 5);
			return [
				n("Qar dənəciyinin adətən neçə guşəsi olur?", 6, "Buz kristalları altıguşəli böyüyür.", { v: "❄️" }),
				o("İşin sırasını düz.", [
					"kağızı qatla",
					"naxış kəs",
					"ehtiyatla aç"
				], "Nazik kağız cırılmasın deyə yavaş açırıq."),
				c("Hansı kağız daha yaxşıdır?", "Nazik salfet", ["Qalın karton", "Qutu qapağı"], "Nazik kağız qatlananda da asan kəsilir."),
				n(`${k} qar dənəciyinin cəmi neçə guşəsi var?`, k * 6, `${k} · 6 = ${k * 6}.`, { v: "❄️".repeat(k) })
			];
		},
		quiz: ({ c }) => [
			c("Qar dənəciyi nədən ibarətdir?", "Buzdan", ["Pambıqdan", "Kağızdan"], "O, kiçik buz kristalıdır.", { v: "❄️" }),
			c("Qar dənəciyi əlimizdə nə olur?", "Əriyir", ["Böyüyür", "Uçub gedir"], "Əlimiz isti olduğu üçün buz suya çevrilir.", { v: "💧" }),
			c("Kağızı niyə bir neçə dəfə qatlayırıq?", "Naxış təkrarlansın", ["Kağız islansın", "Rəngi dəyişsin"], "Bir kəsik hər qatda təkrar olunur."),
			c("Hər qar dənəciyinin naxışı necədir?", "Fərqli", ["Tam eyni", "Naxışı olmur"], "Sən də hər dəfə başqa naxış kəsə bilərsən."),
			c("Kəsəndən sonra kağız qırıntılarını nə edirik?", "Yığışdırırıq", ["Yerdə qoyuruq", "Dostumuza atırıq"], "İş yeri həmişə təmiz qalmalıdır.", { v: "🧹" })
		]
	},
	"tex-3-kopek": {
		practice: ({ c, m, n, o }, r) => {
			const k = r.int(2, 6);
			return [
				m("Köpəyin hissəsini forması ilə birləşdir.", [
					["baş", "dairə"],
					["gövdə", "yarımdairə"],
					["tüklər", "nazik zolaqlar"]
				], "Köpəyimiz sadə fiqurlardan yığılıb."),
				n(`${k} dairənin hər birini yarı kəsdik. Neçə yarımdairə alındı?`, k * 2, `${k} · 2 = ${k * 2}.`, {
					v: "{dog_parts}",
					big: true
				}),
				o("Yapışdırma sırasını düz.", [
					"gövdə",
					"baş",
					"qulaqlar"
				], "Böyük hissədən kiçiyə doğru gedirik."),
				c("Dairəni nə ilə çəkirik?", "{compass}", ["📏", "🔨"], "Dairə üçün pərgar lazımdır.")
			];
		},
		quiz: ({ c }) => [
			c("Köpəyin başı hansı fiqurdur?", "Dairə", ["Üçbucaq", "Kvadrat"], "Şəklə diqqətlə bax.", {
				v: "{dog}",
				big: true
			}),
			c("Yarımdairəni necə alırıq?", "Dairəni ortadan kəsirik", ["Kvadratı bükürük", "İki dairə yapışdırırıq"], "Dairənin yarısı yarımdairədir."),
			c("Köpəyin gözlərini nə ilə çəkirik?", "Flomasterlə", ["Qayçı ilə", "Yapışqanla"], "Kiçik hissələri çəkmək daha asandır.", { v: "🐶" }),
			c("Dörd bərabər tərəfi olan fiqur hansıdır?", "Kvadrat", ["Dairə", "Yarımdairə"], "Dairənin isə tərəfi yoxdur."),
			c("Ev aplikasiyasının damı üçün hansı fiqur yaraşır?", "Üçbucaq", ["Dairə", "Ürək"], "Üçbucaq dam kimi görünür.", { v: "🏠" })
		]
	},
	"tex-3-bayraq": {
		practice: ({ c, m, n, o }) => [
			o("Bayrağın zolaqlarını yuxarıdan aşağı düz.", [
				"mavi",
				"qırmızı",
				"yaşıl"
			], "Mavi yuxarıda, qırmızı ortada, yaşıl aşağıdadır."),
			n("Bayrağımızdakı ulduzun neçə guşəsi var?", 8, "Ulduzumuz səkkizguşəlidir.", {
				v: "{flag}",
				big: true
			}),
			m("Bayraqda yerini tap.", [
				["mavi", "yuxarıda"],
				["qırmızı", "ortada"],
				["yaşıl", "aşağıda"]
			], "Bayrağın rənglərini həmişə bu sıra ilə düzürük."),
			c("Kağız dairəcikləri nə ilə tez kəsmək olar?", "Deşikaçanla", ["Xətkeşlə", "Karandaşla"], "Deşikaçan eyni ölçülü dairəciklər verir.")
		],
		quiz: ({ c, n }) => [
			c("Mozaika nədir?", "Kiçik hissələrdən yığılan şəkil", ["Bükülmüş kağız", "Tikilmiş parça"], "Hissələr yan-yana düzülür.", {
				v: "{flag_dots}",
				big: true
			}),
			n("Bayrağımızda neçə zolaq var?", 3, "Mavi, qırmızı, yaşıl."),
			c("Aypara və ulduz hansı rəngdədir?", "Ağ", ["Sarı", "Qara"], "Onlar qırmızı zolağın ortasındadır."),
			c("Yapışqanı necə yaxırıq?", "Zolaq-zolaq", ["Bütün vərəqə birdən", "Dairəciklərin üstünə tökürük"], "Hissə-hissə yaxanda yapışqan qurumur.", { v: "🧴" }),
			c("Bayrağa necə yanaşırıq?", "Hörmətlə", ["Oyuncaq kimi", "Fikir vermirik"], "Bayraq dövlətimizin rəmzidir.")
		]
	},
	"tex-3-xari": {
		practice: ({ c, m, o }) => [
			c("Xarıbülbül hansı şəhərin rəmzidir?", "Şuşanın", ["Sumqayıtın", "Lənkəranın"], "Xarıbülbül Qarabağ dağlarında bitir.", {
				v: "{xari}",
				big: true
			}),
			o("İşin sırasını düz.", [
				"konturu çək",
				"kürəcik yuvarla",
				"yerinə düz"
			], "Kontur kürəciklərə yer göstərir."),
			c("Kiçik kürəcik üçün əvvəlcə nə yayırıq?", "Nazik bağ", ["Böyük lövhə", "Kub"], "Bağı doğrayanda bərabər hissələr alınır.", {
				v: "{clay_rope}",
				big: true
			}),
			m("Çiçəyi rəngi ilə birləşdir.", [
				["🌻", "sarı"],
				["🌹", "qırmızı"],
				["{xari}", "bənövşəyi"]
			], "Rəngi çiçəyin özünə baxıb seçirik.")
		],
		quiz: ({ c }, r) => {
			const [a, b] = [r.int(6, 9), r.int(3, 5)];
			return [
				c("Bu çiçək nəyə oxşayır?", "Bülbülə", ["Balığa", "Pişiyə"], "Adı da buradan yaranıb.", {
					v: "{xari}",
					big: true
				}),
				c("Təbiətdə xarıbülbül görsən, nə edərsən?", "Baxaram, dərmərəm", ["Dərib evə apararam", "Ayaqlayaram"], "Nadir çiçəkləri qorumaq lazımdır."),
				c(`Bağı ${a} hissəyə doğradıq. ${b} belə bağdan neçə kürəcik alınar?`, a * b, [a * b + a, a * b - b], `${b} · ${a} = ${a * b}.`, { v: "🟣" }),
				c("Kürəcikləri necə düzürük?", "Bir-birinə yaxın", ["Uzaq-uzaq", "Üst-üstə"], "Araları boş qalmasa, şəkil aydın görünür."),
				c("Mozaika üçün kürəciklər necə olmalıdır?", "Eyni ölçüdə", ["Biri çox böyük", "Yaş"], "Eyni ölçülü hissələr səliqəli görünür.")
			];
		}
	},
	"tex-3-tovuz": {
		practice: ({ c, m, o }) => [
			c("Muncuqları işdən əvvəl necə ayırırıq?", "Rənglərinə görə", ["Dadına görə", "Səsinə görə"], "Lazım olan rəngi tez tapırıq.", { v: "🔵 🟢 🟡" }),
			o("İşin sırasını düz.", [
				"quşu çək",
				"yapışqan yax",
				"muncuq düz"
			], "Muncuq təzə yapışqana möhkəm yapışır."),
			c("Yapışqanı niyə hissə-hissə yaxırıq?", "Qurumasın", ["Soyumasın", "Rəngi dəyişsin"], "Quru yapışqana muncuq yapışmır."),
			m("Nədən mozaika düzəldirik?", [
				["bayraq", "rəngli kağız"],
				["tovuzquşu", "muncuq"],
				["quzu", "pambıqlı çöp"]
			], "Mozaika üçün çox material yarayır.")
		],
		quiz: ({ c, n }, r) => {
			const [a, b] = [r.int(4, 9), r.int(3, 6)];
			return [
				c("Tovuzquşunun ən gözəl yeri haradır?", "Quyruğu", ["Dırnağı", "Dimdiyi"], "O, quyruğunu yelpik kimi açır.", { v: "🦚" }),
				n(`Bir lələyə ${a} muncuq lazımdır. ${b} lələyə neçə muncuq lazımdır?`, a * b, `${b} · ${a} = ${a * b}.`),
				c("Muncuqla nə etmək olmaz?", "Ağıza salmaq", ["Sapa düzmək", "Rəngə görə ayırmaq"], "Kiçik əşyanı udmaq təhlükəlidir."),
				c("Quyruğunu yelpik kimi açan hansıdır?", "Erkək tovuzquşu", ["Yumurta", "Bala tovuzquşu"], "Erkəyin quyruğu uzun və rəngarəngdir."),
				c("Muncuqları düzməyə haradan başlayırıq?", "Mərkəzdən", ["Masadan", "Vərəqin arxasından"], "Sonra kənara doğru gedirik.")
			];
		}
	},
	"tex-3-quzu": {
		practice: ({ c, m, o }) => [
			c("Pambıq quzunun nəyinə oxşayır?", "Yununa", ["Gözünə", "Dırnağına"], "Yun da, pambıq da ağ və yumşaqdır.", { v: "🐑" }),
			m("Balası kimdir?", [
				["qoyun", "quzu"],
				["inək", "buzov"],
				["toyuq", "cücə"]
			], "Hər balanın öz adı var."),
			o("İşin sırasını düz.", [
				"pambığı kəs",
				"yapışqan yax",
				"pambığı düz",
				"üzünü çək"
			], "Üzünü sonda flomasterlə çəkirik."),
			c("Cücə mozaikası üçün pambığı hansı rəngə boyayaq?", "Sarı", ["Göy", "Qara"], "Balaca cücələr çox vaxt sarı olur.", { v: "🐥" })
		],
		quiz: ({ c, n }, r) => {
			const k = r.int(6, 12);
			return [
				n(`Hər çöpün 2 pambıq ucu var. ${k} çöpdən neçə pambıq uc alınar?`, k * 2, `${k} · 2 = ${k * 2}.`),
				c("Qoyundan bizə nə gəlir?", "Yun", ["Yumurta", "Bal"], "Yundan isti corab və jaket toxunur.", { v: "🐑" }),
				c("Yun kimi görünsün deyə pambığı necə düzürük?", "Sıx", ["Çox seyrək", "Bir dənə"], "Sıx düzəndə quzu yumşaq görünür."),
				c("Pambıqlı çöplə nə etmək olmaz?", "Qulağa soxmaq", ["Mozaika yığmaq", "Boya çəkmək"], "Qulağı zədələyə bilər."),
				c("Quzunun dırnaqlarını nə ilə çəkirik?", "Qara flomasterlə", ["Yapışqanla", "Xətkeşlə"], "Kiçik detalları flomasterlə tamamlayırıq.")
			];
		}
	},
	"tex-3-firlangic": {
		practice: ({ c, o, m }) => [
			c("Fırlanğıcı nə fırladır?", "Külək", ["Günəş işığı", "Musiqi"], "Hava qanadlara dəyib onları itələyir.", {
				v: "{pinwheel}",
				big: true
			}),
			o("İşin sırasını düz.", [
				"qatla",
				"kəs",
				"ucları ortaya gətir",
				"çöpə bərkit"
			], "Çöpə bərkidəndən sonra fırlanğıc hazırdır."),
			c("Kəsəndə harada dayanırıq?", "Mərkəzə çatmamış", ["Mərkəzi kəsəndən sonra", "Heç dayanmırıq"], "Mərkəz kəsilsə, kağız parçalanar.", {
				v: "{pin_cut}",
				big: true
			}),
			m("Nə ilə hərəkət edir?", [
				["{pinwheel}", "külək"],
				["🚲", "ayaqlarımız"],
				["🚗", "mühərrik"]
			], "Hər hərəkətə güc lazımdır.")
		],
		quiz: ({ c, n }) => [
			n("Kağız fırlanğıcın neçə qanadı var?", 4, "Kvadratın hər küncündən bir qanad alınır.", {
				v: "{pinwheel}",
				big: true
			}),
			c("Fırlanğıc üçün hansı kağız lazımdır?", "Kvadrat", ["Dairə", "Üçbucaq"], "Kvadratın qanadları eyni olur."),
			c("Külək yoxdursa, onu necə fırladaq?", "Üfürək və ya qaçaq", ["Gözləyək, böyüsün", "İsladaq"], "Qaçanda hava qanadlara dəyir.", { v: "🏃" }),
			c("Külək turbini nə verir?", "Elektrik", ["Su", "Kağız"], "Külək böyük qanadları fırladır və elektrik alınır.", { v: "💡" }),
			c("İynə ilə işləyəndə kim yanımızda olmalıdır?", "Böyüklər", ["Heç kim", "Pişik"], "İynə itidir, birlikdə daha təhlükəsizdir.")
		]
	},
	"tex-3-cerciva": {
		practice: ({ c, m, n, o }, r) => {
			const k = r.int(5, 12);
			return [
				c("Bu hissə necə adlanır?", "Modul", ["Radius", "Tırtıl"], "Çoxlu eyni moduldan böyük fiqur yığılır.", {
					v: "{module}",
					big: true
				}),
				n(`${k} qırmızı və ${k} ağ modul düzdük. Cəmi neçə modul oldu?`, k * 2, `${k} + ${k} = ${k * 2}.`),
				o("Növbəti addımları düz.", [
					"kağızı qatla",
					"modul düzəlt",
					"modulları birləşdir"
				], "Kiçik hissələrdən böyük iş yaranır."),
				m("Nədən yığılır?", [
					["divar", "kərpic"],
					["çərçivə", "modul"],
					["boyunbağı", "muncuq"]
				], "Böyük şeylər kiçik hissələrdən yaranır.")
			];
		},
		quiz: ({ c, n }) => [
			n("24 qırmızı və 24 ağ modul. Cəmi neçədir?", 48, "24 + 24 = 48.", {
				v: "{heart_frame}",
				big: true
			}),
			c("Modullar bir-birinə necə birləşir?", "Küncü cibə taxırıq", ["Mismarla vururuq", "Suda isladırıq"], "Hər modulun iki küncü və iki cibi var."),
			c("Çərçivənin forması nədir?", "Ürək", ["Ulduz", "Kub"], "Modulları ürək kimi əyirik."),
			c("Modulların ölçüsü necə olmalıdır?", "Eyni", ["Fərqli", "Çox böyük"], "Eyni modullar bir-birinə rahat keçir."),
			c("Çərçivənin içinə nə qoyuruq?", "Şəkil", ["Şorba", "Ayaqqabı"], "Sevdiyin şəkli bəzəyə bilərsən.", { v: "🖼️" })
		]
	},
	"tex-3-mamont": {
		practice: ({ c, m, o }) => [
			c("Mamont kimin qohumudur?", "🐘", ["🐎", "🐈"], "Mamont filin qədim qohumu idi.", {
				v: "{mammoth}",
				big: true
			}),
			o("İşin sırasını düz.", [
				"qatla",
				"kəs",
				"gözünü çək"
			], "Göz ən sonda çəkilir."),
			c("Kvadratı küncdən-küncə qatladıq. Nə alındı?", "Üçbucaq", ["Dairə", "Kub"], "Origamidə ilk addım çox vaxt belə olur.", { v: "◻️" }),
			m("Bədən hissəsini işi ilə birləşdir.", [
				["xortum", "su götürür"],
				["tük", "isti saxlayır"],
				["ayaq", "yeridir"]
			], "Uzun tük mamontu soyuqdan qoruyurdu.")
		],
		quiz: ({ c }) => [
			c("Mamontlar indi yaşayırmı?", "Xeyr, nəsli kəsilib", ["Bəli, meşədə", "Bəli, dənizdə"], "Onların sümüklərini torpaqda tapırlar."),
			c("Mamontun tükü niyə uzun idi?", "Soyuqdan qorunurdu", ["Uçmaq üçün", "Üzmək üçün"], "Mamontlar soyuq yerlərdə yaşayırdı.", { v: "❄️" }),
			c("Kağızqatlama sənəti necə adlanır?", "Origami", ["Mozaika", "Natürmort"], "Origamidə kağızı qatlayıb fiqur düzəldirik."),
			c("Qat xəttini niyə sığallayırıq?", "Düz və aydın olsun", ["İslansın", "Rənglənsin"], "Aydın qat növbəti addımı asanlaşdırır."),
			c("Bu fiqurun uzun burnu necə adlanır?", "Xortum", ["Dimdik", "Buynuz"], "Fil kimi mamontun da xortumu vardı.", {
				v: "{mammoth}",
				big: true
			})
		]
	},
	"tex-3-tikis": {
		practice: ({ c, m, o }) => [
			m("Tikişi adı ilə birləşdir.", [["{stitch_edge}", "kənar tikişi"], ["{stitch_loop}", "ilgək tikişi"]], "Kənar tikişi çəpdir, ilgək tikişinin isə qıraqda düz xətti var."),
			o("İşin sırasını düz.", [
				"sapı iynəyə tax",
				"tik",
				"düyün vur"
			], "Düyün tikişi sökülməkdən qoruyur."),
			c("Çox uzun sap götürsək, nə olar?", "Dolaşar", ["Qısalar", "Rəngi dəyişər"], "Qısa sapla tikmək daha rahatdır.", { v: "🧵" }),
			c("Kənar tikişində sap necə keçir?", "Çəp-çəp", ["Dairəvi", "Heç keçmir"], "Sap parçanın qırağından aşır.", {
				v: "{stitch_edge}",
				big: true
			})
		],
		quiz: ({ c }) => [
			c("Parçanın qırağını niyə tikirik?", "Sökülməsin", ["Uzansın", "İslansın"], "Tikilməyən qıraqdan saplar çıxır."),
			c("Bu hansı tikişdir?", "İlgək tikişi", ["Kənar tikişi", "Origami"], "Sap ilgək yaradır və qıraqda düz xətt qalır.", {
				v: "{stitch_loop}",
				big: true
			}),
			c("Tikişlərin arası necə olmalıdır?", "Eyni", ["Hər biri fərqli", "Çox uzaq"], "Bərabər tikiş həm gözəl, həm möhkəm olur."),
			c("İşi bitirdik. İynəni hara qoyuruq?", "İynə qabına", ["Stulun üstünə", "Yerə"], "Beləcə heç kimə batmaz."),
			c("Düymə köynəkdən düşüb. Nə edək?", "Yenidən tikək", ["Köynəyi ataq", "Kağızla yapışdıraq"], "Düymə tikmək çox faydalı bacarıqdır.", { v: "👕" })
		]
	},
	"tex-3-aslan": {
		practice: ({ c, m, o }) => [
			c("Yun ipdən aslanın nəyini düzəldirik?", "Yalını", ["Gözünü", "Dırnağını"], "Yumşaq ip yala çox oxşayır.", { v: "🦁" }),
			o("Topanın sırasını düz.", [
				"ipi dola",
				"möhkəm bağla",
				"ilgəkləri kəs",
				"uclarını aç"
			], "Bağlamadan kəssək, ip dağılar."),
			m("Hissəni materialı ilə birləşdir.", [
				["yal", "yun ip"],
				["gövdə", "karton"],
				["göz", "flomaster"]
			], "Bir oyuncaqda bir neçə material birləşir."),
			c("Topa daha sıx olsun deyə nə edək?", "İpi çox dolayaq", ["İpi az dolayaq", "İpi isladaq"], "Çox dolaq sıx topa deməkdir.", {
				v: "{pompon}",
				big: true
			})
		],
		quiz: ({ c, n }, r) => {
			const k = r.int(2, 6);
			return [
				c("İpi nəyə dolayırıq?", "Əlimizə", ["Boynumuza", "Lampaya"], "İpi boyuna dolamaq çox təhlükəlidir!", { v: "🧶" }),
				c("Kimin başında sıx yal olur?", "Erkək aslanın", ["Dovşanın", "Qurbağanın"], "Dişi aslanın yalı olmur."),
				n(`İpi ${k * 10} dəfə doladıq, 80 dəfə lazımdır. Neçə dolaq qalıb?`, 80 - k * 10, `80 − ${k * 10} = ${80 - k * 10}.`),
				c("İlgəkləri kəsməzdən əvvəl nə edirik?", "Möhkəm bağlayırıq", ["Rəngləyirik", "Yuyuruq"], "Bağlanmayan ip dağılır.", {
					v: "{pompon}",
					big: true
				}),
				c("Yun ip hansı heyvandan alınır?", "🐑", ["🦁", "🐟"], "Qoyunun yunu qırxılır və ip əyirilir.")
			];
		}
	},
	"tex-3-ayi": {
		practice: ({ c, m, n, o }) => [
			n("Ayı balası neçə hissədən yığılır?", 5, "Başla birlikdə gövdə və 4 pəncə.", {
				v: "{bear_parts}",
				big: true
			}),
			c("Sapı çəkəndə nə olur?", "Pəncələr tərpənir", ["Ayı danışır", "Rəngi dəyişir"], "Sap pəncələri çəkir.", {
				v: "{bear_toy}",
				big: true
			}),
			o("İşin sırasını düz.", [
				"hissələri kəs",
				"deşik aç",
				"sapla bağla"
			], "Deşiklər sap üçün lazımdır."),
			m("Hansı hissə hərəkətlidir?", [
				["saat", "əqrəb"],
				["velosiped", "təkər"],
				["qayçı", "tiyə"]
			], "Hərəkətli hissələr əşyanı işlədir.")
		],
		quiz: ({ c, n }, r) => {
			const k = r.int(2, 5);
			return [
				c("Pəncələri niyə möhkəm yapışdırmırıq?", "Tərpənsinlər deyə", ["Düşsünlər deyə", "Yapışqan yoxdur"], "Hərəkətli detal sərbəst dönməlidir.", {
					v: "{bear_toy}",
					big: true
				}),
				n(`${k} ayı balası üçün neçə pəncə kəsməliyik?`, k * 4, `${k} · 4 = ${k * 4}.`, { v: "🧸" }),
				c("Pəncələr eyni ölçüdə olsun deyə nədən istifadə edirik?", "Ülgüdən", ["Yapışqandan", "Muncuqdan"], "Ülgü ilə eyni fiquru bir neçə dəfə çəkmək olar."),
				c("Hissələri hansı materialdan kəsirik?", "Kartondan", ["Salfetdən", "Pambıqdan"], "Karton möhkəmdir, bükülmür."),
				c("Kartonda deşiyi nə ilə açırıq?", "Biz ilə, böyüklərlə birgə", ["Dişimizlə", "Karandaşın arxası ilə"], "Biz itidir, onunla tək işləmə.")
			];
		}
	},
	"tex-3-neqliyyat": {
		practice: ({ c, m }) => [
			c("Metro qatarı əsasən harada gedir?", "Yerin altında", ["Suda", "Havada"], "Metro yeraltı nəqliyyatdır.", { v: "🚇" }),
			m("Maşını işi ilə birləşdir.", [
				["avtobus", "sərnişin daşıyır"],
				["yük maşını", "yük daşıyır"],
				["dəzgah", "detal hazırlayır"]
			], "Hər maşının öz işi var."),
			c("Yolu hansı işıqda keçirik?", "🟢", ["🔴", "🟡"], "Yaşıl işıqda da əvvəlcə sola və sağa bax.", { v: "🚦" }),
			c("Qatar nəyin üstü ilə gedir?", "Relslərin", ["Qumun", "Buludun"], "Relslər qatara yol göstərir.", { v: "🚆" })
		],
		quiz: ({ c }) => [
			c("Maşın nə üçündür?", "İşi yüngülləşdirmək", ["İşi çətinləşdirmək", "Yalnız bəzək"], "Maşın insanın köməkçisidir.", { v: "⚙️" }),
			c("Hansı yerüstü nəqliyyatdır?", "Avtobus", ["Gəmi", "Təyyarə"], "Avtobus yolla gedir."),
			c("Zavodda detal kəsən maşın necə adlanır?", "Dəzgah", ["Metro", "Yelkənli"], "Dəzgah eyni işi tez və dəqiq görür.", { v: "🏭" }),
			c("Avtomobildə nə taxırıq?", "Təhlükəsizlik kəməri", ["Qanad", "Yelkən"], "Kəmər bizi qoruyur.", { v: "🚗" }),
			c("Yolu haradan keçirik?", "Piyada keçidindən", ["İstədiyimiz yerdən", "Dönmə yerindən qaçaraq"], "Keçiddə sürücülər bizi görür.", { v: "🚸" })
		]
	},
	"tex-3-havasu": {
		practice: ({ c, m }, r) => [
			m("Harada hərəkət edir?", [
				["təyyarə", "havada"],
				["gəmi", "suda"],
				["avtobus", "yolda"]
			], "Nəqliyyat yerdə, suda və havada olur."),
			m("Maşını işi ilə birləşdir.", r.shuffle([
				["kran", "yük qaldırır"],
				["ekskavator", "torpaq qazır"],
				["eskalator", "insan daşıyır"],
				["tanker", "neft daşıyır"]
			]).slice(0, 3), "Bu maşınlar ağır işləri asanlaşdırır."),
			c("Hava şarını nə qaldırır?", "İsti hava", ["Soyuq su", "Qum"], "İsti hava soyuqdan yüngüldür.", { v: "🎈" }),
			c("Bu maşın nə edir?", "Torpaq qazır", ["Uçur", "Paltar yuyur"], "Bu, ekskavatordur.", {
				v: "{digger}",
				big: true
			})
		],
		quiz: ({ c }) => [
			c("Tanker nə daşıyır?", "Neft", ["Yalnız sərnişin", "Qar"], "Tanker maye yük daşıyan gəmidir.", { v: "🚢" }),
			c("Hansı hava nəqliyyatıdır?", "Vertolyot", ["Qatar", "Qayıq"], "Vertolyot pərləri ilə uçur."),
			c("Yelkənlini nə hərəkət etdirir?", "Külək", ["Buz", "İşıq"], "Külək yelkəni itələyir.", { v: "⛵" }),
			c("Tikintidə ağır yükü yuxarı nə qaldırır?", "Qaldırıcı kran", ["Tozsoran", "Velosiped"], "Kran ağır yükləri hündürə qaldırır."),
			c("Gəminin forması nəyə oxşayır?", "Balığa", ["Kuba", "Ulduza"], "Uzunsov forma suyu asan yarır.", { v: "🌊" })
		]
	},
	"tex-3-avadanliq": {
		practice: ({ c, m }) => [
			m("Köməkçini işi ilə birləşdir.", [
				["{fridge}", "yeməyi qoruyur"],
				["{vacuum}", "tozu yığır"],
				["{washer}", "paltarı yuyur"]
			], "Bu maşınlar ev işini asanlaşdırır."),
			c("Elektrik cihazına necə toxunmaq olmaz?", "Yaş əllə", ["Quru əllə", "Böyüklərin yanında"], "Su cərəyanı keçirir, bu çox təhlükəlidir.", { v: "🔌" }),
			c("Ştekeri necə çıxarırıq?", "Özündən tutub", ["Naqildən dartıb", "Ayağımızla"], "Naqili dartsaq, qırıla bilər."),
			c("Hansı elektron maşındır?", "💻", ["🔨", "🪑"], "Noutbuk məlumatla işləyir.")
		],
		quiz: ({ c }) => [
			c("Yemək yayda xarab olmasın deyə hara qoyuruq?", "Soyuducuya", ["Pəncərəyə", "Paltaryuyana"], "Soyuqda yemək uzun müddət qalır."),
			c("Bu cihaz nə edir?", "Tozu yığır", ["Yemək bişirir", "Hesablayır"], "Bu, tozsorandır.", {
				v: "{vacuum}",
				big: true
			}),
			c("Kompüter sözünün mənası nədir?", "Hesablayıcı", ["Soyuducu", "Uçan"], "İlk kompüterlər hesablamaq üçün yaradılıb.", { v: "🖥️" }),
			c("Otaqdan çıxanda işığı nə edirik?", "Söndürürük", ["Açıq qoyuruq", "Örtürük"], "Belə elektrik enerjisinə qənaət edirik.", { v: "💡" }),
			c("Cihazdan tüstü çıxır. Nə edirsən?", "Uzaqlaşıb böyükləri çağırıram", ["Su tökürəm", "Özüm açıb baxıram"], "Elektrik cihazına su tökmək olmaz.")
		]
	}
};
// src/content/grade-3/questions-informatika.ts
/** Exercises and tests of the İnformatika lessons in informatika.ts */
var TECH_QUESTIONS = {
	"inf-3-insan": {
		practice: ({ c, m, n }) => [
			m("İnformasiyanı onu alan orqanla birləşdir.", [
				["Mahnı", "qulaq"],
				["Göy qurşağı", "göz"],
				["Ətir qoxusu", "burun"],
				["Limonun turşluğu", "dil"]
			], "Hər duyğu üzvü öz informasiyasını qəbul edir."),
			c("Hansı təbii informasiya mənbəyidir?", "Çiçək", ["Qəzet", "Televizor"], "Təbii mənbəni insan yaratmayıb.", { v: "🌸" }),
			n("İnsan informasiyanı neçə duyğu ilə alır?", 5, "Görmə, eşitmə, qoxu, dad və toxunma."),
			c("Havanın neçə dərəcə olduğunu dəqiq bilmək üçün nə lazımdır?", "Termometr", ["Gözlük", "Saat"], "Əlimiz yalnız isti və ya soyuq deyir, termometr isə dərəcəni göstərir.", { v: "🌡️" })
		],
		quiz: ({ c }) => [
			c("Şəklə baxanda hansı informasiya alırıq?", "Vizual", ["Dad", "Qoxu"], "Vizual informasiyanı gözlə alırıq.", { v: "🖼️" }),
			c("Pişiyi sığallayıb tüklərinin yumşaq olduğunu bildin. Bu hansı informasiyadır?", "Taktil", ["Səs", "Vizual"], "Taktil informasiya toxunma ilə gəlir.", { v: "🐱" }),
			c("Hansı süni informasiya mənbəyidir?", "Kitab", ["Şəlalə", "Bulud"], "Kitabı insan yaradıb.", { v: "📖" }),
			c("Evdə təksən, qapı döyülür. “Mənəm” deyən səs tanış deyil. Nə edərsən?", "Açmaram və böyüklərə zəng edərəm", ["Dərhal açaram", "Qapını aralayıb baxaram"], "Bir səs kimliyi bilmək üçün kifayət deyil."),
			c("Gözlük hansı duyğuya kömək edir?", "Görməyə", ["Eşitməyə", "Dada"], "Gözlüklə daha aydın görürük.", { v: "👓" })
		]
	},
	"inf-3-tebiet": {
		practice: ({ c, m, n }, r) => {
			const age = r.int(12, 45);
			return [
				m("Canlını onun güclü tərəfi ilə birləşdir.", [
					["İt", "iyi yaxşı duyur"],
					["Qartal", "uzağı yaxşı görür"],
					["Yarasa", "çox incə səsləri eşidir"]
				], "Heyvanlar bəzən insandan daha çox informasiya alır."),
				n(`Kəsilmiş ağacda ${age} illik halqa var. Ağac təxminən neçə yaşındadır?`, age, "Hər il təxminən bir halqa əmələ gəlir.", { v: "🌳" }),
				c("Pəncərədəki dibçək gülü hansı tərəfə əyilir?", "İşığa tərəf", ["Divara tərəf", "Həmişə aşağı"], "Bitki işıq haqqında informasiya alır.", { v: "🌱" }),
				c("Qarda balaca pəncə izləri gördün. Bu nəyi bildirir?", "Buradan heyvan keçib", ["Tezliklə yay gələcək", "Qar isti olub"], "İz də informasiya mənbəyidir.", { v: "🐾" })
			];
		},
		quiz: ({ c }) => [
			c("Yarasa qaranlıqda yolunu nə ilə tapır?", "Səslə", ["Fənərlə", "Xəritə ilə"], "Səsin əks-sədası ona qarşıda nə olduğunu bildirir.", { v: "🦇" }),
			c("Ağacın ensiz halqası nədən xəbər verir?", "Ağac həmin il az böyüyüb", ["Ağacda yuva olub", "Ağac həmin il əkilib"], "Quraq ildə ağac az böyüyür."),
			c("İnsan quşlara baxıb nə yaradıb?", "Təyyarə", ["Stol", "Qaşıq"], "Təbiət ixtiraçılara fikir verir.", { v: "✈️" }),
			c("Susuz yerdə bitkinin kökü niyə uzun olur?", "Dərindəki suya çatmaq üçün", ["Günəşi görmək üçün", "Yarpaq açmaq üçün"], "Kök suyu axtarıb dərinə gedir."),
			c("Hansı fikir doğrudur?", "Bitkilər də ətrafdan informasiya alır", ["İnformasiyanı yalnız insan alır", "Heyvanlar heç nə hiss etmir"], "Bütün canlılar ətrafdan informasiya alır.")
		]
	},
	"inf-3-proses": {
		practice: ({ c, m }) => [
			m("Hərəkəti proseslə birləşdir.", [
				["Nağıla qulaq asmaq", "qəbul etmək"],
				["Gündəliyə yazmaq", "saxlamaq"],
				["Məsələ həll etmək", "emal etmək"],
				["Dostuna xəbər vermək", "ötürmək"]
			], "Hər gün bu proseslərin hamısını yerinə yetirirsən."),
			c("Lüğətdə söz tapmaq hansı prosesdir?", "Axtarmaq", ["Silmək", "Çap etmək"], "Lazım olan informasiyanı axtarırıq.", { v: "🔎" }),
			c("Hansı informasiya daşıyıcısıdır?", "Fləş-disk", ["Alma", "Yastıq"], "Fləş-diskdə şəkil, mətn və musiqi saxlanır.", { v: "💾" }),
			c("Aysel otağın ölçülərini dəftərə yazdı. O nə etdi?", "İnformasiyanı saxladı", ["İnformasiyanı itirdi", "İnformasiyanı dadla aldı"], "Yazılan informasiya unudulmur.", { v: "📓" })
		],
		quiz: ({ c }) => [
			c("İnformasiya prosesi nədir?", "İnformasiya ilə görülən iş", ["Kompüterin rəngi", "Kitabın çəkisi"], "Qəbul, saxlama, emal, ötürmə və başqa işlər."),
			c("Termometrə baxıb havanın temperaturunu bildin. Hansı proses baş verdi?", "Qəbul etmək", ["Ötürmək", "Kodlaşdırmaq"], "Sən informasiyanı aldın.", { v: "🌡️" }),
			c("İnformasiyanı uzun illər saxlamaq üçün hansı daha etibarlıdır?", "Kitaba yazmaq", ["Yalnız yadda saxlamaq", "Bir dəfə pıçıldamaq"], "Yaddaş unuda bilər, kitab isə qalır.", { v: "📚" }),
			c("Dostuna təbrik məktubu göndərdin. Bu hansı prosesdir?", "Ötürmək", ["Axtarmaq", "Silmək"], "İnformasiya səndən dostuna çatdı.", { v: "💌" }),
			c("Parolu gizli saxlamaq hansı işdir?", "İnformasiyanı qorumaq", ["İnformasiyanı yaymaq", "Şəkil çəkmək"], "Bəzi informasiyaları yad adamlardan qoruyuruq.", { v: "🔐" })
		]
	},
	"inf-3-oturme": {
		practice: ({ c, m }) => [
			m("Mənbəni qəbuledici ilə birləşdir.", [
				["Müəllim izah edir", "şagirdlər"],
				["Radio danışır", "dinləyici"],
				["Yazıçı kitab yazır", "oxucu"]
			], "Mənbə verir, qəbuledici alır."),
			c("Hansında informasiya mübadiləsi var?", "İki dost telefonla danışır", ["Uşaq televizora baxır", "Oğlan radioya qulaq asır"], "Mübadilədə hər iki tərəf həm verir, həm alır.", { v: "📱" }),
			c("Kəşfiyyatçı arı çiçəklərin yerini kimə xəbər verir?", "O biri arılara", ["Çiçəklərə", "Buludlara"], "Arı pətəkdə xüsusi “rəqslə” yolu göstərir.", { v: "🐝" }),
			c("Bütün ölkəyə xəbəri tez çatdırmaq üçün nə uyğundur?", "Televiziya", ["Pıçıltı", "Bir məktub"], "Televiziyanı çoxlu insan eyni vaxtda izləyir.", { v: "📺" })
		],
		quiz: ({ c }) => [
			c("İnformasiyanı verən tərəf necə adlanır?", "Mənbə", ["Qəbuledici", "Kod"], "Mənbədən qəbulediciyə informasiya gedir."),
			c("Radioda mahnıya qulaq asırsan. Sən kimsən?", "Qəbuledici", ["Mənbə", "Heç biri"], "Radio mənbədir, sən qəbuledicisən.", { v: "📻" }),
			c("Başqa şəhərdəki nənənlə söhbət etmək üçün nə rahatdır?", "Telefon", ["Əl işarəsi", "Divar qəzeti"], "Məsafə uzaq olanda vasitəyə ehtiyac var."),
			c("Hansı kütləvi informasiya vasitəsidir?", "Qəzet", ["Gündəlik", "Şəxsi məktub"], "Qəzeti çoxlu insan oxuyur.", { v: "📰" }),
			c("Ötürmədə ən azı neçə tərəf olur?", "İki", ["Bir", "On"], "Bir mənbə və bir qəbuledici.")
		]
	},
	"inf-3-kod": {
		practice: ({ c, m, n }) => [
			m("Kodu mənası ilə birləşdir.", [
				["Yaşıl işıq", "keç"],
				["Qırmızı işıq", "dayan"],
				["Məktəb zəngi", "dərs başladı"]
			], "Bu kodları hamı eyni cür başa düşür."),
			c("Açar: A=1, B=2, C=3, Ç=4, D=5, E=6, Ə=7. Hansı söz gizlənib?", "ƏDƏB", ["BABA", "BACA"], "7 = Ə, 5 = D, 7 = Ə, 2 = B.", { v: "7 5 7 2" }),
			n("Açar: A=1, B=2, C=3, Ç=4. “AÇ” sözündəki ədədlərin cəmi neçədir?", 5, "A = 1, Ç = 4. 1 + 4 = 5."),
			c("Gizli qayda: hər hərfin yerinə əlifbada ondan sonrakını yazırıq. “AB” necə yazılar?", "BC", ["AB", "CA"], "A-dan sonra B, B-dən sonra C gəlir.")
		],
		quiz: ({ c }) => [
			c("Kodlaşdırma nədir?", "İnformasiyanı işarələrlə ifadə etmək", ["İnformasiyanı unutmaq", "Kompüteri söndürmək"], "İşarə hərf, rəqəm, rəng və ya səs ola bilər."),
			c("Yazı yazanda səsləri nə ilə əvəz edirik?", "Hərflərlə", ["Rənglərlə", "Qoxularla"], "Hərflər səslərin kodudur."),
			c("Açar: A=1, B=2, C=3, Ç=4. Bu, hansı sözdür?", "BACA", ["ACAB", "ÇABA"], "2 = B, 1 = A, 3 = C, 1 = A.", { v: "2 1 3 1" }),
			c("Kodu oxumaq üçün nə bilmək lazımdır?", "Kodun açarını", ["Vərəqin rəngini", "Yazanın yaşını"], "Açar hər işarənin mənasını göstərir.", { v: "🔑" }),
			c("Avtomobil siqnal verdi. Bu səs adətən nə deməkdir?", "Diqqət!", ["Yemək hazırdır", "Dərs bitdi"], "Siqnal kodlaşdırılmış xəbərdarlıqdır.", { v: "🚗" })
		]
	},
	"inf-3-rebus": {
		practice: ({ c }) => [
			c("Rebusu tap. Bu qarın adına “puz” əlavə et.", "Qarpuz", ["Qarğıdalı", "Yarpız"], "Qar + puz = Qarpuz.", { v: "❄️ + puz" }),
			c("Toyuq sözünün sonundan iki hərf sil. Nə qaldı?", "Toy", ["Yuq", "Toyu"], "Sondakı iki vergül son iki hərfi silir.", { v: "🐔 ,," }),
			c("“Qaz” sözündə Z=R. Hansı söz alınır?", "Qar", ["Raz", "Qız"], "Z hərfinin yerinə R yazırıq.", { v: "Z = R" }),
			c("“Saat” sözünün əvvəlindən iki hərf sil. Nə alındı?", "At", ["Sa", "Saa"], "Əvvəldəki vergüllər sözün başından silir.", { v: ",, ⏰" })
		],
		quiz: ({ c }) => [
			c("Rebus nədir?", "Şəkil və işarələrlə gizlədilmiş söz", ["Uzun hekayə", "Kompüter hissəsi"], "Rebus kodlaşdırmanın bir növüdür."),
			c("Rebusu tap. Quşun adı qartaldır.", "Qar", ["Tal", "Qart"], "Qartal sözünün sonundan üç hərf silinir.", { v: "🦅 ,,," }),
			c("“Qaya” sözünü tərsinə oxu.", "Ayaq", ["Yaqa", "Aqya"], "Baş-ayaq şəkil sözü sağdan sola oxumağı bildirir.", { v: "Qaya ←" }),
			c("“Dağ” sözündə D=Y. Hansı söz alınır?", "Yağ", ["Ağ", "Day"], "D gedir, yerinə Y gəlir.", { v: "⛰️ D = Y" }),
			c("Şəkildən əvvəlki bir vergül nə deməkdir?", "Sözün ilk hərfini sil", ["Sözün son hərfini sil", "Sözü iki dəfə oxu"], "Əvvəldəki vergül əvvəldən silir.")
		]
	},
	"inf-3-emal": {
		practice: ({ c, m, n }, r) => {
			const a = r.int(12, 30), b = r.int(5, 11);
			return [
				m("İnformasiyanı nəticə ilə birləşdir.", [
					["Yağış yağır", "çətir götürürəm"],
					["Gülün torpağı qurudur", "su verirəm"],
					["Qırmızı işıq yanır", "gözləyirəm"]
				], "Bildiklərimiz düzgün nəticə çıxarmağa kömək edir."),
				n(`Qutuda ${a} qələm var idi, ${b}-i paylandı. Bu informasiyanı emal et: neçə qələm qaldı?`, a - b, `${a} − ${b} = ${a - b}. Bu ədəd yeni informasiyadır.`, { v: "✏️" }),
				c("Aşpaz şorbanın dadına baxıb duz əlavə etdi. İlkin informasiya nə idi?", "Şorbanın dadı", ["Aşpazın papağı", "Qazanın rəngi"], "Dadı bildi, düşündü və nəticə çıxardı.", { v: "🍲" }),
				c("Hansı informasiyanın emalıdır?", "Mətni ingiliscədən tərcümə etmək", ["Kitabı rəfə qoymaq", "Məktubu poçta atmaq"], "Tərcümədə informasiyanı düşünüb yeni formaya salırıq.")
			];
		},
		quiz: ({ c }) => [
			c("Emal zamanı informasiyanı nə ilə birləşdiririk?", "Bildiklərimizlə", ["Yapışqanla", "Yalnız şəkillə"], "Məlumat və bilik birlikdə nəticə verir."),
			c("Masanın üstü tozludur. Hansı nəticə düzgündür?", "Masanı silmək lazımdır", ["Çətir götürmək lazımdır", "Yatmaq lazımdır"], "Toz insan üçün zərərlidir."),
			c("Emal edən necə adlanır?", "İcraçı", ["Müşahidəçi", "Oxucu"], "İcraçı insan və ya qurğu ola bilər."),
			c("Kompüter icraçı ola bilərmi?", "Bəli, informasiyanı emal edir", ["Xeyr, o yalnız işıq saçır", "Xeyr, icraçı yalnız insandır"], "Kompüter hesablayır, axtarır, düzür.", { v: "💻" }),
			c("Emaldan sonra alınan nəticə nədir?", "Yeni informasiya", ["Köhnə oyuncaq", "Boş vərəq"], "Nəticə bizə yeni bir şey deyir.")
		]
	},
	"inf-3-qrup": {
		practice: ({ c, m }) => [
			m("Obyekti qrupu ilə birləşdir.", [
				["Sərçə", "quşlar"],
				["Fincan", "qablar"],
				["Alma", "meyvələr"],
				["Avtobus", "nəqliyyat"]
			], "Qrupun adı ümumi əlaməti göstərir."),
			c("Hansı bu qrupa aid deyil: armud, gilas, kələm, nar?", "Kələm", [
				"Armud",
				"Gilas",
				"Nar"
			], "Kələm tərəvəzdir, qalanları meyvədir."),
			c("Bu qrupa ad ver.", "Musiqi alətləri", ["Mebel", "Geyimlər"], "Hamısında musiqi çalmaq olar.", { v: "🎸 🎹 🥁" }),
			c("Paxlava eyni vaxtda hansı iki qrupa aiddir?", "Şirniyyat və un məmulatı", ["Meyvə və tərəvəz", "Oyuncaq və qab"], "Bir obyekt müxtəlif qruplara aid ola bilər.")
		],
		quiz: ({ c }) => [
			c("Obyektləri bir qrupa nəyə görə yığırıq?", "Ümumi əlamətlərinə görə", ["Adlarının uzunluğuna görə", "Heç bir səbəb olmadan"], "Ümumi əlamət qrupu birləşdirir."),
			c("Həşəratların ümumi əlaməti hansıdır?", "Altı ayağı var", ["Tükü var", "Suda yaşayır"], "Arı, qarışqa, kəpənək altı ayaqlıdır.", { v: "🐜" }),
			c("Hansı “məktəb ləvazimatı” qrupuna aiddir?", "Xətkeş", ["Yastıq", "Qazan"], "Xətkeşlə dərsdə işləyirik.", { v: "📏" }),
			c("Bu qrupda artıq olan hansıdır: şir, pələng, stol, ayı?", "Stol", [
				"Şir",
				"Pələng",
				"Ayı"
			], "Stol heyvan deyil."),
			c("“Sərçə quşdur” cümləsində qrupun adı hansıdır?", "Quş", ["Sərçə", "Heç biri"], "Sərçə quşlar qrupuna daxildir.", { v: "🐦" })
		]
	},
	"inf-3-ferq": {
		practice: ({ c, m }) => [
			m("Heyvanı fərqləndirici əlaməti ilə birləşdir.", [
				["Fil", "uzun xortum"],
				["Zürafə", "çox uzun boyun"],
				["Kenquru", "qarnında kisə"],
				["Kirpi", "tikanlar"]
			], "Bu əlamətlərlə heyvanı dərhal tanıyırıq."),
			c("Hansı kəmiyyət əlamətidir?", "4 təkəri var", ["Göy rəngdədir", "Dəmirdəndir"], "Kəmiyyəti saymaq və ya ölçmək olar.", { v: "🚗" }),
			c("Hansı ümumi addır?", "Şagird", ["Sevil", "Toğrul"], "“Şagird” məktəbdə oxuyan bütün uşaqlara aiddir."),
			c("Yazı masasını yemək masasından nə fərqləndirir?", "Nə üçün istifadə olunması", ["Masa olması", "Ayaqlarının olması"], "Masa olmaq və ayaqlar ikisində də var.")
		],
		quiz: ({ c }) => [
			c("Fərqləndirici əlamət nədir?", "Obyekti qrupdakı başqalarından ayıran əlamət", ["Hamıda olan əlamət", "Obyektin qiyməti"], "O, obyekti seçməyə kömək edir."),
			c("Hansı keyfiyyət əlamətidir?", "Şirindir", ["Çəkisi 2 kiloqramdır", "Uzunluğu 10 santimetrdir"], "Dadı xətkeş və ya tərəzi ilə ölçmürük.", { v: "🍓" }),
			c("Təyyarəni quşdan nə fərqləndirir?", "Mühərrik", ["Qanadlar", "Uçmaq"], "Qanad və uçmaq quşda da var.", { v: "✈️" }),
			c("Üç top eyni ölçüdədir: qırmızı, göy, sarı. Onları nə ilə fərqləndirərsən?", "Rənglə", ["Ölçü ilə", "Forma ilə"], "Yalnız rəngləri fərqlidir.", { v: "⚽" }),
			c("“Çiçək” ümumi addır. Qrupdan birini seçdirən ad hansıdır?", "Lalə", ["Bitki", "Obyekt"], "Lalə bir çiçəyin öz adıdır.", { v: "🌷" })
		]
	},
	"inf-3-hami": {
		practice: ({ c, m }) => [
			m("Cümləni tamamla.", [
				["Quşların ... qanadı var", "hamısının"],
				["Quşların ... buynuzu yoxdur", "heç birinin"],
				["Quşların ... uça bilmir", "bəzisi"]
			], "Pinqvin və dəvəquşu uçmur, amma onların da qanadı var."),
			c("Hansı fikir doğrudur?", "Meyvələrin bəzisi sarıdır", ["Meyvələrin hamısı sarıdır", "Meyvələrin heç biri sarı deyil"], "Limon sarıdır, gilas isə yox.", { v: "🍋 🍒" }),
			c("Şəkildəki topların hamısı qırmızıdırmı?", "Xeyr, bəzisi qırmızıdır", ["Bəli, hamısı", "Heç biri qırmızı deyil"], "İkisi qırmızı, biri göydür.", { v: "🔴 🔵 🔴" }),
			c("“İtlərin hamısı ağdır” fikrini yalana çıxarmaq üçün nə kifayətdir?", "Bir qara it göstərmək", ["Bir ağ it göstərmək", "Bir ağ pişik göstərmək"], "“Hamısı” deyəndə bir əks misal bəs edir.", { v: "🐕" })
		],
		quiz: ({ c }) => [
			c("“Bəzisi” nə deməkdir?", "Qrupun bir hissəsi", ["Qrupun hər biri", "Heç kim"], "Hamısı deyil, amma var."),
			c("Hansı fikir yalandır?", "Balıqların hamısı ağacda yaşayır", ["Pişiklərin bəzisi qaradır", "Daşların heç biri danışmır"], "Balıqlar suda yaşayır."),
			c("Şəkilə uyğun söz hansıdır? “Heyvanların ... pişikdir.”", "hamısı", ["heç biri", "bəzisi"], "Burada yalnız pişiklər var.", { v: "🐱 🐱 🐱" }),
			c("Sinifdə 20 uşaq var, 8-i gözlük taxır. Doğru cümlə hansıdır?", "Uşaqların bəzisi gözlük taxır", ["Uşaqların hamısı gözlük taxır", "Uşaqların heç biri gözlük taxmır"], "20 uşaqdan yalnız 8-i, yəni bir hissəsi.", { v: "👓" }),
			c("“Kvadratların ... 4 tərəfi var.” Boşluğa nə yazaq?", "hamısının", ["heç birinin", "yalnız bəzisinin"], "Hər kvadratın dörd tərəfi var.")
		]
	},
	"inf-3-qanun": {
		practice: ({ c, n }, r) => {
			const a = r.int(2, 9), d = r.int(3, 6), x = r.int(40, 60), k = r.int(2, 5);
			return [
				n(`${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ... Növbəti ədəd hansıdır?`, a + 4 * d, `Hər dəfə ${d} əlavə olunur: ${a + 3 * d} + ${d} = ${a + 4 * d}.`),
				c("Sıradakı növbəti rəng hansıdır?", "qırmızı", ["göy", "yaşıl"], "“Qırmızı, göy, göy” təkrarlanır.", { v: "🔴 🔵 🔵 🔴 🔵 🔵 ?" }),
				n(`${x}, ${x - k}, ${x - 2 * k}, ... Növbəti ədəd hansıdır?`, x - 3 * k, `Hər dəfə ${k} azalır: ${x - 2 * k} − ${k} = ${x - 3 * k}.`),
				c("Bazar ertəsi, çərşənbə, cümə, ... Növbəti hansıdır?", "bazar", ["şənbə", "cümə axşamı"], "Hər dəfə bir gün buraxılır.", { v: "📅" })
			];
		},
		quiz: ({ c, n }, r) => {
			const s = r.int(1, 5), d = r.int(4, 7);
			return [
				c("Qanunauyğunluq nədir?", "Müəyyən qayda ilə növbələşmə", ["Təsadüfi qarışıqlıq", "Ən böyük ədəd"], "Qaydanı tapsaq, davamını bilirik."),
				n("1, 2, 4, 8, ... Növbəti ədəd hansıdır?", 16, "Hər ədəd əvvəlkindən 2 dəfə böyükdür: 8 · 2 = 16."),
				n(`${s}, ${s + d}, ?, ${s + 3 * d}. Sual işarəsinin yerində nə olmalıdır?`, s + 2 * d, `Hər dəfə ${d} əlavə olunur: ${s + d} + ${d} = ${s + 2 * d}.`),
				c("Sıranı davam etdir.", "🌙", ["⭐", "☀️"], "Ulduz və ay növbə ilə gəlir.", { v: "⭐ 🌙 ⭐ 🌙 ⭐ ?" }),
				c("Hansı hadisədə qanunauyğunluq var?", "Fəsillərin növbələşməsi", ["Zərin düşən üzü", "Yolda tapılan qəpik"], "Qışdan sonra həmişə yaz gəlir.")
			];
		}
	},
	"inf-3-xetti": {
		practice: ({ c, n, o }, r) => {
			const a = r.int(2, 6), b = 2 * r.int(2, 6) - a, k = r.int(1, 2);
			const add = b > 0 ? b : b + 6, sum = a + add;
			return [
				o("Əl yumaq alqoritmini düz.", [
					"Kranı aç",
					"Əllərini sabunla",
					"Əllərini yaxala",
					"Kranı bağla"
				], "Addımlar bir-birinin ardınca gəlir."),
				n(`Alqoritmi icra et: ${a} götür, ${add} əlavə et, 2-yə böl, ${k} çıx. Nəticə neçədir?`, sum / 2 - k, `${a} + ${add} = ${sum}, ${sum} : 2 = ${sum / 2}, ${sum / 2} − ${k} = ${sum / 2 - k}.`),
				c("“→3 ↓2” nə deməkdir?", "3 xana sağa, 2 xana aşağı", ["3 xana sola, 2 xana yuxarı", "3 xana aşağı, 2 xana sağa"], "Ox istiqaməti, ədəd xanaların sayını göstərir.", { v: "→3 ↓2" }),
				c("Robot →2 ↑1 ←2 getdi. O, başladığı yerə görə haradadır?", "1 xana yuxarıda", ["2 xana sağda", "Elə başladığı yerdə"], "Sağa 2 və sola 2 bir-birini tamamlayır, yuxarı 1 qalır.", { v: "🤖" })
			];
		},
		quiz: ({ c, n, o }, r) => {
			const x = r.int(2, 5), y = r.int(2, 5), z = r.int(1, 4);
			return [
				c("Xətti alqoritmdə addımlar necə yerinə yetirilir?", "Yazıldığı sıra ilə", ["İstənilən sıra ilə", "Axırdan əvvələ"], "Hər addım öz növbəsini gözləyir."),
				n(`Robot →${x} ↓${y} →${z} getdi. O, cəmi neçə xana keçdi?`, x + y + z, `${x} + ${y} + ${z} = ${x + y + z}.`, { v: "🤖" }),
				o("Məktub göndərmək alqoritmini düz.", [
					"Məktubu yaz",
					"Zərfə qoy",
					"Ünvanı yaz",
					"Poçt qutusuna at"
				], "Zərfi əvvəlcə göndərsək, içi boş gedər.", { v: "✉️" }),
				c("“Kranı bağla” addımını əl yuma alqoritminin əvvəlinə qoysaq, nə olar?", "Su gəlməz, alqoritm işləməz", ["Əllər daha tez yuyular", "Heç nə dəyişməz"], "Addımların sırası vacibdir.", { v: "🚰" }),
				c("Geri, başladığı xanaya qayıdan alqoritm hansıdır?", "→2 ←2", ["→2 →2", "→2 ↓2"], "Sağa 2, sonra sola 2 xana.")
			];
		}
	},
	"inf-3-budaq": {
		practice: ({ c, m, n }, r) => {
			const big = r.int(6, 14), small = r.int(1, 5);
			return [
				m("Şərti hərəkətlə birləşdir.", [
					["Əgər yağış yağırsa", "çətir götür"],
					["Əgər acsansa", "yemək ye"],
					["Əgər işıq qırmızıdırsa", "dayan"]
				], "Hərəkət şərtdən asılıdır."),
				n(`Qayda: ədəd 5-dən böyükdürsə, 4 çıx, əks halda 10 əlavə et. Sənin ədədin ${big}-dir. Nəticə?`, big - 4, `${big} 5-dən böyükdür: ${big} − 4 = ${big - 4}.`),
				n(`Həmin qayda ilə: 5-dən böyükdürsə, 4 çıx, əks halda 10 əlavə et. İndi ədəd ${small}-dir. Nəticə?`, small + 10, `${small} 5-dən böyük deyil: ${small} + 10 = ${small + 10}.`),
				c("Blok-sxemdə şərt hansı fiqurda yazılır?", "Rombda", ["Dairədə", "Ulduzda"], "Rombdan “hə” və “yox” yolları çıxır.", { v: "◇" })
			];
		},
		quiz: ({ c, n }, r) => {
			const t = r.int(12, 29);
			return [
				c("Budaqlanan alqoritmdə addımlar nədən asılıdır?", "Şərtdən", ["Rəngdən", "Vərəqin ölçüsündən"], "Şərtin cavabı yolu seçir."),
				c("Eyni anda neçə budaq yerinə yetirilir?", "Yalnız biri", ["Hər ikisi", "Heç biri"], "Ya “hə”, ya da “yox” yolu ilə gedirik."),
				n(`Qayda: ədəd cütdürsə, 2-yə böl, təkdirsə, 1 əlavə et. Ədəd ${t}-dir. Nəticə?`, t % 2 ? t + 1 : t / 2, t % 2 ? `${t} tək ədəddir: ${t} + 1 = ${t + 1}.` : `${t} cüt ədəddir: ${t} : 2 = ${t / 2}.`),
				c("“Əgər hava soyuqdursa, palto geyin, əks halda gödəkçəsiz çıx.” Çöl istidir. Nə edirsən?", "Gödəkçəsiz çıxıram", ["Palto geyinirəm", "Evdən çıxmıram"], "Şərt ödənmir, ona görə “əks halda” yolu ilə gedirik.", { v: "☀️" }),
				c("Hansı cümlədə şərt var?", "Əgər dərslərin bitibsə, oyna", ["Qapını aç", "Kitabı götür"], "“Əgər” sözü şərti bildirir.")
			];
		}
	},
	"inf-3-yol": {
		practice: ({ c, n }, r) => {
			const a = r.int(200, 300), b = r.int(150, 250), d = r.int(300, 340);
			return [
				n(`Məktəbdən mağazaya ${a} m, mağazadan evə ${b} m-dir. Mağazadan keçib evə gedən yol neçə metrdir?`, a + b, `${a} + ${b} = ${a + b} m.`, { v: "🏫 → 🏪 → 🏠" }),
				c(`Evə düz yol ${d} m, mağazadan keçən yol ${a + b} m-dir. Çörək almalısan. Hansı yolu seçərsən?`, "Mağazadan keçən yolu", ["Düz yolu", "Fərqi yoxdur"], "Yol uzundur, amma məqsədə uyğundur.", { v: "🍞" }),
				c("Dovşan yerkökünə gedir. Qısa yolda canavar var, uzun yol boşdur. O hansı yolu seçməlidir?", "Uzun yolu", ["Qısa yolu", "Canavara yaxınlaşmalıdır"], "Təhlükəsiz yol daha yaxşıdır.", { v: "🐰 🥕" }),
				c("Yol seçəndə ilk sual hansıdır?", "Məqsədim nədir?", ["Hansı ayaqqabım gözəldir?", "Yolun adı neçə hərfdir?"], "Əvvəl məqsəd, sonra yol.")
			];
		},
		quiz: ({ c }) => [
			c("Ən qısa yol həmişə məqsədəuyğun olurmu?", "Xeyr, məqsəddən asılıdır", ["Bəli, həmişə", "Bəli, gecə vaxtı"], "Bəzən uzun yol bizə lazım olan yerdən keçir."),
			c("Məktəbə tələsirsən, bütün yollar təhlükəsizdir. Hansını seçərsən?", "Ən qısasını", ["Ən uzununu", "Parkdan dolanan yolu"], "İndi məqsəd tez çatmaqdır.", { v: "🏫" }),
			c("Qısa yol tikinti sahəsindən keçir. Nə edərsən?", "Kənardan dolanaram", ["Tikintidən qaçaraq keçərəm", "Hasardan aşaram"], "Təhlükəsizlik vaxtdan vacibdir.", { v: "🚧" }),
			c("Anan dərman almağı tapşırıb. Məqsədəuyğun yol haradan keçir?", "Aptekin yanından", ["Yalnız ən qısa küçədən", "Oyun meydançasından"], "Tapşırıq yolu müəyyən edir."),
			c("Gəzintidə məqsəd gözəl mənzərəyə baxmaqdır. Hansı yol yaxşıdır?", "Dəniz kənarındakı uzun yol", ["Tunel", "Zirzəmi keçidi"], "Burada tələsməyə ehtiyac yoxdur.", { v: "🌊" })
		]
	},
	"inf-3-dovr": {
		practice: ({ c, n }, r) => {
			const k = r.int(3, 6), s = r.int(2, 5), pool = r.int(4, 9), each = r.int(3, 5);
			return [
				n(`“${k} dəfə təkrar et: ${s} addım irəli.” Robot cəmi neçə addım atdı?`, k * s, `${k} · ${s} = ${k * s}.`, { v: "🤖 🔁" }),
				n(`Çənə ${pool * each} litr su tutur. Vedrə ${each} litrdir. “Vedrəni boşalt” addımı neçə dəfə təkrarlanacaq?`, pool, `${pool * each} : ${each} = ${pool}.`, { v: "💧" }),
				c("“Tullan, tullan, tullan, tullan” əmrini necə qısa yazmaq olar?", "4 dəfə təkrar et: tullan", ["Tullan və dayan", "2 dəfə təkrar et: tullan"], "Dövr yazını qısaldır."),
				c("“Yerdə muncuq qalana qədər götürüb sapa keçir.” Nə vaxt dayanırıq?", "Yerdə muncuq bitəndə", ["Birinci muncuqdan sonra", "Heç vaxt"], "Hər dəfə yoxlayırıq: muncuq qaldımı?")
			];
		},
		quiz: ({ c, n }, r) => {
			const t = r.int(4, 12);
			return [
				c("Alqoritmdə təkrarlanan addımlar necə adlanır?", "Dövr", ["Şərt", "Sənəd"], "Dövrü olan alqoritm dövri alqoritmdir.", { v: "🔁" }),
				n(`Ədəd ${t}-dir. “0 olana qədər 1 çıx.” Neçə dəfə çıxacağıq?`, t, `Hər dəfə 1 azalır, ${t} addımdan sonra 0 qalır.`),
				c("Dövrün sonu olmasa, nə olar?", "Alqoritm heç vaxt bitməz", ["Alqoritm daha tez bitər", "Heç nə dəyişməz"], "Hər alqoritmin sonu olmalıdır."),
				c("Hansı işdə hərəkət təkrarlanır?", "Pilləkənlə yuxarı qalxmaq", ["İşığı bir dəfə söndürmək", "Qapını bağlamaq"], "Hər pillədə eyni addımı atırıq."),
				n("“3 dəfə təkrar et: 1 alma və 1 armud götür.” Cəmi neçə meyvə götürdün?", 6, "Hər dəfə 2 meyvə: 3 · 2 = 6.", { v: "🍎 🍐" })
			];
		}
	},
	"inf-3-komputer": {
		practice: ({ c, m, o }) => [
			m("İnsanı kompüterlə müqayisə et.", [
				["Beyin", "prosessor və yaddaş"],
				["Qulaq", "mikrofon"],
				["Göz", "veb-kamera"],
				["Səs telləri", "səsucaldan"]
			], "Kompüter bir az bizə bənzəyir, amma onu insan idarə edir."),
			o("Şəklin yolunu düz.", [
				"Kamera şəkli çəkir",
				"Prosessor emal edir",
				"Monitor göstərir"
			], "Giriş, emal, çıxış."),
			c("Hansı giriş qurğusudur?", "Skaner", ["Monitor", "Printer"], "Skaner kağızdakı şəkli kompüterə daxil edir."),
			c("Məktubu kağızda almaq üçün nə lazımdır?", "Printer", ["Mikrofon", "Veb-kamera"], "Printer çıxış qurğusudur.", { v: "🖨️" })
		],
		quiz: ({ c }) => [
			c("İnformasiyanı kompüterdə nə emal edir?", "Prosessor", ["Monitor", "Klaviatura"], "Prosessor kompüterin “beyni”dir."),
			c("Kompüter sönəndə sərt diskdəki şəkillərə nə olur?", "Qalır", ["Hamısı silinir", "Çap olunur"], "Sərt disk informasiyanı uzun müddət saxlayır.", { v: "💾" }),
			c("Hansı çıxış qurğusudur?", "Monitor", ["Klaviatura", "Mikrofon"], "Monitor nəticəni ekranda göstərir.", { v: "🖥️" }),
			c("Şəkilləri başqa kompüterə aparmaq üçün cibə nə qoymaq olar?", "Fləş-disk", ["Printer", "Monitor"], "Fləş-disk kiçik yaddaş qurğusudur."),
			c("Kompüterlə işləyəndə hansı düzgündür?", "Hərdən gözlərini dincəltmək", ["Yaş əllə düymələri basmaq", "Ekrana lap yaxın oturmaq"], "Tez-tez uzağa bax və ayağa qalxıb hərəkət et.")
		]
	},
	"inf-3-masa": {
		practice: ({ c, m, o }) => [
			m("Hissəni işi ilə birləşdir.", [
				["Simgə", "proqramı açır"],
				["Başlıq zolağı", "pəncərəni aparır"],
				["✕ düyməsi", "pəncərəni bağlayır"]
			], "Bütün proqram pəncərələri oxşar qurulub."),
			o("Proqramı açmaq üçün addımları düz.", [
				"Simgəni tap",
				"Oxu üzərinə gətir",
				"İki dəfə çıqqıldat"
			], "Sol düyməni iki dəfə tez basırıq.", { v: "🖱️" }),
			c("İş masasında proqramın simgəsi yoxdur. Onu haradan tapaq?", "Start menyusundan", ["Printerdən", "Səsucaldandan"], "Start menyusunda proqramların siyahısı var."),
			c("Pəncərə çox kiçikdir. Onu necə böyüdək?", "Kənarından tutub çəkərək", ["Ekranı itələyərək", "Səsi artıraraq"], "Kənarda ox ikitərəfli olur (↔).")
		],
		quiz: ({ c }) => [
			c("Kompüter açılanda ilk nə görünür?", "İş masası", ["Printer", "Çap olunmuş vərəq"], "Simgələr iş masasında yerləşir.", { v: "🖥️" }),
			c("Simgə nədir?", "Proqramı və ya qovluğu bildirən kiçik şəkil", ["Siçanın naqili", "Klaviaturanın düyməsi"], "Hər proqramın öz simgəsi olur."),
			c("Windows nədir?", "Əməliyyat sistemi", ["Oyuncaq", "Monitorun şüşəsi"], "O, proqramları və qurğuları idarə edir. “Windows” ingiliscə “pəncərələr” deməkdir."),
			c("Pəncərənin yerini dəyişmək üçün nədən tutub çəkirik?", "Başlıq zolağından", ["✕ düyməsindən", "Kursordan"], "Sol düyməni basılı saxlayıb siçanı aparırıq."),
			c("Proqramla işini bitirdin. Pəncərəni necə bağlayarsan?", "✕ düyməsi ilə", ["Monitoru çevirərək", "Naqili dartaraq"], "Əvvəlcə işini saxlamağı unutma.")
		]
	},
	"inf-3-qovluq": {
		practice: ({ c, m, o }) => [
			o("Yeni qovluq yaratmaq alqoritmini düz.", [
				"Boş yerdə sağ düyməni bas",
				"New seç",
				"Folder seç",
				"Ad yazıb Enter bas"
			], "New “yeni”, Folder “qovluq” deməkdir.", { v: "📁" }),
			m("Sənədi uyğun qovluqla birləşdir.", [
				["Dəniz fotosu", "Şəkillər"],
				["Sevimli mahnı", "Musiqi"],
				["Ana dili yazısı", "Dərslər"]
			], "Aydın adlı qovluqda axtardığını tez taparsan."),
			c("Qovluq nəyə bənzəyir?", "Sənədlər yığılan rəfə", ["Fənərə", "Saata"], "Rəfdə hər şeyin öz yeri olur."),
			c("Qovluğun içində başqa qovluq ola bilərmi?", "Bəli", ["Xeyr", "Yalnız bayramda"], "Məsələn, “Şəkillər” içində “Yay” və “Qış” qovluqları.")
		],
		quiz: ({ c }) => [
			c("Qovluq nə üçün lazımdır?", "Sənədləri nizamla saxlamaq üçün", ["Səsi artırmaq üçün", "Kompüteri soyutmaq üçün"], "Nizam olanda axtarış asandır.", { v: "📁" }),
			c("Yeni qovluq yaratmaq üçün iş masasında əvvəlcə nə edirik?", "Siçanın sağ düyməsini basırıq", ["Kompüteri söndürürük", "Printeri yandırırıq"], "Sağ düymə menyunu açır.", { v: "🖱️" }),
			c("Qovluğu açmaq üçün nə edirik?", "Üzərində iki dəfə çıqqıldadırıq", ["Onu sürüyüb kənara aparırıq", "Adını silirik"], "Qovluq pəncərədə açılacaq."),
			c("Yay tətili şəkilləri üçün ən yaxşı ad hansıdır?", "Yay tətili", ["aaa", "New Folder"], "Aydın ad içindəkini bildirir.", { v: "🏖️" }),
			c("Qovluğun adı harada yazılır?", "Simgəsinin altında", ["Siçanın üstündə", "Klaviaturanın arxasında"], "Adı sonradan dəyişmək də olar.")
		]
	},
	"inf-3-paint": {
		practice: ({ c, m, o }) => [
			m("Aləti işi ilə birləşdir.", [
				["Karandaş", "nazik xətt çəkir"],
				["Pozan", "artığı silir"],
				["Rəng dolduran", "sahəni boyayır"]
			], "Hər alətin öz işi var."),
			o("Paint-də şəkil çəkmək üçün addımları düz.", [
				"Proqramı aç",
				"Alət və rəng seç",
				"Şəkli çək",
				"Saxla"
			], "Saxlamasan, şəkil itə bilər.", { v: "🎨" }),
			c("Dəniz mənzərəsi üçün vərəqin hansı istiqaməti uyğundur?", "Mənzərə (enli)", ["Portret (hündür)", "Heç biri"], "Enli vərəqə geniş görünüş yaxşı yerləşir.", { v: "🌊" }),
			c("Düz ev çəkmək üçün hansı daha rahatdır?", "Hazır düzbucaqlı fiquru", ["Yalnız pozan", "Yalnız fırça"], "Hazır fiqurlarla düz xətlər asan alınır.", { v: "🏠" })
		],
		quiz: ({ c }) => [
			c("Paint hansı proqramdır?", "Qrafik redaktor", ["Kalkulyator", "Mətn redaktoru"], "Onda şəkil çəkirik.", { v: "🖌️" }),
			c("Şəkli proqramın harasında çəkirik?", "İş sahəsində", ["Başlıq zolağında", "Menyu zolağında"], "İş sahəsi ağ vərəqə bənzəyir."),
			c("İnsan portreti üçün hansı vərəq yaxşıdır?", "Hündür vərəq", ["Enli vərəq", "Dəyirmi vərəq"], "Hündür vərəqin istiqaməti elə “portret” adlanır.", { v: "👧" }),
			c("Şəkildə artıq xətt var. Hansı aləti götürərsən?", "Pozanı", ["Fırçanı", "Printeri"], "Pozan artıq hissəni silir."),
			c("Adi rəsm albomu vərəqinin ölçüsü necə adlanır?", "A4", ["B100", "Z9"], "A4 ən çox istifadə olunan vərəq ölçüsüdür.")
		]
	},
	"inf-3-palitra": {
		practice: ({ c, m }) => [
			m("Rəngləri qarışdır.", [
				["Sarı + göy", "yaşıl"],
				["Sarı + qırmızı", "narıncı"],
				["Ağ + qırmızı", "çəhrayı"]
			], "Rəssam da yeni rəngləri belə alır."),
			c("Paint-də əsas rəngi hansı düymə ilə seçirik?", "Sol düymə ilə", ["Sağ düymə ilə", "Enter ilə"], "Sağ düymə fon rəngi üçündür.", { v: "🖱️" }),
			c("Açıq yaşıl və tünd yaşıl nədir?", "Yaşılın çalarları", ["İki alət", "İki proqram"], "Bir rəngin çoxlu çaları olur.", { v: "🌿" }),
			c("Payız meşəsi üçün hansı rənglər uyğundur?", "Sarı, narıncı, qəhvəyi", ["Yalnız ağ", "Yalnız göy"], "Payızda yarpaqlar isti rənglərə boyanır.", { v: "🍂" })
		],
		quiz: ({ c }) => [
			c("Proqramdakı palitra nədir?", "Rənglər qutusu", ["Şəkil qovluğu", "Səs düyməsi"], "Oradan rəng seçirik.", { v: "🎨" }),
			c("Palitrada lazım olan çalar yoxdur. Nə edək?", "Edit colors ilə özümüz düzəldək", ["Kompüteri dəyişək", "Şəkli silək"], "Orada istədiyin çaları seçmək olar."),
			c("Fon nədir?", "Şəklin arxa hissəsinin rəngi", ["Fırçanın ölçüsü", "Rəssamın adı"], "Məsələn, göy fonda ağ bulud çəkmək olar.", { v: "☁️" }),
			c("Göy rəngi daha açıq etmək üçün boyaya nə qatarıq?", "Ağ", ["Qara", "Qəhvəyi"], "Qara isə rəngi tündləşdirir."),
			c("Gecə şəkli üçün hansı fon uyğundur?", "Tünd göy", ["Açıq sarı", "Çəhrayı"], "Tünd fonda ulduzlar yaxşı görünür.", { v: "🌙 ⭐" })
		]
	},
	"inf-3-fraqment": {
		practice: ({ c, m, n, o }, r) => {
			const f = r.int(3, 9);
			return [
				o("Gülü çoxaltmaq üçün addımları düz.", [
					"Gülü seçdir",
					"Copy bas",
					"Paste bas",
					"Yerinə apar"
				], "Copy üzünü çıxarır, Paste yapışdırır.", { v: "🌷" }),
				m("Komandanı işi ilə birləşdir.", [
					["Copy", "üzünü çıxarır"],
					["Paste", "yapışdırır"],
					["Delete", "silir"]
				], "Bu komandalar bir çox proqramda eynidir."),
				n(`Şəkildə 1 balıq var. Onu ${f} dəfə Paste etdin. İndi cəmi neçə balıq var?`, f + 1, `1 + ${f} = ${f + 1}. İlk balıq da yerindədir.`, { v: "🐟" }),
				c("Fraqmentlə işləmək üçün ilk addım hansıdır?", "Onu seçdirmək", ["Onu çap etmək", "Proqramı bağlamaq"], "Kompüter hansı hissə ilə işləyəcəyini bilməlidir.")
			];
		},
		quiz: ({ c }) => [
			c("Şəklin fraqmenti nədir?", "Onun bir hissəsi", ["Onun adı", "Onun qovluğu"], "Fraqmenti çərçivəyə alırıq.", { v: "✂️" }),
			c("Seçdirilmiş hissəni silmək üçün hansı düyməni basırıq?", "Delete", ["Enter", "F1"], "Delete ingiliscə “sil” deməkdir."),
			c("Səhvən ağacı sildin. Son addımı nə geri qaytarır?", "Ctrl + Z", ["Ctrl + P", "Caps Lock"], "Bu düymələr son əməliyyatı ləğv edir.", { v: "🌳" }),
			c("Eyni çiçəklərdən ibarət çəmən çəkmək üçün ən tez yol hansıdır?", "Birini çəkib çoxaltmaq", ["Hər birini yenidən çəkmək", "Boş vərəqi çap etmək"], "Copy və Paste vaxtımıza qənaət edir.", { v: "🌼 🌼 🌼" }),
			c("Fraqmenti siçanla tutub apardın. Nə dəyişdi?", "Yeri", ["Rəngi", "Şəklin adı"], "Fraqment yeni yerə keçdi.")
		]
	},
	"inf-3-saxla": {
		practice: ({ c, m, o }) => [
			o("Şəkli ilk dəfə saxlamaq üçün addımları düz.", [
				"File menyusunu aç",
				"Save as seç",
				"Ad yaz",
				"Save düyməsini bas"
			], "Adı elə yaz ki, sonra tez tapasan.", { v: "💾" }),
			m("Sözün tərcüməsini tap.", [
				["Save", "saxla"],
				["Open", "aç"],
				["New", "yeni"],
				["File", "fayl"]
			], "Bu sözlər çox proqramda var."),
			c("Şəkli saxlayıb üstündə dəyişiklik etdin. Həmin adla saxlamaq üçün nə seçirik?", "Save", ["Open", "New"], "Save köhnə şəkli yenisi ilə əvəz edir."),
			c("Dünənki şəkli davam etdirmək istəyirsən. Nə seçərsən?", "Open", ["Delete", "Paste"], "Open saxlanmış faylı açır.", { v: "🖼️" })
		],
		quiz: ({ c }) => [
			c("Şəkli saxlamadan proqramı bağlasan, nə ola bilər?", "Şəkil itər", ["Şəkil böyüyər", "Şəkil özü çap olunar"], "Ona görə işini tez-tez saxla."),
			c("Save as nə vaxt lazımdır?", "Şəklə ad və yer seçəndə", ["Şəkli siləndə", "Rəng seçəndə"], "Şəkli ilk dəfə saxlayanda belə edirik."),
			c("Pişik şəkli üçün yaxşı ad hansıdır?", "Pişik", ["111", "Adsız"], "Aydın ad axtarışı asanlaşdırır.", { v: "🐱" }),
			c("Şəkillər söndürülmüş kompüterdə harada qalır?", "Yaddaşda", ["Ekranda", "Siçanda"], "Saxlanmış fayl yaddaşda gözləyir."),
			c("Proqramda kömək pəncərəsini adətən hansı düymə açır?", "F1", ["Enter", "Boşluq düyməsi"], "Yardımda mövzunu axtarmaq olar.", { v: "❓" })
		]
	},
	"inf-3-wordpad": {
		practice: ({ c, m }) => [
			m("Düyməni işi ilə birləşdir.", [
				["Enter", "yeni sətrə keçir"],
				["Backspace", "əvvəlki hərfi silir"],
				["Shift", "böyük hərf yazmağa kömək edir"]
			], "Bu düymələri tez-tez işlədəcəksən."),
			c("Yeni hərf harada yazılır?", "Kursorun durduğu yerdə", ["Həmişə səhifənin sonunda", "Başlıq zolağında"], "Kursor yanıb-sönən xəttdir.", { v: "salam|" }),
			c("“Alna” yazdın, kursor sondadır. “Alma” almaq üçün nə edərsən?", "İki hərfi silib “ma” yazaram", ["Yeni kompüter alaram", "Hamısını silib şəkil çəkərəm"], "Backspace iki dəfə basılır, sonra “ma” yazılır."),
			c("Enli cədvəl üçün səhifənin hansı istiqaməti yaxşıdır?", "Mənzərə", ["Portret", "Heç biri"], "Mənzərə istiqamətində səhifə enli olur.")
		],
		quiz: ({ c }) => [
			c("WordPad nə üçündür?", "Mətn yazmaq və düzəltmək üçün", ["Musiqi yazmaq üçün", "Hesab aparmaq üçün"], "O, mətn redaktorudur.", { v: "📝" }),
			c("Kompüterdə yazmağın dəftərdən üstünlüyü nədir?", "Səhvi iz qalmadan düzəltmək olur", ["Heç vaxt səhv olmur", "Düşünmək lazım deyil"], "Hərfi silib yenisini yazırıq."),
			c("Hazır mətn faylı necə adlanır?", "Sənəd", ["Simgə", "Kursor"], "Sənəddə mətnlə yanaşı şəkil də ola bilər.", { v: "📄" }),
			c("Səhifənin ölçüsü və istiqaməti harada seçilir?", "Page setup pəncərəsində", ["Kalkulyatorda", "Çöp qabında"], "Page setup “səhifənin parametrləri” deməkdir."),
			c("Yazdığın məktub itməsin deyə nə edirsən?", "Save as ilə saxlayıram", ["Pəncərəni bağlayıram", "Mətni silirəm"], "Mətn də şəkil kimi saxlanır.", { v: "💾" })
		]
	},
	"inf-3-metn": {
		practice: ({ c, m, o }) => [
			m("Komandanı nəticəsi ilə birləşdir.", [
				["Cut", "kəsib götürür"],
				["Copy", "üzünü çıxarır"],
				["Paste", "yapışdırır"]
			], "Kəs, köçür, yapışdır!"),
			o("Sözün yerini dəyişmək üçün addımları düz.", [
				"Sözü seçdir",
				"Cut bas",
				"Kursoru yeni yerə qoy",
				"Paste bas"
			], "Söz köhnə yerindən yox olub yenisində görünəcək.", { v: "✂️" }),
			c("Hansı düzgün yazılıb?", "Alma, armud və nar", ["Alma ,armud və nar", "Alma,armud və nar"], "Vergüldən əvvəl boşluq yoxdur, sonra var."),
			c("“Uşaqlar ayı gördülər gördülər.” Bu cümləni necə düzəldək?", "Artıq sözü seçdirib Delete basaq", ["Sözü bir də yazaq", "Səhifəni çevirək"], "Bir söz iki dəfə yazılıb.", { v: "🐻" })
		],
		quiz: ({ c }) => [
			c("Copy ilə Cut arasında fərq nədir?", "Copy-də söz öz yerində qalır", ["Heç bir fərq yoxdur", "Copy sözü silir"], "Cut sözü yerindən götürür."),
			c("Mahnının nəqəratı üç dəfə təkrarlanır. Necə tez yazaq?", "Bir dəfə yazıb Copy və Paste edək", ["Üç dəfə əllə yazaq", "Nəqəratı yazmayaq"], "Kompüter təkrar yazmağı asanlaşdırır.", { v: "🎵" }),
			c("Mətnin redaktəsi nədir?", "Mətni düzəltmək və dəyişmək", ["Mətni əzbərləmək", "Mətni oxumamaq"], "Əlavə etmək, silmək, yerini dəyişmək redaktədir."),
			c("Əkinçi “Qızıl göldədir”, balıqçı “Qızıl çöldədir” deyir. Hansı iki sözün yerini dəyişək?", "Göldədir və çöldədir", ["Əkinçi və qızıl", "Qızıl və deyir"], "Əkinçinin sərvəti çöldə, balıqçınınkı göldədir."),
			c("Mətnin hissəsini seçdirmək üçün siçanın hansı düyməsini basılı saxlayırıq?", "Sol", ["Sağ", "Heç birini"], "Basılı saxlayıb göstəricini sona aparırıq.", { v: "🖱️" })
		]
	},
	"inf-3-sekil": {
		practice: ({ c, m, o }) => [
			o("Şəkli mətnə köçürmək üçün addımları düz.", [
				"Paint-də şəkli çək",
				"Şəkli seçdirib Copy bas",
				"WordPad-a keç",
				"Paste bas"
			], "Şəkil kursorun durduğu yerə düşəcək.", { v: "🖼️ → 📄" }),
			m("Mətni uyğun şəkillə birləşdir.", [
				["Ad günün mübarək!", "🎂"],
				["Yeni iliniz mübarək!", "🎄"],
				["Dəniz səyahətimiz", "⛵"]
			], "Şəkil mətnin mənasına uyğun olmalıdır."),
			c("Hansı proqramda şəkil çəkmək daha rahatdır?", "Paint", ["WordPad", "Calculator"], "Paint qrafik redaktordur.", { v: "🎨" }),
			c("Şəkil mətnin sonunda olsun deyə kursoru hara qoyuruq?", "Mətnin sonuna", ["Mətnin əvvəlinə", "Paint pəncərəsinə"], "Paste kursorun yerinə yapışdırır.")
		],
		quiz: ({ c }) => [
			c("Kitablarda şəkil nə üçündür?", "Mətni daha aydın və maraqlı etmək üçün", ["Kitabı ağırlaşdırmaq üçün", "Səhifələri gizlətmək üçün"], "Şəkil yadda saxlamağa da kömək edir.", { v: "📖" }),
			c("“Orxan futbol oynayır” mətninə hansı şəkil uyğundur?", "⚽", ["🍰", "🐟"], "Şəkil mətndəki hadisəni göstərməlidir."),
			c("Copy basdın, WordPad-a keçdin. İndi nə basmalısan?", "Paste", ["Delete", "Copy"], "Paste şəkli yapışdırır."),
			c("İki proqramla birlikdə işləmək üçün pəncərələri necə qoymaq rahatdır?", "Yan-yana", ["Birini söndürüb", "İkisini də bağlayıb"], "Hər ikisi göz qabağında olur."),
			c("Açıqca hazırdır. Ən sonda nə etmək lazımdır?", "Onu saxlamaq", ["Onu silmək", "Kursoru gizlətmək"], "Saxlayandan sonra çap edib hədiyyə verə bilərsən.", { v: "💌" })
		]
	},
	"inf-3-evez": {
		practice: ({ c, m, n }) => [
			m("Komandanı mənası ilə birləşdir.", [
				["Find", "tap"],
				["Find Next", "növbətini tap"],
				["Replace", "əvəzlə"],
				["Replace All", "hamısını əvəzlə"]
			], "Bu komandalar uzun mətndə çox kömək edir."),
			n("Mətn: “Tak-tak, tak-tak, tak.” Find neçə “tak” tapar?", 5, "2 + 2 + 1 = 5.", { v: "🚂" }),
			c("“Ağ pişik ağ topla oynayır” mətnində “ağ” sözünü “qara” ilə tam əvəz etdik. Nə alındı?", "Qara pişik qara topla oynayır", ["Ağ pişik qara topla oynayır", "Qara pişik ağ topla oynayır"], "Replace All hər iki sözü dəyişir.", { v: "🐈" }),
			c("Mətndə eyni adı 50 yerdə dəyişmək lazımdır. Ən rahat yol hansıdır?", "Replace All", ["Hər birini əllə silmək", "Mətni yenidən yazmaq"], "Kompüter bunu bir anda edir.")
		],
		quiz: ({ c }) => [
			c("Mətndə sözü axtarmaq üçün hansı komanda var?", "Find", ["Cut", "Save"], "Find ingiliscə “tap” deməkdir.", { v: "🔎" }),
			c("Replace nə edir?", "Bir sözü başqası ilə əvəz edir", ["Mətni çap edir", "Səhifəni çevirir"], "Köhnə və yeni sözü biz yazırıq."),
			c("“Yaz gəldi” mətnində “Yaz” sözünü “Yay” ilə əvəz etdik. Nə alındı?", "Yay gəldi", ["Yaz getdi", "Yaz yay gəldi"], "Yalnız axtarılan söz dəyişir.", { v: "☀️" }),
			c("Əvəzləmədən sonra niyə mətni oxumaq lazımdır?", "Artıq yerlər də dəyişmiş ola bilər", ["Mətn yox olur", "Rənglər qarışır"], "Kompüter mənanı bilmir, sən bilirsən."),
			c("“uz” hərflərini boş yerlə əvəz etsək, “uzun” sözündən nə qalar?", "un", ["uz", "uzu"], "“uz” silinir, “un” qalır.")
		]
	},
	"inf-3-hesab": {
		practice: ({ c, m, n }, r) => {
			const a = r.int(3, 9), b = r.int(3, 9), d = r.int(2, 5), e = r.int(2, 5), x = r.int(12, 98), y = r.int(1, 9);
			return [
				m("Düyməni işi ilə birləşdir.", [
					["=", "cavabı göstərir"],
					["C", "hesabı təmizləyir"],
					["⌫", "son rəqəmi silir"],
					["*", "vurur"]
				], "Kompüterdə vurma işarəsi ulduzcuqdur."),
				n(`Ekranda ${x}${y} yazılıb. Son rəqəmi sildin. Hansı ədəd qaldı?`, x, `Son rəqəm ${y} silindi, ${x} qaldı.`, { v: "⌫" }),
				n(`${a} · ${b} = ${a * b} cavabını MS ilə saxladın. Sonra ${d} · ${e} tapıb MR ilə saxlanan ədədi əlavə etdin. Nəticə neçədir?`, a * b + d * e, `${a * b} + ${d * e} = ${a * b + d * e}.`, { v: "🧮" }),
				c("4 · 2 hesablamaq üçün hansı düymələri basırıq?", "4 * 2 =", ["4 + 2 =", "= 4 2 *"], "Ədəd, əməl, ədəd, bərabərdir.")
			];
		},
		quiz: ({ c, n }, r) => {
			const a = r.int(120, 480), b = r.int(110, 390);
			return [
				c("Calculator proqramı nə üçündür?", "Hesablamaq üçün", ["Şəkil çəkmək üçün", "Məktub yazmaq üçün"], "O, adi kalkulyator kimi işləyir."),
				n(`Kalkulyator olmadan yoxla: ${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}. Özün hesablamağı da unutma!`),
				c("Yeni hesablamaya başlamaq üçün ekranı nə təmizləyir?", "C", ["MR", "="], "C “clear”, yəni “təmizlə” deməkdir."),
				c("MR düyməsi nə edir?", "Yaddaşdakı ədədi ekrana gətirir", ["Kompüteri söndürür", "Ədədi ikiyə bölür"], "Əvvəlcə ədədi MS ilə yadda saxlayırıq."),
				c("Kalkulyator 20 + 30 üçün 500 göstərdi. Bu nə deməkdir?", "Düyməni səhv basmışam", ["Cavab doğrudur", "Kalkulyator yatıb"], "Təxmin et: cavab 50 olmalıdır. Təxmin səhvi tapmağa kömək edir.")
			];
		}
	}
};
// src/content/grade-3/questions.ts
var QUESTIONS = {
	...ARTS,
	...LANGUAGE_QUESTIONS,
	...MATHS_QUESTIONS,
	...LIFE_QUESTIONS,
	...TECH_QUESTIONS,
	...ENGLISH_QUESTIONS,
	...MUSIC_QUESTIONS,
	...ART_QUESTIONS,
	...CRAFT_QUESTIONS,
	...LOGIC_QUESTIONS,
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
			n("\"3 dəfə təkrar et: 2 addım irəli get.\" Cəmi neçə addım gedəcəksən?", 6, "3 · 2 = 6 addım.", { v: "👣" }),
			c("Əvvəlcə nə etmək lazımdır: corab, yoxsa ayaqqabı geyinmək?", "Corab", ["Ayaqqabı", "Fərqi yoxdur"], "Sıranı dəyişsək, alqoritm düzgün işləməz.", { v: "🧦" })
		],
		quiz: ({ c, o, n }) => [
			o("Diş fırçalamaq alqoritmini düz.", [
				"məcun qoy",
				"dişləri fırçala",
				"ağzını yaxala"
			], "Hər addım öz yerində olmalıdır.", { v: "🦷" }),
			n("Robot \"4 dəfə təkrar et: 1 dəfə tullan\" əmrini aldı. O, neçə dəfə tullanacaq?", 4, "4 · 1 = 4.", { v: "🤖" }),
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
	}
};
/** What the child sees, whatever the order of the options, words or pairs */
var contentOf = (q) => JSON.stringify([
	q.q,
	q.v,
	q.tune,
	[...q.t === "choice" ? q.o : q.t === "order" ? q.w : q.t === "match" ? q.p.map(String) : []].sort()
]);
var same = (a, b) => contentOf(a) === contentOf(b);
/** A logic lesson is one kind of puzzle on purpose, so its puzzles are always alike; this many different ones stay */
var PUZZLES = 6;
/** The questions of one Məşq: the warm-up, then only those of the second set that ask something new */
function questionsFor(lessonId, seed) {
	const r = rng(seed), b = builders(r), { practice, quiz } = QUESTIONS[lessonId];
	const warmUp = practice(b, r), rest = quiz(b, r);
	const fresh = rest.filter((q) => !warmUp.some((x) => alike$1(x, q)));
	if (!lessonId.startsWith("men-")) return [...warmUp, ...fresh];
	for (let i = rest.length - 1; i >= 0 && warmUp.length + fresh.length < PUZZLES; i--) {
		let q = rest[i];
		if (fresh.includes(q)) continue;
		for (let k = 0; k < 60 && [...warmUp, ...fresh].some((x) => same(x, q)); k++) q = quiz(b, r)[i];
		fresh.push(q);
	}
	return [...warmUp, ...fresh];
}
// src/services/ai/demoTutor.ts
var TALKS = [
	{
		id: "vurma",
		title: "6 · 7 misalını necə tapım?",
		lesson: "riy-3-cedvel",
		intro: "Gəl cavabı əzbərləməyək, birlikdə tapaq. 7-ni 5 və 2 kimi iki hissəyə ayıraq.",
		steps: [
			{
				ask: "Əvvəlcə asan hissə: 6 · 5 neçə edir?",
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
				ask: "İndi qalan hissə: 6 · 2 = 12. Bəs indi nə etməliyik?",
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
				ask: "Bu üsulla özün yoxla: 6 · 8 neçədir?",
				hint: "8 = 5 + 3. Deməli, 6 · 5 və 6 · 3.",
				options: [
					{
						text: "48",
						right: true,
						reply: "Afərin! 30 + 18 = 48."
					},
					{
						text: "42",
						reply: "42 cavabı 6 · 7 üçün idi. Bir dənə də 6 əlavə et."
					},
					{
						text: "46",
						reply: "Az qalıb! 6 · 3 neçə edir? Onu 30-a yenidən əlavə et."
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
	return p >= .99 ? 3 : p >= .75 ? 2 : p >= .5 ? 1 : 0;
};
var STARS = {
	read: 1,
	practice: 2,
	talk: 2,
	quiz: 15,
	missions: 5
};
/** Every better result is worth more, up to 15 for a perfect one */
var quizStars = (score, total) => Math.round(score / total * STARS.quiz);
var gameStars = (score) => Math.floor(score / 5);
/** Day number in Baku time, so the device and the server always agree when a new day starts */
var dayKey = (at) => Math.floor((at + 144e5) / 864e5);
/** Older tests had five questions, so results are compared by the share of right answers */
var isBetter = (a, b) => a.score * b.total > b.score * a.total;
/** Replays the event list. Repeats earn nothing twice: Məşq pays only for a better result than before. */
function summarize(events) {
	const s = {
		stars: 0,
		read: /* @__PURE__ */ new Set(),
		practiced: /* @__PURE__ */ new Set(),
		talks: /* @__PURE__ */ new Set(),
		best: /* @__PURE__ */ new Map(),
		results: /* @__PURE__ */ new Map(),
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
				const old = s.results.get(e.ref);
				const top = old && isBetter(old, e) ? old : e;
				s.stars += quizStars(top.score, top.total) - (old ? quizStars(old.score, old.total) : 0);
				s.best.set(e.ref, ratingOf(top.score, top.total));
				s.results.set(e.ref, {
					score: top.score,
					total: top.total,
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
		if (b.kind === "read") need(!isHiddenOrUnknown(b.ref), "bad-request");
		else if (b.kind === "talk") need(TALKS.some((t) => t.id === b.ref), "bad-request");
		else if (b.kind === "game") {
			need(GAME_IDS.includes(b.ref) && Number.isInteger(b.score) && b.score >= 0 && b.score <= 20, "bad-request");
			row.score = b.score;
		} else if (b.kind === "quiz") {
			need(!isHiddenOrUnknown(b.ref) && Number.isInteger(b.seed) && b.seed >= 0 && Array.isArray(b.answers), "bad-request");
			const questions = questionsFor(b.ref, b.seed);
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
