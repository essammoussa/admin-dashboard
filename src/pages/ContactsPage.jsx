/**
 * ContactsPage
 * Displays a sortable, filterable data table of client contacts.
 *
 * Features:
 *  - Column sorting (name, email, phone, company, role)
 *  - Text search filter
 *  - Add, edit, and delete contact modals
 *
 * @param {object} props.toast - The toast notification context
 */
import { useState } from "react";
import { Plus, Pencil, Trash2, X, Check, Search, Building2, ChevronDown, ChevronUp } from "lucide-react";
import { INIT_CONTACTS, EMPTY_CONTACT } from "../data/dashboardData";
import Avatar from "../components/shared/Avatar";
import Modal from "../components/shared/Modal";

export default function ContactsPage({ toast, setNotifs }) {
    const [contacts, setContacts] = useState(INIT_CONTACTS);
    const [search, setSearch] = useState("");
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY_CONTACT);
    const [editId, setEditId] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [sortField, setSortField] = useState("name");
    const [sortDir, setSortDir] = useState("asc");
    const filtered = contacts.filter(c => [c.name, c.email, c.company, c.role].join(" ").toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => { const av = (a[sortField] || "").toLowerCase(), bv = (b[sortField] || "").toLowerCase(); return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av); });
    const toggleSort = f => { if (sortField === f) setSortDir(d => d === "asc" ? "desc" : "asc"); else { setSortField(f); setSortDir("asc"); } };
    const SortIco = ({ f }) => sortField === f ? (sortDir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : null;
    const saveContact = () => {
        if (!form.name.trim() || !form.email.trim()) { toast.add("Name and email required", "error"); return; }
        if (modal === "add") {
            setContacts(p => [...p, { ...form, id: Date.now() }]);
            toast.add("Contact added", "success");
            if (setNotifs) {
                setNotifs(p => [{ id: Date.now(), type: "info", title: "New Contact Added", body: `${form.name} was added.`, time: "just now", read: false }, ...p]);
            }
        }
        else { setContacts(p => p.map(c => c.id === editId ? { ...c, ...form } : c)); toast.add("Contact updated", "success"); }
        setModal(null);
    };
    return (
        <>
            <div className="page-header page-header--row">
                <div>
                    <div className="section-title-gradient">CONTACTS</div>
                    <div className="page-subtitle">{contacts.length} contacts total</div>
                </div>
                <button className="btn btn--primary" onClick={() => { setForm(EMPTY_CONTACT); setEditId(null); setModal("add"); }}><Plus size={15} />Add Contact</button>
            </div>

            <div className="filter-row">
                <div className="searchbar">
                    <Search size={14} color="var(--muted)" />
                    <input className="input input--plain searchbar__input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts..." />
                    {search && <button type="button" className="btn btn--icon-tight" onClick={() => setSearch("")}><X size={14} /></button>}
                </div>
            </div>

            <div className="table-card">
                <div className="table-wrap">
                    <table className="table">
                        <thead>
                            <tr className="thead-row">
                                {[["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["company", "Company"], ["role", "Role"]].map(([f, l]) => (
                                    <th key={f} className="th" onClick={() => toggleSort(f)}>
                                        <span className="flex items-center gap-small">{l} <SortIco f={f} /></span>
                                    </th>
                                ))}
                                <th className="th">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 && <tr><td colSpan={6} className="empty-row">No contacts found</td></tr>}
                            {filtered.map(c => (
                                <tr key={c.id} className="tr">
                                    <td className="td">
                                        <div className="flex items-center gap-large">
                                            <Avatar name={c.name} size={32} />
                                            <span className="text-semibold">{c.name}</span>
                                        </div>
                                    </td>
                                    <td className="td text-muted">{c.email}</td>
                                    <td className="td text-muted">{c.phone}</td>
                                    <td className="td">
                                        <div className="flex items-center gap-small"><Building2 size={12} color="var(--muted)" />{c.company}</div>
                                    </td>
                                    <td className="td"><span className="pill pill--level-user">{c.role}</span></td>
                                    <td className="td">
                                        <div className="flex gap-small">
                                            <button className="btn btn--soft btn--small-alt" onClick={() => { setForm({ name: c.name, email: c.email, phone: c.phone, company: c.company, website: c.website, role: c.role }); setEditId(c.id); setModal("edit"); }}><Pencil size={13} /></button>
                                            <button className="btn btn--danger-soft btn--small-alt" onClick={() => { setDeleteId(c.id); setModal("delete"); }}><Trash2 size={13} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {(modal === "add" || modal === "edit") && (
                <Modal title={modal === "add" ? "Add Contact" : "Edit Contact"} onClose={() => setModal(null)} width={500}>
                    <div className="form-grid">
                        {[["name", "Full Name", "text"], ["email", "Email", "email"], ["phone", "Phone", "tel"], ["company", "Company", "text"], ["website", "Website", "text"], ["role", "Role", "text"]].map(([f, label, type]) => (
                            <div key={f} className="form-input-group gap-small">
                                <label className="form-label">{label}</label>
                                <input type={type} value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} placeholder={label} className="input" />
                            </div>
                        ))}
                    </div>
                    <div className="modal-actions modal-actions--end">
                        <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                        <button className="btn btn--primary" onClick={saveContact}><Check size={14} />{modal === "add" ? "Add Contact" : "Save Changes"}</button>
                    </div>
                </Modal>
            )}
            {modal === "delete" && (
                <Modal title="Delete Contact" onClose={() => setModal(null)} width={360}>
                    <div className="confirm">
                        <div className="confirm__icon"><Trash2 size={22} color="#ef5350" /></div>
                        <div className="confirm__title">Delete this contact?</div>
                        <div className="confirm__text">This action cannot be undone.</div>
                    </div>
                    <div className="modal-actions modal-actions--center">
                        <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                        <button className="btn btn--danger" onClick={() => { setContacts(p => p.filter(c => c.id !== deleteId)); toast.add("Contact deleted", "info"); setModal(null); }}>Delete</button>
                    </div>
                </Modal>
            )}
        </>
    );
}
