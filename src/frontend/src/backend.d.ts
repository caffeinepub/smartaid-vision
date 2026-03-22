import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Location {
    latitude: string;
    longitude: string;
}
export interface EmergencyEvent {
    status: Variant_resolved_active_cancelled;
    timestamp: bigint;
    location: Location;
}
export interface EmergencyContact {
    name: string;
    phoneNumber: string;
}
export interface UserSettings {
    created: bigint;
    principal: Principal;
    locationPermission: boolean;
    notificationEnabled: boolean;
    cameraPermission: boolean;
}
export interface UserData {
    emergencyEvents: Array<EmergencyEvent>;
    emergencyContacts: Array<EmergencyContact>;
    settings: UserSettings;
    profile: UserProfile;
}
export interface UserProfile {
    principal: Principal;
    isVerified: boolean;
    phoneNumber?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_resolved_active_cancelled {
    resolved = "resolved",
    active = "active",
    cancelled = "cancelled"
}
export interface backendInterface {
    addEmergencyContact(name: string, phoneNumber: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContacts(): Promise<Array<EmergencyContact>>;
    getEmergencyHistory(): Promise<Array<EmergencyEvent>>;
    getSettings(): Promise<UserSettings>;
    getUserData(): Promise<UserData>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isCameraPermissionGranted(): Promise<boolean>;
    isLocationPermissionGranted(): Promise<boolean>;
    isPhoneNumberRegistered(phoneNumber: string): Promise<boolean>;
    isVerified(): Promise<boolean>;
    logEmergencyEvent(lat: string, lng: string): Promise<bigint>;
    markUserVerified(): Promise<void>;
    registerUser(phoneNumber: string): Promise<void>;
    removeContact(phoneNumber: string): Promise<void>;
    requestOTP(phoneNumber: string): Promise<bigint>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateCameraPermission(granted: boolean): Promise<void>;
    updateContact(name: string, phoneNumber: string): Promise<void>;
    updateEmergencyStatus(timestamp: bigint, status: Variant_resolved_active_cancelled): Promise<void>;
    updateLocationPermission(granted: boolean): Promise<void>;
    updateNotificationPreference(enabled: boolean): Promise<void>;
    verifyOTP(phoneNumber: string, code: bigint): Promise<boolean>;
}
