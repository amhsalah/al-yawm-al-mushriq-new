"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BRANDS,
  BUNDLES,
  CATEGORIES,
  PRODUCTS,
  STORE_INFO,
  TABS,
  type Bundle,
  type Product,
} from "@/data/catalog";
import ProductArtwork from "./ProductArtwork";

type ViewKey = "home" | "schools" | "track" | "wishlist" | "account" | "branches" | "contact";

interface CartItem {
  product: Product;
  variant: string;
  qty: number;
}

export default function Storefront() {
  const [view, setView] = useState<ViewKey>("home");
  const [activeCategory, setActiveCategory] = useState<string>("الكل");
  const [activeTab, setActiveTab] = useState<Product["tabs"][number]>("bestseller");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [wishlist, setWishlist] = useState<string[]>(["faber-36"]);
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], variant: PRODUCTS[0].variants[0], qty: 1 },
    { product: PRODUCTS[1], variant: PRODUCTS[1].variants[0], qty: 1 },
    { product: PRODUCTS[2], variant: PRODUCTS[2].variants[0], qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);

  // حاسبة المدارس
  const [calcCount, setCalcCount] = useState<number>(50);
  const [calcTier, setCalcTier] = useState<number>(85);

  // تتبع الطلب
  const [trackCode, setTrackCode] = useState<string>("YM-2026");
  const [trackStatus, setTrackStatus] = useState<string>(
    "الطلب YM-2026: قيد التجهيز في فرع المدينة المنورة."
  );

  useEffect(() => {
    try {
      const savedWish = localStorage.getItem("ym_v2_wish");
      const savedCart = localStorage.getItem("ym_v2_cart");
      if (savedWish) setWishlist(JSON.parse(savedWish));
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ym_v2_wish", JSON.stringify(wishlist));
      localStorage.setItem("ym_v2_cart", JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [wishlist, cart]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const navigate = (next: ViewKey) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product: Product, variant?: string, silent = false) => {
    const chosen = variant || product.variants[0] || "قياسي";
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.variant === chosen
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { product, variant: chosen, qty: 1 }];
    });
    if (!silent) showToast(`تمت إضافة "${product.title}" إلى السلة ✓`);
  };

  const addBundle = (bundle: Bundle) => {
    bundle.items.forEach((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p) addToCart(p, p.variants[0], true);
    });
    showToast(`تمت إضافة ${bundle.title} إلى السلة ✓`);
    setCartOpen(true);
  };

  const changeQty = (id: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id && i.variant === variant ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const toggleWish = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة ♥");
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === "الكل" || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesTab =
        q.length > 0 || activeCategory !== "الكل" || p.tabs.includes(activeTab);
      return matchesCat && matchesQuery && matchesTab;
    });
  }, [activeCategory, activeTab, searchQuery]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

  const whatsappCheckoutUrl = useMemo(() => {
    const lines = cart.map(
      (i) =>
        `- ${i.product.title} (${i.variant}) × ${i.qty} = ${(
          i.product.price * i.qty
        ).toFixed(2)} ر.س`
    );
    const msg = [
      `مرحباً ${STORE_INFO.name}، أود طلب:`,
      ...lines,
      `الإجمالي: ${cartTotal.toFixed(2)} ر.س`,
      `الفرع: ${STORE_INFO.mapsUrl}`,
    ].join("\n");
    return `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  }, [cart, cartTotal]);

  const calcTotal = Math.max(1, calcCount) * calcTier * 0.85;
  const calcWhatsappUrl = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
    `مرحباً ${STORE_INFO.name}، أطلب تسعيرة لعدد ${calcCount} باقة بتقدير أولي ${calcTotal.toFixed(2)} ر.س (خصم كميات 15%).`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#132A4A]">
      {/* شريط علوي */}
      <div className="bg-[#0B192E] text-white text-xs border-b border-white/10">
        <div className="max-w-[1340px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="font-semibold">
            📍 توصيل إلى {STORE_INFO.city} | استلام سريع من الفرع
          </div>
          <div className="text-[#F5C451] font-extrabold">
            ✨ عروض العودة الدراسية: خصومات تصل إلى 40% على المستلزمات المكتبية والمدرسية
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => navigate("track")} className="hover:text-[#F5C451]">
              تتبع الطلب
            </button>
            <button type="button" onClick={() => navigate("branches")} className="hover:text-[#F5C451]">
              فروعنا
            </button>
            <button type="button" onClick={() => navigate("contact")} className="hover:text-[#F5C451]">
              اتصل بنا
            </button>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#F5C451] font-bold hover:underline"
            >
              خرائط جوجل ↗
            </a>
          </div>
        </div>
      </div>

      {/* الهيدر */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E6EC] shadow-sm">
        <div className="max-w-[1340px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("home")}
            className="flex items-center gap-3 text-right group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#132A4A] to-[#1D3E6B] border-2 border-[#D49B35] grid place-items-center shadow-md transition-transform group-hover:scale-105">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="6.5" fill="#F5C451" />
                <path
                  d="M16 3V7M16 25V29M3 16H7M25 16H29M6.8 6.8L9.6 9.6M22.4 22.4L25.2 25.2M25.2 6.8L22.4 9.6M9.6 22.4L6.8 25.2"
                  stroke="#F5C451"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-xl font-black leading-tight">{STORE_INFO.name}</div>
              <div className="text-[11.5px] font-bold text-[#5A6B82]">{STORE_INFO.subtitle}</div>
            </div>
          </button>

          {/* البحث */}
          <div className="flex-1 min-w-[260px] max-w-[590px]">
            <div className="flex items-center bg-[#F8FAFC] border-[1.5px] border-[#CBD5E1] rounded-2xl overflow-hidden focus-within:border-[#D49B35] focus-within:bg-white transition">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن الكتب، الدفاتر، الأدوات المدرسية والمكتبية..."
                className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="bg-[#132A4A] text-white px-4 py-2.5 text-xs font-extrabold hover:bg-[#1D3E6B]"
              >
                مسح
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-[#5A6B82] mt-1.5">
              <span>شائع:</span>
              {["دفاتر", "أقلام", "حقيبة", "ورق", "ألوان"].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setSearchQuery(q);
                    navigate("home");
                  }}
                  className="hover:text-[#132A4A] underline"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* أزرار الحساب والمفضلة والسلة */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("account")}
              className="px-3 py-2 rounded-xl bg-[#F1F5F9] text-xs font-extrabold hover:bg-[#E2E8F0]"
            >
              حسابي
            </button>
            <button
              type="button"
              onClick={() => navigate("wishlist")}
              className="px-3 py-2 rounded-xl bg-[#F1F5F9] text-xs font-extrabold hover:bg-[#E2E8F0]"
            >
              ♥ المفضلة ({wishlist.length})
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-l from-[#D49B35] to-[#F5C451] text-[#132A4A] text-xs font-black shadow-md hover:brightness-105 transition"
            >
              🛒 السلة ({cartCount} - {cartTotal.toFixed(2)} ر.س)
            </button>
          </div>
        </div>

        {/* شريط الأقسام */}
        <nav className="border-t border-[#F1F5F9] bg-white">
          <div className="max-w-[1340px] mx-auto px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  navigate("home");
                }}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  activeCategory === cat
                    ? "bg-[#132A4A] text-white shadow-sm"
                    : "text-[#334155] hover:bg-[#F1F5F9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* المحتوى الرئيسي */}
      <main className="flex-1 max-w-[1340px] w-full mx-auto px-4">
        {view === "home" && (
          <div className="animate-pop-in">
            {/* Hero + بطاقة المدارس */}
            <div className="grid grid-cols-1 lg:grid-cols-[3.1fr_1fr] gap-4 mt-6">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#0B192E] via-[#132A4A] to-[#254E85] text-white p-8 md:p-10 min-h-[300px] flex items-center shadow-lg">
                <div className="relative z-10 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5C451]/15 border border-[#F5C451]/45 text-[#F5C451] text-xs font-extrabold mb-3">
                    ☀️ متجر متكامل — مكتبة اليوم المشرق
                  </span>
                  <h1 className="text-3xl md:text-4xl font-black leading-tight mb-3">
                    كل ما تحتاجه للتميز الدراسي والمكتبي
                  </h1>
                  <p className="text-sm md:text-base text-[#E2E8F0] mb-6">
                    باقات توفيرية متكاملة لجميع المراحل | توصيل فوري داخل المدينة المنورة واستلام سريع من الفرع.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#productsSection"
                      className="px-5 py-3 rounded-xl bg-[#D49B35] text-[#132A4A] font-black text-sm hover:bg-[#F5C451] transition"
                    >
                      تسوق العروض الآن ←
                    </a>
                    <a
                      href="#bundlesSection"
                      className="px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white font-extrabold text-sm hover:bg-white/15 transition"
                    >
                      باقات العودة وحاسبة المدارس
                    </a>
                  </div>
                </div>
                <svg
                  className="hidden sm:block absolute left-6 -bottom-3 w-56 opacity-95 animate-float-slow pointer-events-none"
                  viewBox="0 0 240 220"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="44" y="48" width="132" height="152" rx="24" fill="#F5C451" />
                  <rect x="66" y="32" width="88" height="24" rx="10" fill="#FFFFFF" />
                  <rect x="66" y="96" width="88" height="48" rx="12" fill="#132A4A" />
                  <path
                    d="M194 34L200 48L214 54L200 60L194 74L188 60L174 54L188 48L194 34Z"
                    fill="#F5C451"
                  />
                </svg>
              </div>

              <aside className="rounded-3xl bg-gradient-to-b from-[#132A4A] to-[#0B192E] text-white p-6 border border-[#D49B35]/50 flex flex-col justify-between shadow-lg">
                <div>
                  <h2 className="text-xl font-black text-[#F5C451] mb-2">طلبات المدارس والجهات</h2>
                  <p className="text-sm text-[#CBD5E1]">
                    اطلب تسعيرة فورية للكميات والتوريد الحكومي والمدرسي في المدينة المنورة.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#E2E8F0]">
                    <li>✓ خصومات خاصة للكميات</li>
                    <li>✓ فاتورة وتجهيز سريع</li>
                    <li>✓ توصيل مباشر للجهة</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("schools")}
                  className="mt-6 w-full py-3 rounded-xl bg-[#D49B35] text-[#132A4A] font-black text-sm hover:bg-[#F5C451] transition"
                >
                  طلب تسعيرة الآن
                </button>
              </aside>
            </div>

            {/* العلامات التجارية */}
            <section className="mt-9">
              <h2 className="text-xl font-black mb-4">تصفح بأشهر العلامات التجارية</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {BRANDS.map((b) => (
                  <button
                    key={b.tag}
                    type="button"
                    onClick={() => {
                      setSearchQuery(b.q);
                      document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-white border border-[#E2E6EC] rounded-2xl p-4 text-center hover:border-[#132A4A] hover:-translate-y-0.5 transition shadow-xs"
                  >
                    <div className="font-black text-sm text-[#132A4A]">{b.tag}</div>
                    <div className="text-[11px] text-[#5A6B82] mt-1">{b.name}</div>
                  </button>
                ))}
              </div>
            </section>

            {/* المنتجات */}
            <section id="productsSection" className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-xl font-black">اكتشف أفضل اختياراتنا</h2>
                <div className="flex flex-wrap gap-2">
                  {TABS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setActiveTab(t.key)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                        activeTab === t.key
                          ? "bg-[#132A4A] text-white border-[#132A4A]"
                          : "bg-white text-[#334155] border-[#E2E6EC] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((p) => {
                  const fav = wishlist.includes(p.id);
                  return (
                    <div
                      key={p.id}
                      className="bg-white border border-[#E2E6EC] rounded-2xl p-4 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition"
                    >
                      <div>
                        <div
                          onClick={() => {
                            setQuickProduct(p);
                            setSelectedVariant(p.variants[0]);
                          }}
                          className="relative h-44 rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F7] grid place-items-center mb-3 cursor-pointer"
                        >
                          {p.badge && (
                            <span className="absolute top-2.5 right-2.5 bg-[#D49B35] text-[#132A4A] text-[11px] font-black px-2.5 py-0.5 rounded-lg">
                              {p.badge}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWish(p.id);
                            }}
                            className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white border grid place-items-center text-sm ${
                              fav ? "text-red-600 border-red-200 bg-red-50" : "text-slate-500 border-[#E2E6EC]"
                            }`}
                          >
                            ♥
                          </button>
                          <ProductArtwork kind={p.kind} />
                        </div>
                        <div className="text-[11px] font-bold text-[#5A6B82]">
                          {p.brand} • {p.category}
                        </div>
                        <div
                          onClick={() => {
                            setQuickProduct(p);
                            setSelectedVariant(p.variants[0]);
                          }}
                          className="text-sm font-black mt-0.5 cursor-pointer hover:text-[#1D3E6B]"
                        >
                          {p.title}
                        </div>
                        <div className="text-xs font-extrabold text-amber-700 mt-1">
                          ★ {p.rating} {p.reviewsCount ? `(${p.reviewsCount})` : ""}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-2 my-3">
                          <span className="text-lg font-black">{p.price.toFixed(2)} ر.س</span>
                          {p.oldPrice && (
                            <span className="text-xs text-slate-400 line-through">
                              {p.oldPrice.toFixed(2)} ر.س
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-[1fr_auto_auto] gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(p)}
                            className="py-2.5 px-3 rounded-xl bg-[#132A4A] text-white text-xs font-extrabold hover:bg-[#1D3E6B]"
                          >
                            أضف للسلة
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQuickProduct(p);
                              setSelectedVariant(p.variants[0]);
                            }}
                            className="py-2.5 px-3 rounded-xl border border-[#E2E6EC] text-xs font-extrabold hover:bg-[#F8FAFC]"
                          >
                            معاينة
                          </button>
                          <a
                            href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
                              `مرحباً ${STORE_INFO.name}، أستفسر عن: ${p.title}`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="py-2.5 px-3 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700"
                          >
                            واتساب
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* باقات العودة + حاسبة المدارس */}
            <section id="bundlesSection" className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-5 mt-10">
              <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6">
                <h2 className="text-xl font-black">باقات العودة الدراسية الجاهزة</h2>
                <p className="text-xs text-[#5A6B82] mt-1">
                  أضف الباقة كاملة إلى السلة بضغطة واحدة مع توفير فوري.
                </p>
                <div className="space-y-3 mt-4">
                  {BUNDLES.map((b) => (
                    <div
                      key={b.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-[#E2E6EC] bg-[#FAFBFD]"
                    >
                      <div>
                        <div className="font-black text-sm">{b.title}</div>
                        <div className="text-xs text-[#5A6B82]">{b.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-left">
                          <div className="font-black text-sm">{b.price.toFixed(2)} ر.س</div>
                          <div className="text-[11px] text-slate-400 line-through">
                            {b.oldPrice.toFixed(2)} ر.س
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addBundle(b)}
                          className="px-4 py-2 rounded-xl bg-[#132A4A] text-white text-xs font-extrabold hover:bg-[#1D3E6B]"
                        >
                          أضف الباقة
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6">
                <h2 className="text-xl font-black">حاسبة تسعيرة المدارس والجهات</h2>
                <p className="text-xs text-[#5A6B82] mt-1">
                  احسب التقدير الأولي للكميات وأرسله مباشرة على واتساب.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  <div>
                    <label className="block text-xs font-extrabold mb-1">عدد الطلاب / الموظفين</label>
                    <input
                      type="number"
                      min={10}
                      step={10}
                      value={calcCount}
                      onChange={(e) => setCalcCount(Number(e.target.value || 10))}
                      className="w-full border border-[#CBD5E1] rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold mb-1">نوع الباقة</label>
                    <select
                      value={calcTier}
                      onChange={(e) => setCalcTier(Number(e.target.value))}
                      className="w-full border border-[#CBD5E1] rounded-xl px-3 py-2 text-sm bg-white"
                    >
                      <option value={85}>ابتدائي / متوسط (85 ر.س)</option>
                      <option value={110}>ثانوي / جامعي (110 ر.س)</option>
                      <option value={140}>توريد مكتبي (140 ر.س)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-l from-[#0B192E] to-[#1D3E6B] text-white">
                  <div className="text-xs font-extrabold text-[#F5C451]">
                    التقدير الأولي بعد خصم الكميات (15%)
                  </div>
                  <div className="text-2xl font-black mt-1">
                    {calcTotal.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س
                  </div>
                  <a
                    href={calcWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block w-full text-center py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-black hover:bg-emerald-700"
                  >
                    إرسال التسعيرة عبر واتساب
                  </a>
                </div>
              </div>
            </section>

            {/* شريط الثقة */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-[#E2E6EC] rounded-3xl p-6 mt-10">
              {[
                ["🚚", "توصيل سريع بالمدينة المنورة", "تغطية شاملة للأحياء والمدارس"],
                ["⚡", "استلام من الفرع في دقائق", "تجهيز مسبق لطلباتك"],
                ["💳", "دفع آمن وتقسيط", "خيارات مرنة للأفراد والجهات"],
                ["✓", "ضمان جودة المنتجات", "أصناف أصلية من أشهر الماركات"],
              ].map(([icon, title, sub]) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#132A4A] grid place-items-center font-black shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-sm font-black">{title}</div>
                    <div className="text-xs text-[#5A6B82]">{sub}</div>
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {view === "wishlist" && (
          <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6 mt-6 animate-pop-in">
            <button type="button" onClick={() => navigate("home")} className="text-xs font-extrabold underline mb-3">
              ← العودة للرئيسية
            </button>
            <h1 className="text-xl font-black mb-4">المنتجات المفضلة</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PRODUCTS.filter((p) => wishlist.includes(p.id)).map((p) => (
                <div key={p.id} className="border border-[#E2E6EC] rounded-2xl p-4">
                  <div className="h-36 rounded-xl bg-[#F8FAFC] grid place-items-center mb-3">
                    <ProductArtwork kind={p.kind} />
                  </div>
                  <div className="font-black text-sm">{p.title}</div>
                  <div className="font-black text-base my-2">{p.price.toFixed(2)} ر.س</div>
                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    className="w-full py-2 rounded-xl bg-[#132A4A] text-white text-xs font-extrabold"
                  >
                    أضف للسلة
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "schools" && (
          <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6 mt-6 animate-pop-in">
            <button type="button" onClick={() => navigate("home")} className="text-xs font-extrabold underline mb-3">
              ← العودة للرئيسية
            </button>
            <h1 className="text-xl font-black mb-4">نموذج طلب تسعيرة للمدارس والجهات</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast("تم تسجيل طلب التسعيرة بنجاح ✓");
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input required placeholder="اسم المدرسة أو الجهة" className="border border-[#CBD5E1] rounded-xl px-3 py-2.5 text-sm" />
              <input required placeholder="اسم المسؤول ورقم الجوال" className="border border-[#CBD5E1] rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="الحي في المدينة المنورة" className="border border-[#CBD5E1] rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="الكمية التقريبية" className="border border-[#CBD5E1] rounded-xl px-3 py-2.5 text-sm" />
              <textarea rows={3} placeholder="اكتب الأصناف المطلوبة..." className="sm:col-span-2 border border-[#CBD5E1] rounded-xl px-3 py-2.5 text-sm" />
              <div className="sm:col-span-2 flex flex-wrap gap-3">
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#132A4A] text-white text-sm font-extrabold">
                  تأكيد الطلب
                </button>
                <a
                  href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
                    `مرحباً ${STORE_INFO.name}، أرغب بتسعيرة لمدرسة/جهة.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-extrabold"
                >
                  إرسال عبر واتساب
                </a>
              </div>
            </form>
          </div>
        )}

        {view === "track" && (
          <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6 mt-6 animate-pop-in">
            <button type="button" onClick={() => navigate("home")} className="text-xs font-extrabold underline mb-3">
              ← العودة للرئيسية
            </button>
            <h1 className="text-xl font-black mb-3">تتبع حالة الطلب</h1>
            <div className="flex flex-wrap gap-2">
              <input
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value)}
                className="border border-[#CBD5E1] rounded-xl px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setTrackStatus(`الطلب ${trackCode || "YM-2026"}: قيد التجهيز في فرع المدينة المنورة.`)
                }
                className="px-4 py-2 rounded-xl bg-[#132A4A] text-white text-sm font-extrabold"
              >
                بحث
              </button>
            </div>
            <p className="mt-3 text-sm font-extrabold text-emerald-700">{trackStatus}</p>
          </div>
        )}

        {(view === "account" || view === "branches" || view === "contact") && (
          <div className="bg-white border border-[#E2E6EC] rounded-3xl p-6 mt-6 animate-pop-in">
            <button type="button" onClick={() => navigate("home")} className="text-xs font-extrabold underline mb-3">
              ← العودة للرئيسية
            </button>
            <h1 className="text-xl font-black mb-2">
              {view === "branches"
                ? `فروعنا — ${STORE_INFO.city}`
                : view === "contact"
                  ? "تواصل معنا"
                  : "حسابي"}
            </h1>
            <p className="text-sm text-[#5A6B82]">
              واتساب مباشر: <strong className="text-[#132A4A]">{STORE_INFO.whatsappDisplay}</strong>
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#D49B35] text-[#132A4A] text-sm font-black"
              >
                فتح الموقع على خرائط جوجل ↗
              </a>
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-black"
              >
                محادثة واتساب
              </a>
            </div>
          </div>
        )}
      </main>

      {/* الفوتر */}
      <footer className="mt-14 bg-[#0B192E] text-[#CBD5E1] py-9 text-sm">
        <div className="max-w-[1340px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-[#F5C451] font-black mb-2">مكتبة {STORE_INFO.name}</h3>
            <p>
              متجر متكامل للكتب، الدفاتر، الأدوات المدرسية والمكتبية، والرسم والفنون في {STORE_INFO.city}.
            </p>
            <p className="mt-2 text-[#F5C451] font-extrabold">واتساب: {STORE_INFO.whatsappDisplay}</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-[#F5C451] font-black mb-2">روابط المتجر</h3>
            <button type="button" onClick={() => navigate("home")} className="block hover:text-[#F5C451]">
              الرئيسية
            </button>
            <button type="button" onClick={() => navigate("schools")} className="block hover:text-[#F5C451]">
              طلبات المدارس والجهات
            </button>
            <button type="button" onClick={() => navigate("track")} className="block hover:text-[#F5C451]">
              تتبع الطلب
            </button>
            <button type="button" onClick={() => navigate("wishlist")} className="block hover:text-[#F5C451]">
              المفضلة
            </button>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-[#F5C451] font-black mb-2">الفروع والتواصل</h3>
            <a href={STORE_INFO.mapsUrl} target="_blank" rel="noreferrer" className="block hover:text-[#F5C451]">
              موقع الفرع على خرائط جوجل
            </a>
            <a
              href={`https://wa.me/${STORE_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="block hover:text-[#F5C451]"
            >
              واتساب {STORE_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* درج السلة */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-50 bg-[#0B192E]/60 flex justify-start"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between shadow-2xl animate-pop-in"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E6EC]">
                <h3 className="text-lg font-black">سلة المشتريات</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="text-xs font-extrabold text-[#5A6B82]">
                  إغلاق ✕
                </button>
              </div>
              <div className="mt-3 space-y-3 max-h-[62vh] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[#5A6B82]">السلة فارغة.</div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.variant}`}
                      className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E6EC]"
                    >
                      <div>
                        <div className="text-sm font-black">{item.product.title}</div>
                        <div className="text-[11px] text-[#5A6B82]">
                          {item.variant} • {(item.product.price * item.qty).toFixed(2)} ر.س
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => changeQty(item.product.id, item.variant, -1)}
                          className="w-7 h-7 rounded-lg bg-[#F1F5F9] font-black"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-black">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(item.product.id, item.variant, 1)}
                          className="w-7 h-7 rounded-lg bg-[#F1F5F9] font-black"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E6EC]">
              <div className="flex justify-between font-black text-base mb-3">
                <span>الإجمالي</span>
                <span>{cartTotal.toFixed(2)} ر.س</span>
              </div>
              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center py-3 rounded-xl bg-emerald-600 text-white font-black text-sm hover:bg-emerald-700"
              >
                إرسال الطلب عبر واتساب
              </a>
            </div>
          </div>
        </div>
      )}

      {/* معاينة سريعة */}
      {quickProduct && (
        <div
          onClick={() => setQuickProduct(null)}
          className="fixed inset-0 z-50 bg-[#0B192E]/60 grid place-items-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl animate-pop-in"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-extrabold text-[#5A6B82]">
                {quickProduct.brand} • {quickProduct.category}
              </span>
              <button type="button" onClick={() => setQuickProduct(null)} className="text-xs font-extrabold text-[#5A6B82]">
                إغلاق ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-5 items-center">
              <div className="h-52 rounded-2xl bg-[#F8FAFC] grid place-items-center">
                <ProductArtwork kind={quickProduct.kind} />
              </div>
              <div>
                <h2 className="text-xl font-black">{quickProduct.title}</h2>
                <p className="text-sm text-[#5A6B82] my-2">{quickProduct.desc}</p>
                <div className="flex flex-wrap gap-1.5 my-3">
                  {quickProduct.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                        selectedVariant === v
                          ? "bg-[#132A4A] text-white border-[#132A4A]"
                          : "bg-white text-[#334155] border-[#CBD5E1]"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <div className="text-2xl font-black mb-4">{quickProduct.price.toFixed(2)} ر.س</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickProduct, selectedVariant);
                      setQuickProduct(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#132A4A] text-white text-sm font-extrabold"
                  >
                    أضف للسلة
                  </button>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
                      `أرغب بطلب: ${quickProduct.title} (${selectedVariant || quickProduct.variants[0]})`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-extrabold"
                  >
                    طلب سريع واتساب
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* زر واتساب عائم */}
      <a
        href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
          `مرحباً ${STORE_INFO.name}، أرغب بالتواصل.`
        )}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white text-xs font-black shadow-xl hover:bg-emerald-700 hover:-translate-y-0.5 transition"
      >
        <span>💬</span>
        <span>واتساب {STORE_INFO.whatsappDisplay}</span>
      </a>

      {/* إشعار Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0B192E] text-white border border-[#D49B35] px-4 py-3 rounded-2xl text-xs font-extrabold shadow-xl animate-pop-in">
          {toast}
        </div>
      )}
    </div>
  );
}
