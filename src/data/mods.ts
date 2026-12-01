export type AtmosphereMode =
  | "parchment"
  | "crt"
  | "crimson"
  | "brass"
  | "olive"
  | "anthracite";

export type ModStatus = "Aktif Geliştirme" | "Yayında" | "Alfa / Prototip" | "Revizyon";

export interface ModTheme {
  accent: string;
  secondary: string;
  surfaceTint: string;
  badgeBg: string;
  atmosphere: AtmosphereMode;
  eraLabel: string;
}

export interface ModLeader {
  id: string;
  name: string;
  title: string;
  ideology: string;
  traits: string[];
  bio: string;
  portraitPath: string;
  monogram: string;
}

export interface FocusNodeData {
  id: string;
  title: string;
  days: number;
  branch: string;
  icon: "sword" | "factory" | "crown" | "shield" | "scroll" | "radio" | "anchor" | "flame";
  effect: string;
  position: { x: number; y: number };
}

export interface FocusEdgeData {
  id: string;
  source: string;
  target: string;
  mutuallyExclusive?: boolean;
}

export interface MapRegionNote {
  id: string;
  name: string;
  coords: [number, number]; // [lng, lat]
  controlStatus: string;
  strategicNote: string;
  factories: string;
  manpower: string;
}

export interface WorldNewsEvent {
  newspaperName: string;
  date: string;
  headline: string;
  subheadline: string;
  body: string;
  optionText: string;
  optionEffects: string[];
}

export interface Hoi4Mod {
  id: string;
  slug: string;
  codeName: string;
  title: string;
  subtitle: string;
  era: string;
  timelineOrder: number;
  focusTag: string;
  status: ModStatus;
  version: string;
  summary: string;
  assetDir: string;
  theme: ModTheme;
  worldNews: WorldNewsEvent;
  leaders: ModLeader[];
  focusTree: {
    nodes: FocusNodeData[];
    edges: FocusEdgeData[];
  };
  mapConfig: {
    center: [number, number];
    zoom: number;
    regions: MapRegionNote[];
  };
}

export const HOI4_MODS: Hoi4Mod[] = [
  {
    id: "sevr-trabzon",
    slug: "sevr-trabzon",
    codeName: "OP-TRB-1936",
    title: "Sevr'den Doğan Trabzon",
    subtitle: "Karadeniz Merkezli Direniş ve Yeniden Doğuş",
    era: "1936",
    timelineOrder: 1,
    focusTag: "Alternatif Tarih // Sevr Kırılması",
    status: "Aktif Geliştirme",
    version: "v0.9.4",
    summary:
      "Sevr Antlaşması sonrası parçalanan Anadolu haritasında, Karadeniz dağlarından yükselen bağımsız Trabzon hükümetinin meşruiyet, deniz hakimiyeti ve Anadolu birliği mücadelesini konu alır.",
    assetDir: "/mods/sevr-trabzon",
    theme: {
      accent: "#7c2d3b", // Bordo
      secondary: "#2b5c8f", // Mavi
      surfaceTint: "rgba(124, 45, 59, 0.14)",
      badgeBg: "rgba(43, 92, 143, 0.22)",
      atmosphere: "parchment",
      eraLabel: "PARŞÖMEN & BORDO-MAVİ // 1936",
    },
    worldNews: {
      newspaperName: "KARADENİZ HAKİMİYET-İ MİLLİYE",
      date: "14 OCAK 1936",
      headline: "TRABZON MECLİSİ SEVR STATÜKOSUNU TANIMADIĞINI İLAN ETTİ",
      subheadline: "Doğu Karadeniz hattında seferberlik ve liman tahkimatı başladı",
      body: "Sevr'in çizdiği dar sınırların gölgesinde yıllardır süren diplomatik abluka, Trabzon limanında toplanan Olağanüstü Müdafaa Şurası ile resmen kırıldı. Bordo-mavi sancak altında birleşen yerel milisler ve eski Harbiye subayları, Zigana geçidinden Batum sınırına kadar tüm stratejik hatları kontrol altına aldı.",
      optionText: "Karadeniz'in suları yeniden bizimle yükselecek.",
      optionEffects: [
        "+12% Savaş Desteği",
        "+75 Siyasi Güç",
        "Trabzon & Rize'de +2 Kıyı Tahkimatı",
        "'Sevr Prangası' ulusal ruhu kaldırılır",
      ],
    },
    leaders: [
      {
        id: "trb-1",
        name: "Miralay Faik Kemal",
        title: "Trabzon Müdafaa Reisi",
        ideology: "Milli Direniş / Askeri Konsey",
        traits: ["Karadeniz Kaplanı", "Lojistik Dehası"],
        bio: "İstiklal Harbi kadrolarından kopup Doğu Karadeniz savunmasını örgütleyen kurmay komutan.",
        portraitPath: "/mods/sevr-trabzon/leader-faik.png",
        monogram: "FK",
      },
      {
        id: "trb-2",
        name: "Hüseyin Avni Bey",
        title: "Meclis-i Mebusan Sözcüsü",
        ideology: "Parlamenter Cumhuriyetçi",
        traits: ["Ateşli Hatip", "Anayasa Mimarı"],
        bio: "Sivil meşruiyeti ve dış ticaret koridorlarını açık tutmaya çalışan diplomatik kanat lideri.",
        portraitPath: "/mods/sevr-trabzon/leader-avni.png",
        monogram: "HA",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "trb-f1",
          title: "Zigana Müdafaasını Kur",
          days: 70,
          branch: "Askeri",
          icon: "shield",
          effect: "Trabzon-Gümüşhane hattına +3 Kara Tahkimatı ve 2 Dağcı Tümeni ekler.",
          position: { x: 250, y: 20 },
        },
        {
          id: "trb-f2",
          title: "Trabzon Tersanesi",
          days: 70,
          branch: "Donanma",
          icon: "anchor",
          effect: "+2 Tersane ve Karadeniz konvoy koruma bonusu (%15) sağlar.",
          position: { x: 60, y: 150 },
        },
        {
          id: "trb-f3",
          title: "Bordo-Mavi Seferberlik",
          days: 70,
          branch: "Politik",
          icon: "crown",
          effect: "İnsan gücü yasasını 'Sınırlı Zorunlu Askerlik' seviyesine yükseltir.",
          position: { x: 250, y: 150 },
        },
        {
          id: "trb-f4",
          title: "Sürmene Çelik Atölyeleri",
          days: 70,
          branch: "Sanayi",
          icon: "factory",
          effect: "+2 Askeri Fabrika ve Piyade Ekipmanı üretim hızında +10% artış.",
          position: { x: 440, y: 150 },
        },
        {
          id: "trb-f5",
          title: "Anadolu'ya Yürüyüş",
          days: 70,
          branch: "Genişleme",
          icon: "sword",
          effect: "Erzurum, Sivas ve Samsun üzerinde hak iddiası ve savaş hedefi açar.",
          position: { x: 250, y: 290 },
        },
      ],
      edges: [
        { id: "trb-e1", source: "trb-f1", target: "trb-f2" },
        { id: "trb-e2", source: "trb-f1", target: "trb-f3" },
        { id: "trb-e3", source: "trb-f1", target: "trb-f4" },
        { id: "trb-e4", source: "trb-f2", target: "trb-f5" },
        { id: "trb-e5", source: "trb-f3", target: "trb-f5" },
        { id: "trb-e6", source: "trb-f4", target: "trb-f5" },
      ],
    },
    mapConfig: {
      center: [39.7168, 41.0027],
      zoom: 6.2,
      regions: [
        {
          id: "reg-trabzon",
          name: "Trabzon Karargahı",
          coords: [39.7168, 41.0027],
          controlStatus: "Tam Kontrol // Başkent",
          strategicNote: "Liman ikmali ve Zigana savunma hattının merkezi.",
          factories: "4 Sivil / 3 Askeri / 2 Tersane",
          manpower: "420K",
        },
        {
          id: "reg-erzurum",
          name: "Erzurum Yaylası",
          coords: [41.2769, 39.9043],
          controlStatus: "İhtilaflı Sınır",
          strategicNote: "Doğu Anadolu kapısı; kış şartlarında zırhlı hareketi kısıtlı.",
          factories: "2 Sivil / 1 Askeri",
          manpower: "310K",
        },
        {
          id: "reg-samsun",
          name: "Samsun Koridoru",
          coords: [36.33, 41.2867],
          controlStatus: "Hedef Bölge",
          strategicNote: "Batı Karadeniz ve Orta Anadolu'ya açılan lojistik köprü.",
          factories: "3 Sivil / 2 Askeri",
          manpower: "510K",
        },
      ],
    },
  },
  {
    id: "turkey-eclipse",
    slug: "turkey-eclipse",
    codeName: "OP-ECL-1936",
    title: "Turkey: Eclipse",
    subtitle: "Küresel Kriz Gölgesinde Yüksek Gerilimli Diplomasi",
    era: "1936 - 1948",
    timelineOrder: 2,
    focusTag: "Karanlık Diplomasi // İç Siyaset",
    status: "Yayında",
    version: "v1.4.2",
    summary:
      "II. Dünya Savaşı yaklaşırken Türkiye'yi sadece dış cephelerde değil; istihbarat ağları, gizli antlaşmalar, boğaz krizi ve iç politik kırılmalar üzerinden yönettiğiniz yüksek tansiyonlu strateji modu.",
    assetDir: "/mods/turkey-eclipse",
    theme: {
      accent: "#9e2a2b", // Koyu Kızıl
      secondary: "#c5a059", // Altın
      surfaceTint: "rgba(158, 42, 43, 0.14)",
      badgeBg: "rgba(197, 160, 89, 0.18)",
      atmosphere: "crimson",
      eraLabel: "KOYU KIZIL & ALTIN // 1936-1948",
    },
    worldNews: {
      newspaperName: "ULUSAL İSTİHBARAT BÜLTENİ",
      date: "20 TEMMUZ 1936",
      headline: "BOĞAZLARDA GÖLGE OYUNU: ANKARA İKİLİ DENGEYİ BOZUYOR",
      subheadline: "Montrö sonrası gizli protokoller büyükelçiliklerde alarm zillerini çaldırdı",
      body: "Avrupa başkentleri yaklaşan fırtınaya hazırlanırken, Ankara'da kapalı kapılar ardında yürütülen yeni diplomatik doktrin dış basına sızdı. Hem Mihver hem Müttefik temsilcilikleri Çankaya'nın nihai tarafını çözmeye çalışıyor.",
      optionText: "Gölgede kalan, masadaki kuralları belirler.",
      optionEffects: [
        "+1 İstihbarat Ajansı Yuvası",
        "-5% Tüketim Malları Fabrikası",
        "Gizli Diplomasi Kararları Açılır",
      ],
    },
    leaders: [
      {
        id: "ecl-1",
        name: "İsmet İnönü",
        title: "Cumhurbaşkanı & Milli Şef",
        ideology: "Devletçi Otoriter Merkez",
        traits: ["Diplomatik Satranç Ustası", "Temkinli Stratejist"],
        bio: "İki blok arasında denge siyaseti yürütürken iç muhalefeti sıkı kontrol altında tutar.",
        portraitPath: "/mods/turkey-eclipse/leader-inonu.png",
        monogram: "İİ",
      },
      {
        id: "ecl-2",
        name: "Mareşal Fevzi Çakmak",
        title: "Genelkurmay Başkanı",
        ideology: "Askeri Doktrin Muhafızı",
        traits: ["Savunma Doktrini", "Yaşlı Kurt"],
        bio: "Trakya Çakmak Hattı'nı inşa eden ve ordunun siyaset üstü gücünü temsil eden komutan.",
        portraitPath: "/mods/turkey-eclipse/leader-cakmak.png",
        monogram: "FÇ",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "ecl-f1",
          title: "Çakmak Hattı Tahkimatı",
          days: 70,
          branch: "Savunma",
          icon: "shield",
          effect: "Edirne ve Kırklareli'nde +4 Kara Tahkimatı inşa eder.",
          position: { x: 240, y: 20 },
        },
        {
          id: "ecl-f2",
          title: "Ankara İstihbarat Şubesi",
          days: 70,
          branch: "İstihbarat",
          icon: "radio",
          effect: "Şifre çözme +25%, ajan yakalama bonusu +15%.",
          position: { x: 70, y: 150 },
        },
        {
          id: "ecl-f3",
          title: "Krom & Wolfram Karteli",
          days: 70,
          branch: "Ekonomi",
          icon: "factory",
          effect: "Müttefik ve Mihver'e kaynak satışı üzerinden +3 Sivil Fabrika.",
          position: { x: 410, y: 150 },
        },
        {
          id: "ecl-f4",
          title: "Gölge Protokolü",
          days: 70,
          branch: "Diplomasi",
          icon: "flame",
          effect: "Balkan Paktı veya Bağımsız Güvenlik Bloğu kurma kararını açar.",
          position: { x: 240, y: 280 },
        },
      ],
      edges: [
        { id: "ecl-e1", source: "ecl-f1", target: "ecl-f2" },
        { id: "ecl-e2", source: "ecl-f1", target: "ecl-f3" },
        { id: "ecl-e3", source: "ecl-f2", target: "ecl-f4" },
        { id: "ecl-e4", source: "ecl-f3", target: "ecl-f4" },
      ],
    },
    mapConfig: {
      center: [32.8597, 39.9334],
      zoom: 5.5,
      regions: [
        {
          id: "reg-edirne",
          name: "Trakya / Çakmak Hattı",
          coords: [26.5557, 41.6771],
          controlStatus: "Yüksek Alarm",
          strategicNote: "Balkan sınırında ana savunma bariyeri.",
          factories: "2 Sivil / 3 Askeri",
          manpower: "380K",
        },
        {
          id: "reg-istanbul",
          name: "İstanbul Boğazı",
          coords: [28.9784, 41.0082],
          controlStatus: "Tahkimli Bölge",
          strategicNote: "Karadeniz ticaretinin kilidi, ağır kıyı bataryaları.",
          factories: "7 Sivil / 4 Askeri / 3 Tersane",
          manpower: "920K",
        },
      ],
    },
  },
  {
    id: "better-turkey-new-rise",
    slug: "better-turkey-new-rise",
    codeName: "OP-NR-1936",
    title: "Better Turkey: New Rise",
    subtitle: "Yenilenmiş Odak Ağacı, Sanayi ve Ordu Reformları",
    era: "1936+",
    timelineOrder: 3,
    focusTag: "Büyük Revizyon // Sanayi & Ordu",
    status: "Yayında",
    version: "v2.1.0",
    summary:
      "Türkiye'nin tarihsel ve alternatif yükseliş rotalarını baştan aşağı yenileyen kapsamlı genişletme: beş yıllık kalkınma planları, yerli savunma sanayii ve modernize edilmiş komuta kademesi.",
    assetDir: "/mods/better-turkey-new-rise",
    theme: {
      accent: "#c5a059", // Altın
      secondary: "#6b705c", // Haki
      surfaceTint: "rgba(197, 160, 89, 0.12)",
      badgeBg: "rgba(107, 112, 92, 0.25)",
      atmosphere: "brass",
      eraLabel: "ALTIN & HAKİ // 1936+",
    },
    worldNews: {
      newspaperName: "CUMHURİYET KALKINMA GAZETESİ",
      date: "03 MART 1937",
      headline: "İKİNCİ BEŞ YILLIK SANAYİ HAMLESİ ANADOLU'YU ŞAHA KALDIRIYOR",
      subheadline: "Karabük, Kırıkkale ve Kayseri tesisleri tam kapasite üretime geçti",
      body: "Devlet yatırımları ve demiryolu ağının Anadolu içlerine uzanmasıyla birlikte Türkiye, tarım ekonomisinden ağır sanayi ve mekanize ordu doktrinine geçişin ilk somut meyvelerini veriyor.",
      optionText: "Demir ağlarla örülü yeni bir güç doğuyor.",
      optionEffects: [
        "+4 Sivil Fabrika (Anadolu)",
        "İnşaat Hızı +15%",
        "Araştırma Yuvası +1",
      ],
    },
    leaders: [
      {
        id: "nr-1",
        name: "Mustafa Kemal Atatürk",
        title: "Cumhurbaşkanı",
        ideology: "Kemalist Modernleşme",
        traits: ["Başkomutan", "İnkılapçı Vizyon"],
        bio: "Modern sanayi ve tam bağımsız savunma doktrinini devlet politikası haline getiren kurucu lider.",
        portraitPath: "/mods/better-turkey-new-rise/leader-ataturk.png",
        monogram: "MK",
      },
      {
        id: "nr-2",
        name: "Celâl Bayar",
        title: "Ekonomi & Sanayi Vekili",
        ideology: "Kalkınmacı Reformcu",
        traits: ["Sanayi Kaptanı", "Altyapı Planlayıcısı"],
        bio: "Bankacılık ve ağır sanayi yatırımlarının hızlandırılmasında kilit rol oynar.",
        portraitPath: "/mods/better-turkey-new-rise/leader-bayar.png",
        monogram: "CB",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "nr-f1",
          title: "Kırıkkale Mühimmat Kompleksi",
          days: 70,
          branch: "Sanayi",
          icon: "factory",
          effect: "+3 Askeri Fabrika ve Topçu/Piyade araştırma bonusu %100.",
          position: { x: 140, y: 20 },
        },
        {
          id: "nr-f2",
          title: "Kayseri Tayyare Fabrikası",
          days: 70,
          branch: "Hava Kuvvetleri",
          icon: "flame",
          effect: "Avcı uçağı üretim maliyeti -10%, +2 Hava Üssü.",
          position: { x: 360, y: 20 },
        },
        {
          id: "nr-f3",
          title: "Zırhlı Birlik Doktrini",
          days: 70,
          branch: "Ordu",
          icon: "sword",
          effect: "2x Zırhlı Teknolojisi %100 bonusu ve Mekanize Tümen şablonu.",
          position: { x: 250, y: 160 },
        },
        {
          id: "nr-f4",
          title: "Bölgesel Liderlik Doktrini",
          days: 70,
          branch: "Diplomasi",
          icon: "crown",
          effect: "Sadabad ve Balkan İttifakı'nı tam askeri bloğa dönüştürür.",
          position: { x: 250, y: 290 },
        },
      ],
      edges: [
        { id: "nr-e1", source: "nr-f1", target: "nr-f3" },
        { id: "nr-e2", source: "nr-f2", target: "nr-f3" },
        { id: "nr-e3", source: "nr-f3", target: "nr-f4" },
      ],
    },
    mapConfig: {
      center: [33.5, 39.2],
      zoom: 5.4,
      regions: [
        {
          id: "reg-ankara",
          name: "Ankara & Kırıkkale",
          coords: [33.5153, 39.8468],
          controlStatus: "Sanayi Kalbi",
          strategicNote: "Mühimmat, çelik ve lojistik dağıtım üssü.",
          factories: "6 Sivil / 5 Askeri",
          manpower: "640K",
        },
        {
          id: "reg-kayseri",
          name: "Kayseri Hava Üssü",
          coords: [35.4875, 38.7312],
          controlStatus: "Üretim Merkezi",
          strategicNote: "Uçak montaj hangarları ve orta Anadolu eğitim sahası.",
          factories: "4 Sivil / 3 Askeri",
          manpower: "390K",
        },
      ],
    },
  },
  {
    id: "make-better-more-turkey",
    slug: "make-better-more-turkey",
    codeName: "OP-MBT-1936",
    title: "Make Better More Turkey",
    subtitle: "Vanilla Deneyimini Derinleştiren Kararlar & Danışmanlar",
    era: "1936+",
    timelineOrder: 4,
    focusTag: "Vanilla+ // Kararlar & Eventler",
    status: "Yayında",
    version: "v1.8.5",
    summary:
      "Vanilla Türkiye ruhunu bozmadan yeni siyasi danışmanlar, dinamik eyalet kararları, tarihi olay zincirleri ve dengeli askeri bonuslarla oynanışı zenginleştiren mod.",
    assetDir: "/mods/make-better-more-turkey",
    theme: {
      accent: "#5f8d4e", // Askeri Yeşil
      secondary: "#a4be7b",
      surfaceTint: "rgba(95, 141, 78, 0.14)",
      badgeBg: "rgba(95, 141, 78, 0.2)",
      atmosphere: "olive",
      eraLabel: "ASKERİ YEŞİL // VANILLA+",
    },
    worldNews: {
      newspaperName: "ANADOLU AJANSI BÜLTENİ",
      date: "11 EKİM 1938",
      headline: "VILAYET REFORMU VE YENİ KURMAY HEYETİ GÖREVE BAŞLADI",
      subheadline: "Yerel kaynak seferberliği ve demiryolu kararnameleri yürürlükte",
      body: "Genelkurmay ve İçişleri Vekaleti'nin ortak kararıyla vilayet bazlı üretim teşvikleri devreye alındı. Yeni atanan saha komutanları ve ekonomi danışmanları, ordu ikmal zincirini hızlandırıyor.",
      optionText: "Her vilayet kendi cephesinin teminatıdır.",
      optionEffects: [
        "Eyalet Yatırım Kararları +8",
        "Komuta Gücü Kazanımı +0.25/gün",
        "İstikrar +8%",
      ],
    },
    leaders: [
      {
        id: "mbt-1",
        name: "Kazım Karabekir",
        title: "Doğu Cephesi Müfettişi",
        ideology: "Askeri Reformcu",
        traits: ["Dağ Savaşı Uzmanı", "Eğitimci Komutan"],
        bio: "Kış ve dağ muharebesi eğitimlerini tüm Anadolu ordusuna yayan tecrübeli komutan.",
        portraitPath: "/mods/make-better-more-turkey/leader-karabekir.png",
        monogram: "KK",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "mbt-f1",
          title: "Vilayet Teşvik Kararnamesi",
          days: 70,
          branch: "Kararlar",
          icon: "scroll",
          effect: "Her 90 günde bir eyalet altyapısı geliştirme kararını açar.",
          position: { x: 240, y: 20 },
        },
        {
          id: "mbt-f2",
          title: "Harbiye Kurmay Akademisi",
          days: 70,
          branch: "Kurmay",
          icon: "shield",
          effect: "Ordu Deneyimi +35 ve Doktrin Maliyeti -15%.",
          position: { x: 120, y: 150 },
        },
        {
          id: "mbt-f3",
          title: "Zonguldak Kömür Havzası",
          days: 70,
          branch: "Kaynak",
          icon: "factory",
          effect: "Çelik +12, Altyapı +2 (Kastamonu/Zonguldak).",
          position: { x: 360, y: 150 },
        },
      ],
      edges: [
        { id: "mbt-e1", source: "mbt-f1", target: "mbt-f2" },
        { id: "mbt-e2", source: "mbt-f1", target: "mbt-f3" },
      ],
    },
    mapConfig: {
      center: [31.7, 41.4],
      zoom: 5.8,
      regions: [
        {
          id: "reg-zonguldak",
          name: "Zonguldak Havzası",
          coords: [31.7987, 41.4564],
          controlStatus: "Enerji & Kömür Üssü",
          strategicNote: "Çelik üretimi ve demiryolu ikmalinin yakıt damarı.",
          factories: "3 Sivil / 1 Askeri",
          manpower: "270K",
        },
      ],
    },
  },
  {
    id: "turkey-mod",
    slug: "turkey-mod",
    codeName: "OP-TRK-CORE",
    title: "TurkeyMod",
    subtitle: "Çekirdek Mekanikler, Özel Event Zincirleri ve Denge",
    era: "1936+",
    timelineOrder: 5,
    focusTag: "Çekirdek Revizyon // Denge & Event",
    status: "Revizyon",
    version: "v1.2.0",
    summary:
      "Çekirdek Türkiye mekaniklerini sade, akıcı ve rekabetçi çok oyunculu/tek oyunculu denge standartlarına göre yeniden yapılandıran temel mod.",
    assetDir: "/mods/turkey-mod",
    theme: {
      accent: "#b08d57", // Pirinç
      secondary: "#525852", // Antrasit
      surfaceTint: "rgba(176, 141, 87, 0.12)",
      badgeBg: "rgba(82, 88, 82, 0.25)",
      atmosphere: "anthracite",
      eraLabel: "ANTRASİT & PİRİNÇ // ÇEKİRDEK",
    },
    worldNews: {
      newspaperName: "RESMİ HARP CERİDESİ",
      date: "01 OCAK 1936",
      headline: "GENELKURMAY ÇEKİRDEK SEFERBERLİK PROTOKOLÜNÜ ONAYLADI",
      subheadline: "Bölgesel denge ve hızlı odak süreleri standartlaştırıldı",
      body: "Uzun ve hantal bürokratik süreçler yerine 35 ve 70 günlük net odak adımlarına geçildi. Yeni event zincirleri, bölgesel komşularla diplomatik etkileşimi doğrudan harita üzerinden yönetmeyi mümkün kılıyor.",
      optionText: "Disiplin ve denge her şeyin önündedir.",
      optionEffects: [
        "Odak Süreleri Optimize Edildi",
        "Başlangıç Tümen Şablonları Güncellendi",
        "+50 Ordu Deneyimi",
      ],
    },
    leaders: [
      {
        id: "trk-1",
        name: "Fahrettin Altay",
        title: "Süvari & Zırhlı Kolordu Komutanı",
        ideology: "Profesyonel Ordu",
        traits: ["Hızlı Taarruz", "Süvari Ustası"],
        bio: "Yüksek hareket kabiliyetine dayalı manevra harbi doktrinini savunan saha generali.",
        portraitPath: "/mods/turkey-mod/leader-altay.png",
        monogram: "FA",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "trk-f1",
          title: "Çekirdek Ordu Standardı",
          days: 35,
          branch: "Doktrin",
          icon: "sword",
          effect: "Piyade Organizasyonu +5% ve İkmal Tüketimi -8%.",
          position: { x: 240, y: 20 },
        },
        {
          id: "trk-f2",
          title: "İzmir Liman Modernizasyonu",
          days: 70,
          branch: "Ekonomi",
          icon: "anchor",
          effect: "+2 Tersane ve +2 Sivil Fabrika (İzmir).",
          position: { x: 240, y: 160 },
        },
      ],
      edges: [{ id: "trk-e1", source: "trk-f1", target: "trk-f2" }],
    },
    mapConfig: {
      center: [27.1428, 38.4237],
      zoom: 6,
      regions: [
        {
          id: "reg-izmir",
          name: "İzmir Liman Bölgesi",
          coords: [27.1428, 38.4237],
          controlStatus: "Lojistik Merkezi",
          strategicNote: "Ege ticaret ve amfibi savunma üssü.",
          factories: "5 Sivil / 2 Askeri / 2 Tersane",
          manpower: "590K",
        },
      ],
    },
  },
  {
    id: "12-eylul-1980",
    slug: "12-eylul-1980",
    codeName: "OP-MGK-1980",
    title: "12 Eylül 1980",
    subtitle: "Sıkıyönetim Kararları, İç Gerginlik ve Alternatif Rotalar",
    era: "1980",
    timelineOrder: 6,
    focusTag: "Soğuk Savaş // Sıkıyönetim",
    status: "Alfa / Prototip",
    version: "v0.6.1",
    summary:
      "1980 Türkiye'sinin politik kutuplaşması, 12 Eylül askeri müdahalesi, sıkıyönetim komutanlıkları ve Soğuk Savaş'ın son döneminde Türkiye'nin alabileceği alternatif rejim rotalarını işleyen modern dönem modu.",
    assetDir: "/mods/12-eylul-1980",
    theme: {
      accent: "#6e8b74", // Sıkıyönetim Gri-Yeşili
      secondary: "#a9b4ac",
      surfaceTint: "rgba(110, 139, 116, 0.14)",
      badgeBg: "rgba(110, 139, 116, 0.22)",
      atmosphere: "crt",
      eraLabel: "SIKIYÖNETİM GRİ-YEŞİLİ & CRT // 1980",
    },
    worldNews: {
      newspaperName: "TRT RADYO & TELEVİZYON BİLDİRİSİ",
      date: "12 EYLÜL 1980 // 04:00",
      headline: "TÜRK SİLAHLI KUVVETLERİ YÖNETİME EL KOYDU",
      subheadline: "1 Numaralı Bildiri: Tüm yurtta sıkıyönetim ve sokağa çıkma yasağı ilan edildi",
      body: "Milli Güvenlik Konseyi, artan iç karışıklık ve parlamento tıkanıklığı gerekçesiyle sabaha karşı saat 04:00'te yönetime müdahale etti. Sınır kapıları geçici olarak kapatılırken, ülke genelinde 13 sıkıyönetim bölgesi komutanlığı kuruldu.",
      optionText: "Bayrak Harekatı emirleri tüm birliklere iletildi.",
      optionEffects: [
        "Yönetim: Milli Güvenlik Konseyi",
        "İç Kutuplaşma Baskılandı (-25% Direniş)",
        "Sıkıyönetim Karar Sekmesi Açılır",
        "Demokrasiye Dönüş veya Cunta Rotaları Açılır",
      ],
    },
    leaders: [
      {
        id: "80-1",
        name: "Org. Kenan Evren",
        title: "MGK Başkanı & Genelkurmay Bşk.",
        ideology: "Askeri Cunta / Sıkıyönetim",
        traits: ["Bayrak Harekatı Komutanı", "Otoriter Düzen"],
        bio: "12 Eylül müdahalesinin lideri; sıkıyönetim kararnameleri ve 1982 anayasa sürecinin yürütücüsü.",
        portraitPath: "/mods/12-eylul-1980/leader-evren.png",
        monogram: "KE",
      },
      {
        id: "80-2",
        name: "Turgut Özal",
        title: "Ekonomi Müsteşarı",
        ideology: "Serbest Piyasa / Teknisyen",
        traits: ["24 Ocak Mimarı", "İhracat Hamlesi"],
        bio: "Ekonomik darboğazı serbest piyasa reformlarıyla aşmayı hedefleyen teknokrat figür.",
        portraitPath: "/mods/12-eylul-1980/leader-ozal.png",
        monogram: "TÖ",
      },
    ],
    focusTree: {
      nodes: [
        {
          id: "80-f1",
          title: "1 Numaralı Bildiri",
          days: 35,
          branch: "Müdahale",
          icon: "radio",
          effect: "Tüm eyaletlerde Sıkıyönetim yasasını aktif eder, istikrar +15%.",
          position: { x: 240, y: 20 },
        },
        {
          id: "80-f2",
          title: "24 Ocak Kararlarını Uygula",
          days: 70,
          branch: "Ekonomi",
          icon: "factory",
          effect: "Tüketim Malları -10%, Dış Ticaret İlişkileri +25.",
          position: { x: 80, y: 155 },
        },
        {
          id: "80-f3",
          title: "Sıkıyönetim Mahkemeleri",
          days: 70,
          branch: "Güvenlik",
          icon: "shield",
          effect: "Partizan aktivitesi -40%, Siyasi Güç +120.",
          position: { x: 400, y: 155 },
        },
        {
          id: "80-f4",
          title: "1983 Seçim Takvimi",
          days: 70,
          branch: "Siyasi Rota",
          icon: "scroll",
          effect: "Kontrollü Demokrasiye Geçiş veya Süresiz Askeri İdare yolunu seçtirir.",
          position: { x: 240, y: 290 },
        },
      ],
      edges: [
        { id: "80-e1", source: "80-f1", target: "80-f2" },
        { id: "80-e2", source: "80-f1", target: "80-f3" },
        { id: "80-e3", source: "80-f2", target: "80-f4" },
        { id: "80-e4", source: "80-f3", target: "80-f4" },
      ],
    },
    mapConfig: {
      center: [32.8597, 39.9334],
      zoom: 5.5,
      regions: [
        {
          id: "reg-ankara-80",
          name: "Ankara 4. Kolordu & MGK",
          coords: [32.8597, 39.9334],
          controlStatus: "1. Derece Sıkıyönetim",
          strategicNote: "Bayrak Harekatı komuta merkezi ve bakanlıklar bölgesi.",
          factories: "8 Sivil / 5 Askeri",
          manpower: "1.1M",
        },
        {
          id: "reg-istanbul-80",
          name: "İstanbul 1. Ordu Komutanlığı",
          coords: [28.9784, 41.0082],
          controlStatus: "Sıkıyönetim Bölgesi",
          strategicNote: "Sanayi havzası ve sokağa çıkma yasağı denetim noktası.",
          factories: "12 Sivil / 6 Askeri",
          manpower: "2.4M",
        },
      ],
    },
  },
];
