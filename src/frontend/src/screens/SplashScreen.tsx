import { useEffect } from "react";
import type { AppState } from "../App";

export default function SplashScreen({ navigate }: AppState) {
  useEffect(() => {
    const t = setTimeout(() => navigate("login"), 2500);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh relative z-10 px-8 animate-fade-in">
      <div className="mb-8 animate-glow-pulse">
        <svg
          aria-label="SmartAid Vision Eye Logo"
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>SmartAid Vision Eye Logo</title>
          <ellipse
            cx="48"
            cy="48"
            rx="44"
            ry="28"
            stroke="#8A3DFF"
            strokeWidth="2.5"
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
          <ellipse
            cx="48"
            cy="48"
            rx="44"
            ry="28"
            stroke="#FF2B4D"
            strokeWidth="0.5"
            opacity="0.4"
          />
        </svg>
      </div>

      <h1 className="font-orbitron text-3xl font-black text-white tracking-widest uppercase mb-3 text-center">
        SmartAid Vision
      </h1>

      <p className="text-neon-purple font-orbitron text-sm tracking-widest uppercase mb-2">
        Powered by AI Vision
      </p>

      <div className="mt-12 w-48 h-0.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #8A3DFF, #FF2B4D)",
            animation: "fadeIn 2.5s linear forwards",
            width: "100%",
            transformOrigin: "left",
          }}
        />
      </div>

      <p
        className="absolute bottom-8 text-xs tracking-widest"
        style={{ color: "#7E8196" }}
      >
        Developed by TEAM VISION
      </p>
    </div>
  );
}
