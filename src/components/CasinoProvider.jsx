import React, { useEffect, useState } from "react";

const CasinoProvider = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    const data = [
      { name: "MORE SLOTS", img: "https://picsum.photos/300/200?1" },
      { name: "PLAY NOW", img: "https://picsum.photos/300/200?2" },
      { name: "EZUGI", img: "https://picsum.photos/300/200?3" },
      { name: "VIVO GAMING", img: "https://picsum.photos/300/200?4" },
      { name: "MAC88", img: "https://picsum.photos/300/200?5" },
      { name: "AURA GAMING", img: "https://picsum.photos/300/200?6" },
      { name: "MARBLES LOBBY", img: "https://picsum.photos/300/200?7" },
      { name: "SEXY LOBBY", img: "https://picsum.photos/300/200?8" },
      { name: "KINGMIDAS", img: "https://picsum.photos/300/200?9" },
      { name: "MORE SLOTS", img: "https://picsum.photos/300/200?10" },
      { name: "PLAY NOW", img: "https://picsum.photos/300/200?11" },
      { name: "EZUGI", img: "https://picsum.photos/300/200?12" },
    ];

    setProviders(data);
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
          🎰 CASINO PROVIDER
        </div>
      </div>

      {/* 🔥 2 ROW SCROLL GRID */}
      <div style={{
        overflowX: "auto",
        padding: "10px",
        background: "#fff"
      }}>
        <div style={{
          display: "grid",
          gridAutoFlow: "column",
          gridTemplateRows: "repeat(2, 1fr)",  // 👈 2 ROWS
          gap: "6px",
          width: "max-content"
        }}>
          {providers.map((item, i) => (
            <div key={i} style={{
              width: "220px",
              height: "140px",
              borderRadius: "6px",
              overflow: "hidden",
              position: "relative",
              cursor: "pointer"
            }}>
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />

              {/* Overlay */}
              <div style={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                textAlign: "center",
                padding: "5px",
                fontSize: "12px",
                fontWeight: "700"
              }}>
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CasinoProvider;