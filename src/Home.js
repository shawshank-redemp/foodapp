import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f1923 0%, #1a2d1a 50%, #0f1923 100%)",
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      overflow: "hidden",
      position: "relative"
    }}>
      {/* Animated background blobs */}
      <div style={{
        position: "absolute", top: "-10%", right: "-5%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(134,239,172,0.15) 0%, transparent 70%)",
        animation: "float 8s ease-in-out infinite", pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "-10%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(234,179,8,0.12) 0%, transparent 70%)",
        animation: "float 10s ease-in-out infinite reverse", pointerEvents: "none"
      }} />

      {/* Nav */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "24px 48px", position: "relative", zIndex: 10
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, #86efac, #22c55e)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px"
          }}>🌱</div>
          <span style={{ color: "#fff", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.5px" }}>
            FoodBridge
          </span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => navigate("/donate")} style={{
            background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", padding: "10px 20px", borderRadius: "10px",
            cursor: "pointer", fontSize: "14px", fontWeight: "500",
            transition: "all 0.2s", fontFamily: "inherit"
          }}
            onMouseOver={e => e.target.style.background = "rgba(255,255,255,0.15)"}
            onMouseOut={e => e.target.style.background = "rgba(255,255,255,0.08)"}
          >Donate Food</button>
          <button onClick={() => navigate("/listings")} style={{
            background: "linear-gradient(135deg, #86efac, #22c55e)",
            border: "none", color: "#052e16", padding: "10px 20px", borderRadius: "10px",
            cursor: "pointer", fontSize: "14px", fontWeight: "700",
            transition: "all 0.2s", fontFamily: "inherit"
          }}
            onMouseOver={e => e.target.style.opacity = "0.9"}
            onMouseOut={e => e.target.style.opacity = "1"}
          >Find Food</button>
        </div>
      </nav>

      {/* Hero */}
      <main style={{
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "40px 24px", textAlign: "center", position: "relative", zIndex: 10
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(134,239,172,0.12)", border: "1px solid rgba(134,239,172,0.3)",
          borderRadius: "100px", padding: "6px 16px", marginBottom: "32px"
        }}>
          <span style={{ fontSize: "12px" }}>🌍</span>
          <span style={{ color: "#86efac", fontSize: "13px", fontWeight: "600" }}>
            Fighting food waste, one meal at a time
          </span>
        </div>

        <h1 style={{
          fontSize: "clamp(48px, 8vw, 88px)", fontWeight: "800",
          color: "#fff", lineHeight: "1.05", marginBottom: "24px",
          letterSpacing: "-3px", maxWidth: "800px"
        }}>
          Bridge the gap<br />
          <span style={{ color: "#86efac" }}>between surplus</span><br />
          and need.
        </h1>

        <p style={{
          color: "rgba(255,255,255,0.55)", fontSize: "18px", maxWidth: "480px",
          lineHeight: "1.7", marginBottom: "48px"
        }}>
          Connect restaurants, homes and stores with surplus food to communities that need it most. Free, fast, and impactful.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => navigate("/donate")} style={{
            background: "#fff", border: "none", color: "#0f1923",
            padding: "16px 36px", borderRadius: "14px", cursor: "pointer",
            fontSize: "16px", fontWeight: "700", fontFamily: "inherit",
            transition: "all 0.2s", display: "flex", alignItems: "center", gap: "8px"
          }}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <span>🍱</span> Donate Food
          </button>
          <button onClick={() => navigate("/listings")} style={{
            background: "transparent", border: "2px solid rgba(255,255,255,0.25)",
            color: "#fff", padding: "16px 36px", borderRadius: "14px",
            cursor: "pointer", fontSize: "16px", fontWeight: "600", fontFamily: "inherit",
            transition: "all 0.2s", display: "flex", alignItems: "center", gap: "8px"
          }}
            onMouseOver={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <span>📍</span> Browse Listings
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: "48px", marginTop: "80px",
          flexWrap: "wrap", justifyContent: "center"
        }}>
          {[
            { num: "0kg", label: "Food wasted" },
            { num: "∞", label: "Meals shared" },
            { num: "24/7", label: "Always open" },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: "800", color: "#86efac", letterSpacing: "-1px" }}>{num}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Bottom cards */}
      <div style={{
        display: "flex", gap: "16px", padding: "0 48px 48px",
        position: "relative", zIndex: 10, flexWrap: "wrap"
      }}>
        {[
          { icon: "🏪", title: "For Donors", desc: "Restaurants, grocery stores, households — list surplus food in 30 seconds." },
          { icon: "🤝", title: "For Recipients", desc: "Browse real-time listings near you and coordinate a quick pickup." },
          { icon: "📊", title: "Track Impact", desc: "See how much food you've saved from landfills and lives you've touched." }
        ].map(({ icon, title, desc }) => (
          <div key={title} style={{
            flex: "1 1 200px", background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px",
            padding: "24px", transition: "all 0.3s"
          }}
            onMouseOver={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(134,239,172,0.3)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>{icon}</div>
            <div style={{ color: "#fff", fontWeight: "700", fontSize: "16px", marginBottom: "8px" }}>{title}</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", lineHeight: "1.6" }}>{desc}</div>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
      `}</style>
    </div>
  );
}

export default Home;
