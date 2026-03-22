import { useState } from "react";
import type { AppState } from "../App";

export default function PermissionsScreen({ navigate, actor }: AppState) {
  const [cameraGranted, setCameraGranted] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);

  const allowCamera = async () => {
    try {
      await actor?.updateCameraPermission(true);
    } catch (_) {}
    setCameraGranted(true);
  };

  const allowLocation = async () => {
    try {
      await actor?.updateLocationPermission(true);
    } catch (_) {}
    setLocationGranted(true);
  };

  const canContinue = cameraGranted && locationGranted;

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 relative z-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="font-orbitron text-xl font-black text-white uppercase tracking-wider mb-2">
          Permissions Required
        </h1>
        <p className="text-sm" style={{ color: "#B7B9C9" }}>
          SmartAid Vision needs these permissions for your safety
        </p>
      </div>

      <div
        className={`glass-card p-5 mb-4 transition-all ${cameraGranted ? "border-green-500/40" : ""}`}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(138,61,255,0.15)",
              border: "1px solid rgba(138,61,255,0.3)",
            }}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M23 7l-7 5 7 5V7z"
                stroke="#8A3DFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <rect
                x="1"
                y="5"
                width="15"
                height="14"
                rx="2"
                stroke="#8A3DFF"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">Camera Access</h3>
            <p className="text-xs" style={{ color: "#B7B9C9" }}>
              Used only during emergencies to stream live video to emergency
              services
            </p>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          {cameraGranted ? (
            <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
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
              Granted
            </div>
          ) : (
            <button
              type="button"
              className="btn-purple"
              style={{ width: "auto", padding: "8px 24px", fontSize: "14px" }}
              onClick={allowCamera}
            >
              Allow
            </button>
          )}
        </div>
      </div>

      <div
        className={`glass-card p-5 mb-8 transition-all ${locationGranted ? "border-green-500/40" : ""}`}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(255,43,77,0.12)",
              border: "1px solid rgba(255,43,77,0.3)",
            }}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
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
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">Location Access</h3>
            <p className="text-xs" style={{ color: "#B7B9C9" }}>
              Tracks your real-time location to alert emergency services
              instantly
            </p>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          {locationGranted ? (
            <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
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
              Granted
            </div>
          ) : (
            <button
              type="button"
              className="btn-red"
              style={{ width: "auto", padding: "8px 24px", fontSize: "14px" }}
              onClick={allowLocation}
            >
              Allow
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        className="btn-purple"
        disabled={!canContinue}
        onClick={() => navigate("home")}
      >
        Continue
      </button>
    </div>
  );
}
