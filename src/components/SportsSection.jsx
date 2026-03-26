import React, { useEffect, useState } from "react";

const SportsSection = ({ title, icon }) => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // 🔥 Dummy API per section
    const dummyData = [
      {
        name: "TEAM A VS TEAM B",
        league: "EXCLUSIVE LEAGUE",
        time: "25 Mar 5:00 PM",
      },
      {
        name: "TEAM C VS TEAM D",
        league: "EXCLUSIVE LEAGUE",
        time: "25 Mar 5:30 PM",
      },
      {
        name: "TEAM E VS TEAM F",
        league: "EXCLUSIVE LEAGUE",
        time: "25 Mar 6:00 PM",
      },
    ];

    setTimeout(() => {
      setMatches(dummyData);
    }, 300);
  }, []);

  return (
    <div style={{ marginBottom: 12 }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        alignItems: "center",
        background: "#e0e0e0",
        padding: "6px 10px",
        fontWeight: "700"
      }}>
        <div style={{
          background: "#c62828",
          color: "#fff",
          padding: "5px 12px",
          borderRadius: "0 4px 4px 0",
          fontSize: "13px"
        }}>
          {icon} {title}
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
        padding: "5px 0"
      }}>
        <div style={{ flex: 2 }}></div>
        <div style={{ flex: 3, display: "flex", textAlign: "center" }}>
          <div style={{ flex: 2 }}>1</div>
          <div style={{ flex: 2 }}>X</div>
          <div style={{ flex: 2 }}>2</div>
        </div>
      </div>

      {/* MATCHES */}
      {matches.map((match, i) => (
        <div key={i} style={{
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

              <span style={{ fontSize: "14px" }}>📺</span>
            </div>
          </div>

          {/* ODDS */}
          <div style={{ flex: 3, display: "flex" }}>
            {[1,2,3,4,5,6].map((_, index) => (
              <div key={index} style={{
                flex: 1,
                padding: "10px 0",
                textAlign: "center",
                background: index % 2 === 0 ? "#64b5d6" : "#e8a0ad",
                fontWeight: "600"
              }}>
                -
              </div>
            ))}
          </div>

        </div>
      ))}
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

export default SportsSection;