/**
 * SettingsPage
 * The main settings hub containing 5 tabs: Profile, Security, Notifications,
 * Appearance, and Data.
 *
 * The Appearance tab controls the global Dark Mode and Accent Colour states
 * which are passed down directly from App.jsx's root component state.
 *
 * @param {object}   props.toast          - Global toast dispatcher
 * @param {boolean}  props.darkMode       - Current dark mode boolean state
 * @param {function} props.toggleDark     - Toggles the global dark/light DOM class
 * @param {string}   props.accentColor    - The currently active hex accent colour
 * @param {function} props.setAccentColor - Sets the global accent colour inline var
 */
import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
    User, Lock, Bell, Palette, Database,
    Save, Download, RefreshCw, Trash2, Eye, EyeOff,
    Camera, CheckCircle, Mail, Phone, Map,
} from "lucide-react";
import { useProfile } from "../context/ProfileContext";

/* ── Validation Schemas (same as ProfileFormPage) ────────────────── */
const personalSchema = Yup.object({
    firstName: Yup.string().required("First name is required").min(2, "Min 2 characters"),
    lastName: Yup.string().required("Last name is required").min(2, "Min 2 characters"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone is required"),
    bio: Yup.string().max(300, "Max 300 characters"),
});
const workSchema = Yup.object({
    title: Yup.string().required("Job title is required"),
    dept: Yup.string().required("Department is required"),
    company: Yup.string().required("Company is required"),
    website: Yup.string(),
});
const socialSchema = Yup.object({
    country: Yup.string().required("Country is required"),
    city: Yup.string().required("City is required"),
    zip: Yup.string().required("ZIP is required"),
    twitter: Yup.string(),
    linkedin: Yup.string(),
});
const fullSchema = personalSchema.concat(workSchema).concat(socialSchema);

/* ── Profile Form Tab (mirrors ProfileFormPage) ───────────────────── */
function ProfileFormTab({ toast }) {
    const { profile, setProfile, defaultProfile } = useProfile();
    const [formTab, setFormTab] = useState("personal");
    const [saved, setSaved] = useState(false);

    const FieldInput = ({ name, label, span = 1, type = "text" }) => (
        <div className={`field ${span === 2 ? "grid-span-2" : ""}`}>
            <label htmlFor={name} className="form-label">{label}</label>
            <Field name={name}>
                {({ field, meta }) => (
                    <>
                        <input {...field} type={type} id={name} className={`input ${meta.touched && meta.error ? "input--error" : ""}`} />
                        {meta.touched && meta.error && (
                            <span className="field-error">{meta.error}</span>
                        )}
                    </>
                )}
            </Field>
        </div>
    );

    const FieldTextarea = ({ name, label, rows = 3 }) => (
        <div className="form-input-group grid-span-2">
            <label htmlFor={name} className="form-label">{label}</label>
            <Field name={name}>
                {({ field, meta }) => (
                    <>
                        <textarea {...field} id={name} rows={rows} className={`input textarea ${meta.touched && meta.error ? "input--error" : ""}`} />
                        {meta.touched && meta.error && (
                            <span className="field-error">{meta.error}</span>
                        )}
                    </>
                )}
            </Field>
        </div>
    );

    return (
        <Formik
            initialValues={profile}
            enableReinitialize
            validationSchema={fullSchema}
            onSubmit={(values) => {
                setProfile(values);
                toast.add("Profile saved successfully");
                setSaved(true);
                setTimeout(() => setSaved(false), 2000);
            }}
        >
            {({ values, resetForm, dirty }) => (
                <Form>
                    <div className="settings-profile-head">Profile Information</div>

                    {/* Avatar + info sidebar + form side by side */}
                    <div className="settings-split">
                        {/* LEFT: Avatar card + completion */}
                        <div>
                            <div className="sidecard sidecard--center spacing-bottom-xl">
                                <div className="avatar-wrap">
                                    <div className="big-avatar">
                                        {values.firstName[0]}{values.lastName[0]}
                                    </div>
                                    <button type="button" className="avatar-cam-btn">
                                        <Camera size={11} color="var(--inv)" />
                                    </button>
                                </div>
                                <div className="profile-name">{values.firstName} {values.lastName}</div>
                                <div className="profile-title">{values.title}</div>
                                <div className="profile-dept">{values.dept}</div>
                                <div className="sidecard-divider">
                                    {[["Email", values.email, Mail], ["Phone", values.phone, Phone], ["City", values.city, Map]].map(([l, v, Icon]) => (
                                        <div key={l} className="mini-row">
                                            <Icon size={12} color="var(--muted)" />
                                            <div>
                                                <div className="mini-k">{l}</div>
                                                <div className="mini-v">{v}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="sidecard">
                                <div className="completion-head">Profile Completion</div>
                                {[["Personal Info", 100], ["Work Details", 80], ["Social Links", 60]].map(([l, v]) => (
                                    <div key={l} className="progress-row">
                                        <div className="progress-top">
                                            <span className="progress-label">{l}</span><span className="progress-val">{v}%</span>
                                        </div>
                                        <div className="progress-track">
                                            <div className={`progress-bar progress-bar--${v}`} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT: Tabbed form */}
                        <div className="sidecard overflow-hidden">
                            {/* Sub-tabs */}
                            <div className="subtabs">
                                {[["personal", "Personal Info"], ["work", "Work Details"], ["social", "Social & Location"]].map(([id, label]) => (
                                    <button key={id} type="button" onClick={() => setFormTab(id)} className={`subtab ${formTab === id ? "is-active" : ""}`}>{label}</button>
                                ))}
                            </div>
                            <div className="panel-body">
                                {formTab === "personal" && (
                                    <div className="form-grid">
                                        <FieldInput name="firstName" label="First Name" />
                                        <FieldInput name="lastName" label="Last Name" />
                                        <FieldInput name="email" label="Email" type="email" />
                                        <FieldInput name="phone" label="Phone" type="tel" />
                                        <FieldTextarea name="bio" label="Bio" />
                                    </div>
                                )}
                                {formTab === "work" && (
                                    <div className="form-grid">
                                        <FieldInput name="title" label="Job Title" />
                                        <FieldInput name="dept" label="Department" />
                                        <FieldInput name="company" label="Company" />
                                        <FieldInput name="website" label="Website" />
                                    </div>
                                )}
                                {formTab === "social" && (
                                    <div className="form-grid">
                                        <FieldInput name="country" label="Country" />
                                        <FieldInput name="city" label="City" />
                                        <FieldInput name="zip" label="ZIP Code" />
                                        <FieldInput name="twitter" label="Twitter" />
                                        <FieldInput name="linkedin" label="LinkedIn" span={2} />
                                    </div>
                                )}
                                <div className="actions-row">
                                    <button type="button" className="btn btn--muted" onClick={() => resetForm({ values: defaultProfile })}>
                                        <RefreshCw size={13} />Reset
                                    </button>
                                    <button type="submit" className={`btn btn--accent ${saved ? "is-saved" : ""} ${!dirty && !saved ? "is-disabled" : ""}`}>
                                        {saved ? <CheckCircle size={13} /> : <Save size={13} />}{saved ? "Saved!" : "Save Profile"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Form>
            )}
        </Formik>
    );
}

/* ── Main Settings Page ───────────────────────────────────────────── */
export default function SettingsPage({ toast, darkMode, toggleDark, accentColor, setAccentColor }) {
    const [password, setPassword] = useState({ current: "", next: "", confirm: "" });
    const [showPwd, setShowPwd] = useState(false);
    const [notifPrefs, setNotifPrefs] = useState({ email: true, push: true, weekly: false, security: true });
    const [tab, setTab] = useState("profile");
    const tabs = [[User, "profile", "Profile"], [Lock, "security", "Security"], [Bell, "notifs", "Notifications"], [Palette, "appearance", "Appearance"], [Database, "data", "Data"]];

    const ACCENT_COLORS = ["#4fc3f7", "#7c4dff", "#26a69a", "#ef5350", "#ffb74d", "#66bb6a"];

    const Toggle = ({ on, onToggle }) => (
        <div role="switch" aria-checked={on} tabIndex={0} onClick={onToggle} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle()} className={`toggle ${on ? "is-on" : ""}`}>
            <div className="toggle__knob" />
        </div>
    );

    return (
        <>
            <div className="page-header">
                <div className="section-title-gradient">SETTINGS</div>
                <div className="page-subtitle">Manage your account and preferences</div>
            </div>
            <div className="settings-layout">
                {/* Sidebar nav */}
                <div className="settings-nav">
                    {tabs.map(([Icon, id, label]) => (
                        <div key={id} onClick={() => setTab(id)} className={`settings-nav__item ${tab === id ? "is-active" : ""}`}>
                            <Icon size={15} /> {label}
                        </div>
                    ))}
                </div>

                {/* Content panel */}
                <div className="settings-panel">
                    {tab === "profile" && <ProfileFormTab toast={toast} />}

                    {tab === "security" && (
                        <div>
                            <div className="settings-profile-head">Change Password</div>
                            <div className="stack stack--max380">
                                {[["current", "Current"], ["next", "New"], ["confirm", "Confirm New"]].map(([f, l]) => (
                                    <div key={f} className="form-input-group gap-small">
                                        <label className="form-label">{l} Password</label>
                                        <div className="rel">
                                            <input type={showPwd ? "text" : "password"} value={password[f]} onChange={e => setPassword(p => ({ ...p, [f]: e.target.value }))} className="input input--pad-right-40" />
                                            <button type="button" onClick={() => setShowPwd(p => !p)} className="icon-btn" aria-label={showPwd ? "Hide password" : "Show password"}>
                                                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn--purple" onClick={() => { if (password.next !== password.confirm) { toast.add("Passwords don't match", "error"); return; } toast.add("Password updated"); setPassword({ current: "", next: "", confirm: "" }); }}><Lock size={14} />Update Password</button>
                        </div>
                    )}

                    {tab === "notifs" && (
                        <div>
                            <div className="settings-profile-head">Notification Preferences</div>
                            {[["email", "Email Notifications", "Receive updates via email"], ["push", "Push Notifications", "Browser push alerts"], ["weekly", "Weekly Summary", "Weekly digest every Monday"], ["security", "Security Alerts", "Login and security events"]].map(([f, title, desc]) => (
                                <div key={f} className="pref-row">
                                    <div><div className="pref-title">{title}</div><div className="pref-desc">{desc}</div></div>
                                    <Toggle on={notifPrefs[f]} onToggle={() => { setNotifPrefs(p => ({ ...p, [f]: !p[f] })); toast.add(`${title} ${notifPrefs[f] ? "disabled" : "enabled"}`); }} />
                                </div>
                            ))}
                        </div>
                    )}

                    {tab === "appearance" && (
                        <div>
                            <div className="settings-profile-head">Appearance</div>
                            <div className="pref-row">
                                <div><div className="pref-title">Dark Mode</div><div className="pref-desc">Toggle dark/light interface</div></div>
                                <Toggle on={darkMode} onToggle={toggleDark} />
                            </div>
                            <div className="spacing-top-large">
                                <div className="pref-title spacing-bottom-tiny">Accent Color</div>
                                <div className="pref-desc spacing-bottom-lg">Changes apply instantly across the entire dashboard</div>
                                <div className="swatches">
                                    {ACCENT_COLORS.map((color, idx) => (
                                        <div
                                            key={color}
                                            onClick={() => { setAccentColor(color); toast.add("Accent color updated"); }}
                                            className={`swatch swatch--c${idx} ${color === accentColor ? "is-active" : ""}`}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setAccentColor(color)}
                                            aria-label={`Set accent to ${color}`}
                                        />
                                    ))}
                                </div>
                                <div className="current-accent">
                                    <span className="pref-desc spacing-top-none">Current:</span>
                                    <div className="current-accent__dot" />
                                    <span className="current-accent__code">{accentColor}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === "data" && (
                        <div>
                            <div className="settings-profile-head">Data Management</div>
                            {[
                                { label: "Export All Data", desc: "Download full export as JSON.", action: () => toast.add("Export started"), Icon: Download, variant: "accent" },
                                { label: "Clear Cache", desc: "Reset cached data.", action: () => toast.add("Cache cleared"), Icon: RefreshCw, variant: "warn" },
                                { label: "Delete Account", desc: "Permanently delete account.", action: () => toast.add("Contact support", "error"), Icon: Trash2, variant: "danger" },
                            ].map(({ label, desc, action, Icon, variant }) => (
                                <div key={label} className="data-row">
                                    <div><div className="pref-title">{label}</div><div className="pref-desc">{desc}</div></div>
                                    <button className={`btn data-action data-action--${variant}`} onClick={action}><Icon size={14} />{label.split(" ")[0]}</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}