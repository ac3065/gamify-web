import React, { useEffect, useState } from "react";

const CricketSection = () => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // 🔥 Generate 60 matches (dummy API)
    const data = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      name: `TEAM ${i + 1} VS TEAM ${i + 2}`,
      league: "EXCLUSIVE LEAGUE",
      time: "25 Mar 5:30 PM",
      odds: [
        Math.random() > 0.5 ? (Math.random() * 3).toFixed(2) : "-",
        Math.random() > 0.5 ? (Math.random() * 3).toFixed(2) : "-",
        "-",
        "-",
        Math.random() > 0.5 ? (Math.random() * 3).toFixed(2) : "-",
        Math.random() > 0.5 ? (Math.random() * 3).toFixed(2) : "-",
      ],
    }));

    setMatches(data);
  }, []);

  return (
    <div style={{ marginTop: 10 }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        alignItems: "center",
        background: "#e0e0e0",
        padding: "8px 10px"
      }}>
        <div style={{
          background: "#c62828",
          color: "#fff",
          padding: "6px 14px",
          fontWeight: "700",
          borderRadius: "0 4px 4px 0"
        }}>
          🏏 CRICKET
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
          <button style={btnStyle}>+ LIVE</button>
          <button style={btnStyle}>+ VIRTUAL</button>
        </div>
      </div>

      {/* COLUMN HEADER */}
      <div style={{
        display: "flex",
        background: "#f5f5f5",
        fontSize: "12px",
        fontWeight: "700",
        padding: "6px 0"
      }}>
        <div style={{ flex: 2 }}></div>
        <div style={{ flex: 3, display: "flex", textAlign: "center" }}>
          <div style={{ flex: 2 }}>1</div>
          <div style={{ flex: 2 }}>X</div>
          <div style={{ flex: 2 }}>2</div>
        </div>
      </div>

      {/* 🔥 SCROLLABLE LIST (important for 60 items) */}
      <div >
        {matches.map((match) => (
          <div key={match.id} style={{
            display: "flex",
            borderBottom: "1px solid #ddd",
            background: "#fff"
          }}>

            {/* LEFT */}
            <div style={{ flex: 2, padding: "10px" }}>
              <div style={{ fontWeight: "600", fontSize: "13px" }}>
                {match.name}
              </div>

              <div style={{ fontSize: "11px", color: "#777" }}>
                ({match.league})
              </div>

              <div style={{
                display: "flex",
                gap: "8px",
                marginTop: "5px",
                alignItems: "center"
              }}>
                <span style={{
                  color: "#00c853",
                  fontWeight: "700",
                  fontSize: "12px"
                }}>
                  LIVE
                </span>

                <div style={{
                  background: "#eee",
                  padding: "2px 6px",
                  fontSize: "11px"
                }}>
                  {match.time}
                </div>

                <span>📺</span>
                <span style={{
                  background: "#c62828",
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: "10px",
                  padding: "3px 6px"
                }}>
                  P
                </span>
              </div>
            </div>

            {/* ODDS */}
            <div style={{ flex: 3, display: "flex" }}>
              {match.odds.map((odd, i) => (
                <div key={i} style={{
                  flex: 1,
                  padding: "10px 0",
                  textAlign: "center",
                  background: i % 2 === 0 ? "#64b5d6" : "#e8a0ad",
                  fontWeight: "600"
                }}>
                  {odd}
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

const btnStyle = {
  border: "1px solid #c62828",
  color: "#c62828",
  background: "transparent",
  padding: "3px 10px",
  borderRadius: "20px",
  fontSize: "11px",
  cursor: "pointer"
};

export default CricketSection;