import { useState, useEffect, useRef } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchCity } from "../api/weather";
import { cn } from "../lib/utils";

export default function SearchBar({ onLocationSelect, onCurrentLocation }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length >= 2) {
                setLoading(true);
                try {
                    const cities = await searchCity(query);
                    setResults(cities);
                    setIsOpen(true);
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div ref={wrapperRef} className="relative w-full max-w-md z-50">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="Search city..."
                    className="w-full h-10 pl-9 pr-12 rounded-full border border-input bg-background/50 backdrop-blur-sm px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 shadow-sm transition-all duration-300"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length >= 2 && setIsOpen(true)}
                />
                <button
                    onClick={onCurrentLocation}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-accent rounded-full transition-colors"
                    title="Use current location"
                >
                    <MapPin className="h-4 w-4 text-primary" />
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (results.length > 0 || loading) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-popover/95 backdrop-blur-md border border-border rounded-xl shadow-lg overflow-hidden"
                    >
                        {loading ? (
                            <div className="p-4 flex justify-center">
                                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                            </div>
                        ) : (
                            <ul className="max-h-[300px] overflow-y-auto py-1">
                                {results.map((city) => (
                                    <li
                                        key={city.id}
                                        onClick={() => {
                                            onLocationSelect(city);
                                            setQuery("");
                                            setIsOpen(false);
                                        }}
                                        className="px-4 py-2.5 hover:bg-accent cursor-pointer flex items-center gap-2 text-sm transition-colors"
                                    >
                                        <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                        <span className="font-medium">{city.name}</span>
                                        <span className="text-muted-foreground text-xs">
                                            {city.admin1}, {city.country}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
