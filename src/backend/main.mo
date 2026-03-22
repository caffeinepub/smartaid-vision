import Time "mo:core/Time";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat32 "mo:core/Nat32";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // -= Types =-
  module Location {
    public func compare(location1 : Location, location2 : Location) : Order.Order {
      switch (Text.compare(location1.latitude, location2.latitude)) {
        case (#equal) { Text.compare(location1.longitude, location2.longitude) };
        case (order) { order };
      };
    };
  };

  type Location = {
    latitude : Text;
    longitude : Text;
  };

  module EmergencyContact {
    public func compare(contact1 : EmergencyContact, contact2 : EmergencyContact) : Order.Order {
      switch (Text.compare(contact1.name, contact2.name)) {
        case (#equal) { Text.compare(contact1.phoneNumber, contact2.phoneNumber) };
        case (order) { order };
      };
    };
  };

  type EmergencyContact = {
    name : Text;
    phoneNumber : Text; // India +91 format
  };

  module EmergencyEvent {
    public func compare(event1 : EmergencyEvent, event2 : EmergencyEvent) : Order.Order {
      Int.compare(event1.timestamp, event2.timestamp);
    };
  };

  type EmergencyEvent = {
    timestamp : Int;
    location : Location;
    status : {
      #active;
      #cancelled;
      #resolved;
    };
  };

  type OTPDetails = {
    phoneNumber : Text;
    code : Nat;
    expiry : Int;
  };

  public type UserProfile = {
    principal : Principal;
    phoneNumber : ?Text; // Optional phone number
    isVerified : Bool;
  };

  module UserSettings {
    public func compare(userSettings1 : UserSettings, userSettings2 : UserSettings) : Order.Order {
      switch (Text.compare(userSettings1.principal.toText(), userSettings2.principal.toText())) {
        case (#equal) { Int.compare(userSettings1.created, userSettings2.created) };
        case (order) { order };
      };
    };
  };

  type UserSettings = {
    principal : Principal;
    notificationEnabled : Bool;
    cameraPermission : Bool;
    locationPermission : Bool;
    created : Int;
  };

  module UserData {
    public func compare(userData1 : UserData, userData2 : UserData) : Order.Order {
      Text.compare(userData1.profile.principal.toText(), userData2.profile.principal.toText());
    };
  };

  type UserData = {
    profile : UserProfile;
    emergencyContacts : [EmergencyContact];
    emergencyEvents : [EmergencyEvent];
    settings : UserSettings;
  };

  // -= State =-
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  let users = Map.empty<Principal, UserData>();
  let otps = Map.empty<Text, OTPDetails>();

  // -= Required Profile Management Functions =-
  
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    switch (users.get(caller)) {
      case (null) { null };
      case (?userData) { ?userData.profile };
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (users.get(user)) {
      case (null) { null };
      case (?userData) { ?userData.profile };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    
    // Ensure the profile principal matches the caller
    if (profile.principal != caller) {
      Runtime.trap("Unauthorized: Cannot save profile for another user");
    };

    switch (users.get(caller)) {
      case (null) {
        // Create new user data if it doesn't exist
        let userSettings : UserSettings = {
          principal = caller;
          notificationEnabled = true;
          cameraPermission = false;
          locationPermission = false;
          created = Time.now();
        };
        let userData : UserData = {
          profile = profile;
          emergencyContacts = [];
          emergencyEvents = [];
          settings = userSettings;
        };
        users.add(caller, userData);
      };
      case (?existingUser) {
        users.add(caller, { existingUser with profile = profile });
      };
    };
  };

  // -= OTP Logic (Guest Access - No Authorization Required) =-
  public shared ({ caller }) func requestOTP(phoneNumber : Text) : async Nat {
    let now = Time.now();
    let code : Nat = (now % 1000000).toNat(); // Deterministic 6-digit code to match repeated requests

    let otpDetails : OTPDetails = {
      phoneNumber;
      code;
      expiry = now + 300_000_000_000; // 5 minutes
    };

    otps.add(phoneNumber, otpDetails);
    code;
  };

  public shared ({ caller }) func verifyOTP(phoneNumber : Text, code : Nat) : async Bool {
    let now = Time.now();
    switch (otps.get(phoneNumber)) {
      case (null) { false };
      case (?otpDetails) {
        if (otpDetails.code == code and otpDetails.expiry > now) {
          otps.remove(phoneNumber);
          true;
        } else { false };
      };
    };
  };

  // -= User Management =-

  public shared ({ caller }) func getUserData() : async UserData {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access user data");
    };
    switch (users.get(caller)) {
      case (null) {
        Runtime.trap("User data does not exist yet. Please create a new user first.")
      };
      case (?userData) { userData };
    };
  };

  public shared ({ caller }) func registerUser(phoneNumber : Text) : async () {
    // No authorization check - guests can register
    let userProfile : UserProfile = {
      principal = caller;
      phoneNumber = ?phoneNumber;
      isVerified = false;
    };

    let userSettings : UserSettings = {
      principal = caller;
      notificationEnabled = true;
      cameraPermission = false;
      locationPermission = false;
      created = Time.now();
    };

    // Check if user is already registered to convert
    switch (users.get(caller)) {
      case (null) {
        let userData : UserData = {
          profile = userProfile;
          emergencyContacts = [];
          emergencyEvents = [];
          settings = userSettings;
        };
        users.add(caller, userData);
      };
      case (?existingUser) {
        let newUser : UserData = {
          profile = userProfile;
          emergencyContacts = existingUser.emergencyContacts;
          emergencyEvents = existingUser.emergencyEvents;
          settings = userSettings;
        };
        users.add(caller, newUser);
      };
    };
  };

  public shared ({ caller }) func markUserVerified() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark themselves as verified");
    };
    let userData = getUserDataInternal(caller);
    let updatedProfile = {
      principal = caller;
      phoneNumber = userData.profile.phoneNumber;
      isVerified = true;
    };

    users.add(caller, { userData with profile = updatedProfile });
  };

  public query ({ caller }) func isVerified() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check verification status");
    };
    getUserDataInternal(caller).profile.isVerified;
  };

  public query ({ caller }) func isPhoneNumberRegistered(phoneNumber : Text) : async Bool {
    // No authorization check - anyone can check if a phone number is registered
    users.values().toList<UserData>().any(func(user) { user.profile.phoneNumber == ?phoneNumber });
  };

  public query ({ caller }) func getSettings() : async UserSettings {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access settings");
    };
    getUserDataInternal(caller).settings;
  };

  public shared ({ caller }) func updateNotificationPreference(enabled : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update notification preferences");
    };
    let currentUserData = getUserDataInternal(caller);
    let currentSettings = currentUserData.settings;
    let newSettings = {
      principal = caller;
      notificationEnabled = enabled;
      cameraPermission = currentSettings.cameraPermission;
      locationPermission = currentSettings.locationPermission;
      created = currentSettings.created;
    };

    users.add(caller, { currentUserData with settings = newSettings });
  };

  public shared ({ caller }) func updateCameraPermission(granted : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update camera permissions");
    };
    let currentUserData = getUserDataInternal(caller);
    let currentSettings = currentUserData.settings;
    let newSettings = {
      principal = caller;
      notificationEnabled = currentSettings.notificationEnabled;
      cameraPermission = granted;
      locationPermission = currentSettings.locationPermission;
      created = currentSettings.created;
    };

    users.add(caller, { currentUserData with settings = newSettings });
  };

  public shared ({ caller }) func updateLocationPermission(granted : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update location permissions");
    };
    let currentUserData = getUserDataInternal(caller);
    let currentSettings = currentUserData.settings;
    let newSettings = {
      principal = caller;
      notificationEnabled = currentSettings.notificationEnabled;
      cameraPermission = currentSettings.cameraPermission;
      locationPermission = granted;
      created = currentSettings.created;
    };
    users.add(caller, { currentUserData with settings = newSettings });
  };

  public query ({ caller }) func isCameraPermissionGranted() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check camera permissions");
    };
    getUserDataInternal(caller).settings.cameraPermission;
  };

  public query ({ caller }) func isLocationPermissionGranted() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check location permissions");
    };
    getUserDataInternal(caller).settings.locationPermission;
  };

  // -= Emergency Contacts =-
  public shared ({ caller }) func addEmergencyContact(name : Text, phoneNumber : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add emergency contacts");
    };
    let currentUserData = getUserDataInternal(caller);

    if (currentUserData.emergencyContacts.size() >= 3) {
      Runtime.trap("You can only save up to 3 emergency contacts.")
    };

    let newContact : EmergencyContact = {
      name;
      phoneNumber;
    };

    let contactList = List.empty<EmergencyContact>();
    contactList.add(newContact);
    currentUserData.emergencyContacts.forEach(func(contact) { contactList.add(contact) });
    users.add(
      caller,
      { currentUserData with emergencyContacts = contactList.toArray() },
    );
  };

  public shared ({ caller }) func removeContact(phoneNumber : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove emergency contacts");
    };
    let userData = getUserDataInternal(caller);
    let filteredContacts = userData.emergencyContacts.filter(
      func(contact) { contact.phoneNumber != phoneNumber }
    );
    users.add(caller, { userData with emergencyContacts = filteredContacts });
  };

  public shared ({ caller }) func updateContact(name : Text, phoneNumber : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update emergency contacts");
    };
    let userData = getUserDataInternal(caller);
    let updatedContacts = userData.emergencyContacts.map(
      func(contact) {
        if (contact.phoneNumber == phoneNumber) {
          {
            name;
            phoneNumber;
          };
        } else { contact };
      }
    );
    users.add(caller, { userData with emergencyContacts = updatedContacts });
  };

  public query ({ caller }) func getContacts() : async [EmergencyContact] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view emergency contacts");
    };
    let userData = getUserDataInternal(caller);
    userData.emergencyContacts.sort();
  };

  // -= Emergency Events =-
  public shared ({ caller }) func logEmergencyEvent(lat : Text, lng : Text) : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log emergency events");
    };
    let event = {
      timestamp = Time.now();
      location = {
        latitude = lat;
        longitude = lng;
      };
      status = #active;
    };

    let userData = getUserDataInternal(caller);
    let eventList = List.empty<EmergencyEvent>();
    eventList.add(event);
    userData.emergencyEvents.forEach(func(ev) { eventList.add(ev) });
    users.add(
      caller,
      { userData with emergencyEvents = eventList.toArray() },
    );
    event.timestamp;
  };

  public shared ({ caller }) func updateEmergencyStatus(timestamp : Int, status : { #active; #cancelled; #resolved }) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update emergency status");
    };
    let userData = getUserDataInternal(caller);
    let updatedEvents = userData.emergencyEvents.map(
      func(ev) {
        if (ev.timestamp == timestamp) {
          {
            timestamp = ev.timestamp;
            location = ev.location;
            status;
          };
        } else { ev };
      }
    );
    users.add(caller, { userData with emergencyEvents = updatedEvents });
  };

  public query ({ caller }) func getEmergencyHistory() : async [EmergencyEvent] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view emergency history");
    };
    let userData = getUserDataInternal(caller);
    userData.emergencyEvents.sort();
  };

  // -= Utilities =-
  func getUserDataInternal(id : Principal) : UserData {
    switch (users.get(id)) {
      case (null) { Runtime.trap("User not found") };
      case (?userData) { userData };
    };
  };
};
