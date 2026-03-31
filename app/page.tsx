"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Asteroid Impact Risk Assessor";
const TAGLINE = "AI-powered Torino scale rating & contingency planning";
const ACCENT_H = 30;
const ACCENT = "hsl(30, 70%, 55%)";
const ACCENT_MID = "hsl(30, 60%, 45%)";

export default function AsteroidImpactPage() {
  const [size, setSize] = useState("");
  const [velocity, setVelocity] = useState("");
  const [orbitType, setOrbitType] = useState("");
  const [impactProbability, setImpactProbability] = useState("");
  const [composition, setComposition] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!size || !velocity || !orbitType) {
      setOutput("⚠️ Please fill in size, velocity, and orbit type fields.");
      return;
    }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert planetary defense scientist and asteroid impact analyst. Perform a comprehensive asteroid impact risk assessment for the following near-Earth object:

**Asteroid Parameters:**
- Estimated Diameter: ${size}
- Velocity (km/s): ${velocity}
- Orbit Classification: ${orbitType}
- Impact Probability: ${impactProbability || "Not specified"}
- Composition (if known): ${composition || "Unknown"}

Please provide a detailed impact risk assessment covering:

## 🚨 Torino Scale Rating
Assign a Torino Scale rating (0–10) with full explanation of what this means for public risk. Explain the scale's color coding (White/Green/Yellow/Orange/Red).

## 💥 Kinetic Energy Estimate
Calculate or estimate the kinetic energy of impact in megatons of TNT equivalent. Compare to known reference events (Chelyabinsk, Tunguska, Chicxulub).

## 🌍 Potential Impact Sites
Based on orbital dynamics, identify likely potential impact corridors. Discuss which regions of Earth might be most at risk based on the object's orbital inclination and longitude of ascending node.

## � discriminating Factor Analysis
Evaluate:
- Size/damage radius if it entered the atmosphere
- Breakup altitude and airburst characteristics
- Ground impact vs. airburst probability

## 🛡️ Contingency Planning Options
Discuss available deflection and disruption missions (NASA DART, ESA Hera, kinetic impactors, gravity tractors, nuclear options) and their feasibility for this object.

## ⏱️ Decision Timeline
Provide an estimated decision/action timeline based on available warning time.

## 📊 Risk Summary
Plain-language summary suitable for policymakers and public communication.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch {
      setOutput("❌ Error generating assessment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Asteroid Parameters</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Estimated Diameter *</label>
                  <input type="text" value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g., 500 m, 2 km" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Velocity (km/s) *</label>
                  <input type="text" value={velocity} onChange={(e) => setVelocity(e.target.value)} placeholder="e.g., 12, 20, 72" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Orbit Classification *</label>
                  <input type="text" value={orbitType} onChange={(e) => setOrbitType(e.target.value)} placeholder="e.g., Apollo, Aten, Amor" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Impact Probability (optional)</label>
                  <input type="text" value={impactProbability} onChange={(e) => setImpactProbability(e.target.value)} placeholder="e.g., 1 in 10,000 per orbit" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Composition (optional)</label>
                  <input type="text" value={composition} onChange={(e) => setComposition(e.target.value)} placeholder="e.g., C-type (carbonaceous), rocky, metallic" style={inputStyle} />
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(209,113,0,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "⏳ Calculating..." : "⚠️ Assess Impact Risk"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(209,113,0,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>💡 Info:</span> The Torino Scale rates asteroid threat from 0 (no hazard) to 10 (global catastrophe). NASA's Planetary Defense Coordination Office monitors NEOs.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Risk Assessment</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>☄️</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter asteroid parameters to generate<br /><strong style={{ color: "#9ca3af" }}>Impact Risk Assessment</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.02em", transition: "all 0.2s", marginTop: "0.5rem" };
