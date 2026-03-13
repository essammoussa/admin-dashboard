/**
 * BarChartPage
 * Displays monthly sales data for three food products (Burger, Fries, Kebab)
 * using a vertical grouped or stacked bar chart (Recharts).
 *
 * @param {Array} data - Dashboard bar chart data from SOURCE.barChart (not used directly;
 *                       the page uses its own richer BAR_DATA with 3 series)
 */
import { useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, Cell } from "recharts";
import { useThemeStyles } from "../hooks/useThemeStyles";

/** Monthly sales figures for Burger / Fries / Kebab (used only on this page) */
const BAR_DATA = [
    { month: "Jan", burger: 420, fries: 240, kebab: 180 },
    { month: "Feb", burger: 380, fries: 260, kebab: 210 },
    { month: "Mar", burger: 510, fries: 310, kebab: 260 },
    { month: "Apr", burger: 470, fries: 330, kebab: 290 },
    { month: "May", burger: 560, fries: 350, kebab: 310 },
    { month: "Jun", burger: 600, fries: 390, kebab: 340 },
    { month: "Jul", burger: 640, fries: 410, kebab: 370 },
    { month: "Aug", burger: 580, fries: 430, kebab: 350 },
    { month: "Sep", burger: 620, fries: 460, kebab: 390 },
    { month: "Oct", burger: 690, fries: 480, kebab: 420 },
    { month: "Nov", burger: 720, fries: 500, kebab: 450 },
    { month: "Dec", burger: 810, fries: 540, kebab: 490 },
];

/**
 * BARS — config for each chart series:
 *   key    : matches a property name in BAR_DATA
 *   label  : human-readable series name shown in tooltip & summary cards
 *   gradId : SVG linearGradient id referenced by the Bar fill
 *   from/to: top and bottom gradient colours
 */
const BARS = [
    { key: "burger", label: "Burger", gradId: "gradBarBurger", from: "#26c6da", to: "#00838f" },
    { key: "fries",  label: "Fries",  gradId: "gradBarFries",  from: "#ef9a9a", to: "#c62828" },
    { key: "kebab",  label: "Kebab",  gradId: "gradBarKebab",  from: "#fff176", to: "#f9a825" },
];

/**
 * CustomTooltip — the popup shown when hovering over a bar.
 * Displays per-series values (reversed so tallest is at top) plus a total row.
 */
const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    const total = payload.reduce((s, p) => s + p.value, 0);
    return (
        <div className="chart-tooltip">
            <div className="chart-tooltip__label">{label}</div>
            {[...payload].reverse().map(p => (
                <div key={p.dataKey} className="chart-tooltip__row">
                    <div className="chart-tooltip__left">
                        <div className="dot dot--glow dot--uk" />
                        <span className="chart-tooltip__name">{BARS.find(b => b.key === p.dataKey)?.label}</span>
                    </div>
                    <span className="chart-tooltip__value">{p.value}</span>
                </div>
            ))}
            <div className="page-header--row tooltip-total">
                <span className="text-muted text-small">Total</span>
                <span className="text-success text-bold text-small">{total}</span>
            </div>
        </div>
    );
};

export default function BarChartPage({ data }) {
    const { T } = useThemeStyles();

    // Track which series are visible — all active by default (can't deactivate all)
    const [activeBars, setActiveBars] = useState(new Set(BARS.map(b => b.key)));

    // Stacked (true) or grouped (false) bar layout
    const [stacked, setStacked] = useState(true);

    /**
     * toggleBar — clicks a summary card to show/hide a bar series.
     * At least one series must remain active at all times.
     */
    const toggleBar = (key) => {
        setActiveBars(prev => {
            const next = new Set(prev);
            if (next.has(key) && next.size > 1) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    // Pre-compute yearly total and peak month for each bar series (shown in summary cards)
    const totalByItem = BARS.map(b => ({
        ...b,
        total: BAR_DATA.reduce((s, d) => s + d[b.key], 0),
        peak: Math.max(...BAR_DATA.map(d => d[b.key])),
    }));

    const avgTotal = Math.round(BAR_DATA.reduce((s, d) => s + d.burger + d.fries + d.kebab, 0) / BAR_DATA.length);

    return (
        <>
            <div className="page-header">
                <div className="section-title-gradient">BAR CHART</div>
                <div className="page-subtitle">Monthly sales by product — 2024</div>
            </div>

            {/* Summary cards */}
            <div className="select-grid-3">
                {totalByItem.map(b => (
                    <div key={b.key} onClick={() => toggleBar(b.key)} className={`select-card sel--${b.key} ${activeBars.has(b.key) ? "is-active" : "is-inactive"}`}>
                        <div className="select-card__top">
                            <div className="dot dot--uk" />
                            <span className="select-card__label">{b.label}</span>
                        </div>
                        <div className="select-card__value">{b.total.toLocaleString()}</div>
                        <div className="select-card__sub select-card__sub--muted">Peak: <span className="text-semibold">{b.peak}</span></div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="dash-card card-pad-spacious spacing-bottom-xl">
                <div className="page-header--row spacing-bottom-xl">
                    <div className="text-bold text-base">Sales Overview</div>
                    <div className="btn--chipwrap">
                        {["stacked", "grouped"].map(v => (
                            <button key={v} className={`btn btn--chip ${(stacked ? "stacked" : "grouped") === v ? "is-active" : ""}`} onClick={() => setStacked(v === "stacked")}>{v}</button>
                        ))}
                    </div>
                </div>

                <svg width={0} height={0} className="chart-defs">
                    <defs>
                        {BARS.map(b => (
                            <linearGradient key={b.gradId} id={b.gradId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={b.from} />
                                <stop offset="100%" stopColor={b.to} />
                            </linearGradient>
                        ))}
                    </defs>
                </svg>

                <ResponsiveContainer width="100%" height={360}>
                    <BarChart data={BAR_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }} barCategoryGap="25%">
                        <CartesianGrid strokeDasharray="3 3" stroke={T.border} strokeOpacity={0.5} />
                        <XAxis dataKey="month" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                        <ReferenceLine y={avgTotal} stroke={T.muted} strokeDasharray="4 4" strokeOpacity={0.4}
                            label={{ value: "Avg", fill: T.muted, fontSize: 9, position: "insideTopRight" }} />
                        {BARS.map((b, i) => (
                            <Bar key={b.key} dataKey={b.key}
                                stackId={stacked ? "a" : undefined}
                                fill={`url(#${b.gradId})`}
                                hide={!activeBars.has(b.key)}
                                radius={stacked
                                    ? (i === BARS.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0])
                                    : [4, 4, 0, 0]}
                            />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Bottom comparison bars */}
            <div className="dash-card card-pad-comfortable">
                <div className="text-bold text-base spacing-bottom-xl">Annual Sales Comparison</div>
                {totalByItem.map(b => (
                    <div key={b.key} className={`${activeBars.has(b.key) ? "" : "is-inactive"}`}>
                        <div className="page-header--row spacing-bottom-xs">
                            <div className="flex items-center gap-md">
                                <div className="dot dot--uk" />
                                <span className="text-semibold text-base">{b.label}</span>
                            </div>
                            <div className="flex gap-large">
                                <span className="text-muted text-small">{b.total.toLocaleString()} units</span>
                                <span className="text-bold text-small">Peak {b.peak}</span>
                            </div>
                        </div>
                        <progress className="hbar" value={b.total} max={totalByItem[0].total} />
                    </div>
                ))}
            </div>
        </>
    );
}