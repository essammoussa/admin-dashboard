import { createContext, useContext, useState } from "react";

/** Default profile values loaded before the user saves any changes */
const defaultProfile = {
    firstName: "Essam",
    lastName: "Moussa",
    email: "essam@admin.com",
    phone: "+01025343475",
    title: "VP Fancy Admin",
    dept: "Executive",
    company: "Admin Corp",
    website: "admin.com",
    bio: "Senior admin managing all platform operations and team coordination.",
    country: "Egypt",
    city: "Alex",
    zip: "10001",
    twitter: "@essammoussa",
    linkedin: "linkedin.com/in/essammoussa",
};

const ProfileCtx = createContext(null);

/**
 * ProfileProvider
 * Wrap the app with this provider so all children can access the profile.
 * Also exposes `defaultProfile` so the form can reset to defaults.
 */
export function ProfileProvider({ children }) {
    const [profile, setProfile] = useState(defaultProfile);
    return (
        <ProfileCtx.Provider value={{ profile, setProfile, defaultProfile }}>
            {children}
        </ProfileCtx.Provider>
    );
}

/** Custom hook — returns { profile, setProfile, defaultProfile } */
export function useProfile() {
    return useContext(ProfileCtx);
}
