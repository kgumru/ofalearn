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
// src/content/grade-3/heyat.ts
var lesson$5 = lessonsOfSubject("hey");
/** Həyat bilgisi lessons by unit of the school book. The explanations are our own; byBook puts them in the order of the book. */
var LIFE = {
	"Mən və cəmiyyət": [
		lesson$5("huquq", "Hüquqlarımız", "Hər uşağın haqqı var", card("Hüquq nədir?", "📚 🏥 ⚽", "Hüquq hər insana məxsus olan haqdır. Sənin təhsil almaq, sağlamlığını qorumaq, istirahət etmək və oynamaq hüququn var."), card("Hüquq və vəzifə", "hüquq + vəzifə", "Hüququn yanında vəzifə də var. Təhsil almaq hüququndur, dərslərini oxumaq isə vəzifəndir. Öz hüququnu qoruyanda başqasının hüququnu da unutma."), card("Hüquq pozulsa", "🗣️ → 🤝", "Kimsə səni dərsdən yayındırırsa, incidirsə və ya dincəlməyə qoymursa, susma. Etibar etdiyin böyüyə, məsələn, valideyninə və ya sinif rəhbərinə danış.")),
		lesson$5("keyfiyyet", "Müsbət keyfiyyətlərimiz", "İçimizdəki gözəl güclər", card("Keyfiyyət nədir?", "mehriban · səbirli · cəsarətli", "Keyfiyyət insanın xasiyyətini göstərir. Mehribanlıq, səbir, cəsarət və təvazökarlıq müsbət keyfiyyətlərdir."), card("Təvazökar, yoxsa lovğa?", "🏆 🙂", "Təvazökar insan uğuru ilə öyünmür, dostlarını da tərifləyir. Lovğa insan isə özünü hamıdan üstün sayır."), card("Səbri necə böyüdək?", "dayan → nəfəs al → düşün", "Hirslənəndə dayan, dərindən nəfəs al və düşün: hərəkətim başqasına necə təsir edəcək? Səhvini boynuna almaq da cəsarətdir.")),
		lesson$5("dinlemek", "Eşitmək və dinləmək", "Qulaqla eşit, diqqətlə dinlə", card("Fərq nədədir?", "👂 və 💭", "Eşitmək səsin qulağımıza çatmasıdır. Dinləmək isə diqqət yetirib mənanı anlamaqdır. Pəncərədən maşın səsini eşidirik, dostumuzu isə dinləyirik."), card("Yaxşı dinləyici", "👀 🤫 ❓", "Yaxşı dinləyici danışana baxır, sözünü kəsmir, sonra sual verir: “Niyə belə düşünürsən?”"), card("Fikirlər fərqli ola bilər", "☀️ 🙂 ❄️", "Sən yayı sevirsən, dostun qışı. Razılaşmaya bilərsən, amma onun fikrinə hörmət et. Dinləmək fikrini dəyişmək demək deyil.")),
		lesson$5("dost", "Biz və dostlarımız", "Əsl dost necə olur?", card("Tanış və dost", "👋 🤗", "Görəndə salamlaşdığımız insanlar tanışlarımızdır. Dost isə sevincini və kədərini bölüşdüyün, etibar etdiyin insandır."), card("Dost nə edir?", "kömək · sədaqət · düzlük", "Dost çətin gündə yanında olur, sözünün üstündə durur və səni aldatmır. Səhvini görəndə bunu mehribanlıqla sənə deyir."), card("Dostluğu qoruyaq", "😕 → 💬 → 😊", "Dostlar bəzən inciyir. Sakitcə danış, onu dinlə, səhvin varsa, üzr istə. Tapşırığı dostunun yerinə yazmaq kömək deyil, başa salmaq köməkdir.")),
		lesson$5("birge", "Birlikdə yaşamaq", "Bir əldə çox güc", card("Cəmiyyət nədir?", "ailə · sinif · məhəllə", "İnsanlar birlikdə yaşayır, işləyir və əylənir. Ümumi məqsədi olan, bir-birinə bağlı insanlar cəmiyyət yaradır. Sinfin də balaca bir cəmiyyətdir."), card("Birlikdə asandır", "🐜 🐜 🐜", "Bir qarışqa iri qırıntını tərpədə bilmir, bir neçəsi isə onu yuvaya aparır. İnsanlar da işi bölüşəndə çətin iş asanlaşır."), card("Qaydalar hamı üçündür", "növbə · kömək · hörmət", "Birlikdə yaşamaq üçün qaydalara ehtiyac var: növbəni gözləmək, ətrafı təmiz saxlamaq, köməyə ehtiyacı olana əl uzatmaq.")),
		lesson$5("milli", "Milli birlik", "Xalq bir olanda", card("Milli birlik", "bir xalq · bir Vətən", "Xalqın çətin anda bir yerə toplaşıb bir məqsəd üçün çalışması milli birlikdir. “El bir olsa, dağ oynadar yerindən” deyirik."), card("17 noyabr", "1988", "17 noyabr Milli Dirçəliş Günüdür. 1988-ci ildə Topxana meşəsinin qırılması xəbərinə görə insanlar Bakının mərkəzi meydanına toplaşdı və azadlıq tələb etdi. Həmin yer indi Azadlıq meydanı adlanır."), card("Zəfər Günü", "8 noyabr", "2020-ci ildə Vətən müharibəsində xalqımız yenə birləşdi. “Dəmir yumruq” birliyin rəmzi oldu. 8 noyabrda Zəfər Gününü qeyd edirik."))
	],
	"İnsan və sağlamlıq": [
		lesson$5("fosil", "Canlılar və fosillər", "Həyatın əlamətləri və qədim izlər", card("Canlını necə tanıyaq?", "🌱 🐦 🧒", "Bütün canlılar qidalanır, nəfəs alır, böyüyür, çoxalır, hərəkət edir və ətrafdakı dəyişikliyə cavab verir. Bunlar həyati proseslərdir."), card("Cavab vermək", "✋ → 🌿", "Küsdüm gülünə toxunanda yarpaqlarını yığır. Sən də isti əşyaya toxunanda əlini dərhal çəkirsən. Bu, qıcıqlanmadır."), card("Fosil nədir?", "🦴 🐚 🦖", "Fosillər çox qədimdə yaşamış canlıların qorunub qalan qalıqları və izləridir. Alimlər onlara baxıb dinozavrların necə göründüyünü öyrənirlər.")),
		lesson$5("skelet", "Skelet və əzələlər", "Bədənin dayağı və mühərriki", card("Skelet", "🦴", "Sümüklər birləşib skeleti əmələ gətirir. Skelet bədəni dik saxlayır, ona forma verir. Böyüklərin bədənində 206 sümük var."), card("Qoruyucu sümüklər", "kəllə → beyin · qabırğa → ürək", "Kəllə beyni qoruyur. Qabırğalar isə ürəyi və ağciyərləri bir qəfəs kimi əhatə edir."), card("Əzələlər", "yığılır ↔ boşalır", "Əzələlər yığılıb boşalaraq sümükləri hərəkət etdirir. Qolunu bükəndə bir əzələ yığılır, o biri boşalır. Ürək də əzələli orqandır.")),
		lesson$5("qidalanma", "Sağlamlıq və qidalanma", "Bədənin yanacağı", card("Qida qrupları", "🍞 🥦 🍎 🥛 🐟", "Çörək və taxıl enerji verir. Süd və pendir sümükləri, ət, balıq və yumurta böyüməyi dəstəkləyir. Meyvə-tərəvəz vitaminlə doludur."), card("Qida piramidası", "altda çox · üstdə az", "Piramidanın geniş altındakı qidalardan çox, dar üstündəkilərdən az yeyirik. Yağlı və şirin yeməklər ən üstdədir."), card("Dişlər və yuxu", "🦷 😴 ⚽", "Dişlərini səhər və axşam fırçala. Şirniyyat dişlərin çürüməsinə səbəb ola bilər. Məktəbli gecə 9–12 saat yatmalı, gündüz isə hərəkət etməlidir.")),
		lesson$5("qida", "Qida məhsulları", "Etiketi oxuyan detektiv", card("Tarixə bax", "istehsal → son istifadə", "Qabın üstündə məhsulun nə vaxt hazırlandığı və nə vaxta qədər yararlı olduğu yazılır. Vaxtı keçibsə, onu yemə."), card("Görünüşü də danışır", "əzik · şişkin · kifli", "Qabı şişibsə, qapağı açıqdırsa və ya üstündə kif varsa, tarixi keçməsə də, məhsul xarabdır. Belə qida zəhərləyə bilər."), card("Düzgün saxlayaq", "🥛 → soyuducu", "Süd, ət və balıq soyuducuda saxlanır. Qidanı yuyucu maddələrdən ayrı qoy. Yeməkdən sonra ürəyin bulanır və ya qarnın ağrıyırsa, dərhal böyüklərə de.")),
		lesson$5("xestelik", "Xəstəlik və sağlamlıq", "Mikroblara yol yoxdur!", card("Xəstəliyin əlamətləri", "🤒 🤧", "Öskürək, asqırma, yüksək hərarət, səpgi, halsızlıq xəstəliyin əlaməti ola bilər. Belə olanda böyüklərə de. Müalicəni həkim təyin edir."), card("Necə yayılır?", "🤧 → 🧍", "Bəzi xəstəliklər gözlə görünməyən mikroblarla yayılır. Asqıranda ağzını və burnunu salfetlə və ya dirsəyinlə ört. Xəstə adamla məsafə saxla."), card("Özümüzü qoruyaq", "🧼 💧 20 saniyə", "Əllərini sabunla ən azı 20 saniyə yu. Yaxşı yat, düzgün qidalan, havaya uyğun geyin. Dərmanı özbaşına içmək olmaz."))
	],
	"Yer və Ay": [
		lesson$5("firlanma", "Yerin fırlanması", "Gecə və gündüzün sirri", card("Xəyali ox", "🌍", "Yerin mərkəzindən keçən bir çubuq təsəvvür et. Bu, xəyali oxdur, əslində belə çubuq yoxdur. Yer onun ətrafında firfira kimi fırlanır."), card("Gecə və gündüz", "☀️ → 🌍 ← 🌙", "Yerin Günəşə baxan tərəfində gündüz, əks tərəfində gecə olur. Bir tam dövr təxminən 24 saat, yəni bir sutka çəkir."), card("Saatlar niyə fərqlidir?", "Bakı 12:00 · Tokio 17:00", "Yer qərbdən şərqə fırlanır. Ona görə Günəş Tokioda Bakıdan tez doğur. Bakıda günorta olanda Tokioda artıq axşama yaxındır.")),
		lesson$5("kolge", "İşıq və kölgə", "Kölgə teatrı", card("İşığı kim keçirir?", "şəffaf · qeyri-şəffaf", "Şüşə və təmiz su şəffafdır, işığı keçirir. Taxta, dəmir, karton isə qeyri-şəffafdır, işığı saxlayır."), card("Kölgə necə yaranır?", "🔦 → ✋ → ⬛", "Qeyri-şəffaf əşya işığın yolunu kəsəndə arxasında qaranlıq sahə yaranır. Bu, kölgədir. İşıq yoxdursa, kölgə də yoxdur."), card("Böyük və kiçik kölgə", "yaxın → böyük · uzaq → kiçik", "Əlini fənərə yaxınlaşdır: divardakı kölgə böyüyəcək. Fənərdən uzaqlaşdır: kölgə kiçiləcək. İndi divarda bir dovşan düzəlt!")),
		lesson$5("kolgeyeri", "Kölgənin yerini dəyişməsi", "Günəş saatı necə işləyir?", card("Kölgə gəzir", "🌅 🌳 🌇", "Ağac yerindən tərpənmir, amma kölgəsi gün ərzində yerini dəyişir. Səhər kölgə bir tərəfdə, axşamüstü o biri tərəfdədir."), card("Səbəb nədir?", "Yer fırlanır → kölgə dəyişir", "Yer öz oxu ətrafında fırlanır, ona görə bizə elə gəlir ki, Günəş göydə hərəkət edir. İşıq başqa tərəfdən düşür və kölgənin yeri dəyişir."), card("Uzun və qısa kölgə", "səhər uzun · günorta qısa", "Günəş alçaqda olanda kölgə uzun, günorta yüksəkdə olanda qısadır. Qədimdə insanlar vaxtı günəş saatındakı çubuğun kölgəsinə görə bilirdilər."))
	],
	"Materiallar və xassələri": [
		lesson$5("xasse", "Materialların xassələri", "Dartılan, əyilən, sınan", card("Elastiklik", "rezin ↔", "Rezini dartanda uzanır, buraxanda əvvəlki formasına qayıdır. Bu xassə elastiklik adlanır."), card("Kövrəklik", "🥛 → 💥", "Şüşə və keramika bərkdir, amma zərbədən sınır. Belə materiallar kövrəkdir. Sınmış şüşəyə toxunma, böyükləri çağır."), card("Plastiklik", "məftil · plastilin", "Plastilini əzəndə, mis məftili əyəndə yeni formada qalır. Bu xassə plastiklikdir. Ehtiyatlı ol, onu “plastik” adlanan materialla qarışdırma.")),
		lesson$5("istifade", "Materialların istifadəsi", "Niyə çətir kağızdan deyil?", card("Xassəyə görə seçirik", "👓 → şüşə", "Əşyanı düzəldəndə uyğun material seçilir. Eynək və pəncərə üçün şəffaf şüşə, saç bağı üçün elastik rezin lazımdır."), card("Kağız, parça, metal", "📄 👕 🍳", "Kağız suyu hopdurur, ona görə salfet düzəldirik. Parça yumşaqdır, ondan geyim tikirik. Metal istiyə davamlıdır, ondan tava hazırlanır."), card("Plastik və təbiət", "♻️", "Plastik yüngül və ucuzdur, zərbədən asan sınmır. Amma təbiətdə çox uzun müddət qalır. Butulkanı yenidən istifadə et və ya xüsusi qutuya at.")),
		lesson$5("istilik", "İstilik və temperatur", "Termometr nə deyir?", card("İstilik haradan gəlir?", "🔥 ☀️", "Qaz, odun və kömür yanacaqdır. Onlar yananda ətrafa istilik və işıq yayılır. Günəş də bizi isidir."), card("Termometr", "🌡️ °C", "Temperatur əşyanın nə qədər isti və ya soyuq olduğunu göstərir. Onu termometrlə ölçür, dərəcə Selsi ilə yazırıq. 20 °C “iyirmi dərəcə Selsi” oxunur."), card("Yadda saxla", "0 °C · 100 °C", "Su 0 °C-də donur, təxminən 100 °C-də qaynayır. Ocağa, kibritə və qaynar suya böyüklər olmadan yaxınlaşma.")),
		lesson$5("kecirme", "İstiliyi yaxşı və pis keçirən materiallar", "Qazanın qulpu niyə taxtadır?", card("İsti soyuğa keçir", "🔴 → 🔵", "İsti və soyuq əşya bir-birinə toxunanda isti soyuyur, soyuq isinir. Sonda temperaturları bərabərləşir. Masadakı isti çay buna görə soyuyur."), card("Yaxşı keçirənlər", "🥄 🍳", "Metal istiliyi yaxşı keçirir. Ona görə qazan tez qızır, isti çayda metal qaşıq da istiləşir."), card("Pis keçirənlər", "taxta · plastik · yun", "Taxta, plastik və yun istiliyi pis keçirir. Qazanın qulpu əlimizi yandırmasın deyə belə materialdan olur. Yun şərf də bədənin istiliyini saxlayır."))
	],
	"Bayramlar və qənaət": [
		lesson$5("bayram", "Bayramlar", "Sevinci bölüşən günlər", card("Novruz", "🌱 🔥 🥚", "Novruz yazın gəlişini qeyd edən bayramdır. Səməni cücərdir, yumurta boyayır, tonqal qalayır, Kosa ilə Keçələ gülürük. Ondan əvvəl dörd çərşənbə olur: su, od, yel, torpaq."), card("Dini bayramlar", "🌙 🍎 🔔", "Müsəlmanlar Ramazan və Qurban, xristianlar Pasxa, yəhudilər Roş ha-Şana bayramını qeyd edirlər. Azərbaycanda bütün bu insanlar dostluqda yaşayır."), card("Bayramları nə birləşdirir?", "sevinc · barış · paylaşmaq", "Adlar və yeməklər fərqlidir, mənası isə oxşar: insanlar bir yerə yığışır, küsülülər barışır, ehtiyacı olanlara pay verilir.")),
		lesson$5("may28", "28 May", "Cümhuriyyətin doğum günü", card("Müstəqillik Günü", "28 may 1918", "1918-ci il mayın 28-də Azərbaycan Xalq Cümhuriyyəti quruldu. Müstəqil dövlət öz qərarlarını özü verir."), card("Qurucular", "Rəsulzadə · Xoyski · Topçubaşov", "Məhəmməd Əmin Rəsulzadə, Fətəli xan Xoyski, Əlimərdan bəy Topçubaşov və onların silahdaşları bu dövlət üçün çalışdılar."), card("Bizə qalan miras", "bayraq · gerb · himn", "Üçrəngli bayrağımız Cümhuriyyətdən yadigardır. Himnimizin sözlərini Əhməd Cavad, musiqisini Üzeyir Hacıbəyli yazıb. Bugünkü dövlətimiz Cümhuriyyətin varisidir.")),
		lesson$5("ehtiyac", "Ehtiyaclarımız və istəklərimiz", "Lazımdır, yoxsa istəyirəm?", card("Ehtiyac və istək", "💧 🍞 🏠 · 🎮 🍭", "Ehtiyac yaşamaq üçün lazım olandır: su, yemək, geyim, ev. İstək isə olsa, sevindirən, olmasa da, yaşaya biləcəyimiz şeydir: yeni oyuncaq, konfet."), card("İsraf və qənaət", "🚰 💡", "Lazım olandan artıq sərf etmək israfdır. Diş fırçalayanda kranı bağla, otaqdan çıxanda işığı söndür. Qənaət lazım olanı qədərində işlətməkdir."), card("Pul və vaxt", "💰 ⏰", "Cib xərcliyini almazdan əvvəl düşün: bu mənə lazımdırmı? Vaxt da qiymətlidir. Onu dərsə, oyuna və dincəlməyə ağılla böl."))
	],
	"Təhlükəsizlik və qaydalar": [
		lesson$5("felaket", "Təbii fəlakətlər", "Külək, ildırım və dolu", card("Güclü hava hadisələri", "🌪️ ⚡", "Külək havanın hərəkətidir. Güclü külək ağacı aşıra, damı uçura bilər. Dolu isə buludda donmuş buz dənələridir."), card("Şimşək və ildırım", "⚡ … 🔊", "Şimşək səmada parlayan elektrik işığıdır. Yerə düşəndə ona ildırım deyirik. Əvvəlcə işığı görür, sonra göy gurultusunu eşidirik, çünki işıq səsdən sürətlidir."), card("Özünü qoru", "evə gir · pəncərəni bağla", "Tufanda binaya gir. Hündür ağacın, dirəyin və elektrik xəttinin altında durma. Sudan çıx. Evdə pəncərələri bağla və onlardan uzaq dur.")),
		lesson$5("ehtiyat", "Diqqətli və ehtiyatlı olaq", "Hava çirklənəndə, su daşanda", card("Çirkli hava", "🏭 😷", "Yanğın və qəza zamanı havaya tüstü, toz və zəhərli qazlar yayıla bilər. Onlar nəfəs yollarına və təbiətə zərər vurur."), card("Zəhərli hava yayılsa", "pəncərəni bağla · ağzını ört", "Çöldə zəhərli maddə yayılıbsa, binaya gir, qapı-pəncərəni bağla. Maska tax və ya burnunu nəm parça ilə ört. Böyüklərin dediyinə əməl et."), card("Su bəndi dağılsa", "🌊 → ⛰️", "Bəndin dağılması ilə suyun basması hidrodinamik qəzadır. Dərhal hündür yerə qalx, axan suya girmə. Əvvəlcədən hazır çanta kömək edər: su, fənər, dərman, sənədlər.")),
		lesson$5("nisan", "Təhlükəsizlik nişanları", "Rənglər bizi xəbərdar edir", card("Təhlükəli yerlər", "🏗️ 🌊", "Tikinti sahəsi, coşqun çayın sahili, su kanalının kənarı oyun yeri deyil. Orada yıxılmaq, zədə almaq və ya suya düşmək olar."), card("Sarı və qırmızı", "⚠️ 🚫", "Sarı nişan xəbərdarlıq edir: “Ehtiyatlı ol, təhlükə var!” Qırmızı nişan qadağan edir: “Olmaz!” Nişanı görəndə qaydaya əməl et."), card("Mina təhlükəsi", "DAYAN! MİNA!", "Müharibə olmuş ərazilərdə minalar qala bilər. Nişanı olan yerə girmə. Naməlum əşyaya toxunma, onu götürmə, yaxınlaşma. Dərhal böyüklərə və ya polisə (102) xəbər ver.")),
		lesson$5("danisan", "Danışan nişanlar", "Yol nişanlarının dili", card("Göy düzbucaqlı", "göy · məlumat", "Məlumatverici nişanlar göy rəngli dördbucaq olur. Onlar piyada keçidini, avtobus dayanacağını göstərir."), card("Qırmızı dairə", "⭕ qadağan", "Qırmızı haşiyəli dairə nəyisə qadağan edir. İçində velosiped varsa, oradan velosipedlə keçmək olmaz."), card("Qırmızı üçbucaq", "🔺 diqqət", "Qırmızı haşiyəli üçbucaq xəbərdarlıq edir: qarşıda dönmə, dəmir yolu və ya uşaqların keçdiyi yer var. Yolu keçəndə yaşıl işığı gözlə, sola və sağa bax."))
	]
};
// src/content/grade-3/incesenet.ts
var lesson$4 = lessonsOfSubject("inc");
/** Card whose picture is shown large. Names in braces are drawings from ArtDrawings.tsx */
var seen$1 = (title, visual, text) => ({
	...card(title, visual, text),
	big: true
});
/** Təsviri incəsənət lessons by unit of the school book. The explanations and drawings are our own; byBook puts them in the order of the book. */
var ART = {
	"Təbiətin emalatxanasında": [
		lesson$4("reng", "Təbiətin rəng palitrası", "Əsas və qarışıq rənglər", seen$1("Təbiət rəssamdır", "🦋🌺🦜", "Kəpənəyin qanadına, gülün ləçəyinə, tutuquşunun lələyinə bax. Təbiət onları min bir rəngə boyayıb. Rəssam da rəngləri təbiətdən öyrənir."), card("Əsas və qarışıq rənglər", "🟡 + 🔵 = 🟢", "Sarı, qırmızı və göy əsas rənglərdir. Onları qarışdıranda qarışıq rənglər yaranır: narıncı, yaşıl, bənövşəyi."), {
			...card("Özün qarışdır", "🎨", "İki boya seç və nə alındığına bax. Ağ əlavə edəndə rəng açılır, qara əlavə edəndə tündləşir. Sonra bunu kağızda da yoxla!"),
			tool: "mix"
		}),
		lesson$4("agqara", "Ağ və qara rənglər", "Gecə, qar və zebr", seen$1("Təbiətdə ağ və qara", "🦢 🌑", "Qar, pambıq və qu quşu ağdır. Gecə, kömür və qarğa qaradır. Zebrdə və pandada isə hər ikisi yan-yana durur."), card("Rəngin əhvalı", "⬜ yüngül · ⬛ ağır", "Ağ rəng rəsmi incə və yüngül göstərir. Qara çox olanda rəsm sərt və sirli görünür. Boz isə sakitlik gətirir."), card("Çəkək", "✏️ 🐼", "Panda çəkmək üçün üç dairə bəs edir: baş və iki qulaq. Gözlərin ətrafını qarala, qalanını ağ saxla. Ağ kağız burada sənə boya olur!")),
		lesson$4("kolorit", "İsti və soyuq kolorit", "Rəsmin temperaturu", card("İsti və soyuq rənglər", "🔥 🔴🟠🟡 · ❄️ 🔵🟣", "Qırmızı, narıncı və sarı odu, günəşi xatırladır, bunlar isti rənglərdir. Göy və bənövşəyi buzu, dənizi xatırladır, bunlar soyuqdur."), seen$1("Eyni yer, iki əhval", "{warm_scene} {cold_scene}", "Rəsmdəki rənglərin uyğunluğuna kolorit deyilir. Bu iki mənzərə eynidir, amma birində isti, o birində soyuq kolorit var. Hansında gəzmək istərdin?"), card("Fon", "🍐 + arxa hissə", "Rəsmin arxa hissəsinə fon deyilir. Payız meyvələrini çək: isti koloritdə fonu sarı, soyuq koloritdə mavi et. Meyvələr elə bil başqalaşır!")),
		lesson$4("kontrast", "Təbiətdə kontrast rənglər", "Yan-yana parlayanlar", seen$1("Rəng dairəsi", "{wheel}", "Dairədə üz-üzə duran rənglər bir-birindən ən çox fərqlənir: sarı və bənövşəyi, qırmızı və yaşıl, göy və narıncı. Bunlar kontrast rənglərdir."), card("Niyə parlaq görünür?", "🟢🔴🟢", "Yaşıl kolda qırmızı giləmeyvə uzaqdan seçilir. Kontrast rənglər yanaşı duranda ikisi də daha parlaq görünür."), card("Ton kontrastı", "⬜⬛ · 🌕 🌃", "Açıq və tünd rənglərin fərqi ton kontrastıdır. Ay gecə səmasında buna görə aydın görünür. Gündüz isə solğundur, çünki səma da açıq rəngdədir.")),
		lesson$4("ovqat", "Təbiətdə rəngin əhvali-ruhiyyəsi", "Təbiət də gülür, küsür", seen$1("Şən və tutqun", "{happy_scene} {storm_scene}", "Günəşli gündə rənglər parlaqdır, təbiət sanki gülür. Tufandan əvvəl hər şey tündləşir, adam həyəcanlanır. Bu, rəngin əhvalıdır."), card("Rəssamın sirri", "+ 🟡 → şən · + ⬛ → zəhmli", "Boyalara sarı qatanda rəsm gümrahlaşır, qara qatanda zəhmli olur. Böyükağa Mirzəzadənin kənd və dəniz mənzərələrində bu fərqi görmək olar."), card("Bugünkü hava", "☀️ 🌧️ 🌬️", "Pəncərədən bax: təbiət bu gün necədir? Üç rəng seç və bu əhvalı çək. Rəsmin altına bir söz yaz: “şən”, “sakit” və ya “küsülü”."))
	],
	"İnsan təbiətdən öyrənir": [
		lesson$4("bezek", "İnsanın yaratdığı bəzək əşyaları", "Nar sırğa, kəpənək sancaq", card("Qədim bəzəklər", "🐚 🦷 → 💎", "İlk insanlar bəzəyi balıqqulağından, heyvan dişindən və gildən düzəldirdi. Sonra metal, şüşə və qiymətli daşlardan istifadə etdilər."), card("Təbiətdən bəzəyə", "🐞 → ✏️ → 💍", "Zərgər əvvəlcə parabüzənə diqqətlə baxır, onu çəkir və hissələrə ayırır. Sonra material seçir və bəzəyi düzəldir."), card("Döyüşçünün bəzəyi", "🛡️ ⚔️", "Qalxan və dəbilqələri də naxışlayırdılar. Mərasim üçün bəzəkli, döyüş üçün isə sadə və möhkəm dəbilqə geyinirdilər. Sən də kartondan bir döş nişanı düzəlt!")),
		lesson$4("xalca", "Xalçaları bəzəyən naxışlar", "İlmə-ilmə gözəllik", seen$1("Xalça necə toxunur?", "{loom}", "Xalçanı hana adlanan dəzgahda yun iplərdən toxuyurlar. Uzununa çəkilən iplər ərişdir. Ərişə bağlanan kiçik düyünə ilmə deyilir."), card("Naxış və ornament", "🔷🔶🔷🔶🔷🔶", "Naxış ardıcıl təkrarlananda ornament yaranır. Forma və rənglərin növbələşməsi ritmdir. Ritm yalnız musiqidə yox, rəsmdə də var!"), seen$1("Lətif Kərimov", "{carpet}", "Lətif Kərimov dünyada tanınan xalçaçı-rəssamımızdır. O, naxışları əvvəlcə damalı kağızda çəkirdi. Bakıda Xalça Muzeyi onun təşəbbüsü ilə yaradılıb."), {
			...card("Öz xalçanı toxu", "🧶", "İp seç və xanalara toxun. Hər ilmə dörd tərəfdə təkrarlanır, ona görə naxış simmetrik alınır. Bəyəndiyini damalı dəftərə köçür."),
			tool: "carpet"
		}),
		lesson$4("dekor", "Dekorativ-tətbiqi sənət", "Həm gözəl, həm lazımlı", card("Bu nə sənətdir?", "🏺 🧣 🛋️", "Qab, geyim, parça və mebel hər gün lazımdır. Sənətkar onları bəzəyəndə həm faydalı, həm də gözəl olur. Bu, dekorativ-tətbiqi sənətdir."), card("Üç növ", "oyma · keramika · döymə", "Oymada naxış ağacın və ya daşın üzərində oyulur. Keramika bişmiş gildir. Döymədə naxış metal üzərinə xüsusi alətlə vurulur."), card("Dekor qur", "🟣🟡🟣🟡", "Cəmi iki kontrast rənglə gözəl dekor alınar. Salfetin kənarına dairə və üçbucaqları növbə ilə düz. Fiqurların kəsişdiyi yeri üçüncü rənglə boya.")),
		lesson$4("qab", "Evimizdəki qab-qacaq", "Gil, şüşə və ağac", card("Gil qablar", "🏺 → 🔥", "Fincan və boşqab çox vaxt keramikadır. Yumşaq gilə forma verirlər, sonra sobada bişirirlər. Bişəndən sonra o, bərkiyir və möhkəm olur."), card("Şüşə və ağac", "🌬️ 🔥 · 🌳 🥄", "Şüşəüfürən qızmar şüşə damcısını üfürüb vaza düzəldir. Ağac qaşığı isə yonurlar. Ağacın öz xətləri də naxış kimi gözəldir."), card("Təbiətə oxşayan qab", "🌷 → 🏺 · 🍐 → 🏺", "Vaza lalə, küp armud formasında ola bilər. Plastilindən yarpağa və ya balıqqulağına oxşayan bir boşqab yap."))
	],
	"Sənətkarın emalatxanasında": [
		lesson$4("forma", "Formanın müxtəlifliyi", "Hər şey fiqurlardan qurulur", seen$1("Fiqurları tap", "{shapes}", "Bu maşına bax: kvadrat, üçbucaq və dairələr! Əşyanın hissələrdən ibarət quruluşuna konstruksiya deyilir."), card("Sadə və mürəkkəb", "🏀 · 🏠 = 🔲 + 🔺", "Top bir formadan ibarətdir. Ev isə kvadrat və üçbucaqdan qurulur. Mürəkkəb əşya bir neçə sadə fiqurun birləşməsidir."), card("Rəssamın fəndi", "⚪ + 🔺 = 🐱", "Pişik çəkmək çətindir? Əvvəlcə başı dairə, qulaqları üçbucaq kimi çək. Sonra xətləri yumşalt, bığ əlavə et, pişik hazırdır!")),
		lesson$4("yaxin", "Yaxın və uzaq", "Uzaqdakı niyə kiçikdir?", seen$1("Yol boyu ağaclar", "{near_far}", "Yaxındakı əşya böyük və aydın, uzaqdakı kiçik və solğun görünür. Əslində ağacların hamısı eyni boydadır!"), card("Yerini də dəyiş", "⬆️ uzaq · ⬇️ yaxın", "Yerdə duran uzaq əşyanı vərəqdə bir az yuxarıda, yaxındakını aşağıda çəkirik. Yaxındakı uzaqdakının bir hissəsini örtə bilər."), card("Özün yoxla", "👍 🏠", "Bir gözünü yum və baş barmağını uzaqdakı evin qabağına tut. Barmağın evi örtdü? Deməli, yaxında olan daha böyük görünür.")),
		lesson$4("komp", "Təsviri sənətdə kompozisiya", "Hər şey öz yerində", seen$1("Yaxşı yerləşdirmə", "{place_good}", "Rəsmin hissələrini vərəqdə düzgün yerləşdirmək kompozisiyadır. Yaxşı kompozisiyada əsas şey dərhal gözə dəyir."), seen$1("Nə səhvdir?", "{place_small} {place_side}", "Birinci alma çox kiçikdir, ikinci isə küncə sürüşüb. Bəzən rəsm o qədər böyük olur ki, vərəqə sığmır."), card("Eskiz və etüd", "✏️ → 🖼️", "Rəssam əvvəlcə tez bir qaralama çəkir. Bu, eskizdir. Etüd isə əşyaya baxa-baxa öyrənmək üçün çəkilən rəsmdir. Səhvi eskizdə düzəltmək asandır!")),
		lesson$4("rengkar", "Rəngkarlıq", "Boyaların sənəti", card("Rəngkarlıq nədir?", "🖌️ 🎨", "Boyalarla yaradılan təsviri sənət növü rəngkarlıqdır. Onun əsas vasitəsi rəng və ləkədir. Kağızda, kətanda, hətta divarda çəkmək olar."), card("Akvarel və quaş", "💧 akvarel · 🥛 quaş", "Akvarel şəffafdır, çox su istəyir. Ağ yeri boyamırıq, vərəqin özü ağdır. Quaş qatıdır, az su istəyir. Quruyandan sonra üstünə ağ da çəkmək olar."), card("Toğrul Nərimanbəyov", "nar 🔴 🟠", "Xalq rəssamı Toğrul Nərimanbəyov Azərbaycanı parlaq, əlvan rənglərlə çəkib. Onun ən sevdiyi obrazlardan biri nar idi.")),
		lesson$4("qrafika", "Qrafika", "Xətt, ştrix, ton", seen$1("Xətt", "{line}", "Karandaş, qələm və kömürlə çəkilən rəsm qrafikadır. Xətt əşyanın formasını göstərir. Bir neçə xətlə ev alınır!"), seen$1("Ştrix", "{hatch}", "Ştrix qısa xətdir. Onları yan-yana və ya çarpaz çəkəndə kölgə yaranır. Ştrixlər sıx olanda kölgə tündləşir."), seen$1("Ton", "{tone}", "Karandaşı yavaş basanda açıq, bərk basanda tünd ton alınır. Vərəqdə beş xana çək və açıqdan tündə doğru boya.")),
		lesson$4("qara", "Rəssam əsərlərində qara rəngin əhəmiyyəti", "Ağ-qara Bakı", card("Ələkbər Rzaquliyev", "⬛⬜ 🏙️", "Ələkbər Rzaquliyev qrafika ustasıdır. O, qədim Bakını ağ-qara rəsmlərdə yaşadıb: dar küçələri, bazarları, karvansaraları və hamamları."), card("Qaranın gücü", "⬛ yanında ⬜", "Rəng olmayanda gözümüz formanı və işığı daha yaxşı görür. Qara ləkə divarın kölgəsini, ağ yer isə günəşi göstərir."), seen$1("Qədim Bakını çək", "{tower}", "Qara flomasterlə Qız qalasını çək. Əvvəlcə ümumi formanı, sonra divardakı xətləri çək. Kölgəli tərəfi ştrixlə tündləşdir.")),
		lesson$4("siluet", "Siluet", "Kölgə oyunu", seen$1("Siluet nədir?", "{sil_cat}", "Siluet kölgəyə oxşayır: əşyanın yalnız formasını bir rənglə göstəririk. Göz, burun yoxdur, amma pişiyi dərhal tanıdın!"), card("Necə düzəldək?", "✏️ → ✂️ → ⬜", "Qara kağızda heyvanın kənar xəttini çək, qayçı ilə ehtiyatla kəs və ağ kağıza yapışdır. Üzü yandan çəksən, burun və çənə aydın görünər."), card("Kölgə teatrı", "🔦 ✋ 🐇", "Otağı qaranlıq et, lampanı divara tut və əllərinlə dovşan qulağı düzəlt. Bax, bu da sənin kölgə teatrın!")),
		lesson$4("illustr", "Rəssam-illüstrator", "Kitabın rəssamı", card("İllüstrasiya", "📖 + 🖍️", "Kitabdakı hadisəni göstərən şəkil illüstrasiyadır. Onu çəkən sənətkar rəssam-illüstratordur. Şəkil qəhrəmanı təsəvvür etməyə kömək edir."), card("Miniatür", "📜 🔍", "Qədim əlyazmaları çox kiçik və incə rəngli rəsmlərlə bəzəyirdilər. Bu rəsmlər miniatür adlanır. Azərbaycan miniatürləri dünyada məşhurdur."), card("Qəzənfər Xalıqov", "🖼️ Nizami Gəncəvi", "Qəzənfər Xalıqov kitablara çoxlu rəsm çəkib. Nizami Gəncəvinin hamının tanıdığı obrazını da o yaradıb. Sən də sevdiyin nağıla üz qabığı çək!")),
		lesson$4("portret", "Portret", "Üz nə danışır?", card("Portret nədir?", "👵 👦 👨‍🌾", "İnsanı təsvir edən əsər portretdir. Yaxşı portret təkcə üzü yox, insanın xarakterini də göstərir: şəndirmi, fikirlidirmi, yorğundurmu?"), card("Danışan əşyalar", "👩‍🍳 🍞 · 👨‍🚀 🚀", "Geyim və əşyalar insanın kim olduğunu deyir. Əlində fırça varsa, rəssamdır, qazan varsa, aşpazdır."), card("Üzü çəkək", "gözlər → yarıda", "Oval çək. Gözləri təpəyə yox, üzün düz ortasına yerləşdir. Burun gözlə çənənin arasında, ağız isə burunla çənənin arasındadır. Güzgüyə bax və özünü çək!")),
		lesson$4("meiset", "Məişət mövzuları", "Adi günün gözəlliyi", card("Adi günlər", "☕ 🧺 🐑", "Çay içmək, bazara getmək, dağda qoyun otarmaq… Rəssam belə anları da çəkir. Bunlar məişət mövzulu əsərlərdir."), card("Süjet", "kim? · harada? · nə edir?", "Məişət rəsmində bir hadisə olur, buna süjet deyilir. Portretdə əsas insandır, süjetli rəsmdə isə insanın nə etməsi."), card("Mənim günüm", "🌅 🏫 🍲", "Bu gün başına gələn maraqlı bir şeyi xatırla. Kim vardı, harada idiniz, nə edirdiniz? Bu üç suala cavab verən rəsm çək.")),
		lesson$4("mis", "Mis qablarla natürmort", "Əşyalar danışır", seen$1("Natürmort", "{still}", "Qab, meyvə, gül kimi əşyaların təsviri natürmortdur. Bu söz fransızca “cansız təbiət” deməkdir. Əşyalar sahibi haqqında çox şey deyir."), seen$1("Mis qablar", "{jug}", "Mis yumşaq metaldır, qızdıranda ona forma vermək asan olur. Mis qab düzəldən usta misgərdir. Səhəngdə su, sərnicdə süd saxlayırdılar. Lahıc misgərləri ilə məşhurdur."), card("Sıra ilə çəkək", "1 ✏️ yer · 2 forma · 3 🎨 rəng · 4 parıltı", "Əvvəlcə qabların yerini işarələ. Sonra formalarını dəqiqləşdir və boya. Axırda açıq rəngli bir ləkə qoy: mis parıldayacaq!"))
	],
	"Paytaxtımızın incəsənəti": [
		lesson$4("seher", "Memarlıq inciləri", "Bakının məşhur binaları", seen$1("Qız qalası", "{tower}", "Qız qalası Bakının rəmzidir. O, İçərişəhərdə, dənizə yaxın yerdədir. Divarındakı təkrarlanan çıxıntılar ritm yaradır."), card("Şirvanşahlar sarayı", "🏰 İçərişəhər", "Şirvanşahlar sarayı da İçərişəhərdədir. Qala divarının girişlərindən biri Qoşa qala qapısıdır. Üstündə daşdan yonulmuş heyvan fiqurları var."), card("Memar", "📐 🏛️", "Binanın necə görünəcəyini memar düşünür. Filarmoniyanın qoşa qülləsi də memar işidir. Qutulardan öz sarayını düzəlt və naxışla!")),
		lesson$4("teatr", "Rəssam və teatr", "Səhnənin sehri", card("Dekorasiya", "🎭 🏰 🌲", "Səhnədəki saray, meşə və ev dekorasiyadır. Onları teatr rəssamı düşünür. Əvvəlcə kiçik nümunəsini, yəni maketini düzəldir."), card("Geyim eskizi", "✏️ → 👗", "Rəssam aktyorun geyimini də çəkir. Tahir Salahov “Koroğlu” operası üçün dekorasiya və geyim eskizləri hazırlayıb. Geyimdən qəhrəmanın xeyir, yoxsa şər olduğu bilinir."), seen$1("Kukla teatrı", "{puppet}", "İplə hərəkət edən kukla marionetdir. Ələ geyilən isə əlcək kukladır. Köhnə corabdan və düymədən sən də kukla düzəldə bilərsən!")),
		lesson$4("fener", "Küçələrimizin bəzəyi: fənərlər", "Gecənin keşikçiləri", seen$1("İşıq və bəzək", "{lantern}", "Fənər gecə küçəni işıqlandırır, gündüz isə bəzəyir. Onun formasını da sənətkar düşünür."), card("Fənər nəyə oxşayır?", "🔔 💧 🌷 ⭐", "Biri zınqırova, biri damcıya, biri laləyə oxşayır. Fənərlərin forması çox vaxt təbiətdən götürülür."), card("Öz fənərin", "✏️ 🌙", "Fənər dirəkdə dura, divardan asıla və ya körpünü bəzəyə bilər. Məktəbinin həyəti üçün fənər çək. O, nəyə oxşayacaq?")),
		lesson$4("heykel", "Küçədəki heykəllər", "Hər tərəfdən bax", seen$1("Heykəl və pyedestal", "{statue}", "Heykəl daşdan, metaldan, ağacdan və ya gildən düzəldilən həcmli təsvirdir. Onun üstündə durduğu hündür altlıq pyedestaldır."), card("Abidə", "📜 → 🗿", "Tarixi şəxsə və ya hadisəyə həsr olunan heykəl abidədir. Onu mərmər, qranit və tunc kimi möhkəm materiallardan düzəldirlər ki, əsrlərlə dursun."), card("Bakının heykəlləri", "Nizami · Nəsimi · Füzuli", "Bakıdakı Nizami heykəlinin müəllifi Fuad Əbdürrəhmanovdur. Nəsimi və Füzuli heykəlləri üzərində Tokay Məmmədov başqa heykəltəraşlarla birlikdə işləyib.")),
		lesson$4("park", "Park, bağ, bulvar", "Şəhərin yaşıl adaları", seen$1("Yaşıl ada", "{park}", "Parkda ağaclar, güllər, cığırlar və fəvvarələr olur. Meşə özü böyüyür, parkı isə insan düşünüb yaradır."), card("Yaşıl heykəllər", "✂️ 🌳 → 🟢 🔺", "Bağban kolları qayçılayıb şar və ya piramida düzəldir. Əvvəlcə parkın planı çəkilir: yollar, oturacaqlar və fəvvarə harada olacaq?"), card("Dənizkənarı bulvar", "🌊 🎡", "Dənizkənarı bulvar Bakının ən sevilən istirahət yeridir. O, Xəzərin sahili boyu uzanır. Sən park çəksən, orada nə olardı?")),
		lesson$4("muzey", "Muzeylər", "Xəzinələr evi", card("Muzey nədir?", "🏛️ 🏺 🖼️", "Muzeydə dəyərli əşyalar saxlanılır, öyrənilir və göstərilir. Göstərilən hər əşya eksponatdır. Eksponatların düzülüşü isə ekspozisiya adlanır."), card("Hansı muzeylər var?", "xalça · incəsənət · oyuncaq", "Azərbaycan Milli İncəsənət Muzeyində rəsmlər və heykəllər var. Xalça Muzeyinin binası bükülmüş xalçaya oxşayır!"), card("Muzeydə necə davranırıq?", "🤫 👀 🚫✋", "Sakit danışırıq, qaçmırıq, əsərlərə toxunmuruq. Evdə də kiçik muzey qura bilərsən: oyuncaqlarını rəfə düz və hər birinin adını yaz."))
	]
};
// src/content/grade-3/informatika.ts
var lesson$3 = lessonsOfSubject("inf");
/** İnformatika lessons by unit of the school book. The explanations are our own; byBook puts them in the order of the book. */
var TECH = {
	"İnformasiya": [
		lesson$3("insan", "İnsan və informasiya", "Dünyanı beş yolla tanıyırıq", card("İnformasiya nədir?", "👁️ 👂 👃 👅 ✋", "İnformasiya bizə nə isə öyrədən məlumatdır. Onu görmə, eşitmə, qoxu, dad və toxunma ilə alırıq."), card("Növləri", "vizual · səs · qoxu · dad · taktil", "Gözlə aldığımız informasiya vizual, toxunaraq aldığımız isə taktil adlanır. Limonun sarı olduğunu görürük, turş olduğunu dadırıq."), card("Mənbələr və köməkçilər", "🌸 📖 🌡️", "Çiçək və şəlalə təbii, kitab və saat isə süni mənbədir, çünki onları insan yaradıb. Termometr və gözlük daha dəqiq informasiya almağa kömək edir.")),
		lesson$3("tebiet", "Təbiətdə informasiya", "Heyvanlar və bitkilər nə bilir?", card("Heyvanların super gücü", "🐕 🦇 🐬", "İt qoxunu insandan qat-qat yaxşı duyur. Yarasa və delfin bizim eşitmədiyimiz səsləri eşidir."), card("Bitkilər də hiss edir", "🌻 → ☀️", "Bitki yarpaqlarını işığa tərəf çevirir. Payızda günlər qısalıb soyuyanda isə ağaclar yarpaqlarını tökür."), card("Təbiəti oxuyaq", "🌳 halqalar = yaş", "Kəsilmiş ağacın halqalarını saysan, yaşını bilərsən. Enli halqa yaxşı, ensiz halqa quraq ildən xəbər verir. Qardakı izlər də kimin keçdiyini deyir.")),
		lesson$3("proses", "İnformasiya prosesləri", "Məlumatla nə edirik?", card("Dörd əsas iş", "qəbul → saxla → emal → ötür", "Müəllimi dinləyəndə informasiyanı qəbul edir, dəftərə yazanda saxlayır, düşünəndə emal edir, dostuna danışanda ötürürsən."), card("Daha nə edirik?", "🔎 🔐", "İnformasiyanı axtarmaq, kodlaşdırmaq və qorumaq da olar. Lüğətdə söz tapmaq axtarışdır."), card("Daşıyıcılar", "📓 📷 💾", "Yaddaşımız bəzən unudur. Ona görə informasiyanı daşıyıcılarda saxlayırıq: kitabda, dəftərdə, fotoda, fləş-diskdə.")),
		lesson$3("oturme", "İnformasiyanın ötürülməsi", "Kim göndərir, kim alır?", card("Mənbə və qəbuledici", "🗣️ → 👂", "Ötürmədə iki tərəf olur. İnformasiyanı verən mənbə, alan isə qəbuledicidir. Nağıl danışan nənə mənbə, dinləyən nəvə qəbuledicidir."), card("Mübadilə", "📱 ↔ 📱", "Telefonla danışanda hər iki tərəf həm danışır, həm dinləyir. Bu, informasiya mübadiləsidir. Radio isə yalnız danışır, səni eşitmir."), card("Vasitəni seçək", "💌 ☎️ 📰 🌐", "Yanındakı dosta sadəcə deyirsən, uzaqdakına zəng edirsən və ya yazırsan. Çox adama xəbəri qəzet, radio, televiziya və internet çatdırır.")),
		lesson$3("kod", "İnformasiyanın kodlaşdırılması", "Gizli dil oyunu", card("Kod nədir?", "🔔 🚦", "Kod informasiyanı bildirən şərti işarədir. Zəng “dərs başladı”, qırmızı işıq “dayan” deməkdir. İnformasiyanı belə işarələrlə ifadə etmək kodlaşdırmadır."), card("Hərflər də koddur", "a · b · c", "Yazanda səsləri hərflərlə əvəz edirsən, yəni kodlaşdırırsan. Oxuyanda isə kodu açırsan. Kodu bilməyən yazını oxuya bilməz."), card("Öz kodunu yarat", "A=1 · B=2 · C=3 · Ç=4 · D=5", "Hər hərfi əlifbadakı nömrəsi ilə yaz. “BACA” sözü 2 1 3 1 olar. Dostuna açarı ver və ona gizli məktub yaz!")),
		lesson$3("rebus", "Rebus", "Şəkillə yazılmış söz", card("Rebus nədir?", "🌙 + na = Ayna", "Rebusda söz şəkil, hərf və işarələrlə gizlədilir. Şəklin adını de, qaydaları yerinə yetir və sözü tap."), card("Vergüllər hərf silir", "🐟 ,, = Bal", "Şəkildən sonrakı vergüllər sözün sonundan, əvvəldəki vergüllər isə başından hərf silir. “Balıq” sözünün sonundan iki hərf silsək, “Bal” qalar."), card("Hərf dəyişir, söz çevrilir", "Dağ, D=Y → Yağ", "“D=Y” o deməkdir ki, D hərfinin yerinə Y yazırıq. Baş-ayaq çəkilmiş şəkil sözü tərsinə oxumağı bildirir: Qaya → Ayaq.")),
		lesson$3("emal", "İnformasiyanın emalı", "Düşün və nəticə çıxar", card("Emal nədir?", "məlumat + bilik → nəticə", "Aldığımız informasiyanı bildiklərimizlə birləşdirib nəticə çıxarırıq. Bu, emaldır. Nəticə artıq yeni informasiyadır."), card("Misal", "❄️ → 🧥", "Pəncərədən qarı görürsən. Bilirsən ki, qar yağanda soyuq olur. Nəticə: qalın geyinməliyəm!"), card("İcraçı", "🧒 💻", "Emal edən icraçı adlanır. Məsələ həll edən şagird də, hesablama aparan kompüter də icraçıdır."))
	],
	"Alqoritm": [
		lesson$3("qrup", "Obyektlər qrupu", "Oxşarları bir yerə yığaq", card("Əlamət nədir?", "🍎 qırmızı · yumru · şirin", "Hər obyektin əlamətləri var: rəngi, forması, tərkibi, nə etdiyi. Obyektləri əlamətlərinə görə tanıyırıq."), card("Qrup və adı", "🐝 🐜 🦋 → həşəratlar", "Ümumi əlamətləri olan obyektləri bir qrupa yığıb ona ad veririk. Arı, qarışqa və kəpənəyin altı ayağı var, onlar həşəratdır."), card("Bir obyekt, iki qrup", "⚽", "Top həm “oyuncaqlar”, həm də “idman ləvazimatı” qrupuna aid ola bilər. Qrup hansı əlamətə baxdığımızdan asılıdır.")),
		lesson$3("ferq", "Obyektin fərqləndirici əlamətləri", "Onu seçib tapaq", card("Ümumi və xüsusi ad", "quş → sərçə, qartal", "“Quş” bütün qrupun ümumi adıdır. “Sərçə” isə qrupun içindən birini seçdirən addır."), card("Fərqləndirən əlamət", "🐘 → uzun xortum", "Obyekti qrupdakı başqalarından ayıran əlamət fərqləndirici əlamətdir. Fili o biri heyvanlardan xortumu ilə dərhal seçirik."), card("Ölçülən, ölçülməyən", "4 təkər · göy rəng", "Say, uzunluq, çəki kəmiyyət əlamətidir, onları saymaq və ölçmək olar. Rəng, dad, material isə keyfiyyət əlamətidir.")),
		lesson$3("hami", "“Hamısı”, “heç biri”, “bəzisi”", "Üç güclü söz", card("Hamısı", "🐟 🐟 🐟", "“Hamısı” qrupdakı hər obyektə aiddir. Balıqların hamısı suda yaşayır. Birini belə buraxmırıq."), card("Heç biri", "🐦 buynuz ✗", "“Heç biri” o deməkdir ki, qrupda belə obyekt yoxdur. Quşların heç birinin buynuzu yoxdur."), card("Bəzisi", "🐧 🦅", "“Bəzisi” qrupun bir hissəsidir. Quşların bəzisi uça bilmir, məsələn, pinqvin. Ona görə “Quşların hamısı uçur” fikri yalandır.")),
		lesson$3("qanun", "Qanunauyğunluq", "Növbəti nə gələcək?", card("Təkrarlanan qayda", "🌸 → ☀️ → 🍂 → ❄️", "Yazdan sonra yay, gecədən sonra gündüz gəlir. Hadisələr bir qayda ilə növbələşirsə, burada qanunauyğunluq var."), card("Ədədlərdə", "3 · 7 · 11 · 15 · ?", "Hər ədəd əvvəlkindən 4 vahid böyükdür. Qaydanı tapdınsa, növbətini də bilirsən: 19."), card("Bir neçə əlamət", "🔴 🔵 🔵 🔴 🔵 🔵", "Bəzən həm rəngə, həm də formaya baxmaq lazımdır. Əvvəlcə təkrarlanan hissəni tap: burada “qırmızı, göy, göy” təkrarlanır.")),
		lesson$3("xetti", "Xətti alqoritm", "Bir-birinin ardınca", card("Ardıcıl addımlar", "1 → 2 → 3 → son", "Addımlar yazıldığı sıra ilə, hərəsi bir dəfə yerinə yetirilirsə, bu, xətti alqoritmdir. Əl yumaq buna misaldır."), card("Oxlarla yazaq", "→2 ↓1 →1", "Damalı vərəqdə hərəkəti oxla göstərmək olar. “→2 ↓1” o deməkdir: iki xana sağa, bir xana aşağı."), card("Hesab da alqoritmdir", "5 → +7 → :2 → −4", "Əməlləri sıra ilə yerinə yetir: 5 + 7 = 12, 12 : 2 = 6, 6 − 4 = 2. Sıranı dəyişsən, cavab da dəyişər.")),
		lesson$3("budaq", "Budaqlanma", "Əgər belədirsə...", card("Şərt", "🌧️? hə → ☂️ · yox → 🕶️", "Bəzən hərəkət şərtdən asılıdır: “Əgər yağış yağırsa, çətir götür, əks halda götürmə”. Belə alqoritm budaqlanan alqoritmdir."), card("Blok-sxem", "◇ → hə / yox", "Blok-sxemdə alqoritm fiqurlarla çəkilir. Şərt rombun içində yazılır, ondan iki yol çıxır: “hə” və “yox”."), card("Yalnız bir yol", "🚦", "Eyni anda yalnız bir budaq yerinə yetirilir. İşıq yaşıldırsa, keçirsən, deyilsə, dayanırsan. İkisini birdən etmək olmaz.")),
		lesson$3("yol", "Məqsədəuyğun yolun seçilməsi", "Ən qısa yol həmişə yaxşıdırmı?", card("Məqsəd nədir?", "🏫 → 🏠", "Yol seçməzdən əvvəl məqsədi bil. Sadəcə evə tez çatmaq istəyirsənsə, ən qısa yolu seçirsən."), card("Məqsəd dəyişəndə", "🏫 → 🍞 → 🏠", "Çörək almaq lazımdırsa, mağazanın yanından keçən yol daha uzun olsa da, məqsədəuyğundur."), card("Təhlükəsizlik", "🚧 → ↪️", "Qısa yolda təhlükə varsa, o biri yolu seç. Yaxşı yol həm məqsədə aparır, həm də təhlükəsizdir.")),
		lesson$3("dovr", "Təkrarlanan hərəkətlər", "Dövr: yenə, yenə, yenə!", card("Dövr nədir?", "🔁", "Alqoritmdə təkrarlanan addımlara dövr deyilir. İçində dövr olan alqoritm dövri alqoritmdir."), card("Qısa yazaq", "tullan × 5", "“Tullan, tullan, tullan, tullan, tullan” yazmaq əvəzinə “5 dəfə təkrar et: tullan” yazırıq. Həm qısa, həm aydındır."), card("Nə vaxt dayanaq?", "doldumu? yox → 🔁 · hə → son", "Dövrün sonu olmalıdır. “Vedrə dolana qədər su tök”: hər dəfə yoxlayırıq, dolubsa, dayanırıq. Şərt olmasa, alqoritm heç vaxt bitməz."))
	],
	"Kompüter": [
		lesson$3("komputer", "Kompüter və informasiya", "Ağıllı maşın necə işləyir?", card("Dörd iş", "qəbul → saxla → emal → çıxar", "Kompüter informasiyanı qəbul edir, yaddaşda saxlayır, emal edir və nəticəni bizə göstərir."), card("Giriş və çıxış", "⌨️ 🎤 → 💻 → 🖥️ 🖨️", "Klaviatura, mikrofon, skaner, veb-kamera giriş qurğularıdır. Monitor, printer və səsucaldan isə çıxış qurğularıdır."), card("Prosessor və yaddaş", "🧠 💾", "Prosessor informasiyanı emal edir. Sərt disk və fləş-disk onu kompüter sönəndən sonra da saxlayır. Bəs səndə prosessorun işini nə görür? Beyin!")),
		lesson$3("masa", "İş masası", "Kompüterin ilk ekranı", card("İş masası", "🖥️ 📁 🗑️", "Kompüter açılanda gördüyün ekran iş masasıdır. Oradakı kiçik şəkillərə simgə deyilir. Hər proqramın öz simgəsi var."), card("Proqramı açaq", "🖱️ çıq-çıq", "Siçanın oxunu simgənin üzərinə gətir və sol düyməni iki dəfə tez bas. Proqramı “Start” düyməsi ilə açılan menyudan da tapmaq olar."), card("Pəncərə", "▭ ✕", "Proqram pəncərədə açılır. Başlıq zolağından tutub yerini, kənarından tutub ölçüsünü dəyişirsən. ✕ düyməsi pəncərəni bağlayır. Hamısını əməliyyat sistemi, məsələn, Windows idarə edir.")),
		lesson$3("qovluq", "Qovluq", "Hər şey öz yerində", card("Qovluq nə üçündür?", "📁 🖼️ 📄", "Qovluq kompüterdə sənədləri nizamla saxlamaq üçündür. Şəkilləri bir qovluğa, mətnləri başqasına yığsan, tez taparsan."), card("Yeni qovluq yaradaq", "sağ düymə → New → Folder", "İş masasının boş yerində siçanın sağ düyməsini bas, New, sonra Folder seç. Ad yaz və Enter düyməsini bas."), card("Qovluqla nə etmək olar?", "aç · adlandır · köçür", "Qovluğu iki dəfə çıqqıldadıb açırsan. Adını və yerini dəyişmək olar. Qovluğun içində başqa qovluqlar da ola bilər.")),
		lesson$3("paint", "Paint proqramı", "Kompüterdə rəssam ol", card("Qrafik redaktor", "🎨 🖌️", "Şəkil çəkmək üçün proqramlara qrafik redaktor deyilir. Paint belə proqramdır. Şəkli iş sahəsində çəkirsən."), card("Alətlər", "✏️ 🖌️ ⬜", "Alətlər qutusunda karandaş, fırça, pozan, rəng dolduran və hazır fiqurlar var. Əvvəlcə alət seç, sonra çək."), card("Vərəqin istiqaməti", "mənzərə ▭ · portret ▯", "Enli vərəq “mənzərə”, hündür vərəq “portret” adlanır. Rəsm albomunun vərəqi A4 ölçüsündədir. Şəkli printer çap edir.")),
		lesson$3("palitra", "Palitra", "Rənglər qutusu", card("Palitra", "🔴 🔵 ⚫ ⚪", "Palitra proqramdakı rənglər qutusudur. Rəssam da boyalarını palitrada qarışdırır."), card("Əsas rəng və fon", "sol düymə · sağ düymə", "Sol düymə ilə seçdiyin əsas rənglə çəkirsən. Sağ düymə ilə seçdiyin fon rəngidir."), card("Çalarlar", "açıq → tünd", "Bir rəngin açıq və tünd növləri onun çalarlarıdır. Lazım olan çalar yoxdursa, “Edit colors” pəncərəsində özün düzəldə bilərsən.")),
		lesson$3("fraqment", "Şəklin fraqmenti ilə iş", "Bir güldən bir bağça", card("Fraqment nədir?", "✂️ ▭", "Şəklin seçilmiş hissəsi fraqmentdir. Seçdirmə aləti ilə onu çərçivəyə alırsan. Qalan hər şey bundan sonra başlayır!"), card("Yerini dəyiş, çoxalt", "🌷 → 🌷 🌷 🌷", "Fraqmenti siçanla tutub başqa yerə aparmaq olar. Çoxaltmaq üçün Copy (köçür), sonra Paste (yapışdır) seç. Ctrl düyməsini basıb çəkəndə də nüsxə yaranır."), card("Silmək", "seç → Delete", "Artıq hissəni seçdir və Delete düyməsini bas. Səhv etdinsə, Ctrl + Z son addımı geri qaytarır.")),
		lesson$3("saxla", "Şəkillərin kompüterdə saxlanması", "Rəsmin itməsin!", card("Niyə saxlayırıq?", "💾", "Saxlamadığın şəkil proqram bağlananda itə bilər. Onu yaddaşda saxlasan, sabah yenə açıb davam edərsən."), card("Save as və Save", "File → Save as → ad → Save", "İlk dəfə Save as seçirsən, qovluğu göstərib şəklə ad verirsən. Sonrakı dəyişiklikləri həmin adla Save saxlayır."), card("Yenidən açaq", "File → Open", "File menyusundan Open seç, qovluğunu aç, şəklin adını tap. Çəkdiyin şəkli iş masasının fonu da edə bilərsən. Kömək lazımdırsa, F1 düyməsini bas.")),
		lesson$3("wordpad", "WordPad proqramı", "Kompüterdə yazırıq", card("Mətn redaktoru", "📝", "Mətn yazmaq və düzəltmək üçün proqram mətn redaktorudur. WordPad belə proqramdır. Səndə WordPad yoxdursa, Word və ya başqa redaktor da oxşar işləyir."), card("Kursor", "salam|", "Yanıb-sönən xətt kursordur. Hərf kursorun durduğu yerdə yazılır. Enter yeni sətrə keçirir, Backspace kursordan əvvəlki hərfi silir."), card("Səhifə və sənəd", "A4 · portret · mənzərə", "Page setup pəncərəsində səhifənin ölçüsünü və istiqamətini seçirsən. Hazır mətn sənəd adlanır, onu da Save as ilə saxlayırsan.")),
		lesson$3("metn", "Mətnlərlə iş", "Kəs, köçür, yapışdır", card("Redaktə", "✏️ → ✅", "Mətnə söz əlavə etmək, silmək, yerini dəyişmək və səhvləri düzəltmək redaktədir. Əvvəlcə lazım olan hissəni siçanla seçdiririk."), card("Cut, Copy, Paste", "✂️ 📋 📌", "Cut sözü kəsib götürür. Copy sözün üzünü çıxarır, özü yerində qalır. Paste onu kursorun durduğu yerə yapışdırır."), card("Boşluq qaydası", "salam, dost!", "Vergül və nöqtədən əvvəl boşluq qoymuruq, sonra qoyuruq. Tirenin isə hər iki tərəfində boşluq olur.")),
		lesson$3("sekil", "Mətnə şəklin əlavə edilməsi", "Şəkilli açıqca hazırlayaq", card("Şəkil nə üçündür?", "💌 🌷", "Şəkil mətni bəzəyir və daha aydın edir. Şəkil mətnin mənasına uyğun olmalıdır."), card("İki proqram birlikdə", "Paint + WordPad", "Mətni WordPad-da yazırıq, şəkli Paint-də çəkirik. İki pəncərəni yan-yana qoymaq rahatdır."), card("Şəkli köçürək", "seçdir → Copy → Paste", "Paint-də şəkli seçdirib Copy basırsan. WordPad-da kursoru lazım olan yerə qoyub Paste basırsan. Açıqcan hazırdır, onu saxlamağı unutma!")),
		lesson$3("evez", "Mətndə sözlərin əvəz olunması", "Tap və dəyiş", card("Sözü tapaq", "🔎 Find", "Uzun mətndə bir sözü gözlə axtarmaq yorucudur. Find (tap) sözü bir anda tapır, Find Next isə növbətisinə keçir."), card("Sözü əvəz edək", "pişik → dovşan", "Replace (əvəzlə) pəncərəsində köhnə və yeni sözü yazırsan. Replace All mətndəki bütün belə sözləri birdən dəyişir."), card("Diqqətli ol!", "ot · otaq", "Kompüter mənanı düşünmür. “ot” hərflərini əvəz etsən, “otaq” sözü də dəyişə bilər. Sonda mətni mütləq oxu.")),
		lesson$3("hesab", "Kompüterdə hesablamaların aparılması", "Kalkulyatorla dostluq", card("Calculator proqramı", "🧮 4 × 2 = 8", "Kompüterdə kalkulyator proqramı var. Ədədi, əməli, o biri ədədi, sonra = düyməsini bas. Kompüterdə vurma üçün * işarəsindən istifadə olunur."), card("Səhvi düzəldək", "235 → 23", "Silmə düyməsi (⌫) son rəqəmi silir. C düyməsi isə hesabı tam təmizləyir."), card("Yaddaş düymələri", "MS · MR", "MS ekrandakı ədədi yadda saxlayır, MR onu geri çağırır. 3 × 5 + 4 × 2 üçün 15-i yadda saxla, 8-i tap, sonra topla: 23. Əvvəlcə özün təxmin et, sonra yoxla!"))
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
var lesson$2 = lessonsOfSubject("ing");
var ENGLISH = Object.fromEntries(Object.entries(UNITS).map(([unit, list]) => [unit, list.map((l) => lesson$2(l.id, l.title, l.about, ...wordCards(l)))]));
var WORD_LISTS = Object.values(UNITS).flat().map((l) => [`ing-3-${l.id}`, l.words]);
// src/content/grade-3/musiqi.ts
var lesson$1 = lessonsOfSubject("mus");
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
		lesson$1("sulh", "Sülhün carçıları", "Mahnı da sülhə çağırır", card("Sülh Günü", "🕊️ 21 sentyabr", "21 sentyabr Beynəlxalq Sülh Günüdür. Sülh dinclik və dostluq deməkdir. Carçı isə xəbəri hamıya çatdıran adamdır."), card("Sülh mahnıları", "☀️ 🎶 🌍", "Bəstəkarlar sülh haqqında çoxlu mahnı yazıblar. Arkadi Ostrovskinin “Qoy həmişə günəş olsun!” mahnısında uşaq arzu edir ki, günəş, səma və anası həmişə olsun."), card("Mahnını təqdim edək", "ad → müəllif → əhval → fikir", "Mahnının adını de. Musiqisini və sözlərini kimin yazdığını söylə. Sonra onun əhvalını və səndə yaratdığı hissi danış.")),
		lesson$1("muellim", "Əziz müəllim", "Məktəb mahnıları və dirijor", card("Müəllimlər Günü", "💐 5 oktyabr", "5 oktyabr Beynəlxalq Müəllimlər Günüdür. Həmin gün müəllimlərə gül, şeir və mahnı bağışlayırıq."), card("Mahnının xarakteri", "şən · lirik · təntənəli", "Məktəb haqqında mahnılar fərqli olur. Biri tənəffüs kimi şəndir, biri təşəkkür kimi incə və lirikdir, biri isə bayram kimi təntənəlidir."), heard("80: k t k t k t k t", card("Dirijor kimi", "↓ bir · ↑ iki", "Dirijor əlinin hərəkəti ilə hamını bir yerdə çalmağa çağırır. İki vuruşlu ölçüdə “bir” deyəndə əl aşağı, “iki” deyəndə yuxarı gedir. Zərbləri dinlə və əlinlə göstər!"))),
		lesson$1("musteqil", "Müstəqil Azərbaycan", "Vətən mahnıları", card("Müstəqilliyin Bərpası Günü", "{flag} 18 oktyabr", "18 oktyabr Müstəqilliyin Bərpası Günüdür. Müstəqil ölkə öz işlərinə özü qərar verir. Bu sevinci şair və bəstəkarlar mahnılarda da deyirlər."), heard(`metal 150: ${A} - ${C} - ${B} - ${C}`, card("Bənd və nəqərat", "1-ci bənd → nəqərat → 2-ci bənd → nəqərat", "Mahnının bəndlərində sözlər dəyişir. Nəqərat isə hər bənddən sonra eyni cür qayıdır, ona görə tez yadda qalır.")), card("“Azərbaycanım” və Xarıbülbül", "🎤 🌺", "“Azərbaycanım” mahnısının musiqisini Rauf Hacıyev yazıb. Şuşada isə “Xarıbülbül” musiqi festivalı keçirilir. Xarıbülbül Şuşanın simvolu olan nadir çiçəkdir."))
	],
	"Mahnıların ritmik müşayiəti": [
		lesson$1("elbilir", "“El bilir ki, sən mənimsən”", "Rəqs kimi oynaq ritm", heard(TUNES.dance, card("Ritmik müşayiət", "🎤 + 👏 🥁", "Mahnı oxunanda onun ritmini əl çalmaqla, addımla və ya zərb aləti ilə göstəririk. Buna ritmik müşayiət deyilir. Ritmi dinlə və sən də əl çal!")), card("Aşıq mahnısı", "🎶 saz", "“El bilir ki, sən mənimsən” sətri Səməd Vurğunun “Azərbaycan” şeirindəndir. Bu şeirə aşıq mahnısı da qoşulub. Aşıq sazı sinəsinə basıb həm çalır, həm də oxuyur."), card("Əl çal, rəqs et", "👏 💃 👏 💃", "Bəzi mahnılar ritminə görə rəqsi xatırladır. Belə mahnıda bir dəfə əl çalıb, bir dəfə rəqs hərəkəti etmək olar. Müşayiət mahnının xarakterinə uyğun olmalıdır.")),
		lesson$1("bayraq", "“Azərbaycan bayrağı”", "Mahnı-marş", heard(TUNES.march, card("Mahnı-marş", "bir, iki, bir, iki", "Marş ritmində oxunan mahnıya mahnı-marş deyilir. Onun zərbləri aydın və bərabərdir. Dinlə və yerində addımla!")), card("Bayraq haqqında mahnı", "{flag}", "“Azərbaycan bayrağı” mahnısının musiqisini Nailə Mirməmmədli yazıb. Belə mahnını qürurla, qaməti düz tutaraq oxuyuruq."), heard("150: k t k t - k*.5 t*.5 t k*.5 t*.5 t k*2", card("Marş, yoxsa rəqs?", "🥾 və ya 💃", "Marşda zərblər bərabərdir, ayaqlar addımlamaq istəyir. Rəqsdə ritm oynaqdır, bədən fırlanmaq istəyir. Dinlə: əvvəl marş, sonra oynaq ritm səslənir."))),
		lesson$1("veten", "Vətən sağ olsun!", "Əsgər mahnıları və pauza", card("Əsgər mahnıları", "🎖️ 🥁", "Bəzi mahnılar Vətəni qoruyan igidlərdən danışır. Onlar paradda və yürüşdə səslənir. “Əsgər marşı” mahnısının musiqisini Cavanşir Quliyev bəstələyib."), heard("110: k k k - k k k -", card("Pauza", "👏 👏 👏 🤫", "Musiqidə səssizlik də lazımdır. Ona pauza deyilir. Pauzada əl çalmırıq, amma içimizdə saymağa davam edirik: bir, iki, üç, sus!")), card("Kiçik zərb orkestri", "🥁 1 2 3 4 · 🔔 2 4", "Baraban hər vuruşda, zəng isə yalnız “iki” və “dörd”də səslənə bilər. Hərə öz növbəsini gözləyəndə gözəl müşayiət alınır."))
	],
	"Musiqi forması": [
		lesson$1("forma", "Sadə musiqi formaları", "Mahnı necə qurulur?", heard(FORMS.AB, card("Bir və iki hissə", "A · A-B", "Musiqi əsərinin quruluşuna forma deyilir. Hissələri hərflərlə işarə edirik. A bir hissəli, A-B iki fərqli hissəli əsərdir. Dinlə: ikinci hissə başqa cürdür.")), heard(FORMS.ABA, card("Üç hissə", "A-B-A", "Üç hissəli formada üçüncü hissə birinciyə oxşayır, ortadakı isə fərqlənir. Elə bil evdən çıxırsan, gəzirsən və yenə evə qayıdırsan.")), heard("metal 120: c e g e c*2 - - c eb g eb c*2", card("Major və minor", "😊 major · 😔 minor", "Lad musiqinin əhvalını dəyişir. Major adətən işıqlı və şən, minor isə qəmli və fikirli səslənir. Dinlə: əvvəl major, sonra minor."))),
		lesson$1("daire", "“Musiqili dairə”", "Rondo dönüb qayıdır", heard(FORMS.ABACA, card("Rondo", "A-B-A-C-A", "Rondo sözü dairə ilə bağlıdır. Əsas hissə hər dəfə geri qayıdır. Dinlə və tanış melodiyanı hər eşidəndə əlini qaldır!")), card("Refren və epizod", "🟣 🟡 🟣 🔵 🟣", "Qayıdan hissəyə refren deyilir, o, ən azı üç dəfə səslənir. Refrenlərin arasındakı fərqli hissələr epizoddur."), card("Dairə oyunu", "🟡 🐰 🟡 🐺 🟡 🐻 🟡", "Dostlarınla dairə qurun. Refren səslənəndə “qoğal” gəzir, epizodlarda növbə ilə dovşan, canavar və ayı oynayır. Qoğal hər dəfə qayıdır, deməli, o, refrendir!")),
		lesson$1("variasiya", "Variasiya", "Eyni melodiya, yeni paltar", heard("metal 130: c c g g a a g*2 f f e e d d c*2", card("Əsas mövzu", "A", "Variasiya əsas mövzu ilə başlayır. Bu, sadə və yadda qalan melodiyadır. Burada qədim fransız xalq mahnısının melodiyası səslənir. Tanıdın?")), heard("metal 260: c d c d g a g a a b a b g*4 f g f g e f e f d e d e c*4", card("Dəyişən mövzu", "A → A₁ → A₂ → A₃", "Variasiya “dəyişiklik” deməkdir. Melodiya tanınır, amma bəzəklənir. Bu dəfə həmin mahnı daha çox və daha xırda səslərlə çalınır.")), heard("nefes 80 p: c c g g ab ab g*2 f f eb eb d d c*2", card("Nə dəyişə bilər?", "melodiya · temp · lad", "Temp, lad, ritm və ya alət dəyişəndə eyni mövzu başqa əhval alır. İndi o, asta və minorda səslənir. Motsart bu mövzuya 12 variasiya yazıb!")))
	],
	"Musiqi təəssüratları": [
		lesson$1("obraz", "Musiqidə müxtəlif obrazlar", "Səslə şəkil çəkmək", card("Musiqi obrazı", "🎶 → 🌧️ 🐻 🎅", "Musiqi sözsüz də nağıl danışa bilər. Dinləyəndə gözümüzün önünə yağış, ayı və ya Şaxta baba gəlir. Bu, musiqi obrazıdır."), heard("kaman 100 f: c2 c2 g2 c2*2 - - - c2 d2 c2*2", card("Bu kimdir?", "🐻", "Aşağı, güclü və asta səslər iri ayını xatırladır. Dinlə və ayı kimi yeri. Bəs sərçəni necə səsləndirərdin? Yuxarı və cəld səslərlə!")), card("Bəstəkarın boyaları", "melodiya · ritm · temp · lad", "Rəssam boya ilə, bəstəkar isə musiqi ifadə vasitələri ilə işləyir. Bunlar melodiya, ritm, temp, dinamika, lad, registr və tembrdir.")),
		lesson$1("bayram", "Bayram ovqatı", "Şən musiqi, şən ürək", heard(TUNES.happy, card("Bayramda musiqi", "🎉 🎶 💃", "Bayramda kimi oxuyur, kimi oynayır, kimi də dinləyir. Belə günlərdə şən, oynaq və ritmik musiqi sevilir. Musiqi əhvalımızı dəyişə bilir.")), withBars(card("Metallofon", "do re mi fa sol lya si do", "Metallofonun metal lövhələrinə çubuqla vururlar. Uzun lövhə aşağı, qısa lövhə yuxarı səs verir. Lövhələrə toxun və özün çal!")), card("Bayram rəqsləri", "💃 🕺", "“Qəşəngi” Azərbaycan xalq rəqsidir. Rəqs edəndə tempə qulaq asırıq: musiqi tezləşirsə, hərəkətimiz də tezləşir.")),
		lesson$1("gozel", "“Gözəl Vətən”", "Melodiyanın yolu", heard("metal 130: c d e f g*2 - g f e d c*2 - e e e e*2", card("Melodik xətt", "↗️ ↘️ ➡️", "Melodiya yol kimidir: yuxarı qalxır, aşağı enir və ya düz gedir. Dinlə: əvvəl qalxır, sonra enir, axırda yerində qalır.")), heard("metal 80: c c*2 - c d*2 - c e*2", card("İnterval", "do, do = 1\ndo, re = 2\ndo, mi = 3", "İki səs arasındakı məsafə intervaldır. Eyni səs prima, qonşu səs sekunda, bir səs ötürəndə isə tersiya alınır.")), withBars(card("İntervalları çal", "🎼 1 · 2 · 3", "İki dəfə “sol” çal: prima. “Fa” və “sol” çal: sekunda. “Sol” və “si” çal: tersiya. Hansı daha çox xoşuna gəldi?"))),
		lesson$1("igid", "“El igidləri ilə tanınar”", "Qəhrəmani mahnılar", card("Qəhrəmani mahnılar", "🛡️ 🎶", "Xalqımız igidləri haqqında çox qədimdən mahnı qoşur. Bu mahnılar cəsarətdən, dostluqdan və Vətən sevgisindən danışır."), card("Aşıq və Koroğlu", "🐎 saz", "Aşıqlar el məclislərində saz çalıb dastan danışırlar. “Koroğlu” dastanının qəhrəmanı özü də saz çalır, Qırat adlı ata minir."), heard("mizrab 110 f: k g3 c*2 g3 c e*2 c e g*2 g c5*2", card("İgid səsi necə olar?", "f · marş · ↗️", "Qəhrəmani musiqi çox vaxt güclü səslənir, ritmi aydındır, melodiyası yuxarı qalxır. Dinləyəndə adam qamətini düzəltmək istəyir.")))
	],
	"Musiqi alətləri": [
		lesson$1("zerb", "Zərb alətləri", "Vur, silkələ, səslənsin!", card("Necə çalınır?", "🥁 🔔", "Zərb alətlərini vuraraq və ya silkələyərək çalırıq. Nağara, qoşanağara, dəf, baraban, zəng və şaxşax belə alətlərdir. Onlar ən qədim alətlərdəndir."), heard("120: k k k k - t t t t", card("Tembr", "🥁 dum · 🔔 zınq", "Dostunu görmədən səsindən tanıyırsan. Alətin də öz səsi var, buna tembr deyilir. Tembr alətin materialından, formasından və necə vurulmasından asılıdır.")), heard("100: k t t t k t t t", card("Dörd vuruş", "↓ bir · ← iki · → üç · ↑ dörd", "Dörd vuruşlu ölçüdə dirijorun əli aşağı, içəri, kənara və yuxarı gedir. Birinci vuruş ən güclüdür. Dinlə və say!"))),
		lesson$1("nefes", "Nəfəs alətləri", "Üfür, oxusun!", card("Necə çalınır?", "🌬️ 🎶", "Nəfəs alətlərini üfürərək çalırıq. Tütək, ney, balaban və zurna milli alətlərimizdir. Fleyta və truba isə başqa xalqlarda yaranıb."), heard("nefes 90: e g a g e d e*2 - g a c5 a g*3", card("Çoban tütəyi", "🐑 🌳 🎶", "Çoban sürünü otaranda tütək çalırdı. Tütəyin deşiklərini barmaqla açıb-bağlayanda səsin yüksəkliyi dəyişir. Kompüterin səsi əsl tütəyə bir az oxşayır.")), heard("nefes 100: c3 e3 c3*2 - c e c*2 - c6 e6 c6*2", card("Üç registr", "aşağı · orta · yuxarı", "Səslər yüksəkliyinə görə üç registrə bölünür. Aşağı registrdə səslər bəm, yuxarıda zil olur. Ayının səsi aşağı, bülbülün səsi yuxarı registrdədir."))),
		lesson$1("simli", "Simli alətlər", "Kaman və mizrab", heard("kaman 80: g3 c eb d c*2 - eb d c d*3", card("Kamanla", "🎻 kamança · skripka", "Kamanı simlərin üstündə sürtəndə uzun, oxuyan səs alınır. Kamança bizim, skripka və kontrabas isə Avropa alətidir.")), heard("mizrab 150: c d eb d c d eb f g*2 f eb d c*2", card("Mizrabla", "🎸 tar · saz · gitara", "Mizrab simə toxunan kiçik lövhəcikdir. Onunla qısa və cingiltili səslər alınır. Tar, saz və gitara belə çalınır.")), heard("kaman 90: c2 g2 c2*2 - - c5 g5 c6*2", card("Böyük və kiçik", "kontrabas bəm · skripka zil", "İri kontrabas aşağı, balaca skripka yuxarı registrdə səslənir. Ona görə kontrabas ayıya, skripka isə quşa daha çox yaraşır."))),
		lesson$1("dartim", "Simli-dartımlı alətlər", "Çəng, qanun və arfa", card("Qədim alətlərimiz", "çəng · qanun", "Çəng və qanun Azərbaycanın qədim alətləridir. Çəngin simlərini barmaqla dartırlar. Qanun masanın və ya dizin üstünə qoyulur və mizrabla çalınır."), card("Arfa", "çəng ↔ arfa", "Arfa Avropa alətidir və çəngə bənzəyir, amma ondan xeyli böyükdür. İfaçı arfanı çiyninə söykəyib iki əli ilə simləri dartır."), heard("mizrab 300 p: c d e g a c5 d5 e5 g5 a5 c6*2 a5 g5 e5 d5 c5 a g e d c*3", card("Təbiətin səsi", "💧 🌊 🍃", "Bu alətlərdə səslər su damlaları kimi axır. Ona görə bəstəkarlar arfa ilə bulağı, yağışı və küləyi təsvir edirlər. Dinlə: su necə qalxıb enir?"))),
		lesson$1("alet", "Musiqi ansamblı", "Birlikdə daha gözəl", card("Ansambl nədir?", "👩‍🎤 🎻 🥁", "Birlikdə çıxış edən musiqiçilər dəstəsinə ansambl deyilir. Bu söz “birgə” deməkdir. Ansamblda hamı bir-birini dinləməlidir."), card("Kimlərdən ibarətdir?", "2 duet · 3 trio · 4 kvartet", "Ansamblda oxuyanlar, çalğıçılar və ya rəqs edənlər ola bilər. İki nəfər duet, üç nəfər trio, dörd nəfər kvartetdir. Muğam üçlüyündə tar, kamança və xanəndə olur."), card("Yallı", "🧍🧍🧍🧍", "Yallı qədim xalq rəqsimizdir. Hamı əl-ələ tutub bir sırada, eyni ritmlə addımlayır. Yallı gedənlər də bir ansambldır."))
	],
	"Kino musiqisi": [
		lesson$1("ezabli", "“Əzablı yollar” filmi", "Musiqi filmə necə kömək edir?", card("Kinoda musiqi", "🎬 + 🎶", "Musiqi filmdəki hadisəni daha təsirli edir. Qorxulu yerdə gərgin, sevincli yerdə şən musiqi səslənir. Bəzən qəhrəmanı musiqisindən tanıyırıq."), card("Filmin hekayəsi", "🍎 🐲 🤴", "Div sehrli almaları oğurlayır. Şah öz oğullarını onları tapmağa göndərir. Məlikməmməd və qardaşları çətin yoldan keçib güclü və xeyirxah olurlar."), heard("nefes 100 f: a3 c d e*2 d e g a*3", card("Tofiq Quliyev", "↗️ f 🎼", "Filmin musiqisini Tofiq Quliyev yazıb. O, çoxlu kinofilmə mahnı bəstələyib. Yola çıxan qəhrəmanlara yuxarı qalxan, güclü melodiya yaraşır. Dinlə: belə melodiyanı biz də düzəltdik."))),
		lesson$1("qerib", "“Qərib cinlər diyarında” filmi", "Vətən hər şeydən əzizdir", card("Filmin hekayəsi", "🏠 → 👺 → 🏠", "Qərib adlı gənc varlanmaq istəyir və cinlərin sarayına düşür. Orada başa düşür ki, Vətəndən əziz yer yoxdur. Axırda evinə qayıdır."), card("Arif Məlikov", "🎼 🎬", "Filmin musiqisini Arif Məlikov yazıb. O, həm də “Məhəbbət əfsanəsi” baletinin müəllifidir. Bu balet çox ölkədə göstərilib."), heard("nefes 110 p: c d e c - - - e f g e", card("Piano və forte", "p 🤫 → f 📣", "Eyni melodiya astadan səslənəndə sirli, güclü səslənəndə cəsarətli olur. Filmdə səsin gücü dəyişəndə biz də həyəcanlanırıq. Bu melodiya piano çalınır, sən onu forte oxu!"))),
		lesson$1("xalat", "“Sehrli xalat” filmi", "Musiqi ilə kosmosa", card("Filmin hekayəsi", "🧙 🚀 🏰", "Uşaqların bayramına bir sehrbaz gəlir və onlara sehrli xalat verir. Xalatın köməyi ilə uşaqlar keçmişə və gələcəyə səyahət edirlər."), heard("metal 240: c5 c5 - g5 g5 - c5 c5 - g5 g5 - e5 g5 c6*4", card("Kosmosun səsi", "🚀 ⭐ bip-bip", "Kosmosu heç kim eşitmir, amma musiqi onu təsəvvür etməyə kömək edir. Yuxarı, cingiltili və təkrarlanan səslər peykin siqnalına oxşayır.")), card("Oxşar və fərqli", "film ⭐ mahnı", "Filmin musiqisini Arif Məlikov, “Bip-bipin nəğməsi” mahnısını isə Fikrət Əmirov yazıb. Hər ikisində kosmos var, amma mahnıda sözlər də kömək edir.")),
		lesson$1("qala", "“Bir qalanın sirri” filmi", "Xeyir şərə qalib gəlir", card("Filmin hekayəsi", "🏰 💧", "Qəddar hökmdar Simnar xalqın torpağını və suyunu əlindən alıb. Bilikli Eldostu, Elşən və Mətanət birləşir və pisliyə qalib gəlirlər."), card("Rauf Hacıyev", "🎼 🎬", "Filmin musiqisini Rauf Hacıyev yazıb. Onun “Azərbaycanım” mahnısını birinci bölmədən tanıyırsan."), heard("kaman 200 f: k a2 a2 t a2 c3 k a2 a2 t d3 c3 k a2 a2 t e3 e3*2", card("Döyüş səhnəsi", "tez · f · 🥁", "Döyüşü göstərmək üçün temp sürətlənir, səs güclənir, zərblər çoxalır. Lad çox vaxt minor olur. Dinlə: ürəyin tez döyünür?")))
	],
	"Konsert zalında": [
		lesson$1("sevimli", "Sevimli Vətən", "Konsertə gedirik", card("Konsert nömrələri", "🎤 → 💃 → 🎻", "Konsertdə hər çıxış bir nömrədir. Mahnı, rəqs və çalğı bir-birinin ardınca səslənir, ona görə darıxmırsan."), card("Zalda özümüzü necə aparırıq?", "📵 🤫 👏", "Vaxtında gəlirik, telefonu səssiz edirik, sakit dinləyirik. Nömrə bitəndə isə əl çalırıq. Bu, ifaçıya “sağ ol” deməkdir."), withBars(card("Öz nömrəni hazırla", "do mi sol mi", "Metallofonda “do, mi, sol, mi” çal. Sonra başqa sıra tap. Bəyəndiyin melodiyanı yadda saxla, bu, sənin konsert nömrən olsun!"))),
		lesson$1("afisa", "Afişa", "Konsertin elanı", card("Afişa nədir?", "🎫 📅 📍", "Afişa konsert haqqında elandır. Onu konsertdən bir neçə gün əvvəl asırlar ki, hamı xəbər tutsun. Parlaq şəkil və iri yazı diqqəti çəkir."), card("Nə yazılır?", "ad · vaxt · yer · ifaçılar", "Afişada konsertin adı, günü, saatı, yeri, ifaçılar və repertuar göstərilir. Repertuar ifa olunacaq əsərlərin siyahısıdır."), heard("nefes 110: c d e*2 e f g*2 - g e c*2", card("İkisəsli oxuma", "1-ci səs + 2-ci səs", "İki dəstə eyni vaxtda fərqli səslər oxuyur: biri mahnını, o biri “la-la”nı. Melodiyanı dinlə, sən “la-la” oxu, bax, ikisəsli alındı!"))),
		lesson$1("hazirliq", "Konsertə hazırlıq", "Məşq edən bacarır", card("Repetisiya", "🔁 🎶", "Konsertdən əvvəlki məşqə repetisiya deyilir. Musiqiçilər əsəri dəfələrlə təkrar edirlər. Səhv etmək burada olar, çünki məşq bunun üçündür!"), card("Düzgün oxuyaq", "🧍 👃 😮", "Qamətini düz tut. Nəfəsi burnunla al, ağzınla yavaş-yavaş ver. Sözləri aydın de və mahnını hisslə oxu."), card("Dostuna kömək et", "👍 → 💡", "Dostunun çıxışına baxanda əvvəlcə nəyi yaxşı etdiyini de. Sonra nəyi daha yaxşı edə biləcəyini mehribanlıqla söylə.")),
		lesson$1("konsert", "Bayram konserti", "Səhnə sənindir!", card("Proqram", "1 🎤 · 2 💃 · 3 🎤 · 4 💃", "Mahnı və rəqs növbələşəndə konsert maraqlı olur. Nömrələri aparıcı elan edir. Son nömrə çox vaxt ən şən nömrə olur."), heard(FORMS.ABACA.replace("170", "190"), card("Hərə öz işində", "🎤 🥁 🎻 💃", "Kimi oxuyur, kimi çalır, kimi oynayır, kimi də dekorasiya düzəldir. Bir nəfər çatmasa, konsert yarımçıq qalar. Komanda belə olur!")), card("Həyəcanlısan?", "😟 → 😊", "Səhnəyə çıxanda böyük musiqiçilər də həyəcanlanır. Dərin nəfəs al, dostuna gülümsə və başla. Kiçik səhvdə dayanma, davam et!"))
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
// src/content/grade-3/languages.ts
var azdili = {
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
var riyaziyyat = {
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
var mentiq = {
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
	heyat: LIFE,
	informatika: TECH,
	ingilis: ENGLISH,
	musiqi: MUSIC,
	incesenet: ART,
	texnologiya: CRAFT
};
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
].map((s) => byBook(s, MORE[s.id]));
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
				n(`${k} dost birlikdə həyətdə ağac əkdi. Hərəsi ${each} ağac əkdi. Cəmi neçə ağac oldu?`, k * each, `${k} × ${each} = ${k * each}. Birlikdə nə qədər iş görmək olar!`, { v: "🌳" }),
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
				n(`Aysel dişlərini gündə 2 dəfə fırçalayır. ${days} gündə neçə dəfə fırçalayar?`, 2 * days, `2 × ${days} = ${2 * days}.`, { v: "🦷" }),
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
				n(`${days} sutka neçə saatdır?`, 24 * days, `24 × ${days} = ${24 * days}.`, { v: "⏰" }),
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
				n(`Hər həftə ${save} manat yığırsan. ${weeks} həftəyə neçə manatın olar?`, save * weeks, `${save} × ${weeks} = ${save * weeks} manat.`, { v: "💰" }),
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
	return n(`Naxışın bir sırasında ${a} ilmə var. ${b} belə sırada neçə ilmə olar?`, a * b, `${a} × ${b} = ${a * b}.`, { v: "🧶" });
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
			b.n("4 bağın hər birini yarı böldük. Neçə ayaq alındı?", 8, "4 × 2 = 8.", {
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
				n(`${k} səkkizayaqlı ilbiz düzəldirik. Neçə ayaq lazımdır?`, k * 8, `${k} × 8 = ${k * 8}.`),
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
				n(`Bir çiçəyə 6 ilgək lazımdır. ${k} çiçəyə neçə ilgək lazımdır?`, k * 6, `${k} × 6 = ${k * 6}.`, {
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
				n(`${k} qar dənəciyinin cəmi neçə guşəsi var?`, k * 6, `${k} × 6 = ${k * 6}.`, { v: "❄️".repeat(k) })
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
				n(`${k} dairənin hər birini yarı kəsdik. Neçə yarımdairə alındı?`, k * 2, `${k} × 2 = ${k * 2}.`, {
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
				c(`Bağı ${a} hissəyə doğradıq. ${b} belə bağdan neçə kürəcik alınar?`, a * b, [a * b + a, a * b - b], `${b} × ${a} = ${a * b}.`, { v: "🟣" }),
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
				n(`Bir lələyə ${a} muncuq lazımdır. ${b} lələyə neçə muncuq lazımdır?`, a * b, `${b} × ${a} = ${a * b}.`),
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
				n(`Hər çöpün 2 pambıq ucu var. ${k} çöpdən neçə pambıq uc alınar?`, k * 2, `${k} × 2 = ${k * 2}.`),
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
				n(`${k} ayı balası üçün neçə pəncə kəsməliyik?`, k * 4, `${k} × 4 = ${k * 4}.`, { v: "🧸" }),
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
				n("1, 2, 4, 8, ... Növbəti ədəd hansıdır?", 16, "Hər ədəd əvvəlkindən 2 dəfə böyükdür: 8 × 2 = 16."),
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
				n(`“${k} dəfə təkrar et: ${s} addım irəli.” Robot cəmi neçə addım atdı?`, k * s, `${k} × ${s} = ${k * s}.`, { v: "🤖 🔁" }),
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
				n("“3 dəfə təkrar et: 1 alma və 1 armud götür.” Cəmi neçə meyvə götürdün?", 6, "Hər dəfə 2 meyvə: 3 × 2 = 6.", { v: "🍎 🍐" })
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
				n(`${a} × ${b} = ${a * b} cavabını MS ilə saxladın. Sonra ${d} × ${e} tapıb MR ilə saxlanan ədədi əlavə etdin. Nəticə neçədir?`, a * b + d * e, `${a * b} + ${d * e} = ${a * b + d * e}.`, { v: "🧮" }),
				c("4 × 2 hesablamaq üçün hansı düymələri basırıq?", "4 * 2 =", ["4 + 2 =", "= 4 2 *"], "Ədəd, əməl, ədəd, bərabərdir.")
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
	...LIFE_QUESTIONS,
	...TECH_QUESTIONS,
	...ENGLISH_QUESTIONS,
	...MUSIC_QUESTIONS,
	...ART_QUESTIONS,
	...CRAFT_QUESTIONS,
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
			], "Hər addım öz yerində olmalıdır.", { v: "🦷" }),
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
