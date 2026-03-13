/**
 * CalendarPage
 * Implements a standalone custom Calendar tool without third-party heavy libraries.
 * @param {object} props.toast - The toast notification context
 */
import { useState } from "react";
import { Plus, Pencil, Trash2, Check, ChevronDown, X } from "lucide-react";
import { useThemeStyles, pad } from "../hooks/useThemeStyles";
import { INIT_EVENTS, EMPTY_EVENT } from "../data/dashboardData";
import { WEEKDAYS, MONTHS, EVENT_TYPES, EVENT_COLORS } from "../data/navigation";
import Modal from "../components/shared/Modal";

export default function CalendarPage({ toast }) {
    const { T } = useThemeStyles();
    const today = new Date();
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth());
    const [events, setEvents] = useState(INIT_EVENTS);
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY_EVENT);
    const [editId, setEditId] = useState(null);
    const [selected, setSelected] = useState(null);
    const [viewMode, setViewMode] = useState("month");
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayKey = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    const toKey = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
    const eventsOn = date => events.filter(e => e.date === date);
    const upcoming = [...events].filter(e => e.date >= todayKey).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
    const openAdd = (date = "") => { setForm({ ...EMPTY_EVENT, date }); setEditId(null); setModal("form"); };
    const openEdit = ev => { setForm({ title: ev.title, date: ev.date, time: ev.time, color: ev.color, type: ev.type }); setEditId(ev.id); setModal("form"); };
    const saveEvent = () => {
        if (!form.title.trim() || !form.date) { toast.add("Title and date required", "error"); return; }
        if (!editId) { setEvents(p => [...p, { ...form, id: Date.now() }]); toast.add("Event created"); }
        else { setEvents(p => p.map(e => e.id === editId ? { ...e, ...form } : e)); toast.add("Event updated"); }
        setModal(null);
    };
    const deleteEvent = id => { setEvents(p => p.filter(e => e.id !== id)); toast.add("Event deleted", "info"); setModal(null); };
    const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m => m - 1); };
    const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m => m + 1); };
    const typeColors = { meeting: T.accent, call: "#26a69a", deadline: "#ef5350", review: "#7c4dff", event: "#ffb74d", reminder: "#66bb6a" };

    const EventPill = ({ ev, compact = false }) => (
        <div
            onClick={e => { e.stopPropagation(); openEdit(ev); }}
            className={`calendar-pill ${compact ? "text-micro" : "text-smaller"}`}
            data-color={ev.color}
        >
            {compact ? ev.title : `${ev.time} ${ev.title}`}
        </div>
    );

    const startOfWeek = d => { const x = new Date(d); x.setDate(x.getDate() - x.getDay()); return x; };
    const weekStart = selected ? startOfWeek(new Date(selected.split("-").map((v, i) => i === 1 ? parseInt(v) - 1 : parseInt(v)).reduce((d, v, i) => i === 0 ? new Date(v, 0, 1) : i === 1 ? (d.setMonth(v), d) : (d.setDate(v), d), new Date()))) : startOfWeek(today);
    const weekDays = Array.from({ length: 7 }, (_, i) => { const d = new Date(weekStart); d.setDate(d.getDate() + i); return d; });

    return (
        <>
            <div className="page-header page-header--row">
                <div>
                    <div className="section-title-gradient">CALENDAR</div>
                    <div className="page-subtitle">{MONTHS[viewMonth]} {viewYear}</div>
                </div>
                <div className="flex gap-md">
                    <div className="btn--chipwrap">
                        {["month", "week", "list"].map(v => (
                            <button
                                key={v}
                                className={`btn btn--chip ${viewMode === v ? "is-active" : ""}`}
                                onClick={() => setViewMode(v)}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                    <button
                        className="btn btn--ghost text-small"
                        onClick={() => { setViewYear(today.getFullYear()); setViewMonth(today.getMonth()); }}
                    >
                        Today
                    </button>
                    <button className="btn btn--primary text-small" onClick={() => openAdd()}>
                        <Plus size={14} />Add Event
                    </button>
                </div>
            </div>
            <div className="calendar-layout">
                <div
                    className="dash-card card-pad-spacious calendar-main"
                >
                    <div className="page-header--row calendar-main__head">
                        <div className="flex items-center gap-md">
                            <button className="btn btn--icon" onClick={prevMonth}><ChevronDown className="icon-rotate-left" size={15} /></button>
                            <button className="btn btn--icon" onClick={nextMonth}><ChevronDown className="icon-rotate-right" size={15} /></button>
                            <span className="text-bold text-large">{MONTHS[viewMonth]} {viewYear}</span>
                        </div>
                    </div>

                    {viewMode === "month" && (
                        <div>
                            <div className="calendar-weekdays-row">
                                {WEEKDAYS.map(d => <div key={d} className="calendar-weekday">{d}</div>)}
                            </div>
                            <div className="calendar-grid calendar-grid--month">
                                {Array.from({ length: firstDay }, (_, i) => <div key={`e${i}`} className="calendar-day calendar-day--empty" />)}
                                {Array.from({ length: daysInMonth }, (_, i) => {
                                    const day = i + 1, key = toKey(viewYear, viewMonth, day);
                                    const evs = eventsOn(key);
                                    const isToday = key === todayKey, isSel = key === selected;
                                    const col = (i + firstDay) % 7;
                                    const isWeekend = col === 0 || col === 6;
                                    return (
                                        <div
                                            key={day}
                                            className={`calendar-day ${isSel ? "is-selected" : ""} ${isWeekend ? "is-weekend" : ""}`}
                                            onClick={() => { setSelected(key); openAdd(key); }}
                                        >
                                            <div className={`calendar-day__number ${isToday ? "is-today" : ""}`}>
                                                <span>{day}</span>
                                            </div>
                                            {evs.slice(0, 3).map(ev => <EventPill key={ev.id} ev={ev} compact={evs.length > 2} />)}
                                            {evs.length > 3 && <div className="calendar-day__more text-muted text-tiny">+{evs.length - 3} more</div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {viewMode === "week" && (
                        <div>
                            <div className="calendar-week-header">
                                <div className="calendar-week-header__time-cell" />
                                {weekDays.map((d, i) => {
                                    const key = toKey(d.getFullYear(), d.getMonth(), d.getDate());
                                    const isT = key === todayKey;
                                    return (
                                        <div key={i} className="calendar-week-header__day">
                                            <div className="calendar-week-header__label">{WEEKDAYS[d.getDay()]}</div>
                                            <div className={`calendar-week-header__date ${isT ? "is-today" : ""}`}>{d.getDate()}</div>
                                        </div>
                                    );
                                })}
                            </div>
                            {Array.from({ length: 12 }, (_, h) => {
                                const hour = h + 8;
                                return (
                                    <div key={h} className="calendar-week-row">
                                        <div className="calendar-week-row__time">{pad(hour)}:00</div>
                                        {weekDays.map((d, di) => {
                                            const key = toKey(d.getFullYear(), d.getMonth(), d.getDate());
                                            const slot = eventsOn(key).filter(e => parseInt(e.time.split(":")[0]) === hour);
                                            return (
                                                <div key={di} className="calendar-week-cell" onClick={() => openAdd(key)}>
                                                    {slot.map(ev => <EventPill key={ev.id} ev={ev} compact />)}
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {viewMode === "list" && (
                        <div className="calendar-list">
                            {events.length === 0 && <div className="calendar-list__empty text-muted text-base">No events</div>}
                            {[...events].sort((a, b) => a.date.localeCompare(b.date)).map((ev) => (
                                <div
                                    key={ev.id}
                                    className="calendar-list__row"
                                    onClick={() => openEdit(ev)}
                                >
                                    <div className="calendar-list__bar" data-color={ev.color} />
                                    <div className="calendar-list__date">
                                        <div className="text-smaller text-muted">{ev.date.slice(5).replace("-", "/")}</div>
                                        <div className="text-small text-semibold">{ev.time}</div>
                                    </div>
                                    <div className="calendar-list__body">
                                        <div className="text-semibold text-medium">{ev.title}</div>
                                        <span className="calendar-type-pill" data-color={typeColors[ev.type] || T.accent}>{ev.type}</span>
                                    </div>
                                    <div className="flex gap-small">
                                        <button className="btn btn--soft btn--small" onClick={e => { e.stopPropagation(); openEdit(ev); }}><Pencil size={13} /></button>
                                        <button className="btn btn--danger-soft btn--small" onClick={e => { e.stopPropagation(); deleteEvent(ev.id); }}><Trash2 size={13} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="calendar-side">
                    <div className="dash-card card-pad-comfortable calendar-mini">
                        <div className="calendar-mini__head">
                            <button className="btn btn--icon-tight" onClick={prevMonth}><ChevronDown className="icon-rotate-left" size={14} /></button>
                            <span className="text-bold text-base">{MONTHS[viewMonth].slice(0, 3)} {viewYear}</span>
                            <button className="btn btn--icon-tight" onClick={nextMonth}><ChevronDown className="icon-rotate-right" size={14} /></button>
                        </div>
                        <div className="calendar-mini__weekdays">
                            {WEEKDAYS.map(d => <div key={d} className="calendar-mini__weekday">{d[0]}</div>)}
                        </div>
                        <div className="calendar-mini__grid">
                            {Array.from({ length: firstDay }, (_, i) => <div key={`m${i}`} />)}
                            {Array.from({ length: daysInMonth }, (_, i) => {
                                const day = i + 1, key = toKey(viewYear, viewMonth, day);
                                const hasEvs = eventsOn(key).length > 0;
                                const isT = key === todayKey, isSel = key === selected;
                                return (
                                    <div
                                        key={day}
                                        className={`calendar-mini__day ${isSel ? "is-selected" : ""} ${isT ? "is-today" : ""}`}
                                        onClick={() => setSelected(key)}
                                    >
                                        {day}
                                        {hasEvs && <div className="calendar-mini__dot" />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="dash-card card-pad-comfortable calendar-upcoming">
                        <div className="text-bold text-medium spacing-bottom-lg">Upcoming Events</div>
                        {upcoming.length === 0 && <div className="text-muted text-small calendar-upcoming__empty">No upcoming events</div>}
                        {upcoming.map(ev => (
                            <div key={ev.id} className="calendar-upcoming__row" onClick={() => openEdit(ev)}>
                                <div className="calendar-upcoming__bar" data-color={ev.color} />
                                <div className="flex-1">
                                    <div className="text-small text-semibold">{ev.title}</div>
                                    <div className="text-tiny text-muted spacing-top-micro">{ev.date} · {ev.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="dash-card card-pad-comfortable">
                        <div className="text-bold text-medium spacing-bottom-lg">This Month</div>
                        {[
                            ["Total Events", events.filter(e => e.date.startsWith(`${viewYear}-${pad(viewMonth + 1)}`)).length, T.accent],
                            ["Meetings", events.filter(e => e.type === "meeting" && e.date.startsWith(`${viewYear}-${pad(viewMonth + 1)}`)).length, "#7c4dff"],
                            ["Deadlines", events.filter(e => e.type === "deadline" && e.date.startsWith(`${viewYear}-${pad(viewMonth + 1)}`)).length, "#ef5350"],
                        ].map(([l, v, col]) => (
                            <div key={l} className="calendar-stat-row">
                                <span className="text-small text-muted">{l}</span>
                                <span className="text-xl text-bold" data-color={col}>{v}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {modal === "form" && (
                <Modal title={editId ? "Edit Event" : "New Event"} onClose={() => setModal(null)} width={460}>
                    <div className="stack">
                        <div className="form-input-group">
                            <label className="form-label">Event Title *</label>
                            <input
                                value={form.title}
                                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                                placeholder="Add a title..."
                                className="input text-semibold text-large"
                            />
                        </div>
                        <div className="form-grid form-grid--calendar">
                            <div className="form-input-group gap-small">
                                <label className="form-label">Date *</label>
                                <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} className="input" />
                            </div>
                            <div className="form-input-group gap-small">
                                <label className="form-label">Time</label>
                                <input type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} className="input" />
                            </div>
                            <div className="form-input-group gap-small">
                                <label className="form-label">Type</label>
                                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="input">
                                    {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="form-input-group gap-small">
                                <label className="form-label">Color</label>
                                <div className="calendar-color-row">
                                    {EVENT_COLORS.map(col => (
                                        <div
                                            key={col}
                                            className={`calendar-color ${form.color === col ? "is-active" : ""}`}
                                            data-color={col}
                                            onClick={() => setForm(p => ({ ...p, color: col }))}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        {form.title && (
                            <div className="calendar-preview" data-color={form.color}>
                                <div className="text-semibold text-base">{form.title}</div>
                                <div className="text-muted text-smaller spacing-top-micro">{form.date || "No date"}{form.time && ` · ${form.time}`}</div>
                            </div>
                        )}
                    </div>
                    <div className="modal-actions modal-actions--between">
                        <div>
                            {editId && (
                                <button className="btn btn--danger-soft" onClick={() => deleteEvent(editId)}>
                                    <Trash2 size={14} />Delete
                                </button>
                            )}
                        </div>
                        <div className="flex gap-large">
                            <button className="btn btn--ghost" onClick={() => setModal(null)}>Cancel</button>
                            <button className="btn btn--primary" data-color={form.color} onClick={saveEvent}>
                                <Check size={14} />{editId ? "Save Changes" : "Create Event"}
                            </button>
                        </div>
                    </div>
                </Modal>
            )}
        </>
    );
}
