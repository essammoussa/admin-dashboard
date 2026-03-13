/**
 * ManageTeamPage
 * Displays a searchable, filterable grid of team members with add/edit/delete capabilities.
 *
 * State:
 *  - team: Array of member objects
 *  - search: text input for filtering by name/email/role
 *  - filterDept: current department filter
 *  - form: temporary state for the Add/Edit modal
 *
 * @param {object} props.toast - The toast notification context
 */
import { useState } from "react";
import { Users, Plus, Pencil, Trash2, X, Check, CheckCircle, Star, Shield, Search } from "lucide-react";
import { useThemeStyles } from "../hooks/useThemeStyles";
import { INIT_TEAM, EMPTY_MEMBER } from "../data/dashboardData";
import Avatar from "../components/shared/Avatar";
import Modal from "../components/shared/Modal";

export default function ManageTeamPage({ toast, setNotifs }) {
    const { T } = useThemeStyles();
    const [team, setTeam] = useState(INIT_TEAM);
    const [search, setSearch] = useState("");
    const [filterDept, setFilterDept] = useState("All");
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY_MEMBER);
    const [editId, setEditId] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const depts = ["All", ...[...new Set(team.map(m => m.dept))]];
    const filtered = team.filter(m => [m.name, m.email, m.role, m.dept].join(" ").toLowerCase().includes(search.toLowerCase()) && (filterDept === "All" || m.dept === filterDept));
    const saveMember = () => {
        if (!form.name.trim() || !form.email.trim()) { toast.add("Name and email required", "error"); return; }
        if (!editId) {
            setTeam(p => [...p, { ...form, id: Date.now() }]);
            toast.add("Team member added", "success");
            if (setNotifs) {
                setNotifs(p => [{ id: Date.now(), type: "success", title: "New Team Member", body: `${form.name} joined the team.`, time: "just now", read: false }, ...p]);
            }
        }
        else { setTeam(p => p.map(m => m.id === editId ? { ...m, ...form } : m)); toast.add("Member updated", "success"); }
        setModal(null);
    };
    const stats2 = [
        { label: "Total Members", value: team.length, icon: Users, variant: "accent" },
        { label: "Active", value: team.filter(m => m.status === "active").length, icon: CheckCircle, variant: "success" },
        { label: "Managers", value: team.filter(m => m.level === "manager").length, icon: Star, variant: "warning" },
        { label: "Admins", value: team.filter(m => m.level === "admin").length, icon: Shield, variant: "danger" },
    ];
    return (
        <>
            <div className="page-header page-header--row">
                <div>
                    <div className="section-title-gradient">MANAGE TEAM</div>
                    <div className="page-subtitle">Manage your team members and roles</div>
                </div>
                <div className="page-actions">
                    <button className="btn btn--primary" onClick={() => { setForm(EMPTY_MEMBER); setEditId(null); setModal("form"); }}>
                        <Plus size={15} />
                        Add Member
                    </button>
                </div>
            </div>
            <div className="dash-grid-4 dash-grid-4--tight">
                {stats2.map((s, i) => {
                    const Icon = s.icon; return (
                        <div
                            key={i}
                            className={`dash-card team-stat team-stat--${s.variant}`}
                        >
                            <div className="team-stat__icon"><Icon size={20} /></div>
                            <div>
                                <div className="team-stat__value">{s.value}</div>
                                <div className="team-stat__label">{s.label}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="filter-row">
                <div className="searchbar">
                    <Search size={14} color="var(--muted)" />
                    <input className="input input--plain searchbar__input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members..." />
                    {search && <button className="btn btn--icon-tight" onClick={() => setSearch("")}><X size={14} /></button>}
                </div>
                <div className="filter-buttons">
                    {depts.map(d => (
                        <button
                            key={d}
                            onClick={() => setFilterDept(d)}
                            className={`btn btn--filter ${filterDept === d ? "is-active" : ""}`}
                        >
                            {d}
                        </button>
                    ))}
                </div>
            </div>
            <div className="team-members-grid">
                {filtered.map(m => (
                    <div
                        key={m.id}
                        className="dash-card team-card"
                    >
                        <div className="team-card__top">
                            <div className="team-card__profile">
                                <Avatar name={m.name} size={44} />
                                <div>
                                    <div className="team-card__name">{m.name}</div>
                                    <div className="team-card__role">{m.role}</div>
                                </div>
                            </div>
                            <div className="team-card__actions">
                                <button className="btn btn--soft" onClick={() => { setForm({ name: m.name, email: m.email, role: m.role, dept: m.dept, status: m.status, joined: m.joined, level: m.level }); setEditId(m.id); setModal("form"); }}><Pencil size={13} /></button>
                                <button className="btn btn--danger-soft" onClick={() => { setDeleteId(m.id); setModal("delete"); }}><Trash2 size={13} /></button>
                            </div>
                        </div>
                        <div className="team-card__email">{m.email}</div>
                        <div className="team-card__meta">
                            <span className={`pill pill--level-${m.level}`}>{m.level}</span>
                            <span
                                className={`pill pill--status-${m.status} pill--clickable`}
                                onClick={() => { setTeam(p => p.map(x => x.id === m.id ? { ...x, status: x.status === "active" ? "inactive" : "active" } : x)); toast.add("Status updated"); }}
                            >
                                {m.status}
                            </span>
                            <span className="pill pill--muted">{m.dept}</span>
                        </div>
                        <div className="team-card__joined">Joined {m.joined}</div>
                    </div>
                ))}
            </div>
            {modal === "form" && (
                <Modal title={editId ? "Edit Member" : "Add Team Member"} onClose={() => setModal(null)} width={520}>
                    <div className="form-grid-2">
                        {[["name", "Full Name"], ["email", "Email"], ["role", "Role"], ["dept", "Department"], ["joined", "Join Date"]].map(([f, label]) => (
                            <div key={f} className="form-field">
                                <label className="form-label">{label}</label>
                                <input className="input" value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} />
                            </div>
                        ))}
                        <div className="form-field">
                            <label className="form-label">Level</label>
                            <select className="input" value={form.level} onChange={e => setForm(p => ({ ...p, level: e.target.value }))}>
                                {["user", "manager", "admin"].map(l => <option key={l} value={l}>{l}</option>)}
                            </select>
                        </div>
                        <div className="form-field">
                            <label className="form-label">Status</label>
                            <select className="input" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                                {["active", "inactive"].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="modal-actions modal-actions--end">
                        <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                        <button className="btn btn--primary" onClick={saveMember}>
                            <Check size={14} />
                            {editId ? "Save Changes" : "Add Member"}
                        </button>
                    </div>
                </Modal>
            )}
            {modal === "delete" && (
                <Modal title="Remove Member" onClose={() => setModal(null)} width={360}>
                    <div className="confirm">
                        <div className="confirm__icon"><Trash2 size={22} color="#ef5350" /></div>
                        <div className="confirm__title">Remove this member?</div>
                        <div className="confirm__text">This action cannot be undone.</div>
                    </div>
                    <div className="modal-actions modal-actions--center">
                        <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                        <button className="btn btn--danger" onClick={() => { setTeam(p => p.filter(m => m.id !== deleteId)); toast.add("Member removed", "info"); setModal(null); }}>Remove</button>
                    </div>
                </Modal>
            )}
        </>
    );
}
