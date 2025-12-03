import { motion } from "framer-motion";

export default function UnitToggle({ unit, onToggle }) {
    return (
        <button
            onClick={onToggle}
            className="relative flex items-center bg-secondary rounded-full p-1 w-16 h-9 cursor-pointer"
            title="Toggle unit"
        >
            <motion.div
                className="absolute w-7 h-7 bg-background rounded-full shadow-sm z-10"
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                style={{ left: unit === "C" ? "4px" : "calc(100% - 32px)" }}
            />
            <span
                className={`flex-1 text-center text-xs font-bold z-0 transition-colors ${unit === "C" ? "text-foreground" : "text-muted-foreground"
                    }`}
            >
                °C
            </span>
            <span
                className={`flex-1 text-center text-xs font-bold z-0 transition-colors ${unit === "F" ? "text-foreground" : "text-muted-foreground"
                    }`}
            >
                °F
            </span>
        </button>
    );
}
