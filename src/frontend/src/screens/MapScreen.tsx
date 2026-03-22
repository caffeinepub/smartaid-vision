import { useState } from "react";
import type { AppState } from "../App";
import BottomNav from "../components/BottomNav";

type Filter = "all" | "hospitals" | "police" | "fire";

const SERVICES = [
  {
    type: "hospitals",
    name: "City General Hospital",
    dist: "0.8 km",
    icon: "\u{1F3E5}",
    color: "#22c55e",
    x: 55,
    y: 35,
  },
  {
    type: "hospitals",
    name: "Apollo Emergency",
    dist: "1.2 km",
    icon: "\u{1F3E5}",
    color: "#22c55e",
    x: 75,
    y: 60,
  },
  {
    type: "police",
    name: "Central Police Station",
    dist: "0.5 km",
    icon: "\u{1F6E1}\uFE0F",
    color: "#3B82F6",
    x: 30,
    y: 45,
  },
  {
    type: "police",
    name: "District Police HQ",
    dist: "1.8 km",
    icon: "\u{1F6E1}\uFE0F",
    color: "#3B82F6",
    x: 20,
    y: 70,
  },
  {
    type: "fire",
    name: "Fire Station No. 3",
    dist: "1.1 km",
    icon: "\u{1F525}",
    color: "#F97316",
    x: 65,
    y: 75,
  },
  {
    type: "fire",
    name: "Civil Defense Unit",
    dist: "2.3 km",
    icon: "\u{1F525}",
    color: "#F97316",
    x: 40,
    y: 20,
  },
];

export default function MapScreen({ navigate }: AppState) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all" ? SERVICES : SERVICES.filter((s) => s.type === filter);

  return (
    <div className="screen-scroll relative z-10">
      <div className="px-5 py-5">
        <h1 className="font-orbitron font-black text-white uppercase tracking-wider text-lg mb-1">
          Nearby Services
        </h1>
        <p className="text-xs" style={{ color: "#7E8196" }}>
          Emergency services near you
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 px-5 mb-4">
        {(["all", "hospitals", "police", "fire"] as Filter[]).map((f) => (
          <button
            type="button"
            key={f}
            className="px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all"
            style={{
              background: filter === f ? "#8A3DFF" : "rgba(138,61,255,0.1)",
              border: `1px solid ${filter === f ? "#8A3DFF" : "rgba(138,61,255,0.2)"}`,
              color: filter === f ? "white" : "#B7B9C9",
              cursor: "pointer",
              boxShadow:
                filter === f ? "0 0 12px rgba(138,61,255,0.4)" : "none",
            }}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Simulated map */}
      <div className="sim-map mx-5 mb-5" style={{ height: "220px" }}>
        <div className="map-road-h" style={{ top: "50%", left: 0, right: 0 }} />
        <div className="map-road-h" style={{ top: "25%", left: 0, right: 0 }} />
        <div className="map-road-h" style={{ top: "75%", left: 0, right: 0 }} />
        <div
          className="map-road-v"
          style={{ left: "50%", top: 0, bottom: 0 }}
        />
        <div
          className="map-road-v"
          style={{ left: "25%", top: 0, bottom: 0 }}
        />
        <div
          className="map-road-v"
          style={{ left: "75%", top: 0, bottom: 0 }}
        />

        {SERVICES.map((s) => (
          <div
            key={`${s.type}-${s.name}`}
            className="absolute text-lg"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              transform: "translate(-50%,-50%)",
              zIndex: 2,
              fontSize: "18px",
              filter:
                filter !== "all" && filter !== s.type
                  ? "grayscale(1) opacity(0.3)"
                  : "none",
            }}
          >
            {s.icon}
          </div>
        ))}

        <div
          className="location-dot"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: 3,
          }}
        />
        <div
          className="absolute text-xs font-orbitron"
          style={{
            left: "50%",
            top: "calc(50% + 14px)",
            transform: "translateX(-50%)",
            color: "#3B82F6",
            zIndex: 3,
          }}
        >
          You
        </div>
      </div>

      {/* Service cards */}
      <div className="px-5 space-y-3 mb-8">
        {filtered.map((s) => (
          <div
            key={`${s.type}-${s.name}`}
            className="glass-card p-4 flex items-center gap-3"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{
                background: `${s.color}15`,
                border: `1px solid ${s.color}30`,
              }}
            >
              {s.icon}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-white text-sm">{s.name}</div>
              <div className="text-xs" style={{ color: s.color }}>
                {s.dist} away
              </div>
            </div>
            <button
              type="button"
              className="px-4 py-2 rounded-xl text-xs font-semibold font-orbitron"
              style={{
                background: `${s.color}15`,
                border: `1px solid ${s.color}40`,
                color: s.color,
                cursor: "pointer",
              }}
            >
              Navigate
            </button>
          </div>
        ))}
      </div>

      <BottomNav active="map" navigate={navigate} />
    </div>
  );
}
