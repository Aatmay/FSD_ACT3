import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: "love", label: "Love Loaded@299", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/1c34c150-61cc-4b86-b6e2-f176285f5745_Loveloaded.png?ver=V0.0.1", badge: null },
  { id: "cheeselava", label: "Cheese Lava", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/652faf34-8a23-4df7-b6d8-31a721368100_CheeseLavaPull.png?ver=V0.0.1", badge: "NEW" },
  { id: "bigbig", label: "Big Big Pizza", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/0d2ec13b-9d56-4041-9954-968128ec732c_BigBigPizza_Normal.png?ver=V0.0.1", badge: "6 in 1" },
  { id: "lunch", label: "5 Course Lunch Feast", img: "data:image/jpeg;base64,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", badge: "LUNCH FEAST" },
  { id: "combos", label: "Value Combos", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/de9b4339-d70a-4b55-b5a0-80b3790a6dbe_ValueCombosNew.png?ver=V0.0.1", badge: null },
  { id: "veg", label: "Veg Pizza", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/d870ede4-5309-4ef3-a4cf-cae0e0d9e30e_VegPizza.png?ver=V0.0.1", badge: null },
  { id: "mania", label: "Pizza Mania", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/b0e4a584-dbff-4653-b8cd-10203c9cc7f6_PizzaManianew.png?ver=V0.0.1", badge: null },
  { id: "garlic", label: "Garlic Breads & Dips", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/386370eb-6cc4-47b9-b647-e71218598916_garlicbread.jpg?ver=V0.0.1https://www.dominos.co.in/files/items/Garlic_Bread_MenuIcon.jpg", badge: null },
  { id: "noonion", label: "No Onion No Garlic", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/158e5fa8-d02c-489b-beea-e3cc3dfe7aed_noonionnogarlic.png?ver=V0.0.1https://www.dominos.co.in/files/items/No_Onion_No_Garlic_MenuIcon.jpg", badge: null },
  { id: "burst", label: "Cheese Burst Pizza", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/365e6079-e793-43af-b194-d5c57b7fb461_cheeseburst.jpg?ver=V0.0.1", badge: "NEW FLAVOURS" },
 ];

const BANNERS = [
  { id: 1, title: "Big Big 6in1 Pizza", subtitle: "₹1394 ₹799", cta: "ORDER NOW", bg: "#1a1a2e", accent: "#e63946", img: "https://www.dominos.co.in/files/items/6_in_1_Big_Big_Pizza_Menu_Icon.jpg" },
  { id: 2, title: "Cheese Burst", subtitle: "7 Exciting Flavors", cta: "ORDER NOW", bg: "#0d0d0d", accent: "#f4a261", img: "https://www.dominos.co.in/files/items/CheeseLava_MenuIcon.jpg" },
  { id: 3, title: "Cheese Volcano", subtitle: "Molten Cheese Indulgence", cta: "ORDER NOW", bg: "#1b0000", accent: "#e63946", img: "https://www.dominos.co.in/files/items/Cheese_Volcano_MenuIcon.jpg" },
  { id: 4, title: "Lavalicious Pack of 4", subtitle: "Buy 3 Get 1 Free @ ₹325", cta: "ORDER NOW", bg: "#003049", accent: "#fcbf49", img: "https://www.dominos.co.in/files/items/CheeseLava_MenuIcon.jpg" },
  { id: 5, title: "₹750 OFF on Big Orders", subtitle: "Order Now & Save Big", cta: "ORDER NOW", bg: "#1a1a2e", accent: "#e63946", img: "https://www.dominos.co.in/files/items/Crazy_Deals_MenuIcon.jpg" },
];

const TOP10 = [
  { id: 1, name: "Margherita", desc: "Classic delight with 100% real mozzarella cheese.", price: 109, type: "New Hand Tossed", veg: true, img: "https://www.dominos.co.in/files/items/Margherita.jpg" },
  { id: 2, name: "Farmhouse", desc: "Delightful combination of onion, capsicum, tomato & grilled mushroom.", price: 259, type: "New Hand Tossed", veg: true, img: "https://www.dominos.co.in/files/items/Farmhouse.jpg" },
  { id: 3, name: "Peppy Paneer", desc: "Flavorful trio of juicy paneer, crisp capsicum with spicy red paprika.", price: 259, type: "New Hand Tossed", veg: true, img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/ff2e39b8-87cc-4f3f-a2f5-06198a85f3df_peppy_paneer_side.webp?ver=V0.0.1" },
  { id: 4, name: "Veggie Paradise", desc: "The awesome foursome! Golden corn, black olives, capsicum, red paprika.", price: 259, type: "New Hand Tossed", veg: true, img: "https://www.dominos.co.in/files/items/VeggieParadise.jpg" },
  { id: 5, name: "Veggie Paradise", desc: "The awesome foursome! Golden corn, black olives, capsicum, red paprika.", price: 259, type: "New Hand Tossed", veg: true, img: "https://www.dominos.co.in/files/items/VeggieParadise.jpg" },
  { id: 6, name: "Double Cheese Margherita", desc: "A classic recipe loaded with extra cheese.", price: 199, type: "New Hand Tossed", veg: true, img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/7ed9c325-2b42-4824-a25a-367bb48332be_double_margherita_side.webp?ver=V0.0.1" },
];

const GARLIC_ITEMS = [
  { id: 1, name: "Garlic Breadsticks", desc: "Baked to perfection. Your perfect pizza partner! Tastes best with dip.", price: 119, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a718c4d8-de90-476b-b9fc-7e6b42fc6ffe_plain_GB_side.webp?ver=V0.0.1" },
  { id: 2, name: "Veg Parcel", desc: "Snacky bites! Pizza rolls with paneer & creamy harissa sauce.", price: 89, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a1b4e8c0-3cb5-44f2-b6e3-68ad58ce6ff2_zingy_parcel_v_side.webp?ver=V0.0.1" },
  { id: 3, name: "Classic Stuffed Garlic Bread", desc: "Freshly baked Garlic bread with cheese, corn.", price: 49, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8414923f-7e8e-4552-aec4-697d54b63042_Classic_GB_side.webp?ver=V0.0.1" },
  { id: 4, name: "Paneer Tikka Stuffed Garlic Bread", desc: "Freshly Baked Garlic Bread with paneer,cheese,corn.", price: 79, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/2a91f81d-4a24-4387-95fe-0a173ae450e3_paneer_GB_side.webp?ver=V0.0.1" },
  { id: 5, name: "Chicken Parcel", desc: "Snacky Bites! Pizza roled with chicken", price: 219, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/c6eb34a5-6f93-4b1b-8b3d-e685a1316031_zingy_parcel_nv_side.webp?ver=V0.0.1" },
  { id: 6, name: "Cheesy Dip", desc: "An all-time favorite with your Garlic Breadsticks & Stuffed Garlic Bread for a Cheesy indulgence.", price: 29, veg: true, badge: "BESTSELLER", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/e0e283ef-ddee-4e35-9ba0-8e3bfd88d073_Cheesy_Dip.webp?ver=V0.0.1" },
];


// ─── STYLES ─────────────────────────────────────────────────────────────────

const DOMINOS_RED = "#e63946";
const DOMINOS_BLUE = "#006491";

const styles = {
  root: {
    fontFamily: "'Segoe UI', Arial, sans-serif",
    background: "#f5f5f5",
    minHeight: "100vh",
    color: "#222",
    overflowX: "hidden",
  },
};

// ─── HEADER COMPONENT ────────────────────────────────────────────────────────

function Header({ darkMode, setDarkMode, cartCount, setShowCart }) {
  const [showLocationBanner, setShowLocationBanner] = useState(true);

  return (
    <>
      {/* Top bar */}
      <div style={{
        background: darkMode ? "#111" : "#fff",
        borderBottom: "1px solid #e0e0e0",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
      }}>
        {/* Logo + Location */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Domino%27s_pizza_logo.svg/200px-Domino%27s_pizza_logo.svg.png"
            alt="Dominos"
            style={{ height: 40, objectFit: "contain" }}
            onError={e => { e.target.style.display = "none"; }}
          />
          <div style={{ cursor: "pointer" }}>
            <div style={{ color: DOMINOS_RED, fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>
              📍 No Location <span style={{ fontSize: 10 }}>▼</span>
            </div>
            <div style={{ fontSize: 11, color: "#888" }}>Exact Location Required!</div>
          </div>
        </div>

        {/* Right: dark mode + cart + profile */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            onClick={() => setDarkMode(d => !d)}
            style={{
              background: darkMode ? "#333" : "#f0f0f0",
              border: "none",
              borderRadius: 20,
              padding: "6px 14px",
              cursor: "pointer",
              fontSize: 18,
              transition: "all 0.2s"
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setShowCart(true)}
            style={{
              background: DOMINOS_RED,
              color: "#fff",
              border: "none",
              borderRadius: 20,
              padding: "8px 16px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 14,
              position: "relative"
            }}
          >
            🛒 Cart
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: -6,
                right: -6,
                background: "#fff",
                color: DOMINOS_RED,
                borderRadius: "50%",
                width: 20,
                height: 20,
                fontSize: 11,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${DOMINOS_RED}`
              }}>{cartCount}</span>
            )}
          </button>
          <div style={{ fontSize: 22, cursor: "pointer" }}>👤</div>
        </div>
      </div>

      {/* Location banner */}
      {showLocationBanner && (
        <div style={{
          background: DOMINOS_BLUE,
          color: "#fff",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>📍</span>
            <div>
              <div style={{ fontWeight: 600 }}>Give us your exact location</div>
              <div style={{ fontSize: 13, opacity: 0.85 }}>for seamless delivery</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              background: "#fff",
              color: DOMINOS_BLUE,
              border: "none",
              borderRadius: 6,
              padding: "8px 18px",
              fontWeight: 700,
              cursor: "pointer"
            }}>Detect location</button>
            <button
              onClick={() => setShowLocationBanner(false)}
              style={{ background: "transparent", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}
            >✕</button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── ORDER MODE TABS ──────────────────────────────────────────────────────────

function OrderModeTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "delivery", label: "Delivery", sub: "NOW" },
    { id: "takeaway", label: "Takeaway", sub: "Select Store" },
    { id: "dine", label: "Dine-in", sub: "Select Store" },
  ];
  return (
    <div style={{ display: "flex", background: "#fff", borderBottom: "2px solid #eee" }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            flex: 1,
            padding: "14px",
            border: "none",
            background: activeTab === tab.id ? "#222" : "#fff",
            color: activeTab === tab.id ? "#fff" : "#555",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {tab.label}
          <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.7 }}>{tab.sub}</div>
        </button>
      ))}
    </div>
  );
}

// ─── CATEGORY SCROLLER ───────────────────────────────────────────────────────

function CategoryScroller({ activeCategory, setActiveCategory }) {
  return (
    <div style={{ background: "#fff", padding: "24px 20px", borderBottom: "1px solid #eee" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24, paddingLeft: "0px" }}>
        What are you craving for?
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
        gap: "24px 16px",
        padding: "0"
      }}>
        {CATEGORIES.map(cat => (
          <div
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <div style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              overflow: "hidden",
              border: activeCategory === cat.id ? `4px solid ${DOMINOS_RED}` : "4px solid transparent",
              position: "relative",
              transition: "border 0.2s",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}>
              <img
                src={cat.img}
                alt={cat.label}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={e => {
                  e.target.style.display = "none";
                  e.target.parentNode.style.background = `hsl(${Math.random()*360},60%,50%)`;
                }}
              />
              {cat.badge && (
                <div style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  background: cat.badge === "NEW" ? "#e63946" : cat.badge === "NEW FLAVOURS" ? "#f4a261" : "#2d6a4f",
                  color: "#fff",
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "3px 6px",
                  borderRadius: "50%",
                  lineHeight: 1.2,
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                }}>{cat.badge}</div>
              )}
            </div>
            <div style={{
              fontSize: 13,
              textAlign: "center",
              marginTop: 10,
              color: activeCategory === cat.id ? DOMINOS_RED : "#444",
              fontWeight: activeCategory === cat.id ? 700 : 500,
              maxWidth: 110,
              lineHeight: 1.4,
              minHeight: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>{cat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── BANNER SLIDER ────────────────────────────────────────────────────────────

function BannerSlider() {
  const [idx, setIdx] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => setIdx(i => (i + 1) % BANNERS.length), 3500);
    return () => clearInterval(intervalRef.current);
  }, []);

  const b = BANNERS[idx];

  return (
    <div style={{ padding: "20px 16px 8px" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 14 }}>What's New</div>
      <div style={{
        background: b.bg,
        borderRadius: 16,
        overflow: "hidden",
        minHeight: 160,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "24px 32px",
        position: "relative",
        transition: "background 0.5s",
      }}>
        <div>
          <div style={{ color: b.accent, fontWeight: 900, fontSize: 26, lineHeight: 1.2 }}>{b.title}</div>
          <div style={{ color: "#fff", fontSize: 16, marginTop: 8, opacity: 0.9 }}>{b.subtitle}</div>
          <button style={{
            marginTop: 16,
            background: b.accent,
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "10px 20px",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: 14
          }}>{b.cta}</button>
        </div>
        <img
          src={b.img}
          alt={b.title}
          style={{ height: 120, borderRadius: 12, objectFit: "cover" }}
          onError={e => e.target.style.opacity = 0}
        />
        {/* Dots */}
        <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
          {BANNERS.map((_, i) => (
            <div
              key={i}
              onClick={() => setIdx(i)}
              style={{
                width: i === idx ? 20 : 8,
                height: 8,
                borderRadius: 4,
                background: i === idx ? b.accent : "rgba(255,255,255,0.4)",
                cursor: "pointer",
                transition: "all 0.3s"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PIZZA CARD ───────────────────────────────────────────────────────────────

function PizzaCard({ item, onAdd, darkMode }) {
  const [added, setAdded] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);

  const handleAdd = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{
      minWidth: 220,
      maxWidth: 220,
      borderRadius: 12,
      overflow: "hidden",
      background: darkMode ? "#1e1e1e" : "#1a1a1a",
      color: "#fff",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
      position: "relative",
      flexShrink: 0,
    }}>
      {item.badge && (
        <div style={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "#f4a261",
          color: "#fff",
          fontSize: 10,
          fontWeight: 700,
          padding: "3px 8px",
          borderRadius: 4,
          zIndex: 2
        }}>{item.badge}</div>
      )}
      <div style={{ position: "relative", height: 160, overflow: "hidden" }}>
        <img
          src={item.img}
          alt={item.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={e => {
            e.target.parentNode.style.background = "#333";
            e.target.style.display = "none";
          }}
        />
        <div
          onClick={() => setShowCustomize(s => !s)}
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            background: "rgba(0,0,0,0.6)",
            color: "#fff",
            fontSize: 11,
            padding: "4px 10px",
            borderRadius: 4,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 4
          }}
        >Customise ›</div>
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 16 }}>{item.veg ? "🟢" : "🔴"}</span>
          <span style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</span>
        </div>
        <div style={{ fontSize: 12, color: "#aaa", lineHeight: 1.4, marginBottom: 10, minHeight: 36 }}>{item.desc}</div>
        {showCustomize && (
          <div style={{ background: "#2a2a2a", borderRadius: 6, padding: 8, marginBottom: 10, fontSize: 12, color: "#ddd" }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Choose Size</div>
            {["Regular", "Medium", "Large"].map(s => (
              <label key={s} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4, cursor: "pointer" }}>
                <input type="radio" name={`size-${item.id}`} defaultChecked={s === "Regular"} />
                {s}
              </label>
            ))}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>₹{item.price}</div>
            <div style={{ fontSize: 11, color: "#888" }}>Regular | {item.type} ›</div>
          </div>
          <button
            onClick={handleAdd}
            style={{
              background: added ? "#2d6a4f" : DOMINOS_RED,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 18px",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: 14,
              transition: "background 0.3s",
              minWidth: 80
            }}
          >{added ? "✓ Added" : "Add +"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── SECTION COMPONENT ────────────────────────────────────────────────────────

function MenuSection({ title, subtitle, icon, items, onAdd, darkMode, showSection, toggleSection }) {
  return (
    <div style={{ background: "#fff", margin: "0", padding: "16px 20px", width: "100%" }}>
      <div
        onClick={toggleSection}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", marginBottom: showSection ? 16 : 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 28 }}>{icon}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{title}</div>
            <div style={{ fontSize: 13, color: "#888" }}>{subtitle}</div>
          </div>
        </div>
        <span style={{ fontSize: 20, transition: "transform 0.3s", display: "block", transform: showSection ? "rotate(180deg)" : "rotate(0deg)" }}>⌄</span>
      </div>
      {showSection && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px", width: "100%" }}>
          {items.map(item => (
            <PizzaCard key={item.id} item={item} onAdd={onAdd} darkMode={darkMode} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── CART MODAL ───────────────────────────────────────────────────────────────

function CartModal({ cart, setCart, onClose, darkMode }) {
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 2000,
      display: "flex", alignItems: "flex-end", justifyContent: "center"
    }} onClick={onClose}>
      <div
        style={{
          background: darkMode ? "#222" : "#fff",
          color: darkMode ? "#fff" : "#222",
          width: "100%",
          maxWidth: 480,
          borderRadius: "20px 20px 0 0",
          padding: 24,
          maxHeight: "70vh",
          overflowY: "auto"
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
          Your Cart
          <span style={{ cursor: "pointer", fontWeight: 400, fontSize: 22 }} onClick={onClose}>✕</span>
        </div>
        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#aaa", fontSize: 18 }}>
            🛒 Your cart is empty!
          </div>
        ) : (
          <>
            {cart.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "12px 0", borderBottom: "1px solid #eee"
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 13, color: "#888" }}>₹{item.price}</div>
                </div>
                <button
                  onClick={() => setCart(c => { const n = [...c]; n.splice(i, 1); return n; })}
                  style={{ background: "none", border: "none", color: DOMINOS_RED, cursor: "pointer", fontSize: 18 }}
                >✕</button>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 18, margin: "16px 0" }}>
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button
              onClick={() => { alert("🎉 Order Placed Successfully! Your pizza is on the way!"); setCart([]); onClose(); }}
              style={{
                width: "100%", background: DOMINOS_RED, color: "#fff", border: "none",
                borderRadius: 10, padding: "14px", fontWeight: 700, fontSize: 16, cursor: "pointer"
              }}
            >Place Order →</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── OFFER FORM SECTION ───────────────────────────────────────────────────────

function OfferForm() {
  const [form, setForm] = useState({ phone: "", coupon: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const e = {};
    if (!form.phone || !/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!form.coupon) e.coupon = "Enter a coupon code";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); setSuccess(""); return; }
    setErrors({});
    setSuccess("🎉 Coupon applied! You saved ₹100 on your next order.");
  };

  return (
    <div style={{ background: "#fff8f0", padding: 24, margin: "12px 0" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>🎟️ Have a Coupon?</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>Enter your phone & coupon to claim offers</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input
          placeholder="Phone Number"
          value={form.phone}
          maxLength={10}
          onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/, "") }))}
          style={{
            padding: "12px 14px", borderRadius: 8, fontSize: 14,
            border: errors.phone ? "2px solid #e63946" : "2px solid #ddd", outline: "none"
          }}
        />
        {errors.phone && <div style={{ color: DOMINOS_RED, fontSize: 12 }}>{errors.phone}</div>}
        <input
          placeholder="Coupon Code (e.g. DOM100)"
          value={form.coupon}
          onChange={e => setForm(f => ({ ...f, coupon: e.target.value.toUpperCase() }))}
          style={{
            padding: "12px 14px", borderRadius: 8, fontSize: 14,
            border: errors.coupon ? "2px solid #e63946" : "2px solid #ddd", outline: "none"
          }}
        />
        {errors.coupon && <div style={{ color: DOMINOS_RED, fontSize: 12 }}>{errors.coupon}</div>}
        <button
          onClick={handleSubmit}
          style={{
            background: DOMINOS_RED, color: "#fff", border: "none", borderRadius: 8,
            padding: "13px", fontWeight: 700, fontSize: 15, cursor: "pointer"
          }}
        >Apply Coupon</button>
        {success && <div style={{ background: "#d4edda", color: "#155724", padding: "10px 14px", borderRadius: 8, fontWeight: 600 }}>{success}</div>}
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer({ activeNav, setActiveNav }) {
  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      background: "#fff",
      borderTop: "2px solid #eee",
      display: "flex",
      zIndex: 900,
      boxShadow: "0 -2px 12px rgba(0,0,0,0.08)"
    }}>
      {[
        { id: "menu", icon: "☰", label: "Menu" },
        { id: "offers", icon: "🏷️", label: "Offers" },
        { id: "track", icon: "🚴", label: "Track" },
        { id: "profile", icon: "👤", label: "Profile" },
      ].map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveNav(tab.id)}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            padding: "12px 0 8px",
            cursor: "pointer",
            color: activeNav === tab.id ? DOMINOS_RED : "#888",
            fontWeight: activeNav === tab.id ? 700 : 400,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            transition: "color 0.2s"
          }}
        >
          <span style={{ fontSize: 20 }}>{tab.icon}</span>
          <span style={{ fontSize: 11 }}>{tab.label}</span>
          {activeNav === tab.id && (
            <div style={{ width: 20, height: 3, background: DOMINOS_RED, borderRadius: 2 }} />
          )}
        </button>
      ))}
    </div>
  );
}

// ─── VISIT COUNTER (useEffect + localStorage) ─────────────────────────────────

function VisitBanner() {
  const [visits, setVisits] = useState(1);

  useEffect(() => {
    try {
      const v = parseInt(localStorage.getItem("dominos_visits") || "0") + 1;
      localStorage.setItem("dominos_visits", v);
      setVisits(v);
    } catch {/* ignore */}
  }, []);

  if (visits <= 1) return null;

  return (
    <div style={{
      background: "#e8f4fd",
      borderLeft: `4px solid ${DOMINOS_BLUE}`,
      padding: "12px 20px",
      margin: "12px 0",
      display: "flex",
      alignItems: "center",
      gap: 10
    }}>
      <span style={{ fontSize: 20 }}>👋</span>
      <span style={{ fontSize: 14, color: DOMINOS_BLUE, fontWeight: 600 }}>
        Welcome back! This is your visit #{visits}. Check out today's offers!
      </span>
    </div>
  );
}

// ─── TRACK ORDER SCREEN ───────────────────────────────────────────────────────

function TrackOrder() {
  const [step, setStep] = useState(1);
  const steps = ["Order Placed", "Preparing", "Quality Check", "Out for Delivery", "Delivered"];

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>🚴 Track Your Order</div>
      <div style={{
        background: "#fff",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
      }}>
        <div style={{ marginBottom: 20 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: i < step ? DOMINOS_RED : i === step - 1 ? DOMINOS_RED : "#e0e0e0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                flexShrink: 0
              }}>
                {i < step ? "✓" : i + 1}
              </div>
              <div style={{ fontWeight: i === step - 1 ? 700 : 400, color: i < step ? DOMINOS_RED : i === step - 1 ? "#222" : "#aaa" }}>
                {s}
                {i === step - 1 && <span style={{ background: "#fff3cd", color: "#856404", fontSize: 11, padding: "2px 8px", borderRadius: 10, marginLeft: 8, fontWeight: 600 }}>In Progress</span>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => setStep(s => Math.min(s + 1, steps.length))}
            disabled={step >= steps.length}
            style={{
              flex: 1, background: DOMINOS_RED, color: "#fff", border: "none",
              borderRadius: 8, padding: "12px", fontWeight: 700, cursor: step >= steps.length ? "not-allowed" : "pointer",
              opacity: step >= steps.length ? 0.5 : 1
            }}
          >Advance Step →</button>
          <button
            onClick={() => setStep(1)}
            style={{
              background: "#f5f5f5", border: "none", borderRadius: 8,
              padding: "12px 16px", cursor: "pointer", fontWeight: 600
            }}
          >Reset</button>
        </div>
      </div>
    </div>
  );
}

// ─── OFFERS SCREEN ────────────────────────────────────────────────────────────

function OffersScreen() {
  const offers = [
    { code: "DOM100", title: "₹100 Off", desc: "On orders above ₹399", color: "#e63946" },
    { code: "FIRST50", title: "50% Off", desc: "On your first order", color: "#f4a261" },
    { code: "BIGBIG", title: "Buy 1 Get 1", desc: "Big Big Pizza special", color: "#2d6a4f" },
    { code: "LAVA30", title: "₹30 Off", desc: "On Cheese Lava pizzas", color: "#006491" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>🏷️ Today's Offers</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {offers.map(o => (
          <div key={o.code} style={{
            background: "#fff",
            borderRadius: 12,
            overflow: "hidden",
            display: "flex",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}>
            <div style={{ width: 8, background: o.color, flexShrink: 0 }} />
            <div style={{ padding: "16px 20px", flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 18, color: o.color }}>{o.title}</div>
              <div style={{ color: "#666", fontSize: 13 }}>{o.desc}</div>
              <div style={{
                marginTop: 10, display: "inline-block",
                background: "#f5f5f5", borderRadius: 6,
                padding: "4px 12px", fontSize: 13, fontWeight: 700, letterSpacing: 1
              }}>{o.code}</div>
            </div>
            <button
              onClick={() => alert(`Coupon ${o.code} copied! Apply at checkout.`)}
              style={{
                background: o.color, color: "#fff", border: "none",
                padding: "0 20px", cursor: "pointer", fontWeight: 700, fontSize: 14
              }}
            >Copy</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("delivery");
  const [activeCategory, setActiveCategory] = useState("veg");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [activeNav, setActiveNav] = useState("menu");
  const [showTop10, setShowTop10] = useState(true);
  const [showGarlic, setShowGarlic] = useState(true);

  const addToCart = (item) => setCart(c => [...c, item]);

  const bg = darkMode ? "#111" : "#f5f5f5";
  const textColor = darkMode ? "#fff" : "#222";

  return (
    <div style={{ ...styles.root, background: bg, color: textColor, paddingBottom: 80 }}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} cartCount={cart.length} setShowCart={setShowCart} />

      {activeNav === "menu" && (
        <>
          <OrderModeTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          {activeTab === "delivery" ? (
            <>
              <CategoryScroller activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
              <VisitBanner />
              <BannerSlider />

              {/* Top 10 Bestsellers */}
              <div style={{ background: "#fff8e1", margin: "12px 0" }}>
                <div style={{
                  textAlign: "center",
                  padding: "20px 16px 10px",
                  margin: 10,
                  background: "linear-gradient(180deg, #fff8e1 0%, #fff 100%)"
                }}>
                  <div style={{ fontSize: 28 }}>👑</div>
                  <div style={{ color: "#b8860b", fontWeight: 900, fontSize: 20 }}>Top 10 Bestsellers</div>
                  <div style={{ fontSize: 13, color: "#888", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                    📍 In Your Locality
                  </div>
                </div>
                <MenuSection
                  title="" subtitle="" icon=""
                  items={TOP10}
                  onAdd={addToCart}
                  darkMode={darkMode}
                  showSection={showTop10}
                  toggleSection={() => setShowTop10(s => !s)}
                />
              </div>

              {/* Popular Veg Delights */}
              <MenuSection
                title="Popular Veg Delights"
                subtitle="FREE Delivery For Orders Above ₹149"
                icon="⭐"
                items={TOP10}
                onAdd={addToCart}
                darkMode={darkMode}
                showSection={true}
                toggleSection={() => {}}
              />

              {/* Garlic Breads */}
              <MenuSection
                title="Garlic Breads & Dips"
                subtitle="Best Companions To Your Pizza"
                icon="🥖"
                items={GARLIC_ITEMS}
                onAdd={addToCart}
                darkMode={darkMode}
                showSection={showGarlic}
                toggleSection={() => setShowGarlic(s => !s)}
              />

              <OfferForm />
            </>
          ) : (
            <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 16 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🏪</div>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Select a Store</div>
              <div>Find your nearest Domino's for {activeTab === "takeaway" ? "takeaway" : "dine-in"}</div>
              <button style={{
                marginTop: 20, background: DOMINOS_RED, color: "#fff", border: "none",
                borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15
              }}>Find Store Near Me 📍</button>
            </div>
          )}
        </>
      )}

      {activeNav === "offers" && <OffersScreen />}
      {activeNav === "track" && <TrackOrder />}
      {activeNav === "profile" && (
        <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 16 }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>👤</div>
          <div style={{ fontWeight: 700, fontSize: 20, color: textColor, marginBottom: 8 }}>Your Profile</div>
          <div>Sign in to view orders, rewards & more</div>
          <button style={{
            marginTop: 20, background: DOMINOS_RED, color: "#fff", border: "none",
            borderRadius: 10, padding: "12px 32px", fontWeight: 700, cursor: "pointer", fontSize: 15
          }}>Sign In</button>
        </div>
      )}

      <Footer activeNav={activeNav} setActiveNav={setActiveNav} />

      {showCart && (
        <CartModal cart={cart} setCart={setCart} onClose={() => setShowCart(false)} darkMode={darkMode} />
      )}
    </div>
  );
}