import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Donate() {
  const navigate = useNavigate();

  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [expiry, setExpiry] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  // ✅ CONNECTED TO BACKEND
  const handleSubmit = async () => {
    if (!food || !quantity || !location) return;

    const newFood = {
      food,
      quantity,
      location,
      category,
      expiry,
    };

    try {
      const response = await fetch("http://localhost:5000/add-food", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newFood),
      });

      const data = await response.json();
      console.log("Backend response:", data);

      setSubmitted(true);

      // Reset form
      setFood("");
      setQuantity("");
      setLocation("");
      setCategory("");
      setExpiry("");

    } catch (error) {
      console.error("Error:", error);
    }
  };

  const inputStyle = (name) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: `1.5px solid ${focused === name ? "#86efac" : "rgba(255,255,255,0.12)"}`,
    background: focused === name ? "rgba(134,239,172,0.05)" : "rgba(255,255,255,0.04)",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    transition: "all 0.2s"
  });

  if (submitted)
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f1923 0%, #1a2d1a 50%, #0f1923 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        <div style={{ textAlign: "center", padding: "40px" }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #86efac, #22c55e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "36px",
            margin: "0 auto 24px"
          }}>✓</div>

          <h2 style={{ color: "#fff", fontSize: "32px", fontWeight: "800" }}>
            Listing Posted!
          </h2>

          <p style={{ color: "rgba(255,255,255,0.5)" }}>
            Your food donation is now stored in backend 🚀
          </p>

          <button onClick={() => setSubmitted(false)}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "10px",
              border: "none",
              background: "#22c55e",
              cursor: "pointer"
            }}>
            Donate Again
          </button>
        </div>
      </div>
    );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f1923",
      padding: "40px",
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      <h1 style={{ color: "#fff" }}>Donate Food</h1>

      <div style={{ maxWidth: "400px", marginTop: "20px" }}>
        <input
          placeholder="Food"
          value={food}
          onChange={(e) => setFood(e.target.value)}
          style={inputStyle("food")}
        />

        <input
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle("quantity")}
        />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={inputStyle("location")}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle("category")}
        />

        <input
          type="datetime-local"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          style={inputStyle("expiry")}
        />

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "20px",
            padding: "12px",
            width: "100%",
            background: "#22c55e",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default Donate;