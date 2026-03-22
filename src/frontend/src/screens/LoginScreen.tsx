import { useRef, useState } from "react";
import type { AppState } from "../App";

export default function LoginScreen({ navigate, setPhone, actor }: AppState) {
  const [phoneNum, setPhoneNum] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const sendOTP = async () => {
    if (phoneNum.length < 10) {
      setError("Enter a valid 10-digit number");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await actor?.registerUser(`+91${phoneNum}`);
      await actor?.requestOTP(`+91${phoneNum}`);
    } catch (_) {}
    setLoading(false);
    setOtpSent(true);
  };

  const verifyOTP = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Enter all 6 digits");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await actor?.markUserVerified();
    } catch (_) {}
    setPhone(`+91${phoneNum}`);
    setLoading(false);
    navigate("permissions");
  };

  const handleOtpChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...otp];
    next[i] = v;
    setOtp(next);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0)
      otpRefs.current[i - 1]?.focus();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 relative z-10 animate-fade-in">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <svg
            aria-hidden="true"
            width="32"
            height="32"
            viewBox="0 0 96 96"
            fill="none"
            className="animate-glow-pulse"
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
          <h1 className="font-orbitron text-2xl font-black text-white tracking-wider uppercase">
            SmartAid Vision
          </h1>
        </div>
        <p style={{ color: "#7E8196" }} className="text-sm">
          Emergency Response System
        </p>
      </div>

      <div className="grad-border p-6 w-full max-w-sm">
        <h2 className="font-orbitron text-sm font-bold text-white uppercase tracking-widest mb-6 text-center">
          {otpSent ? "Enter OTP" : "Sign In"}
        </h2>

        {!otpSent ? (
          <>
            <label
              htmlFor="phone-input"
              className="block text-xs mb-2 tracking-widest uppercase"
              style={{ color: "#B7B9C9" }}
            >
              Phone Number
            </label>
            <div className="flex gap-2 mb-4">
              <div
                className="neon-input w-20 text-center text-sm flex items-center justify-center"
                style={{ paddingLeft: "8px", paddingRight: "8px" }}
              >
                &#127470;&#127475; +91
              </div>
              <input
                id="phone-input"
                className="neon-input flex-1"
                type="tel"
                maxLength={10}
                placeholder="9876543210"
                value={phoneNum}
                onChange={(e) => setPhoneNum(e.target.value.replace(/\D/g, ""))}
              />
            </div>
            {error && <p className="text-red-400 text-xs mb-3">{error}</p>}
            <button
              type="button"
              className="btn-red"
              onClick={sendOTP}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <p
              className="text-sm mb-4 text-center"
              style={{ color: "#B7B9C9" }}
            >
              OTP sent to +91{phoneNum}
            </p>
            <p
              className="block text-xs mb-3 tracking-widest uppercase"
              style={{ color: "#B7B9C9" }}
            >
              6-Digit OTP
            </p>
            <div className="flex gap-2 justify-center mb-4">
              {otp.map((d, i) => (
                <input
                  // biome-ignore lint/suspicious/noArrayIndexKey: OTP boxes are positional
                  key={i}
                  ref={(el) => {
                    otpRefs.current[i] = el;
                  }}
                  aria-label={`OTP digit ${i + 1}`}
                  className="otp-box"
                  type="tel"
                  maxLength={1}
                  value={d}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                />
              ))}
            </div>
            {error && <p className="text-red-400 text-xs mb-3">{error}</p>}
            <button
              type="button"
              className="btn-purple mb-3"
              onClick={verifyOTP}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>
            <button
              type="button"
              className="text-xs w-full text-center"
              style={{
                color: "#7E8196",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => setOtpSent(false)}
            >
              Change number
            </button>
          </>
        )}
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
