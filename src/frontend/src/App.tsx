import { useState } from "react";
import type { backendInterface } from "./backend";
import { useActor } from "./hooks/useActor";
import DialPadScreen from "./screens/DialPadScreen";
import EmergencyActiveScreen from "./screens/EmergencyActiveScreen";
import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import MapScreen from "./screens/MapScreen";
import PermissionsScreen from "./screens/PermissionsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SplashScreen from "./screens/SplashScreen";

export type Screen =
  | "splash"
  | "login"
  | "permissions"
  | "home"
  | "emergency"
  | "dialpad"
  | "map"
  | "profile";

export interface AppState {
  phone: string;
  screen: Screen;
  navigate: (s: Screen) => void;
  setPhone: (p: string) => void;
  actor: backendInterface | null;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [phone, setPhone] = useState("");
  const { actor } = useActor();

  const navigate = (s: Screen) => setScreen(s);

  const state: AppState = { phone, screen, navigate, setPhone, actor };

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen {...state} />;
      case "login":
        return <LoginScreen {...state} />;
      case "permissions":
        return <PermissionsScreen {...state} />;
      case "home":
        return <HomeScreen {...state} />;
      case "emergency":
        return <EmergencyActiveScreen {...state} />;
      case "dialpad":
        return <DialPadScreen {...state} />;
      case "map":
        return <MapScreen {...state} />;
      case "profile":
        return <ProfileScreen {...state} />;
      default:
        return <HomeScreen {...state} />;
    }
  };

  return <div className="app-shell scanline-bg">{renderScreen()}</div>;
}
