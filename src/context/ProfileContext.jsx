import { createContext, useContext, useState } from "react";

/**
 * ProfileContext
 * Stores and exposes the current user's profile data globally.
 * Any component can read or update the profile without prop-drilling.
 *
 * Shape of the profile object:
 *  - firstName, lastName  : display name
 *  - email                : contact email
 *  - phone                : contact phone number
 *  - title                : job title shown in the sidebar and profile card
 *  - dept                 : department label
 *  - company, website     : organisation info
 *  - bio                  : short description
 *  - country, city, zip   : location fields
 *  - twitter, linkedin    : social media handles
 *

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
