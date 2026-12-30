export type ProductCategory = "غرف نوم" | "صالونات" | "سفر" | "مطابخ" | "مكاتب";

export type ProductColor = {
  name: string;
  hex: string;
};

export type FurnitureProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  dimensions: string;
  material: string;
  colors: ProductColor[];
  price: string;
  imageSrc: string;
  imageAlt: string;
};

export const CATEGORIES: readonly ProductCategory[] = [
  "غرف نوم",
  "صالونات",
  "سفر",
  "مطابخ",
  "مكاتب",
] as const;

export const WHATSAPP_NUMBER = "";

export function buildWhatsAppOrderUrl(productName: string, selectedColor?: string): string {
  const colorPart = selectedColor ? ` (اللون: ${selectedColor})` : "";
  const message = `مرحباً، أرغب في طلب المنتج: ${productName}${colorPart}`;
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: FurnitureProduct[] = [
  // غرف نوم (3)
  {
    id: "bedroom-oak-king-bed",
    name: "سرير السنديان الملكي",
    category: "غرف نوم",
    description: "سرير مزدوج بإطار خشبي دافئ وظهر منجد يجمع بين الراحة والفخامة الهادئة.",
    dimensions: "200 × 180 × 115 cm",
    material: "خشب بلوط طبيعي وقماش كتان",
    colors: [
      { name: "بيج دافئ", hex: "#d6c5b3" },
      { name: "جوزي داكن", hex: "#5a3e2b" },
      { name: "رمادي رملي", hex: "#a89f94" },
    ],
    price: "4,850 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/white-comfortable-pillow-decoration-interior-bedroom_74190-11122.jpg",
    imageAlt: "modern luxury oak wood bed beige linen",
  },
  {
    id: "bedroom-minimal-wardrobe",
    name: "خزانة ملابس ناعمة",
    category: "غرف نوم",
    description: "خزانة رحبة بستة أبواب وتقسيم داخلي منظم للملابس والإكسسوارات اليومية.",
    dimensions: "240 × 60 × 220 cm",
    material: "خشب زان مع قشرة سنديان",
    colors: [
      { name: "سنديان فاتح", hex: "#c8a986" },
      { name: "كريمي مطفي", hex: "#ede5d8" },
      { name: "بني إسبريسو", hex: "#3e2b20" },
    ],
    price: "5,400 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/builtin-wooden-workspace-inside-cabinet-stylish-office-interior-design_169016-72683.jpg",
    imageAlt: "wooden wardrobe",
  },
  {
    id: "bedroom-walnut-dresser",
    name: "تسريحة الجوز مع مرآة",
    category: "غرف نوم",
    description: "وحدة تسريحة عملية بأدراج ناعمة الإغلاق ومرآة دائرية بإطار خشبي رفيع.",
    dimensions: "130 × 45 × 165 cm",
    material: "خشب جوز طبيعي ومعدن أسود مطفي",
    colors: [
      { name: "جوزي طبيعي", hex: "#6f4e37" },
      { name: "عسلي دافئ", hex: "#a67b52" },
    ],
    price: "2,250 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-bathroom-vanity-with-round-mirror-pendant-lights_23-2152007066.jpg",
    imageAlt: "walnut wood bedroom dresser vanity mirror",
  },

  // صالونات (3)
  {
    id: "living-linen-sectional",
    name: "طقم صالون الكتان الدافئ",
    category: "صالونات",
    description: "صالون زاوية واسع بوسائد غنية يمنح غرفة المعيشة جواً مريحاً ومرحّباً بالضيوف.",
    dimensions: "320 × 220 × 82 cm",
    material: "قماش كتان فاخر وهيكل خشب صلب",
    colors: [
      { name: "بيج رملي", hex: "#d8cab8" },
      { name: "زيتوني هادئ", hex: "#7d7f6a" },
      { name: "فحمي دافئ", hex: "#4a4540" },
    ],
    price: "7,900 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-living-room-interior-design_23-2150794660.jpg",
    imageAlt: "sectional sofa",
  },
  {
    id: "living-velvet-sofa",
    name: "أريكة المخمل الكريمية",
    category: "صالونات",
    description: "أريكة ثلاثية بخطوط انسيابية وقماش مخملي ناعم يرتكز على أرجل خشبية داكنة.",
    dimensions: "235 × 95 × 80 cm",
    material: "مخمل تركي وأرجل خشب جوز",
    colors: [
      { name: "كريمي فاتح", hex: "#efe8dc" },
      { name: "بني موكا", hex: "#7c5e4a" },
      { name: "أخضر مريمي", hex: "#8e9a89" },
    ],
    price: "4,350 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-modern-living-room-with-elegant-decor-generated-by-ai_188544-21290.jpg?_wi=1",
    imageAlt: "modern cream velvet three seater sofa dark wood legs living room",
  },
  {
    id: "living-leather-armchair",
    name: "كرسي استرخاء جلدي فاخر",
    category: "صالونات",
    description: "كرسي جانبي مريح بمساند خشبية منحنية وتنجيد جلد طبيعي بلون دافئ.",
    dimensions: "78 × 84 × 82 cm",
    material: "جلد طبيعي وإطار خشب بلوط",
    colors: [
      { name: "جملي طبيعي", hex: "#a46a3f" },
      { name: "بني محروق", hex: "#4c2f1f" },
    ],
    price: "1,950 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-elegant-home-interior_23-2151913983.jpg",
    imageAlt: "mid century leather armchair wood frame",
  },

  // سفر (3)
  {
    id: "dining-oak-eight-table",
    name: "طاولة سفرة بلوط لثمانية أشخاص",
    category: "سفر",
    description: "طاولة عائلية متينة من الخشب الطبيعي تبرز جمال عروق البلوط وتتسع للتجمعات.",
    dimensions: "240 × 105 × 76 cm",
    material: "خشب بلوط طبيعي صلب مع 8 كراسٍ",
    colors: [
      { name: "بلوط طبيعي", hex: "#be9b72" },
      { name: "جوزي مدخن", hex: "#543b2a" },
    ],
    price: "6,400 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/table-set-dinning-table_1339-6426.jpg",
    imageAlt: "solid oak dining table eight chairs",
  },
  {
    id: "dining-round-marble-table",
    name: "طاولة سفرة رخامية دائرية",
    category: "سفر",
    description: "طاولة دائرية بسطح رخامي طبيعي وقاعدة خشبية منحوتة مثالية للمساحات المتوسطة.",
    dimensions: "150 × 150 × 76 cm",
    material: "رخام طبيعي وقاعدة خشب زان",
    colors: [
      { name: "رخام أبيض عاجي", hex: "#ede9e0" },
      { name: "ترافرتين بيج", hex: "#d4c3aa" },
    ],
    price: "5,100 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/cafe-product-backdrop-sofa-table_53876-145577.jpg",
    imageAlt: "table",
  },
  {
    id: "dining-walnut-sideboard",
    name: "بوفيه سفرة خشبي كلاسيكي",
    category: "سفر",
    description: "خزانة بوفيه عريضة لحفظ أدوات الضيافة مع سطح واسع للتحف والمصابيح الدافئة.",
    dimensions: "180 × 46 × 82 cm",
    material: "خشب جوز طبيعي ومقابض نحاسية",
    colors: [
      { name: "جوزي دافئ", hex: "#6b4a33" },
      { name: "سنديان رمادي", hex: "#8e8275" },
    ],
    price: "3,150 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150712953.jpg",
    imageAlt: "walnut wood dining room sideboard credenza",
  },

  // مطابخ (3)
  {
    id: "kitchen-walnut-modern",
    name: "مطبخ خشب الجوز العصري",
    category: "مطابخ",
    description: "تصميم مطبخ متكامل بواجهات خشبية دافئة وسطح رخامي مقاوم للحرارة والخدش.",
    dimensions: "400 × 65 × 240 cm",
    material: "خشب جوز معالج وسطح كوارتز",
    colors: [
      { name: "جوزي طبيعي", hex: "#62412c" },
      { name: "رمادي دافئ", hex: "#7d776f" },
    ],
    price: "14,800 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/minimalist-kitchen-interior-design_23-2151008723.jpg",
    imageAlt: "luxury walnut wood kitchen cabinets marble countertop",
  },
  {
    id: "kitchen-cream-island",
    name: "مطبخ كريمي بجزيرة وسطية",
    category: "مطابخ",
    description: "مطبخ رحب بألوان فاتحة مريحة وجزيرة خشبية تجمع بين مساحة التحضير والجلوس.",
    dimensions: "450 × 260 × 240 cm",
    material: "خشب مطلي لاكر مطفي مع سنديان",
    colors: [
      { name: "كريمي دافئ", hex: "#f0e8da" },
      { name: "بيج رملي", hex: "#d5c6b1" },
      { name: "زيتوني ناعم", hex: "#838774" },
    ],
    price: "16,500 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/expressive-pretty-woman-posing_344912-808.jpg",
    imageAlt: "cream kitchen with wooden island",
  },
  {
    id: "kitchen-minimal-oak",
    name: "خزائن مطبخ بلوط مدمجة",
    category: "مطابخ",
    description: "خزائن علوية وسفلية بتشطيب ناعم وأدراج هيدروليكية توفر تخزيناً ذكياً ومظهراً هادئاً.",
    dimensions: "340 × 60 × 230 cm",
    material: "خشب بلوط مقاوم للرطوبة",
    colors: [
      { name: "بلوط فاتح", hex: "#c9ae8d" },
      { name: "أبيض عاجي", hex: "#f3efe6" },
    ],
    price: "11,200 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/kitchen-sink-with-black-faucet-wooden-countertop-modern-kitchen-design_169016-71980.jpg",
    imageAlt: "minimalist oak wood kitchen cabinetry",
  },

  // مكاتب (3)
  {
    id: "office-executive-desk",
    name: "مكتب تنفيذي خشب طبيعي",
    category: "مكاتب",
    description: "مكتب واسع بأدراج جانبية مخفية وممر مرتب للأسلاك يلائم العمل المنزلي والمهني.",
    dimensions: "180 × 80 × 76 cm",
    material: "خشب جوز طبيعي وتفاصيل جلدية",
    colors: [
      { name: "جوزي داكن", hex: "#4f3524" },
      { name: "سنديان دافئ", hex: "#b8956a" },
    ],
    price: "3,850 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/view-modern-futuristic-work-space-with-furniture_23-2151797702.jpg",
    imageAlt: "executive walnut wood desk home office",
  },
  {
    id: "office-wooden-bookshelf",
    name: "مكتبة كتب خشبية جدارية",
    category: "مكاتب",
    description: "مكتبة مفتوحة برفوف متعددة الارتفاعات لعرض الكتب والمقتنيات بترتيب أنيق.",
    dimensions: "160 × 38 × 220 cm",
    material: "خشب بلوط طبيعي مطلي بالزيت",
    colors: [
      { name: "بلوط طبيعي", hex: "#c19f78" },
      { name: "إسبريسو", hex: "#3c2a1f" },
    ],
    price: "3,200 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151118894.jpg",
    imageAlt: "floor to ceiling wooden bookshelf library",
  },
  {
    id: "office-leather-chair",
    name: "كرسي مكتب مريح بالجلد الطبيعي",
    category: "مكاتب",
    description: "كرسي عمل دوّار بدعم مريح للظهر وارتفاع قابل للتعديل مع لمسات خشبية فاخرة.",
    dimensions: "66 × 64 × 112 cm",
    material: "جلد طبيعي وهيكل خشب منحني ومعدن",
    colors: [
      { name: "بني جملي", hex: "#9d6840" },
      { name: "أسود مطفي", hex: "#2f2b28" },
    ],
    price: "1,750 د.ل",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-woman-manager-works-office-uses-laptop-works-from-coworking-space_1258-195298.jpg",
    imageAlt: "ergonomic tan leather office chair",
  },
];
