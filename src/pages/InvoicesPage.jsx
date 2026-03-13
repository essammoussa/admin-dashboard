/**
 * InvoicesPage
 * Displays a table of client invoices with status filters and summary stat widgets.
 *
 * Features:
 *  - Top summary row (total billed, paid, pending, overdue)
 *  - Dropdown status filter & text search
 *  - Add, edit, mark paid, delete, and view invoice details modals
 *
 * @param {object} props.toast - The toast notification context
 */
import { useState } from "react";
import { Plus, Pencil, Trash2, Check, Eye, Download, Search, DollarSign, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { fmtMoney } from "../hooks/useThemeStyles";
import { INIT_INVOICES, EMPTY_INV } from "../data/dashboardData";
import Modal from "../components/shared/Modal";

export default function InvoicesPage({ toast, setNotifs }) {
    const [invoices, setInvoices] = useState(INIT_INVOICES);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY_INV);
    const [editId, setEditId] = useState(null);
    const [viewInv, setViewInv] = useState(null);
    const filtered = invoices.filter(inv => (inv.client.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase())) && (filterStatus === "all" || inv.status === filterStatus));
    const total = invoices.reduce((s, i) => s + i.amount, 0);
    const paid = invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.amount, 0);
    const pending = invoices.filter(i => i.status === "pending").reduce((s, i) => s + i.amount, 0);
    const overdue = invoices.filter(i => i.status === "overdue").reduce((s, i) => s + i.amount, 0);
    const saveInvoice = () => {
        if (!form.client.trim() || !form.amount) { toast.add("Client and amount required", "error"); return; }
        const inv = { ...form, amount: parseFloat(form.amount) || 0 };
        if (!editId) {
            const newId = `INV-${String(invoices.length + 1).padStart(3, "0")}`;
            setInvoices(p => [{ ...inv, id: newId }, ...p]);
            toast.add("Invoice created", "success");
            if (setNotifs) {
                setNotifs(p => [{ id: Date.now(), type: "success", title: "New Invoice", body: `Invoice ${newId} created for ${inv.client}.`, time: "just now", read: false }, ...p]);
            }
        }
        else { setInvoices(p => p.map(i => i.id === editId ? { ...i, ...inv } : i)); toast.add("Invoice updated", "success"); }
        setModal(null);
    };
    const updateStatus = (id, status) => { setInvoices(p => p.map(i => i.id === id ? { ...i, status } : i)); toast.add(`Marked as ${status}`); };
    const summary = [
        { label: "Total Billed", value: total, icon: DollarSign, variant: "accent" },
        { label: "Paid", value: paid, icon: CheckCircle, variant: "paid" },
        { label: "Pending", value: pending, icon: Clock, variant: "pending" },
        { label: "Overdue", value: overdue, icon: AlertTriangle, variant: "overdue" },
    ];
    return (
        <>
            <div className="page-header page-header--row">
                <div>
                    <div className="section-title-gradient">INVOICES & BALANCES</div>
                    <div className="page-subtitle">{invoices.length} invoices</div>
                </div>
                <button className="btn btn--primary" onClick={() => { setForm(EMPTY_INV); setEditId(null); setModal("form"); }}><Plus size={15} />New Invoice</button>
            </div>
            <div className="dash-grid-4 dash-grid-4--tight">
                {summary.map((s, i) => {
                    const Icon = s.icon;
                    const variantClass = s.variant === "paid" ? "status--paid" : s.variant === "pending" ? "status--pending" : s.variant === "overdue" ? "status--overdue" : "pill--level-user";
                    return (
                        <div key={i} className="team-stat team-stat--accent">
                            <div className="team-stat__icon"><Icon size={20} color="var(--accent)" /></div>
                            <div>
                                <div className="team-stat__value">{fmtMoney(s.value)}</div>
                                <div className="team-stat__label">{s.label}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="filter-row">
                <div className="searchbar">
                    <Search size={14} color="var(--muted)" />
                    <input className="input input--plain searchbar__input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search invoices..." />
                </div>
                <div className="filter-buttons">
                    {["all", "paid", "pending", "overdue", "draft"].map(s => (
                        <button key={s} className={`btn btn--filter ${filterStatus === s ? "is-active" : ""}`} onClick={() => setFilterStatus(s)}>{s}</button>
                    ))}
                </div>
            </div>

            <div className="table-card">
                <table className="table">
                    <thead>
                        <tr className="thead-row">
                            {["Invoice ID", "Client", "Amount", "Issued", "Due Date", "Status", "Actions"].map(h => (
                                <th key={h} className="th">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 && <tr><td colSpan={7} className="empty-row">No invoices found</td></tr>}
                        {filtered.map(inv => (
                            <tr key={inv.id} className="tr">
                                <td className="td"><span className="link-accent" onClick={() => setViewInv(inv)}>{inv.id}</span></td>
                                <td className="td text-semibold">{inv.client}</td>
                                <td className="td text-bold">{fmtMoney(inv.amount)}</td>
                                <td className="td text-muted text-small">{inv.issued}</td>
                                <td className={`td text-small ${inv.status === "overdue" ? "text-danger" : "text-muted"}`}>{inv.due}</td>
                                <td className="td"><span className={`status status--${inv.status}`}>{inv.status}</span></td>
                                <td className="td">
                                    <div className="flex gap-small">
                                        <button className="btn btn--icon btn--small" onClick={() => setViewInv(inv)}><Eye size={13} /></button>
                                        <button className="btn btn--soft btn--small" onClick={() => { setForm({ client: inv.client, amount: String(inv.amount), due: inv.due, issued: inv.issued, status: inv.status }); setEditId(inv.id); setModal("form"); }}><Pencil size={13} /></button>
                                        {inv.status !== "paid" && <button className="btn btn--soft btn--small" onClick={() => updateStatus(inv.id, "paid")}><Check size={13} /></button>}
                                        <button className="btn btn--danger-soft btn--small" onClick={() => { setInvoices(p => p.filter(i => i.id !== inv.id)); toast.add("Deleted", "info"); }}><Trash2 size={13} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {modal === "form" && (
                <Modal title={editId ? "Edit Invoice" : "New Invoice"} onClose={() => setModal(null)} width={480}>
                    <div className="form-grid">
                        {[["client", "Client"], ["amount", "Amount ($)"], ["issued", "Issue Date"], ["due", "Due Date"]].map(([f, label]) => (
                            <div key={f} className="form-input-group gap-small">
                                <label className="form-label">{label}</label>
                                <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} className="input" />
                            </div>
                        ))}
                        <div className="form-input-group gap-small grid-span-2">
                            <label className="form-label">Status</label>
                            <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} className="input">
                                {["draft", "pending", "paid", "overdue"].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="modal-actions modal-actions--end">
                        <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                        <button className="btn btn--primary" onClick={saveInvoice}><Check size={14} />{editId ? "Save Changes" : "Create Invoice"}</button>
                    </div>
                </Modal>
            )}
            {viewInv && (
                <Modal title="Invoice Details" onClose={() => setViewInv(null)} width={420}>
                    <div className="sidecard spacing-bottom-xl">
                        <div className="page-header--row spacing-bottom-xl">
                            <div className="section-title-gradient">{viewInv.id}</div>
                            <span className={`status status--${viewInv.status}`}>{viewInv.status}</span>
                        </div>
                        <div className="form-grid">
                            {[["Client", viewInv.client], ["Amount", fmtMoney(viewInv.amount)], ["Issued", viewInv.issued], ["Due", viewInv.due]].map(([l, v]) => (
                                <div key={l}>
                                    <div className="form-label spacing-bottom-tiny">{l}</div>
                                    <div className="text-large text-bold">{v}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="modal-actions modal-actions--end">
                        {viewInv.status !== "paid" && <button className="btn btn--soft" onClick={() => { updateStatus(viewInv.id, "paid"); setViewInv(null); }}><Check size={14} />Mark Paid</button>}
                        <button className="btn btn--primary" onClick={() => { toast.add("Invoice downloaded"); setViewInv(null); }}><Download size={14} />Download PDF</button>
                    </div>
                </Modal>
            )}
        </>
    );
}
