/**
 * ProfileFormPage
 * A comprehensive profile editing form using Formik and Yup for validation.
 * Features a split layout with a static preview card on the left and
 * tabbed form sections on the right. Form state syncs with global ProfileContext.
 *
 * @param {object} props.toast - Global toast dispatcher
 */
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Mail, Phone, Map, Camera, Save, RefreshCw, CheckCircle } from "lucide-react";
import { useThemeStyles } from "../hooks/useThemeStyles";
import { useProfile } from "../context/ProfileContext";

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

export default function ProfileFormPage({ toast }) {
    const { T } = useThemeStyles();
    const { profile, setProfile, defaultProfile } = useProfile();
    const [tab, setTab] = useState("personal");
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
            {({ values, resetForm, errors, touched, isValid, dirty }) => (
                <Form>
                    <div className="page-header">
                        <div className="section-title-gradient">PROFILE FORM</div>
                        <div className="page-subtitle">Manage your personal information</div>
                    </div>
                    <div className="settings-split profile-layout">
                        {/* --- LEFT SIDEBAR CARD --- */}
                        <div>
                            <div className="sidecard sidecard--center spacing-bottom-xl">
                                <div className="avatar-wrap spacing-bottom-xxl">
                                    <div className="big-avatar avatar--lg">
                                        {values.firstName[0]}{values.lastName[0]}
                                    </div>
                                    <button type="button" className="avatar-cam-btn avatar-cam-btn--lg"><Camera size={13} color="var(--inv)" /></button>
                                </div>
                                <div className="profile-name text-xl">{values.firstName} {values.lastName}</div>
                                <div className="profile-title text-base">{values.title}</div>
                                <div className="profile-dept text-small">{values.dept}</div>
                                <div className="sidecard-divider">
                                    {[["Email", values.email, Mail], ["Phone", values.phone, Phone], ["City", values.city, Map]].map(([l, v, Icon]) => (
                                        <div key={l} className="mini-row spacing-bottom-lg">
                                            <Icon size={14} color="var(--muted)" />
                                            <div><div className="mini-k">{l}</div><div className="mini-v text-small">{v}</div></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="sidecard">
                                <div className="completion-head text-base">Profile Completion</div>
                                {[["Personal Info", 100], ["Work Details", 80], ["Social Links", 60]].map(([l, v]) => (
                                    <div key={l} className="progress-row">
                                        <div className="progress-top text-small">
                                            <span className="progress-label">{l}</span><span className="progress-val">{v}%</span>
                                        </div>
                                        <div className="progress-track"><div className={`progress-bar progress-bar--${v}`} /></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* --- RIGHT FORM CARD --- */}
                        <div className="sidecard overflow-hidden">
                            <div className="subtabs">
                                {[["personal", "Personal Info"], ["work", "Work Details"], ["social", "Social & Location"]].map(([id, label]) => (
                                    <button key={id} type="button" onClick={() => setTab(id)} className={`subtab ${tab === id ? "is-active" : ""}`}>{label}</button>
                                ))}
                            </div>
                            <div className="panel-body">
                                {tab === "personal" && (
                                    <div className="form-grid form-grid--profile">
                                        <FieldInput name="firstName" label="First Name" />
                                        <FieldInput name="lastName" label="Last Name" />
                                        <FieldInput name="email" label="Email" type="email" />
                                        <FieldInput name="phone" label="Phone" type="tel" />
                                        <FieldTextarea name="bio" label="Bio" />
                                    </div>
                                )}
                                {tab === "work" && (
                                    <div className="form-grid form-grid--profile">
                                        <FieldInput name="title" label="Job Title" />
                                        <FieldInput name="dept" label="Department" />
                                        <FieldInput name="company" label="Company" />
                                        <FieldInput name="website" label="Website" />
                                    </div>
                                )}
                                {tab === "social" && (
                                    <div className="form-grid form-grid--profile">
                                        <FieldInput name="country" label="Country" />
                                        <FieldInput name="city" label="City" />
                                        <FieldInput name="zip" label="ZIP Code" />
                                        <FieldInput name="twitter" label="Twitter" />
                                        <FieldInput name="linkedin" label="LinkedIn" span={2} />
                                    </div>
                                )}
                                <div className="actions-row spacing-top-xl">
                                    <button type="button" className="btn btn--muted" onClick={() => resetForm({ values: defaultProfile })}><RefreshCw size={14} />Reset</button>
                                    <button type="submit" className={`btn btn--accent ${saved ? "is-saved" : ""} ${!dirty && !saved ? "is-disabled" : ""}`}>
                                        {saved ? <CheckCircle size={14} /> : <Save size={14} />}{saved ? "Saved!" : "Save Profile"}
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
