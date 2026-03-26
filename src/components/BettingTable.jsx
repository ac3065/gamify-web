import React, { useEffect, useState } from "react";

const BettingTable = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      await fetch("https://jsonplaceholder.typicode.com/posts");

      const formatted = [
        {
          category: "CRICKET",
          matches: [
            {
              name: "NEW ZEALAND V SOUTH AFRICA",
              league: "INTERNATIONAL TWENTY20 MATCHES",
              time: "25 Mar 11:45 AM",
              odds: ["-", "-", "-", "-", "-", "-"],
            },
            {
              name: "CHENNAI SUPER KINGS SRL VS. SUNI",
              league: "EXCLUSIVE LEAGUE",
              time: "25 Mar 1:30 PM",
              odds: ["-", "-", "-", "-", "-", "-"],
            },
          ],
        },
      ];

      setData(formatted);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      {data.map((section, i) => (
        <div key={i} style={{ marginBottom: "15px" }}>

          {/* HEADER */}
          <div style={{
            display: "flex",
            alignItems: "center",
            background: "#d32f2f",
            color: "#fff",
            padding: "8px 12px",
            fontWeight: "700"
          }}>
            {section.category}

            <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
              <button style={btn}>+ LIVE</button>
              <button style={btn}>+ VIRTUAL</button>
            </div>
          </div>

          {/* MATCHES */}
          {section.matches.map((match, index) => (
            <div key={index} style={{
              display: "flex",
              background: "#fff",
              borderBottom: "1px solid #ddd"
            }}>

              {/* LEFT */}
              <div style={{ flex: 2, padding: "10px" }}>
                <div style={{ fontWeight: "600" }}>{match.name}</div>

                <div style={{ fontSize: "12px", color: "#666" }}>
                  ({match.league})
                </div>

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "5px"
                }}>
                  <span style={{ color: "#00c853", fontWeight: "700" }}>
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
                  <span style={circle}>P</span>
                </div>
              </div>

              {/* ODDS */}
              <div style={{
                flex: 3,
                display: "grid",
                gridTemplateColumns: "repeat(6, 1fr)"
              }}>
                {match.odds.map((o, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "12px",
                      textAlign: "center",
                      background: i % 2 === 0 ? "#6bb6d6" : "#e7a1ad",
                      fontWeight: "600"
                    }}
                  >
                    {o}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

const btn = {
  border: "1px solid white",
  background: "transparent",
  color: "#fff",
  fontSize: "11px",
  padding: "3px 10px",
  borderRadius: "20px",
  cursor: "pointer"
};

const circle = {
  background: "#c62828",
  color: "#fff",
  borderRadius: "50%",
  width: "18px",
  height: "18px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "10px"
};

export default BettingTable;