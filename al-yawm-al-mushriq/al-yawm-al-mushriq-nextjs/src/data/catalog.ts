export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  rating: string;
  reviewsCount?: number;
  price: number;
  oldPrice?: number;
  badge?: string;
  tabs: Array<"bestseller" | "new" | "deals" | "online" | "tags">;
  variants: string[];
  desc: string;
  accent: string;
  kind:
    | "colors"
    | "bag"
    | "pens"
    | "notebooks"
    | "paper"
    | "sketch"
    | "markers"
    | "files"
    | "calc";
}

export interface Bundle {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  items: string[];
}

export const STORE_INFO = {
  name: "اليوم المشرق",
  subtitle: "مكتبة وقرطاسية — المدينة المنورة",
  whatsapp: "966557914190",
  whatsappDisplay: "0557914190",
  mapsUrl: "https://share.google/O9DLpSvL0Qs8AdOsu",
  city: "المدينة المنورة",
};

export const CATEGORIES = [
  "الكل",
  "الكتب والروايات",
  "الأدوات المدرسية",
  "الأدوات المكتبية",
  "الرسم والفنون",
  "الشنط والمستلزمات",
  "الألعاب التعليمية",
  "الملحقات المكتبية",
  "عروض التوفير",
];

export const BRANDS = [
  { tag: "روكو", name: "روكو Roco", q: "روكو" },
  { tag: "FC", name: "فابر كاستل Faber-Castell", q: "فابر" },
  { tag: "uni", name: "يوني بول Uniball", q: "يوني" },
  { tag: "Canson", name: "كانسون Canson", q: "كانسون" },
  { tag: "hp", name: "إتش بي HP", q: "HP" },
  { tag: "S", name: "ستيدلر Staedtler", q: "ستيدلر" },
  { tag: "rOtring", name: "روترينغ Rotring", q: "روترينغ" },
];

export const TABS: Array<{ key: Product["tabs"][number]; label: string }> = [
  { key: "bestseller", label: "الأكثر مبيعاً" },
  { key: "new", label: "وصل حديثاً" },
  { key: "deals", label: "عروض الأسبوع" },
  { key: "online", label: "حصرياً أونلاين" },
  { key: "tags", label: "تصفية للوسوم" },
];

export const PRODUCTS: Product[] = [
  {
    id: "faber-36",
    title: "علبة ألوان خشبية فابر كاستل (36 لون)",
    brand: "فابر كاستل",
    category: "الرسم والفنون",
    rating: "4.9",
    reviewsCount: 84,
    price: 72.0,
    oldPrice: 89.0,
    badge: "الأكثر مبيعاً",
    tabs: ["bestseller", "online", "deals"],
    variants: ["36 لون كلاسيك", "36 لون + مبراة"],
    desc: "ألوان خشبية أصلية عالية الصبغة مع سهولة في البري والدمج للطلاب والرسامين.",
    accent: "#D92D20",
    kind: "colors",
  },
  {
    id: "bag-school",
    title: "حقيبة ظهر مدرسية مقاومة للماء متعددة الجيوب",
    brand: "روكو",
    category: "الشنط والمستلزمات",
    rating: "4.7",
    reviewsCount: 62,
    price: 129.0,
    oldPrice: 160.0,
    badge: "وفر 19%",
    tabs: ["bestseller", "deals"],
    variants: ["كحلي × ذهبي", "رمادي فحمي", "أسود مطفي"],
    desc: "تصميم مريح للظهر مع جيوب منظمة للكتب والدفاتر والملفات وجيب لابتوب.",
    accent: "#132A4A",
    kind: "bag",
  },
  {
    id: "uniball-12",
    title: "طقم أقلام حبر جاف يوني بول (12 قلم)",
    brand: "يوني بول",
    category: "الأدوات المدرسية",
    rating: "4.9",
    reviewsCount: 145,
    price: 28.5,
    tabs: ["bestseller", "new", "tags"],
    variants: ["أزرق 0.7mm", "أسود 0.7mm", "مشكل"],
    desc: "كتابة سلسة وجفاف سريع دون تلطيخ للاستخدام اليومي والاختبارات.",
    accent: "#D49B35",
    kind: "pens",
  },
  {
    id: "notebooks-a4",
    title: "طقم دفاتر سلك جامعية A4 (6 حبات)",
    brand: "روكو",
    category: "الأدوات المدرسية",
    rating: "4.8",
    reviewsCount: 120,
    price: 54.0,
    oldPrice: 75.0,
    badge: "الأكثر طلباً",
    tabs: ["bestseller", "deals", "new"],
    variants: ["مسطر 100 ورقة", "مربعات 100 ورقة"],
    desc: "ورق مريح للعين وتجليد سلك متين مناسب للجامعة والمدارس.",
    accent: "#2563EB",
    kind: "notebooks",
  },
  {
    id: "hp-a4",
    title: "ورق تصوير HP A4 80gsm (500 ورقة)",
    brand: "HP",
    category: "الأدوات المكتبية",
    rating: "4.9",
    reviewsCount: 96,
    price: 24.0,
    tabs: ["bestseller", "online", "tags"],
    variants: ["رزمة واحدة (500)", "كرتون 5 رزم"],
    desc: "ورق طباعة عالي الجودة للمكاتب والمدارس والجهات الإدارية.",
    accent: "#0284C7",
    kind: "paper",
  },
  {
    id: "canson-a3",
    title: "دفتر رسم كانسون A3 ورق سميك",
    brand: "كانسون",
    category: "الرسم والفنون",
    rating: "4.8",
    reviewsCount: 53,
    price: 46.0,
    oldPrice: 58.0,
    badge: "وصل حديثاً",
    tabs: ["new", "deals"],
    variants: ["180gsm", "224gsm"],
    desc: "مناسب للألوان المائية والرصاص والفحم مع مقاومة للتجعد.",
    accent: "#1D3E6B",
    kind: "sketch",
  },
  {
    id: "staedtler-highlighters",
    title: "أقلام تحديد فلوماستر ستيدلر (6 ألوان باستيل)",
    brand: "ستيدلر",
    category: "الأدوات المدرسية",
    rating: "4.9",
    reviewsCount: 77,
    price: 34.0,
    oldPrice: 42.0,
    badge: "وصل حديثاً",
    tabs: ["new", "online", "tags"],
    variants: ["باستيل ناعم", "نيون كلاسيك"],
    desc: "حبر لا يمر عبر الورق مع رأس مزدوج للتحديد الدقيق والمذاكرة.",
    accent: "#D49B35",
    kind: "markers",
  },
  {
    id: "rotring-calc",
    title: "آلة حاسبة علمية للطلاب والجامعات (570 وظيفة)",
    brand: "روترينغ",
    category: "الملحقات المكتبية",
    rating: "4.8",
    reviewsCount: 49,
    price: 68.0,
    oldPrice: 82.0,
    badge: "عروض الأسبوع",
    tabs: ["new", "deals", "bestseller"],
    variants: ["أسود مطفي", "كحلي × ذهبي"],
    desc: "شاشة متعددة الأسطر مناسبة للرياضيات والهندسة والاختبارات.",
    accent: "#132A4A",
    kind: "calc",
  },
  {
    id: "roco-files-pack",
    title: "مجموعة ملفات حفظ وتنظيم مكتبية A4 (12 ملف)",
    brand: "روكو",
    category: "الملحقات المكتبية",
    rating: "4.7",
    reviewsCount: 38,
    price: 39.0,
    tabs: ["online", "tags", "deals"],
    variants: ["شفاف بألوان", "كحلي موحد"],
    desc: "تنظيم مثالي للأوراق والعقود والواجبات المدرسية والجامعية.",
    accent: "#1D3E6B",
    kind: "files",
  },
];

export const BUNDLES: Bundle[] = [
  {
    id: "bundle-uni",
    title: "باقة الطالب الجامعي المتكاملة",
    subtitle: "دفاتر سلك A4 + أقلام يوني بول + حقيبة ظهر",
    price: 185.0,
    oldPrice: 211.5,
    items: ["notebooks-a4", "uniball-12", "bag-school"],
  },
  {
    id: "bundle-art",
    title: "باقة الفنون والرسم الإبداعية",
    subtitle: "ألوان فابر كاستل (36 لون) + دفتر رسم كانسون A3",
    price: 105.0,
    oldPrice: 118.0,
    items: ["faber-36", "canson-a3"],
  },
  {
    id: "bundle-exam",
    title: "باقة الاختبارات والمذاكرة",
    subtitle: "أقلام تحديد ستيدلر + آلة حاسبة علمية + دفاتر A4",
    price: 135.0,
    oldPrice: 156.0,
    items: ["staedtler-highlighters", "rotring-calc", "notebooks-a4"],
  },
];
