import { useTheme } from "../../context/ThemeContext";

/**
 * CircularProgress component
 * Renders an SVG donut/ring chart that fills clockwise from the top.
 * Used on the dashboard stat cards to visualise a percentage value.
 * @param {number} value - Progress percentage (0–100)
 */
export default function CircularProgress({ value }) {
    const r = 20;               // radius of the ring
    const cx = 26, cy = 26;     // centre point of the SVG circle
    const circ = 2 * Math.PI * r; // full circumference

    return (
        <svg className="circular-progress" width="52" height="52">
            {/* Background track ring (always fully drawn) */}
            <circle
                className="circular-progress__track"
                cx={cx} cy={cy} r={r}
                fill="none"
                strokeWidth="4"
            />
            {/* Foreground value arc — offset controls how much is visible */}
            <circle
                className="circular-progress__value"
                cx={cx} cy={cy} r={r}
                fill="none"
                strokeWidth="4"
                strokeDasharray={circ}
                strokeDashoffset={circ - (value / 100) * circ}
                strokeLinecap="round"
            />
        </svg>
    );
}
