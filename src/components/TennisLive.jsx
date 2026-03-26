import React, { useEffect, useState } from "react";
import '../styles/tennis.css';

const TennisLive = () => {
  const [matches, setMatches] = useState([]);

  // 🔥 Dummy API fetch
  useEffect(() => {
    const fetchData = async () => {
      await fetch("https://jsonplaceholder.typicode.com/users");

      const data = [
  {
    name: "UCHIYAMA V DA ADDED",
    league: "YOKKAICHI CHALLENGER 2026",
    time: "25 Mar 8:15 AM",
    odds: ["1.25", "1.27", "-", "-", "4.70", "5.00"],
  },
  {
    name: "NAGAL, SUMIT VS. BONDIOLI",
    league: "EXCLUSIVE LEAGUE",
    time: "25 Mar 2:30 PM",
    odds: ["-", "-", "-", "-", "-", "-"],
  },
  {
    name: "CINA, FEDERICO VS. FORTI",
    league: "EXCLUSIVE LEAGUE",
    time: "25 Mar 2:30 PM",
    odds: ["-", "-", "-", "-", "-", "-"],
  },
  {
    name: "MEDVEDEV VS ZVEREV",
    league: "ATP TOUR",
    time: "25 Mar 5:00 PM",
    odds: ["1.90", "2.00", "-", "-", "1.95", "2.05"],
  },
  {
    name: "RUBLEV VS TSITSIPAS",
    league: "ATP TOUR",
    time: "25 Mar 6:00 PM",
    odds: ["1.70", "1.75", "-", "-", "2.20", "2.30"],
  },
  {
    name: "BERRETTINI VS THIEM",
    league: "EXHIBITION",
    time: "25 Mar 7:00 PM",
    odds: ["1.55", "1.60", "-", "-", "2.60", "2.70"],
  },
];

      setMatches(data);
    };

    fetchData();
  }, []);

  return (
    <div className="tennis-container">

      {/* 🔴 HEADER */}
      <div className="tennis-header">
        🎾 TENNIS

        <div className="header-btns">
          <button>+ LIVE</button>
          <button>+ VIRTUAL</button>
        </div>
      </div>

      {/* MATCH LIST */}
      {matches.map((match, i) => (
        <div key={i} className="match-row">

          {/* LEFT */}
          <div className="match-left">
            <div className="match-name">{match.name}</div>
            <div className="match-league">({match.league})</div>

            <div className="match-meta">
              <span className="live-text">LIVE</span>

              {/* 🔥 Moving green line */}
              <div className="live-bar"></div>

              <div className="time-box">{match.time}</div>

              <span>📺</span>
              <span className="p-badge">P</span>
            </div>
          </div>

          {/* ODDS */}
          <div className="odds-grid">
            {match.odds.map((o, index) => (
              <div
                key={index}
                className={index % 2 === 0 ? "odd back" : "odd lay"}
              >
                {o}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
export default TennisLive;