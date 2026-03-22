import type { Screen } from "../App";

interface Props {
  active: string;
  navigate: (s: Screen) => void;
}

const ITEMS: { id: Screen; label: string; icon: React.ReactNode }[] = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <polyline
          points="9 22 9 12 15 12 15 22"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "dialpad",
    label: "Dial Pad",
    icon: (
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="8" cy="5" r="1.5" fill="currentColor" />
        <circle cx="12" cy="5" r="1.5" fill="currentColor" />
        <circle cx="16" cy="5" r="1.5" fill="currentColor" />
        <circle cx="8" cy="9" r="1.5" fill="currentColor" />
        <circle cx="12" cy="9" r="1.5" fill="currentColor" />
        <circle cx="16" cy="9" r="1.5" fill="currentColor" />
        <circle cx="8" cy="13" r="1.5" fill="currentColor" />
        <circle cx="12" cy="13" r="1.5" fill="currentColor" />
        <circle cx="16" cy="13" r="1.5" fill="currentColor" />
        <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "map",
    label: "Map",
    icon: (
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
      >
        <polygon
          points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="8"
          y1="2"
          x2="8"
          y2="18"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="16"
          y1="6"
          x2="16"
          y2="22"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: (
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function BottomNav({ active, navigate }: Props) {
  return (
    <nav className="bottom-nav">
      <div className="flex">
        {ITEMS.map(({ id, label, icon }) => {
          const isActive = active === id;
          return (
            <button
              type="button"
              key={id}
              aria-label={label}
              className="flex-1 flex flex-col items-center justify-center py-3 gap-1"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: isActive ? "#8A3DFF" : "#7E8196",
                transition: "color 0.2s",
              }}
              onClick={() => navigate(id)}
            >
              <div
                style={{
                  filter: isActive ? "drop-shadow(0 0 6px #8A3DFF)" : "none",
                }}
              >
                {icon}
              </div>
              <span
                className="text-xs font-medium"
                style={{ fontSize: "10px" }}
              >
                {label}
              </span>
              {isActive && (
                <div
                  className="w-1 h-1 rounded-full"
                  style={{
                    background: "#8A3DFF",
                    boxShadow: "0 0 6px #8A3DFF",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
