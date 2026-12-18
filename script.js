const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_zones: "الأقسام",
        nav_team: "الإدارة والفريق",
        nav_contact: "تواصل معنا",
        status_open: "مفتوح الآن",
        status_closed: "مغلق حالياً (نفتح 3:00 م)",
        hero_tag: "وجهتك الأولى للترفيه والألعاب",
        hero_title: "مبنى <span>E-SPORTS</span> المتكامل للألعاب والترفيه",
        hero_desc: "استمتع بتجربة ترفيهية متكاملة تجمع كل وسائل المتعة تحت سقف واحد؛ بدءاً من أحدث أجهزة PlayStation 4 وغرف الـ VIP المجهزة بـ PlayStation 5، مروراً بصالة البلياردو الاحترافية ومنطقة ألعاب الأطفال، وحتى ركن الإندومي والماركت المتكامل لكل السناكس والمشروبات.",
        hero_btn_explore: "استكشف الأقسام",
        hero_btn_book: "احجز مكانك الآن",
        working_hours_short: "يوميًا: 3:00 عصراً – 12:00 منتصف الليل",
        working_hours_full: "يوميًا من 3:00 عصراً حتى 12:00 منتصف الليل",
        zones_title: "أقسام <span>E-SPORTS</span>",
        zones_subtitle: "اضغط على أي قسم للدخول لصفحته واستعراض الصور والأسعار والحجز المباشر",
        view_details: "التفاصيل والحجز",
        team_title: "الإدارة و<span>فريق العمل</span>",
        team_subtitle: "نخبة متميزة لخدمتكم وتنظيم أفضل تجربة لعب وترفيه",
        ceo_badge: "المدير التنفيذي • CEO",
        ceo_name: "مستر علاء نبيل",
        ceo_role: "مدير مبنى E-SPORTS",
        ceo2_badge: "المدير التنفيذي • CEO",
        ceo2_name: "مستر طه مرسي",
        ceo2_role: "مدير مبنى E-SPORTS",
        team_1_name: "إسماعيل خليل",
        team_2_name: "محمد لطفي",
        team_3_name: "أحمد علاء",
        team_role: "فريق العمل والاستقبال",
        dev_tag: "تصميم وتطوير المنصة • Designed & Developed by",
        back_home: "العودة للصفحة الرئيسية",
        prices_list_title: "قائمة الأسعار والتفاصيل:",
        quick_book_title: "احجز أو اطلب الآن عبر واتساب:",
        select_option: "اختر النوع / الباقة:",
        select_qty: "العدد / الساعات:",
        total_price: "الإجمالي التقديري:",
        confirm_wa: "إرسال الحجز على واتساب",
        footer_desc: "المكان المتكامل لكل عشاق الألعاب والترفيه. نرحب بكم يومياً بأفضل الأجهزة والخدمات.",
        footer_hours_title: "مواعيد العمل",
        footer_contact_title: "تواصل معنا",
        currency: "جنيه",
        wa_greeting: "أهلاً E-SPORTS، حابب أحجز / أطلب:"
    },
    en: {
        nav_home: "Home",
        nav_zones: "Zones",
        nav_team: "Management & Team",
        nav_contact: "Contact",
        status_open: "Open Now",
        status_closed: "Closed (Opens 3:00 PM)",
        hero_tag: "Your Ultimate Gaming & Entertainment Destination",
        hero_title: "<span>E-SPORTS</span> Complete Gaming & Entertainment Hub",
        hero_desc: "Experience all-in-one entertainment under one roof; from the latest PlayStation 4 consoles and PlayStation 5 VIP rooms, to our professional billiards hall, kids play area, Indomie corner, and a full market stocked with snacks and cold drinks.",
        hero_btn_explore: "Explore Zones",
        hero_btn_book: "Book Your Spot",
        working_hours_short: "Daily: 3:00 PM – 12:00 AM",
        working_hours_full: "Daily from 3:00 PM until 12:00 AM",
        zones_title: "<span>E-SPORTS</span> Zones",
        zones_subtitle: "Click any zone to view its gallery, full pricing, and instant booking",
        view_details: "Details & Booking",
        team_title: "Management & <span>Our Team</span>",
        team_subtitle: "Dedicated professionals ensuring you get the best gaming experience",
        ceo_badge: "Chief Executive Officer • CEO",
        ceo_name: "Mr. Alaa Nabil",
        ceo_role: "CEO of E-SPORTS",
        ceo2_badge: "Chief Executive Officer • CEO",
        ceo2_name: "Mr. Taha Morsi",
        ceo2_role: "CEO of E-SPORTS",
        team_1_name: "Ismail Khalil",
        team_2_name: "Mohamed Lotfy",
        team_3_name: "Ahmed Alaa",
        team_role: "Operations & Reception Team",
        dev_tag: "Designed & Developed by",
        back_home: "Back to Home",
        prices_list_title: "Pricing & Details:",
        quick_book_title: "Book or Order via WhatsApp:",
        select_option: "Select Option / Package:",
        select_qty: "Quantity / Hours:",
        total_price: "Estimated Total:",
        confirm_wa: "Send Booking on WhatsApp",
        footer_desc: "The all-in-one hub for gaming and entertainment lovers. Welcoming you daily with top gear and service.",
        footer_hours_title: "Working Hours",
        footer_contact_title: "Contact Us",
        currency: "EGP",
        wa_greeting: "Hello E-SPORTS, I would like to book / order:"
    }
};

const zonesData = [
    {
        id: "playstation",
        whatsappPhone: "201024574868", // أحمد علاء - مسؤول غرف PlayStation 4
        images: ["images/ps4.jpeg", "images/ps4_2.jpeg"],
        badge: { ar: "ألعاب إلكترونية", en: "Console Gaming" },
        title: { ar: "قسم البلاي ستيشن", en: "PlayStation Zone" },
        startPrice: { ar: "60 جنيه / ساعة", en: "60 EGP / Hr" },
        shortDesc: {
            ar: "صالة مجهزة بشاشات عرض عالية الدقة وأحدث ألعاب PlayStation 4.",
            en: "Equipped with HD screens and the latest PlayStation 4 games."
        },
        fullDesc: {
            ar: "استمتع بأقوى المنافسات مع أصحابك على أجهزة PlayStation 4 بشاشات كبيرة وصوت نقي وجلسات مريحة مصممة لأطول ساعات اللعب.",
            en: "Enjoy intense matches with friends on PlayStation 4 consoles featuring large HD screens and comfortable seating for long sessions."
        },
        prices: [
            { label: { ar: "ساعة لعب PlayStation 4", en: "PlayStation 4 (1 Hour)" }, priceText: { ar: "60 جنيه", en: "60 EGP" }, value: 60 }
        ],
        options: [
            { label: { ar: "بلاي ستيشن 4 (ساعة)", en: "PlayStation 4 (Per Hour)" }, price: 60 }
        ]
    },
    {
        id: "vip",
        whatsappPhone: "201013272152", // إسماعيل خليل - مسؤول PlayStation 5 والبلياردو
        images: ["images/vip.jpeg"],
        badge: { ar: "خصوصية وفخامة", en: "Luxury & Privacy" },
        title: { ar: "قسم الـ VIP", en: "VIP Zone" },
        startPrice: { ar: "80 جنيه / ساعة", en: "80 EGP / Hr" },
        shortDesc: {
            ar: "غرف خاصة مجهزة بأجهزة PlayStation 5 وجلسات فاخرة.",
            en: "Private rooms equipped with PlayStation 5 and luxury seating."
        },
        fullDesc: {
            ar: "تجربة لعب استثنائية في خصوصية تامة داخل غرف الـ VIP المزودة بأجهزة PlayStation 5 فائقة السرعة وأجواء إضاءة احترافية.",
            en: "An exceptional gaming experience in full privacy inside our VIP rooms powered by ultra-fast PlayStation 5 consoles."
        },
        prices: [
            { label: { ar: "ساعة لعب PlayStation 5 VIP", en: "PlayStation 5 VIP (1 Hour)" }, priceText: { ar: "80 جنيه", en: "80 EGP" }, value: 80 }
        ],
        options: [
            { label: { ar: "غرفة VIP - بلاي ستيشن 5 (ساعة)", en: "VIP Room - PS5 (Per Hour)" }, price: 80 }
        ]
    },
    {
        id: "billiards",
        whatsappPhone: "201013272152", // إسماعيل خليل - مسؤول PlayStation 5 والبلياردو
        images: ["images/billiards.jpeg"],
        badge: { ar: "تحدي وتركيز", en: "Skill & Focus" },
        title: { ar: "قسم البلياردو", en: "Billiards Zone" },
        startPrice: { ar: "70 جنيه / ساعة", en: "70 EGP / Hr" },
        shortDesc: {
            ar: "صالة بلياردو احترافية تضم ترابيزة صغيرة وترابيزة كبيرة.",
            en: "Professional billiards hall featuring small and large tables."
        },
        fullDesc: {
            ar: "تحدى أصحابك في صالة البلياردو المجهزة بإضاءة مثالية وترابيزات احترافية بمقاسين (ترابيزة صغيرة وترابيزة كبيرة) بنفس السعر المميز.",
            en: "Challenge your friends in our perfectly lit billiards hall featuring both small and large professional tables at the same great rate."
        },
        prices: [
            { label: { ar: "ترابيزة بلياردو صغيرة (ساعة)", en: "Small Billiards Table (1 Hour)" }, priceText: { ar: "70 جنيه", en: "70 EGP" }, value: 70 },
            { label: { ar: "ترابيزة بلياردو كبيرة (ساعة)", en: "Large Billiards Table (1 Hour)" }, priceText: { ar: "70 جنيه", en: "70 EGP" }, value: 70 }
        ],
        options: [
            { label: { ar: "ترابيزة بلياردو صغيرة (ساعة)", en: "Small Table (Per Hour)" }, price: 70 },
            { label: { ar: "ترابيزة بلياردو كبيرة (ساعة)", en: "Large Table (Per Hour)" }, price: 70 }
        ]
    },
    {
        id: "kids",
        whatsappPhone: "201013272152",
        images: ["images/kids.jpeg"],
        badge: { ar: "مرح للأطفال", en: "Kids Fun" },
        title: { ar: "قسم ألعاب الأطفال", en: "Kids Zone" },
        startPrice: { ar: "20 جنيه / لعبة", en: "20 EGP / Game" },
        shortDesc: {
            ar: "ألعاب تفاعلية ممتعة: هوكي، تيك بول (كورة)، عربيات، مسدسات، وبيبي فيبريتور.",
            en: "Exciting interactive games: Air Hockey, Teqball, Cars, Guns, and Baby Vibrator."
        },
        fullDesc: {
            ar: "منطقة ألعاب آمنة وممتعة تضم طاولة الهوكي، لعبة الكورة (تيك بول)، ألعاب العربيات، ألعاب المسدسات التفاعلية، والبيبي فيبريتور بسعر موحد ومناسب للجميع.",
            en: "A safe and fun play area featuring Air Hockey, Teqball, racing Cars, interactive Guns, and Baby Vibrator games at a unified affordable price."
        },
        prices: [
            { label: { ar: "لعبة الهوكي (5 دقائق)", en: "Air Hockey (5 Mins)" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 },
            { label: { ar: "لعبة الكورة - تيك بول (ربع ساعة)", en: "Teqball Football (15 Mins)" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 },
            { label: { ar: "لعبة العربيات (Cars)", en: "Cars Game" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 },
            { label: { ar: "لعبة المسدسات (Guns)", en: "Guns Game" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 },
            { label: { ar: "بيبي فيبريتور (Baby Vibrator)", en: "Baby Vibrator" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 }
        ],
        options: [
            { label: { ar: "لعبة الهوكي (جيم - 5 دقائق)", en: "Air Hockey (5 Mins)" }, price: 20 },
            { label: { ar: "لعبة الكورة - تيك بول (جيم - ربع ساعة)", en: "Teqball Football (15 Mins)" }, price: 20 },
            { label: { ar: "عربيات (Cars)", en: "Cars Game" }, price: 20 },
            { label: { ar: "مسدسات (Guns)", en: "Guns Game" }, price: 20 },
            { label: { ar: "بيبي فيبريتور (Baby Vibrator)", en: "Baby Vibrator" }, price: 20 }
        ]
    },
    {
        id: "market",
        whatsappPhone: "201013272152",
        images: ["images/market1.jpeg", "images/market2.jpeg", "images/market3.jpeg"],
        badge: { ar: "سناكس ومشروبات", en: "Snacks & Drinks" },
        title: { ar: "قسم الماركت", en: "Market Zone" },
        startPrice: { ar: "5 – 50 جنيه", en: "5 – 50 EGP" },
        shortDesc: {
            ar: "تشكيلة متنوعة من السناكس، الشيبسي، والحلويات والمشروبات الباردة.",
            en: "Wide variety of snacks, chips, chocolates, and cold beverages."
        },
        fullDesc: {
            ar: "كل اللي تحتاجه أثناء اللعب متوفر في ماركت E-SPORTS؛ رفوف متكاملة من البسكويت والشوكولاتة، استاند شيبسي بكل النكهات، وثلاجة مشروبات ومياه باردة.",
            en: "Everything you need while gaming is right here at E-SPORTS Market; full shelves of biscuits and chocolates, chips racks, and chilled drinks."
        },
        prices: [
            { label: { ar: "سناكس وحلويات متنوعة", en: "Assorted Snacks & Sweets" }, priceText: { ar: "تبدأ من 5 جنيه", en: "Starts from 5 EGP" }, value: 10 },
            { label: { ar: "شيبسي ومقرمشات", en: "Chips & Crackers" }, priceText: { ar: "5 – 20 جنيه", en: "5 – 20 EGP" }, value: 10 },
            { label: { ar: "مشروبات غازية وعصائر ومياه", en: "Soft Drinks, Juices & Water" }, priceText: { ar: "حتى 50 جنيه", en: "Up to 50 EGP" }, value: 15 }
        ],
        options: [
            { label: { ar: "سناكس / شيبسي (متوسط 10 ج)", en: "Snacks / Chips (~10 EGP)" }, price: 10 },
            { label: { ar: "مشروب بارد (متوسط 15 ج)", en: "Cold Drink (~15 EGP)" }, price: 15 },
            { label: { ar: "باقة سناكس ومشروب (30 ج)", en: "Snacks & Drink Combo (30 EGP)" }, price: 30 }
        ]
    },
    {
        id: "indomie",
        whatsappPhone: "201013272152",
        images: ["images/indomie.jpeg"],
        badge: { ar: "وجبات سريعة", en: "Hot & Quick" },
        title: { ar: "قسم الإندومي", en: "Indomie Zone" },
        startPrice: { ar: "15 – 20 جنيه", en: "15 – 20 EGP" },
        shortDesc: {
            ar: "إندومي سخن بكل النكهات المفضلة بحجمين صغير وكبير.",
            en: "Hot Indomie in all your favorite flavors in Small & Large sizes."
        },
        fullDesc: {
            ar: "ركن الإندومي المخصص لتحضير وجبتك السريعة وسخنة في ثواني بكل النكهات المفضلة لديك سواء الحجم الصغير أو الكبير.",
            en: "Our dedicated Indomie corner prepares your hot meal fresh in seconds with all flavors available in Small and Large sizes."
        },
        prices: [
            { label: { ar: "إندومي صغير", en: "Small Indomie" }, priceText: { ar: "15 جنيه", en: "15 EGP" }, value: 15 },
            { label: { ar: "إندومي كبير (بكل الأنواع)", en: "Large Indomie (All Flavors)" }, priceText: { ar: "20 جنيه", en: "20 EGP" }, value: 20 }
        ],
        options: [
            { label: { ar: "إندومي صغير (15 جنيه)", en: "Small Indomie (15 EGP)" }, price: 15 },
            { label: { ar: "إندومي كبير - جميع الأنواع (20 جنيه)", en: "Large Indomie - All Flavors (20 EGP)" }, price: 20 }
        ]
    }
];

let currentLang = "ar";
let activeZone = null;

function updateLiveStatus() {
    const now = new Date();
    const hour = now.getHours();
    const isOpen = hour >= 15 && hour < 24;

    const badge = document.getElementById("live-status");
    const statusText = document.getElementById("status-text");

    if (isOpen) {
        badge.classList.remove("closed");
        statusText.textContent = translations[currentLang].status_open;
    } else {
        badge.classList.add("closed");
        statusText.textContent = translations[currentLang].status_closed;
    }
}

function renderZonesGrid() {
    const container = document.getElementById("zones-container");
    container.innerHTML = "";

    zonesData.forEach(zone => {
        const card = document.createElement("div");
        card.className = "zone-card";
        card.onclick = () => openZoneDetail(zone.id);

        const arrowIcon = currentLang === "ar" ? "fa-arrow-left" : "fa-arrow-right";

        card.innerHTML = `
            <div class="zone-card-img-box">
                <img src="${zone.images[0]}" alt="${zone.title[currentLang]}">
                <span class="zone-price-tag">${zone.startPrice[currentLang]}</span>
            </div>
            <div class="zone-card-body">
                <div>
                    <h3>${zone.title[currentLang]}</h3>
                    <p>${zone.shortDesc[currentLang]}</p>
                </div>
                <div class="zone-card-footer">
                    <span>${translations[currentLang].view_details}</span>
                    <i class="fa-solid ${arrowIcon}"></i>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function openZoneDetail(zoneId) {
    activeZone = zonesData.find(z => z.id === zoneId);
    if (!activeZone) return;

    document.getElementById("main-view").classList.add("hidden");
    const detailView = document.getElementById("zone-detail-view");
    detailView.classList.remove("hidden");

    const mainImg = document.getElementById("detail-main-img");
    mainImg.src = activeZone.images[0];

    const thumbsContainer = document.getElementById("detail-thumbs");
    thumbsContainer.innerHTML = "";
    if (activeZone.images.length > 1) {
        activeZone.images.forEach((imgSrc, idx) => {
            const thumb = document.createElement("img");
            thumb.src = imgSrc;
            if (idx === 0) thumb.classList.add("active");
            thumb.onclick = () => {
                mainImg.src = imgSrc;
                document.querySelectorAll("#detail-thumbs img").forEach(t => t.classList.remove("active"));
                thumb.classList.add("active");
            };
            thumbsContainer.appendChild(thumb);
        });
    }

    document.getElementById("detail-badge").textContent = activeZone.badge[currentLang];
    document.getElementById("detail-title").textContent = activeZone.title[currentLang];
    document.getElementById("detail-desc").textContent = activeZone.fullDesc[currentLang];

    const pricesList = document.getElementById("detail-prices-list");
    pricesList.innerHTML = "";
    activeZone.prices.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.label[currentLang]}</span><strong>${item.priceText[currentLang]}</strong>`;
        pricesList.appendChild(li);
    });

    const select = document.getElementById("option-select");
    select.innerHTML = "";
    activeZone.options.forEach((opt, idx) => {
        const optionEl = document.createElement("option");
        optionEl.value = idx;
        optionEl.textContent = opt.label[currentLang];
        select.appendChild(optionEl);
    });

    document.getElementById("qty-input").value = 1;
    calculateTotal();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function calculateTotal() {
    if (!activeZone) return;
    const optIndex = document.getElementById("option-select").value;
    const qty = Math.max(1, parseInt(document.getElementById("qty-input").value) || 1);
    const unitPrice = activeZone.options[optIndex].price;
    const total = unitPrice * qty;

    document.getElementById("total-amount").textContent = `${total} ${translations[currentLang].currency}`;
}

function sendWhatsAppBooking() {
    if (!activeZone) return;
    const optIndex = document.getElementById("option-select").value;
    const qty = Math.max(1, parseInt(document.getElementById("qty-input").value) || 1);
    const selectedOption = activeZone.options[optIndex];
    const total = selectedOption.price * qty;

    const targetPhone = activeZone.whatsappPhone || "201013272152";

    const msg = `${translations[currentLang].wa_greeting}%0A` +
        `- ${activeZone.title[currentLang]}%0A` +
        `- ${selectedOption.label[currentLang]}%0A` +
        `- ${translations[currentLang].select_qty} ${qty}%0A` +
        `- ${translations[currentLang].total_price} ${total} ${translations[currentLang].currency}`;

    window.open(`https://wa.me/${targetPhone}?text=${msg}`, "_blank");
}

function goBackHome() {
    activeZone = null;
    document.getElementById("zone-detail-view").classList.add("hidden");
    document.getElementById("main-view").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleLanguage() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.getElementById("lang-label").textContent = currentLang === "ar" ? "EN" : "عربي";

    const backArrow = document.getElementById("back-arrow");
    backArrow.className = currentLang === "ar" ? "fa-solid fa-arrow-right" : "fa-solid fa-arrow-left";

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key];
        }
    });

    updateLiveStatus();
    renderZonesGrid();

    if (activeZone) {
        openZoneDetail(activeZone.id);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);
    renderZonesGrid();

    document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);
    document.getElementById("back-btn").addEventListener("click", goBackHome);
    document.getElementById("option-select").addEventListener("change", calculateTotal);
    document.getElementById("qty-input").addEventListener("input", calculateTotal);
    document.getElementById("whatsapp-book-btn").addEventListener("click", sendWhatsAppBooking);

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
    }
});