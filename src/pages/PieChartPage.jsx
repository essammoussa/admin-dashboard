/**
 * PieChartPage
 * Displays traffic source distribution as a donut (inner-radius) pie chart.
 *
 * Features:
 *  - Auto-grid summary cards — hovering a card highlights the corresponding slice
 *  - Radial gradient fill on each slice
 *  - Custom tooltip showing segment label + percentage
 *  - Bottom horizontal comparison bars sorted by traffic share (largest first)
 *
 * @param {Array<{id,label,value,color}>} data - Pie data from SOURCE.pieData
 */
import { useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { useThemeStyles } from "../hooks/useThemeStyles";

/** Custom tooltip — shows the hovered segment's label and percentage value */
const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
        <div className="chart-tooltip">
            <div className="chart-tooltip__left spacing-bottom-small">
                <div className={`dot dot--glow dot--${String(d.id).toLowerCase()}`} />
                <span className="text-bold text-base tooltip-title">{d.label}</span>
            </div>
            <div className="text-extrabold tooltip-value-lg">{d.value}%</div>
        </div>
    );
};

export default function PieChartPage({ data }) {
    const { T } = useThemeStyles();

    // Index of the currently hovered summary card (synced to chart slice highlight)
    const [activeIndex, setActiveIndex] = useState(null);

    // Guard against empty data
    if (!data || !data.length) return <div className="card-pad-spacious text-muted">No pie data available</div>;

    // Sum all segment values (used to show "x% of N% total" in the summary cards)
    const total = data.reduce((s, d) => s + d.value, 0);

    return (
        <>
            <div className="page-header">
                <div className="section-title-gradient">PIE CHART</div>
                <div className="page-subtitle">Traffic sources distribution</div>
            </div>

            {/* Summary cards */}
            <div className="select-grid-auto">
                {data.map((d, i) => (
                    <div key={d.id}
                        className={`select-card sel--${String(d.id).toLowerCase()} ${activeIndex === i ? "is-active" : ""}`}
                        onMouseEnter={() => setActiveIndex(i)}
                        onMouseLeave={() => setActiveIndex(null)}
                    >
                        <div className="select-card__top">
                            <div className={`dot dot--${String(d.id).toLowerCase()}`} />
                            <span className="select-card__label">{d.label}</span>
                        </div>
                        <div className="select-card__value">{d.value}%</div>
                        <div className="select-card__sub select-card__sub--muted">of {total}% total</div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="dash-card card-pad-spacious spacing-bottom-xl">
                <div className="text-bold text-base spacing-bottom-xl">Source Breakdown</div>
                <div className="map-h-360">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <defs>
                                {data.map((d, i) => (
                                    <radialGradient key={i} id={`piePageGrad${i}`} cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={d.color} stopOpacity={1} />
                                        <stop offset="100%" stopColor={d.color} stopOpacity={0.65} />
                                    </radialGradient>
                                ))}
                            </defs>
                            <Pie
                                data={data}
                                cx="50%" cy="50%"
                                innerRadius="35%" outerRadius="70%"
                                paddingAngle={3} dataKey="value" nameKey="label"
                                stroke="none"
                            >
                                {data.map((d, i) => (
                                    <Cell
                                        key={d.id || i}
                                        fill={`url(#piePageGrad${i})`}
                                        opacity={1}
                                    />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} isAnimationActive={false} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom comparison bars */}
            <div className="dash-card card-pad-comfortable">
                <div className="text-bold text-base spacing-bottom-xl">Traffic Share Comparison</div>
                {[...data].sort((a, b) => b.value - a.value).map((d) => (
                    <div key={d.id}>
                        <div className="page-header--row spacing-bottom-xs">
                            <div className="flex items-center gap-md">
                                <div className={`dot dot--${String(d.id).toLowerCase()}`} />
                                <span className="text-semibold text-base">{d.label}</span>
                            </div>
                            <span className="text-bold text-small">{d.value}%</span>
                        </div>
                        <progress className="hbar" value={d.value} max={Math.max(...data.map(x => x.value))} />
                    </div>
                ))}
            </div>
        </>
    );
}