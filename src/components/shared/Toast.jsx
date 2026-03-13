import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

/**
 * Toast component
 * Renders a bottom-right stack of brief notification messages.
 * Each toast auto-dismisses after 3.2 s (timer set in useToast hook).
 * The user can also manually dismiss a toast by clicking its X button.
 *
 * Toast types and their appearance:
 *  - "success" → dark-green background + CheckCircle icon
 *  - "error"   → dark-red background   + AlertCircle icon
 *  - "info"    (default) → dark-blue    + Info icon
 *
 * @param {Array<{id:number, message:string, type:string}>} toasts
 *   Array of active toast objects managed by the useToast hook
 * @param {Function} remove - Callback to remove a toast by its id
 */
export default function Toast({ toasts, remove }) {
    return (
        // Fixed container in the bottom-right corner of the viewport
        <div className="toast-stack">
            {toasts.map(t => (
                <div
                    key={t.id}
                    // Apply colour class based on toast type
                    className={`toast ${t.type === "success" ? "toast--success"
                            : t.type === "error" ? "toast--error"
                                : "toast--info"
                        }`}
                >
                    {/* Icon matches the toast type */}
                    {t.type === "success" ? <CheckCircle size={16} />
                        : t.type === "error" ? <AlertCircle size={16} />
                            : <Info size={16} />}

                    {/* Main message text */}
                    {t.message}

                    {/* Manual dismiss button */}
                    <button className="toast__close" onClick={() => remove(t.id)}>
                        <X size={14} />
                    </button>
                </div>
            ))}
        </div>
    );
}
