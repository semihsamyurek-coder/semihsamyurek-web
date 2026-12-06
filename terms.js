// Istılahat Veri Tabanı
const termsData = [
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
        fikir: {
            source: "Mehmet Âkif Ersoy, Safahat",
            quote: "Çalış dedikçe şeriat, çalışmadın, durdun;\nOnun hesabına birçok hurafe uydurdun!\nBıraktın azmi, hayata tevekkül ettim dedin;\nİpince bir ipe bindin, mukadderatı yedin!",
            note: "Mehmet Âkif Ersoy, Safahat’ta tevekkülün tembellik ve atâlet kisvesi yapılmasına şiddetle çatarken, hakiki tevekkülü bizzat sa'y ve cehde rapteder."
        }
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
        fikir: {
            source: "Klâsik Şiirimizden (Nef‘î & Taşlıcalı Yahyâ)",
            quote: "Tîğine n’ola yemîn eylerse rûh-ı Murtazâ\nBir gazâ ettin ki hoşnûd eyledin Peygamber’i\n— Nef‘î\n\nGazâya saldı Mevlâmuz gürûh-ı ehl-i îmânı\nTalazlandırdı nusret yelleri deryâ-yı insânı\n— Taşlıcalı Yahyâ Bey",
            note: "Gazânın şahsî bir cenk değil; Nebevî rızayı celbedecek ve müminler zümresini Mevlâ'nın sevk ettiği meşru bir dâvâ olduğunu tevsik eder."
        }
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
        fikir: {
            source: "Keşfî (1663 Uyvar Seferi Koçaklaması)",
            quote: "Keşfî der ki hele düşman bozuldu\nNemçe Kralının bağrı ezildi\nFeth-i fütûh olup name yazıldı\nMüjde gelüb Sultan Mehemmed Hân’a",
            note: "Uyvar Kalesi'nin fethi üzerine pâdişâha yazılan zafernâme geleneğinde, kazanılan büyük muzafferiyetin bizzat 'feth-i fütûh' (fetihler fethi) terkibiyle kaydedilişini gösterir."
        }
    }
];
