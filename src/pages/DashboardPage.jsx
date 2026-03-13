/**
 * DashboardPage
 * The main overview page of the admin dashboard.
 * 
 * Layout:
 *  - 4 KPI stat cards
 *  - Revenue line chart & Recent Transactions list
 *  - Campaign pie chart, Sales bar chart, Geography map
 *
 * @param {object} data - Data from SOURCE
 */
import { useState } from "react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, ReferenceLine
} from "recharts";
import { useThemeStyles, fmtNum, fmtMoney, statIcons } from "../hooks/useThemeStyles";
import CircularProgress from "../components/shared/CircularProgress";
import NivoGeoMap from "./GeographyPage";
import { LINES, MONTHLY_DATA as REVENUE_DATA } from "../data/revenueData.js";

function ChartGradients() {
    return (
        <svg width={0} height={0} className="chart-defs">
            <defs>
                <linearGradient id="gradBurger" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#26c6da" /><stop offset="100%" stopColor="#00838f" />
                </linearGradient>
                <linearGradient id="gradFries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef9a9a" /><stop offset="100%" stopColor="#c62828" />
                </linearGradient>
                <linearGradient id="gradKebab" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fff176" /><stop offset="100%" stopColor="#f9a825" />
                </linearGradient>
            </defs>
        </svg>
    );
}

const RevenueTooltip = ({ active, payload, label }) => {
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

function StatCard({ stat, index }) {
    const Icon = statIcons[stat.icon];
    const variant = `is-v${index % 4}`;
    return (
        <div className={`dash-card dash-card--stat ${variant}`}>
            <div className="dash-card__glow" />
            <div className="dash-card__body">
                <div className="stat-icon">
                    <Icon size={18} color="#fff" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="stat-value">{fmtNum(stat.value)}</div>
                <div className="stat-title">{stat.title}</div>
                <div className="stat-change">↑ +{stat.change}%</div>
            </div>
            <CircularProgress value={stat.progress} />
        </div>
    );
}

function RevenueChart({ total }) {
    const { T } = useThemeStyles();
    const [activeLines, setActiveLines] = useState(new Set(LINES.map(l => l.key)));
    const avg = Math.round(REVENUE_DATA.reduce((s, d) => s + d.usa, 0) / REVENUE_DATA.length);

    const toggleLine = (key) => {
        setActiveLines(prev => {
            const next = new Set(prev);
            if (next.has(key) && next.size > 1) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    return (
        <div className="dash-card dash-card--widget dash-card--rev">
            <div className="page-header--row spacing-bottom-xl">
                <div>
                    <div className="dash-card__muted dash-card__muted--text-small dash-card__muted--uppercase">Revenue Generated</div>
                    <div className="dash-card__big">{fmtMoney(total)}</div>
                </div>
                <div className="line-toggles">
                    {LINES.map(l => (
                        <button key={l.key} type="button" onClick={() => toggleLine(l.key)}
                            className={`line-toggle line-toggle--${l.key} ${activeLines.has(l.key) ? "is-active" : ""}`}>
                            <div className={`dot dot--${l.key} ${activeLines.has(l.key) ? "dot--glow" : ""}`} />
                            <span className="line-toggle__label">{l.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={REVENUE_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        {LINES.map(l => (
                            <filter key={l.key} id={`dash-glow-${l.key}`}>
                                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={l.color} floodOpacity="0.5" />
                            </filter>
                        ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border} strokeOpacity={0.5} />
                    <XAxis dataKey="month" tick={{ fill: T.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: T.muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<RevenueTooltip />} />
                    <ReferenceLine y={avg} stroke={T.muted} strokeDasharray="4 4" strokeOpacity={0.4}
                        label={{ value: "US avg", fill: T.muted, fontSize: 9, position: "insideTopRight" }} />
                    {LINES.map(l => (
                        <Line key={l.key} type="monotone" dataKey={l.key}
                            stroke={l.color} strokeWidth={activeLines.has(l.key) ? 2 : 0}
                            dot={{ r: 3, fill: l.color, strokeWidth: 1, stroke: `${l.color}44` }}
                            activeDot={{ r: 6, fill: l.color, filter: `url(#dash-glow-${l.key})` }}
                            hide={!activeLines.has(l.key)}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

function TransactionsList({ transactions }) {
    const { T } = useThemeStyles();
    return (
        <div className="dash-card dash-card--widget dash-card--tx">
            <div className="dash-card__title dash-card__title--spacing-bottom-large shrink-0">Recent Transactions</div>
            <div className="tx-list">
                {transactions.map((tx, i) => (
                    <div key={i} className={`tx-row ${i < transactions.length - 1 ? "tx-row--border" : ""}`}
                        style={{ borderBottomColor: T.border }}>
                        <div>
                            <div className="tx-id">{tx.id}</div>
                            <div className="tx-user">{tx.user}</div>
                        </div>
                        <div className="tx-date">{tx.date}</div>
                        <div className="premium-badge tx-amount">${tx.amount.toFixed(2)}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const SimpleChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="chart-tooltip">
            <div className="chart-tooltip__label">{label}</div>
            {payload.map((p, i) => (
                <div key={i} className="chart-tooltip__row">
                    <div className="chart-tooltip__left">
                        <div className="dot dot--glow dot--uk" />
                        <span className="chart-tooltip__name">{p.name}</span>
                    </div>
                    <span className="chart-tooltip__value">${Number(p.value ?? 0).toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

const CampaignPieTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
        <div className="chart-tooltip">
            <div className="chart-tooltip__left spacing-bottom-small">
                <div className={`dot dot--glow dot--${String(d.id).toLowerCase()}`} />
                <span className="text-bold text-base">{d.label}</span>
            </div>
            <div className="text-extrabold text-title">{d.value}%</div>
        </div>
    );
};

function CampaignPieWidget({ data }) {
    return (
        <div className="dash-card dash-card--widget dash-card--campaign">
            <div className="dash-card__title dash-card__title--spacing-bottom-micro">Campaign</div>
            <div className="dash-card__subtitle">$48,352 revenue generated</div>
            <div className="chart-area-220">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <defs>
                            {data.map((d, i) => (
                                <radialGradient key={i} id={`dashPieGrad${i}`} cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor={d.color} stopOpacity={1} />
                                    <stop offset="100%" stopColor={d.color} stopOpacity={0.65} />
                                </radialGradient>
                            ))}
                        </defs>
                        <Pie data={data} cx="50%" cy="50%" innerRadius="45%" outerRadius="70%" paddingAngle={3} dataKey="value" stroke="none">
                            {data.map((d, i) => <Cell key={i} fill={`url(#dashPieGrad${i})`} />)}
                        </Pie>
                        <Tooltip content={<CampaignPieTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="legend">
                {data.map(d => (
                    <div key={d.id} className="legend__item">
                        <div className={`legend__dot legend__dot--${String(d.id).toLowerCase()}`} />
                        <span className="legend__label">{d.label} {d.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function DashboardPage({ data }) {
    const { T } = useThemeStyles();
    return (
        <>
            <ChartGradients />
            <div className="page-header">
                <div className="section-title-gradient">DASHBOARD</div>
                <div className="page-subtitle">Welcome to your dashboard</div>
            </div>

            <div className="dash-grid-4">
                {data.stats.map((s, i) => <StatCard key={i} stat={s} index={i} />)}
            </div>

            <div className="revenue-row">
                <RevenueChart total={data.revenueGenerated} />
                <TransactionsList transactions={data.transactions} />
            </div>

            <div className="dash-bottom">
                <CampaignPieWidget data={data.pieData} />

                <div className="dash-card dash-card--widget dash-card--bars">
                    <div className="dash-card__title dash-card__title--spacing-bottom-large">Sales Quantity</div>
                    <div className="chart-area-220">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.salesQuantity} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={T.border} strokeOpacity={0.5} />
                                <XAxis dataKey="country" tick={{ fill: T.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: T.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                                <Tooltip content={<SimpleChartTooltip />} />
                                <Bar dataKey="burger" stackId="a" fill="url(#gradBurger)" />
                                <Bar dataKey="fries" stackId="a" fill="url(#gradFries)" />
                                <Bar dataKey="kebab" stackId="a" fill="url(#gradKebab)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="dash-card dash-card--widget dash-card--geo">
                    <div className="dash-card__title dash-card__title--spacing-bottom-tiny">Geography Traffic</div>
                    <div className="dash-card__muted dash-card__muted--text-smaller spacing-bottom-small">
                        Top: {[...data.geographyTraffic].sort((a, b) => b.value - a.value).slice(0, 3).map(d => d.country).join(", ")}
                    </div>
                    <NivoGeoMap data={data.geographyTraffic} height={220} />
                </div>
            </div>
        </>
    );
}