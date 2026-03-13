import { X } from "lucide-react";

/**
 * Maps a numeric pixel width to the correct CSS modal-size modifier class.
 * @param {number} width - Requested width in pixels
 * @returns {"modal--sm"|"modal--md"|"modal--lg"} CSS class name
 */
const widthClass = (width) => {
    if (width <= 380) return "modal--sm"; // 360px wide
    if (width <= 520) return "modal--md"; // 520px wide
    return "modal--lg";                   // 620px wide
};

/**
 * Modal component
 * A reusable dialog overlay used throughout the app for forms,
 * confirmations, and detail views.
 *
 * Clicking outside the modal (on the overlay) calls onClose.
 * Clicking inside the modal stops event propagation so it doesn't close.
 *
 * @param {string}    title    - Heading text displayed in the modal header bar
 * @param {Function}  onClose  - Callback fired when the user closes the modal
 * @param {ReactNode} children - Content rendered inside the modal body
 * @param {number}    [width=480] - Preferred width in px (snaps to sm/md/lg preset)
 */
export default function Modal({ title, onClose, children, width = 480 }) {
    return (
        // Semi-transparent backdrop — clicking it closes the modal
        <div className="modal-overlay" onClick={onClose}>
            {/* Dialog box — stopPropagation prevents the overlay click from firing */}
            <div className={`modal ${widthClass(width)}`} onClick={e => e.stopPropagation()}>

                {/* Header: title + close button */}
                <div className="modal__head">
                    <span className="modal__title">{title}</span>
                    <button className="btn btn--icon-tight" onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>

                {/* Scrollable body — whatever the parent passes */}
                <div className="modal__body">{children}</div>
            </div>
        </div>
    );
}
