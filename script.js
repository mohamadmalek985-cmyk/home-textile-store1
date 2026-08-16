// State Management with LocalStorage Fallback
const WHATSAPP_NUMBER = "+972598995690"; // Owner's WhatsApp Number

// Default Initial Products
const defaultProducts = [
    {
        id: "ROCKLAND-SET",
        title: "طقم شرشف عرايسي فاخر 8 قطع موديل Rockland",
        category: "bridal",
        color: "#d97706",
        price: "300 شيكل",
        oldPrice: "350 شيكل",
        discount: "خصم 50 شيكل 🔥",
        code: "ROCKLAND-01",
        desc: "أول بيت… لازم يبدأ بأجمل اختيار. 🤍💍 طقم شرشف عرايسي فاخر 8 قطع عالي الجودة بتطريز دانتيل ملكي راقي لغرف العرائس وغرف النوم الفخمة (يشمل لحاف كبير، شرشف مطاط، 4 أكياس وسائد، ووسائد ديكور مطرزة).",
        image: "rockland_03.jpg",
        images: [
            "rockland_03.jpg",
            "rockland_01.jpg",
            "rockland_02.jpg"
        ]
    },
    {
        id: "COTTON-8-LACE",
        title: "طقم شرشف قطن مطرز دانتيل عرايسي 8 قطع",
        category: "bridal",
        color: "#d97706",
        price: "250 شيكل",
        oldPrice: "350 شيكل",
        discount: "خصم 100 شيكل 🔥",
        code: "COTTON-08-LACE",
        desc: "طقم شرشف قطن ملكي عرايسي 8 قطع بتطريز دانتيل فاخر بألوان راقية ومتميزة.",
        image: "cotton8_lace_grey.jpg",
        images: [
            "cotton8_lace_grey.jpg",
            "cotton8_lace_beige.jpg",
            "cotton8_lace_offwhite.jpg",
            "cotton8_lace_pink.jpg"
        ]
    },
    {
        id: "KIDS-SET-1",
        title: "طقم شرشف أطفال قطن ناعم فاخر (3 قطع)",
        category: "kids",
        color: "#3b82f6",
        price: "120 شيكل",
        oldPrice: "160 شيكل",
        discount: "خصم مميز للأطفال 🧸",
        code: "KIDS-01",
        desc: "طقم شرشف أطفال قطن ناعم 100% ورسومات عصرية مبهجة ومريحة لنوم هادئ وصحي للأطفال. (يشمل لحاف أطفال، شرشف سرير مطاط، وكيس وسادة مطابق).",
        image: "kids_bedding_1.jpg",
        images: [
            "kids_bedding_1.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-1",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#3b82f6",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-01",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_1.jpg",
        images: [
            "kids_niceday_1.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-2",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#ec4899",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-02",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_2.jpg",
        images: [
            "kids_niceday_2.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-3",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#10b981",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-03",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_3.jpg",
        images: [
            "kids_niceday_3.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-4",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#8b5cf6",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-04",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_4.jpg",
        images: [
            "kids_niceday_4.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-5",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#f59e0b",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-05",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_5.jpg",
        images: [
            "kids_niceday_5.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-6",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#ef4444",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-06",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_6.jpg",
        images: [
            "kids_niceday_6.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-7",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#06b6d4",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-07",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_7.jpg",
        images: [
            "kids_niceday_7.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-8",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#84cc16",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-08",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_8.jpg",
        images: [
            "kids_niceday_8.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-9",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#f97316",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-09",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_9.jpg",
        images: [
            "kids_niceday_9.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-10",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#6366f1",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-10",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_10.jpg",
        images: [
            "kids_niceday_10.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-11",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#14b8a6",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-11",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_11.jpg",
        images: [
            "kids_niceday_11.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-12",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#a855f7",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-12",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_12.jpg",
        images: [
            "kids_niceday_12.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-13",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#eab308",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-13",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_13.jpg",
        images: [
            "kids_niceday_13.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-14",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#0ea5e9",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-14",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_14.jpg",
        images: [
            "kids_niceday_14.jpg"
        ]
    },
    {
        id: "KIDS-NICEDAY-15",
        title: "عرض الأطفال اللي كل أم بتدور عليه 😍",
        category: "kids",
        color: "#22c55e",
        price: "120 شيكل",
        oldPrice: "150 شيكل",
        discount: "خصم 30 شيكل 🔥",
        code: "KIDS-NICEDAY-15",
        desc: "شرشف اطفال 5 قطع 🕷️🕸️ مفرد وبخامة ناعمة ومريحة جدًا 💙❤️ 💥 بسعر العرض لفترة محدودة ✨ تصميم يخطف قلب الأطفال 🚚 توصيل سريع لكل المناطق 📩 ابعتلنا رسالة واحجز قبل نفاد الكمية",
        image: "kids_niceday_15.jpg",
        images: [
            "kids_niceday_15.jpg"
        ]
    },
    {
        id: "COTTON-7-SET",
        title: "طقم شرشف قطن فاخر 7 قطع",
        category: "general",
        color: "#64748b",
        price: "250 شيكل",
        oldPrice: "350 شيكل",
        discount: "خصم 100 شيكل 🔥",
        code: "COTTON-07",
        desc: "طقم شرشف لحاف قطن فاخر 7 قطع بخامات ناعمة ومريحة وتطريز راقي، متوفر بألوان متعددة جذابة.",
        image: "cotton_7_black.jpg",
        images: [
            "cotton_7_black.jpg",
            "cotton_7_cream.jpg",
            "cotton_7_mauve.jpg",
            "cotton_7_beige.jpg",
            "cotton_7_offwhite.jpg"
        ]
    },
    {
        id: "COTTON-8-SET",
        title: "طقم شرشف قطن فاخر 8 قطع",
        category: "general",
        color: "#64748b",
        price: "250 شيكل",
        oldPrice: "350 شيكل",
        discount: "خصم 100 شيكل 🔥",
        code: "COTTON-08",
        desc: "طقم شرشف لحاف قطن فاخر 8 قطع عالي الجودة متوفر بألوان متعددة فاخرة.",
        image: "cotton_8_offwhite.jpg",
        images: [
            "cotton_8_offwhite.jpg",
            "cotton8_c1.jpg",
            "cotton8_c2.jpg",
            "cotton8_c3.jpg",
            "cotton8_c4.jpg",
            "cotton8_c5.jpg"
        ]
    },
    {
        id: "MATTRESS-TOPPER-HOTEL",
        title: "لباد فندقي فاخر (واقي مرتبة سميك 4 مقاسات)",
        category: "general",
        color: "#64748b",
        price: "100 - 170 شيكل",
        code: "TOPPER-HOTEL",
        desc: "لباد فندقي فاخر ناعم وسميك لمنحك الراحة الفندقية التامة، حشوة فندقية ممتازة ومثبت بمطاط من الزوايا. المقاسات والأسعار المتاحة:\n• كينج سايز (200*200 سم): 170 شيكل\n• مجوز (180*200 سم): 150 شيكل\n• مفرد ونصف (120*200 سم): 120 شيكل\n• مفرد (90*200 سم): 100 شيكل",
        image: "mattress_topper.jpg"
    },
    {
        id: "DOUBLE-FACE-6-SET",
        title: "طقم شرشف مجوز 6 قطع (دبل فيس - وجهين)",
        category: "general",
        color: "#64748b",
        price: "عرض مميز 🔥",
        code: "DOUBLE-FACE-6",
        desc: "سعر عرض مميز 🔥 شرشف مجوز 6 قطع دبل فيس (وجهين) متوفر بـ 6 ألوان أنيقة، خامة ناعمة ومريحة وتصميم فخم يضيف لمسة راقية لغرفة النوم. (الكمية محدودة وسعر العرض لفترة محدودة ⏳).",
        image: "cotton8_c1.jpg",
        images: [
            "cotton8_c1.jpg",
            "cotton8_c2.jpg",
            "cotton8_c3.jpg"
        ]
    },
    {
        id: "HT-101",
        title: "طقم شرشف سرير ميكروفايبر فاخر (4 قطع)",
        category: "general",
        color: "#64748b",
        price: "130 شيكل",
        code: "HT-101",
        desc: "شرشف سرير فندقي ناعم جداً ميكروفايبر عالي الجودة، مقاوم للتجعد بألوان عصرية وثابتة. يتضمن كيسين وسادة وشرشف مطاط.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
    }
];

// Default Initial Videos
const defaultVideos = [
    {
        id: "fb-reel-bridal",
        title: "طقم العرائس الملكي - البداية الحلوة بتبدأ من غرفة نوم أنيقة",
        code: "ROCKLAND-01",
        url: "https://www.facebook.com/reel/1592055715857078",
        desc: "للعرسان… البداية الحلوة بتبدأ من غرفة نوم أنيقة! 🤍💍 أول بيت… لازم يبدأ بأجمل اختيار."
    },
    {
        id: "fb-reel-1",
        title: "الفخامة تبدأ من سريرك",
        code: "COTTON-07",
        url: "https://www.facebook.com/reel/1590105272909505",
        desc: "الفخامة تبدأ من سريرك… شرشف يجمع بين النعومة، الأناقة والجودة التي تستحقها 🤍✨"
    }
];

// Firebase Cloud REST API Endpoint for 100% Cross-Device Instant Sync
const FIREBASE_DB_URL = "https://home-23862-default-rtdb.asia-southeast1.firebasedatabase.app";

// Supabase Configuration (PostgreSQL Database)
const SUPABASE_URL = "https://YOUR_SUPABASE_PROJECT_REF.supabase.co"; // استبدل بـ URL مشروعك في Supabase
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";                   // استبدل بـ Anon Key الخاص بمشروعك

let supabaseClient = null;
if (typeof supabase !== 'undefined' && SUPABASE_URL !== "https://YOUR_SUPABASE_PROJECT_REF.supabase.co") {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

let products = defaultProducts;
let videos = defaultVideos;
window.products = products;
window.videos = videos;
window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
window.isProductsLoaded = true;

// Dynamic Categories State
const defaultCategories = [
    { id: "bridal", name: "قسم عرايسي 💍", icon: "fa-solid fa-crown" },
    { id: "kids", name: "شراشف أطفال 🧸", icon: "fa-solid fa-baby-carriage" },
    { id: "general", name: "أطقم ومفروشات عامة 🛏️", icon: "fa-solid fa-bed" }
];

let categories = defaultCategories;
try {
    const cachedProducts = localStorage.getItem("hto_products");
    const cachedVideos = localStorage.getItem("hto_videos");
    const cachedCategories = localStorage.getItem("hto_categories");
    if (cachedProducts) products = JSON.parse(cachedProducts);
    if (cachedVideos) videos = JSON.parse(cachedVideos);
    if (cachedCategories) categories = JSON.parse(cachedCategories);
} catch (e) {
    console.warn("تعذر قراءة النسخة المحلية:", e);
}
window.products = products;
window.videos = videos;
let currentCategoryFilter = 'all';

// Dynamic Category Rendering Functions
function renderCategoryTabs() {
    const container = document.getElementById("categoryTabs");
    if (!container) return;

    let html = `
        <button class="category-btn ${currentCategoryFilter === 'all' ? 'active' : ''}" data-category="all" onclick="filterProductsCategory('all', this)">
            <i class="fa-solid fa-border-all"></i> جميع المنتجات
        </button>
    `;

    categories.forEach(cat => {
        const isActive = currentCategoryFilter === cat.id ? 'active' : '';
        let iconHTML = `<i class="fa-solid fa-layer-group"></i>`;
        if (cat.icon) {
            if (cat.icon.startsWith('fa-')) {
                iconHTML = `<i class="${cat.icon}"></i>`;
            } else {
                iconHTML = `<span>${cat.icon}</span>`;
            }
        }

        const adminDeleteBadge = isAdminLoggedIn ? `
            <span onclick="event.stopPropagation(); deleteCategory('${cat.id}')" title="حذف هذا القسم" style="margin-right: 6px; color: #ef4444; font-size: 0.85rem; padding: 2px 4px; border-radius: 50%; background: rgba(239,68,68,0.15); cursor: pointer; display: inline-flex; align-items: center; justify-content: center;">
                <i class="fa-solid fa-xmark"></i>
            </span>
        ` : '';

        html += `
            <button class="category-btn ${isActive}" data-category="${cat.id}" onclick="filterProductsCategory('${cat.id}', this)">
                ${iconHTML} ${cat.name} ${adminDeleteBadge}
            </button>
        `;
    });

    container.innerHTML = html;
}

function populateCategoryDropdowns() {
    const newSelect = document.getElementById("newProdCategory");
    const editSelect = document.getElementById("editProdCategory");

    const optionsHTML = categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');

    if (newSelect) newSelect.innerHTML = optionsHTML;
    if (editSelect) editSelect.innerHTML = optionsHTML;
}

function renderManageCategoriesList() {
    const listContainer = document.getElementById("manageCategoriesList");
    if (!listContainer) return;

    if (!categories || categories.length === 0) {
        listContainer.innerHTML = '<span style="color: var(--text-muted); font-size: 0.9rem;">لا توجد أقسام حالياً</span>';
        return;
    }

    listContainer.innerHTML = categories.map(cat => {
        return `
            <div style="background: #ffffff; border: 1px solid var(--border-color); padding: 8px 14px; border-radius: 25px; font-size: 0.92rem; display: inline-flex; align-items: center; justify-content: space-between; gap: 10px; box-shadow: var(--shadow-sm);">
                <span style="font-weight: 600; color: var(--primary-color);">${cat.name}</span>
                <button type="button" onclick="deleteCategory('${cat.id}')" title="حذف هذا القسم" style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #ef4444; border-radius: 50%; width: 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;">
                    <i class="fa-solid fa-trash" style="font-size: 0.75rem;"></i>
                </button>
            </div>
        `;
    }).join('');
}

window.deleteCategory = function(catId) {
    if (!isAdminLoggedIn) {
        alert("عذراً، يجب تسجيل الدخول كمدير أولاً لحذف الأقسام!");
        return;
    }

    const targetCat = categories.find(c => c.id === catId);
    const catName = targetCat ? targetCat.name : "هذا القسم";

    if (!confirm(`هل أنت متأكد من رغبتك في حذف قسم "${catName}"؟`)) return;

    categories = categories.filter(c => c.id !== catId);
    window.categories = categories;

    if (currentCategoryFilter === catId) {
        currentCategoryFilter = 'all';
    }

    localStorage.setItem("hto_categories", JSON.stringify(categories));
    syncToCloud("hto_categories", categories);

    renderCategoryTabs();
    populateCategoryDropdowns();
    renderManageCategoriesList();
    renderProducts();
    showToast(`تم حذف قسم "${catName}" بنجاح! 🗑️`);
};

// Helper to push data live to Firebase Cloud Database (REST API)
function syncToCloud(endpoint, data) {
    try {
        fetch(`${FIREBASE_DB_URL}/${endpoint}.json`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).catch(err => console.warn("Cloud sync fetch fallback:", err));
    } catch (e) {
        console.warn("Cloud sync error:", e);
    }
}

/**
 * ListAvailableProducts
 * جلب المنتجات المتاحة من Firebase أو الرجوع للمنتجات الافتراضية
 * متاحة عالمياً عبر window.ListAvailableProducts
 */
async function ListAvailableProducts() {
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/hto_products.json`);
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        const data = await res.json();

        if (Array.isArray(data)) {
            // تأكد من أن كل منتج يحتوي على الحقول المطلوبة
            const normalized = data.map(p => ({
                id:       p.id       || '',
                title:    p.title    || '',
                code:     p.code     || '',
                price:    p.price    || '',
                oldPrice: p.oldPrice || null,
                discount: p.discount || null,
                image:    p.image    || '',
                images:   p.images   || [],
                category: p.category || 'general',
                desc:     p.desc     || '',
                color:    p.color    || null
            }));
            console.log(`[ListAvailableProducts] ✅ تم تحميل ${normalized.length} منتج من Firebase`);
            return normalized;
        }

        // Firebase غير مهيأة لأول مرة → نزرع المنتجات الافتراضية مرة واحدة
        console.log('[ListAvailableProducts] ⚠️ لا توجد بيانات في Firebase، سيتم تهيئتها بالمنتجات الافتراضية');
        syncToCloud("hto_products", defaultProducts);
        return defaultProducts;
    } catch (err) {
        // خطأ في الاتصال → استخدم المنتجات المحلية إن وُجدت
        console.warn('[ListAvailableProducts] ❌ خطأ في Firebase:', err.message);
        const stored = localStorage.getItem('hto_products');
        if (stored) {
            const local = JSON.parse(stored);
            console.log(`[ListAvailableProducts] 📦 استخدام ${local.length} منتج محلي من localStorage`);
            return local;
        }
        console.log(`[ListAvailableProducts] 📦 استخدام ${defaultProducts.length} منتج افتراضي`);
        return defaultProducts;
    }
}

// جعل الدالة متاحة عالمياً
window.ListAvailableProducts = ListAvailableProducts;

// Fetch live products & videos from Cloud Database on load & poll for any user/device
function loadFromCloud() {
    // استخدام ListAvailableProducts لجلب المنتجات بشكل موحد
    ListAvailableProducts().then(loadedProducts => {
        products = loadedProducts;
        window.products = loadedProducts;
        try {
            localStorage.setItem("hto_products", JSON.stringify(products));
        } catch(e) {
            console.warn('localStorage full, skipping cache.');
        }
        renderProducts();
        updateAdminUI();
        window.dispatchEvent(new CustomEvent('productsLoaded', { detail: products }));


    });

    fetch(`${FIREBASE_DB_URL}/hto_videos.json`)
        .then(res => res.json())
        .then(data => {
            if (Array.isArray(data)) {
                videos = data;
                window.videos = data;
                localStorage.setItem("hto_videos", JSON.stringify(videos));
                renderVideos();
                updateAdminUI();
                window.dispatchEvent(new CustomEvent('videosLoaded', { detail: videos }));
            } else if (data === null) {
                syncToCloud("hto_videos", defaultVideos);
                videos = defaultVideos;
                window.videos = videos;
                localStorage.setItem("hto_videos", JSON.stringify(videos));
                renderVideos();
                updateAdminUI();
                window.dispatchEvent(new CustomEvent('videosLoaded', { detail: videos }));
            } else {
                window.dispatchEvent(new CustomEvent('videosLoaded', { detail: videos }));
            }
        }).catch(err => {
            console.log("Cloud videos fetch fallback to local");
            window.dispatchEvent(new CustomEvent('videosLoaded', { detail: videos }));
        });

    fetch(`${FIREBASE_DB_URL}/hto_categories.json`)
        .then(res => res.json())
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                categories = data;
                window.categories = categories;
                localStorage.setItem("hto_categories", JSON.stringify(categories));
                renderCategoryTabs();
                populateCategoryDropdowns();
                renderManageCategoriesList();
            } else if (data === null) {
                syncToCloud("hto_categories", defaultCategories);
            }
        }).catch(err => console.warn("Cloud categories fetch fallback:", err));
}

// Poll cloud every 5 seconds so all customer devices stay synced automatically
setInterval(loadFromCloud, 5000);
loadFromCloud();

// Active Selected Product for WhatsApp Order
let selectedProductForOrder = null;

// Admin Authentication Credentials
const ADMIN_USER = "home";
const ADMIN_PASS = "0595080019";

let isAdminLoggedIn = localStorage.getItem("hto_admin_logged_in") === "true";

// Page Visit Counter Logic
let visitorCount = parseInt(localStorage.getItem("hto_visitor_count") || "0") + 1;
localStorage.setItem("hto_visitor_count", visitorCount.toString());

// WhatsApp Orders Clicks Counter
let orderClickCount = parseInt(localStorage.getItem("hto_order_clicks") || "0");

/* Splash Screen Auto-Dismiss */
function initSplashScreen() {
    const splash = document.getElementById('splashScreen');
    if (!splash) return;
    
    // After 2.5 seconds, fade out and remove
    setTimeout(() => {
        splash.classList.add('fade-out');
        // Remove from DOM after transition completes
        setTimeout(() => {
            splash.remove();
        }, 600);
    }, 2500);
}

/* Toast Notification */
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;
    
    toastMsg.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

/* Add to Cart Function */
window.addToCart = function(productId) {
    const currentProducts = (window.products && window.products.length > 0) ? window.products : products;
    const product = currentProducts.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    
    // Check if product already in cart
    const existingIndex = cart.findIndex(item => item.id === productId);
    
    if (existingIndex >= 0) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            code: product.code,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('hto_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
    showToast(`تمت إضافة "${product.title}" للسلة ✅`);
};

/* Hero Background Slider Rotation */
let currentHeroSlide = 0;
let heroSlideTimer = null;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-slider-dots .dot');
    if (!slides.length) return;

    window.switchHeroSlide = function(index) {
        currentHeroSlide = index;
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentHeroSlide);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentHeroSlide);
        });

        // Reset timer interval
        if (heroSlideTimer) clearInterval(heroSlideTimer);
        heroSlideTimer = setInterval(nextHeroSlide, 4500);
    };

    function nextHeroSlide() {
        currentHeroSlide = (currentHeroSlide + 1) % slides.length;
        switchHeroSlide(currentHeroSlide);
    }

    if (heroSlideTimer) clearInterval(heroSlideTimer);
    heroSlideTimer = setInterval(nextHeroSlide, 4500);
}

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
    initSplashScreen();
    initHeroSlider();
    initNavigation();
    renderCategoryTabs();
    populateCategoryDropdowns();
    renderManageCategoriesList();
    renderProducts();
    renderVideos();
    initModals();
    initForms();
    updateAdminUI();
    updateCartBadge();
    initCart();
});

function updateAdminUI() {
    const adminAuthBtn = document.getElementById("adminAuthBtn");
    const adminDashboardTab = document.getElementById("adminDashboardTab");
    const adminProdCount = document.getElementById("adminProdCount");
    const adminVidCount = document.getElementById("adminVidCount");
    const adminVisitorCount = document.getElementById("adminVisitorCount");
    const adminOrderClickCount = document.getElementById("adminOrderClickCount");

    if (adminProdCount) adminProdCount.innerText = products.length;
    if (adminVidCount) adminVidCount.innerText = videos.length;
    if (adminVisitorCount) adminVisitorCount.innerText = visitorCount;
    if (adminOrderClickCount) adminOrderClickCount.innerText = orderClickCount;

    if (isAdminLoggedIn) {
        if (adminAuthBtn) {
            adminAuthBtn.innerHTML = `<i class="fa-solid fa-right-from-bracket"></i> خروج المدير`;
            adminAuthBtn.classList.add("logged-in");
        }
        if (adminDashboardTab) adminDashboardTab.style.display = "inline-flex";
    } else {
        if (adminAuthBtn) {
            adminAuthBtn.innerHTML = `<i class="fa-solid fa-user-lock"></i> دخول المدير`;
            adminAuthBtn.classList.remove("logged-in");
        }
        if (adminDashboardTab) adminDashboardTab.style.display = "none";

        // If admin section is currently active and admin logs out, switch to home
        const adminSec = document.getElementById("admin");
        if (adminSec && adminSec.classList.contains("active-section")) {
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
            document.getElementById("home").classList.add("active-section");
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.querySelector('[data-nav="home"]').classList.add('active');
        }
    }
    renderCategoryTabs();
}

/* Helper to navigate to section from homepage buttons */
window.navigateToSection = function(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    sections.forEach(sec => {
        if (sec.id === sectionId) {
            sec.classList.add('active-section');
        } else {
            sec.classList.remove('active-section');
        }
    });

    navLinks.forEach(l => {
        if (l.getAttribute('data-nav') === sectionId) {
            l.classList.add('active');
        } else {
            l.classList.remove('active');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* Cart Functions */
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function initCart() {
    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkoutCart);
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    renderCart();
}

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    const cartContent = document.getElementById('cartContent');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartContent) return;
    
    if (cart.length === 0) {
        cartContent.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }
    
    cartContent.style.display = 'block';
    cartEmpty.style.display = 'none';
    cartSummary.style.display = 'block';
    
    let total = 0;
    let html = '<div class="cart-items">';
    
    cart.forEach((item, index) => {
        const itemTotal = parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'">
                </div>
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p class="cart-item-code">كود: ${item.code}</p>
                    <p class="cart-item-price">${item.price}</p>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartItemQuantity(${index}, -1)" class="qty-btn">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartItemQuantity(${index}, 1)" class="qty-btn">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <button onclick="removeFromCart(${index})" class="btn-remove">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    cartContent.innerHTML = html;
    cartTotal.textContent = total.toFixed(0) + ' شيكل';
}

function updateCartItemQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        localStorage.setItem('hto_cart', JSON.stringify(cart));
        updateCartBadge();
        renderCart();
    }
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    
    cart.splice(index, 1);
    localStorage.setItem('hto_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
}

function clearCart() {
    if (confirm('هل أنت متأكد من إفراغ السلة؟')) {
        localStorage.removeItem('hto_cart');
        updateCartBadge();
        renderCart();
    }
}

function checkoutCart() {
    const cart = JSON.parse(localStorage.getItem('hto_cart') || '[]');
    
    if (cart.length === 0) {
        alert('السلة فارغة!');
        return;
    }
    
    let message = 'مرحباً، أريد طلب المنتجات التالية:\n\n';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.quantity;
        total += itemTotal;
        message += `- ${item.title} (كود: ${item.code})\n`;
        message += `  الكمية: ${item.quantity}\n`;
        message += `  السعر: ${item.price}\n\n`;
    });
    
    message += `المجموع الكلي: ${total.toFixed(0)} شيكل\n\n`;
    message += 'أرجو التواصل معي لإتمام الطلب.';
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

/* Navigation Router (Tab Switcher) */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    // Default to home section
    const homeSection = document.getElementById('home');
    if (homeSection) {
        sections.forEach(sec => sec.classList.remove('active-section'));
        homeSection.classList.add('active-section');
    }

    // Handle initial hash from URL
    const hash = window.location.hash;
    if (hash) {
        const sectionId = hash.replace('#', '');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            // Hide all sections first
            sections.forEach(sec => sec.classList.remove('active-section'));
            // Show target hash section
            targetSection.classList.add('active-section');
            // Update nav links
            navLinks.forEach(l => l.classList.remove('active'));
            const activeLink = document.querySelector(`[data-nav="${sectionId}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    }

    // Handle Nav Clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetNav = link.getAttribute('data-nav');
            if (!targetNav) {
                // If it's a normal link without data-nav (e.g. on product.html pointing back to index.html),
                // allow the browser's default navigation.
                return;
            }
            e.preventDefault();

            // Update Active Link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Show Target Section
            sections.forEach(sec => {
                if (sec.id === targetNav) {
                    sec.classList.add('active-section');
                } else {
                    sec.classList.remove('active-section');
                }
            });

            // Close Mobile Menu if open
            if (navMenu) {
                navMenu.classList.remove('mobile-active');
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Mobile Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-active');
        });
    }
}

/* Helper function to create product card DOM element */
function createProductCard(prod) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const adminControlsHTML = isAdminLoggedIn ? `
        <div class="admin-controls">
            <button class="btn btn-edit" onclick="openEditProductModal('${prod.id}')">
                <i class="fa-solid fa-pen"></i> تعديل
            </button>
            <button class="btn btn-delete" onclick="deleteProduct('${prod.id}')">
                <i class="fa-solid fa-trash"></i> حذف
            </button>
        </div>
    ` : '';

    const oldPriceHTML = prod.oldPrice ? `<span class="product-old-price">${prod.oldPrice}</span>` : '';
    const discountHTML = prod.discount ? `<span class="product-discount-tag">${prod.discount}</span>` : '';

    let thumbsHTML = '';
    if (prod.images && prod.images.length > 1) {
        thumbsHTML = `<div class="product-gallery-thumbs">` +
            prod.images.map((imgUrl, idx) => `
                <img src="${imgUrl}" class="thumb-img ${idx === 0 ? 'active' : ''}" onclick="changeProductMainImage(this, '${imgUrl}')" alt="صورة ${idx+1}">
            `).join('') + `</div>`;
    }

    card.innerHTML = `
        <div class="product-image-box">
            <img src="${prod.image}" class="main-prod-img" alt="${prod.title}" onerror="this.src='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'">
            <span class="product-code-badge">كود: ${prod.code}</span>
        </div>
        ${thumbsHTML}
        <div class="product-details">
            <h3 class="product-title">${prod.title}</h3>
            <div class="product-price-container">
                <span class="product-price">${prod.price}</span>
                ${oldPriceHTML}
                ${discountHTML}
            </div>
            <p class="product-desc">${prod.desc}</p>
            <div class="product-buttons-row">
                <button class="btn btn-whatsapp" onclick="openOrderModal('${prod.id}')">
                    <i class="fa-brands fa-whatsapp"></i> واتساب
                </button>
                <button class="btn btn-add-cart" onclick="addToCart('${prod.id}')">
                    <i class="fa-solid fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
            ${adminControlsHTML}
        </div>
    `;

    // Make card clickable
    card.addEventListener('click', (e) => {
        if (e.target.closest('button') || e.target.closest('.thumb-img') || e.target.closest('.admin-controls')) {
            return;
        }
        window.location.href = `product.html?id=${prod.id}`;
    });
    return card;
}

/* Render Products List */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const homeGrid = document.getElementById('homeFeaturedProductsGrid');

    if (grid) grid.innerHTML = "";
    if (homeGrid) homeGrid.innerHTML = "";

    const productsList = (window.products && window.products.length > 0) ? window.products : products;

    // Filter products for the products section grid based on currentCategoryFilter
    const gridProducts = currentCategoryFilter === 'all'
        ? productsList
        : productsList.filter(prod => prod.category === currentCategoryFilter);

    if (grid) {
        if (gridProducts.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted); font-size: 1.1rem;">لا توجد منتجات في هذا القسم حالياً 🛍️</div>`;
        } else {
            gridProducts.forEach(prod => grid.appendChild(createProductCard(prod)));
        }
    }

    if (homeGrid) {
        productsList.forEach(prod => homeGrid.appendChild(createProductCard(prod)));
    }
}

/* Filter Products by Category */
window.filterProductsCategory = function(category, btnElement) {
    currentCategoryFilter = category;

    // Update active button state in category tabs
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    } else {
        const targetBtn = document.querySelector(`.category-btn[data-category="${category}"]`);
        if (targetBtn) targetBtn.classList.add('active');
    }

    renderProducts();
};

/* Helper to switch product main image when clicking thumbnails */
window.changeProductMainImage = function(thumbElement, newSrc) {
    const card = thumbElement.closest('.product-card');
    if (!card) return;
    const mainImg = card.querySelector('.main-prod-img');
    if (mainImg) mainImg.src = newSrc;
    
    card.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
    thumbElement.classList.add('active');
};

/* Render Videos List */
function renderVideos() {
    const grid = document.getElementById('videosGrid');
    const homeGrid = document.getElementById('homeFeaturedVideosGrid');

    if (grid) grid.innerHTML = "";
    if (homeGrid) homeGrid.innerHTML = "";

    videos.forEach(vid => {
        const createCard = () => {
            const card = document.createElement('div');
            card.className = 'video-card';
            
            let videoEmbedHTML = '';
            let formattedUrl = vid.url || '';
            if (formattedUrl.includes('youtube.com/watch?v=')) {
                const v = formattedUrl.split('v=')[1]?.split('&')[0];
                formattedUrl = `https://www.youtube.com/embed/${v}`;
            } else if (formattedUrl.includes('youtu.be/')) {
                const v = formattedUrl.split('youtu.be/')[1]?.split('?')[0];
                formattedUrl = `https://www.youtube.com/embed/${v}`;
            } else if (formattedUrl.includes('youtube.com/shorts/')) {
                const v = formattedUrl.split('shorts/')[1]?.split('?')[0];
                formattedUrl = `https://www.youtube.com/embed/${v}`;
            }

            if (formattedUrl.includes('facebook.com') || formattedUrl.includes('fb.watch') || formattedUrl.includes('fb.gg')) {
                const fbEmbedSrc = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(formattedUrl)}&show_text=false&autoplay=false`;
                videoEmbedHTML = `<iframe src="${fbEmbedSrc}" allowfullscreen style="border:none;overflow:hidden;width:100%;height:100%;" scrolling="no" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
            } else if (formattedUrl.includes('youtube.com') || formattedUrl.includes('youtu.be')) {
                videoEmbedHTML = `<iframe src="${formattedUrl}" allowfullscreen title="${vid.title}"></iframe>`;
            } else {
                videoEmbedHTML = `<video controls src="${formattedUrl}"></video>`;
            }

            const adminControlsHTML = isAdminLoggedIn ? `
                <div class="admin-controls">
                    <button class="btn btn-delete" onclick="deleteVideo('${vid.id}')">
                        <i class="fa-solid fa-trash"></i> حذف الفيديو
                    </button>
                </div>
            ` : '';

            card.innerHTML = `
                <div class="video-player-container">
                    ${videoEmbedHTML}
                </div>
                <div class="video-info">
                    <h3 class="video-title">${vid.title}</h3>
                    <span class="video-code">كود المنتج: ${vid.code}</span>
                    <p class="video-desc">${vid.desc}</p>
                    <button class="btn btn-whatsapp btn-block" onclick="orderVideoProduct('${vid.code}')">
                        <i class="fa-brands fa-whatsapp"></i> اطلب هذا المنتج من الفيديو
                    </button>
                    ${adminControlsHTML}
                </div>
            `;
            return card;
        };

        if (grid) grid.appendChild(createCard());
        if (homeGrid) homeGrid.appendChild(createCard());
    });
}

/* Modals Setup */
function initModals() {
    // Order Modal
    const orderModal = document.getElementById('orderModal');
    const closeOrderModalBtn = document.getElementById('closeOrderModal');

    if (closeOrderModalBtn) {
        closeOrderModalBtn.addEventListener('click', () => {
            orderModal.classList.remove('active');
        });
    }

    // Login Modal Handlers
    const loginModal = document.getElementById('loginModal');
    const adminAuthBtn = document.getElementById('adminAuthBtn');
    const closeLoginModalBtn = document.getElementById('closeLoginModal');

    if (adminAuthBtn) {
        adminAuthBtn.addEventListener('click', () => {
            if (isAdminLoggedIn) {
                // Logout
                if (confirm('هل ترغب في تسجيل الخروج من نظام المدير؟')) {
                    isAdminLoggedIn = false;
                    localStorage.setItem("hto_admin_logged_in", "false");
                    updateAdminUI();
                }
            } else {
                loginModal.classList.add('active');
            }
        });
    }

    if (closeLoginModalBtn) {
        closeLoginModalBtn.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });
    }

    // Add Category Modal
    const addCategoryModal = document.getElementById('addCategoryModal');
    const openAddCategoryBtn = document.getElementById('openAddCategoryBtn');
    const closeAddCategoryModalBtn = document.getElementById('closeAddCategoryModal');

    if (openAddCategoryBtn) {
        openAddCategoryBtn.addEventListener('click', () => {
            if (!isAdminLoggedIn) {
                alert('عذراً، يجب تسجيل الدخول كمدير أولاً لإضافة أقسام!');
                loginModal.classList.add('active');
                return;
            }
            renderManageCategoriesList();
            addCategoryModal.classList.add('active');
        });
    }
    if (closeAddCategoryModalBtn) {
        closeAddCategoryModalBtn.addEventListener('click', () => {
            addCategoryModal.classList.remove('active');
        });
    }

    // Add Product Modal
    const addProductModal = document.getElementById('addProductModal');
    const openAddProductBtn = document.getElementById('openAddProductBtn');
    const closeAddProductModalBtn = document.getElementById('closeAddProductModal');

    if (openAddProductBtn) {
        openAddProductBtn.addEventListener('click', () => {
            if (!isAdminLoggedIn) {
                alert('عذراً، يجب تسجيل الدخول كمدير أولاً لإضافة منتجات!');
                loginModal.classList.add('active');
                return;
            }
            addProductModal.classList.add('active');
        });
    }
    if (closeAddProductModalBtn) {
        closeAddProductModalBtn.addEventListener('click', () => {
            addProductModal.classList.remove('active');
        });
    }

    // Add Video Modal
    const addVideoModal = document.getElementById('addVideoModal');
    const openAddVideoBtn = document.getElementById('openAddVideoBtn');
    const closeAddVideoModalBtn = document.getElementById('closeAddVideoModal');

    if (openAddVideoBtn) {
        openAddVideoBtn.addEventListener('click', () => {
            if (!isAdminLoggedIn) {
                alert('عذراً، يجب تسجيل الدخول كمدير أولاً لإضافة فيديوهات!');
                loginModal.classList.add('active');
                return;
            }
            addVideoModal.classList.add('active');
        });
    }
    if (closeAddVideoModalBtn) {
        closeAddVideoModalBtn.addEventListener('click', () => {
            addVideoModal.classList.remove('active');
        });
    }

    // Close Modals on Overlay Click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
    });
}

/* Open Order Modal for Specific Product */
window.openOrderModal = function(productId) {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    selectedProductForOrder = prod;

    // Fill Summary in Modal
    document.getElementById('orderModalProdImg').src = prod.image;
    document.getElementById('orderModalProdTitle').innerText = prod.title;
    document.getElementById('orderModalProdPrice').innerText = prod.price;
    document.getElementById('orderModalProdCode').innerText = `رقم المنتج: ${prod.code}`;

    // Show Modal
    document.getElementById('orderModal').classList.add('active');
};

/* Order Product using Code from Video Section */
window.orderVideoProduct = function(prodCode) {
    let prod = products.find(p => p.code === prodCode);
    if (!prod) {
        // Create dummy matching product if not found
        prod = {
            id: prodCode,
            title: `منتج كود (${prodCode})`,
            price: "حسب المواصفات",
            code: prodCode,
            image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
        };
    }
    openOrderModal(prod.id);
};

/* Forms Submissions */
function initForms() {
    // Add Category Form
    const addCategoryForm = document.getElementById('addCategoryForm');
    if (addCategoryForm) {
        addCategoryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!isAdminLoggedIn) {
                alert('عذراً، يجب تسجيل الدخول كمدير أولاً لإضافة أقسام!');
                return;
            }

            const nameInput = document.getElementById('newCategoryName');
            const iconInput = document.getElementById('newCategoryIcon');

            const catName = nameInput.value.trim();
            const catIcon = iconInput.value.trim();
            if (!catName) return;

            const newCat = {
                id: 'cat_' + Date.now(),
                name: catName,
                icon: catIcon || 'fa-solid fa-layer-group'
            };

            categories.push(newCat);
            window.categories = categories;
            localStorage.setItem('hto_categories', JSON.stringify(categories));
            syncToCloud('hto_categories', categories);

            renderCategoryTabs();
            populateCategoryDropdowns();
            renderManageCategoriesList();

            nameInput.value = '';
            iconInput.value = '';

            const addCategoryModal = document.getElementById('addCategoryModal');
            if (addCategoryModal) addCategoryModal.classList.remove('active');
            showToast(`تم إضافة القسم الجديد "${catName}" بنجاح! 🎉`);
        });
    }

    // WhatsApp Order Form Submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!selectedProductForOrder) return;

            const name = document.getElementById('custName').value.trim();
            const phone = document.getElementById('custPhone').value.trim();
            const qty = document.getElementById('custQty').value.trim();
            const region = document.getElementById('custRegion').value;
            const address = document.getElementById('custAddress').value.trim();

            // Format WhatsApp Message Text
            const text = `مرحباً Home Textile Online 👋%0A%0Aأرغب في طلب المنتج التالي:%0A📌 *اسم المنتج:* ${selectedProductForOrder.title}%0A🔢 *رقم المنتج (الكود):* ${selectedProductForOrder.code}%0A💰 *سعر المنتج:* ${selectedProductForOrder.price}%0A%0A📋 *تفاصيل الطلب والزبون:*%0A👤 *اسم الزبون:* ${name}%0A📞 *رقم التليفون:* ${phone}%0A📦 *الكمية المطلوبة:* ${qty}%0A🚚 *منطقة التوصيل:* ${region} (يرجى تحديد تكلفة التوصيل)%0A📍 *العنوان التفصيلي:* ${address}%0A%0Aيرجى تأكيد الطلب والتواصل معي!`;

            // Clean whatsapp number (remove +)
            const cleanNumber = WHATSAPP_NUMBER.replace('+', '');
            const whatsappUrl = `https://wa.me/${cleanNumber}?text=${text}`;

            // Redirect to WhatsApp
            window.open(whatsappUrl, '_blank');

            // Increment Order Clicks Counter
            orderClickCount++;
            localStorage.setItem("hto_order_clicks", orderClickCount.toString());
            updateAdminUI();

            // Close modal & reset form
            document.getElementById('orderModal').classList.remove('active');
            orderForm.reset();
        });
    }

    // Add Product Form Submission
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();

            try {
                const title = document.getElementById('newProdTitle').value.trim();
                const code = document.getElementById('newProdCode').value.trim();
                const price = document.getElementById('newProdPrice').value.trim();
                const desc = document.getElementById('newProdDesc').value.trim();
                const category = document.getElementById('newProdCategory').value;
                const fileInput = document.getElementById('newProdFile');

                const defaultImg = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80";

                const executeAdd = (imgData) => {
                    const newProd = {
                        id: 'HT-' + Date.now(),
                        title: title,
                        code: code,
                        price: price,
                        image: imgData || defaultImg,
                        desc: desc,
                        category: category
                    };

                    products.unshift(newProd);

                    try {
                        localStorage.setItem("hto_products", JSON.stringify(products));
                    } catch (err) {
                        console.log("Local storage full, skipping local cache.");
                    }

                    syncToCloud("hto_products", products);
                    renderProducts();
                    updateAdminUI();

                    document.getElementById('addProductModal').classList.remove('active');
                    addProductForm.reset();
                    alert('تمت إضافة المنتج بنجاح وتحديث المتجر!');
                };

                if (fileInput && fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(evt) {
                        executeAdd(evt.target.result);
                    };
                    reader.onerror = function() {
                        executeAdd(defaultImg);
                    };
                    reader.readAsDataURL(fileInput.files[0]);
                } else {
                    executeAdd(defaultImg);
                }
            } catch (error) {
                alert("تعذر حفظ المنتج: " + error.message);
            }
        });
    }

    // Add Video Form Submission
    const addVideoForm = document.getElementById('addVideoForm');
    if (addVideoForm) {
        addVideoForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = document.getElementById('newVidTitle').value.trim();
            const code = document.getElementById('newVidCode').value.trim();
            const urlInput = document.getElementById('newVidUrl').value.trim();
            const desc = document.getElementById('newVidDesc').value.trim();
            const fileInput = document.getElementById('newVidFile');

            const executeAddVideo = (videoSource) => {
                const newVid = {
                    id: 'v-' + Date.now(),
                    title,
                    code,
                    url: videoSource || urlInput,
                    desc
                };

                videos.unshift(newVid);
                try {
                    localStorage.setItem("hto_videos", JSON.stringify(videos));
                } catch (err) {
                    console.log("Local storage full for videos");
                }
                syncToCloud("hto_videos", videos);

                renderVideos();
                updateAdminUI();

                // Close Modal & Reset Form
                document.getElementById('addVideoModal').classList.remove('active');
                addVideoForm.reset();
                alert('تمت إضافة الفيديو بنجاح إلى قسم الفيديوهات!');
            };

            if (fileInput && fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    executeAddVideo(evt.target.result);
                };
                reader.onerror = function() {
                    executeAddVideo(urlInput);
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else if (urlInput) {
                executeAddVideo(urlInput);
            } else {
                alert('يرجى اختيار ملف فيديو أو إدخال رابط فيديو!');
            }
        });
    }

    // Login Form Submission
    const loginForm = document.getElementById('loginForm');
    const loginErrorMsg = document.getElementById('loginErrorMsg');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('adminEmail').value.trim();
            const pass = document.getElementById('adminPassword').value.trim();

            if (user === ADMIN_USER && pass === ADMIN_PASS) {
                isAdminLoggedIn = true;
                localStorage.setItem("hto_admin_logged_in", "true");
                updateAdminUI();
                renderProducts();
                renderVideos();
                loginErrorMsg.style.display = "none";
                document.getElementById('loginModal').classList.remove('active');
                loginForm.reset();

                // Switch view to Admin Dashboard Tab
                document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
                document.getElementById('admin').classList.add('active-section');

                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                document.getElementById('adminDashboardTab').classList.add('active');

                alert('أهلاً بك! تم تسجيل دخول المدير بنجاح وسُجل دخولك لوحة تحكم مدير المتجر.');
            } else {
                loginErrorMsg.style.display = "block";
            }
        });
    }

    // Edit Product Form Submission
    const editProductForm = document.getElementById('editProductForm');
    if (editProductForm) {
        editProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('editProdId').value;
            const prod = products.find(p => p.id === id);

            if (prod) {
                const title = document.getElementById('editProdTitle').value.trim();
                const code = document.getElementById('editProdCode').value.trim();
                const price = document.getElementById('editProdPrice').value.trim();
                const image = document.getElementById('editProdImg').value.trim();
                const desc = document.getElementById('editProdDesc').value.trim();
                const category = document.getElementById('editProdCategory').value;
                const fileInput = document.getElementById('editProdFile');

                const applyEdit = (imgUrl) => {
                    prod.title = title;
                    prod.code = code;
                    prod.price = price;
                    if (imgUrl) prod.image = imgUrl;
                    prod.desc = desc;
                    prod.category = category;

                    localStorage.setItem("hto_products", JSON.stringify(products));
                    syncToCloud("hto_products", products);
                    renderProducts();

                    document.getElementById('editProductModal').classList.remove('active');
                    alert('تم تحديث بيانات المنتج والسعر بنجاح وسيتزامن للجميع!');
                };

                if (fileInput && fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        const img = new Image();
                        img.onload = function() {
                            const canvas = document.createElement('canvas');
                            const ctx = canvas.getContext('2d');
                            const maxWidth = 800;
                            const maxHeight = 800;
                            let width = img.width;
                            let height = img.height;

                            if (width > height) {
                                if (width > maxWidth) {
                                    height *= maxWidth / width;
                                    width = maxWidth;
                                }
                            } else {
                                if (height > maxHeight) {
                                    width *= maxHeight / height;
                                    height = maxHeight;
                                }
                            }

                            canvas.width = width;
                            canvas.height = height;
                            ctx.drawImage(img, 0, 0, width, height);

                            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.75);
                            applyEdit(compressedDataUrl);
                        };
                        img.src = event.target.result;
                    };
                    reader.readAsDataURL(fileInput.files[0]);
                } else {
                    applyEdit(image);
                }
            }
        });
    }

    // Close Edit Product Modal Button
    const closeEditProductModalBtn = document.getElementById('closeEditProductModal');
    if (closeEditProductModalBtn) {
        closeEditProductModalBtn.addEventListener('click', () => {
            document.getElementById('editProductModal').classList.remove('active');
        });
    }
}

/* Admin Actions: Edit & Delete Products/Videos */
window.openEditProductModal = function(productId) {
    if (!isAdminLoggedIn) return;
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    document.getElementById('editProdId').value = prod.id;
    document.getElementById('editProdTitle').value = prod.title;
    document.getElementById('editProdCode').value = prod.code;
    document.getElementById('editProdPrice').value = prod.price;
    document.getElementById('editProdImg').value = prod.image;
    document.getElementById('editProdDesc').value = prod.desc;
    document.getElementById('editProdCategory').value = prod.category || 'general';

    document.getElementById('editProductModal').classList.add('active');
};

window.deleteProduct = function(productId) {
    if (!isAdminLoggedIn) return;
    if (confirm('هل أنت تأكد من رغبتك في حذف هذا المنتج من المتجر؟')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem("hto_products", JSON.stringify(products));
        syncToCloud("hto_products", products);
        renderProducts();
        updateAdminUI();
        alert('تم حذف المنتج بنجاح وتحديث المتجر للجميع.');
    }
};

window.deleteVideo = function(videoId) {
    if (!isAdminLoggedIn) return;
    if (confirm('هل أنت تأكد من رغبتك في حذف هذا الفيديو؟')) {
        videos = videos.filter(v => v.id !== videoId);
        localStorage.setItem("hto_videos", JSON.stringify(videos));
        syncToCloud("hto_videos", videos);
        renderVideos();
        updateAdminUI();
        alert('تم حذف الفيديو بنجاح وتحديث المتجر للجميع.');
    }
};

// Export Backup JSON
const exportBackupBtn = document.getElementById('exportBackupBtn');
if (exportBackupBtn) {
    exportBackupBtn.addEventListener('click', () => {
        const backupData = {
            products: products,
            videos: videos
        };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `hto_backup_${Date.now()}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });
}

// Import Backup JSON
const importBackupInput = document.getElementById('importBackupInput');
if (importBackupInput) {
    importBackupInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const parsed = JSON.parse(event.target.result);
                if (parsed.products && Array.isArray(parsed.products)) {
                    products = parsed.products;
                    localStorage.setItem("hto_products", JSON.stringify(products));
                    syncToCloud("hto_products", products);
                }
                if (parsed.videos && Array.isArray(parsed.videos)) {
                    videos = parsed.videos;
                    localStorage.setItem("hto_videos", JSON.stringify(videos));
                    syncToCloud("hto_videos", videos);
                }
                renderProducts();
                renderVideos();
                updateAdminUI();
                alert("تم استرجاع ونشر جميع المنتجات والبيانات بنجاح!");
            } catch (err) {
                alert("الملف غير صالح لاسترجاع المنتجات: " + err.message);
            }
        };
        reader.readAsText(file);
    });
}
