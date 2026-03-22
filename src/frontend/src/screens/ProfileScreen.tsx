import { useEffect, useState } from "react";
import type { AppState } from "../App";
import BottomNav from "../components/BottomNav";

interface Contact {
  name: string;
  phone: string;
}

export default function ProfileScreen({ navigate, phone, actor }: AppState) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [notifications, setNotifications] = useState(true);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    actor
      ?.getContacts()
      .then((cs) => {
        setContacts(cs.map((c) => ({ name: c.name, phone: c.phoneNumber })));
      })
      .catch(() => {});
    actor
      ?.getSettings()
      .then((s) => {
        setNotifications(s.notificationEnabled);
      })
      .catch(() => {});
  }, [actor]);

  const addContact = async () => {
    if (!newName || !newPhone) return;
    try {
      await actor?.addEmergencyContact(newName, newPhone);
      setContacts((p) => [...p, { name: newName, phone: newPhone }]);
      setNewName("");
      setNewPhone("");
      setShowAdd(false);
    } catch (_) {}
  };

  const removeContact = async (contactPhone: string) => {
    try {
      await actor?.removeContact(contactPhone);
      setContacts((p) => p.filter((c) => c.phone !== contactPhone));
    } catch (_) {}
  };

  const toggleNotifications = async (val: boolean) => {
    setNotifications(val);
    try {
      await actor?.updateNotificationPreference(val);
    } catch (_) {}
  };

  const initials = phone ? phone.replace("+91", "").slice(0, 2) : "US";

  return (
    <div className="screen-scroll relative z-10">
      <div className="px-5 py-5">
        <h1 className="font-orbitron font-black text-white uppercase tracking-wider text-lg">
          Profile
        </h1>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
          style={{
            background: "linear-gradient(135deg, #8A3DFF, #4B1FA8)",
            border: "2px solid rgba(138,61,255,0.5)",
            boxShadow: "0 0 20px rgba(138,61,255,0.3)",
          }}
        >
          <span className="font-orbitron font-black text-2xl text-white">
            {initials}
          </span>
        </div>
        <p className="font-orbitron text-white font-bold">
          {phone || "Guest User"}
        </p>
        <p className="text-xs mt-1" style={{ color: "#22c55e" }}>
          &#9679; Verified
        </p>
      </div>

      <div className="px-5 mb-5">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">
              Emergency Contacts
            </h3>
            <span className="text-xs" style={{ color: "#7E8196" }}>
              {contacts.length}/3
            </span>
          </div>
          <div className="space-y-3">
            {contacts.map((c) => (
              <div
                key={c.phone}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: "rgba(138,61,255,0.08)",
                  border: "1px solid rgba(138,61,255,0.15)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg,#8A3DFF,#4B1FA8)",
                  }}
                >
                  <span className="text-xs font-bold text-white">
                    {c.name[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{c.name}</p>
                  <p className="text-xs" style={{ color: "#B7B9C9" }}>
                    {c.phone}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${c.name}`}
                  onClick={() => removeContact(c.phone)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#FF2B4D",
                    fontSize: "18px",
                  }}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
          {contacts.length < 3 && !showAdd && (
            <button
              type="button"
              className="mt-3 w-full py-3 rounded-xl text-sm font-semibold font-orbitron"
              style={{
                background: "transparent",
                border: "1px dashed rgba(138,61,255,0.4)",
                color: "#8A3DFF",
                cursor: "pointer",
              }}
              onClick={() => setShowAdd(true)}
            >
              + Add Contact
            </button>
          )}
          {showAdd && (
            <div className="mt-3 space-y-2">
              <input
                className="neon-input"
                placeholder="Contact name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input
                className="neon-input"
                placeholder="Phone number"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-purple"
                  style={{ padding: "10px" }}
                  onClick={addContact}
                >
                  Save
                </button>
                <button
                  type="button"
                  className="btn-outline-red"
                  style={{ padding: "10px" }}
                  onClick={() => setShowAdd(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="glass-card p-5">
          <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider mb-4">
            Preferences
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Notifications</p>
              <p className="text-xs" style={{ color: "#7E8196" }}>
                Emergency alerts and updates
              </p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => toggleNotifications(e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>
      </div>

      <div className="px-5 mb-5">
        <button
          type="button"
          className="glass-card p-5 w-full text-left"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => setShowPrivacy(!showPrivacy)}
        >
          <div className="flex items-center justify-between">
            <span className="font-orbitron text-sm font-bold text-white uppercase tracking-wider">
              Privacy Settings
            </span>
            <span style={{ color: "#8A3DFF", fontSize: "18px" }}>
              {showPrivacy ? "\u25b2" : "\u25bc"}
            </span>
          </div>
          {showPrivacy && (
            <div
              className="mt-4 space-y-2 text-xs"
              style={{ color: "#B7B9C9" }}
            >
              <p>
                <strong>Camera:</strong> Used only during active emergency
                sessions. Never recorded or stored.
              </p>
              <p>
                <strong>Location:</strong> Shared only with emergency services
                when SOS is activated.
              </p>
              <p>All data is encrypted on the Internet Computer blockchain.</p>
            </div>
          )}
        </button>
      </div>

      <div className="px-5 mb-5">
        <div className="glass-card p-5">
          <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider mb-2">
            About
          </h3>
          <p className="text-xs" style={{ color: "#B7B9C9" }}>
            SmartAid Vision v1.0
          </p>
          <p className="text-xs" style={{ color: "#7E8196" }}>
            Developed by TEAM VISION
          </p>
        </div>
      </div>

      <div className="px-5 mb-8">
        <button
          type="button"
          className="btn-outline-red"
          onClick={() => navigate("login")}
        >
          Logout
        </button>
      </div>

      <BottomNav active="profile" navigate={navigate} />
    </div>
  );
}
