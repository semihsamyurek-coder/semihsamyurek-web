// Istılahat Veri Tabanı
const termsData = [
    {
        id: "adalet",
        term: "Adâlet",
        root: "ع - د - ل (‘-d-l)",
        category: "Hukuk / Ahlâk",
        summary: "Her hak sahibine hakkını eksiksiz vermek, her şeyi lâyık olduğu mevkiye koymak; idarede ve hükümde tarafgirlikten uzak mutlak hakkaniyet iradesidir.",
        lugat: "Arapça ‘-d-l (عدل) kökünden gelir. Lügatte bir şeyi dengeli kılmak, eşit tutmak, doğru ve dürüst davranmak, haktan ve istikametten sapmamak mânâsındadır. Karşıtı cevr ve zulümdür. Nasslarda adâlet mânâsını pekiştiren diğer temel lafız ise kıst (hakkı tam vermek, paylaştırmada ve tartıda dürüst olmak) kavramıdır.",
        istilah: `Her hak sahibine hakkını eksiksiz vermek, her şeyi lâyık olduğu ve bulunması gereken mevkiye koymaktır. Hukukta, idarede ve ahlâkta tarafgirlikten, heva ve hevesten uzak durarak mutlak hakkaniyetle hükmetme iradesidir.\n\nAdâlet; nizamın, mülkün ve fütûhâtın ruhudur. Kılıcın ve fethin meşruiyetini muhafaza eden, tebaayı bir arada tutan ve devleti ayakta tutan asıl zemin adâletin icrasıdır. Nitekim İslâm siyaset tefekküründe devletin bekâsı imandan ziyade adâlete raptedilmiş; "Mülk küfür ile pâyidâr olur, lâkin zulüm ile pâyidâr olmaz" esası benimsenmiştir. Ferdî sahada ise nefsin ifrat ve tefrit uçlarından sıyrılarak itidal ve istikamet dairesinde kalması ahlâkıdır.`,
        quran: [
            {
                title: "Mutlak Emir ve Takvâya Yakınlık",
                verse: "«Ey iman edenler! Allah için hakkı ayakta tutan, adâletle şahitlik eden kimseler olun. Bir topluluğa olan kininiz, sizi adâletten ayrılmaya sevk etmesin. Adâletli olun; bu, takvâya daha yakındır...» (el-Mâide 5/8)",
                desc: "Bu hitap; adâletin zeminini hislerden, şahsî husumetlerden ve siyasî öfkelerden tamamen tenzih eder; düşmana karşı dahi olsa adaletten milim sapmamayı imanın ve takvânın şartı kılar."
            },
            {
                title: "Emanet ve Hüküm Nizâmı",
                verse: "«Şüphesiz Allah, emânetleri ehline vermenizi ve insanlar arasında hükmettiğiniz zaman adâletle hükmetmenizi emreder...» (en-Nisâ 4/58)",
                desc: "İdarenin, hâkimiyetin ve liyakatin temelini çizen bu âyet-i kerîme; hüküm verme yetkisini keyfî tasarruflardan çıkarıp nesep, makam ve nüfuz farkı gözetmeksizin doğrudan doğruya adâlet emrine bağlar."
            },
            {
                title: "Kâinat Nizamı ve Mizan (Kıst)",
                verse: "«Göğü yükseltti ve mizanı (ölçü ve adâleti) koydu. Sakın tartıda taşkınlık edip ölçüyü bozmayın.» (er-Rahmân 55/7-8)",
                desc: "Adâletin sırf beşerî bir uzlaşma değil, bizzat kâinatın hilkatindeki denge (mizan) ile irtibatlı olduğunu; teraziyi ve hakkı bozmanın hilkate isyan sayıldığını vazeder."
            }
        ],
        sunnah: [
            {
                title: "İmtiyazı Reddeden Mutlak Eşitlik",
                hadith: "«Sizden öncekiler, içlerinden soylu biri suç işlediğinde onu bırakır; zayıf ve kimsesiz biri suç işlediğinde ise ona cezayı tatbik ederlerdi de bu yüzden helâk oldular. Allah’a yemin ederim ki, Muhammed’in kızı Fâtıma dahi hırsızlık etseydi, muhakkak onun da elini keserdim!» (Buhârî, Hudûd, 12; Müslim, Hudûd, 8)",
                desc: "Resûlullah (s.a.v.), şefaat ve imtiyaz talebini reddederek adâlette soy, nesep ve mevki ayrımının olamayacağını kat'î surette vazetmiştir."
            },
            {
                title: "Âdil İdarecinin Mertebesi",
                hadith: "«Kıyamet gününde hiçbir gölgenin bulunmadığı o dehşetli günde, Allah’ın arşının gölgesinde gölgelenecek yedi sınıf insandan ilki, âdil devlet reisi (imâm-ı âdil)dir.» (Buhârî, Ezân, 36; Müslim, Zekât, 91)",
                desc: "Adâletle hükmetmenin, kamu hakkını ve halkın hukukunu gözetmenin mükâfatı bu Nebevî müjdeyle tescil olunmuştur."
            }
        ],
        fikir: [
            {
                author: "Âşık Veysel Şatıroğlu",
                quote: "İnsanlık kahretmiş sizden kaçıyor\nNefret kapıları size açıyor\nVicdan sizden çok uzaktan uçuyor\nZulüm var adalet nerd’olur gider\nSanki din adamı o alçak papaz\nBeladır dünyaya parmağı durmaz\nTürkler haksız yere adam öldürmez\nBirgün Makarios mort olur gider",
                comment: "Türkün savaş ve nizam ahlâkında haksız yere kan dökmeme ilkesini doğrudan adâlet ve vicdan mefhumuna bağlar."
            },
            {
                author: "Âşık Ruhsatî",
                quote: "Adalet kalmadı hep zulüm doldu\nGeçti şu baharın gülleri soldu\nDünyanın gidişi acayip oldu\nKoyun belli değil kurt belli değil",
                comment: "Halk irfanında adâletin zeval bulduğu vasatın, kurdun koyuna karıştığı bir anarşi ve zulüm düzeni olarak idrak edildiğini gösterir."
            },
            {
                author: "İsmet Özel (Sebeb-i Telif)",
                quote: "Yasa mı? Kimin için? Neyi berkitir yasa?\nİster gözünü oğuştur, istersen tetiği çek\nidam mangasındasın içinde yasa varsa.\nGirmem, girmedim mangalara\nYer etmedi adalet duygusu\niçimde benim\nçünkü ben\nömrümce adle boyun eğdim.",
                comment: "Pozitif hukukun ve modern 'yasa' mekanizmasının yapay adâlet duygusuna karşı, mutlak hakikat olan 'adl'e boyun eğmeyi esas alan kurucu bir tavırdır."
            }
        ]
    },
    {
        id: "akil",
        term: "Akıl",
        root: "ع - ق - ل (‘-k-l)",
        category: "İdrak / İtikad",
        summary: "İnsanı ilâhî hitaba muhatap ve mükellef kılan, nassa râm olmaya memur, hakkı bâtıldan ve hevesten ayıran fıtrî idrak nûrudur.",
        lugat: "Arapça ‘-k-l (عقل) kökünden gelir. Lügatte bağlamak, zaptetmek, men ve muhafaza etmek, nefsin hevasına sed çekmek demektir. Devenin kaçmasını önleyen bacak kösteğine ‘ıkâl tesmiye edilmesi bu mânâdandır. İnsandaki bu melekeye akıl denilmesi, sahibini hilkate aykırı taşkınlıklardan, cehaletten ve helâkten alıkoyması sebebiyledir.",
        istilah: `İnsanı ilâhî hitaba muhatap ve mükellef kılan, hakkı bâtıldan ayıran fıtrî idrak nûrudur.\n\nAydınlanma ve pozitivizmin aklı vahiyden kopararak hesapçı, faydacı ve maddeyi sömürme vasıtası kılan rasyonalizmine mukabil İslâm tefekküründe akıl; kalple irtibatlı, nassa râm olmaya ve haddini bilmeye memur bir idraktir. Kendi başına değer ve din ihdas eden müstakil bir ilâh değil; Cenâb-ı Hakk’ın afak ve enfüsteki delillerini fehmederek insanı tevhide, takvâya ve ubûdiyyete sevk eden vasıtadır.`,
        quran: [
            {
                title: "Âyetleri Kavrama ve Hevayı Dizginleme",
                verse: "«Şüphesiz yerde yürüyen canlıların Allah katında en kötüsü, akıllarını kullanmayan (lâ ya‘kılûn) o sağırlar ve dilsizlerdir.» (el-Enfâl 8/22)",
                desc: "Bu hitap; aklı salt biyolojik bir zekâ olmaktan çıkarıp hakikati işitme, ikrar etme ve bâtıldan sakınma faaliyeti olarak tanzim eder."
            },
            {
                title: "Âkıbeti İdrak Etme ve Hevesten Kurtulma",
                verse: "«Dünya hayatı bir oyun ve eğlenceden başka bir şey değildir. Âhiret yurdu ise takvâ sahipleri için elbette daha hayırlıdır. Hâlâ akletmez misiniz (efelâ ta‘kılûn)?» (el-En‘âm 6/32)",
                desc: "Aklın asıl vazifesinin, fâni olanın cazibesine aldanmayıp ebedî olanı kavramak ve tercihlerini buna göre tartmak olduğu beyan edilir."
            }
        ],
        sunnah: [
            {
                title: "Teklifin ve Sorumluluğun Şartı",
                hadith: "«Üç kişiden kalem kaldırılmıştır: Uyanıncaya kadar uyuyandan, bülûğa erinceye kadar çocuktan ve aklı başına gelinceye (iyileşinceye) kadar deliden.» (Ebû Dâvûd, Hudûd, 17; Tirmizî, Hudûd, 1)",
                desc: "Bu nebevî hüküm; şer'î mükellefiyetin, cezanın ve ahlâkî mesuliyetin yegâne zeminini akıl sıhhati olarak vazetmiştir."
            },
            {
                title: "Aklın Bağlama ve Tedbir Mahiyeti",
                hadith: "Resûlullah (s.a.v.), aklın kök mânâsındaki zaptetme hakikatini devesini salan bedevîye hitabında bizzat aynı fiille beyan buyurmuştur: «İ‘kılhâ ve tevekkel (Onu bağla, sonra tevekkül et).» (Tirmizî, Kıyâme, 60)",
                desc: "Tedbiri ve sebebi yerine getirmenin bizzat aklın mahiyetinden neşet ettiği Nebevî lisanla teyit edilmiştir."
            }
        ],
        fikir: [
            {
                author: "İsmet Özel (John Maynard Keynes’ten Nefretimin Yirmi Sebebi)",
                quote: "Gönlümüzdü nasıl olsa altın balıkların yüzdükleri göller\nNe olsa bunca turna başımızın üstünden uçtu\nPourtant, ömrümüz heder olmasın diye uğraşırken akıldan\nHeder olmayıp da ne olur ömür sorusu kaçtı\nSöz edilmedi soycak haçın üstüne aç doğuşumuzdan\nUnuttuk çiviyi avucumuza hangi sarıklılar çaktı.",
                comment: "Modern iktisadî aklın insanı kâr-zarar ve dünyevî emniyet hesaplarına hapsederek 'ömrü heder etmeme' telaşına düşürdüğünü, fakat insanı asıl varoluş gayesinden ('heder olmayıp da ne olur ömür?' sualinden) kopardığını ve ferdi kendi celladına dahi körleştiren bir zihnî teslimiyete sürüklediğini ihtar eder."
            },
            {
                author: "İsmet Özel (Savaş Bitti)",
                quote: "yemek buldun mu ye dayak buldun mu kaç\nbiyos derlerse hayat logos derlerse akıl\nbunları sular seller gibi bilmeyi marifet sanma sakın\nmarifet aklın ne kadarı hayatın dahilinde\nbunu bilmek\nyahut keşfetmek hayatın\nhangi kısmı dolduruş ne kadarı akıldır\nhasılı neye olursa olsun akıl yormak\naklı takatten düşürmeye ister istemez varır\nhalbuki insanların çoğu cehennemlik\nyani dinç akıllıdır",
                comment: "Pozitivist terminolojiye ('biyos' ve 'logos') hapsolmuş bilgiciliği reddederek, aklı hakikat ve varoluş sancısından tecrit edip dünyevî çarkın içinde kurnazca ve diri tutan o hesâbî aklın insanı felâkete ('cehennemlik' olmaya) sevk eden kofluğunu beyan eder."
            },
            {
                author: "Gevherî",
                quote: "Gevherî bu nazma kâmil bakınca\nBilür ehli mâh-ı Sîni yakınca\nBâb-ı Humâyun’a tuğlar çıkınca\nAdûların aklı perîşan oldu",
                comment: "Klasik Türk nizam ve gazâ telakkisinde devletin celâdeti ve tuğların dikilişi karşısında düşmanın (adûnun) kibrini ve kurduğu bütün hesâbî düzeni dağıtan dehşeti ortaya koyar."
            }
        ]
    },
    {
        id: "beser",
        term: "Beşer",
        root: "ب - ش - ر (b-ş-r)",
        category: "Hilkat / Varlık",
        summary: "İnsanın maddî, biyolojik, cismanî ve ten planındaki varlığı; zaaf, ecel ve ihtiyaç gibi toprağa bağlı tabiî vasıflarının mecmuudur.",
        lugat: "Arapça b-ş-r (بشر) kökünden gelir. Beşere (deri, ten) kelimesinin çoğuludur; hususiyle insan cildinin dış yüzeyini, görünen kabuğunu ifade eder. İnsana bu kökten hareketle beşer denilmesi, hayvanlar gibi yün, kıl veya tüyle kaplı olmayıp derisinin doğrudan görünür ve dış tesirlere açık bulunmasındandır. Müjde ve sevinç haberine bişâret denmesi de sevinç halinin insanın yüz derisine ve simasına aksedip rengini tebdil eylemesindendir.",
        istilah: `İnsanın maddî, biyolojik, cismanî ve ten planındaki varlığı; yeme, içme, uyuma, zevceye meyil, zaaf ve ecel gibi toprağa bağlı tabiî vasıflarının mecmuudur.\n\nKur'ân-ı Kerîm'de insanın doğrudan çamurdan, topraktan ve nutfeden halk ediliş safhası anlatılırken bilhassa beşer lafzı tercih olunur. Zira beşer, varlığın ham maddesi ve cismanî alt yapısıdır; insanın kemâle ermesi ise bu biyolojik kabuğun ilâhî vahiy, akıl ve ruh ile yoğrulup ahlâkî mesuliyet yüklenmesiyle mümkündür. Kulun vazifesi; beşerî zaaflar ve süflî iştihalar dairesinde çakılıp kalmak değil, fıtrata nefhedilen ruhu işleterek hilkatin gayesi olan "insan-ı kâmil" rütbesine ermektir.`,
        quran: [
            {
                title: "Topraktan Çıkan Cismanî Varlık",
                verse: "«Sizi bir topraktan yaratması, sonra da sizin birer beşer (beşerun) olarak yeryüzüne yayılmanız O’nun delillerindendir.» (er-Rûm 30/20)",
                desc: "Âyet-i kerîme; beşer mefhumunu doğrudan doğruya toprağa rapteder; insanın yeryüzündeki fizikî mevcudiyetini ve çoğalmasını ilâhî kudretin bir âyeti olarak tanzim eder."
            },
            {
                title: "Çamurdan Beşere, Ruhtan İnsana İntikal",
                verse: "«Hani Rabbin meleklere demişti ki: 'Ben çamurdan bir beşer (beşerâ) yaratmaktayım. Onu tesviye edip (şekillendirip) içine ruhumdan üflediğim zaman, derhal ona secdeye kapanın!'» (Sâd 38/71-72)",
                desc: "Bu hitap; beşerin topraktan yoğrulan maddî ceset safhası olduğunu, ancak ilâhî ruhun nefhedilmesi ve hilkatin tesviyesiyle meleklerin secde edeceği bir hilkat şerefine kavuştuğunu beyan eder."
            },
            {
                title: "Peygamberlerin Cismanî Vasfı",
                verse: "«...De ki: Ben de ancak sizin gibi bir beşerim (beşerun mislüküm); şu var ki bana ilâhınızın bir tek ilâh olduğu vahyolunuyor...» (el-Kehf 18/110)",
                desc: "Peygamberlerin melek değil, acıkan, evlenen, yorulan ve vefat eden beşerî bir bedene sahip oldukları; fakat vahiy ve nübüvvet ile beşeriyetin fevkinde bir irşad makamına erdikleri bildirilir."
            }
        ],
        sunnah: [
            {
                title: "Beşeriyet Zaafı ve Unutma",
                hadith: "Resûlullah (s.a.v.), namazda sehiv vuku bulduğunda beşerî vasfını ashâbına şöyle beyan buyurmuştur: «Ben de ancak sizin gibi bir beşerim; sizin unuttuğunuz gibi ben de unuturum. Unuttuğum zaman bana hatırlatın.» (Buhârî, Salât, 31; Müslim, Mesâcid, 89)",
                desc: "Bu hadis-i şerif; peygamberlik ismetine halel gelmeksizin bedenin ve beşerî fıtratın getirdiği zaafların tabiiyetini vazeder."
            },
            {
                title: "Hükümde Zâhire Bakma ve Beşerî İdrak",
                hadith: "«Ben ancak bir beşerim. Sizler bana dâvâlarınızı getiriyorsunuz. Olabilir ki biriniz delilini diğerinden daha tesirli anlatır da ben de dinlediğime göre onun lehine hüküm veririm...» (Buhârî, Mezâlim, 16; Müslim, Akdiye, 4)",
                desc: "Mahkeme ve idarede zâhire göre hükmedildiğini, gaybı bilmenin beşeriyet sınırlarını aştığını ortaya koyar."
            }
        ],
        fikir: [
            {
                author: "Ahmet Hâşim (O Belde)",
                quote: "Sana yalnız bir ince tâze kadın\nBana yalnızca eski bir budala\nDiyen bugünkü beşer,\nBu sefîl iştihâ, bu kirli nazar,\nBulamaz sende, bende bir ma’nâ,",
                comment: "Varlığı ve insanı kalbî, ruhî ve estetik derinliğinden soyutlayıp tenin kabuğuna, maddî menfaate ve süflî iştihalara hapseden sığ idraki \"beşer\" lafzıyla teşhir eder."
            },
            {
                author: "Metin Eloğlu (Lokman Hekimin Sev Dediği)",
                quote: "bu yürek seni seveceğini biliyordu herhalde\nbu kafa seni kuracağını seziyordu hanidir\nbire bin veren buğday\nelmadaki mayhoşluk\nhukuku beşer\ncincinli hamam\nçizmeli kedi\nsanki elleriyle komuşlar gibi\nikimizden bir işmar",
                comment: "Tanzimat'tan bu yana dile ve cemiyete yerleşen \"hukuk-ı beşer\" (insan hakları) terkibinin halkın gündelik, somut ve fıtrî hayat unsurları arasındaki yerini sergiler."
            },
            {
                author: "Cahit Zarifoğlu (Büyük Hayat)",
                quote: "Tepeler arasına\nDemet demet iniyor çehreler\nAp ak yüzler kavisli kaşlar\nKalın dudakları beşerin\nÖpülen bir rüya katıyor içine",
                comment: "İnsanın çehresindeki, tenindeki ve uzuvlarındaki cismanî çizgileri doğrudan beşeriyetin maddî varlığı üzerinden şiire taşır."
            }
        ]
    },
{
        id: "cehalet",
        term: "Cehâlet",
        root: "ج - ه - ل (c-h-l)",
        category: "Ahlâk / İtikad",
        summary: "Hakkı ve haddi bilmeme, ilâhî hakikatlere karşı duygularının ve nefsinin esiri olarak vakar ve hilmden uzaklaşma, fevrîlikle davranma halidir.",
        lugat: "Arapça c-h-l (جهل) kökünden gelir. Lügatte bilmemek, ilimden mahrum olmak, hafifmeşrep davranmak, hiddet ve öfkeyle haddi aşmak, vakar ve hilmin zıddına pervasızlaşmak mânâsındadır. Kur'ân-ı Kerîm'de bu kökten türeyen kelimeler yirmi dört yerde zikredilir. Mübalağa kalıbı olan cehûl; hilkatindeki zayıflık ve nefsin hevası sebebiyle haddini bilmeyen, cehalette taşkınlık eden demektir. Türkçede câhil; bilgisiz, tecrübesiz, ham ve edep dairesinden uzak kimseyi ifade eder.",
        istilah: `Hakkı ve haddi bilmeme, ilâhî hakikatlere karşı duygularının ve nefsinin esiri olarak fevrîlikle davranma halidir.\n\nCehalet; zihinde malumat eksikliğinden ibaret kuru bir enformasyon noksanlığı değildir. Hakiki cehalet; haddini bilmemek, fıtratı ve eceli unutarak dünyaya kazık çakacakmışçasına hesaba dalmak, nassın terazisinden koparak kibre ve taşkınlığa kapılmaktır. Beşeri insan kılan unsur kuru enformasyon biriktirmek değil; ilmi hilm, edep ve vakarla yoğurup amele dönüştürmektir. Nitekim câhillerin sataşması karşısında Rahmân’ın has kullarının gösterdiği tavır; hislerle kavgaya tutuşmak değil, akl-ı selim ve vakarla "selâm" deyip kötülüğü iyilikle savmaktır.`,
        quran: [
            {
                title: "Câhillerin Sataşmasına Karşı Vakar ve Selâm",
                verse: "«Rahmân'ın kulları, yeryüzünde vakar ve tevazu ile yürürler. Câhiller kendilerine laf atıp sataştıkları zaman, 'Selâm!' derler.» (el-Furkân 25/63)",
                desc: "Bu hitaptaki 'selâm'; vakarı muhafaza ederek seviyesiz münakaşadan ve kötülükten uzaklaşma, fitneye bulaşmama iradesidir. Rahmân'ın has kulları vaktini ve izzetini haddini bilmezlerin hevasına harcamaz."
            },
            {
                title: "Kötülüğü İyilikle Savmak ve Sabır",
                verse: "«İşte onlara, sabretmelerinden ötürü mükâfatları iki defa verilecektir. Bunlar kötülüğü iyilikle savarlar, kendilerine verdiğimiz rızıktan da Allah rızası için infak ederler.» (el-Kasas 28/54)",
                desc: "Cehaletin kabalığına ve taşkınlığına karşı müminin tavrı; nefsanî intikam hırsı gütmek değil, sabırla kötülüğü bertaraf etmektir."
            },
            {
                title: "Öfkeyi Yutmak ve İhsan Ahlâkı",
                verse: "«O müttakîler ki bollukta ve darlıkta infak ederler, öfkelerini yutarlar ve insanların kusurlarını affederler. Allah da muhsinleri sever.» (Âl-i İmrân 3/134)",
                desc: "Cehlin getirdiği kör hiddet ve taşkınlığa mukabil; öfkeyi boğmak, af ile muamele etmek takvânın ve hilmin esasıdır."
            }
        ],
        sunnah: [
            {
                title: "Cehaletten ve Cehil Yapılmasından Sığınma",
                hadith: "Resûlullah (s.a.v.), evinden her çıkışında haddi aşmaktan ve cehalete muhatap olmaktan Cenâb-ı Hakk'a şöyle iltica buyurmuştur: «Allah’ın adıyla, Allah’a tevekkül ettim... Allahım! Sapmaktan yahut saptırılmaktan, ayağımın kaymasından yahut kaydırılmasından, zulmetmekten yahut zulme uğramaktan, cehâlet etmekten (cahillik yapıp haddi aşmaktan) yahut bana karşı cehâlet edilmesinden (bana cahilce davranılmasından) sana sığınırım.» (Ebû Dâvûd, Edeb, 112; Tirmizî, Daavât, 34)",
                desc: "Nebevî iltica; cehaleti hem başkasına taşkınlık yapma tehlikesi hem de muhatabın nobranlığına maruz kalma zaafı olarak tanımlar."
            },
            {
                title: "Oruçlunun Câhile Karşı Vakarı",
                hadith: "«Biriniz oruçlu olduğu gün kötü söz söylemesin, bağırıp çağırmasın, câhillik yapmasın (fe-lâ yechel). Şayet biri kendisine söver yahut sataşırsa, 'Ben oruçluyum' desin.» (Buhârî, Savm, 9; Müslim, Sıyâm, 163)",
                desc: "İbadet ve takvâ şuurunun; câhilâne sürtüşmelere girmemek, nefsi cehaletin hırçınlığından tenzih etmek olduğu vazolunur."
            }
        ],
        fikir: [
            {
                author: "Yunus Emre",
                quote: "Eger güher isterisen hıdmet eyle ‘âriflere\nCâhil bin söz söylerise ma’nîde miskâl olmaya",
                comment: "Câhilin söylediği bin lakırdının hakikat terazisinde tek bir miskal dahi kıymet taşımadığını, asıl cevherin irfan ehline hizmetle bulunacağını beyan eder."
            },
            {
                author: "Yunus Emre",
                quote: "Danışmanun câhili onamaz dervîşleri\nDervîşile danışman yavlak arışgan olur",
                comment: "Aşktan ve mânevî tecrübeden nasipsiz ilim taslayanın dervişe şifa olamayacağını; hamlığın ve iddiacılığın kavgadan başka netice vermeyeceğini bildirir."
            },
            {
                author: "Yunus Emre",
                quote: "Câhildür ma‘nîden almaz oturur karârı gelmez\nÖlecegini hîç sanmaz yüz bin yıllık teşvîş ider",
                comment: "Câhilin fıtrî mânâdan hisse alamayışını, ölüm gerçeğini unutup dünyada ebedî kalacakmış gibi yüz bin yıllık hırs ve teşviş içinde çırpınışını teşhir eder."
            },
            {
                author: "Yunus Emre",
                quote: "Bî-çâre Yûnus’un altûn sözini\nCâhile söylemen kızıl pûl eyler",
                comment: "Hakikat sözünün kıymetini bilmeyen câhile sır verilmemesi gerektiğini, zira o idraksizliğin altın değerindeki kelâmı bakır pula çevireceğini ihtar eder."
            },
            {
                author: "Yunus Emre",
                quote: "Dünyâya gelen göçer bir bir şerbetin içer\nBu bir köpridür geçer câhiller anı bilmez",
                comment: "Dünyanın âhirete açılan fâni bir köprü olduğunu ve her canlının eceli tadacağını idrak edememenin doğrudan câhillik olduğunu ortaya koyar."
            },
            {
                author: "Yunus Emre",
                quote: "Hep gafletile gâfil gafleti n’ider ‘âkil\nBin söylesen key câhil ‘irfân yolına girmez",
                comment: "Akıl sahibinin gafletten sakındığını, lakin bin nasihat edilse dahi hakiki irfan yoluna girmemekte direnen ham ruhun cehalet içinde boğulduğunu sergiler."
            },
            {
                author: "Mehmet Âkif Ersoy (Olmaz ya... Tabii...)",
                quote: "-Hiç bilenle bilmeyen bir olur mu? -\n(Kuran-ı Kerim)\nOlmaz ya... Tabii... Biri insan, biri hayvan!\nÖyleyse cehalet denilen yüz karasından\nKurtulmaya azmetmeli baştanbaşa millet.\nKâfi değil mi, yoksa bu son ders-i felaket?",
                comment: "Nassın vazettiği ilim-cehalet ayrımını milletin hayat-memat davası kılarak; cehaleti cemiyeti çökerten, insanı hayvânî seviyeye düşüren mutlak bir felâket olarak niteleyen haykırıştır."
            },
            {
                author: "Neyzen Tevfik (Üçüncü Arz-ı Hâl)",
                quote: "Bu umman-ı belaya yok mu sahil yâ Rasülallah?\nBu körlükle selamet gayrıkabil yâ Rasülallah.\nCehalet manevi bir şahs-ı fail yâ Rasülallah.\nNiçin Türk'e aman vermez bu hâil yâ Rasülallah?\nBu millet olmasın mı hakka nail yâ Rasülallah?",
                comment: "Cehaleti milletin yolunu kesen, istikbalini boğan ve milleti hakikate ermekten alıkoyan faal, karanlık bir engel (hâil) olarak teşhis eder."
            }
        ]
    },
    {
        id: "futuhat",
        term: "Fütûhât",
        root: "ف - ت - ح (f-t-h)",
        category: "Hukuk / Siyaset",
        summary: "İslâm’ın tebliğ ve adâletine sed çeken siyasî ve zâlimâne engellerin bertaraf edilerek bir beldenin İslâm idaresine, emânına ve hukuk düzenine dâhil edilmesidir.",
        lugat: "Arapça f-t-h (فتح) kökünden türeyen feth kelimesinin çoğuludur. Lügatte kapalı olanı açmak, kilidi çözmek, yolu açığa çıkarmak ve hasımlar arasındaki davayı kesin bir hükme bağlayıp neticelendirmek demektir. Çoğulu olan fütûhât; art arda vuku bulan fetihleri, peş peşe açılan memleketleri ve genişleyen nizamı ifade eder.",
        istilah: `İslâm’ın tebliğ ve adâletine sed çeken siyasî ve zâlimâne engellerin bertaraf edilerek bir beldenin İslâm idaresine, emânına ve hukuk düzenine dâhil edilmesidir.\n\nFütûhât; doğrudan doğruya bâtılın örtüsünü kaldırma, insan ile hakikat arasına gerilen zorbaca perdeleri yıkarak tebaaya adâlet, emniyet ve vicdan hürriyeti bahşetme ameliyesidir. Kılıcın açtığı sahada hukukun, imarın ve ihyânın kök salması; ahâlinin can, mal ve ırz emniyetinin zımmî hukukuyla teminat altına alınması esastır. Bâtınî sahada ise basiretin açılması, kalbin feyz ve hakikate kapı aralaması mânâsına gelir.`,
        quran: [
            {
                title: "Müstakil ve Aşikâr Zafer (Feth-i Mübîn)",
                verse: "«Şüphesiz biz sana apaçık bir fetih (fethan mübînâ) ihsan ettik.» (el-Feth 48/1)",
                desc: "Hudeybiye Mütarekesi üzerine nâzil olan bu âyet-i kerîme; fethin asıl kuvvetinin sulh, ahid ve emniyet zeminini açarak kalpleri hakikate ısındırmak olduğunu ortaya koyar."
            },
            {
                title: "Nusret ve Beldelerin Açılışı",
                verse: "«Allah’ın yardımı ve fetih (feth) geldiği zaman; insanların fevc fevc Allah’ın dinine girdiklerini gördüğünde...» (en-Nasr 110/1-2)",
                desc: "Mekke fethini müjdeleyen bu hitap; fütûhâtın gayesini ve semeresini doğrudan doğruya insanların kendi rızalarıyla adâlet ve hidayet dairesine girmesi şeklinde beyan buyurur."
            },
            {
                title: "Hak ile Hükmetme ve Açıklığa Kavuşturma",
                verse: "«...Rabbimiz! Bizimle kavmimiz arasında hak ile hükmet (ifteh), sen hükmedenlerin (fâtihîn) en hayırlısısın.» (el-A‘râf 7/89)",
                desc: "Kök mânânın nasslardaki karşılığı olarak feth; hak ile bâtılı birbirinden ayırmak, adâlet davasını kesin bir hükümle zafere ulaştırmaktır."
            }
        ],
        sunnah: [
            {
                title: "Mekke’nin Fethi ve Umumi Af",
                hadith: "Resûlullah (s.a.v.) Mekke’ye fâtih olarak girdiği gün, ahâliye şu hükmü tebliğ buyurmuştur: «Bugün size kınama yoktur. Gidiniz, hepiniz serbestsiniz (tulekâ).» (Beyhakî, es-Sünenü'l-Kübrâ, IX/118)",
                desc: "Bu Nebevî tasarruf; fütûhâtın intikam ve tahakküm hırsıyla değil, adâlet ve ihsan ahlâkıyla kaim olduğunu bizzat tatbikatla göstermiştir."
            },
            {
                title: "Kostantiniyye Müjdesi",
                hadith: "«Kostantiniyye mutlaka fethedilecektir (le-tüftehanne). Onu fetheden kumandan ne güzel kumandandır, o ordu ne güzel ordudur!» (Ahmed b. Hanbel, Müsned, IV/335; Hâkim, el-Müstedrek, IV/422)",
                desc: "Bu hadis-i şerif; fütûhât mefhumunu bizzat fethin ahlâkî ve siyasî gayesi kılmıştır."
            }
        ],
        fikir: [
            {
                author: "Keşfî (1663 Uyvar Seferi Koçaklaması)",
                quote: "Keşfî der ki hele düşman bozuldu\nNemçe Kralının bağrı ezildi\nFeth-i fütûh olup name yazıldı\nMüjde gelüb Sultan Mehemmed Hân’a",
                comment: "Uyvar Kalesi'nin fethi üzerine pâdişâha yazılan zafernâme ve fetihnâme geleneğinde, kazanılan büyük muzafferiyetin bizzat 'feth-i fütûh' (fetihler fethi) terkibiyle kaydedilişini gösterir."
            }
        ]
    },
    {
        id: "gaza",
        term: "Gazâ",
        root: "غ - ز - و (ġ-z-w)",
        category: "Cihad / Siyaset",
        summary: "İlâ-yı Kelimetullah maksadıyla, küfrün ve zulmün hüküm sürdüğü sahalara karşı meşru bir nizâm ve niyet tahtında girişilen askerî akın, sefer ve cehiddir.",
        lugat: "Arapça ġ-z-w (غزو) kökünden gelir. Lügatte bir gâyeye yönelmek, kastetmek, düşman üzerine akın ve sefer düzenlemek mânâsındadır. Bizzat Peygamber Efendimiz’in (s.a.v.) iştirak ettiği seferlere gazve (çoğulu gazavât), bu seferleri ve Nebevî hayatı konu edinen siyer literatürüne ise meğâzî denir.",
        istilah: `İlâ-yı Kelimetullah (Allah’ın dâvâsını ve adâletini tebliğ ve ikame etmek) maksadıyla, küfrün ve zulmün hüküm sürdüğü sahalara karşı meşru bir nizâm ve niyet tahtında girişilen askerî akın, sefer ve cehiddir.\n\nGazâ; yağma, çapul, kuru cihangirlik veya toprak gasbı değildir. Türk-İslâm tefekküründe gazâ; dârü’l-harbi dârü’l-İslâm kılma cehdi, küfrün taarruzuna set çekme ve sınır boylarında (ucda) İslâm adâletini koruyup yayma vazifesidir. Bu cehdi yerine getirene gâzî, şehâdet mertebesine erişemeden dönene ise yine bu şerefli unvan verilir.`,
        quran: [
            {
                title: "Münafıkların İtikadî Zaafına Karşı Gazve",
                verse: "«Ey iman edenler! İnkâr edenler ve yeryüzünde sefere çıkan yahut gazâya giden (ġuzzâ) kardeşleri hakkında, 'Yanımızda kalsalardı ölmezlerdi, öldürülmezlerdi' diyenler gibi olmayın...» (Âl-i İmrân 3/156)",
                desc: "Bu âyet-i kerîme; gazâyı ecelden kaçış veya zenginleşme vesilesi sayan maddeciliğe ve nifaka karşı, müminin canını Allah yoluna koymasındaki ihlâsı ve tevekkülü vazeder."
            },
            {
                title: "Fitneyi Def ve Dini Hâlis Kılma Cehdi",
                verse: "«Fitne kalmayıncaya ve din tamamıyla Allah’ın oluncaya kadar onlarla savaşın...» (el-Enfâl 8/39)",
                desc: "Gazânın nihaî hududunu çizen bu ilâhî emir; akının gayesinin şahsî intikam yahut kavmî üstünlük değil, yeryüzünden fitne ve zulüm düzenini kaldırmak olduğunu bildirir."
            }
        ],
        sunnah: [
            {
                title: "Niyetin Yegâne Mihveri (İlâ-yı Kelimetullah)",
                hadith: "Bir adam Resûlullah'a (s.a.v.) gelerek: 'Kimi cesaretini göstermek, kimi kavminin haysiyetini korumak, kimi de gösteriş için gazâ eder; hangisi Allah yolundadır?' diye sorduğunda Resûlullah (s.a.v.) şu cevabı vermiştir: «Kim Allah’ın kelimesi (dini ve adâleti) en yüce olsun diye savaşırsa, işte o Allah yolundadır.» (Buhârî, İlim, 45; Müslim, İmâre, 149)",
                desc: "Bu hadis-i şerif; gazâyı diğer bütün dünyevî savaşlardan ayıran mutlak mihveri vazetmiştir."
            },
            {
                title: "Sınır Boyunda Nöbet (Murâbata)",
                hadith: "«Allah yolunda hudutta bir gün nöbet tutmak (ribât), dünyadan ve üzerindeki her şeyden daha hayırlıdır...» (Buhârî, Cihâd, 73)",
                desc: "Gazâ mefhumunun temel ayaklarından biri olan uclarda nöbet tutma ve sınır muhafazasının fazileti bu nebevî müjdeyle tescil edilmiştir."
            }
        ],
        fikir: [
            {
                author: "Nef‘î",
                quote: "Tîğine n’ola yemîn eylerse rûh-ı Murtazâ\nBir gazâ ettin ki hoşnûd eyledin Peygamber’i",
                comment: "Gazânın şahsî bir cenk değil; Hz. Ali’nin kılıcına yemin edeceği ve Resûlullah’ın rızasını celbedecek meşruiyette bir dâvâ olduğunu ortaya koyar."
            },
            {
                author: "Taşlıcalı Yahyâ Bey (1566 Sigetvar Seferi Kasidesi)",
                quote: "Gazâya saldı Mevlâmuz gürûh-ı ehl-i îmânı\nTalazlandırdı nusret yelleri deryâ-yı insânı",
                comment: "Mevlâmız müminler zümresini gazâya sevk etti; zafer rüzgârları o insan deryasını dalgalandırdı."
            }
        ]
    },
    {
        id: "hurriyet",
        term: "Hürriyet",
        root: "ح - ر - ر (h-r-r)",
        category: "Ahlâk / Siyaset",
        summary: "Kulun sahte ilâhlara, devlete, sermayeye ve nefse esaretten kurtularak doğrudan Hâlık’a râm olması; rubûbiyyete teslimiyetle izzet bulmasıdır.",
        lugat: "Arapça h-r-r (حرر) kökünden gelir. Lügatte asil, katıksız, temiz, şerefli ve haysiyetli olmak; esaretin ve köleliğin zıddı olarak başkasının boyunduruğu ve mülkiyeti altında bulunmamak demektir. Hilesiz, saf ve cürufsuz altına zehebun hurr, soylu ve terbiyeli ata farasun hurr tesmiye edilmesi bu köktendir.",
        istilah: `Kulun; Cenâb-ı Hak’tan gayrı bütün sahte ilâhlara, zâlim muktedirlere, devlete, sermayeye ve kendi süflî nefsinin hayvânî arzularına kul-köle olmaktan kurtularak doğrudan doğruya Hâlık’a râm olması, rubûbiyyete teslimiyetle izzet bulmasıdır.\n\nLiberalizmin vazettiği "hiçbir şer'î ve ahlâkî hudut tanımaksızın nefsin hevasına kapılmak, sermayenin kayıtsız şartsız tahakkümü ve her türlü bağdan soyutlanmış atomize birey" şeklindeki seküler hürriyet telakkisine mukabil İslâm tefekküründe hürriyet; hevayı terk edip ubûdiyyete (Allah’a kulluğa) ermektir. Kul, Allah’a kul olduğu nispette mahlûkatın, piyasanın ve ceberut sistemlerin tahakkümünden hürleşir. Hakiki hürriyet, kayıtsızlık ve başıboşluk değil; haddini bilmek ve fıtrata teslim olmaktır.`,
        quran: [
            {
                title: "Tâğûtu Reddetmekle Kaim Sarsılmaz Kurtuluş",
                verse: "«Dinde zorlama yoktur. Doğruluk (rüşd), sapıklıktan (gayy) kesinlikle ayrılmıştır. Kim tâğûtu inkâr edip Allah’a iman ederse, şüphesiz kopmak bilmeyen en sağlam kulpa (el-urvetü'l-vüskâ) tutunmuştur...» (el-Bakara 2/256)",
                desc: "Âyet-i kerîme; hakiki istiklâl ve hürriyetin, beşerî azgınlık ve tahakküm odaklarını (tâğût) toptan reddederek vahyin rehberliğine teslim olmakla vücut bulduğunu bildirir."
            },
            {
                title: "Beşerî Tahakküm Prangalarını Kırmak",
                verse: "«...O peygamber, onlara iyiliği emreder, onları kötülükten meneder; onlara temiz şeyleri helâl, pis şeyleri haram kılar. Sırtlarındaki ağır yükleri ve üzerlerindeki bağları, zincirleri (el-ağlâl) kaldırıp atar...» (el-A‘râf 7/157)",
                desc: "Nübüvvetin gayesi; insanları tiranların, ruhbanların ve sömürü çarklarının vurduğu sahte prangalardan âzâde kılarak fıtrî haysiyetine kavuşturmaktır."
            }
        ],
        sunnah: [
            {
                title: "Metaya ve Sermayeye Kölelikten İhtar",
                hadith: "«Altının kulu, gümüşün kulu, kumaşın ve lüks giysinin kulu olan helâk olsun! Kendisine verilirse hoşnut olur, verilmezse öfkelenir.» (Buhârî, Cihâd, 70)",
                desc: "Bu nebevî beyan; maddenin, servetin ve tüketim iştahının insanı nasıl esir aldığını teşhis eder; hürriyetin eşyaya kul olmamakla başladığını açıkça ortaya koyar."
            },
            {
                title: "Kullara Kulluktan Halâs Olma Dâvâsı",
                hadith: "İslâm ordusunun hürriyet ufkunu, Kadisiye Seferi'nde Sasani Başkumandanı Rüstem’in huzuruna çıkan sahâbî Rib‘î b. Âmir (r.a.) Nebevî terbiyeyle şöyle haykırmıştır: «Allah bizi; dileyen kullarını kullara kulluktan kurtarıp Allah’a kulluğa, dünyanın darlığından âhiretin genişliğine, bâtıl dinlerin ve nizamların zulmünden İslâm’ın adâletine çıkarmak için gönderdi.» (Taberî, Târîhu'r-Rusul ve'l-Mülûk, III/520)",
                desc: "Hürriyet davasının beşerî efendilere kulluğu yıkıp doğrudan ubûdiyyete ermek olduğu tescil edilmiştir."
            }
        ],
        fikir: [
            {
                author: "Mehmet Âkif Ersoy (Hürriyet)",
                quote: "\"Hürriyeti aldık!\" dediler, gaybe inandık;\n\"Eyvah, bu baziçede bizler yine yandık!\"\nCem'iyyete bir fırka dedik, tefrika çıktı:\nSapsağlam iken milletin erkanını yıktı.\n\"Turan ili\" namiyle bir efsane edindik;\n\"Efsane, fakat, gaye!\" deyip az mı didindik?\nKaç yurda veda etmedik artık bu uğurda?\nElverdi gidenler, acıyın eldeki yurda!",
                comment: "Tanzimat ve Meşrutiyet aydınlarının Batı'dan ithal ettiği afakî \"hürriyet\" naralarının milleti nasıl bir siyasi tefrikaya, devleti çöküşe ve vatan kayıplarına sürükleyen bir aldanışa dönüştüğünü sergiler."
            },
            {
                author: "Mehmet Âkif Ersoy (Süleymaniye Kürsüsünde)",
                quote: "Türlü adlarla çıkan namütenahi gazete,\nAyrılık tohumunu bol bol atıyor memlekete.\nİt yetiştirmek için toprağı gayet münbit\nBularak fuhş ekiyor salma gezen bir sürü it\nYürüyor dine beş on maskara, alkışlanıyor,\nNesl-i hazır bunu hürriyet-i vicdan sanıyor.",
                comment: "Mütedeyyin cemiyetin mukaddesatına taarruz etmeyi, ahlâkî çözülmeyi ve nefsanî azgınlığı \"vicdan hürriyeti\" kisvesi altında pazarlayan modern ifsadı teşhir eder."
            },
            {
                author: "Namık Kemal (Hürriyet Kasidesi)",
                quote: "Ne mümkün zulm ile bidâd ile imhâ-yı hürriyet\nÇalış idrâki kaldır muktedirsen âdemiyetten\nGönülde cevher-i elmâsa benzer cevher-i gayret\nEzilmez şiddet-i tazyikten te'sir-i sıkletten\nNe efsunkâr imişsin ah ey didâr-ı hürriyet\nEsîr-i aşkın olduk gerçi kurtulduk esâretten",
                comment: "Zulmün ve istibdadın hiçbir cebirle yok edemeyeceği fıtrî insanlık haysiyetini ve hakka râm olan gayret cevherini ortaya koyar."
            }
        ]
    },
    {
        id: "tevekkul",
        term: "Tevekkül",
        root: "و - ك - ل (v-k-l)",
        category: "Ahlâk / İtikad",
        summary: "Kulun, maddî ve mânevî bütün sebeplere tevessül ettikten sonra kalbini sebeplere bağlamayıp neticeyi Cenâb-ı Hakk’a bırakması ve takdirine râzı olması.",
        lugat: "Lügatte birine güvenip dayanmak, aczini itiraf ederek işini ehil gördüğü bir vekile havâle etmek ve bir kimseyi vekil kılmak mânâsına gelir.",
        istilah: `Kulun, meşru bir gâyeye ulaşmak adına üzerine düşen maddî ve mânevî bütün sebeplere tevessül ettikten, aklını ve cehdini sonuna kadar sarf ettikten sonra kalbini sebeplere bağlamayıp neticeyi mutlak kudret sahibi olan Cenâb-ı Hakk’a bırakması ve O'nun takdirine râzı olmasıdır.\n\nTevekkül; sebepleri inkâr etmek yahut terk etmek değil, sebepleri ilâhlaştırmaktan ve bizzat müstakil fail derecesine çıkarmaktan kaçınmaktır. Âzânın cehdi ile kalbin teslimiyetini aynı anda muhafaza etme, tesiri ve neticeyi doğrudan doğruya Hâlık'tan bilme ahlâkıdır.`,
        quran: [
            {
                title: "İmanın Şartı ve Müstakil İtimat",
                verse: "«...Eğer gerçekten müminler iseniz, Allah’a tevekkül edin.» (el-Mâide 5/23)",
                desc: "Bu hitap; tevekkülü doğrudan imanın sıhhatiyle irtibatlandırır; kulun itimadını doğrudan Hâlık'a hasretmesini iktiza eder."
            },
            {
                title: "İstişare, Azim ve Tevekkül Tertibi",
                verse: "«İş konusunda onlarla istişare et. Bir kere de karar verip azmettin mi, artık Allah’a tevekkül et...» (Âl-i İmrân 3/159)",
                desc: "Uhud Gazvesi bağlamındaki bu ilâhî emir; önce beşerî planda fikrî hazırlık ve istişareyi, ardından kararlılıkla harekete geçmeyi (azmi), neticede ise kalbî itimadı vazeder. Tevekkül, fiilî hazırlığın ve sa'yin yerine geçen bir rehavet değil; cehdin nihayetine yerleşen bir kalb amelidir."
            },
            {
                title: "Kifâyet İlkesi",
                verse: "«...Kim Allah’a tevekkül ederse, O kendisine yeter...» (et-Talâk 65/3)",
                desc: "Sebepler dairesinde sıkışan zihni ferahlatan, endişeyi izale eden ve kulun kifâyet merciini tâyin eden mutlak güvence beyan edilir."
            }
        ],
        sunnah: [
            {
                title: "Tedbir ve Tevekkülün Tevhidi",
                hadith: "Devesini başıboş bırakıp 'Allah’a tevekkül ettim' diyen bedevîye Resûlullah (s.a.v.) şu kesin ölçüyü vazetmiştir: «Onu bağla, sonra tevekkül et.» (Tirmizî, Kıyâme, 60)",
                desc: "Bu nebevî ikaz; meşru tedbiri terk etmeyi cehalet saymış, sebebi yerine getirmeyi tevekkülün zıddı değil, ön şartı kılmıştır."
            },
            {
                title: "Fiilî Gayret ve Rızık Talebi",
                hadith: "«Eğer siz Allah’a hakkıyla tevekkül etseydiniz, sabahleyin kursakları boş çıkıp akşam doymuş olarak dönen kuşları rızıklandırdığı gibi sizi de rızıklandırırdı.» (Tirmizî, Zühd, 33; İbn Mâce, Zühd, 14)",
                desc: "Kuşlar yuvalarında oturarak beklemez; sabah erken saatte rızkın peşine düşüp kanat çırpar. Hadis-i şerif; tevekkülü atâletle değil, hareket ve arayışla beraber tarif eder."
            },
            {
                title: "Sevr Hadisesi ve Sarsılmaz İtimat",
                hadith: "«Üçüncüleri Allah olan iki kişi hakkında ne zannediyorsun? Tasalanma, muhakkak ki Allah bizimle beraberdir.» (Buhârî, Fedâilü ashâbi'n-Nebî, 2)",
                desc: "Hicret esnasında her türlü beşerî gizlilik, takip şaşırtma ve kılavuzluk tedbiri eksiksiz tatbik edildikten sonra, Sevr Mağarası'nın kapısında beşerî imkânların tükendiği anda Nebevî tavır tecelli etmiştir."
            }
        ],
        fikir: [
            {
                author: "Mehmet Âkif Ersoy (Vaiz Kürsüde)",
                quote: "Çalış dedikçe şeriat, çalışmadın, durdun;\nOnun hesabına birçok hurafe uydurdun!\nBıraktın azmi, hayata tevekkül ettim dedin;\nİpince bir ipe bindin, mukadderatı yedin!",
                comment: "Mehmet Âkif Ersoy, Safahat’ta tevekkülün tembellik ve atâlet kisvesi yapılmasına şiddetle çatarken, hakiki tevekkülü bizzat sa'y ve cehde rapteder."
            }
        ]
    }
];
