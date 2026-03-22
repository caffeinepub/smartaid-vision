# SmartAid Vision

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Full 8-screen mobile-first emergency assistance app
- Splash screen with glowing eye logo, auto-transition to Login (2-3s)
- Login screen with India +91 phone number input, OTP send/verify flow (simulated)
- Permissions screen for Camera and GPS (simulated grant)
- Home screen with pulsing emergency button, quick action cards, status bar, bottom nav
- Emergency Active screen with live camera simulation, GPS coordinates, pulsing status
- Emergency Dial Pad screen with India emergency numbers grid + custom dial pad
- Map screen with simulated dark map, nearby services (hospitals, police, fire), filter tabs
- Profile/Settings screen with contacts management, preferences, about info
- Bottom navigation bar (Home, Dial Pad, Map, Profile) on main screens
- State-based navigation: Splash → Login → Permissions → Home flow
- Backend: store user phone + OTP session, emergency contacts per user, emergency event log, settings

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Backend (Motoko): user phone/OTP session storage, emergency contacts CRUD, emergency event log, settings storage
2. Frontend screens: Splash, Login, Permissions, Home, EmergencyActive, DialPad, Map, Profile
3. State-based navigation between all screens
4. Bottom nav bar on Home, DialPad, Map, Profile screens
5. Futuristic black/purple/red/yellow neon theme with glowing/pulsing animations
6. Branding: 'Developed by TEAM VISION' on Splash, Home footer, Login footer
