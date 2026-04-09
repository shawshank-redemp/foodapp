import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SAMPLE = [
  { id: 1, food: "Vegetable Biryani", quantity: "15 portions", location: "Koramangala, Bengaluru", category: "Cooked Meals", status: "available", expiry: "" },
  { id: 2, food: "Whole Wheat Bread", quantity: "30 loaves", location: "Indiranagar, Bengaluru", category: "Bakery", status: "available", expiry: "" },
  { id: 3, food: "Fresh Tomatoes & Spinach", quantity: "8kg", location: "HSR Layout, Bengaluru", category: "Raw Produce", status: "available", expiry: "" },
];

const CATEGORY_COLORS = {
  "Cooked Meals":   { bg: "rgba(251,146,60,0.15)", border: "rgba(251,146,60,0.35)", text: "#fb923c", icon: "🍛" },
  "Bakery":         { bg: "rgba(234,179,8,0.15)", border: "rgba(234,179,8,0.35)", text: "#eab308", icon: "🍞" },
  "Raw Produce":    { bg: "rgba(134,239,172,0.15)", border: "rgba(134,239,172,0.35)", text: "#86efac", icon: "🥦" },
  "Packaged Food":  { bg: "rgba(147,197,253,0.15)", border: "rgba(147,197,253,0.35)", text: "#93c5fd", icon: "📦" },
  "Dairy":          { bg: "rgba(216,180,254,0.15)", border: "rgba(216,180,254,0.35)", text: "#d8b4fe", icon: "🥛" },
  "Beverages":      { bg: "rgba(103,232,249,0.15)", border: "rgba(103,232,249,0.35)", text: "#67e8f9", icon: "🥤" },
  "Other":          { bg: "rgba(255,255,255,0.08)", border: "rgba(255,255,255,0.15)", text: "rgba(255,255,255,0.6)", icon: "🍽️" },
};

function getCat(cat) {
  return CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"];
}

function Listings() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [claimed, setClaimed] = useState({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("foods") || "[]");
    setFoods([...SAMPLE, ...stored]);
  }, []);

  const categories = ["All", ...new Set(foods.map(f => f.category).filter(Boolean))];
  const filtered = foods.filter(f =>
    (filter === "All" || f.category === filter) &&
    (f.food.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase()))
  );

  const handleClaim = (id) => {
    setClaimed(p => ({ ...p, [id]: true }));
  };

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg, #0f1923 0%, #1a2d1a 50%, #0f1923 100%)",
      fontFamily: "'Plus Jakarta Sans', sans-serif", paddingBottom: "60px"
    }}>
      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={() => navigate("/")} style={{
            background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.7)", padding: "8px 16px", borderRadius: "10px",
            cursor: "pointer", fontSize: "14px", fontFamily: "inherit"
          }}>← Home</button>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg, #86efac, #22c55e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>🌱</div>
            <span style={{ color: "#fff", fontWeight: "700" }}>FoodBridge</span>
          </div>
        </div>
        <button onClick={() => navigate("/donate")} style={{
          background: "linear-gradient(135deg, #86efac, #22c55e)", border: "none",
          color: "#052e16", padding: "10px 20px", borderRadius: "10px",
          cursor: "pointer", fontSize: "14px", fontWeight: "700", fontFamily: "inherit"
        }}>+ Donate Food</button>
      </nav>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "800", letterSpacing: "-1.5px", marginBottom: "8px" }}>
            Available Food
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "16px" }}>
            {filtered.length} listing{filtered.length !== 1 ? "s" : ""} near you — all free to claim
          </p>
        </div>

        {/* Search + filters */}
        <div style={{ marginBottom: "28px" }}>
          <input
            type="text" placeholder="🔍  Search food or location..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "14px 18px", borderRadius: "14px",
              border: "1.5px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.05)",
              color: "#fff", fontSize: "15px", outline: "none", boxSizing: "border-box",
              fontFamily: "inherit", marginBottom: "16px"
            }}
          />
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                padding: "7px 16px", borderRadius: "100px",
                border: `1px solid ${filter === cat ? "#86efac" : "rgba(255,255,255,0.15)"}`,
                background: filter === cat ? "rgba(134,239,172,0.15)" : "rgba(255,255,255,0.05)",
                color: filter === cat ? "#86efac" : "rgba(255,255,255,0.55)",
                cursor: "pointer", fontSize: "13px", fontWeight: "600", fontFamily: "inherit",
                transition: "all 0.2s"
              }}>{cat}</button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 40px" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🌱</div>
            <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>No listings yet</h3>
            <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: "24px" }}>Be the first to donate food in your area!</p>
            <button onClick={() => navigate("/donate")} style={{
              background: "linear-gradient(135deg, #86efac, #22c55e)", border: "none",
              color: "#052e16", padding: "12px 28px", borderRadius: "12px",
              cursor: "pointer", fontSize: "15px", fontWeight: "700", fontFamily: "inherit"
            }}>Donate Food →</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
            {filtered.map((item) => {
              const c = getCat(item.category);
              const isClaimed = claimed[item.id];
              return (
                <div key={item.id} style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: "18px", padding: "24px", display: "flex", flexDirection: "column",
                  gap: "12px", transition: "all 0.25s", opacity: isClaimed ? 0.5 : 1
                }}
                  onMouseOver={e => { if (!isClaimed) { e.currentTarget.style.borderColor = "rgba(134,239,172,0.3)"; e.currentTarget.style.transform = "translateY(-3px)"; } }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  {/* Category badge */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "5px",
                      background: c.bg, border: `1px solid ${c.border}`,
                      color: c.text, fontSize: "12px", fontWeight: "600",
                      padding: "4px 10px", borderRadius: "100px"
                    }}>
                      {c.icon} {item.category || "Food"}
                    </span>
                    {isClaimed && (
                      <span style={{ background: "rgba(134,239,172,0.15)", border: "1px solid rgba(134,239,172,0.3)", color: "#86efac", fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "100px" }}>CLAIMED</span>
                    )}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 style={{ color: "#fff", fontSize: "18px", fontWeight: "700", marginBottom: "4px", letterSpacing: "-0.3px" }}>{item.food}</h3>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px" }}>{item.quantity}</p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(255,255,255,0.35)", fontSize: "13px" }}>
                    <span>📍</span> {item.location}
                  </div>

                  {item.expiry && (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(255,180,0,0.7)", fontSize: "12px" }}>
                      <span>⏱</span> Until {new Date(item.expiry).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" })}
                    </div>
                  )}

                  <button onClick={() => handleClaim(item.id)} disabled={isClaimed}
                    style={{
                      marginTop: "auto", width: "100%",
                      background: isClaimed ? "rgba(255,255,255,0.06)" : "linear-gradient(135deg, #86efac, #22c55e)",
                      border: "none", color: isClaimed ? "rgba(255,255,255,0.3)" : "#052e16",
                      padding: "12px", borderRadius: "10px", fontSize: "14px", fontWeight: "700",
                      cursor: isClaimed ? "default" : "pointer", fontFamily: "inherit", transition: "all 0.2s"
                    }}>
                    {isClaimed ? "✓ Claimed" : "Claim This Food"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        input::placeholder { color: rgba(255,255,255,0.25); }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}

export default Listings;
