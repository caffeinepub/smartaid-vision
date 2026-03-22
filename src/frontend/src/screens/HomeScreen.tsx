import type { AppState } from "../App";
import BottomNav from "../components/BottomNav";

export default function HomeScreen({ navigate, phone }: AppState) {
  return (
    <div className="screen-scroll relative z-10">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: "1px solid rgba(138,61,255,0.15)" }}
      >
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 96 96"
            fill="none"
          >
            <ellipse
              cx="48"
              cy="48"
              rx="44"
              ry="28"
              stroke="#8A3DFF"
              strokeWidth="3"
            />
            <circle
              cx="48"
              cy="48"
              r="16"
              fill="#4B1FA8"
              stroke="#8A3DFF"
              strokeWidth="2"
            />
            <circle cx="48" cy="48" r="8" fill="#8A3DFF" />
            <circle cx="44" cy="44" r="3" fill="#FFD44A" />
          </svg>
          <span className="font-orbitron text-sm font-bold text-white tracking-wider">
            SmartAid Vision
          </span>
        </div>
        <div className="flex items-center gap-3">
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7l-9-5z"
              stroke="#FFD44A"
              strokeWidth="2"
              fill="rgba(255,212,74,0.1)"
            />
            <path
              d="M9 12l2 2 4-4"
              stroke="#FFD44A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <button
            type="button"
            aria-label="Go to profile"
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #8A3DFF, #4B1FA8)",
              border: "1px solid rgba(138,61,255,0.5)",
            }}
            onClick={() => navigate("profile")}
          >
            <span className="text-xs font-bold text-white font-orbitron">
              {phone ? phone[3]?.toUpperCase() : "U"}
            </span>
          </button>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex gap-3 px-5 py-2">
        <span
          className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.3)",
            color: "#22c55e",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-green-pulse" />
          GPS Active
        </span>
        <span
          className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
          style={{
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.3)",
            color: "#3b82f6",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          Camera Ready
        </span>
      </div>

      {/* Emergency button */}
      <div className="flex flex-col items-center justify-center py-10">
        <p
          className="text-xs tracking-widest uppercase mb-8"
          style={{ color: "#7E8196" }}
        >
          Tap in an emergency
        </p>
        <div className="relative flex items-center justify-center">
          <div
            className="absolute w-56 h-56 rounded-full border border-red-500/20"
            style={{ animation: "pulseRing 2s ease-out infinite" }}
          />
          <div
            className="absolute w-56 h-56 rounded-full border border-red-500/15"
            style={{ animation: "pulseRing2 2s ease-out infinite 0.7s" }}
          />
          <button
            type="button"
            className="relative w-44 h-44 rounded-full flex flex-col items-center justify-center cursor-pointer emergency-ring"
            style={{
              background: "radial-gradient(circle, #FF2B4D 0%, #B10F2B 70%)",
              boxShadow:
                "0 0 32px rgba(255,43,77,0.6), 0 0 64px rgba(255,43,77,0.3)",
              border: "none",
            }}
            onClick={() => navigate("emergency")}
          >
            <svg
              aria-hidden="true"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              className="mb-2"
            >
              <path d="M13 7h-2v6h2V7zm0 8h-2v2h2v-2z" fill="white" />
            </svg>
            <span className="font-orbitron font-black text-white text-lg tracking-widest">
              EMERGENCY
            </span>
          </button>
        </div>
      </div>

      {/* Quick action cards */}
      <div className="px-5 mb-6">
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: "#7E8196" }}
        >
          Quick Actions
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              icon: "\u{1F5FA}\uFE0F",
              label: "Nearby Help",
              action: () => navigate("map"),
            },
            {
              icon: "\u{1F4DE}",
              label: "Emergency Contacts",
              action: () => navigate("profile"),
            },
            {
              icon: "\u{1F198}",
              label: "SOS Alert",
              action: () => navigate("emergency"),
            },
          ].map(({ icon, label, action }) => (
            <button
              type="button"
              key={label}
              className="glass-card p-3 flex flex-col items-center gap-2 cursor-pointer"
              style={{ border: "none", textAlign: "center" }}
              onClick={action}
            >
              <span className="text-2xl">{icon}</span>
              <span
                className="text-xs font-medium"
                style={{ color: "#B7B9C9" }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-xs pb-4" style={{ color: "#7E8196" }}>
        Developed by TEAM VISION
      </p>

      <BottomNav active="home" navigate={navigate} />
    </div>
  );
}
