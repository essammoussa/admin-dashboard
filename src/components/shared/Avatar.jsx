/**
 * Avatar component
 * Renders a circular badge showing the user's initials.
 * The background colour is automatically chosen based on the first
 * character of the name, cycling through 6 preset colours so that
 * each user tends to get a consistent colour throughout the UI.
 *
 * @param {string} name  - Full name of the user (used to derive initials & colour)
 * @param {number} [size=36] - Diameter in px; maps to CSS modifier class
 *                             (32 → avatar--32, 36 → avatar--36, 44+ → avatar--44)
 */
export default function Avatar({ name, size = 36 }) {
    // Build up to 2 uppercase initials from the first letters of each word
    const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

    // Six brand colours that cycle by the name's first char code
    const cols = ["#4fc3f7", "#7c4dff", "#26a69a", "#ef5350", "#ffb74d", "#66bb6a"];
    const idx = name.charCodeAt(0) % cols.length;

    // Pick the right CSS size modifier class
    const sizeClass = size >= 44 ? "avatar--44" : size <= 32 ? "avatar--32" : "avatar--36";

    return (
        <div className={`avatar ${sizeClass} avatar--c${idx}`}>
            {initials}
        </div>
    );
}
