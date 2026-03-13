/**
 * GeographyPage
 * Renders a choropleth world map showing visit counts per country,
 * along with 4 summary stat cards and a ranked country list.
 *
 * @param {Array<{id,country,code,value}>} data - Traffic data from SOURCE.geographyTraffic
 */
import { useState, useEffect, useRef } from "react";
import { ChoroplethCanvas } from "@nivo/geo";
import { useTheme } from "../context/ThemeContext";
import { useThemeStyles } from "../hooks/useThemeStyles";

/**
 * NivoGeoMap
 * Fetches world GeoJSON features and renders a Nivo choropleth map.
 * Width is measured from the container element via ResizeObserver so the
 * canvas always fills its parent correctly.
 *
 * @param {Array}  data   - Array of {id, value} objects matched to ISO-3 country codes
 * @param {number} [height] - Height in px; defaults to 480. Determines the CSS class.
 */
export default function NivoGeoMap({ data, height }) {
    const T = useTheme();
    const [geoFeatures, setGeoFeatures] = useState(null); // null=loading, []=error
    const [width, setWidth] = useState(400);               // measured from DOM
    const containerRef = useRef(null);

    useEffect(() => {
        fetch("https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson")
            .then(r => r.json())
            .then(world => {
                setGeoFeatures(world.features);
                if (containerRef.current) {
                    const w = containerRef.current.getBoundingClientRect().width;
                    if (w > 0) setWidth(Math.round(w));
                }
            })
            .catch(() => setGeoFeatures([]));
    }, []);

    useEffect(() => {
        if (!containerRef.current) return;
        const el = containerRef.current;
        const update = () => { const w = el.getBoundingClientRect().width; if (w > 0) setWidth(Math.round(w)); };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const mapH = height || 480;
    const effectiveWidth = width > 100 ? width : 800; // fallback if container not yet measured
    // naturalEarth1 projection: divide width by ~6.2 to get the right scale factor
    const projectionScale = effectiveWidth / 6.2;

    if (!geoFeatures) return (
        <div ref={containerRef} className="map-container centered-muted" style={{ height: mapH }}>
            Loading map…
        </div>
    );
    if (geoFeatures.length === 0) return (
        <div ref={containerRef} className="map-container centered-muted" style={{ height: mapH }}>
            Map unavailable
        </div>
    );

    const choroplethData = data.map(d => ({ id: d.id, value: d.value }));

    return (
        <div ref={containerRef} className="map-container" style={{ height: mapH }}>
            <ChoroplethCanvas
                width={effectiveWidth}
                height={mapH}
                data={choroplethData}
                features={geoFeatures}
                margin={{ top: 0, right: 0, bottom: 30, left: 0 }}
                colors={["#0c2340", "#0d3b6e", "#0f5ca3", "#1d8bd4", "#4fc3f7", "#81d4fa"]}
                domain={[0, 400]}
                unknownColor={T.bg === "transparent" ? "#1a2332" : T.card}
                label="properties.name"
                valueFormat=".0f"
                projectionType="naturalEarth1"
                projectionScale={projectionScale}
                projectionTranslation={[0.5, 0.5]}
                borderWidth={0.5}
                borderColor={T.border}
                isInteractive={true}
                tooltip={({ feature }) => {
                    if (!feature.data) return null;
                    const d = data.find(x => x.id === feature.id);
                    return (
                        <div className="map-tooltip">
                            <div className="map-tooltip__title">{d?.country || feature.properties?.name}</div>
                            <div className="map-tooltip__sub">{feature.data?.value?.toLocaleString()} visits</div>
                        </div>
                    );
                }}
            />
            <div className="map-legend">
                <span className="map-legend__label">0</span>
                {["#0c2340", "#0d3b6e", "#0f5ca3", "#1d8bd4", "#4fc3f7", "#81d4fa"].map((_, i) => (
                    <div key={i} className={`map-swatch map-swatch--${i}`} />
                ))}
                <span className="map-legend__label">400+</span>
            </div>
        </div>
    );
}

/**
 * AspectRatioMap
 * Wrapper that enforces a 2:1 width-to-height ratio for the world map.
 * Uses ResizeObserver to re-measure whenever the page layout changes.
 */
function AspectRatioMap({ data }) {
    const [size, setSize] = useState({ width: 800, height: 500 });
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;
        const update = () => {
            const w = ref.current.getBoundingClientRect().width;
            if (w > 0) setSize({ width: Math.round(w), height: Math.round(w / 2) });
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);

    return (
        <div ref={ref} className="map-container">
            <NivoGeoMap data={data} height={size.height} />
        </div>
    );
}

/**
 * GeographyPage — the full exported page component.
 * Renders stat cards, a full-width map, and a scrollable ranked country list.
 *
 * @param {Array} data - geographyTraffic data from SOURCE
 */
export function GeographyPage({ data }) {
    const { T } = useThemeStyles();
    const max = Math.max(...data.map(d => d.value));          // highest value (for progress bars)
    const totalVisits = data.reduce((s, d) => s + d.value, 0);
    const topCountry = data.reduce((a, b) => b.value > a.value ? b : a, data[0]);
    const avgVisits = Math.round(totalVisits / data.length);
    return (
        <>
            <div className="page-header">
                <div className="section-title-gradient">
                    GEOGRAPHY CHART
                </div>
                <div className="page-subtitle">Global traffic distribution across {data.length} countries</div>
            </div>
            <div className="dash-grid-4 dash-grid-4--tight">
                {[
                    { label: "Total Visits", value: totalVisits.toLocaleString(), color: T.accent },
                    { label: "Countries", value: data.length, color: "#7c4dff" },
                    { label: "Top Country", value: topCountry.country, color: "#26a69a" },
                    { label: "Avg/Country", value: avgVisits.toLocaleString(), color: "#ffb74d" },
                ].map((s, i) => (
                    <div
                        key={i}
                        className="dash-card card-pad-regular"
                    >
                        <div className="text-small text-muted spacing-bottom-tiny">{s.label}</div>
                        <div className="text-bold text-xxl">{s.value}</div>
                    </div>
                ))}
            </div>

            {/* Full-width map */}
            <div className="dash-card card-pad-spacious spacing-bottom-xl">
                <div className="dash-card__title dash-card__title--spacing-bottom-large">World Traffic Map</div>
                <AspectRatioMap data={data} />
            </div>

            {/* Rankings */}
            <div className="dash-card card-pad-spacious">
                <div className="dash-card__title spacing-bottom-xxl">Traffic Rankings</div>
                <div className="team-members-grid">
                    {[...data].sort((a, b) => b.value - a.value).map((d, i) => (
                        <div key={d.id} className="tx-row tx-row--border">
                            <span className="text-muted text-small text-bold shrink-0 rank-cell">#{i + 1}</span>
                            <div className="flex-1 minw-0">
                                <div className="page-header--row spacing-bottom-tiny">
                                    <span className="text-semibold text-base country-name">{d.country}</span>
                                    <span className="text-semibold text-small country-value">{d.value.toLocaleString()}</span>
                                </div>
                                <progress className="hbar" value={d.value} max={max} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}