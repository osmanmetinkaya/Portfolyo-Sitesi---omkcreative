import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'tr' | 'en';

const LANG_STORAGE_KEY = 'omk-lang';

const readStoredLang = (): Language => {
  if (typeof window === 'undefined') return 'tr';
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'tr' || stored === 'en') return stored;
  } catch {}
  const browser = typeof navigator !== 'undefined' ? navigator.language?.toLowerCase() : '';
  return browser?.startsWith('tr') ? 'tr' : browser ? 'en' : 'tr';
};

const translations = {
  tr: {
    // Navigation
    nav_projects: 'projeler',
    nav_services: 'hizmetler',
    nav_gallery: 'galeri',
    nav_about: 'ben kimim',
    nav_contact: 'iletişim',

    // Hero
    hero_phrase_1_line1: 'yaratıcı',
    hero_phrase_1_line2: 'deneyim.',
    hero_phrase_2_line1: 'sınırsız',
    hero_phrase_2_line2: 'formlar.',
    hero_phrase_3_line1: 'kreatif',
    hero_phrase_3_line2: 'sahneler.',
    hero_tagline: 'estetik, teknoloji ve duyguların buluşma noktası.',
    hero_cta: 'projeleri keşfet',

    // Projects
    projects_heading: 'çalışmalar',
    project_label: 'proje',

    // Per-project data
    project_1_title: 'Škoda Zamanı',
    project_1_date: '2-7 şubat 2025',
    project_1_location: 'Maxx Royal Belek Golf Resort',
    project_1_role: '3D Tasarım, Deneyim Tasarımı, Geliştirme ve Üretim',
    project_1_tech: 'Blender, AutoCAD, Adobe Illustrator',
    project_1_story: 'Çalıştığım ilk büyük ölçekli proje olan Škoda Zamanı harika bir deneyimdi. Türkiye\'nin dört bir yanından 1 hafta boyunca bayileri, departmanları ve yöneticileri ağırladık. Maxx Royal Belek Golf Resort baştan sona bu deneyim için yeniden tasarlandı. Oturumlar, konserler, konferanslar, deneyim alanları ve araç sergileri ile katılımcıları adım adım deneyimin her noktasına ulaştırmak için çaba sarf ettim. Somut bir deneyim ve konsept tasarımlar ile bu çabayı sonuca ulaştırdım.',
    project_1_main: 'Her noktasında farklı bir dünya olan bu proje katılımcının unutulmaz bir atmosfer yaşamasını sağladı.',
    project_1_vision: 'Marka değerini bir üst katmana taşımak için deneyim ve tasarım kusursuzca planlanıp uygulandı.',
    project_2_title: 'Škoda D Şarj Alanı Galataport',
    project_2_date: 'temmuz 2025',
    project_2_location: 'Galataport, İstanbul',
    project_2_tagline: 'Deneyim Tasarımı & 3D Tasarım',
    project_2_story: 'Temmuz 2025\'te hayata geçen proje standart bir şarj alanından farklı olmak için tasarlandı. Marka kimliğini premium bir dil ile farklı bir atmosfere taşıyan bu proje Galataport P1 katında hizmet sunmaya devam ediyor.',
    project_2_role: '3D Tasarım, Deneyim Tasarımı, Geliştirme ve Üretim',
    project_2_tech: 'Blender, AutoCAD, Adobe Illustrator',
    project_2_main: 'Bu proje şarj deneyimini tasarım diliyle farklı bir noktaya taşımak için her detayı ile baştan sona tasarlandı.',
    project_2_vision: 'Tasarım ve üretim sürecinde odak nokta deneyimi kullanıcıya kesintisiz aktarmak oldu.',
    project_3_title: 'Space Talks',
    project_3_date: '-',
    project_3_location: 'Saha Expo 26, İstanbul',
    project_3_story: 'Space Talks konsept tasarımını, uzay ve bilim üzerine oturumların düzenleneceği; astronotlar ve önemli isimlerin katılım sağlayıp konuşmalar yapacağı bir alan olarak tasarladım. 250 metrekare bir fuar alanı içerisinde düşünülen bu alan her noktasında uzay ve gökyüzü ile alakalı bir hikaye, bir deneyim barındırıyor.',
    project_3_tagline: 'Konsept Deneyimi & 3D Sanat',
    project_3_role: 'Konsept Tasarımı, Deneyim Tasarımı, 3D Modelleme, Görsel Konsept Oluşturma',
    project_3_tech: 'Blender, Adobe Photoshop, Adobe Illustrator, AutoCAD',
    project_3_main: 'Ayakları yerden kesen bir deneyim.',
    project_3_vision: 'Odak noktası uzay olan ve deneyimleyeni dünyadan koparacak bir vizyon ile tasarlandı.',
    project_4_title: 'iFFALCON Part Private Konsept',
    project_4_date: '-',
    project_4_location: 'Peninsula, İstanbul',
    project_4_tagline: 'Konsept Tasarımı & 3D Modelleme',
    project_4_role: 'Konsept Tasarımı, 3D Tasarım, 2D Tasarım',
    project_4_tech: 'Adobe Photoshop, Adobe Illustrator, Blender',
    project_4_story: 'iFFALCON için TV lansmanı olarak konsept bir parti/lansman çizgisinde kurgulandı. Alan deneyim üzerine tasarlandı. TV\'nin hedef kitlesine özel bir çalışma yapıldı.',
    project_4_main: 'Enerjisi hiç düşmeyen bir alan kurgusu üzerine tasarlandı.',
    project_4_vision: 'iFFALCON markasının hedef kitlesine yönelik her noktayı kapsayan bir tasarımla deneyimleyeni kendi kurgusuna çeken bir konsept lansman.',
    project_5_title: 'Mercedes-Benz - İşin Yıldızları',
    project_5_date: '-',
    project_5_location: 'Peninsula, İstanbul',
    project_5_tagline: 'Modüler Tasarım & Roadshow',
    project_5_role: 'Modüler Tasarım, Planlama, 3D Modelleme, Konsept Tasarımı',
    project_5_tech: 'Blender, Adobe Photoshop, Adobe Illustrator',
    project_5_story: 'Mercedes-Benz ile planlanan ticari araç roadshow projesi için yapılan, sök tak ve kur kaldır işlemleri için pratik ama aynı zamanda konsepte de uyumlu tasarlanan bu projede İşin Yıldızları\'nı tanıtmayı amaçladık.',
    project_5_main: 'Tüm yönüyle roadshow için tasarlandı.',
    project_5_vision: 'Modüler yapısı ile her noktaya ulaşımı planlanan bu yapı, markanın ticaretin nabzını tutan yeni serisini tanıtmayı hedefliyor.',
    project_6_title: 'TCL SQD Mini Led Lansmanı Konsept Tasarımı',
    project_6_date: '-',
    project_6_location: 'Mandarin Oriental Bosphorus, İstanbul',
    project_6_tagline: 'Konsept Tasarımı & 3D Tasarım',
    project_6_role: 'Lansman Konsepti Belirleme, 3D Tasarım, Mekan Modellemesi',
    project_6_tech: 'Blender, Adobe Illustrator, Adobe Photoshop, AutoCAD',
    project_6_story: 'TCL markası için yeni teknoloji ürünü olan SQD Mini LED TV için özel bir lansman kurgusu hazırladım. Mekanı baştan sona bu kurguya göre tasarladım. Kullanıcıyı şaşırtacak bir yandan da eğlendirecek bir tasarım dili yakalamaya çaba gösterdim. Mandarin Oriental Bosphorus otelinde İstanbul\'un muazzam atmosferi ile bu kurguyu pekiştirdim.',
    project_6_main: 'Boğazın eşsiz atmosferi ile birleşen premium bir deneyim tasarımı.',
    project_6_vision: 'Son teknoloji ürünün tüm detayları ile kreatif bir noktadan farklı bir atmosferde tanıtmak ve deneyimletmek.',
    project_7_title: 'Xiaomi RN15 Lansmanı',
    project_7_date: '19 Ocak 2025',
    project_7_location: 'İstanbul',
    project_7_tagline: 'Deneyim Tasarımı & 3D Tasarım',
    project_7_role: 'Lansman Konsepti, Deneyim Tasarımı, 3D Modelleme, Mekan Tasarımı',
    project_7_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_7_story: 'Xiaomi\'nin yeni Redmi Note 15 serisi için ürünün gücünü ve dayanıklılığını öne çıkaran bütünsel bir lansman deneyimi tasarladım. Kayıt alanından deneyim bölgelerine, sahne kurgusundan after party\'ye kadar mekânı baştan sona bu anlatı etrafında kurguladım. Ziyaretçiyi "Titan gücü" temasıyla adım adım ürünün her özelliğini deneyimlediği bir yolculuğa çıkardım.',
    project_7_main: 'Ürünün gücünü mekânın her köşesinde hissettiren bir deneyim kurgusu.',
    project_7_vision: 'Redmi Note 15\'in dayanıklılık ve performans hikayesini, ziyaretçiyi içine alan kreatif bir lansman atmosferinde tanıtmak.',
    project_8_title: 'Turkcell 5G Lansmanı İç İletişim Etkinliği',
    project_8_date: '-',
    project_8_location: 'İstanbul',
    project_8_tagline: 'Deneyim Tasarımı & 3D Tasarım',
    project_8_role: 'Etkinlik Konsepti, Deneyim Tasarımı, 3D Modelleme, Mekan Tasarımı',
    project_8_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_8_story: 'Turkcell\'in 5G teknolojisini çalışanlarına tanıtan iç iletişim etkinliği için bütünsel bir deneyim alanı tasarladım. Markanın mavi-sarı kimliğini öne çıkararak; giriş portalından deneyim ve fotoğraf alanlarına, LED içerik duvarlarından sahne kurgusuna kadar mekânı baştan sona kurguladım. "Bu gurur senin Türkcell\'in" temasıyla ekibi 5G\'nin hızını ve heyecanını birebir deneyimlediği bir yolculuğa çıkardım.',
    project_8_main: 'Markanın enerjisini her köşede hissettiren bir iç iletişim deneyimi.',
    project_8_vision: '5G\'nin hız ve teknoloji hikayesini, Turkcell ekibini içine alan kreatif bir etkinlik atmosferinde tanıtmak.',
    project_9_title: 'Bioxcin - Nutraxin Standı',
    project_9_date: '-',
    project_9_location: '',
    project_9_tagline: 'Stand Tasarımı & 3D Modelleme',
    project_9_role: 'Stand Tasarımı, Konsept Tasarımı, 3D Modelleme',
    project_9_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_9_story: 'Biota Laboratuvarları\'nın Bioxcin ve Nutraxin markaları için bir fuar standı tasarladım. Bioxcin\'in kırmızı, Nutraxin\'in lacivert kimliğini tek bir kompozisyonda buluşturan; ürün teşhir duvarları, danışma noktaları ve marka anlatımını öne çıkaran modüler bir kurgu oluşturdum. Ziyaretçinin her iki markayı da rahatça keşfedebileceği akıcı bir deneyim alanı hedefledim.',
    project_9_main: 'İki markanın kimliğini tek bir bütünde buluşturan modüler bir stand kurgusu.',
    project_9_vision: 'Markaların ürün ve değerlerini, ziyaretçiyi içine alan sıcak ve düzenli bir fuar deneyiminde sunmak.',
    project_10_title: 'Turkcell TV+ × HBO Max Lansmanı',
    project_10_date: '-',
    project_10_location: 'Turkcell Küçükyalı Plaza B Blok',
    project_10_tagline: 'Deneyim Tasarımı & 3D Tasarım',
    project_10_role: 'Etkinlik Konsepti, Deneyim Tasarımı, 3D Modelleme, Mekan Tasarımı',
    project_10_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_10_story: 'HBO Max içeriklerinin Turkcell TV+\'a gelişini kutlayan temalı bir deneyim alanı tasarladım. Friends\'in Central Perk\'ünden Game of Thrones\'un Demir Taht\'ına, Harry Potter\'ın büyülü dünyasından ikonik sahnelere kadar sevilen yapımların atmosferini birebir yeniden kurguladım. Ziyaretçiyi her köşede farklı bir evrene taşıyan, "HBO Max İçerikleri TV+\'ta" mesajını deneyime dönüştüren bir kurgu hedefledim.',
    project_10_main: 'İkonik yapımların evrenlerini tek bir mekânda buluşturan temalı bir deneyim.',
    project_10_vision: 'HBO Max içeriklerinin TV+ ile buluşmasını, ziyaretçiyi sevilen evrenlerin içine alan kreatif bir atmosferde duyurmak.',
    project_11_title: 'Škoda Araç Sergi Alanı Tasarımı - Trabzon',
    project_11_date: '-',
    project_11_location: 'Trabzon',
    project_11_tagline: 'Mekan Tasarımı & 3D Modelleme',
    project_11_role: 'Stant Tasarımı, Mekan Tasarımı, 3D Modelleme, Konsept Tasarımı',
    project_11_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_11_story: 'Škoda\'nın Trabzon\'daki araç sergisi için açık alanda kurulan bir teşhir ve deneyim alanı tasarladım. Markanın yeşil-doğal kimliğini ahşap dokular ve modüler bir çatı kurgusuyla buluşturarak; araçların öne çıktığı, ziyaretçinin rahatça gezinebildiği bir sahne oluşturdum. Aynı alan için biri kapalı ahşap pavilyon, diğeri açık hava çadır kurgusu olmak üzere iki ayrı konsept geliştirdim.',
    project_11_main: 'Araçların kahraman olduğu, doğal ve modüler bir açık alan teşhir kurgusu.',
    project_11_vision: 'Škoda\'nın araç gamını, markanın doğal kimliğiyle uyumlu davetkâr bir sergi atmosferinde sunmak.',
    project_12_title: 'Navee Lansman Konsepti',
    project_12_date: '',
    project_12_location: 'Portaxe',
    project_12_tagline: 'Lansman Konsepti & 3D Tasarım',
    project_12_role: 'Lansman Konsepti, Deneyim Tasarımı, 3D Modelleme, Mekan Tasarımı',
    project_12_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_12_story: 'Navee\'nin "Momentum Starsphere" temalı scooter lansmanı için bütünsel bir deneyim alanı tasarladım. Giriş takından deneyim parkuruna, scooter teşhir kafeslerinden ana sahneye kadar mekânı baştan sona bu anlatı etrafında kurguladım. Markanın siyah-turuncu enerjisini ve hız hissini her köşede yaşatan, ziyaretçiyi adım adım içine alan bir kurgu hedefledim.',
    project_12_main: 'Hareketin ve hızın enerjisini her köşede hissettiren temalı bir lansman deneyimi.',
    project_12_vision: 'Navee\'nin yeni serisini, markanın dinamik kimliğiyle uyumlu kreatif bir lansman atmosferinde tanıtmak.',
    project_13_title: 'Turkcell Pasaj Stant Tasarımı',
    project_13_date: '',
    project_13_location: '',
    project_13_tagline: 'Stant Tasarımı & 3D Modelleme',
    project_13_role: 'Stant Tasarımı, Konsept Tasarımı, 3D Modelleme',
    project_13_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_13_story: 'Turkcell\'in e-ticaret markası Pasaj için 3x3 metrelik kompakt bir etkinlik standı tasarladım. Markanın sarı-lacivert kimliğini; ürün teşhir rafları, "Çarkı çevir, hediyeyi kazan" etkileşim ekranı ve bir "Pasaj Kafe" dinlenme köşesiyle tek bir kurguda buluşturdum. Sınırlı alanda hem teşhir hem deneyim hem de sohbet imkânı sunan işlevsel bir stant hedefledim.',
    project_13_main: '3x3\'lük kompakt alanda teşhir, oyun ve sohbeti bir arada sunan bir stant kurgusu.',
    project_13_vision: 'Pasaj\'ın dijital alışveriş enerjisini, sınırlı bir alanda davetkâr ve etkileşimli bir stant deneyimine taşımak.',
    project_14_title: 'Kärcher Stant Tasarımı',
    project_14_date: '',
    project_14_location: '',
    project_14_tagline: 'Modüler Stant & 3D Tasarım',
    project_14_role: 'Stant Tasarımı, Modüler Sistem Tasarımı, 3D Modelleme, Konsept Tasarımı',
    project_14_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_14_story: 'Kärcher için AVM içlerine konumlanabilecek modüler bir stant tasarladım. Dairesel bir LED halka ve markanın sarı-siyah kimliği etrafında kurgulanan stant, ortasındaki hareketli dönen zemini sayesinde mutfak ve banyo gibi yaşam alanı kurgularını ziyaretçiye 360° sunuyor. Kolay kurulup taşınabilen modüler yapısıyla farklı AVM alanlarına uyarlanabilen bir sistem hedefledim.',
    project_14_main: 'Dönen zemini ve modüler yapısıyla farklı AVM alanlarına uyarlanan 360° bir teşhir standı.',
    project_14_vision: 'Kärcher\'in temizlik etkisini, hareketli ve modüler bir stantla AVM ziyaretçisine etkileşimli biçimde sunmak.',
    project_15_title: 'Kärcher Mobil Karavan - Kirli Köşe Challenge',
    project_15_date: '',
    project_15_location: '',
    project_15_tagline: 'Mobil Aktivasyon & 3D Tasarım',
    project_15_role: 'Mobil Stant Tasarımı, Konsept Tasarımı, 3D Modelleme, Araç Giydirme',
    project_15_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_15_story: 'Kärcher\'in "Kirli Köşe Challenge" aktivasyonu için bir araç üzerine kurulu mobil bir karavan-stant tasarladım. Yan panelleri açılarak içindeki yaşam alanı kurgusunu (oturma odası, mutfak) bir teşhir sahnesine dönüştüren bu yapı, markayı sokaktan sokağa taşıyor. Sarı Kärcher kimliğini araç giydirmesiyle bütünleştirerek, farklı lokasyonlara gidip ürünün temizlik gücünü yerinde gösterebilen davetkâr bir kurgu hedefledim.',
    project_15_main: 'Açıldığında bir yaşam alanına dönüşen, markayı sokağa taşıyan mobil bir aktivasyon.',
    project_15_vision: 'Kärcher\'in temizlik gücünü, şehirden şehre gezebilen mobil bir karavanla doğrudan kullanıcının ayağına götürmek.',
    project_detail_label: 'proje',
    project_digital_exp: 'dijital deneyim & 3D sanat',
    project_story_title: 'hikaye',
    project_story_text: 'bu yolculuk, sadece bir tasarım süreci değil; bir fikrin somutlaşma hikayesidir. her aşamada, kullanıcı ile kurulan bağın derinliğini artırmayı amaçladık.',
    project_role_title: 'rol',
    project_role_desc: 'sanat yönetimi, arayüz tasarımı, geliştirme',
    project_tech_title: 'teknolojiler',
    project_main_desc: 'bu proje, dijital dünyada estetik ve fonksiyonun sınırlarını zorlayan bir deneyim olarak tasarlandı. her piksel, kullanıcının atmosferi hissetmesi için özenle yerleştirildi.',
    project_vision_title: 'vizyon ve uygulama.',
    project_vision_text: 'tasarım sürecinde odak noktamız, markanın değerlerini en saf haliyle yansıtmaktı. minimalizm ve brütalizm arasındaki dengeyi kurarak, kalıcı bir iz bırakmayı hedefledik.',
    project_gallery: 'galeri',

    // Atmospheric quote
    atmospheric_quote: 'bir görüntünün sınırlarından çıkıp, bir atmosferin hacmine dahil olun.',

    // Services
    services_title: 'hizmetlerimiz',
    services_heading: 'yaratıcı çözümler.',
    services_back: 'geri dön',
    services_label: 'hizmetler',
    services_detail_btn: 'detayları incele',
    services_cta_title: 'hayalinizdeki projeyi',
    services_cta_title2: 'birlikte hayata geçirelim.',
    services_cta_btn: 'iletişime geçin',
    service_1_title: '3d modelleme',
    service_1_desc: 'mekânları, stantları ve sahne ögelerini gerçekçi 3d modellere dönüştürüyorum. fikir daha kurulmadan; ölçeğine, dokusuna ve ışığına kadar görünür hale geliyor.',
    service_2_title: '3d alan tasarımı',
    service_2_desc: 'lansman, etkinlik ve sergi alanlarını baştan sona tasarlıyorum. ışık, doku ve kurgu ile markanın ruhunu ziyaretçinin içinde yürüdüğü bir deneyime çeviriyorum.',
    service_3_title: 'grafik tasarım',
    service_3_desc: 'etkinliğin görsel dilini kuruyorum: anahtar görseller, yönlendirme ve marka kimliği. mekânla konuşan, sade ve akılda kalıcı bir bütünlük.',
    service_4_title: 'konsept tasarım',
    service_4_desc: 'henüz fikir aşamasındaki projeler için kurgu ve hikaye üretiyorum. markanın anlatmak istediğini, deneyimlenebilir bir konsepte dönüştürüyorum.',

    // Service Detail
    service_detail_back: 'hizmetlere dön',
    service_detail_label: 'hizmet detayları',
    service_detail_1_subtitle: 'fikirden gerçekçi modele',
    service_detail_1_desc: 'mekânların, stantların ve sahne ögelerinin yüksek detaylı 3d modellerini üretiyorum. ölçeğiyle uyumlu, üretime hazır ve uygulanabilir bir dijital kurgu.',
    service_detail_2_subtitle: 'deneyime dönüşen mekânlar',
    service_detail_2_desc: 'etkinlik ve lansman alanlarını ışık, doku ve akış üzerinden kurguluyorum. ziyaretçiyi adım adım içine alan, markanın atmosferini birebir yaşatan mekânlar.',
    service_detail_3_subtitle: 'mekânla konuşan görsel dil',
    service_detail_3_desc: 'etkinliğin grafik dilini; anahtar görseller, tipografi ve yönlendirme ile bütünlüyorum. sade, net ve markayla uyumlu bir görsel kimlik.',
    service_detail_4_subtitle: 'kurgu ve hikaye',
    service_detail_4_desc: 'bir lansmanın ya da etkinliğin konseptini sıfırdan kurguluyorum. markanın mesajını, ziyaretçinin deneyimleyebileceği bir anlatıya dönüştüren ilk adım.',
    service_detail_references: 'örnek referanslar',
    service_detail_work: 'çalışma',

    // Gallery
    gallery_title: 'görsel arşiv',
    gallery_heading: 'estetik seçki.',
    gallery_back: 'geri dön',
    gallery_label: 'galeri',

    // About Me
    about_label: '/ hikayem',
    about_heading_1: 'sınırları',
    about_heading_2: 'kaldır.',
    about_text_1: 'bir 3d tasarımcısı olarak, boşluğu deneyimin atmosferi ile dolduruyorum. ışık, form ve hacmi kullanarak dijital evrende yaşayan deneyimler kurguluyor; sadece bir sahne değil, unutulmaz bir duyusal yolculuk tasarlıyorum. bakışların ötesindeki derinliği keşfetmeniz için buradayım.',
    about_text_2: 'eğitim hayatıma liseye kadar Denizli\'de devam edip, İstanbul\'da Maltepe Üniversitesi - Görsel İletişim Tasarımı (tam burslu) bölümünde tamamladım. mevcut olarak İstanbul\'da ikamet ediyorum.',
    about_explore: 'projeleri incele',
    about_back: 'geri dön',

    // Footer
    footer_available: 'yeni projeler için müsait',
    footer_cta: 'birlikte çalışalım.',
    footer_desc: 'dijital dünyada estetik ve fonksiyonu bir araya getirerek benzersiz deneyimler tasarlıyorum. her pikselde bir hikaye, her etkileşimde bir duygu.',
    footer_explore: 'keşfet',
    footer_link_services: 'hizmetler',
    footer_link_gallery: 'galeri',
    footer_link_about: 'ben kimim',
    footer_social: 'sosyal',
    footer_location: 'lokasyon',
    footer_location_city: 'istanbul, tr',
    footer_copyright: '© 2025 omk. design studio',
    footer_rights: 'tüm hakları saklıdır',
    footer_privacy: 'gizlilik politikası',
    footer_cookies: 'çerezler',

    // 404
    not_found_message: 'sayfa bulunamadı.',
    not_found_home: 'anasayfa',

    // Project gallery a11y
    project_gallery_prev: 'önceki görsel',
    project_gallery_next: 'sonraki görsel',

    // SEO
    seo_home_description: 'omk. — İstanbul merkezli bağımsız tasarım stüdyosu. 3D modelleme, mekan tasarımı, grafik ve konsept çalışmaları. Osman Metin Kaya tarafından kurgulanan görsel deneyimler.',
  },
  en: {
    // Navigation
    nav_projects: 'projects',
    nav_services: 'services',
    nav_gallery: 'gallery',
    nav_about: 'about me',
    nav_contact: 'contact',

    // Hero
    hero_phrase_1_line1: 'creative',
    hero_phrase_1_line2: 'experience.',
    hero_phrase_2_line1: 'limitless',
    hero_phrase_2_line2: 'forms.',
    hero_phrase_3_line1: 'creative',
    hero_phrase_3_line2: 'scenes.',
    hero_tagline: 'where aesthetics, technology and emotions meet.',
    hero_cta: 'explore projects',

    // Projects
    projects_heading: 'works',
    project_label: 'project',

    // Per-project data
    project_1_title: 'Škoda Zamanı',
    project_1_date: 'feb 2-7, 2025',
    project_1_location: 'Maxx Royal Belek Golf Resort',
    project_1_role: '3D Design, Experience Design, Development & Production',
    project_1_tech: 'Blender, AutoCAD, Adobe Illustrator',
    project_1_story: 'Škoda Zamanı, the first large-scale project I worked on, was a wonderful experience. For a full week we hosted dealers, departments, and executives from every corner of Türkiye. Maxx Royal Belek Golf Resort was redesigned from end to end for this experience. Through sessions, concerts, conferences, experience zones, and vehicle showcases, I worked to guide attendees step by step to every point of the experience. I carried this effort to a result with a tangible experience and concept designs.',
    project_1_main: 'A different world at every turn, this project let attendees live an unforgettable atmosphere.',
    project_1_vision: 'To carry the brand value to a higher level, the experience and design were flawlessly planned and executed.',
    project_2_title: 'Škoda D Charging Area Galataport',
    project_2_date: 'july 2025',
    project_2_location: 'Galataport, Istanbul',
    project_2_tagline: 'Experience Design & 3D Design',
    project_2_story: 'Launched in July 2025, the project was designed to stand apart from a standard charging station. Carrying the brand identity into a different atmosphere through a premium language, it continues to operate on Galataport\'s P1 level.',
    project_2_role: '3D Design, Experience Design, Development & Production',
    project_2_tech: 'Blender, AutoCAD, Adobe Illustrator',
    project_2_main: 'This project was designed from the ground up, in every detail, to carry the charging experience to a different place through its design language.',
    project_2_vision: 'Throughout the design and production process, the focus was on conveying the experience to the user seamlessly.',
    project_3_title: 'Space Talks',
    project_3_date: '-',
    project_3_location: 'Saha Expo 26, Istanbul',
    project_3_story: 'I designed the Space Talks concept as a space for sessions on space and science, where astronauts and notable figures would take part and give talks. Imagined within a 250-square-meter exhibition area, every corner of this space holds a story and an experience tied to space and the sky.',
    project_3_tagline: 'Concept Experience & 3D Art',
    project_3_role: 'Concept Design, Experience Design, 3D Modeling, Visual Concept Development',
    project_3_tech: 'Blender, Adobe Photoshop, Adobe Illustrator, AutoCAD',
    project_3_main: 'An experience that sweeps you off your feet.',
    project_3_vision: 'Designed with a vision centered on space — one that pulls the visitor away from earth.',
    project_4_title: 'iFFALCON Part Private Konsept',
    project_4_date: '-',
    project_4_location: 'Peninsula, Istanbul',
    project_4_tagline: 'Concept Design & 3D Modeling',
    project_4_role: 'Concept Design, 3D Design, 2D Design',
    project_4_tech: 'Adobe Photoshop, Adobe Illustrator, Blender',
    project_4_story: 'Conceived as a TV launch for iFFALCON along a concept party/launch line. The space was designed around experience, with a dedicated focus on the TV\'s target audience.',
    project_4_main: 'Designed around a spatial concept whose energy never drops.',
    project_4_vision: 'A concept launch that — with a design covering every point aimed at iFFALCON\'s target audience — draws the visitor into its own narrative.',
    project_5_title: 'Mercedes-Benz - İşin Yıldızları',
    project_5_date: '-',
    project_5_location: 'Peninsula, Istanbul',
    project_5_tagline: 'Modular Design & Roadshow',
    project_5_role: 'Modular Design, Planning, 3D Modeling, Concept Design',
    project_5_tech: 'Blender, Adobe Photoshop, Adobe Illustrator',
    project_5_story: 'For the commercial-vehicle roadshow planned with Mercedes-Benz, this project was designed to be practical for repeated assembly/disassembly and setup/teardown while staying true to the concept — with the aim of showcasing "İşin Yıldızları" (the Stars of Business).',
    project_5_main: 'Designed for the roadshow in every aspect.',
    project_5_vision: 'With its modular structure planned to reach every location, this build aims to introduce the brand\'s new series that keeps a finger on the pulse of commerce.',
    project_6_title: 'TCL SQD Mini Led Launch Concept Design',
    project_6_date: '-',
    project_6_location: 'Mandarin Oriental Bosphorus, Istanbul',
    project_6_tagline: 'Concept Design & 3D Design',
    project_6_role: 'Launch Concept Definition, 3D Design, Space Modeling',
    project_6_tech: 'Blender, Adobe Illustrator, Adobe Photoshop, AutoCAD',
    project_6_story: 'For the TCL brand, I prepared a dedicated launch concept for the new-technology SQD Mini LED TV. I designed the space end to end around this concept, striving for a design language that would both surprise and entertain the visitor. At the Mandarin Oriental Bosphorus, I reinforced this narrative with Istanbul\'s magnificent atmosphere.',
    project_6_main: 'A premium experience design merged with the unique atmosphere of the Bosphorus.',
    project_6_vision: 'To introduce and let people experience this cutting-edge product, in all its detail, from a creative standpoint within a different atmosphere.',
    project_7_title: 'Xiaomi RN15 Launch',
    project_7_date: 'Jan 19, 2025',
    project_7_location: 'Istanbul',
    project_7_tagline: 'Experience Design & 3D Design',
    project_7_role: 'Launch Concept, Experience Design, 3D Modeling, Space Design',
    project_7_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_7_story: 'For Xiaomi\'s new Redmi Note 15 series, I designed a holistic launch experience highlighting the product\'s power and durability. From the registration area to the experience zones, from the stage setup to the after party, I built the space end to end around this narrative — taking the visitor on a journey that experiences every feature of the product, step by step, through the "Titan power" theme.',
    project_7_main: 'An experience concept that makes the product\'s strength felt in every corner of the space.',
    project_7_vision: 'To introduce the Redmi Note 15\'s durability and performance story within a creative launch atmosphere that draws the visitor in.',
    project_8_title: 'Turkcell 5G Launch Internal Communication Event',
    project_8_date: '-',
    project_8_location: 'Istanbul',
    project_8_tagline: 'Experience Design & 3D Design',
    project_8_role: 'Event Concept, Experience Design, 3D Modeling, Space Design',
    project_8_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_8_story: 'For the internal communication event introducing Turkcell\'s 5G technology to its employees, I designed a holistic experience space. Foregrounding the brand\'s blue-and-yellow identity, I built the venue end to end — from the entrance portal to the experience and photo zones, from LED content walls to the stage setup. With the "This pride is yours, Turkcell" theme, I took the team on a journey that experiences the speed and excitement of 5G first-hand.',
    project_8_main: 'An internal-communication experience that makes the brand\'s energy felt in every corner.',
    project_8_vision: 'To introduce 5G\'s speed and technology story within a creative event atmosphere that draws the Turkcell team in.',
    project_9_title: 'Bioxcin - Nutraxin Stand',
    project_9_date: '-',
    project_9_location: '',
    project_9_tagline: 'Stand Design & 3D Modeling',
    project_9_role: 'Stand Design, Concept Design, 3D Modeling',
    project_9_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_9_story: 'I designed a trade-fair stand for Biota Laboratories\' Bioxcin and Nutraxin brands. I created a modular setup that brings Bioxcin\'s red and Nutraxin\'s navy identities into a single composition — foregrounding product display walls, consultation points, and brand storytelling. I aimed for a fluid experience space where visitors can comfortably explore both brands.',
    project_9_main: 'A modular stand setup that unites two brands\' identities into a single whole.',
    project_9_vision: 'To present the brands\' products and values within a warm, well-ordered fair experience that draws the visitor in.',
    project_10_title: 'Turkcell TV+ × HBO Max Launch',
    project_10_date: '-',
    project_10_location: 'Turkcell Küçükyalı Plaza B Block',
    project_10_tagline: 'Experience Design & 3D Design',
    project_10_role: 'Event Concept, Experience Design, 3D Modeling, Space Design',
    project_10_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_10_story: 'I designed a themed experience space celebrating the arrival of HBO Max content on Turkcell TV+. From the Central Perk of Friends to the Iron Throne of Game of Thrones, from the magical world of Harry Potter to other iconic scenes, I recreated the atmosphere of beloved productions one to one. I aimed for a setup that carries the visitor into a different universe at every corner, turning the "HBO Max content on TV+" message into an experience.',
    project_10_main: 'A themed experience that unites the universes of iconic productions in a single space.',
    project_10_vision: 'To announce HBO Max content meeting TV+ within a creative atmosphere that draws the visitor into beloved universes.',
    project_11_title: 'Škoda Vehicle Showcase Area Design - Trabzon',
    project_11_date: '-',
    project_11_location: 'Trabzon',
    project_11_tagline: 'Space Design & 3D Modeling',
    project_11_role: 'Stand Design, Space Design, 3D Modeling, Concept Design',
    project_11_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_11_story: 'For Škoda\'s vehicle showcase in Trabzon, I designed an open-air display and experience area. Bringing the brand\'s green, natural identity together with wood textures and a modular roof structure, I created a stage where the vehicles take the lead and visitors can wander freely. For the same area I developed two distinct concepts — one an enclosed wooden pavilion, the other an open-air tent setup.',
    project_11_main: 'A natural, modular open-air display where the vehicles are the heroes.',
    project_11_vision: 'To present Škoda\'s vehicle range within an inviting showcase atmosphere that matches the brand\'s natural identity.',
    project_12_title: 'Navee Launch Concept',
    project_12_date: '',
    project_12_location: 'Portaxe',
    project_12_tagline: 'Launch Concept & 3D Design',
    project_12_role: 'Launch Concept, Experience Design, 3D Modeling, Space Design',
    project_12_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_12_story: 'For Navee\'s "Momentum Starsphere"-themed scooter launch, I designed a holistic experience space. From the entrance arch to the experience parkour, from scooter display cages to the main stage, I built the venue end to end around this narrative. I aimed for a setup that conveys the brand\'s black-and-orange energy and sense of speed at every corner, drawing the visitor in step by step.',
    project_12_main: 'A themed launch experience that makes the energy of motion and speed felt at every corner.',
    project_12_vision: 'To introduce Navee\'s new series within a creative launch atmosphere that matches the brand\'s dynamic identity.',
    project_13_title: 'Turkcell Pasaj Stand Design',
    project_13_date: '',
    project_13_location: '',
    project_13_tagline: 'Stand Design & 3D Modeling',
    project_13_role: 'Stand Design, Concept Design, 3D Modeling',
    project_13_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_13_story: 'For Pasaj, Turkcell\'s e-commerce brand, I designed a compact 3x3-meter event stand. I brought the brand\'s yellow-and-navy identity together in a single setup — with product display shelves, a "Spin the wheel, win a gift" interactive screen, and a "Pasaj Kafe" lounge corner. I aimed for a functional stand that offers display, experience, and conversation all within a limited footprint.',
    project_13_main: 'A stand setup that combines display, play, and conversation within a compact 3x3 footprint.',
    project_13_vision: 'To carry Pasaj\'s digital-shopping energy into an inviting, interactive stand experience within a limited space.',
    project_14_title: 'Kärcher Stand Design',
    project_14_date: '',
    project_14_location: '',
    project_14_tagline: 'Modular Stand & 3D Design',
    project_14_role: 'Stand Design, Modular System Design, 3D Modeling, Concept Design',
    project_14_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_14_story: 'For Kärcher, I designed a modular stand that can be placed inside shopping malls. Built around a circular LED ring and the brand\'s yellow-and-black identity, the stand presents living-space setups such as kitchen and bathroom to visitors in 360° thanks to its moving, rotating floor at the center. With its easy-to-assemble, transportable modular structure, I aimed for a system adaptable to different mall spaces.',
    project_14_main: 'A 360° display stand adaptable to different mall spaces with its rotating floor and modular structure.',
    project_14_vision: 'To present Kärcher\'s cleaning power to mall visitors interactively, through a moving, modular stand.',
    project_15_title: 'Kärcher Mobile Caravan - Dirty Corner Challenge',
    project_15_date: '',
    project_15_location: '',
    project_15_tagline: 'Mobile Activation & 3D Design',
    project_15_role: 'Mobile Stand Design, Concept Design, 3D Modeling, Vehicle Wrap',
    project_15_tech: 'Blender, AutoCAD, Adobe Illustrator, Adobe Photoshop',
    project_15_story: 'For Kärcher\'s "Kirli Köşe Challenge" activation, I designed a mobile caravan-stand built onto a vehicle. With its side panels opening up, the structure turns its interior living-space setup (living room, kitchen) into a display stage, carrying the brand from street to street. By integrating the yellow Kärcher identity into the vehicle wrap, I aimed for an inviting setup that can travel to different locations and demonstrate the product\'s cleaning power on the spot.',
    project_15_main: 'A mobile activation that opens into a living space and carries the brand to the street.',
    project_15_vision: 'To bring Kärcher\'s cleaning power directly to users through a mobile caravan that travels from city to city.',
    project_detail_label: 'project',
    project_digital_exp: 'digital experience & 3d art',
    project_story_title: 'story',
    project_story_text: 'this journey is not just a design process; it is the story of an idea taking shape. at every stage, we aimed to deepen the connection established with the user.',
    project_role_title: 'role',
    project_role_desc: 'art direction, ui design, development',
    project_tech_title: 'technologies',
    project_main_desc: 'this project was designed as an experience that pushes the boundaries of aesthetics and function in the digital world. every pixel was carefully placed for the user to feel the atmosphere.',
    project_vision_title: 'vision & execution.',
    project_vision_text: 'our focus during the design process was to reflect the brand\'s values in their purest form. by balancing minimalism and brutalism, we aimed to leave a lasting impression.',
    project_gallery: 'gallery',

    // Atmospheric quote
    atmospheric_quote: 'step beyond the boundaries of an image and immerse yourself in the volume of an atmosphere.',

    // Services
    services_title: 'our services',
    services_heading: 'creative solutions.',
    services_back: 'go back',
    services_label: 'services',
    services_detail_btn: 'view details',
    services_cta_title: 'let\'s bring your dream',
    services_cta_title2: 'project to life together.',
    services_cta_btn: 'get in touch',
    service_1_title: '3d modeling',
    service_1_desc: 'i turn spaces, stands and stage elements into realistic 3d models. before an idea is even built, it becomes visible — down to its scale, texture and light.',
    service_2_title: '3d space design',
    service_2_desc: 'i design launch, event and exhibition spaces end to end. with light, texture and staging, i turn a brand\'s spirit into an experience the visitor walks through.',
    service_3_title: 'graphic design',
    service_3_desc: 'i build the visual language of an event: key visuals, wayfinding and brand identity. a clean, memorable whole that speaks with the space.',
    service_4_title: 'concept design',
    service_4_desc: 'i create the narrative and story for projects still in the ideation phase, turning what a brand wants to say into an experienceable concept.',

    // Service Detail
    service_detail_back: 'back to services',
    service_detail_label: 'service details',
    service_detail_1_subtitle: 'from idea to a realistic model',
    service_detail_1_desc: 'i produce high-detail 3d models of spaces, stands and stage elements. a digital build that matches its real scale — production-ready and buildable.',
    service_detail_2_subtitle: 'spaces that become an experience',
    service_detail_2_desc: 'i stage event and launch spaces through light, texture and flow. spaces that draw the visitor in step by step and convey the brand\'s atmosphere first-hand.',
    service_detail_3_subtitle: 'a visual language that speaks with the space',
    service_detail_3_desc: 'i unify an event\'s graphic language through key visuals, typography and wayfinding. a clean, clear identity that stays true to the brand.',
    service_detail_4_subtitle: 'narrative and story',
    service_detail_4_desc: 'i build the concept of a launch or event from scratch — the first step that turns a brand\'s message into a story the visitor can experience.',
    service_detail_references: 'example references',
    service_detail_work: 'work',

    // Gallery
    gallery_title: 'visual archive',
    gallery_heading: 'aesthetic selection.',
    gallery_back: 'go back',
    gallery_label: 'gallery',

    // About Me
    about_label: '/ my story',
    about_heading_1: 'break',
    about_heading_2: 'limits.',
    about_text_1: 'as a 3d designer, I fill the void with the atmosphere of experience. using light, form and volume, I craft experiences that live in the digital universe; I design not just a scene, but an unforgettable sensory journey. I am here for you to discover the depth beyond the gaze.',
    about_text_2: 'I continued my education in Denizli until high school, and completed it at Maltepe University - Visual Communication Design (full scholarship) department in Istanbul. I currently reside in Istanbul.',
    about_explore: 'explore projects',
    about_back: 'go back',

    // Footer
    footer_available: 'available for new projects',
    footer_cta: 'let\'s work together.',
    footer_desc: 'I design unique experiences by bringing aesthetics and function together in the digital world. a story in every pixel, an emotion in every interaction.',
    footer_explore: 'explore',
    footer_link_services: 'services',
    footer_link_gallery: 'gallery',
    footer_link_about: 'about me',
    footer_social: 'social',
    footer_location: 'location',
    footer_location_city: 'istanbul, tr',
    footer_copyright: '© 2025 omk. design studio',
    footer_rights: 'all rights reserved',
    footer_privacy: 'privacy policy',
    footer_cookies: 'cookies',

    // 404
    not_found_message: 'page not found.',
    not_found_home: 'home',

    // Project gallery a11y
    project_gallery_prev: 'previous image',
    project_gallery_next: 'next image',

    // SEO
    seo_home_description: 'omk. — Istanbul-based independent design studio. 3D modeling, spatial design, graphic and concept work by Osman Metin Kaya.',
  }
} as const;

export type TranslationKey = keyof typeof translations.tr;

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'tr',
  setLang: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readStoredLang);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, [lang]);

  const t = (key: TranslationKey): string => {
    // Tanımlı boş string ('') değerini boş döndür — '|| fallback' kullanırsak
    // boş bir alan (ör. tarihi olmayan proje) anahtarın kendisini gösterirdi.
    const v = translations[lang][key];
    if (v !== undefined) return v;
    const fallback = translations.tr[key];
    return fallback !== undefined ? fallback : key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
