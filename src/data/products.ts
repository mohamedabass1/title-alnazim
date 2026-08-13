import { Product } from '../types';

export const products: Product[] = [
  // COFFEE (6 products)
  {
    id: "coffee-khawlani",
    slug: "coffee-khawlani",
    name: "قهوة خولاني",
    category: "coffee",
    description: "قهوة خولاني جبلية فاخرة مختارة بعناية بطابع عطري غني ونكهة متوازنة وأصيلة.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
    origin: "اليمن / جبال خولان",
    featured: true,
    keywords: ["قهوة", "خولاني", "بن", "قهوة خولاني", "عربية"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 37.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 68.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 129.90 }
    ]
  },
  {
    id: "coffee-turkish",
    slug: "coffee-turkish",
    name: "قهوة تركي",
    category: "coffee",
    description: "بن تركي مطحون ناعماً بخلطة متوازنة ورغوة غنية تعطي مذاقاً شرقياً خافقاً.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: true,
    keywords: ["قهوة", "تركي", "تركية", "بن", "مطحون"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 24.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 44.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 84.90 }
    ]
  },
  {
    id: "coffee-baree",
    slug: "coffee-baree",
    name: "قهوة بري",
    category: "coffee",
    description: "بن بري بريحة نفاذة وطعم قوي مميز لعشاق القهوة البرية الأصيلة.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    origin: "إثيوبيا",
    featured: false,
    keywords: ["قهوة", "بري", "بن بري", "قهوة برية"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 32.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 59.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 112.90 }
    ]
  },
  {
    id: "coffee-arabic",
    slug: "coffee-arabic",
    name: "قهوة عربية",
    category: "coffee",
    description: "قهوة عربية شقراء حمصة متقنة نكهة هيل وباردة على المعدة تعبر عن الضيافة الأصيلة.",
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["قهوة", "عربية", "بن", "شقراء", "هيل"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 29.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 54.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 104.90 }
    ]
  },
  {
    id: "coffee-special-roast",
    slug: "coffee-special-roast",
    name: "قهوة محمصة خاصة",
    category: "coffee",
    description: "تحميص بدرجة وسط خاصة تبرز الإيحاءات الشوكولاتية والمكسرات العطرية للبن.",
    image: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=800&q=80",
    origin: "كولومبيا",
    featured: false,
    keywords: ["قهوة", "محمصة", "خاصة", "بن", "مختصة"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 39.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 74.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 139.90 }
    ]
  },
  {
    id: "coffee-alnazim-blend",
    slug: "coffee-alnazim-blend",
    name: "خلطة عنوان النظيم الخاصة",
    category: "coffee",
    description: "سر المحمصة الابتكاري في خلط أنواع البن المحمصة بمهارة عالية لتجربة فريدة غنية.",
    image: "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=800&q=80",
    origin: "خلطة سرية خاصة",
    featured: false,
    keywords: ["خلطة", "عنوان النظيم", "قهوة", "خاصة", "سرية"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 42.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 79.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 149.90 }
    ]
  },

  // NUTS (6 products)
  {
    id: "nuts-almond",
    slug: "nuts-almond",
    name: "لوز فاخر",
    category: "nuts",
    description: "لوز أمريكي محمص طازج ومملح بنسبة متوازنة لقرمشة رائعة وطعم مميز.",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=80",
    origin: "أمريكا",
    featured: false,
    keywords: ["لوز", "مكسرات", "محمص", "نيء"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 22.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 42.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 79.90 }
    ]
  },
  {
    id: "nuts-cashew",
    slug: "nuts-cashew",
    name: "كاجو فاخر",
    category: "nuts",
    description: "حبات كاجو هندي كبيرة محمصة بعناية طازجة بدون زيوت مضافة.",
    image: "https://images.unsplash.com/photo-1536591375315-1b83681e526a?auto=format&fit=crop&w=800&q=80",
    origin: "الهند",
    featured: true,
    keywords: ["كاجو", "مكسرات", "محمص", "كاجو فاخر"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 29.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 56.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 109.90 }
    ]
  },
  {
    id: "nuts-pistachio",
    slug: "nuts-pistachio",
    name: "فستق",
    category: "nuts",
    description: "فستق حلب ممتاز مفتوح طبيعياً محمص بالملح الخفيف والمحمصة الطازجة.",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    origin: "إيران / سوريا",
    featured: true,
    keywords: ["فستق", "مكسرات", "فستق حلبي", "محمص"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 31.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 61.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 119.90 }
    ]
  },
  {
    id: "nuts-hazelnut",
    slug: "nuts-hazelnut",
    name: "بندق",
    category: "nuts",
    description: "بندق محمص مقشر ذو طعم غني ومقرمش مثالي للسناك أو الحلويات.",
    image: "https://images.unsplash.com/photo-1541689592655-f5f52825a3b8?auto=format&fit=crop&w=800&q=80",
    origin: "تركيا",
    featured: false,
    keywords: ["بندق", "مكسرات", "مقشر"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 27.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 52.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 99.90 }
    ]
  },
  {
    id: "nuts-walnut",
    slug: "nuts-walnut",
    name: "جوز",
    category: "nuts",
    description: "عين الجمل (جوز) جامبو طازج ذو قيمة غذائية عالية وطعم ناعم.",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    origin: "أمريكا",
    featured: false,
    keywords: ["جوز", "عين الجمل", "مكسرات", "نيء"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 25.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 48.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 92.90 }
    ]
  },
  {
    id: "nuts-mixed",
    slug: "nuts-mixed",
    name: "مكسرات مشكلة فاخرة",
    category: "nuts",
    description: "تشكيلة مختارة من الكاجو والفستق واللوز والبندق والبذور المحمصة بنكهة عنوان النظيم.",
    image: "https://images.unsplash.com/photo-1536591375315-1b83681e526a?auto=format&fit=crop&w=800&q=80",
    origin: "مشكل",
    featured: false,
    keywords: ["مكسرات", "مشكلة", "مشكل", "فاخرة"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 24.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 46.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 89.90 }
    ]
  },

  // HERBS (4 products)
  {
    id: "herbs-anise",
    slug: "herbs-anise",
    name: "يانسون",
    category: "herbs",
    description: "بذور يانسون نقية عطيرة مجففة طبيعياً ومشروب دافئ ومريح.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["يانسون", "أعشاب", "مشروب", "طبيعي"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 7.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 16.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 29.90 }
    ]
  },
  {
    id: "herbs-mint",
    slug: "herbs-mint",
    name: "نعناع مجفف",
    category: "herbs",
    description: "أوراق نعناع بلدي مجففة بعناية لتحافظ على لونها الأخضر ونكهتها المنعشة.",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["نعناع", "نعناع مجفف", "أعشاب", "منعش"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 6.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 14.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 26.90 }
    ]
  },
  {
    id: "herbs-chamomile",
    slug: "herbs-chamomile",
    name: "بابونج",
    category: "herbs",
    description: "زهرات بابونج ناصعة مجففة بعناية لمشروب يمنح الاسترخاء والهدوء.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["بابونج", "زهرات البابونج", "أعشاب", "مشروب"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 9.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 21.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 39.90 }
    ]
  },
  {
    id: "herbs-cinnamon",
    slug: "herbs-cinnamon",
    name: "قرفة أعواد",
    category: "herbs",
    description: "أعواد قرفة سيلانية فاخرة برائحة طازجة ونكهة دافئة للمشروبات والطهي.",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    origin: "سريلانكا",
    featured: false,
    keywords: ["قرفة", "دارسين", "أعواد قرفة", "أعشاب"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 10.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 24.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 44.90 }
    ]
  },

  // PASTRIES (3 products)
  {
    id: "pastries-maamoul",
    slug: "pastries-maamoul",
    name: "معمول فاخر",
    category: "pastries",
    description: "معمول تمر هش بالسمن الحيواني ونكهة الهيل والمكسرات الطازجة يذوب بالفم.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: true,
    keywords: ["معمول", "تمر", "معجنات", "حلويات", "هش"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 18.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 34.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 64.90 }
    ]
  },
  {
    id: "pastries-cardamom-biscuit",
    slug: "pastries-cardamom-biscuit",
    name: "بسكويت بالهيل",
    category: "pastries",
    description: "بسكويت شاي مقرمش محضر برائحة الهيل البلدي الزكية مكمل رائع للقهوة.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["بسكويت", "هيل", "معجنات", "مقرمش"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 14.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 27.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 49.90 }
    ]
  },
  {
    id: "pastries-sesame-kaak",
    slug: "pastries-sesame-kaak",
    name: "كعك بالسمسم",
    category: "pastries",
    description: "كعك مخبوز بالسمسم المحمص الخفيف طعم تقليدي مشهي.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["كعك", "سمسم", "معجنات", "مخبوزات"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 13.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 25.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 47.90 }
    ]
  },

  // CHOCOLATE (3 products)
  {
    id: "chocolate-dark",
    slug: "chocolate-dark",
    name: "شوكولاتة داكنة",
    category: "chocolate",
    description: "قطع شوكولاتة داكنة بنسبة كاكاو 70% متوازنة المرارة والحلاوة لمتذوقي الفخامة.",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80",
    origin: "بلجيكا",
    featured: true,
    keywords: ["شوكولاتة", "داكنة", "كاكاو", "بلجيكي"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 12.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 28.90 }
    ]
  },
  {
    id: "chocolate-milk",
    slug: "chocolate-milk",
    name: "شوكولاتة بالحليب",
    category: "chocolate",
    description: "شوكولاتة غنية بالحليب ذائبة وقوام مخملي طري يستحق التجربة.",
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["شوكولاتة", "حليب", "حلويات"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 11.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 26.90 }
    ]
  },
  {
    id: "chocolate-hazelnut",
    slug: "chocolate-hazelnut",
    name: "شوكولاتة بالبندق",
    category: "chocolate",
    description: "شوكولاتة فاخرة محشوة بحبات البندق الكامل المحمص والقرمشة الشهية.",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["شوكولاتة", "بندق", "محشوة"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 14.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 32.90 }
    ]
  },

  // SWEETS (3 products)
  {
    id: "sweets-mixed",
    slug: "sweets-mixed",
    name: "حلوى مشكلة",
    category: "sweets",
    description: "تشكيلة ألوان ونكهات من الحلوى الشرقية والمستوردة تناسب ضيافتك وتجمعاتك.",
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["حلوى", "مشكلة", "حلويات", "ضيافة"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 15.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 29.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 54.90 }
    ]
  },
  {
    id: "sweets-rahat-lokum",
    slug: "sweets-rahat-lokum",
    name: "راحة الحلقوم",
    category: "sweets",
    description: "ملبن وراحة حلقوم تركية طازجة معطرة بمااء الورد ومغطاة بالسكر الناعم.",
    image: "https://images.unsplash.com/photo-1528975604071-b4dc52a2319d?auto=format&fit=crop&w=800&q=80",
    origin: "تركيا",
    featured: false,
    keywords: ["راحة", "حلقوم", "ملبن", "تركية"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 16.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 31.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 59.90 }
    ]
  },
  {
    id: "sweets-pistachio-sweet",
    slug: "sweets-pistachio-sweet",
    name: "حلوى بالفستق",
    category: "sweets",
    description: "حلوى طرية فاخرة مشبعة بقطع الفستق الحلبي الأخضر الطازج.",
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["حلوى", "فستق", "حلويات"],
    weights: [
      { id: "250g", label: "250 جم", grams: 250, price: 19.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 37.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 69.90 }
    ]
  },

  // SPICES (4 products)
  {
    id: "spices-cardamom",
    slug: "spices-cardamom",
    name: "هيل مطحون",
    category: "spices",
    description: "هيل هندي درجة أولى طازج المطحن برائحة نفاذة قوية تزين القهوة والأطباق.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    origin: "الهند",
    featured: false,
    keywords: ["هيل", "مطحون", "بهارات", "قهوة"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 13.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 31.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 59.90 }
    ]
  },
  {
    id: "spices-cumin",
    slug: "spices-cumin",
    name: "كمون مطحون",
    category: "spices",
    description: "كمون بلدي نقي مطحون طازج بدون أي إضافات يضفي طعماً غنياً للطهي.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["كمون", "مطحون", "بهارات"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 6.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 15.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 28.90 }
    ]
  },
  {
    id: "spices-black-pepper",
    slug: "spices-black-pepper",
    name: "فلفل أسود مطحون",
    category: "spices",
    description: "حبوب فلفل أسود فيتنامي عالية الجودة مطحونة طازجة بنكهة حارة مركزة.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    origin: "فيتنام",
    featured: false,
    keywords: ["فلفل", "أسود", "مطحون", "بهارات"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 7.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 17.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 32.90 }
    ]
  },
  {
    id: "spices-mixed",
    slug: "spices-mixed",
    name: "بهارات مشكلة",
    category: "spices",
    description: "خلطة بهارات عنوان النظيم الموزونة للكبسة والطبخ العربي الأصيل.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["بهارات", "مشكلة", "خلطة", "كبسة"],
    weights: [
      { id: "100g", label: "100 جم", grams: 100, price: 8.90 },
      { id: "250g", label: "250 جم", grams: 250, price: 19.90 },
      { id: "500g", label: "500 جم", grams: 500, price: 36.90 }
    ]
  },

  // GRAINS (3 products)
  {
    id: "grains-basmati-rice",
    slug: "grains-basmati-rice",
    name: "أرز بسمتي",
    category: "grains",
    description: "أرز بسمتي عنبر هندي درجات عالية حبة طويلة ورائحة ذكية للكبسات العائلية.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    origin: "الهند",
    featured: false,
    keywords: ["أرز", "بسمتي", "عنبر", "حبوب"],
    weights: [
      { id: "500g", label: "500 جم", grams: 500, price: 8.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 16.90 },
      { id: "2kg", label: "2 كيلو", grams: 2000, price: 31.90 }
    ]
  },
  {
    id: "grains-wheat",
    slug: "grains-wheat",
    name: "قمح",
    category: "grains",
    description: "حبوب قمح بلدي نظيف ومنقى جاهز للجرش أو الطحن المنزلي.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["قمح", "حبوب", "جريش"],
    weights: [
      { id: "500g", label: "500 جم", grams: 500, price: 5.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 10.90 },
      { id: "2kg", label: "2 كيلو", grams: 2000, price: 19.90 }
    ]
  },
  {
    id: "grains-lentil",
    slug: "grains-lentil",
    name: "عدس",
    category: "grains",
    description: "عدس أحمر بلدي أحجام منتظمة وسريع الطهي للشوربات اللذيذة.",
    image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80",
    origin: null,
    featured: false,
    keywords: ["عدس", "حبوب", "شوربة"],
    weights: [
      { id: "500g", label: "500 جم", grams: 500, price: 6.90 },
      { id: "1kg", label: "1 كيلو", grams: 1000, price: 12.90 },
      { id: "2kg", label: "2 كيلو", grams: 2000, price: 23.90 }
    ]
  }
];
