/**
 * LineChartPage
 * Displays multi-country revenue trends using a multi-line chart (Recharts).
 *
 * Features:
 *  - 5 selectable summary cards (one per country) that toggle chart lines on/off
 *  - Monthly / Quarterly time-period toggle
 *  - SVG drop-shadow glow filter on each active dot
 *  - Dashed reference line showing the US average for the selected period
 *  - Bottom comparison section with horizontal progress bars
 *
 * Data comes from src/data/revenueData.js (LINES, MONTHLY_DATA, QUARTERLY_DATA).
 */
import { useState } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import { useThemeStyles } from "../hooks/useThemeStyles";
import { LINES, MONTHLY_DATA, QUARTERLY_DATA } from "../data/revenueData.js";

/** Custom tooltip — sorts payload descending by value before rendering rows */
const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    const keyFor = (dataKey) => {
        if (!dataKey) return "uk";
        const k = String(dataKey);
        if (k === "usa" || k === "france" || k === "japan" || k === "germany" || k === "uk") return k;
        return "uk";
    };
    return (
        <div className="chart-tooltip">
            <div className="chart-tooltip__label">{label}</div>
            {[...payload].sort((a, b) => b.value - a.value).map(p => (
                <div key={p.dataKey} className="chart-tooltip__row">
                    <div className="chart-tooltip__left">
                        <div className={`dot dot--glow dot--${keyFor(p.dataKey)}`} />
                        <span className="chart-tooltip__name">{LINES.find(l => l.key === p.dataKey)?.label}</span>
                    </div>
                    <span className={`chart-tooltip__value chart-tooltip__value--${keyFor(p.dataKey)}`}>${p.value.toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

export default function LineChartPage() {
    const { T } = useThemeStyles();

    // "monthly" shows 12 months of data; "quarterly" shows quarterly aggregates
    const [view, setView] = useState("monthly");

    // Set of country keys whose lines are currently visible
    const [activeLines, setActiveLines] = useState(new Set(LINES.map(l => l.key)));

    // Switch data source based on selected view
    const chartData = view === "monthly" ? MONTHLY_DATA : QUARTERLY_DATA;

    /**
     * toggleLine — shows/hides a country's line.
     * At least one line must remain visible.
     */
    const toggleLine = (key) => {
        setActiveLines(prev => {
            const next = new Set(prev);
            if (next.has(key) && next.size > 1) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    // Aggregate yearly total and YoY growth % for each country (used in summary cards)
    const totalByCountry = LINES.map(l => ({
        ...l,
        total: MONTHLY_DATA.reduce((s, d) => s + d[l.key], 0),
        growth: Math.round(((MONTHLY_DATA[MONTHLY_DATA.length - 1][l.key] - MONTHLY_DATA[0][l.key]) / MONTHLY_DATA[0][l.key]) * 100),
    }));

    const avg = Math.round(chartData.reduce((s, d) => s + d.usa, 0) / chartData.length);

    return (
        <>
            <div className="page-header">
                <div className="section-title-gradient">LINE CHART</div>
                <div className="page-subtitle">Revenue trends by country — {view === "monthly" ? "Monthly 2024" : "Quarterly 2023–2024"}</div>
            </div>

            {/* Summary cards */}
            <div className="select-grid-5">
                {totalByCountry.map(l => (
                    <div key={l.key}
                        onClick={() => toggleLine(l.key)}
                        className={`select-card sel--${l.key} ${activeLines.has(l.key) ? "is-active" : "is-inactive"}`}
                    >
                        <div className="select-card__top">
                            <div className={`dot dot--${l.key}`} />
                            <span className="select-card__label">{l.label}</span>
                        </div>
                        <div className="select-card__value">${(l.total / 1000).toFixed(0)}k</div>
                        <div className="select-card__sub select-card__sub--up">↑ {l.growth}% YoY</div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="dash-card card-pad-spacious spacing-bottom-xl">
                <div className="page-header--row spacing-bottom-xl">
                    <div className="text-bold text-base">Revenue Overview</div>
                    <div className="btn--chipwrap">
                        {["monthly", "quarterly"].map(v => (
                            <button key={v} className={`btn btn--chip ${view === v ? "is-active" : ""}`} onClick={() => setView(v)}>{v}</button>
                        ))}
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={360}>
                    <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                        <defs>
                            {LINES.map(l => (
                                <filter key={l.key} id={`glow-${l.key}`}>
                                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={l.color} floodOpacity="0.5" />
                                </filter>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={T.border} strokeOpacity={0.5} />
                        <XAxis dataKey="month" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                        <Tooltip content={<CustomTooltip />} />
                        <ReferenceLine y={avg} stroke={T.muted} strokeDasharray="4 4" strokeOpacity={0.5}
                            label={{ value: "US Avg", fill: T.muted, fontSize: 10, position: "insideTopRight" }} />
                        {LINES.map(l => (
                            <Line key={l.key} type="monotone" dataKey={l.key}
                                stroke={l.color} strokeWidth={activeLines.has(l.key) ? 2.5 : 0}
                                dot={{ r: 4, fill: l.color, strokeWidth: 2, stroke: `${l.color}44` }}
                                activeDot={{ r: 7, fill: l.color, filter: `url(#glow-${l.key})` }}
                                hide={!activeLines.has(l.key)}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Bottom comparison bars */}
            <div className="dash-card card-pad-comfortable">
                <div className="text-bold text-base spacing-bottom-xl">Annual Revenue Comparison</div>
                {totalByCountry.map(l => (
                    <div key={l.key} className={`${activeLines.has(l.key) ? "" : "is-inactive"}`}>
                        <div className="page-header--row spacing-bottom-xs">
                            <div className="flex items-center gap-md">
                                <div className={`dot dot--${l.key}`} />
                                <span className="text-semibold text-base">{l.label}</span>
                            </div>
                            <div className="flex gap-large">
                                <span className="text-muted text-small">${(l.total / 1000).toFixed(1)}k total</span>
                                <span className="text-bold text-small text-success">+{l.growth}%</span>
                            </div>
                        </div>
                        <progress className="hbar" value={l.total} max={totalByCountry[0].total} />
                    </div>
                ))}
            </div>
        </>
    );
}