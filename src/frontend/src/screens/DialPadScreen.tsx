import { useState } from "react";
import type { AppState } from "../App";
import BottomNav from "../components/BottomNav";

const EMERGENCY_NUMBERS = [
  {
    num: "112",
    label: "National Emergency",
    icon: "\u{1F6A8}",
    color: "#FF2B4D",
    bg: "rgba(255,43,77,0.12)",
  },
  {
    num: "100",
    label: "Police",
    icon: "\u{1F46E}",
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.12)",
  },
  {
    num: "108",
    label: "Ambulance",
    icon: "\u{1F3E5}",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
  },
  {
    num: "101",
    label: "Fire",
    icon: "\u{1F525}",
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
  },
  {
    num: "1091",
    label: "Women Helpline",
    icon: "\u{1F469}",
    color: "#8A3DFF",
    bg: "rgba(138,61,255,0.12)",
  },
  {
    num: "1098",
    label: "Child Helpline",
    icon: "\u{1F476}",
    color: "#FFD44A",
    bg: "rgba(255,212,74,0.12)",
  },
  {
    num: "181",
    label: "Women Distress",
    icon: "\u{1F198}",
    color: "#EC4899",
    bg: "rgba(236,72,153,0.12)",
  },
];

const DIAL_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

export default function DialPadScreen({ navigate }: AppState) {
  const [dialNum, setDialNum] = useState("");
  const [calling, setCalling] = useState<string | null>(null);

  const call = (num: string) => {
    setCalling(num);
    setTimeout(() => setCalling(null), 3000);
  };

  const pressKey = (k: string) => {
    if (k === "\u232b") {
      setDialNum((p) => p.slice(0, -1));
    } else if (dialNum.length < 15) {
      setDialNum((p) => p + k);
    }
  };

  return (
    <div className="screen-scroll relative z-10">
      <div className="px-5 py-5">
        <h1 className="font-orbitron font-black text-white uppercase tracking-wider text-lg mb-1">
          Emergency Numbers
        </h1>
        <p className="text-xs" style={{ color: "#7E8196" }}>
          India emergency helplines
        </p>
      </div>

      <div className="px-5 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {EMERGENCY_NUMBERS.map(({ num, label, icon, color, bg }) => (
            <div
              key={num}
              className="glass-card p-4"
              style={{ border: `1px solid ${color}30` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: bg }}
                >
                  {icon}
                </div>
              </div>
              <div
                className="font-orbitron font-black text-xl mb-0.5"
                style={{ color }}
              >
                {num}
              </div>
              <div className="text-xs mb-3" style={{ color: "#B7B9C9" }}>
                {label}
              </div>
              <button
                type="button"
                className="w-full py-2 rounded-xl text-xs font-semibold font-orbitron tracking-wider"
                style={{
                  background: bg,
                  border: `1px solid ${color}50`,
                  color,
                  cursor: "pointer",
                }}
                onClick={() => call(num)}
              >
                CALL
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mb-8">
        <div className="glass-card p-5">
          <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider mb-4">
            Custom Number
          </h3>
          <div className="neon-input text-center font-orbitron text-2xl tracking-widest mb-5 min-h-[52px] flex items-center justify-center">
            {dialNum || (
              <span style={{ color: "#7E8196", fontSize: "14px" }}>
                Enter number
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3 justify-items-center mb-4">
            {DIAL_KEYS.map((k) => (
              <button
                type="button"
                key={k}
                className="dial-btn"
                onClick={() => pressKey(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="dial-btn flex-1"
              style={{ borderRadius: "12px", width: "auto", height: "48px" }}
              onClick={() => pressKey("\u232b")}
            >
              &#x232B;
            </button>
            <button
              type="button"
              className="btn-red flex-1"
              style={{ height: "48px" }}
              disabled={!dialNum}
              onClick={() => dialNum && call(dialNum)}
            >
              CALL
            </button>
          </div>
        </div>
      </div>

      {calling && (
        <div className="calling-overlay">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
            style={{
              background: "rgba(255,43,77,0.15)",
              border: "2px solid #FF2B4D",
              boxShadow: "0 0 32px rgba(255,43,77,0.5)",
            }}
          >
            <span className="text-4xl">&#128222;</span>
          </div>
          <p className="font-orbitron font-black text-neon-red text-xl mb-2 animate-status">
            Calling {calling}...
          </p>
          <p style={{ color: "#7E8196" }} className="text-sm mb-8">
            Connecting to emergency services
          </p>
          <button
            type="button"
            className="btn-outline-red"
            style={{ width: "auto", padding: "12px 32px" }}
            onClick={() => setCalling(null)}
          >
            End Call
          </button>
        </div>
      )}

      <BottomNav active="dialpad" navigate={navigate} />
    </div>
  );
}
