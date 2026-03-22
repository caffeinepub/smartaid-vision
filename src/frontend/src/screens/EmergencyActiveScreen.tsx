import { useEffect, useState } from "react";
import type { AppState } from "../App";
import { Variant_resolved_active_cancelled } from "../backend";

function randomCoord(base: number, spread: number) {
  return (base + (Math.random() - 0.5) * spread).toFixed(6);
}

export default function EmergencyActiveScreen({ navigate, actor }: AppState) {
  const [lat, setLat] = useState("28.613900");
  const [lng, setLng] = useState("77.209000");
  const [showConfirm, setShowConfirm] = useState(false);
  const [eventId, setEventId] = useState<bigint | null>(null);

  useEffect(() => {
    actor
      ?.logEmergencyEvent("28.613900", "77.209000")
      .then((id) => setEventId(id))
      .catch(() => {});
    const t = setInterval(() => {
      setLat(randomCoord(28.6139, 0.002));
      setLng(randomCoord(77.209, 0.002));
    }, 2000);
    return () => clearInterval(t);
  }, [actor]);

  const cancelEmergency = async () => {
    if (eventId !== null) {
      try {
        await actor?.updateEmergencyStatus(
          eventId,
          Variant_resolved_active_cancelled.cancelled,
        );
      } catch (_) {}
    }
    navigate("home");
  };

  return (
    <div
      className="min-h-dvh relative z-10 flex flex-col animate-fade-in"
      style={{ background: "linear-gradient(180deg, #1a0008 0%, #05040A 40%)" }}
    >
      <div
        className="py-4 px-5 flex items-center justify-center gap-3"
        style={{
          background: "rgba(255,43,77,0.15)",
          borderBottom: "1px solid rgba(255,43,77,0.4)",
        }}
      >
        <div className="w-3 h-3 rounded-full bg-red-500 animate-blink" />
        <span className="font-orbitron font-black text-neon-red tracking-widest uppercase animate-status">
          EMERGENCY ACTIVATED
        </span>
        <div className="w-3 h-3 rounded-full bg-red-500 animate-blink" />
      </div>

      <div className="flex-1 px-5 py-4 overflow-y-auto space-y-4">
        <div className="cam-feed animate-red-glow" style={{ height: "200px" }}>
          <div className="cam-noise" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <svg
                aria-hidden="true"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                className="mx-auto mb-2 opacity-30"
              >
                <path d="M23 7l-7 5 7 5V7z" stroke="#FF2B4D" strokeWidth="2" />
                <rect
                  x="1"
                  y="5"
                  width="15"
                  height="14"
                  rx="2"
                  stroke="#FF2B4D"
                  strokeWidth="2"
                />
              </svg>
              <p className="text-xs" style={{ color: "#7E8196" }}>
                Streaming to emergency services
              </p>
            </div>
          </div>
          <div
            className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded"
            style={{ background: "rgba(255,43,77,0.9)" }}
          >
            <span className="w-2 h-2 rounded-full bg-white animate-blink" />
            <span className="font-orbitron text-xs font-bold text-white">
              LIVE
            </span>
          </div>
          <div className="absolute bottom-3 right-3">
            <div
              className="w-8 h-8 rounded-full border-2 border-red-500 animate-blink"
              style={{ boxShadow: "0 0 12px rgba(255,43,77,0.5)" }}
            />
          </div>
        </div>

        <div className="glass-card-red p-4">
          <div className="flex items-center gap-2 mb-3">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                stroke="#FF2B4D"
                strokeWidth="2"
              />
              <circle cx="12" cy="9" r="2.5" stroke="#FF2B4D" strokeWidth="2" />
            </svg>
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "#FF2B4D" }}
            >
              Live Location
            </span>
          </div>
          <div className="font-orbitron text-sm" style={{ color: "#F2F3FF" }}>
            <div>
              Lat: <span className="text-neon-red">{lat}&deg;N</span>
            </div>
            <div>
              Lng: <span className="text-neon-red">{lng}&deg;E</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full border-2 border-purple-400 animate-spin"
              style={{ borderTopColor: "transparent" }}
            />
            <span
              className="text-sm animate-status"
              style={{ color: "#B7B9C9" }}
            >
              Sending location to emergency services...
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full animate-green-pulse" />
            <span className="font-semibold text-green-400 text-sm animate-status">
              Help is on the way
            </span>
          </div>
        </div>

        <div
          className="p-4 rounded-2xl"
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.3)",
          }}
        >
          <div className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M20 6L9 17l-5-5"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm font-medium text-green-400">
              Alert sent to emergency contacts
            </span>
          </div>
        </div>

        <button
          type="button"
          className="btn-outline-red"
          onClick={() => setShowConfirm(true)}
        >
          Cancel Emergency
        </button>
      </div>

      {showConfirm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            background: "rgba(5,4,10,0.8)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div className="glass-card-red p-6 mx-6 w-full max-w-sm">
            <h3 className="font-orbitron font-bold text-white text-center mb-2">
              Cancel Emergency?
            </h3>
            <p
              className="text-sm text-center mb-6"
              style={{ color: "#B7B9C9" }}
            >
              Emergency services will be notified that the alert is cancelled.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 btn-outline-red"
                onClick={cancelEmergency}
              >
                Confirm
              </button>
              <button
                type="button"
                className="flex-1 btn-purple"
                onClick={() => setShowConfirm(false)}
              >
                Keep Active
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
